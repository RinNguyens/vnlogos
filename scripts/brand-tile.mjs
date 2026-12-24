// Brand tiles (logos/brands/<id>.png) carry their own corners: a 512 px square whose corners are rounded
// by 30% of the side and clear outside, the same shape as the tile SVGs in extra/logos/ (rx="153.6").
// A page that rounds less (the site uses 22%, <BrandLogo> 24%) fills the sliver with `background` from
// data/brands.json, so that colour has to be the tile's own ground where the corner is cut.
//
//   node scripts/brand-tile.mjs           rounds the tiles that are still square, then checks them all
//   node scripts/brand-tile.mjs --check   changes nothing; exits with 1 and the list when a tile is not
//                                         512 px, has square corners, or its ground is not `background`
//
//   pnpm --dir scripts/svg install        once: pngjs comes from there
// After changing tiles: node scripts/brand-round.mjs (the Round version reads the same files).
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { PNG } = createRequire(join(root, "scripts/svg/package.json"))("pngjs");
const check = process.argv.includes("--check");
const SIDE = 512, RADIUS = 0.3;
// How far `background` may be from the tile's ground. scripts/brand-round.mjs reads a tile over `background`
// and takes the edge as one colour only within 16, so stay inside that.
const TOLERANCE = 10;
const far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();

/** How much of each pixel the rounded square covers, 0 to 1: only the four corners are less than 1. */
function cover(n) {
  const r = n * RADIUS, mask = new Float32Array(n * n).fill(1), SUB = 4;
  for (let y = 0; y < r; y++) for (let x = 0; x < r; x++) {
    let inside = 0;
    for (let j = 0; j < SUB; j++) for (let i = 0; i < SUB; i++) if (Math.hypot(r - (x + (i + 0.5) / SUB), r - (y + (j + 0.5) / SUB)) <= r) inside++;
    const c = inside / (SUB * SUB);
    for (const [p, q] of [[x, y], [n - 1 - x, y], [x, n - 1 - y], [n - 1 - x, n - 1 - y]]) mask[q * n + p] = c;
  }
  return mask;
}
const MASK = cover(SIDE);
// The pixels two or more outside the curve: clear in a rounded tile, whichever program drew its edge.
const OUTSIDE = [];
for (let y = 0, r = SIDE * RADIUS; y < r; y++) for (let x = 0; x < r; x++) {
  if (Math.hypot(r - x - 0.5, r - y - 0.5) < r + 2) continue;
  OUTSIDE.push(y * SIDE + x, y * SIDE + SIDE - 1 - x, (SIDE - 1 - y) * SIDE + x, (SIDE - 1 - y) * SIDE + SIDE - 1 - x);
}

const problems = [];
let rounded = 0;
for (const b of JSON.parse(readFileSync(join(root, "data/brands.json"), "utf8"))) {
  const file = join(root, `logos/brands/${b.id}.png`);
  let png = PNG.sync.read(readFileSync(file));
  if (png.width !== SIDE || png.height !== SIDE) { problems.push(`${b.id}: ${png.width}×${png.height}, a tile is ${SIDE}×${SIDE}`); continue; }
  const px = png.data;
  // Square corners: something drawn where the rounded square leaves nothing.
  let square = false;
  for (const i of OUTSIDE) if (px[i * 4 + 3] > 64) { square = true; break; }
  if (square) {
    if (check) { problems.push(`${b.id}: square corners (node scripts/brand-tile.mjs rounds them)`); continue; }
    for (let i = 0; i < MASK.length; i++) if (MASK[i] < 1) px[i * 4 + 3] = Math.round(px[i * 4 + 3] * MASK[i]);
    writeFileSync(file, PNG.sync.write(png, { colorType: 6, deflateLevel: 9 }));
    rounded++;
  }
  // The ground just inside each corner's curve, where a page's own, smaller corner shows `background`.
  const r = SIDE * RADIUS, arc = [];
  for (let a = 8; a <= 82; a += 2) {
    const c = Math.cos((a * Math.PI) / 180) * (r - 4), s = Math.sin((a * Math.PI) / 180) * (r - 4);
    for (const [x, y] of [[r - c, r - s], [SIDE - r + c, r - s], [r - c, SIDE - r + s], [SIDE - r + c, SIDE - r + s]]) {
      const i = (Math.round(y) * SIDE + Math.round(x)) * 4;
      if (px[i + 3] > 250) arc.push([px[i], px[i + 1], px[i + 2]]);
    }
  }
  if (!arc.length) continue;
  const ground = [0, 1, 2].map((k) => arc.map((c) => c[k]).sort((p, q) => p - q)[arc.length >> 1]);
  // A picture or a gradient from edge to edge has no one ground: any `background` shows a little.
  if (arc.filter((c) => far(c, ground) < 24).length / arc.length < 0.8) continue;
  const bg = [1, 3, 5].map((i) => parseInt(b.background.slice(i, i + 2), 16));
  if (far(ground, bg) > TOLERANCE) problems.push(`${b.id}: background is ${b.background}, the tile's corners are ${hex(ground)}`);
}

if (rounded) console.log(`${rounded} tiles rounded; now run node scripts/brand-round.mjs`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("ok · brand tiles: 512 px, rounded corners, ground matches background");
