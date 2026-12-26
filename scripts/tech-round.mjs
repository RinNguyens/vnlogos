// Makes logos/tech/<id>-round.svg for every tech logo, in the style of the banks' round icons
// (logos/banks/<id>-round.svg): 512 × 512, the ground fills the whole circle and the mark is large in it.
//   - a logo that is an app icon or a badge: its own ground, out to the edge of the circle
//   - a mark in one colour: that colour is the ground, the mark is white (near-black on a pale colour)
//   - a mark in several colours: as it is, on white
// Each logo is drawn with resvg to tell which it is and to centre and size its mark by eye, not by viewBox.
//   pnpm --dir scripts/svg install    once: resvg comes from there
//   node scripts/tech-round.mjs [id …] && pnpm --dir scripts/svg optimize
// Adds files.round to data/tech.json. Run it after adding tech logos.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { Resvg } = createRequire(join(root, "scripts/svg/package.json"))("@resvg/resvg-js");

const N = 256;            // pixels a logo is measured at
const DARK = "#111";      // the mark on a pale ground
const R = 256;            // radius of the circle
const ROOM = 0.74;        // how far a mark reaches from the centre, 1 is the edge of the circle
const ROOM_WIDE = 0.84;   // the same for a wordmark or another long shape
// Logos the rules read wrong: "tile", "solid" (one colour) or "white" by id. These have a drawing that
// runs into the corners of its box, or a white ground of their own.
const FORCE = Object.fromEntries(["amex", "brackets", "bugsnag", "curvance", "eurcv", "erlang", "fireworks-ai", "fortran", "notion", "react-hook-form", "todoist", "upshift", "waze", "z-ai"].map((id) => [id, "white"]));

const hex = ([r, g, b]) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const lum = (c) => c.slice(0, 3).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const WHITE = [255, 255, 255];

/** Hue in degrees, or null for a grey. */
const hue = ([r, g, b]) => { const M = Math.max(r, g, b), d = M - Math.min(r, g, b); return d < 36 ? null : ((M === r ? (g - b) / d : M === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60 + 360) % 360; };
/** The ground of a one-colour mark. A pale brand colour is darkened in the logo's file so it shows on white
 *  (Snapchat's yellow); as a ground it can be the real one. */
function groundOf(l, mid) {
  if (!l.hex) return mid;
  const own = [1, 3, 5].map((i) => parseInt(l.hex.slice(i, i + 2), 16)), a = hue(own), b = hue(mid);
  const kin = b === null ? a === null || lum(own) > 0.75 : a !== null && Math.min(Math.abs(a - b), 360 - Math.abs(a - b)) < 16;
  return kin && lum(mid) > 0.05 && lum(own) > lum(mid) && contrast(own, WHITE) < 2 ? own : mid;
}

/** The root's box and the drawing in it, with the root's own fill and the like kept for a <g>. */
function parse(text) {
  const svg = text.replace(/<\?xml[^>]*\?>|<!DOCTYPE[^>]*>/g, "").trim();
  const tag = svg.match(/<svg\b[^>]*>/)[0];
  const attr = (n) => tag.match(new RegExp(`\\s${n}="([^"]*)"`))?.[1];
  const box = (attr("viewBox") ?? `0 0 ${parseFloat(attr("width"))} ${parseFloat(attr("height"))}`).split(/[\s,]+/).map(Number);
  const keep = tag.slice(4, -1).replace(/\s(xmlns|width|height|x|y|viewBox|preserveAspectRatio|overflow)="[^"]*"/g, "").trim();
  return { box, keep, xlink: /xlink:/.test(svg), body: svg.slice(svg.indexOf(tag) + tag.length, svg.lastIndexOf("</svg>")) };
}

/** Un-premultiplied RGBA of an SVG in an N × N frame around its box, and how to get back to its units. */
function draw(p) {
  const [x, y, w, h] = p.box, s = Math.max(w, h), ox = x - (s - w) / 2, oy = y - (s - h) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${N}" height="${N}" viewBox="${ox} ${oy} ${s} ${s}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${p.box.join(" ")}"><g ${p.keep}>${p.body}</g></svg></svg>`;
  const out = new Resvg(svg, { font: { loadSystemFonts: false } }).render(), px = out.pixels;
  for (let i = 0; i < px.length; i += 4) { const a = px[i + 3] / 255; if (a) for (let k = 0; k < 3; k++) px[i + k] = Math.min(255, px[i + k] / a); }
  return { px, unit: (u, v) => [ox + (u / N) * s, oy + (v / N) * s], k: s / N };
}

/** The smallest circle round a set of points (Ritter's, then a few passes towards the farthest point). */
function circle(pts) {
  let cx = 0, cy = 0;
  for (const [x, y] of pts) { cx += x; cy += y; }
  cx /= pts.length; cy /= pts.length;
  for (let i = 1; i < 400; i++) {
    let d = -1, f;
    for (const p of pts) { const q = (p[0] - cx) ** 2 + (p[1] - cy) ** 2; if (q > d) { d = q; f = p; } }
    cx += (f[0] - cx) / (i + 1); cy += (f[1] - cy) / (i + 1);
  }
  let r = 0;
  for (const [x, y] of pts) r = Math.max(r, Math.hypot(x - cx, y - cy));
  return { cx, cy, r: r + 0.5 };
}

/** Pixels that pass, as centres; `edge` keeps only the outline, all a circle needs. */
function points(px, ok) {
  const on = new Uint8Array(N * N), pts = [];
  for (let i = 0; i < N * N; i++) on[i] = ok(px[i * 4], px[i * 4 + 1], px[i * 4 + 2], px[i * 4 + 3]) ? 1 : 0;
  let n = 0, x0 = N, y0 = N, x1 = 0, y1 = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (!on[y * N + x]) continue;
    n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1);
    if (!x || !y || x === N - 1 || y === N - 1 || !on[y * N + x - 1] || !on[y * N + x + 1] || !on[(y - 1) * N + x] || !on[(y + 1) * N + x]) pts.push([x + 0.5, y + 0.5]);
  }
  return { on, pts, n, x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

/** Draws `p` with the point (cx, cy) at the centre and one of its units `s` px long. */
function place(p, cx, cy, s, colour) {
  const n = (v) => +v.toFixed(4);
  const body = colour ? p.body.replace(/currentColor/g, colour) : p.body;
  const keep = colour ? p.keep.replace(/currentColor/g, colour) : p.keep;
  return `<g transform="translate(${n(256 - cx * s)} ${n(256 - cy * s)}) scale(${n(s)})"><g${keep ? " " + keep : ""}>${body}</g></g>`;
}
/** A badge with its mark cut out of it: the badge's colour out to the edge, white behind the holes. */
function badge(l, p, d, ink, mid, half, mx, my) {
  // Holes: clear pixels inside the badge that the outside doesn't reach.
  const out = new Uint8Array(N * N), todo = [];
  for (let i = 0; i < N; i++) todo.push(i, (N - 1) * N + i, i * N, i * N + N - 1);
  while (todo.length) {
    const i = todo.pop();
    if (out[i] || ink.on[i]) continue;
    out[i] = 1;
    const x = i % N, y = (i / N) | 0;
    if (x) todo.push(i - 1); if (x < N - 1) todo.push(i + 1); if (y) todo.push(i - N); if (y < N - 1) todo.push(i + N);
  }
  let band = 0, ring = 0, clear = 0, full = 0;
  const holes = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x, q = Math.hypot(x + 0.5 - mx, y + 0.5 - my) / half;
    if (q < 0.97) { full++; if (out[i]) clear++; if (q > 0.86) { ring++; if (ink.on[i]) band++; } }
    if (!ink.on[i] && !out[i]) holes.push([x + 0.5, y + 0.5]);
  }
  if (band / ring < 0.93 || clear / full > 0.01 || !holes.length || ink.n / (ink.w * ink.h) < 0.4) return null;
  const reach = Math.max(...holes.map(([x, y]) => Math.hypot(x - mx, y - my))) / half;
  const s = (R * Math.min(1.012, 0.86 / reach)) / (half * d.k), [cx, cy] = d.unit(mx, my), n = (v) => +v.toFixed(2);
  const g = reach * half * d.k * s + 6;
  return file(l.id, hex(mid), `<circle cx="256" cy="256" r="${n(Math.min(g, 250))}" fill="#fff"/>` + place(p, cx, cy, s), true, p.xlink);
}
const file = (id, ground, art, clip, xlink) => `<svg xmlns="http://www.w3.org/2000/svg"${xlink ? ' xmlns:xlink="http://www.w3.org/1999/xlink"' : ""} width="512" height="512" viewBox="0 0 512 512">` +
  (clip ? `<defs><clipPath id="${id}-round-c"><circle cx="256" cy="256" r="256"/></clipPath></defs><g clip-path="url(#${id}-round-c)">${ground ? `<path fill="${ground}" d="M0 0h512v512H0z"/>` : ""}${art}</g>` : `<circle cx="256" cy="256" r="256" fill="${ground}"/>${art}`) + "</svg>\n";

function make(l) {
  const read = (v) => parse(readFileSync(join(root, "logos", l.files[v]), "utf8"));
  const icon = read("icon"), d = draw(icon), { px } = d;
  const ink = points(px, (r, g, b, a) => a > 127);
  if (!ink.n) throw new Error(`${l.id}: draws nothing`);
  const at = (x, y) => { const i = (Math.floor(y) * N + Math.floor(x)) * 4; return [px[i], px[i + 1], px[i + 2], px[i + 3]]; };
  const force = FORCE[l.id];

  // An app icon or a badge: a square box whose inner circle is solid.
  const mx = (ink.x0 + ink.x1) / 2, my = (ink.y0 + ink.y1) / 2, half = Math.min(ink.w, ink.h) / 2;
  let solid = 0, all = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (Math.hypot(x + 0.5 - mx, y + 0.5 - my) < half - 1.5) { all++; if (at(x, y)[3] > 240) solid++; }
  if (force ? force === "tile" : ink.w / ink.h > 0.95 && ink.w / ink.h < 1.05 && solid / all > 0.995) {
    // The ground is flat when the ring just inside the edge has one colour.
    const ring = Array.from({ length: 180 }, (_, i) => at(mx + Math.cos((i * Math.PI) / 90) * (half - 3), my + Math.sin((i * Math.PI) / 90) * (half - 3)));
    const mid = [0, 1, 2].map((k) => ring.map((c) => c[k]).sort((a, b) => a - b)[90]);
    const flat = ring.filter((c) => far(c, mid) < 14).length / ring.length;
    const [cx, cy] = d.unit(mx, my);
    if (flat > 0.9) {
      const mark = points(px, (r, g, b, a) => a > 200 && far([r, g, b], mid) > 40);
      if (mark.n > 20) {
        const c = circle(mark.pts);
        const reach = Math.max(...mark.pts.map(([x, y]) => Math.hypot(x - mx, y - my))) / half;
        const wide = Math.max(mark.w / mark.h, mark.h / mark.w) > 1.7;
        // The mark is off to a side or in the corners: the tile shrinks and its colour fills the rest.
        const want = wide ? ROOM_WIDE : ROOM + 0.06;
        if (reach > want || reach < 0.6) {
          const s = (R * (reach > want ? want : ROOM)) / (c.r * d.k), [ux, uy] = d.unit(c.cx, c.cy);
          const edge = far(mid, WHITE) < 14 || ink.n / (ink.w * ink.h) > 0.9 || s * half * d.k > R;
          if (edge) return ["tile", file(l.id, hex(mid), place(icon, ux, uy, s), true, icon.xlink)];
        }
      }
    }
    return ["tile", file(l.id, flat > 0.9 ? hex(mid) : null, place(icon, cx, cy, (R * 1.012) / (half * d.k)), true, icon.xlink)];
  }

  // One colour: every pixel that isn't white is near the same one.
  const cols = [];
  let pale = 0;
  for (let i = 0; i < N * N; i++) if (px[i * 4 + 3] > 240) { const c = [px[i * 4], px[i * 4 + 1], px[i * 4 + 2]]; far(c, WHITE) < 30 ? pale++ : cols.push(c); }
  const mid = cols.length ? [0, 1, 2].map((k) => cols.map((c) => c[k]).sort((a, b) => a - b)[cols.length >> 1]) : WHITE;
  const one = cols.length > 0 && cols.filter((c) => far(c, mid) < 40).length / cols.length > 0.97;
  const fit = (p, dd) => {
    const m = points(dd.px, (r, g, b, a) => a > 127), c = circle(m.pts), [ux, uy] = dd.unit(c.cx, c.cy);
    const wide = Math.max(m.w / m.h, m.h / m.w) > 1.7;
    return [ux, uy, (R * (wide ? ROOM_WIDE : ROOM)) / (c.r * dd.k)];
  };
  if (force ? force === "solid" : one) {
    const ground = groundOf(l, mid), colour = contrast(ground, WHITE) >= 1.9 ? "#fff" : DARK;
    const cut = ground === mid && Math.abs(ink.w / ink.h - 1) < 0.05 && pale / (pale + cols.length) < 0.01 && contrast(mid, WHITE) >= 1.9 && badge(l, icon, d, ink, mid, half, mx, my);
    if (cut) return ["badge", cut];
    // The one-colour file, when it is the same drawing; else the colour file with its colour swapped.
    if (l.files.mono) {
      const mono = read("mono"), m = draw(mono), a = points(px, (r, g, b, al) => al > 127 && far([r, g, b], WHITE) >= 30), b = points(m.px, (r, g, bb, al) => al > 127);
      let same = 0, any = 0;
      for (let v = 0; v < 96; v++) for (let u = 0; u < 96; u++) {
        const p = (q) => q.on[Math.min(N - 1, Math.floor(q.y0 + ((v + 0.5) / 96) * q.h)) * N + Math.min(N - 1, Math.floor(q.x0 + ((u + 0.5) / 96) * q.w))];
        const i = p(a), j = p(b); if (i || j) any++; if (i && j) same++;
      }
      if (b.n && same / any > 0.88 && !/#fff|#000/i.test(mono.body)) return ["solid", file(l.id, hex(ground), place(mono, ...fit(mono, m), colour), false, mono.xlink)];
    }
    if (pale / (pale + cols.length) < 0.01 && !/<(image|style|mask|filter|linearGradient|radialGradient)\b|style=/.test(icon.body)) {
      const swap = (s) => s.replace(/((?:fill|stroke)=")(?!none|url)[^"]*"/g, `$1${colour}"`);
      const p = { ...icon, body: swap(icon.body), keep: swap(/\bfill=/.test(icon.keep) ? icon.keep : `fill="${colour}" ${icon.keep}`).trim() };
      return ["solid", file(l.id, hex(ground), place(p, ...fit(icon, d)), false, p.xlink)];
    }
  }
  // Several colours: on white, unless most of it would be lost there and there is a file for dark grounds.
  const lost = (pale + cols.filter((c) => contrast(c, WHITE) < 1.25).length) / (pale + cols.length || 1);
  if (!force && lost > 0.6) return ["black", file(l.id, DARK, place(icon, ...fit(icon, d)), false, icon.xlink)];
  return ["white", file(l.id, "#fff", place(icon, ...fit(icon, d)), false, icon.xlink)];
}

const dataPath = join(root, "data/tech.json");
const data = JSON.parse(readFileSync(dataPath, "utf8"));
const only = process.argv.slice(2), kinds = {};
for (const l of data.logos) {
  if (only.length && !only.includes(l.id)) continue;
  const [kind, svg] = make(l);
  writeFileSync(join(root, `logos/tech/${l.id}-round.svg`), svg);
  l.files.round = `tech/${l.id}-round.svg`;
  (kinds[kind] ??= []).push(l.id);
}
writeFileSync(dataPath, JSON.stringify(data, null, 2) + "\n");
if (process.env.KINDS) writeFileSync(process.env.KINDS, JSON.stringify(kinds));
console.log(Object.entries(kinds).map(([k, v]) => `${v.length} ${k}`).join(", "));
