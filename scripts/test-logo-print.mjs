// How well /check/ reads a damaged logo file: a sample of the library is stretched, recoloured, shrunk and
// blown up, saved as a poor JPEG and put on a box, then read back with the page's own code
// (web/src/lib/logo-print.ts and logo-check.ts). It must name the logo, see the damage, and leave a good
// file alone: a false alarm on a clean file is worse than a miss.
//   npm run test:check   (after `npm run build`; needs web/'s dev dependencies, for sharp)
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { draw, libraryPrints, packLibrary, pixels } from "./logo-prints.mjs";
import { PRINT_BYTES, alike, marksOf, packPrint, printOf, unpackPrint } from "../web/src/lib/logo-print.ts";
import { blownUp, checkColours, isSure, stretchOf } from "../web/src/lib/logo-check.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sharp = createRequire(join(root, "web/package.json"))("sharp");
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const FINE = 24;
const lib = await libraryPrints(sharp, root, meta, { fine: FINE });
const at = new Map(lib.files.map(([k, id, v], i) => [`${k}:${id}:${v}`, i]));
const packed = packLibrary(lib);
const store = Buffer.from(packed.data, "base64");
const prints = packed.refs.map((ref, i) => ({ ref, print: unpackPrint(store, i * PRINT_BYTES) }));
/** One file in EVERY; another START takes other files. */
const EVERY = Number(process.env.EVERY) || 37, START = Number(process.env.START) || 0;
const sample = lib.files.filter((_, i) => i % EVERY === START);
const open = (f, size) => draw(sharp, join(root, "logos", f), size);
const bake = async (img, jpeg) => sharp(await (jpeg ? img.flatten({ background: "#fff" }).jpeg({ quality: jpeg }) : img.png()).toBuffer());
const PAGE = { background: "#ffffff" };

/** What the page does: the nearest dozen by their coarse prints, then the best of them by a finer one. */
async function read(img, but = null) {
  const marks = marksOf(await pixels(img));
  const coarse = marks.map((m) => printOf(m, 8));
  const seen = new Map();
  for (const { ref, print } of prints) {
    const k = ref.join(":"), s = Math.max(...coarse.map((c) => alike(c, print)));
    if (s > (seen.get(k)?.s ?? 0)) seen.set(k, { s, ref });
  }
  const nameOf = (ref) => `${ref[0]}:${ref[1]}`;
  const close = [...seen.values()].filter(({ ref }) => nameOf(ref) !== but).sort((a, b) => b.s - a.s).slice(0, 12);
  const mine = marks.map((m) => [m, printOf(m, FINE)]);
  let best = null;
  const scores = new Map();
  for (const { ref } of close) {
    const i = at.get(ref.join(":"));
    for (const [m, p] of mine) for (const q of lib.fine[i]) {
      const s = alike(p, q);
      if (!best || s > best.s) best = { s, i, mine: m };
      if (s > (scores.get(nameOf(ref)) ?? 0)) scores.set(nameOf(ref), s);
    }
  }
  if (!best) return null;
  const [first, next = 0] = [...scores.values()].sort((a, b) => b - a), sure = isSure(first, next);
  const [kind, id, , file] = lib.files[best.i];
  const own = marksOf(await pixels(await open(file, 512)));
  const theirs = own.map((m) => [m, alike(printOf(best.mine, FINE), printOf(m, FINE))]).sort((a, b) => b[1] - a[1])[0][0];
  return { ...best, sure, id: `${kind}:${id}`, theirs, own };
}
async function run(damage, without = false) {
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (next < sample.length) { const f = sample[next++]; const got = await read(await damage(f[3]), without ? `${f[0]}:${f[1]}` : null); out.push({ f, got, right: got?.id === `${f[0]}:${f[1]}` }); }
  }));
  return out;
}
const share = (list, f) => list.filter(f).length / (list.length || 1);
const pct = (v) => `${(v * 100).toFixed(1)}%`;

test("a print survives being packed", () => {
  const p = lib.prints[0][0], q = unpackPrint(packPrint(p), 0);
  assert.ok(alike(p, q) > 0.95);
  assert.ok(Math.abs(p.ratio / q.ratio - 1) < 0.001);
});

test("a clean file raises no alarm", async (t) => {
  for (const [name, damage] of [["PNG 400", async (f) => bake(await open(f, 400))], ["JPEG 85, 500 px", async (f) => bake(await open(f, 500), 85)]]) {
    const got = await run(damage), known = got.filter((x) => x.right);
    const bad = { stretch: known.filter((x) => stretchOf(x.got.mine, x.got.theirs, x.got.s) !== 1), colour: known.filter((x) => checkColours(x.got.mine, x.got.own).verdict === "off"), detail: known.filter((x) => blownUp(x.got.mine, x.got.theirs) !== 1) };
    t.diagnostic(`${name}: named ${pct(share(got, (x) => x.right))} of ${got.length}; false alarms: stretch ${bad.stretch.length}, colour ${bad.colour.length}, detail ${bad.detail.length} ${Object.entries(bad).map(([k, l]) => l.map((x) => `${k}:${x.f[3]}`)).flat().slice(0, 9).join(" ")}`);
    assert.ok(share(got, (x) => x.right) >= 0.93, `${name}: names the logo`);
    for (const [what, list] of Object.entries(bad)) assert.ok(list.length <= known.length * 0.04, `${name}: ${what} alarms on ${list.map((x) => x.f[3])}`);
  }
});

test("an answer is given only when it is safe to", async (t) => {
  const poor = async (f) => { const small = await (await open(f, 120)).flatten(PAGE).jpeg({ quality: 60 }).toBuffer({ resolveWithObject: true }); return sharp(small.data).resize(small.info.width * 7, small.info.height * 5, { fit: "fill" }); };
  const got = await run(poor), absent = await run(async (f) => bake(await open(f, 400)), true);
  const given = share(got, (x) => x.got?.sure), wrong = share(got, (x) => x.got?.sure && !x.right), made = share(absent, (x) => x.got?.sure);
  t.diagnostic(`120 px JPEG, stretched and blown up: answered ${pct(given)}, wrongly ${pct(wrong)}; logo not in the library: answered ${pct(made)}`);
  assert.ok(given >= 0.7); assert.ok(wrong <= 0.03); assert.ok(made <= 0.12);
});

test("a stretched file is named, and its stretch measured", async (t) => {
  for (const k of [1.25, 0.85]) {
    const got = await run(async (f) => { const { data, info } = await (await open(f, 400)).png().toBuffer({ resolveWithObject: true }); return bake(sharp(data).resize(Math.round(info.width * k), info.height, { fit: "fill" })); });
    const known = got.filter((x) => x.right), seen = share(known, (x) => Math.abs(stretchOf(x.got.mine, x.got.theirs, x.got.s) / k - 1) < 0.04);
    t.diagnostic(`× ${k}: named ${pct(share(got, (x) => x.right))}, measured ${pct(seen)}`);
    assert.ok(share(got, (x) => x.right) >= 0.93); assert.ok(seen >= 0.95);
  }
});

test("a small file blown up is seen", async (t) => {
  const got = await run(async (f) => sharp(await sharp(await (await open(f, 100)).flatten(PAGE).png().toBuffer()).resize(600, 600, { fit: "inside" }).png().toBuffer()));
  const known = got.filter((x) => x.right), seen = share(known, (x) => blownUp(x.got.mine, x.got.theirs) >= 2.5);
  t.diagnostic(`named ${pct(share(got, (x) => x.right))}, seen ${pct(seen)}`);
  assert.ok(share(got, (x) => x.right) >= 0.85); assert.ok(seen >= 0.9);
});

test("shifted and lost colours are seen", async (t) => {
  const shifted = await run(async (f) => bake(sharp(await (await open(f, 400)).flatten(PAGE).png().toBuffer()).modulate({ hue: 40 })));
  const coloured = shifted.filter((x) => x.right && checkColours(x.got.theirs, x.got.own).yours.some((s) => Math.max(...s.rgb) - Math.min(...s.rgb) > 60));
  const seen = share(coloured, (x) => checkColours(x.got.mine, x.got.own).verdict === "off");
  const grey = await run(async (f) => bake(sharp(await (await open(f, 400)).flatten(PAGE).png().toBuffer()).grayscale()));
  t.diagnostic(`hue: named ${pct(share(shifted, (x) => x.right))}, seen ${pct(seen)} of ${coloured.length}; grey: named ${pct(share(grey, (x) => x.right))}`);
  assert.ok(seen >= 0.9); assert.ok(share(grey, (x) => x.right) >= 0.88);
});
