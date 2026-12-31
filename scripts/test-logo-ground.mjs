// The maths of /backdrop/ (web/src/lib/logo-ground.ts) on real logos: which grounds a logo can be seen
// on, how small it can go, and where on a photo it is put.
//   npm run test:check   (after `npm run build`; needs web/'s dev dependencies, for sharp)
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { draw, pixels } from "./logo-prints.mjs";
import { marksOf } from "../web/src/lib/logo-print.ts";
import { artOf, bestSpot, fieldOf, readOn, readSpot, smallestFile, stampOf } from "../web/src/lib/logo-ground.ts";
import { lum } from "../web/src/lib/logo-check.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sharp = createRequire(join(root, "web/package.json"))("sharp");
const open = async (file) => pixels(await draw(sharp, join(root, "logos", file), 384));
const on = async (file, rgb, tile) => readOn(artOf(await open(file), tile), lum(...rgb)).verdict;
const WHITE = [255, 255, 255], BLACK = [0, 0, 0], BLUE = [31, 78, 140];

test("a logo is lost on its own colour and clear on a far one", async () => {
  assert.equal(await on("banks/vcb.svg", WHITE), "good");
  assert.equal(await on("tech/github.svg", BLACK), "lost");
  assert.equal(await on("tech/github-dark.svg", BLACK), "good");
  assert.equal(await on("tech/github-dark.svg", WHITE), "lost");
  assert.equal(await on("tech/visa.svg", BLUE), "weak");
});

test("a tile brings its own ground", async () => {
  for (const ground of [WHITE, BLACK, BLUE]) assert.notEqual(await on("brands/vnu.png", ground), "lost");
});

test("a fine drawing needs more pixels than a plain one", async () => {
  const least = async (file, tile) => { const px = await pixels(await draw(sharp, join(root, "logos", file), 768)); return smallestFile(marksOf(px), px.h, tile); };
  assert.ok(await least("brands/vinamilk-wordmark.svg") < await least("brands/bo-cong-thuong-wordmark.svg"));
  assert.ok(await least("tech/react.svg") <= 48);
  assert.ok(await least("tech/visa-round.svg", true) <= 48);
});

test("on a photo the logo goes to the even part it contrasts with", async () => {
  // Noise on the left, near white top right, mid grey bottom right.
  const w = 128, h = 85, data = new Uint8Array(w * h * 4).fill(255);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.fill(x < 60 ? 30 + ((x * 7919 + y * 104729) % 200) : y < 42 ? 235 : 90, (y * w + x) * 4, (y * w + x) * 4 + 3);
  const field = fieldOf({ data, w, h });
  const dark = bestSpot(field, stampOf(artOf(await open("banks/vcb.svg")), 32)).best;
  assert.ok(dark.x > 60 / w && dark.y < 0.4, `the dark logo is on the light part: ${dark.x}, ${dark.y}`);
  const white = bestSpot(field, stampOf(artOf(await open("tech/github-dark.svg")), 24)).best;
  assert.ok(white.x > 60 / w && white.y > 0.4, `the white logo is on the grey part: ${white.x}, ${white.y}`);
  assert.equal(readSpot(field, stampOf(artOf(await open("tech/github-dark.svg")), 24), 0.6, 0.05).verdict, "lost");
});

test("a clear outline on a busy photo is not called good", async () => {
  const w = 128, h = 85, data = new Uint8Array(w * h * 4).fill(255);
  for (let i = 0; i < w * h; i++) data.fill(120 + ((i * 7919) % 136), i * 4, i * 4 + 3);
  const { best } = bestSpot(fieldOf({ data, w, h }), stampOf(artOf(await open("tech/github.svg")), 24));
  assert.ok(best.clear > 0.8); assert.equal(best.verdict, "weak");
});
