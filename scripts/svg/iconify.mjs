// Checks dist/iconify/vnlogos-lines.json (scripts/iconify.mjs, written by `npm run build`) with
// Iconify's own code: the set passes validateIconSet as it is (nothing for its fix mode to change),
// three icons render back to SVG with iconToSVG and CSS with getIconCSS, and every icon, rendered
// that way and drawn with resvg, matches its logos/lines file pixel for pixel.
//   pnpm --dir scripts/svg install
//   pnpm --dir scripts/svg iconify
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getIconCSS, getIconData, iconToHTML, iconToSVG, validateIconSet } from "@iconify/utils";
import { Resvg } from "@resvg/resvg-js";
import pixelmatch from "pixelmatch";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const file = join(root, "dist/iconify/vnlogos-lines.json");
if (!existsSync(file)) throw new Error("no dist/iconify/vnlogos-lines.json: run npm run build first");
const set = JSON.parse(readFileSync(file, "utf8"));
const lines = JSON.parse(readFileSync(join(root, "data/lines.json"), "utf8"));

validateIconSet(structuredClone(set));
assert.deepEqual(validateIconSet(structuredClone(set), { fix: true }), set, "validateIconSet's fix mode would change the set");
assert.equal(set.prefix, "vnlogos-lines");
assert.equal(set.info.license.spdx, "MIT");
assert.equal(set.info.total, lines.length);
assert.deepEqual(Object.keys(set.icons).sort(), lines.map((l) => l.id).sort(), "one icon per line icon, nothing else");
assert.deepEqual(Object.values(set.categories).flat().sort(), lines.map((l) => l.id).sort(), "every icon in exactly one category");
for (const s of set.info.samples) assert.ok(set.icons[s], `sample ${s}`);

const page = (id) => {
  const data = getIconData(set, id);
  assert.ok(data, id);
  const { attributes, body } = iconToSVG(data, { height: "auto" });
  return iconToHTML(body, attributes);
};
const draw = (svg) => new Resvg(svg, { fitTo: { mode: "width", value: 96 }, font: { loadSystemFonts: false } }).render();

for (const id of ["khue-van-cac", "chua-cau-hoi-an", "banh-chung-tet"]) {
  const svg = page(id);
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="24" height="24" viewBox="0 0 24 24">/, id);
  assert.ok(svg.includes('stroke="currentColor"') && !/#[0-9a-f]{3,6}\b/i.test(svg), `${id}: currentColor only`);
  const css = getIconCSS(getIconData(set, id));
  assert.ok(css.includes("mask-image") && css.includes("currentColor"), `${id}: CSS mask in currentColor`);
}

let px = 0;
for (const l of lines) {
  const a = draw(page(l.id)), b = draw(readFileSync(join(root, "logos/lines", `${l.id}.svg`), "utf8"));
  assert.equal(a.width, b.width);
  const diff = pixelmatch(a.pixels, b.pixels, null, a.width, a.height, { threshold: 0 });
  assert.equal(diff, 0, `${l.id}: the Iconify render differs from logos/lines/${l.id}.svg by ${diff} px`);
  px++;
}
console.log(`ok · Iconify set ${set.prefix}: ${Object.keys(set.icons).length} icons in ${Object.keys(set.categories).length} categories, valid; ${px} renders match their SVG`);
