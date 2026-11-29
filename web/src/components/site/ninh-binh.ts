/* eslint-disable @typescript-eslint/ban-ts-comment, prefer-const */
// @ts-nocheck
// Footer: Ninh Bình drawn in dots. The limestone towers of Tràng An, the river at Tam Cốc
// with its sampans, Hang Múa with its stairs, pavilion and stone dragon, and the pagoda
// tower of Bái Đính. Plain canvas, no library; it only animates while it is on screen.
// Ported as is from the old site's footer.js. Returns a cleanup function.
export function startNinhBinh(host: HTMLElement): () => void {

  const cv = host.querySelector("canvas"), ctx = cv.getContext("2d");
  const tags = [...host.querySelectorAll(".nb-tags span")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Seeded random, so the landscape is the same on every visit.
  let seed = 1938;
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  // Colour slots come from CSS, so both themes work.
  const SLOTS = ["--nb-rock", "--nb-leaf", "--nb-rice", "--nb-rice-2", "--nb-water", "--nb-red", "--nb-cream"];
  const [ROCK, LEAF, RICE, RICE2, WATER, RED, CREAM] = SLOTS.map((_, i) => i);
  let colors = [];
  const readColors = () => { const cs = getComputedStyle(document.documentElement); colors = SLOTS.map((v) => cs.getPropertyValue(v).trim() || "#e7b14c"); };
  readColors();

  // Points per colour: x, y, z, brightness.
  const pts = SLOTS.map(() => []);
  const add = (c, x, y, z, b = 0.55 + rnd() * 0.45) => pts[c].push(x, y, z, b);

  const W = 82, D = 34; // half the width and depth of the valley
  const river = (x) => 7 * Math.sin(x * 0.06 + 0.6) + 3.5 * Math.sin(x * 0.15 + 2) + 2;
  const riverSlope = (x) => 0.42 * Math.cos(x * 0.06 + 0.6) + 0.525 * Math.cos(x * 0.15 + 2);
  const RW = 3.4;

  // ---- Limestone towers. Hang Múa is the tall one on the left.
  const mua = { x: -40, z: -13, h: 25, r: 6.2 };
  const bai = { x: 42, z: -17, hill: 7.5, base: 2.4 };
  const peaks = [mua];
  for (let tries = 0; peaks.length < 38 && tries < 6000; tries++) {
    const x = (rnd() * 2 - 1) * (W - 5), z = (rnd() * 2 - 1) * (D - 4);
    const r = 3 + rnd() * 4.2, h = (6 + rnd() * 13) * (z < 0 ? 1.2 : 0.85);
    if (Math.abs(z - river(x)) < r + RW + 1) continue;
    if (Math.hypot(x - bai.x, z - bai.z) < r + bai.hill + 1) continue;
    if (peaks.some((p) => Math.hypot(p.x - x, p.z - z) < (p.r + r) * 0.82)) continue;
    peaks.push({ x, z, h, r });
  }
  // Steep sides and a rounded top: r = R·√(1 − (y/H)⁴), roughened a little.
  const radiusAt = (p, y, th) => p.r * Math.sqrt(Math.max(0, 1 - (y / p.h) ** 4)) * (1 + 0.13 * Math.sin(3 * th + p.x) + 0.07 * Math.sin(5 * th + y * 0.5));
  for (const p of peaks) {
    const n = Math.round(p.h * p.r * 7.5);
    for (let i = 0; i < n; i++) {
      const y = p.h * Math.pow(rnd(), 0.85), th = rnd() * Math.PI * 2, rr = radiusAt(p, y, th);
      add(rnd() < 0.26 ? LEAF : ROCK, p.x + Math.cos(th) * rr, y, p.z + Math.sin(th) * rr);
    }
    for (let i = 0, n2 = Math.round(p.r * p.r * 3); i < n2; i++) {
      const k = Math.sqrt(rnd()) * 0.92, th = rnd() * Math.PI * 2;
      add(LEAF, p.x + Math.cos(th) * p.r * k, p.h * Math.pow(1 - k * k, 0.25), p.z + Math.sin(th) * p.r * k);
    }
  }

  // ---- Hang Múa: stairs winding up, a pavilion on top, the stone dragon along the crest.
  for (let i = 0; i < 460; i++) {
    const k = i / 460, y = mua.h * k * 0.97, th = -0.7 + k * Math.PI * 1.75, rr = radiusAt(mua, y, th) + 0.45;
    add(CREAM, mua.x + Math.cos(th) * rr, y, mua.z + Math.sin(th) * rr, 0.75);
  }
  const top = mua.h;
  for (let k = 0; k <= 12; k++) for (const [dx, dz] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) add(CREAM, mua.x + dx, top + k * 0.1, mua.z + dz, 1);
  for (let s = 0; s < 1; s += 0.08) {
    const w = 1.5 * (1 - s), y = top + 1.2 + s * 0.9;
    for (let u = -1; u <= 1; u += 0.12) for (const [a, b] of [[u, -1], [u, 1], [-1, u], [1, u]]) add(RED, mua.x + a * w, y, mua.z + b * w, 1);
  }
  for (let i = 0; i < 320; i++) {
    const t = i / 320, th = 0.75, rr = 1.6 + t * mua.r * 0.95;
    const y = mua.h * Math.pow(Math.max(0, 1 - (rr / mua.r) ** 2), 0.25) + 0.5 + 0.45 * Math.sin(t * 16);
    const side = 0.35 * Math.sin(t * 9);
    add(RED, mua.x + Math.cos(th) * rr - Math.sin(th) * side + (rnd() - 0.5) * 0.25, y + (rnd() - 0.5) * 0.25, mua.z + Math.sin(th) * rr + Math.cos(th) * side, 1);
  }

  // ---- Bái Đính: a low hill and a thirteen-storey pagoda tower.
  for (let i = 0; i < 900; i++) {
    const rr = bai.hill * Math.sqrt(rnd()), th = rnd() * Math.PI * 2;
    add(LEAF, bai.x + Math.cos(th) * rr, bai.base * (1 - (rr / bai.hill) ** 2), bai.z + Math.sin(th) * rr);
  }
  let y0 = bai.base;
  for (let t = 0; t < 13; t++) {
    const w = 2.6 - t * 0.16, hg = 0.95, wall = w * 0.68;
    // Walls: a dotted face on each side.
    for (let u = -1; u <= 1.001; u += 0.25) for (let v = 0; v <= 1.001; v += 0.34) {
      const yy = y0 + v * hg * 0.66;
      for (const [a, b] of [[u, -1], [u, 1], [-1, u], [1, u]]) add(ROCK, bai.x + a * wall, yy, bai.z + b * wall, 0.7);
    }
    // Roof: two rows of eaves that turn up at the corners.
    const ry = y0 + hg * 0.72;
    for (const [e, dy, col] of [[w + 0.5, 0, RED], [w + 0.2, 0.14, ROCK]]) for (let u = -1; u <= 1.001; u += 0.09) {
      const lift = 0.28 * u ** 4;
      for (const [a, b] of [[u, -1], [u, 1], [-1, u], [1, u]]) add(col, bai.x + a * e, ry + dy + lift, bai.z + b * e, col === RED ? 1 : 0.6);
    }
    y0 += hg;
  }
  for (let k = 0; k < 22; k++) add(ROCK, bai.x, y0 + k * 0.12, bai.z, 1);
  const stupaTop = y0 + 2.6;

  // ---- The valley floor: rice fields in patches, and the river (animated below).
  for (let x = -W; x <= W; x += 1.35) for (let z = -D; z <= D; z += 1.35) {
    const jx = x + (rnd() - 0.5) * 0.6, jz = z + (rnd() - 0.5) * 0.6;
    if (peaks.some((p) => Math.hypot(p.x - jx, p.z - jz) < p.r * 0.95)) continue;
    if (Math.hypot(jx - bai.x, jz - bai.z) < bai.hill) continue;
    if (Math.abs(jz - river(jx)) < RW) { add(WATER, jx, 0, jz, 0.85); add(WATER, jx + 0.67, 0, jz + (rnd() - 0.5) * 0.6, 0.85); continue; }
    const field = (Math.floor((jx + 200) / 9) + Math.floor((jz + 200) / 6.5)) % 2;
    add(field ? RICE : RICE2, jx, 0, jz, 0.4 + rnd() * 0.4);
  }

  // ---- Sampans with a rower in a nón lá, drifting along the river.
  const boat = [];
  for (let u = -1; u <= 1; u += 0.07) { const half = 0.5 * Math.sqrt(1 - u * u); boat.push([CREAM, u * 1.9, 0.3, half], [CREAM, u * 1.9, 0.3, -half]); }
  for (let k = 0; k < 8; k++) boat.push([CREAM, 1.2, 0.35 + k * 0.11, 0]);
  for (let k = 0; k < 26; k++) { const a = (k / 26) * Math.PI * 2; boat.push([RICE, 1.2 + Math.cos(a) * 0.55, 1.28, Math.sin(a) * 0.55]); }
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; boat.push([RICE, 1.2 + Math.cos(a) * 0.25, 1.48, Math.sin(a) * 0.25]); }
  boat.push([RICE, 1.2, 1.62, 0]);
  const boats = [-62, -34, -8, 18, 44, 68].map((x, i) => ({ x, v: (i % 2 ? -1 : 1) * (0.55 + i * 0.08) }));

  const total = pts.reduce((n, a) => n + a.length / 4, 0) + boats.length * boat.length;
  host.querySelectorAll(".nb-n").forEach((b) => (b.textContent = total.toLocaleString(document.documentElement.lang === "vi" ? "vi-VN" : "en-US")));
  const tallest = peaks.slice(1).filter((p) => p.x > -30 && p.x < 30).sort((a, b) => b.h - a.h)[0] || peaks[1];
  const LABELS = [[tallest.x, tallest.h + 2.5, tallest.z], [12, 1.5, river(12)], [mua.x, mua.h + 4, mua.z], [bai.x, stupaTop + 1.5, bai.z]];

  // ---- Drawing.
  let w = 0, h = 0, dpr = 1;
  const size = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  };
  let yaw = -0.3, pitch = 0.52, drag = 0, t0 = performance.now(), last = t0;
  function draw(now) {
    const t = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const a = yaw + drag + (calm ? 0 : Math.sin(t * 0.07) * 0.22);
    const ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const F = Math.max(w * 0.62, 270), DIST = 126, cx = w / 2, cy = h * (w < 600 ? 0.66 : 0.7);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const proj = (x, y, z) => {
      const xr = x * ca - z * sa, zr = x * sa + z * ca;
      const yr = y * cp - zr * sp, zz = y * sp + zr * cp + DIST;
      const f = F / zz;
      return [cx + xr * f, cy - yr * f, zz, f];
    };
    const dot = (x, y, z, b) => {
      const [sx, sy, zz, f] = proj(x, y, z);
      if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) return;
      const r = Math.max(0.55, f * 0.13);
      ctx.globalAlpha = b * Math.min(1, Math.max(0.2, (170 - zz) / 80));
      ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
    };
    for (let c = 0; c < pts.length; c++) {
      ctx.fillStyle = colors[c];
      const p = pts[c];
      if (c === WATER) for (let i = 0; i < p.length; i += 4) dot(p[i], 0.18 * Math.sin(t * 1.6 + p[i] * 0.45 + p[i + 2] * 0.3), p[i + 2], p[i + 3] * (0.6 + 0.4 * Math.sin(t * 2 + p[i] * 0.8)));
      else for (let i = 0; i < p.length; i += 4) dot(p[i], p[i + 1], p[i + 2], p[i + 3]);
    }
    for (const b of boats) {
      if (!calm) { b.x += b.v * dt; if (b.x > W - 2) b.x = -W + 2; if (b.x < -W + 2) b.x = W - 2; }
      const bz = river(b.x), ang = Math.atan(riverSlope(b.x)) * (b.v < 0 ? -1 : 1), flip = b.v < 0 ? -1 : 1;
      const c = Math.cos(ang), s = Math.sin(ang);
      for (const [col, lx, ly, lz] of boat) {
        ctx.fillStyle = colors[col];
        const ux = lx * flip;
        dot(b.x + ux * c - lz * s, ly + 0.12 * Math.sin(t * 1.6 + b.x * 0.45), bz + ux * s + lz * c, 1);
      }
    }
    ctx.globalAlpha = 1;
    LABELS.forEach(([x, y, z], i) => {
      const [sx, sy] = proj(x, y, z);
      if (tags[i]) tags[i].style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
    });
  }

  // Runs only while the footer is on screen.
  let on = false, raf = 0;
  const loop = (now) => { draw(now); if (on && !calm) raf = requestAnimationFrame(loop); };
  const start = () => { if (on) return; on = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const stop = () => { on = false; cancelAnimationFrame(raf); };
  size();
  draw(performance.now());
  const ro = new ResizeObserver(() => { size(); draw(performance.now()); }); ro.observe(cv);
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())) : null; io?.observe(host);
  const mo = new MutationObserver(() => { readColors(); draw(performance.now()); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  // Drag sideways to turn the valley, up and down to tilt it.
  let px = null, py = 0;
  cv.addEventListener("pointerdown", (e) => { px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); host.classList.add("grab"); });
  cv.addEventListener("pointermove", (e) => {
    if (px === null) return;
    drag += (e.clientX - px) * 0.006;
    pitch = Math.min(0.95, Math.max(0.12, pitch + (e.clientY - py) * 0.003));
    px = e.clientX; py = e.clientY;
    if (calm || !on) draw(performance.now());
  });
  const end = () => { px = null; host.classList.remove("grab"); };
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);

  return () => { stop(); ro.disconnect(); io?.disconnect(); mo.disconnect(); };
}
