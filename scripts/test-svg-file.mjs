// What /request/ reads out of a dropped SVG (web/src/lib/svg-file.ts), on small files and on the library's own.
//   npm run test:svg
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { MAX_URL, issueUrl, nameFromFile, readSvg, whiteSvg } from "../web/src/lib/svg-file.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const svg = (inside, at = 'viewBox="0 0 24 24"') => `<svg xmlns="http://www.w3.org/2000/svg" ${at}>${inside}</svg>`;

test("a plain file", () => {
  const r = readSvg(svg('<title>Phúc Long</title><path fill="#0af" d="M0 0h9"/><path style="fill:rgb(255, 0, 0);stroke:none" d="M0 0h9"/>'));
  assert.deepEqual([r.is, r.box, r.safe, r.vector, r.colors, r.main, r.title], [true, "24 × 24", true, true, ["#00AAFF", "#FF0000"], "#00AAFF", "Phúc Long"]);
});

test("ids, notes and metadata are not colours", () => {
  const r = readSvg(svg('<!-- fill="#111111" --><metadata>fill="#222222"</metadata><g id="fade"><path fill="url(#abc)" stroke="none" d="M0 0"/></g>'));
  assert.deepEqual(r.colors, ["#000000"]);
});

test("what must not go in is found", () => {
  for (const bad of ["<script>1</script>", '<path onclick="x()" d="M0 0"/>', '<a href="javascript:x()"><path d="M0 0"/></a>', "<foreignObject><p>x</p></foreignObject>"]) assert.equal(readSvg(svg(bad)).safe, false, bad);
  assert.equal(readSvg(svg('<image href="data:image/png;base64,AA"/>')).vector, false);
  assert.equal(readSvg(svg("<g/>")).vector, false);
  assert.equal(readSvg(svg("<path d='M0 0'/>", 'width="9"')).box, "");
  for (const not of ["", "hello", "<html></html>"]) assert.equal(readSvg(not).is, false);
});

test("in white, on the brand's colour", () => {
  assert.match(whiteSvg(svg('<path fill="#123456" stroke="none" d="M0 0"/>')), /fill="#fff" stroke="none"/);
  assert.match(whiteSvg(svg('<path d="M0 0"/>')), /^<svg fill="#fff"/);
  const tile = svg('<path fill="#00f" d="M0 0"/><path fill="#fff" d="M0 0"/>');
  assert.equal(whiteSvg(tile), tile);
});

test("a name from the file's name", () => {
  assert.equal(nameFromFile("phuc-long_logo.svg"), "Phuc long");
  assert.equal(nameFromFile("logo.svg"), "");
});

test("the issue carries the drawing while GitHub takes the address", () => {
  const small = issueUrl("https://github.com/a/b", { name: "Phúc Long", source: "" }, svg("<path d='M0 0'/>"));
  assert.equal(small.whole, true);
  const q = new URL(small.url).searchParams;
  assert.equal(q.get("name"), "Phúc Long");
  assert.equal(q.has("source"), false);
  assert.match(q.get("svg"), /^```svg\n<svg/);
  const big = issueUrl("https://github.com/a/b", { name: "x" }, svg(`<path d="${"M0 0".repeat(4000)}"/>`));
  assert.equal(big.whole, false);
  assert.ok(big.url.length < MAX_URL);
});

// Two files of the library have a size and no viewBox, which is what the reader should say of them.
const NO_BOX = ["1password-dark.svg", "bootstrap-dark.svg"];
test("the library's tech logos pass", () => {
  const dir = join(root, "logos/tech");
  const failed = readdirSync(dir).filter((f) => f.endsWith(".svg")).filter((f) => { const r = readSvg(readFileSync(join(dir, f), "utf8")); return !(r.is && (r.box || NO_BOX.includes(f)) && r.safe && r.vector && r.colors.length); });
  assert.deepEqual(failed, []);
});
