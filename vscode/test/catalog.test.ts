import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { byKind, filterText, fold, isMeta, parseMeta, searchItems } from "../src/catalog";
import { META } from "./fixture";

test("parseMeta: one item per entry with a file, pinned CDN URLs, pages and colours", () => {
  const c = parseMeta(META);
  assert.equal(c.version, "0.7.0");
  assert.deepEqual(
    c.items.map((i) => i.key),
    ["bank:vcb", "bank:tcb", "brand:phuc-long", "dish:pho-bo", "line:khue-van-cac", "tech:python", "flag:vn"],
  );
  const vcb = c.byKey.get("bank:vcb")!;
  assert.equal(vcb.variants[0].url, "https://cdn.jsdelivr.net/npm/vnlogos@0.7.0/logos/banks/vcb.svg");
  assert.equal(vcb.page, "https://vnlogos.com/logo/vcb/");
  assert.equal(vcb.color, "#00502C");
  assert.equal(c.byKey.get("brand:phuc-long")!.color, "#0F5132");
  assert.equal(c.byKey.get("brand:phuc-long")!.subtitle, "Coffee");
  assert.equal(c.byKey.get("line:khue-van-cac")!.page, "https://vnlogos.com/icons/khue-van-cac/");
  assert.equal(c.byKey.get("line:khue-van-cac")!.subtitle, "Hà Nội");
  const py = c.byKey.get("tech:python")!;
  assert.equal(py.page, "https://vnlogos.com/tech/python/");
  assert.equal(py.subtitle, "Languages");
  assert.equal(py.color, "#3776AB");
  assert.deepEqual(py.variants.map((v) => v.name), ["icon", "mono"]);
  assert.equal(c.byFile.get("dishes/pho-bo-seal.svg")?.id, "pho-bo");
  assert.equal(c.byFile.get("tech/python-mono.svg")?.id, "python");
  const vn = c.byKey.get("flag:vn")!;
  assert.equal(vn.id, "vn", "a flag goes by its code");
  assert.equal(vn.page, "https://vnlogos.com/flags/vn/");
  assert.equal(c.byFile.get("flags/vn-round.svg")?.id, "vn");
});

test("fold and search ignore accents and đ", () => {
  assert.equal(fold("Phở Bò Đà Nẵng"), "pho bo da nang");
  const { items } = parseMeta(META);
  assert.deepEqual(searchItems(items, "pho").map((i) => i.id), ["pho-bo"]);
  assert.deepEqual(searchItems(items, "phuc long coffee").map((i) => i.id), ["phuc-long"], "aliases");
  assert.deepEqual(searchItems(items, "khue van").map((i) => i.id), ["khue-van-cac"]);
  assert.deepEqual(searchItems(items, "ha noi", "line").map((i) => i.id), ["khue-van-cac"]);
  assert.deepEqual(searchItems(items, "vcb").map((i) => i.id), ["vcb"]);
  assert.deepEqual(searchItems(items, "viet nam").map((i) => i.key), ["flag:vn"], "a flag's name in another language");
  assert.deepEqual(searchItems(items, "flag-vn").map((i) => i.key), ["flag:vn"], "a flag's id in the CLI");
  assert.equal(searchItems(items, "", "bank").length, 2);
});

test("byKind: the best match's kind comes first, KINDS order without a query", () => {
  const { items } = parseMeta({
    ...META,
    brands: [...META.brands, { id: "hca", name: "Học viện Cán bộ Thành phố Hồ Chí Minh", logo: { file: "brands/hca.png", format: "png" } }],
  });
  assert.deepEqual(byKind(searchItems(items, "pho bo")).map((s) => [s.title, s.items.map((i) => i.id)]), [["Dishes", ["pho-bo"]], ["Brands", ["hca"]]]);
  assert.deepEqual(byKind(items).map((s) => s.kind), ["bank", "brand", "dish", "line", "tech", "flag"]);
});

test("filterText starts with the id and carries the folded name", () => {
  const item = parseMeta(META).byKey.get("dish:pho-bo")!;
  assert.ok(filterText(item).startsWith("pho-bo "));
  assert.ok(filterText(item).includes(" beef noodle soup"));
  assert.ok(!/[ởò]/.test(filterText(item)));
});

test("isMeta rejects what is not a catalogue", () => {
  assert.ok(isMeta(META));
  assert.ok(!isMeta(undefined));
  assert.ok(!isMeta({ version: "1" }));
  assert.ok(!isMeta({ banks: [], brands: [], dishes: [] }));
});

// The real catalogue, when the package has been built at the repository root (this runs from vscode/out/test/).
const real = new URL("../../../dist/meta.json", import.meta.url);
test("parseMeta reads the real dist/meta.json", { skip: !existsSync(real) && "run node scripts/build.mjs first" }, () => {
  const meta = JSON.parse(readFileSync(real, "utf8"));
  const c = parseMeta(meta);
  for (const kind of ["bank", "brand", "dish", "line", "tech", "flag"]) {
    assert.ok(c.items.some((i) => i.kind === kind), `has ${kind} items`);
  }
  assert.equal(c.byKey.size, c.items.length, "keys are unique");
  assert.ok(c.byKey.get("bank:vcb"));
  assert.ok(c.byKey.get("tech:python"));
  assert.ok(c.byKey.get("flag:vn"));
});
