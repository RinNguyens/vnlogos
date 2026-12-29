import assert from "node:assert/strict";
import { test } from "node:test";
import { componentName, findFileAt, findIdAt } from "../src/context";

/** findIdAt on text with "|" marking the cursor. */
function at(src: string) {
  const offset = src.indexOf("|");
  return findIdAt(src.slice(0, offset) + src.slice(offset + 1), offset);
}
const kindAt = (src: string) => at(src)?.kind;

test("JSX and Svelte component props", () => {
  assert.deepEqual(at(`<BankLogo bank="v|cb" height={24} />`), { kind: "bank", id: "vcb", start: 16, end: 19, prefix: "v" });
  assert.equal(kindAt(`<BrandTile brand="phuc-|" />`), "brand");
  assert.equal(kindAt(`<DishLogo dish='pho-bo|' />`), "dish");
  assert.equal(kindAt(`<LineIcon icon="|" />`), "line");
  assert.equal(kindAt(`<TechLogo size={32} tech="py|thon" />`), "tech");
  assert.equal(kindAt(`<FlagIcon flag="v|n" />`), "flag");
  assert.equal(kindAt(`<BankLogo bank={"vcb|"} />`), "bank");
  assert.equal(kindAt("<TechLogo tech={`go|`} />"), "tech");
  assert.equal(at(`<BankLogo bank="|`)?.id, "", "unclosed string at the end of the line");
});

test("tags over several lines, with other props and arrow functions before", () => {
  const src = `<BankLogo\n  className="x"\n  onClick={() => go("/x")}\n  bank="t|cb"\n/>`;
  const start = src.indexOf("t|cb");
  assert.deepEqual(at(src), { kind: "bank", id: "tcb", start, end: start + 3, prefix: "t" });
});

test("Vue: kebab-case tags and bound props", () => {
  assert.equal(kindAt(`<bank-logo bank="vc|b" />`), "bank");
  assert.equal(kindAt(`<LineIcon :icon="'khue|'" />`), "line");
  assert.equal(kindAt(`<tech-logo v-bind:tech="'py|'" />`), "tech");
});

test("BankMarquee banks arrays", () => {
  assert.equal(kindAt(`<BankMarquee banks={["vcb", "t|"]} />`), "bank");
  assert.equal(kindAt(`<BankMarquee banks={["|"]} />`), "bank");
  assert.equal(kindAt(`<bank-marquee :banks="['vcb', '|']" />`), "bank");
});

test("lookup functions", () => {
  assert.equal(kindAt(`getBank("vc|b")`), "bank");
  assert.equal(kindAt(`const b = getBrand( 'phuc|' )`), "brand");
  assert.equal(kindAt(`getDish("|")`), "dish");
  assert.equal(kindAt(`logoUrl(getLine("khue-van-cac|"))`), "line");
  assert.equal(kindAt("getTech(`rust|`)"), "tech");
  assert.equal(kindAt(`getFlag("v|n")`), "flag");
});

test("not an id slot", () => {
  assert.equal(at(`<BankLogo bank="vcb" alt="Vi|etcombank" />`), undefined, "another prop");
  assert.equal(at(`<Button icon="pl|us" />`), undefined, "icon prop of another component");
  assert.equal(at(`<BrandTile bank="vc|b" />`), undefined, "wrong prop for the component");
  assert.equal(at(`<BankLogo /> bank="vc|b"`), undefined, "after the tag closed");
  assert.equal(at(`getBank(id, "x|")`), undefined, "second argument");
  assert.equal(at(`const bank = "vc|b"`), undefined, "a variable");
  assert.equal(at(`getBank("vcb") |`), undefined, "outside the string");
  assert.equal(at(`<BankLogo bank="vcb"| />`), undefined, "after the closing quote");
  assert.equal(at(`fetchBank("vc|b")`), undefined, "another function");
});

test("componentName", () => {
  assert.equal(componentName("bank-logo"), "BankLogo");
  assert.equal(componentName("Logos.TechLogo"), "TechLogo");
  assert.equal(componentName("LineIcon"), "LineIcon");
});

test("findFileAt: CDN URLs and package file imports", () => {
  const html = `<img src="https://cdn.jsdelivr.net/npm/vnlogos@0.7.0/logos/banks/vcb.svg" height="24">`;
  assert.equal(findFileAt(html, html.indexOf("vcb.svg"))?.file, "banks/vcb.svg");
  assert.equal(findFileAt(html, html.indexOf("height")), undefined);
  const imp = `import gs25 from "vnlogos/brands/gs25.png";`;
  assert.equal(findFileAt(imp, imp.indexOf("gs25.png"))?.file, "brands/gs25.png");
  const unpkg = `url(https://unpkg.com/vnlogos/logos/tech/python-mono.svg)`;
  assert.equal(findFileAt(unpkg, 20)?.file, "tech/python-mono.svg");
  const flag = `<img src="https://cdn.jsdelivr.net/npm/vnlogos@0.15.0/logos/flags/vn-round.svg">`;
  assert.equal(findFileAt(flag, flag.indexOf("vn-round"))?.file, "flags/vn-round.svg");
  const two = `a\n<img src="https://cdn.jsdelivr.net/npm/vnlogos@0/logos/lines/khue-van-cac.svg">`;
  assert.equal(findFileAt(two, two.indexOf("khue"))?.file, "lines/khue-van-cac.svg");
});
