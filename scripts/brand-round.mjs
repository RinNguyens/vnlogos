// How a brand tile sits in a circle, for the Round version on a logo's page (vnlogos.com/logo/<id>/).
// Most tiles only need their corners cut. This finds the ones whose mark would be cut by the circle, or
// is much smaller in it than the banks' round icons, and writes how to scale and centre them:
//   web/src/content/brand-round.json   { id: [ground, scale, x, y] }, x and y in tile widths
//   pnpm --dir scripts/svg install    once: pngjs comes from there
//   node scripts/brand-round.mjs      after adding or changing brand tiles
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { PNG } = createRequire(join(root, "scripts/svg/package.json"))("pngjs");
const TIGHT = 0.88, SMALL = 0.6;       // a mark that reaches between these is left alone
const ROOM = 0.76, ROOM_WIDE = 0.84;   // where it goes otherwise; 1 is the edge of the circle

const out = {};
for (const b of JSON.parse(readFileSync(join(root, "data/brands.json"), "utf8"))) {
  const { width: n, height: h, data: px } = PNG.sync.read(readFileSync(join(root, `logos/brands/${b.id}.png`)));
  if (n !== h) continue;
  const bg = [1, 3, 5].map((i) => parseInt(b.background.slice(i, i + 2), 16));
  const at = (x, y) => { const i = (y * n + x) * 4, a = px[i + 3] / 255; return [0, 1, 2].map((k) => px[i + k] * a + bg[k] * (1 - a)); };
  const far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  // The ground: the colour of the edge, when it is one colour all round.
  const e = Math.round(n * 0.015), edge = [];
  for (let i = Math.round(n * 0.08); i < n * 0.92; i += 2) edge.push(at(i, e), at(i, n - 1 - e), at(e, i), at(n - 1 - e, i));
  const mid = [0, 1, 2].map((k) => edge.map((c) => c[k]).sort((p, q) => p - q)[edge.length >> 1]);
  if (edge.filter((c) => far(c, mid) < 16).length / edge.length < 0.97) continue;
  let x0 = n, y0 = n, x1 = 0, y1 = 0, reach = 0;
  const ink = [];
  for (let y = 0; y < n; y += 2) for (let x = 0; x < n; x += 2) if (far(at(x, y), mid) > 40) {
    ink.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    reach = Math.max(reach, Math.hypot(x - n / 2, y - n / 2) / (n / 2));
  }
  if (!ink.length || (reach <= TIGHT && reach >= SMALL)) continue;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.max(...ink.map(([x, y]) => Math.hypot(x - cx, y - cy))) / (n / 2);
  const w = x1 - x0, t = y1 - y0, s = (Math.max(w / t, t / w) > 1.7 ? ROOM_WIDE : ROOM) / r;
  const v = (q) => +q.toFixed(3);
  out[b.id] = ["#" + mid.map((c) => Math.round(c).toString(16).padStart(2, "0")).join(""), v(s), v((0.5 - cx / n) * s), v((0.5 - cy / n) * s)];
}
writeFileSync(join(root, "web/src/content/brand-round.json"), "{\n" + Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}\n");
console.log(`${Object.keys(out).length} brand tiles need fitting to the circle`);
