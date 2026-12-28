// Redraw a heavy traced SVG with fewer curves.
//
//   pnpm --dir scripts/svg install
//   node scripts/svg/simplify.mjs [--out dir] [--detail 1.5] logos/tech/turbo.svg …   in place, or into a folder
//
// A logo traced from a small picture carries that picture's noise: outlines that shiver around every pixel
// and specks of one or two pixels. This walks each outline, fits the longest smooth curves that stay within
// a tolerance of it, keeps its real corners, and leaves out specks. It tries several tolerances and keeps the
// smallest drawing that passes the guard below, or leaves the file alone.
//
// The guard draws both at 512 px. It is looser than svg.mjs's, which asks for the same picture: here pixels
// along an edge may differ, but nothing a viewer would miss. `shift` is the largest difference left after
// a 7 px blur, so a lost or moved detail shows and a shivering edge does not; `mean` is over the whole picture.
// Look at the result all the same, large and beside the old one, before it is committed. It is for traces: a
// brand's own vector, with true circles and straight lines, comes out worse and stays as it is.
// Run it on each file of a logo, the round one too, then: pnpm --dir scripts/svg optimize
import { readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { Resvg } from "@resvg/resvg-js";
import { optimize } from "svgo";
import config from "./svgo.config.mjs";

const self = fileURLToPath(import.meta.url);
const SIZE = 512;
// [tolerance, how much further an outline between two near shades may move], for a drawing 250 units wide
const STEPS = [[0.24, 3], [0.19, 3], [0.15, 3], [0.15, 1.5], [0.12, 3], [0.12, 1.5], [0.09, 3], [0.09, 1.5], [0.07, 2], [0.07, 1]];
const MAX_SHIFT = 18, MAX_MEAN = 1.2;   // of 255
const MAX_ODD = 30;                     // pixels, of 262,144

// ---- Paths
const ARGS = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };
/** The outlines of a path as points, close enough together to be the curve: [{ pts, closed }]. */
function outlines(d, step) {
  const out = [];
  let x = 0, y = 0, sx = 0, sy = 0, cur = null, px = 0, py = 0, last = "";
  const begin = () => { if (!cur) { cur = { pts: [[x, y]], closed: false }; out.push(cur); } };
  const line = (X, Y) => { begin(); const n = Math.max(1, Math.ceil(Math.hypot(X - x, Y - y) / step)); for (let i = 1; i <= n; i++) cur.pts.push([x + ((X - x) * i) / n, y + ((Y - y) * i) / n]); x = X; y = Y; };
  const cubic = (a, b, c, e, X, Y) => {
    begin();
    const len = Math.hypot(a - x, b - y) + Math.hypot(c - a, e - b) + Math.hypot(X - c, Y - e), n = Math.max(2, Math.ceil(len / step)), x0 = x, y0 = y;
    for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; cur.pts.push([u * u * u * x0 + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * X, u * u * u * y0 + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * Y]); }
    x = X; y = Y;
  };
  const arc = (rx, ry, rot, large, sweep, X, Y) => {
    rx = Math.abs(rx); ry = Math.abs(ry);
    if (!rx || !ry || (X === x && Y === y)) return line(X, Y);
    begin();
    const f = (rot * Math.PI) / 180, co = Math.cos(f), si = Math.sin(f), dx = (x - X) / 2, dy = (y - Y) / 2;
    const u = co * dx + si * dy, v = -si * dx + co * dy, big = (u / rx) ** 2 + (v / ry) ** 2;
    if (big > 1) { rx *= Math.sqrt(big); ry *= Math.sqrt(big); }
    const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * v * v - ry * ry * u * u) / (rx * rx * v * v + ry * ry * u * u)));
    const cu = (k * rx * v) / ry, cv = (-k * ry * u) / rx, cx = co * cu - si * cv + (x + X) / 2, cy = si * cu + co * cv + (y + Y) / 2;
    const a0 = Math.atan2((v - cv) / ry, (u - cu) / rx); let da = Math.atan2((-v - cv) / ry, (-u - cu) / rx) - a0;
    if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
    const n = Math.max(2, Math.ceil((Math.abs(da) * Math.max(rx, ry)) / step));
    for (let i = 1; i <= n; i++) { const a = a0 + (da * i) / n, p = rx * Math.cos(a), q = ry * Math.sin(a); cur.pts.push([cx + co * p - si * q, cy + si * p + co * q]); }
    x = X; y = Y;
  };
  for (const [, cmd, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*(?:e[-+]?\d+[^a-zA-Z]*)*)/g)) {
    const k = cmd.toLowerCase(), rel = cmd === k, v = [];
    const re = /[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gy;
    for (let i = 0; i < rest.length; ) {
      while (i < rest.length && /[\s,]/.test(rest[i])) i++;
      if (i >= rest.length) break;
      if (k === "a" && (v.length % 7 === 3 || v.length % 7 === 4)) { v.push(+rest[i++]); continue; } // flags may run together
      re.lastIndex = i;
      const m = re.exec(rest);
      if (!m) throw new Error(`bad path data near ${rest.slice(i, i + 20)}`);
      v.push(+m[0]); i = re.lastIndex;
    }
    if (k === "z") { if (cur) { if (Math.hypot(sx - x, sy - y) > 1e-6) line(sx, sy); cur.closed = true; } x = sx; y = sy; cur = null; last = "z"; continue; }
    const n = ARGS[k];
    for (let i = 0; i + n <= v.length; i += n) {
      const a = v.slice(i, i + n), ox = rel ? x : 0, oy = rel ? y : 0;
      if (k === "m") { if (i === 0) { x = a[0] + ox; y = a[1] + oy; sx = x; sy = y; cur = null; } else line(a[0] + ox, a[1] + oy); }
      else if (k === "l") line(a[0] + ox, a[1] + oy);
      else if (k === "h") line(a[0] + ox, y);
      else if (k === "v") line(x, a[0] + oy);
      else if (k === "c") { px = a[2] + ox; py = a[3] + oy; cubic(a[0] + ox, a[1] + oy, px, py, a[4] + ox, a[5] + oy); }
      else if (k === "s") { const q = "cs".includes(last) && last, c1 = q ? [2 * x - px, 2 * y - py] : [x, y]; px = a[0] + ox; py = a[1] + oy; cubic(...c1, px, py, a[2] + ox, a[3] + oy); }
      else if (k === "q" || k === "t") {
        const q = k === "q" ? [a[0] + ox, a[1] + oy] : "qt".includes(last) && last ? [2 * x - px, 2 * y - py] : [x, y], X = a[n - 2] + ox, Y = a[n - 1] + oy;
        [px, py] = q; cubic(x + (2 * (q[0] - x)) / 3, y + (2 * (q[1] - y)) / 3, X + (2 * (q[0] - X)) / 3, Y + (2 * (q[1] - Y)) / 3, X, Y);
      }
      else if (k === "a") arc(a[0], a[1], a[2], a[3], a[4], a[5] + ox, a[6] + oy);
      last = k === "m" ? "l" : k;
    }
  }
  return out;
}

const area = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = (a) => Math.hypot(a[0], a[1]);
const unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };

// Schneider, "An algorithm for automatically fitting digitized curves" (Graphics Gems, 1990).
const at = (b, t) => { const u = 1 - t, p = u * u * u, q = 3 * u * u * t, r = 3 * u * t * t, s = t * t * t; return [p * b[0][0] + q * b[1][0] + r * b[2][0] + s * b[3][0], p * b[0][1] + q * b[1][1] + r * b[2][1] + s * b[3][1]]; };
function fitOne(p, i, j, t, ta, tb) {
  let c00 = 0, c01 = 0, c11 = 0, x0 = 0, x1 = 0;
  const A = p[i], B = p[j];
  for (let k = i; k <= j; k++) {
    const s = t[k - i], u = 1 - s, b0 = u * u * u, b1 = 3 * u * u * s, b2 = 3 * u * s * s, b3 = s * s * s;
    const a0 = [ta[0] * b1, ta[1] * b1], a1 = [tb[0] * b2, tb[1] * b2];
    const r = [p[k][0] - A[0] * (b0 + b1) - B[0] * (b2 + b3), p[k][1] - A[1] * (b0 + b1) - B[1] * (b2 + b3)];
    c00 += dot(a0, a0); c01 += dot(a0, a1); c11 += dot(a1, a1); x0 += dot(a0, r); x1 += dot(a1, r);
  }
  const det = c00 * c11 - c01 * c01, chord = len(sub(B, A));
  let l = det ? (x0 * c11 - x1 * c01) / det : 0, m = det ? (c00 * x1 - c01 * x0) / det : 0;
  if (!(l > 1e-3 * chord) || !(m > 1e-3 * chord) || l > 4 * chord + 1 || m > 4 * chord + 1) l = m = chord / 3;
  return [A, [A[0] + ta[0] * l, A[1] + ta[1] * l], [B[0] + tb[0] * m, B[1] + tb[1] * m], B];
}
/** Curves along p[i…j]; `slack` is the tolerance at each point. */
function fit(p, i, j, ta, tb, slack, reach, out) {
  if (j - i < 2) { out.push([p[i], p[i], p[j], p[j]]); return; }
  const t = [0];
  for (let k = i + 1; k <= j; k++) t.push(t[k - i - 1] + len(sub(p[k], p[k - 1])));
  const all = t[t.length - 1]; for (let k = 0; k < t.length; k++) t[k] /= all || 1;
  let b, worst, where;
  for (let pass = 0; pass < 5; pass++) {
    b = fitOne(p, i, j, t, ta, tb); worst = 0; where = (i + j) >> 1;
    for (let k = i + 1; k < j; k++) { const e = len(sub(at(b, t[k - i]), p[k])) / slack[k]; if (e > worst) { worst = e; where = k; } }
    if (worst <= 1) { out.push(b); return; }
    if (worst > 5) break;
    const d1 = [0, 1, 2].map((k) => [3 * (b[k + 1][0] - b[k][0]), 3 * (b[k + 1][1] - b[k][1])]), d2 = [0, 1].map((k) => [2 * (d1[k + 1][0] - d1[k][0]), 2 * (d1[k + 1][1] - d1[k][1])]);
    for (let k = i + 1; k < j; k++) {
      const s = t[k - i], u = 1 - s, q = sub(at(b, s), p[k]);
      const v = [u * u * d1[0][0] + 2 * u * s * d1[1][0] + s * s * d1[2][0], u * u * d1[0][1] + 2 * u * s * d1[1][1] + s * s * d1[2][1]], w = [u * d2[0][0] + s * d2[1][0], u * d2[0][1] + s * d2[1][1]];
      const den = dot(v, v) + dot(q, w); if (den) t[k - i] = Math.min(1, Math.max(0, s - dot(q, v) / den));
    }
  }
  const a = Math.max(i, where - reach), z = Math.min(j, where + reach), dir = unit(sub(p[a], p[z]));
  const tc = len(sub(p[a], p[z])) ? dir : unit(sub(p[Math.max(i, where - 1)], p[where]));
  fit(p, i, where, ta, tc, slack, reach, out); fit(p, where, j, [-tc[0], -tc[1]], tb, slack, reach, out);
}

/** One outline as path data with fewer curves. */
function redraw({ pts, closed }, tol, looser, step, n, [bx, by, bw, bh], k, full) {
  // An outline along the edge of the picture runs exactly on it, or the ground shows there.
  const snap = 0.45 * k, side = (q) => full & ((Math.abs(q[0] - bx) < snap ? 1 : Math.abs(q[0] - bx - bw) < snap ? 2 : 0) + (Math.abs(q[1] - by) < snap ? 4 : Math.abs(q[1] - by - bh) < snap ? 8 : 0));
  pts = pts.map((q) => { const f = side(q); return f ? [f & 1 ? bx : f & 2 ? bx + bw : q[0], f & 4 ? by : f & 8 ? by + bh : q[1]] : q; });
  let p = pts.filter((q, i) => !i || len(sub(q, pts[i - 1])) > 1e-9);
  if (closed && p.length > 1 && len(sub(p[0], p.at(-1))) < 1e-6) p.pop();
  if (p.length < 3) return `M${n(p[0][0])} ${n(p[0][1])}` + p.slice(1).map((q) => `L${n(q[0])} ${n(q[1])}`).join("") + (closed ? "z" : "");
  // Corners: where the outline turns by more than 50° over a couple of tolerances, not at every pixel's step.
  const w = Math.max(2, Math.round(Math.max(tol * 3, 0.9 * k) / step)), N = p.length, turn = p.map((q, i) => {
    if (!closed && (i < w || i >= N - w)) return 0;
    const a = unit(sub(q, p[(i - w + N * 9) % N])), b = unit(sub(p[(i + w) % N], q));
    return Math.acos(Math.min(1, Math.max(-1, dot(a, b))));
  });
  const corners = [];
  for (let i = 0; i < N; i++) {
    if (turn[i] < 0.87) continue;
    let top = true;
    for (let k = -w; k <= w && top; k++) { if (!k) continue; const o = closed ? turn[(i + k + N * 9) % N] : turn[i + k] ?? 0; if (o > turn[i] || (o === turn[i] && k < 0)) top = false; }
    if (top) corners.push(i);
  }
  const sides = p.map(side), fixed = new Set(corners);
  for (let i = closed ? 0 : 1; i < N; i++) { const a = sides[(i + N - 1) % N], b = sides[i]; if (a !== b) fixed.add(a & ~b ? (i + N - 1) % N : i); }
  corners.splice(0, corners.length, ...[...fixed].sort((a, b) => a - b));
  // Even out the shiver of the trace, but not at a corner: a running mean that never reaches past the nearest one.
  if (N > w * 4) {
    const gap = new Array(N).fill(1e9), reach = Math.max(1, Math.round((tol * 2) / step));
    for (const c of corners) gap[c] = 0;
    if (!closed) gap[0] = gap[N - 1] = 0;
    for (let t = 0; t < 2; t++) { for (let i = 0; i < N; i++) if (i || closed) gap[i] = Math.min(gap[i], gap[(i + N - 1) % N] + 1); for (let i = N - 1; i >= 0; i--) if (i < N - 1 || closed) gap[i] = Math.min(gap[i], gap[(i + 1) % N] + 1); }
    for (let t = 0; t < 2; t++) p = p.map((q, i) => { const g = Math.min(gap[i], reach); if (!g || sides[i]) return q; let x = 0, y = 0; for (let j = -g; j <= g; j++) { const o = p[(i + j + N) % N]; x += o[0]; y += o[1]; } x = x / (2 * g + 1) - q[0]; y = y / (2 * g + 1) - q[1]; const m = Math.min(1, (tol * 0.35) / (Math.hypot(x, y) || 1)); return [q[0] + x * m, q[1] + y * m]; });
  }
  if (closed) {
    const s = corners[0] ?? 0; p = [...p.slice(s), ...p.slice(0, s), p[s]];
    for (let i = 0; i < corners.length; i++) corners[i] -= s;
    if (!corners.length) corners.push(0);
    corners.push(p.length - 1);
  } else { if (corners[0] !== 0) corners.unshift(0); if (corners.at(-1) !== N - 1) corners.push(N - 1); }
  const slack = p.map((q) => tol * looser(q));
  const curves = [], smooth = closed && corners.length === 2 && turn.every((v) => v < 0.87);
  for (let c = 0; c + 1 < corners.length; c++) {
    const i = corners[c], j = corners[c + 1]; if (j <= i) continue;
    const r = Math.min(w * 2, j - i);
    let ta = unit(sub(p[Math.min(j, i + r)], p[i])), tb = unit(sub(p[Math.max(i, j - r)], p[j]));
    if (smooth) { ta = unit(sub(p[Math.min(j, r)], p[Math.max(0, j - r)])); tb = [-ta[0], -ta[1]]; }
    fit(p, i, j, ta, tb, slack, w, curves);
  }
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (const [a, b, c, e] of curves) {
    const l = len(sub(e, a)), off = (q) => (l ? Math.abs((e[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (e[1] - a[1])) / l : len(sub(q, a)));
    d += off(b) < tol * 0.35 && off(c) < tol * 0.35 ? `L${n(e[0])} ${n(e[1])}` : `C${n(b[0])} ${n(b[1])} ${n(c[0])} ${n(c[1])} ${n(e[0])} ${n(e[1])}`;
  }
  return d + (closed ? "z" : "");
}

// ---- Files
const draw = (svg) => {
  const probe = new Resvg(svg, { font: { loadSystemFonts: false } }), fit = probe.width >= probe.height ? { mode: "width", value: SIZE } : { mode: "height", value: SIZE };
  const r = new Resvg(svg, { fitTo: fit, font: { loadSystemFonts: false } }).render(); return { w: r.width, h: r.height, px: r.pixels };
};
/** Two drawings on white and on black: the mean difference, and the largest one left after a blur. */
export function compare(a, b) {
  if (a.w !== b.w || a.h !== b.h) return { mean: 255, shift: 255, odd: 1e9 };
  const { w, h } = a, R = 3; let sum = 0, shift = 0;
  for (let c = 0; c < 4; c++) {
    const S = new Float64Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { const i = (y * w + x) * 4 + c, d = a.px[i] - b.px[i]; sum += Math.abs(d); row += d; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + row; } }
    for (let y = R; y < h - R; y++) for (let x = R; x < w - R; x++) { const d = Math.abs(S[(y + R + 1) * (w + 1) + x + R + 1] - S[(y - R) * (w + 1) + x + R + 1] - S[(y + R + 1) * (w + 1) + x - R] + S[(y - R) * (w + 1) + x - R]) / 49; if (d > shift) shift = d; }
  }
  // Pixels no colour near them explains, in the new drawing (a crack between two shapes) or the old (a detail
  // gone). Along the edge of the picture only the new ones count: many a trace shows a sliver of its ground there.
  const F = 3, on = ({ px }, i, c) => Math.min(255, px[i * 4 + c] + 255 - px[i * 4 + 3]); let odd = 0;
  for (const [p, q] of [[a, b], [b, a]]) {
    let n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (p === b && (x < 5 || y < 5 || x >= w - 5 || y >= h - 5)) continue;
      for (let c = 0; c < 3; c++) {
        const z = on(q, i, c); if (Math.abs(z - on(p, i, c)) <= 24) continue;
        let lo = 255, hi = 0;
        for (let j = Math.max(0, y - F); j <= Math.min(h - 1, y + F); j++) for (let l = Math.max(0, x - F); l <= Math.min(w - 1, x + F); l++) { const o = on(p, j * w + l, c); if (o < lo) lo = o; if (o > hi) hi = o; }
        if (z < lo - 24 || z > hi + 24) { n++; break; }
      }
    }
    odd = Math.max(odd, n);
  }
  return { mean: sum / (w * h * 4), shift, odd };
}
/** How much a drawing's colour changes around a point: 0 inside a flat area, 255 from black to white. */
function contrast({ w, h, px }, [bx, by, bw, bh]) {
  const f = Math.max(w / bw, h / bh), R = 2;
  return ([x, y]) => {
    const u = Math.round((x - bx) * f), v = Math.round((y - by) * f), lo = [255, 255, 255, 255], hi = [0, 0, 0, 0];
    for (let j = Math.max(0, v - R); j <= Math.min(h - 1, v + R); j++) for (let i = Math.max(0, u - R); i <= Math.min(w - 1, u + R); i++) for (let c = 0; c < 4; c++) { const z = px[(j * w + i) * 4 + c]; if (z < lo[c]) lo[c] = z; if (z > hi[c]) hi[c] = z; }
    return Math.max(0, ...hi.map((z, c) => z - lo[c]));
  };
}
/** The SVG with its paths redrawn. Between two shades of nearly one colour an outline is mostly noise, so it may
 *  move up to `most` times further there than along a clear edge. `old` is the SVG as drawn. */
export function simplify(svg, old, tol, most, detail) {
  const box = svg.match(/viewBox="([^"]*)"/)[1].split(/[\s,]+/).map(Number), k = Math.max(box[2], box[3]) / 250, step = 0.15 * k, digits = k > 2.5 ? 0 : k < 0.3 ? 2 : 1;
  const n = (v) => +v.toFixed(digits + 1), edge = contrast(old, box), looser = (q) => Math.min(most, Math.max(1, 60 / (edge(q) + 1)));
  // The sides the picture fills from end to end: left 1, right 2, top 4, bottom 8. A round logo only touches them.
  const { w, h, px } = old, clear = (m, f) => { let c = 0; for (let i = 0; i < m; i++) if (px[f(i) * 4 + 3] < 200) c++; return c < m * 0.12; };
  const full = clear(h, (i) => i * w) | (clear(h, (i) => i * w + w - 1) << 1) | (clear(w, (i) => i) << 2) | (clear(w, (i) => (h - 1) * w + i) << 3);
  return svg.replace(/(<path\b[^>]*? d=")([^"]*)(")/g, (_, a, d, z) => {
    const parts = outlines(d, step).filter((o) => { if (!o.closed) return true; const l = looser(o.pts[0]); return area(o.pts) >= detail * tol * l * k * k; });
    return a + parts.map((o) => redraw(o, tol * k, looser, step, n, box, k, full)).join("") + z;
  }).replace(/<path\b[^>]*? d=""[^>]*?\/>/g, "");
}
const clean = (svg, floatPrecision, path) => optimize(svg, { ...config, floatPrecision, path }).data;

if (!isMainThread) {
  parentPort.on("message", (file) => {
    const svg = readFileSync(file, "utf8"), old = draw(svg), box = svg.match(/viewBox="([^"]*)"/)[1].split(/[\s,]+/).map(Number), tried = [];
    const places = Math.max(box[2], box[3]) < 75 ? 2 : 1; let best = null;
    for (const [tol, most] of STEPS) {
      let rough; try { rough = simplify(svg, old, tol, most, workerData.detail); } catch (e) { tried.push(String(e)); break; }
      for (const p of [places, places + 1]) {
        const out = clean(rough, p, file);
        if (out.length >= (best ?? svg).length * (best ? 1 : 0.85)) continue;
        const d = compare(old, draw(out)); tried.push(`${tol}×${most}: ${(out.length / 1000).toFixed(0)}k mean ${d.mean.toFixed(1)} shift ${d.shift.toFixed(0)} odd ${d.odd}`);
        if (d.mean <= workerData.mean && d.shift <= workerData.shift && d.odd <= workerData.odd) { best = out; tried.best = tried.at(-1); }
      }
    }
    if (best) { parentPort.postMessage({ file, out: best, was: svg.length, tried: [tried.best] }); return; }
    parentPort.postMessage({ file, out: null, was: svg.length, tried });
  });
} else if (process.argv[1] && resolve(process.argv[1]) === self) {
  const args = process.argv.slice(2), opt = (name, or) => { const i = args.indexOf(`--${name}`); return i < 0 ? or : args.splice(i, 2)[1]; };
  const dir = opt("out"), data = { detail: +opt("detail", 1.5), shift: +opt("shift", MAX_SHIFT), mean: +opt("mean", MAX_MEAN), odd: +opt("odd", MAX_ODD) }, queue = args.map((f) => resolve(f)), done = [];
  await Promise.all(Array.from({ length: Math.min(queue.length, Math.max(1, availableParallelism() - 3), 8) }, () => new Promise((ok, fail) => {
    const worker = new Worker(self, { workerData: data }), next = () => { const f = queue.shift(); if (f) worker.postMessage(f); else { worker.terminate(); ok(); } };
    worker.on("message", (r) => { done.push(r); if (r.out) writeFileSync(dir ? join(dir, basename(r.file)) : r.file, r.out); next(); }); worker.on("error", fail); next();
  })));
  done.sort((a, b) => b.was - a.was);
  for (const r of done) console.log(`${basename(r.file).padEnd(34)} ${(r.was / 1000).toFixed(0).padStart(4)} KB → ${r.out ? (r.out.length / 1000).toFixed(0).padStart(4) + " KB" : "left  "}  ${r.tried.at(-1) ?? "no smaller"}`);
  const all = (f) => done.reduce((s, r) => s + f(r), 0); console.log(`${done.filter((r) => r.out).length} of ${done.length} redrawn · ${(all((r) => r.was) / 1e6).toFixed(2)} MB → ${(all((r) => r.out?.length ?? r.was) / 1e6).toFixed(2)} MB`);
}
