// How a brand tile sits in a circle, for the Round version on a logo's page (vnlogos.com/logo/<id>/).
// Cutting the corners off is not enough: a wide mark turns out tiny, a tall one loses its ends. So every
// mark on a plain ground is scaled and centred to fill the circle the way the banks' round icons do:
//   - a mark on a solid box or disc (LINE, VNG, Emirates) gets the box's colour as the whole circle
//   - a round seal goes out to the edge
//   - a small emblem beside a long name is shown alone, large (EMBLEM, picked by eye)
// A tile that is a picture from edge to edge is only cut. Nothing is redrawn or recoloured. Writes:
//   web/src/content/brand-round.json   { id: [ground, scale, x, y, clip?] }, x and y in tile widths;
//                                      clip [left, top, right, bottom]: the part of the tile that shows
//   pnpm --dir scripts/svg install    once: pngjs comes from there
//   node scripts/brand-round.mjs      after adding or changing brand tiles; look at the result on the page
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { PNG } = createRequire(join(root, "scripts/svg/package.json"))("pngjs");
const ROOM = 0.76, ROOM_WIDE = 0.86, ROOM_SEAL = 0.95; // how far a mark reaches; 1 is the edge of the circle
// The emblem alone, without the name beside it, where the brand has one that stands by itself: on the left
// or the right of the widest gap, or of a cut given in tile widths.
const words = (s) => s.trim().split(/\s+/);
const EMBLEM = Object.fromEntries([
  ...words(`
    hutong nha-hang-ngon delta-group central-cons hung-thinh-incons insee malloca cc1 hoang-ha-mobile
    vnu vnu-vju haui tlu dav cmcu tdu thanhdong dtu iuh
    uth stu gdu dhv hiu eiu bvu taydo hub
    bad-rabbit lamer pnj doji hung-vuong-plaza takashimaya kids-plaza vietnix sun-phuquoc-airways phat-dat batdongsan evn drc
    nam-kim heineken-vietnam sabeco hagl minh-phu asanzo hoan-my vnvc f88 dai-ichi-life pjico saladin pvi hanwha-life mbs vpbanks
    shinhan-securities vsdc viettel-money vnpt-money base-vn elsa haravan kiotviet ahamove ghtk ninja-van hoang-long dat-bike
    piaggio toyota vexere apollo-english prep fpt-play asics decathlon lexus subaru motorola sennheiser oneplus korean-air
    cathay-pacific japan-airlines thai-airways klook expedia wetv xbox garena deezer viber halotel mytel bitel bytedance crunchyroll
    avakids tripadvisor gojek bukalapak
    lufthansa turkish-airlines air-canada maersk metlife santander moneygram payoneer skrill nasdaq pfizer novartis
    merck abbott who tp-link corsair seagate meizu insta360 reuters rivian premier-league electronic-arts dpd bosch mikrotik
    honeywell western-union western-digital steelseries`).map((id) => [id, ["left"]]),
  ...words("masan masan-high-tech-materials allianz chase wattpad").map((id) => [id, ["right"]]),
  ...Object.entries({ gearvn: 0.33, elise: 0.343, "phu-quy": 0.255, vimc: 0.209, imexpharm: 0.37, lalamove: 0.3, vinrobotics: 0.302, vinai: 0.428, "delta-air-lines": 0.294 }).map(([id, x]) => [id, ["left", x]]),
  ...Object.entries({ walmart: 0.676, tcbs: 0.731, "pacific-airlines": 0.762, "vietravel-airlines": 0.716, "singapore-airlines": 0.654, vdsc: 0.661, "bank-of-america": 0.738 }).map(([id, x]) => [id, ["right", x]]),
]);
// Marks whose box is the logo itself, not a ground for it.
const KEEP_BOX = new Set(["youtube", "colgate", "rockstar-games"]);

const far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const median = (list) => [0, 1, 2].map((k) => list.map((c) => c[k]).sort((p, q) => p - q)[list.length >> 1]);
const share = (list, c, d) => list.filter((q) => far(q, c) < d).length / list.length;
const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const box = (pts) => {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of pts) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
  return b;
};

function fit(b) {
  const { width: n, height: h, data: px } = PNG.sync.read(readFileSync(join(root, `logos/brands/${b.id}.png`)));
  if (n !== h) return null;
  const bg = [1, 3, 5].map((i) => parseInt(b.background.slice(i, i + 2), 16));
  const at = (x, y) => { const i = (y * n + x) * 4, a = px[i + 3] / 255; return [0, 1, 2].map((k) => px[i + k] * a + bg[k] * (1 - a)); };
  // The ground: the colour of the edge, when it is one colour all round.
  const e = Math.round(n * 0.015), edge = [];
  for (let i = Math.round(n * 0.08); i < n * 0.92; i += 2) edge.push(at(i, e), at(i, n - 1 - e), at(e, i), at(n - 1 - e, i));
  let ground = median(edge);
  if (share(edge, ground, 16) < 0.97) return null;
  // Specks on the very edge of the tile are its corners, not the mark: the clip leaves them out.
  let ink = [], specks = false;
  const inked = new Uint8Array(n * n);
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) {
    const a = px[i + 3] / 255, u = px[i] * a + bg[0] * (1 - a) - ground[0], v = px[i + 1] * a + bg[1] * (1 - a) - ground[1], z = px[i + 2] * a + bg[2] * (1 - a) - ground[2];
    if (u * u + v * v + z * z <= 1600) continue;
    if (Math.min(x, y, n - 1 - x, n - 1 - y) < e) { specks = true; continue; }
    ink.push([x, y]); inked[y * n + x] = 1;
  }
  if (!ink.length) return null;

  let clip = null, room = 0;
  const emblem = EMBLEM[b.id];
  if (emblem) {
    // Without a cut, the widest gap between columns in the emblem's half is where the name starts.
    const [side, at = 0] = emblem, [x0, , x1] = box(ink), cols = new Uint8Array(n);
    for (const [x] of ink) cols[x] = 1;
    let cut = at * n;
    if (!cut) for (let x = x0, run = 0, best = 0; x <= x1; x++) {
      if (cols[x]) { run = 0; continue; }
      const c = x - (run++ >> 1), f = (c - x0) / (x1 - x0);
      if (run > best && (side === "left" ? f < 0.5 : f > 0.5)) { best = run; cut = c; }
    }
    if (!cut) throw new Error(`${b.id}: no gap between the emblem and the name; give the cut`);
    ink = ink.filter(([x]) => (side === "left" ? x < cut : x > cut));
  }
  let [x0, y0, x1, y1] = box(ink);
  if (emblem || specks) clip = [x0 - 1, y0 - 1, x1 + 2, y1 + 2];

  // What the ground does not reach from outside: the silhouette of the mark.
  const W = x1 - x0 + 3, H = y1 - y0 + 3, out = new Uint8Array(W * H), stack = [0];
  out[0] = 1;
  while (stack.length) {
    const i = stack.pop(), x = i % W, y = (i / W) | 0;
    for (const [p, q] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
      if (p < 0 || q < 0 || p >= W || q >= H || out[q * W + p] || inked[(q + y0 - 1) * n + p + x0 - 1]) continue;
      out[q * W + p] = 1; stack.push(q * W + p);
    }
  }
  const solid = (x, y) => x >= x0 && y >= y0 && x <= x1 && y <= y1 && !out[(y - y0 + 1) * W + x - x0 + 1];
  let area = 0; for (const v of out) if (!v) area++;
  const w = x1 - x0 + 1, t = y1 - y0 + 1, fill = area / (w * t), square = Math.max(w / t, t / w) < 1.06;
  const disc = square && Math.abs(fill - Math.PI / 4) < 0.02, slab = fill > 0.93;
  const white = Math.min(...ground) > 235;
  if (disc) room = white ? ROOM_SEAL : ROOM_WIDE;
  if ((disc || slab) && white && !KEEP_BOX.has(b.id)) {
    // One colour all along the inside of its rim, a few pixels deep: the box itself is the ground.
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, rim = [];
    for (const deep of [0.95, 0.9]) for (let i = 0; i < 360; i += 2) {
      const a = (i * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), k = disc ? 1 : 1 / Math.max(Math.abs(c), Math.abs(s));
      const x = Math.round(mx + (c * k * deep * w) / 2), y = Math.round(my + (s * k * deep * t) / 2);
      if (solid(x, y)) rim.push(at(x, y));
    }
    const colour = median(rim);
    if (share(rim, colour, 30) > 0.9 && far(colour, ground) > 60) {
      const deep = disc ? 0.94 : 0.93, d = Math.ceil(w * 0.03), core = (x, y) => solid(x - d, y - d) && solid(x + d, y - d) && solid(x - d, y + d) && solid(x + d, y + d);
      const inner = [];
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const u = Math.abs(x - mx) / (w / 2), v = Math.abs(y - my) / (t / 2);
        if ((disc ? Math.hypot(u, v) : Math.max(u, v)) < deep && core(x, y) && far(at(x, y), colour) > 60) inner.push([x, y]);
      }
      if (inner.length) {
        ground = colour;
        // A disc keeps its own proportions; from a box, the mark inside is taken and seated anew.
        if (disc) room = 1.03;
        else { ink = inner; [x0, y0, x1, y1] = box(inner); clip = [x0 - 2, y0 - 2, x1 + 3, y1 + 3]; }
      }
    }
  }
  const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2;
  let r = 0; for (const [x, y] of ink) r = Math.max(r, Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / (n / 2));
  if (!room) room = Math.max((x1 - x0) / (y1 - y0), (y1 - y0) / (x1 - x0)) > 1.7 ? ROOM_WIDE : ROOM;
  const s = room / r, v = (q) => +q.toFixed(3);
  if (!clip && Math.abs(s - 1) < 0.04 && Math.hypot(0.5 - cx / n, 0.5 - cy / n) < 0.015 && hex(ground) === hex(median(edge))) return null;
  return [hex(ground), v(s), v((0.5 - cx / n) * s), v((0.5 - cy / n) * s), ...(clip ? [clip.map((q) => v(Math.min(1, Math.max(0, q / n))))] : [])];
}

const out = {};
for (const b of JSON.parse(readFileSync(join(root, "data/brands.json"), "utf8"))) { const f = fit(b); if (f) out[b.id] = f; }
const file = join(root, "web/src/content/brand-round.json");
writeFileSync(file, "{\n" + Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}\n");
console.log(`${Object.keys(out).length} brand tiles fitted to the circle`);
