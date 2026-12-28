// Checks the built package: ESM and CommonJS agree, every logo file exists, inline
// modules decode, and brand matching follows the app's rules.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const statements = JSON.parse(readFileSync(new URL("./fixtures/statements.json", import.meta.url), "utf8")).cases;

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const esm = await import(pathToFileURL(join(pkgDir, "dist/index.js")).href);
const cjs = createRequire(import.meta.url)(join(pkgDir, "dist/index.cjs"));
const inline = await import(pathToFileURL(join(pkgDir, "dist/inline/index.js")).href);

assert.ok(esm.brands.length >= 99, "brands");
assert.ok(esm.banks.length >= 39, "banks");
assert.ok(esm.brands.every((b) => b.logo), "every brand has a tile");
assert.ok(esm.banks.every((b) => b.website), "every bank has its official homepage");
assert.ok(esm.banks.length >= 78, "every bank on the VietQR list");
assert.ok(esm.banks.every((b) => b.logos.color && b.logos.round), "every bank has a wordmark and a round icon");
assert.ok(esm.brands.filter((b) => b.website).length >= 170, "most brands have their official homepage");
assert.ok(esm.dishes.length >= 36, "dishes");
assert.ok(esm.dishes.every((d) => d.logos.icon && d.logos.seal), "every dish has an icon and a seal");
assert.deepEqual(new Set(esm.dishes.map((d) => d.region)), new Set(["bac", "trung", "nam"]));
assert.deepEqual(cjs.brands, esm.brands);
assert.deepEqual(cjs.banks, esm.banks);
assert.deepEqual(cjs.dishes, esm.dishes);
assert.ok(esm.lines.length >= 496, "line icons");
assert.deepEqual(cjs.lines, esm.lines);
assert.deepEqual(new Set(esm.lines.map((l) => l.region)), new Set(["bac", "trung", "nam", "ca-nuoc"]));
assert.ok(new Set(esm.lines.map((l) => l.province)).size >= 31, "line icons cover the provinces");
assert.ok(esm.flags.length >= 263, "flags");
assert.deepEqual(cjs.flags, esm.flags);
assert.ok(esm.flags.every((f) => f.logos.icon && f.logos.square && f.logos.round), "every flag has its three shapes");
assert.equal(esm.getFlag("vn"), esm.getFlag("flag-vn"));
assert.equal(esm.getFlag("vn").names.vi, "Việt Nam");
assert.equal(esm.logoUrl(esm.getFlag("vn")), "/logos/flags/vn.svg");
assert.equal(esm.logoUrl(esm.getFlag("gb-eng"), "/x", "square"), "/x/flags/gb-eng-square.svg");
assert.equal(esm.getFlag("zz"), undefined);
assert.ok(esm.tech.length >= 1000, "tech logos");
assert.deepEqual(cjs.tech, esm.tech);
assert.deepEqual(cjs.techCategories, esm.techCategories);
assert.ok(esm.tech.every((l) => l.logos.icon && l.categories.every((c) => esm.techCategories.some((k) => k.slug === c))), "every tech logo has a colour file and known groups");

const files = [
  ...esm.brands.flatMap((b) => [b.logo, b.wordmark]),
  ...esm.banks.flatMap((b) => Object.values(b.logos)),
  ...esm.dishes.flatMap((d) => Object.values(d.logos)),
  ...esm.lines.map((l) => l.logo),
  ...esm.tech.flatMap((l) => Object.values(l.logos)),
  ...esm.flags.flatMap((f) => Object.values(f.logos)),
].filter(Boolean);
for (const f of files) assert.ok(existsSync(join(pkgDir, "logos", f.file)), `missing ${f.file}`);
assert.equal(files.length, Object.keys(inline).length, "one inline export per logo file");

assert.ok(inline.brandGs25.startsWith("data:image/png;base64,"));
assert.ok(inline.bankVcb.startsWith("data:image/svg+xml,%3Csvg"));
assert.ok(inline.bankScb.startsWith("data:image/png;base64,"));
assert.ok(inline.bankAcb.startsWith("data:image/svg+xml,%3Csvg"));
assert.ok(inline.bankHsbcMono);
assert.ok(inline.brand7Eleven);
assert.ok(inline.dishPhoBo.startsWith("data:image/svg+xml,%3Csvg"));
assert.ok(inline.dishBunBoHueSeal.startsWith("data:image/svg+xml,%3Csvg"));
assert.ok(inline.lineKhueVanCac.startsWith("data:image/svg+xml,%3Csvg"));
assert.ok(inline.lineBunBoHue && inline.dishBunBoHue, "a line icon and a dish may share an id");
assert.ok(inline.techPython.startsWith("data:image/svg+xml,%3Csvg") && inline.techPythonMono);
// A URL-encoded SVG holds in url() and in attributes without quotes, and decodes to the file; only the
// spaces between a path's numbers have become commas.
for (const [name, uri] of Object.entries(inline)) if (uri.startsWith("data:image/svg")) assert.match(uri, /^data:image\/svg\+xml,[^\s"'()<>#\\]+$/, `inline ${name}`);
for (const [name, file] of [["bankVcb", "banks/vcb.svg"], ["brandHondaWordmark", "brands/honda-wordmark.svg"], ["techPython", "tech/python.svg"], ["dishPhoBo", "dishes/pho-bo.svg"], ["lineKhueVanCac", "lines/khue-van-cac.svg"]]) {
  const same = (svg) => svg.replace(/[\s,]+/g, " ");
  assert.equal(same(decodeURIComponent(inline[name].slice(inline[name].indexOf(",") + 1))), same(readFileSync(join(pkgDir, "logos", file), "utf8")), `inline ${name} is ${file}`);
}
assert.ok(inline.techGolang && inline.brandGo, "Go the language is golang; go is GO! the supermarket");

// Brand wordmarks: the same bytes as their source in extra/logos/, an SVG at least 1.6 times wider than
// high, reachable from the package, the CLI's components and logoUrl; a brand without one falls back to its tile.
{
  const { checkWordmarks } = await import(pathToFileURL(join(pkgDir, "scripts/brand-wordmarks.mjs")).href);
  assert.deepEqual(checkWordmarks(), [], "run node scripts/brand-wordmarks.mjs");
  const { skip, reasons } = JSON.parse(readFileSync(join(pkgDir, "extra/wordmarks.json"), "utf8"));
  assert.deepEqual(Object.keys(skip), Object.keys(reasons), "every reason for leaving a wordmark out is explained");
  for (const id of Object.values(skip).flat()) assert.ok(esm.getBrand(id) && !esm.getBrand(id).wordmark, `extra/wordmarks.json: ${id}`);
  const words = esm.brands.filter((b) => b.wordmark);
  assert.ok(words.length >= 542, "brand wordmarks");
  for (const { id, wordmark: w } of words) assert.ok(w.format === "svg" && w.file === `brands/${id}-wordmark.svg` && w.width / w.height >= 1.59, `${id}: wordmark`);
  assert.ok(inline.brandHondaWordmark.startsWith("data:image/svg+xml,%3Csvg"));
  assert.equal(esm.logoUrl(esm.getBrand("honda"), "/x", "wordmark"), "/x/brands/honda-wordmark.svg");
  assert.equal(esm.logoUrl(esm.getBrand("honda"), "/x"), "/x/brands/honda.png");
  assert.equal(esm.logoUrl(esm.getBrand("nike"), "/x", "wordmark"), "/x/brands/nike.png");
  const { componentSource, vueSource, svelteSource } = await import(pathToFileURL(join(pkgDir, "bin/component.js")).href);
  for (const make of [(e) => componentSource(e, "brand", join(pkgDir, "logos")), (e) => vueSource(e, "brand", join(pkgDir, "logos")), (e) => svelteSource(e, "brand", join(pkgDir, "logos"))]) {
    const honda = make(esm.getBrand("honda")), nike = make(esm.getBrand("nike"));
    assert.ok(honda.includes(readFileSync(join(pkgDir, "logos/brands/honda-wordmark.svg")).toString("base64")) && /variant\?: "tile" \| "wordmark"/.test(honda), "a component carries its wordmark");
    assert.ok(!/wordmark|variant/.test(nike), "a component without a wordmark does not mention one");
  }
  console.log(`ok · ${words.length} brand wordmarks`);
}

// Tech SVGs carry no script, no outside file and no raster: they can be linked or inlined anywhere.
for (const l of esm.tech) for (const f of Object.values(l.logos)) {
  const svg = readFileSync(join(pkgDir, "logos", f.file), "utf8");
  assert.ok(svg.trimStart().startsWith("<svg") && !/<(script|image|foreignObject)\b|\son\w+=|javascript:|(?:href|src)="(?:https?:)?\/\//i.test(svg), `${f.file}: plain SVG only`);
}

// Line icons are one-colour 24 × 24 drawings with no ids, so any number can sit on a page.
for (const l of esm.lines) {
  const svg = readFileSync(join(pkgDir, "logos", l.logo.file), "utf8");
  assert.equal(l.logo.width, 24, l.id);
  assert.ok(svg.includes('stroke="currentColor"'), `${l.id}: currentColor`);
  assert.ok(!/<(text|image|style|script)\b/.test(svg), `${l.id}: plain paths only`);
}

// Dish SVGs stand alone: every #ref points at an id in the same file, and ids carry the
// dish prefix so several drawings can sit inline on one page.
for (const d of esm.dishes) for (const f of Object.values(d.logos)) {
  const svg = readFileSync(join(pkgDir, "logos", f.file), "utf8");
  const ids = new Set([...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, ref] of svg.matchAll(/(?:href="#|url\(#)([^")]+)/g)) assert.ok(ids.has(ref), `${f.file}: #${ref} is not defined`);
  for (const id of ids) assert.ok(id.startsWith(`${d.id}-`), `${f.file}: id ${id} lacks the ${d.id}- prefix`);
  assert.equal(f.width, 200);
}

// Flags stand alone the same way, plain SVG with their code in front of every id, and their licences travel with them.
for (const d of esm.flags) for (const [v, f] of Object.entries(d.logos)) {
  const svg = readFileSync(join(pkgDir, "logos", f.file), "utf8");
  assert.ok(svg.startsWith("<svg") && !/<(script|image|foreignObject)\b|\son\w+=|javascript:|(?:href|src)="(?:https?:)?\/\//i.test(svg), `${f.file}: plain SVG only`);
  const ids = new Set([...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, ref] of svg.matchAll(/(?:href="#|url\(#)([^")]+)/g)) assert.ok(ids.has(ref), `${f.file}: #${ref} is not defined`);
  const own = `${d.code}${v === "icon" ? "" : `-${v}`}-`;
  for (const id of ids) assert.ok(id.startsWith(own), `${f.file}: id ${id} lacks the ${own} prefix`);
}
{
  const notices = readFileSync(join(pkgDir, "THIRD_PARTY_NOTICES.md"), "utf8");
  for (const who of ["2025 thesvg.org", "2013 Panayiotis Lipiridis", "HatScripts"]) assert.ok(notices.includes(who), `THIRD_PARTY_NOTICES.md: no notice of ${who}`);
  assert.ok(JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8")).files.includes("THIRD_PARTY_NOTICES.md"), "the npm package carries THIRD_PARTY_NOTICES.md");
}

for (const mod of [esm, cjs]) {
  assert.equal(mod.matchBrand("MINISTOP Q.3")?.id, "ministop");
  assert.equal(mod.matchBrand("POS GS25 HCM")?.id, "gs25");
  assert.equal(mod.matchBrand("Bách hoá xanh Q7")?.id, "bach-hoa-xanh");
  assert.equal(mod.matchBrand("random shop"), undefined);
  // Lines shaped like real card statements (scripts/fixtures/statements.json), each with the brand a person expects.
  for (const [line, id] of statements) assert.equal(mod.matchBrand(line)?.id ?? null, id, `matchBrand(${JSON.stringify(line)})`);
  assert.equal(mod.logoUrl(mod.getBrand("gs25")), "/logos/brands/gs25.png");
  assert.equal(mod.logoUrl(mod.getBank("hsbc"), "https://cdn.example/x/", "mono"), "https://cdn.example/x/banks/hsbc-mono.svg");
  assert.equal(mod.logoUrl(mod.getBank("tcb"), "/logos", "round"), "/logos/banks/tcb-round.svg");
  assert.equal(mod.logoUrl({ ...mod.getBank("vcb"), logos: {} }), undefined, "an entry without a file has no URL");
  assert.equal(mod.logoUrl(mod.getBank("vcb"), "/logos", "toString"), mod.logoUrl(mod.getBank("vcb")), "a variant that is no file is the colour one");
  assert.equal(mod.getDish("pho-bo")?.name, "Phở bò");
  assert.equal(mod.getLine("khue-van-cac")?.province, "ha-noi");
  assert.equal(mod.logoUrl(mod.getLine("khue-van-cac")), "/logos/lines/khue-van-cac.svg");
  assert.equal(mod.logoUrl(mod.getDish("pho-bo")), "/logos/dishes/pho-bo.svg");
  assert.equal(mod.logoUrl(mod.getDish("com-tam"), "/l", "seal"), "/l/dishes/com-tam-seal.svg");
  assert.equal(mod.getTech("python")?.name, "Python");
  assert.equal(mod.getTech("golang")?.name, "Go");
  assert.equal(mod.getTech("go"), undefined);
  assert.equal(mod.getBrand("go")?.name, "GO!");
  assert.equal(mod.logoUrl(mod.getTech("python")), "/logos/tech/python.svg");
  assert.equal(mod.logoUrl(mod.getTech("python"), "/l", "mono"), "/l/tech/python-mono.svg");
  assert.equal(mod.logoUrl(mod.getTech("python"), "/l", "dark"), "/l/tech/python.svg", "no dark file: the colour one");
}

// Vue and Svelte entry points exist where package.json points, with the same components as React.
{
  const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));
  for (const sub of ["./react", "./vue", "./svelte"]) {
    const target = pkg.exports[sub];
    for (const file of Object.values(target)) assert.ok(existsSync(join(pkgDir, file)), `${sub} → ${file}`);
  }
  const names = ["LogoProvider", "BrandTile", "BrandLogo", "BankLogo", "DishLogo", "LineIcon", "TechLogo", "FlagIcon"];
  // React-only so far.
  assert.ok(readFileSync(join(pkgDir, "dist/react.js"), "utf8").includes("export function BankMarquee("), "react BankMarquee");
  assert.ok(readFileSync(join(pkgDir, "dist/react.d.ts"), "utf8").includes("export declare function BankMarquee("), "react BankMarquee types");
  const vueTypes = readFileSync(join(pkgDir, "dist/vue.d.ts"), "utf8");
  assert.match(vueTypes, /AddressPicker: DefineSetupFnComponent<AddressPickerProps, \{\n  "update:modelValue": [\s\S]*?change: \(value: AddressValue, entries:/, "vue AddressPicker emits are typed");
  assert.match(vueTypes, /LogoProvider: DefineSetupFnComponent<\{ baseUrl: string \}, \{\}, SlotsType<\{ default\?/, "vue LogoProvider default slot is typed");
  const vue = readFileSync(join(pkgDir, "dist/vue.js"), "utf8");
  const svelte = readFileSync(join(pkgDir, "dist/svelte/index.js"), "utf8");
  for (const n of names) {
    // Marked pure, so a bundler drops the components an app does not import.
    assert.ok(vue.includes(`export const ${n} = /* @__PURE__ */ defineComponent(`), `vue ${n}`);
    assert.ok(svelte.includes(`as ${n} } from "./${n}.svelte"`) && existsSync(join(pkgDir, `dist/svelte/${n}.svelte`)), `svelte ${n}`);
  }
}

const meta = JSON.parse(readFileSync(join(pkgDir, "dist/meta.json"), "utf8"));
assert.equal(meta.brands.length, esm.brands.length);
assert.equal(meta.dishes.length, esm.dishes.length);
// International brands (vnlogos.com/logos/global/) carry global: true through to the package and meta.json;
// Vietnamese ones leave it out. FPT Play came in the same batch but is Vietnamese.
{
  const global = esm.brands.filter((b) => b.global);
  assert.ok(global.length >= 58, "international brands");
  assert.ok(esm.brands.every((b) => b.global === undefined || b.global === true), "global is true or left out");
  for (const id of ["nike", "bmw", "oppo", "coca-cola", "pandora"]) assert.equal(esm.getBrand(id).global, true, `${id} is global`);
  for (const id of ["fpt-play", "vinfast", "highlands", "gs25"]) assert.equal(esm.getBrand(id)?.global, undefined, `${id} is Vietnamese`);
  assert.deepEqual(meta.brands.filter((b) => b.global).map((b) => b.id), global.map((b) => b.id), "meta.json keeps global");
}
console.log(`ok · ${files.length} logo files, ${Object.keys(inline).length} inline exports`);

// dist/index.js runs nothing at load, so a bundler can drop the lists an app does not use: one
// `<BankLogo>` must not ship the brands, line icons and tech logos. A top-level call such as
// `new Map(tech.map(...))` is code the bundler has to keep, and with it every list the call reads.
// Build such things on first use. (test-address.mjs bundles the components for real when it can.)
for (const file of ["dist/index.js"]) {
  const lines = readFileSync(join(pkgDir, file), "utf8").split("\n");
  lines.forEach((line, i) => {
    const decl = line.match(/^(?:export )?(?:const|let|var) \w+ = (.*)$/);
    if (decl) {
      const init = decl[1];
      const inert = init === "" || /^(?:[[{"`\d]|true;|false;|null;|\w+;$|\([\w\s,]*\) =>)/.test(init);
      assert.ok(inert, `${file}:${i + 1} runs code at load, so bundlers keep the data it reads: ${line.slice(0, 80)}`);
    }
    assert.ok(!/^(?:new |[\w.$]+\()/.test(line), `${file}:${i + 1} runs code at load: ${line.slice(0, 80)}`);
  });
}
console.log("ok · dist/index.js runs nothing at load (tree-shakable)");

// The components draw banks, brands, dishes, line icons and tech logos from dist/draw.js, a fifth to a
// tenth of the full entries: for every id, the same name, colours and files as getBank, getBrand, getDish,
// getLine and getTech give;
// nothing for an id that is not in that list.
{
  const draw = await import(pathToFileURL(join(pkgDir, "dist/draw.js")).href);
  const variants = ["icon", "seal", "mono", "round", "dark", "color", "wordmark", "other"];
  const fileFields = ["file", "format", "width", "height"];
  const kinds = [
    ["drawBank", esm.banks, ["name", "color", "oneColour"], true],
    ["drawBrand", esm.brands, ["name", "mark", "background", "foreground"]],
    ["drawDish", esm.dishes, ["name", "background"]],
    ["drawLine", esm.lines, ["name"]],
    ["drawTech", esm.tech, ["name"]],
    ["drawFlag", esm.flags, ["code", "name"]],
  ];
  for (const [fn, list, fields, sized] of kinds) {
    const get = draw[fn];
    for (const e of list) {
      const d = get(e.id);
      for (const k of fields) assert.equal(d[k], e[k], `${fn} ${e.id}: ${k}`);
      if (e.logos) assert.deepEqual(Object.keys(d.logos), Object.keys(e.logos), `${fn} ${e.id}: files`);
      if (sized) for (const [v, f] of Object.entries(e.logos)) for (const k of fileFields) assert.equal(d.logos[v][k], f[k], `${fn} ${e.id}: ${v} ${k}`);
      for (const v of variants) assert.equal(esm.logoUrl(d, "/x", v), esm.logoUrl(e, "/x", v), `${fn} ${e.id}: ${v}`);
      assert.equal(get(e.id), d, `${fn} ${e.id}: the same object each time`);
    }
    const ids = new Set(list.map((e) => e.id));
    for (const id of ["", "nope", "__proto__", "constructor", "toString", "vcb", "python", "khue-van-cac", "gs25", "pho-bo", "hsbc", null, undefined, 1]) {
      if (!ids.has(id)) assert.equal(get(id), undefined, `${fn}(${String(id)})`);
    }
  }
  // <BankMarquee> shows every bank, in the order of the full list.
  assert.deepEqual(draw.drawBanks(), esm.banks.map((b) => draw.drawBank(b.id)), "drawBanks: every bank, in order");
  assert.equal(draw.drawBanks(), draw.drawBanks(), "drawBanks: the same list each time");
  assert.ok(Object.isFrozen(draw.drawBanks()), "drawBanks: frozen");
  const size = (f) => readFileSync(join(pkgDir, f)).length;
  const full = JSON.stringify([esm.banks, esm.brands, esm.dishes, esm.lines, esm.tech, esm.flags]).length;
  assert.ok(size("dist/draw.js") * 4 < full, "dist/draw.js stays a fraction of the entries it stands for");
  console.log(`ok · dist/draw.js: ${esm.banks.length} banks, ${esm.brands.length} brands, ${esm.dishes.length} dishes, ${esm.lines.length} line icons, ${esm.tech.length} tech logos, ${esm.flags.length} flags in ${Math.round(size("dist/draw.js") / 1024)} KB`);
}

// Official brand pages: `verified` is added by hand after a claim (worker/claim.js). The rule shared by
// the build and the Worker (worker/claim-domains.js), then the real build run on a copy of the data.
{
  const { checkVerified, claimDomains, siteOf } = await import(pathToFileURL(join(pkgDir, "worker/claim-domains.js")).href);
  const gs25 = esm.brands.find((b) => b.id === "gs25");
  assert.deepEqual(claimDomains(gs25), ["gs25.com.vn"]);
  assert.deepEqual(claimDomains({ website: "https://www.vietcombank.com.vn/", cardsUrl: "https://www.vietcombank.com.vn/the" }), ["vietcombank.com.vn"]);
  assert.deepEqual(claimDomains({ name: "no website" }), []);
  assert.deepEqual(["shop.tiktok.com", "dut.udn.vn", "gs25.com.vn", "marketing.gs25.com.vn", "com.vn"].map(siteOf), ["tiktok.com", "udn.vn", "gs25.com.vn", "gs25.com.vn", "com.vn"]);
  const mark = (verified) => checkVerified("brand gs25", { ...gs25, verified });
  assert.deepEqual(mark(undefined), [], "no mark, nothing to check");
  assert.deepEqual(mark({ domain: "gs25.com.vn", date: "2026-12-12" }), []);
  assert.deepEqual(mark({ domain: "gs25.com.vn", date: "2026-12-12", guidelines: "https://gs25.com.vn/brand/" }), []);
  for (const [bad, why] of [
    [{ domain: "gs25-fake.com", date: "2026-12-12" }, /verified\.domain must be the brand's own domain \(gs25\.com\.vn\)/],
    [{ domain: "www.gs25.com.vn", date: "2026-12-12" }, /verified\.domain/],
    [{ date: "2026-12-12" }, /verified\.domain/],
    [{ domain: "gs25.com.vn", date: "2026-02-30" }, /verified\.date/],
    [{ domain: "gs25.com.vn", date: "12/12/2026" }, /verified\.date/],
    [{ domain: "gs25.com.vn", date: "2026-12-12", guidelines: "http://gs25.com.vn/" }, /verified\.guidelines/],
    [{ domain: "gs25.com.vn", date: "2026-12-12", files: [] }, /verified\.files is not a known field/],
    [true, /verified must be/],
    [["gs25.com.vn"], /verified must be/],
  ]) assert.match(mark(bad).join("\n"), why, JSON.stringify(bad));
  assert.match(checkVerified("brand mixue", { id: "mixue", verified: { domain: "mixue.vn", date: "2026-12-12" } }).join(), /it has no website/);
  // The data as it is: every mark passes, and meta.json carries it (for the CLI and MCP) exactly as written.
  for (const [kind, list] of [["brand", esm.brands], ["bank", esm.banks]]) for (const e of list) assert.deepEqual(checkVerified(`${kind} ${e.id}`, e), []);
  const raw = [...JSON.parse(readFileSync(join(pkgDir, "data/brands.json"), "utf8")), ...JSON.parse(readFileSync(join(pkgDir, "data/banks.json"), "utf8"))];
  for (const e of [...meta.brands, ...meta.banks]) assert.deepEqual(e.verified, raw.find((r) => r.id === e.id).verified, `meta.json ${e.id}`);

  // The real build, on a copy of the repository whose brands.json has a mark: kept in meta.json when it's
  // right, refused with the reason when it names another domain.
  const { mkdtempSync, mkdirSync, copyFileSync, symlinkSync, writeFileSync, readdirSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { spawnSync } = await import("node:child_process");
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-verified-"));
  try {
    mkdirSync(join(dir, "scripts"));
    for (const f of ["build.mjs", "address-check.mjs", "iconify.mjs"]) copyFileSync(join(pkgDir, "scripts", f), join(dir, "scripts", f));
    for (const f of ["logos", "src", "worker", "package.json"]) symlinkSync(join(pkgDir, f), join(dir, f));
    mkdirSync(join(dir, "data"));
    for (const f of readdirSync(join(pkgDir, "data"))) if (f !== "brands.json") symlinkSync(join(pkgDir, "data", f), join(dir, "data", f));
    const brandsData = JSON.parse(readFileSync(join(pkgDir, "data/brands.json"), "utf8"));
    const build = (verified) => {
      writeFileSync(join(dir, "data/brands.json"), JSON.stringify(brandsData.map((b) => (b.id === "gs25" ? { ...b, verified } : b))));
      return spawnSync("node", [join(dir, "scripts/build.mjs"), "--metadata", join(dir, "meta.json")], { encoding: "utf8" });
    };
    const good = build({ domain: "gs25.com.vn", date: "2026-12-12" });
    assert.equal(good.status, 0, good.stderr);
    const built = JSON.parse(readFileSync(join(dir, "meta.json"), "utf8"));
    assert.deepEqual(built.brands.find((b) => b.id === "gs25").verified, { domain: "gs25.com.vn", date: "2026-12-12" });
    assert.equal(built.brands.filter((b) => b.verified).length, 1);
    const bad = build({ domain: "gs25-fake.com", date: "2026-12-12" });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /brand gs25: verified\.domain must be the brand's own domain/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log("ok · verified marks: domain rule, data, meta.json and the build");
}

// The line icons as an Iconify set, "vnlogos/iconify" (scripts/iconify.mjs): every icon, in currentColor,
// grouped by province. @iconify/utils checks it further in scripts/svg/iconify.mjs, run here when installed.
{
  const req = createRequire(join(pkgDir, "package.json"));
  const set = req("vnlogos/iconify");
  assert.deepEqual(req("vnlogos/iconify/vnlogos-lines.json"), set);
  assert.equal(set.prefix, "vnlogos-lines");
  assert.equal(set.width, 24);
  assert.equal(set.info.total, esm.lines.length);
  assert.equal(set.info.license.spdx, "MIT");
  assert.deepEqual(Object.keys(set.icons), esm.lines.map((l) => l.id), "one icon per line icon");
  assert.deepEqual(Object.values(set.categories).flat().sort(), esm.lines.map((l) => l.id).sort(), "every icon in one category");
  for (const [id, icon] of Object.entries(set.icons)) {
    assert.ok(icon.body.startsWith('<g fill="none" stroke="currentColor"') && !/<(svg|title|text|image|style|script)\b|#[0-9a-f]{3,6}\b/i.test(icon.body), `iconify ${id}: drawing in currentColor only`);
  }
  if (existsSync(join(pkgDir, "scripts/svg/node_modules/@iconify/utils"))) {
    const { execFileSync } = await import("node:child_process");
    process.stdout.write(execFileSync("node", [join(pkgDir, "scripts/svg/iconify.mjs")]).toString());
  } else console.log("ok · Iconify set (pnpm --dir scripts/svg install to check it with @iconify/utils too)");
}

// Brand tiles are one shape: 512 px, corners rounded by 30% and clear, on the ground data/brands.json calls
// `background` (scripts/brand-tile.mjs). It reads PNGs with pngjs from scripts/svg, so it runs when that is installed.
{
  if (existsSync(join(pkgDir, "scripts/svg/node_modules/pngjs"))) {
    const { execFileSync } = await import("node:child_process");
    process.stdout.write(execFileSync("node", [join(pkgDir, "scripts/brand-tile.mjs"), "--check"]).toString());
  } else console.log("ok · brand tiles not checked (pnpm --dir scripts/svg install to check their corners and ground)");
}

// CLI: `add` writes components, refuses unknown ids and logos without a file.
{
  const { execFileSync, spawnSync } = await import("node:child_process");
  const { mkdtempSync, readFileSync: read, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-cli-"));
  const bin = join(pkgDir, "bin/vnlogos.js");
  execFileSync("node", [bin, "add", "hsbc", "7-eleven", "pho-bo"], { cwd: dir, stdio: "pipe" });
  const pho = read(join(dir, "components/logos/pho-bo.jsx"), "utf8");
  assert.ok(pho.includes("export function PhoBoLogo") && pho.includes('variant === "seal"'));
  const hsbc = read(join(dir, "components/logos/hsbc.jsx"), "utf8");
  assert.ok(hsbc.includes("export function HsbcLogo") && hsbc.includes('variant === "mono"'));
  assert.ok(read(join(dir, "components/logos/7-eleven.jsx"), "utf8").includes("export function Logo7Eleven"));
  assert.equal(spawnSync("node", [bin, "add", "nope"], { cwd: dir }).status, 1, "unknown id");

  // Line icons: their own file and name; a dish id stays the dish unless --lines.
  execFileSync("node", [bin, "add", "khue-van-cac", "bun-bo-hue"], { cwd: dir, stdio: "pipe" });
  const khue = read(join(dir, "components/logos/khue-van-cac-icon.jsx"), "utf8");
  assert.ok(khue.includes("export function KhueVanCacIcon") && khue.includes("<path d="), "line icon component");
  assert.ok(read(join(dir, "components/logos/bun-bo-hue.jsx"), "utf8").includes("BunBoHueLogo"), "dish wins without --lines");
  execFileSync("node", [bin, "add", "bun-bo-hue", "--lines"], { cwd: dir, stdio: "pipe" });
  assert.ok(read(join(dir, "components/logos/bun-bo-hue-icon.jsx"), "utf8").includes("BunBoHueIcon"), "--lines picks the icon");
  assert.ok(execFileSync("node", [bin, "info", "khue-van-cac"], { cwd: dir }).toString().includes("Hà Nội"), "info line icon");
  const listed = execFileSync("node", [bin, "list", "--lines", "ha noi"], { cwd: dir }).toString();
  assert.ok(listed.includes("khue-van-cac") && /\b\d+ line icons\b/.test(listed) && !listed.includes("dish ·"), "list --lines");
  // --lines still finds logos that have no line icon.
  execFileSync("node", [bin, "add", "--lines", "mi-quang", "tcb"], { cwd: dir, stdio: "pipe" });
  assert.ok(read(join(dir, "components/logos/tcb.jsx"), "utf8").includes("TcbLogo"), "--lines keeps logo ids");
  // Tech logos: added by id like any logo, with their colour, one-colour and dark versions.
  execFileSync("node", [bin, "add", "python", "adobe-photoshop", "golang"], { cwd: dir, stdio: "pipe" });
  const py = read(join(dir, "components/logos/python.jsx"), "utf8");
  assert.ok(py.includes("export function PythonLogo") && py.includes('variant === "mono"') && !py.includes("dark"), "tech component");
  assert.ok(read(join(dir, "components/logos/adobe-photoshop.jsx"), "utf8").includes('variant === "dark" ? dark : icon'), "tech dark version");
  assert.ok(read(join(dir, "components/logos/golang.jsx"), "utf8").includes("export function GolangLogo"), "golang is the language");
  const techList = execFileSync("node", [bin, "list", "--tech", "python"], { cwd: dir }).toString();
  assert.ok(techList.includes("python") && techList.includes("tech · Languages") && !techList.includes("dish ·"), "list --tech");
  assert.ok(execFileSync("node", [bin, "info", "golang"], { cwd: dir }).toString().includes("<TechLogo tech=\"golang\" />"), "info tech");
  // Bad input fails loudly and writes nothing.
  const status = (...a) => spawnSync("node", [bin, ...a], { cwd: dir }).status;
  assert.equal(status("add", "vcb", "--dir"), 1, "--dir without a value");
  assert.equal(status("add", "vcb", "--dir", "--js"), 1, "--dir followed by a flag");
  assert.equal(status("add", "vcb", "--overwite"), 1, "unknown option");
  assert.equal(status("toString"), 1, "Object.prototype names are not commands");
  assert.equal(status("info"), 1, "info without an id");
  assert.equal(status("add", "-h"), 0, "-h after a command shows help");
  // copy keeps files that are already there.
  execFileSync("node", [bin, "copy", "out", "--banks"], { cwd: dir, stdio: "pipe" });
  const { writeFileSync: write } = await import("node:fs");
  write(join(dir, "out/banks/vcb.svg"), "mine");
  execFileSync("node", [bin, "copy", "out", "--banks"], { cwd: dir, stdio: "pipe" });
  assert.equal(read(join(dir, "out/banks/vcb.svg"), "utf8"), "mine", "copy keeps existing files");
  // Vue and Svelte: picked from package.json, or by flag; files are named after the component.
  const vueDir = join(dir, "vue-app");
  const { mkdirSync: mkdir } = await import("node:fs");
  mkdir(join(vueDir, "src"), { recursive: true });
  write(join(vueDir, "package.json"), JSON.stringify({ dependencies: { vue: "^3.5.0" } }));
  execFileSync("node", [bin, "add", "hsbc", "khue-van-cac", "pho-bo"], { cwd: vueDir, stdio: "pipe" });
  const hsbcVue = read(join(vueDir, "src/components/logos/HsbcLogo.vue"), "utf8");
  assert.ok(hsbcVue.includes("<script setup>") && hsbcVue.includes("v-if=\"variant === 'mono'\"") && hsbcVue.includes("'-webkit-mask': mask"), "Vue SFC");
  assert.ok(read(join(vueDir, "src/components/logos/KhueVanCacIcon.vue"), "utf8").includes(':stroke-width="strokeWidth"'), "Vue line icon");
  const kitDir = join(dir, "kit-app");
  mkdir(join(kitDir, "src/lib"), { recursive: true });
  write(join(kitDir, "package.json"), JSON.stringify({ devDependencies: { "@sveltejs/kit": "^2.0.0", svelte: "^5.0.0" } }));
  write(join(kitDir, "tsconfig.json"), "{}");
  const kitOut = execFileSync("node", [bin, "add", "hsbc", "khue-van-cac"], { cwd: kitDir }).toString();
  assert.ok(kitOut.includes('from "$lib/components/logos/HsbcLogo.svelte"'), "SvelteKit import through $lib");
  const hsbcSvelte = read(join(kitDir, "src/lib/components/logos/HsbcLogo.svelte"), "utf8");
  assert.ok(hsbcSvelte.includes('<script lang="ts">') && hsbcSvelte.includes("$props()") && hsbcSvelte.includes('{#if variant === "mono"}'), "Svelte component");
  execFileSync("node", [bin, "add", "gs25", "--vue", "--dir", "forced"], { cwd: kitDir, stdio: "pipe" });
  assert.ok(existsSync(join(kitDir, "forced/Gs25Logo.vue")), "--vue wins over package.json");
  assert.equal(status("add", "gs25", "--vue", "--svelte"), 1, "one framework at a time");
  // --json: plain data for scripts and agents, no colour codes, the same ids as the text output.
  const runJson = (...a) => JSON.parse(execFileSync("node", [bin, ...a], { cwd: dir }).toString());
  const hueRows = runJson("list", "hue", "--json");
  assert.ok(hueRows.some((r) => r.kind === "line" && r.id === "bun-bo-hue" && r.add.endsWith("--lines")), "list --json line twin");
  const dishRow = hueRows.find((r) => r.kind === "dish" && r.id === "bun-bo-hue");
  assert.equal(dishRow.addLineIcon, "npx vnlogos add bun-bo-hue --lines", "list --json points to the line icon");
  assert.equal(runJson("list", "--banks", "--json").length, meta.banks.length, "list --banks --json");
  assert.deepEqual(runJson("list", "zzzz-nothing", "--json"), [], "list --json with no match is an empty array");
  const [vcbInfo] = runJson("info", "vcb", "--json");
  assert.equal(vcbInfo.files[0].path, "logos/banks/vcb.svg");
  assert.equal(vcbInfo.files[0].url, `https://cdn.jsdelivr.net/npm/vnlogos@${meta.version}/logos/banks/vcb.svg`);
  assert.ok(existsSync(join(pkgDir, vcbInfo.files[0].path)), "info --json paths point at real files");
  const badInfo = spawnSync("node", [bin, "info", "vcb", "nope", "--json"], { cwd: dir });
  assert.equal(badInfo.status, 1, "info --json with an unknown id");
  assert.equal(JSON.parse(badInfo.stdout.toString()).length, 1, "known ids are still printed");
  // skill: writes SKILL.md where the agent looks for it, and keeps an earlier copy.
  execFileSync("node", [bin, "skill"], { cwd: join(vueDir, "src"), stdio: "pipe" });
  const skillFile = join(vueDir, ".claude/skills/vnlogos/SKILL.md");
  assert.equal(read(skillFile, "utf8"), read(join(pkgDir, "skills/vnlogos/SKILL.md"), "utf8"), "skill goes to the project root");
  write(skillFile, "mine");
  execFileSync("node", [bin, "skill"], { cwd: vueDir, stdio: "pipe" });
  assert.equal(read(skillFile, "utf8"), "mine", "skill keeps an existing copy");
  execFileSync("node", [bin, "skill", "--overwrite"], { cwd: vueDir, stdio: "pipe" });
  assert.notEqual(read(skillFile, "utf8"), "mine", "--overwrite updates it");
  execFileSync("node", [bin, "skill", "--dir", ".agents/skills"], { cwd: vueDir, stdio: "pipe" });
  assert.ok(existsSync(join(vueDir, ".agents/skills/vnlogos/SKILL.md")), "skill --dir");
  execFileSync("node", [bin, "skill", "--global"], { cwd: dir, stdio: "pipe", env: { ...process.env, HOME: join(dir, "home") } });
  assert.ok(existsSync(join(dir, "home/.claude/skills/vnlogos/SKILL.md")), "skill --global");
  assert.equal(status("skill", "vcb"), 1, "skill takes no ids");
  assert.equal(status("skill", "--global", "--dir", "x"), 1, "one place at a time");

  rmSync(dir, { recursive: true, force: true });
  console.log("ok · CLI add (React, Vue, Svelte), list, info, copy, --json, skill");
}

// What each release changed (data/changes.json, from scripts/changes.mjs) and `vnlogos check`.
{
  const { execFileSync, spawnSync } = await import("node:child_process");
  const { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { fileKey, drawingKey } = await import(pathToFileURL(join(pkgDir, "bin/component.js")).href);
  const changes = JSON.parse(readFileSync(join(pkgDir, "data/changes.json"), "utf8"));
  const versions = changes.releases.map((r) => r.version);
  assert.equal(fileKey(Buffer.from("hello\n")), "ce013625030b", "fileKey is the git blob hash");
  assert.ok(versions.length >= 12 && versions.includes("0.1.0"), "every release since 0.1.0");
  assert.ok(versions.every((v, i) => i === 0 || v !== versions[i - 1]) && changes.releases.every((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.date)), "releases are dated");
  const ids = new Set(meta.banks.concat(meta.brands, meta.dishes, meta.lines, meta.tech, meta.flags).map((e) => e.id));
  for (const r of changes.releases.slice(0, 1)) {
    for (const list of [...Object.values(r.added), ...Object.values(r.redrawn)]) for (const id of list) assert.ok(ids.has(id), `changes ${r.version}: ${id} is a logo`);
  }
  assert.ok(Object.entries(changes.past).every(([k, v]) => /^[0-9a-f]{12}$/.test(k) && /^(bank|brand|dish|line|tech|flag):[a-z0-9-]+@\d+\.\d+\.\d+$/.test(v) && versions.includes(v.split("@")[1])), "past: hash → kind:id@version");
  assert.deepEqual(JSON.parse(readFileSync(join(pkgDir, "dist/changes.json"), "utf8")).past, changes.past, "build ships the past files for check");
  assert.deepEqual(JSON.parse(readFileSync(join(pkgDir, "dist/changes.json"), "utf8")).same, changes.same ?? {}, "build ships the re-encoded files for check");
  // Up to date with the tags, when this clone has them (CI checks out one commit without tags).
  const tagged = spawnSync("git", ["tag", "-l", "v*"], { cwd: pkgDir }).stdout?.toString().trim();
  const shallow = spawnSync("git", ["rev-parse", "--is-shallow-repository"], { cwd: pkgDir }).stdout?.toString().trim() === "true";
  if (tagged && !shallow) assert.equal(spawnSync("node", [join(pkgDir, "scripts/changes.mjs"), "--check"], { cwd: pkgDir }).status, 0, "data/changes.json is stale: run node scripts/changes.mjs");

  // check, against a copy of the package whose changes.json knows a made-up older VCB, Phở bò
  // and Khuê Văn Các, a removed logo, and nothing else.
  const tmp = mkdtempSync(join(tmpdir(), "vnlogos-check-"));
  const pkg = join(tmp, "pkg");
  mkdirSync(join(pkg, "dist"), { recursive: true });
  cpSync(join(pkgDir, "bin"), join(pkg, "bin"), { recursive: true });
  symlinkSync(join(pkgDir, "logos"), join(pkg, "logos"), "dir");
  cpSync(join(pkgDir, "dist/meta.json"), join(pkg, "dist/meta.json"));
  cpSync(join(pkgDir, "package.json"), join(pkg, "package.json")); // "type": "module" for bin/
  const oldVcb = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg">\n  <title>old vcb</title>\n</svg>\n');
  const oldPho = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><title>old pho</title></svg>');
  const oldGone = Buffer.from("old logo of a shop that asked to be removed");
  const oldKhue = '<svg viewBox="0 0 24 24"><title>Khuê Văn Các</title><path d="M4 4h16"/></svg>';
  // a TCB file from before a re-encoding (scripts/svg/svg.mjs): smaller now, the same picture
  const oldTcb = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><title>tcb before svgo</title></svg>');
  const tcbNow = fileKey(readFileSync(join(pkgDir, "logos/banks/tcb.svg")));
  writeFileSync(join(pkg, "dist/changes.json"), JSON.stringify({ releases: [{ version: "0.0.2" }, { version: "0.0.1" }], past: {
    [fileKey(oldVcb)]: "bank:vcb@0.0.2", [fileKey(oldPho)]: "dish:pho-bo@0.0.2", [fileKey(oldGone)]: "brand:no-such-shop@0.0.2", [drawingKey(oldKhue)]: "line:khue-van-cac@0.0.2",
  }, same: { [fileKey(oldTcb)]: tcbNow } }));
  const bin = join(pkg, "bin/vnlogos.js");
  const app = join(tmp, "app");
  mkdirSync(join(app, "src"), { recursive: true });
  writeFileSync(join(app, "package.json"), JSON.stringify({ dependencies: { react: "^19.0.0" } }));
  writeFileSync(join(app, "tsconfig.json"), "{}");
  const run = (...a) => spawnSync("node", [bin, ...a], { cwd: app });
  // The CLI's own words go in the message, so a failure in CI says why.
  const exits = (r, code, what) => assert.equal(r.status, code, `${what}\n${r.stdout}${r.stderr}`);
  exits(run("check"), 0, "check with nothing to check");
  execFileSync("node", [bin, "add", "vcb", "pho-bo", "khue-van-cac", "gs25"], { cwd: app, stdio: "pipe" });
  execFileSync("node", [bin, "add", "tcb", "--vue", "--dir", "vue"], { cwd: app, stdio: "pipe" });
  execFileSync("node", [bin, "copy", "public/logos", "--banks"], { cwd: app, stdio: "pipe" });
  const clean = run("check");
  exits(clean, 0, "fresh files are up to date");
  assert.match(clean.stdout.toString(), /up to date with vnlogos/);
  // Age them: the old files go back into the components and the copied folder.
  const comps = join(app, "src/components/logos");
  const uri = (b) => `data:image/svg+xml;base64,${b.toString("base64")}`;
  const vcbTsx = readFileSync(join(comps, "vcb.tsx"), "utf8");
  writeFileSync(join(comps, "vcb.tsx"), vcbTsx.replace(/data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+/, uri(oldVcb)));
  writeFileSync(join(comps, "pho-bo.tsx"), readFileSync(join(comps, "pho-bo.tsx"), "utf8").replace(/data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+/, uri(oldPho)));
  const khue = readFileSync(join(comps, "khue-van-cac-icon.tsx"), "utf8");
  writeFileSync(join(comps, "khue-van-cac-icon.tsx"), khue.slice(0, khue.indexOf("</title>")) + '</title>\n      <path d="M4 4h16"/>\n    </svg>\n  );\n}\n');
  writeFileSync(join(app, "public/logos/banks/vcb.svg"), oldVcb);
  writeFileSync(join(app, "public/logos/banks/vcb.png"), oldVcb); // a PNG that became an SVG, beside its successor
  writeFileSync(join(app, "src/old-logo.png"), oldGone);
  writeFileSync(join(app, "public/logos/banks/tcb.svg"), oldTcb);
  writeFileSync(join(comps, "gs25.tsx"), readFileSync(join(comps, "gs25.tsx"), "utf8").replace("base64,iVBORw0KGgoAAAANSUhEUgAA", "base64,iVBORw0KGgoAAAANSUhEUgAB"));
  const stale = run("check");
  const text = stale.stdout.toString();
  exits(stale, 1, "check exits 1 when something is out of date");
  assert.match(text, /✗ src\/components\/logos\/vcb\.tsx {2}Vietcombank, from before 0\.0\.2/);
  assert.match(text, /✗ src\/components\/logos\/khue-van-cac-icon\.tsx/, "line icons are known by their drawing");
  assert.match(text, /src\/old-logo\.png .*removed from vnlogos/);
  assert.match(text, /• src\/components\/logos\/gs25\.tsx {2}changed by hand/);
  assert.match(text, /replaced by vcb\.svg: delete this file/);
  assert.ok(!/tcb|HsbcLogo/.test(text.split("\n").filter((l) => l.startsWith("✗")).join("\n")), "up-to-date files are not reported");
  assert.ok(text.includes("npx vnlogos@" + meta.version + " add khue-van-cac pho-bo vcb --dir src/components/logos --overwrite"), "one add command per folder");
  assert.ok(text.includes("npx vnlogos@" + meta.version + " copy public/logos --banks --overwrite"), "copy command for the copied folder");
  const report = JSON.parse(run("check", "--json").stdout.toString());
  assert.equal(report.outOfDate, 6);
  assert.equal(report.files.find((f) => f.file === "public/logos/banks/tcb.svg").state, "ok", "a re-encoded file is up to date");
  assert.equal(report.files.find((f) => f.file === "src/components/logos/pho-bo.tsx").changed, "0.0.2");
  assert.equal(report.files.find((f) => f.file === "vue/TcbLogo.vue").state, "ok");
  // Running the printed commands (and deleting what it says) brings everything up to date.
  execFileSync("node", [bin, "add", "khue-van-cac", "pho-bo", "vcb", "--dir", "src/components/logos", "--overwrite"], { cwd: app, stdio: "pipe" });
  execFileSync("node", [bin, "copy", "public/logos", "--banks", "--overwrite"], { cwd: app, stdio: "pipe" });
  rmSync(join(app, "public/logos/banks/vcb.png"));
  rmSync(join(app, "src/old-logo.png"));
  exits(run("check"), 0, "the update commands fix it");
  // The same files checked out with CRLF line ends (git on Windows): still known, current or old.
  const crlf = (f, b) => writeFileSync(f, b.toString("utf8").replace(/\r?\n/g, "\r\n"));
  const stateOf = (f) => JSON.parse(run("check", "--json").stdout.toString()).files.find((x) => x.file === f)?.state;
  const copied = join(app, "public/logos/banks/vcb.svg");
  assert.ok(readFileSync(copied).includes(10), "the shipped SVG has line ends to turn into CRLF");
  crlf(copied, readFileSync(copied));
  assert.equal(stateOf("public/logos/banks/vcb.svg"), "ok", "a current SVG with CRLF line ends is up to date");
  crlf(copied, oldVcb);
  assert.equal(stateOf("public/logos/banks/vcb.svg"), "outdated", "an old SVG with CRLF line ends is out of date");
  assert.equal(run("check", "nope").status, 1, "check needs a real folder");
  rmSync(tmp, { recursive: true, force: true });
  console.log(`ok · changes in ${versions.length} releases, ${Object.keys(changes.past).length} replaced files; CLI check`);
}

// MCP server: `npx vnlogos mcp` speaks JSON-RPC over stdio and its tools give what the CLI gives.
{
  const { execFileSync, spawn } = await import("node:child_process");
  const { mkdtempSync, mkdirSync: mkdir, readFileSync: read, rmSync, writeFileSync: write } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const project = mkdtempSync(join(tmpdir(), "vnlogos-mcp-"));
  mkdir(join(project, "src"));
  write(join(project, "package.json"), JSON.stringify({ dependencies: { vue: "^3.5.0" } }));

  const child = spawn("node", [join(pkgDir, "bin/vnlogos.js"), "mcp"], { stdio: ["pipe", "pipe", "pipe"] });
  const waiting = new Map();
  let buffer = "";
  child.stdout.setEncoding("utf8");
  child.stdout.on("data", (chunk) => {
    buffer += chunk;
    for (let nl; (nl = buffer.indexOf("\n")) !== -1; buffer = buffer.slice(nl + 1)) {
      const msg = JSON.parse(buffer.slice(0, nl));
      waiting.get(msg.id)?.(msg);
      waiting.delete(msg.id);
    }
  });
  let next = 1;
  const rpc = (method, params) => new Promise((done, failed) => {
    const id = next++;
    const timer = setTimeout(() => failed(new Error(`MCP ${method}: no answer`)), 10000);
    waiting.set(id, (msg) => { clearTimeout(timer); done(msg); });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  });
  const call = async (name, args) => (await rpc("tools/call", { name, arguments: args })).result;
  const data = async (name, args) => {
    const result = await call(name, args);
    assert.ok(!result.isError, `${name}: ${result.content?.[0]?.text}`);
    assert.deepEqual(JSON.parse(result.content[0].text), result.structuredContent, `${name}: text and structuredContent agree`);
    return result.structuredContent;
  };

  const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } });
  assert.equal(init.result.protocolVersion, "2025-06-18", "echoes a protocol version it knows");
  assert.equal(init.result.serverInfo.version, meta.version);
  assert.ok(init.result.capabilities.tools && init.result.instructions.includes("Never guess an id"));
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  assert.deepEqual((await rpc("ping")).result, {});
  const { tools } = (await rpc("tools/list")).result;
  assert.deepEqual(tools.map((t) => t.name).sort(), ["add", "info", "match", "search"]);
  for (const t of tools) assert.ok(t.description.length > 50 && t.inputSchema.type === "object" && t.annotations, `${t.name} schema`);
  assert.equal(tools.filter((t) => t.annotations.readOnlyHint).length, 3, "only add writes");
  assert.equal(tools.find((t) => t.name === "add").annotations.destructiveHint, true, "add can replace files (overwrite)");

  // search: the same rows as `list --json`, cut to limit.
  const listed = JSON.parse(execFileSync("node", [join(pkgDir, "bin/vnlogos.js"), "list", "hue", "--json"]).toString());
  const hue = await data("search", { query: "hue", limit: 200 });
  assert.equal(hue.total, listed.length);
  assert.deepEqual(hue.results, listed.slice(0, 200), "search = list --json");
  const lines = await data("search", { query: "ha noi", kinds: ["line"], limit: 3 });
  assert.ok(lines.total > 3 && lines.results.length === 3 && lines.more && lines.results.every((r) => r.kind === "line" && r.province === "ha-noi"), "search by province, kinds, limit");
  assert.deepEqual((await data("search", { query: "zzzz-nothing" })).results, []);
  assert.ok((await call("search", { kinds: ["banana"] })).isError, "unknown kind is a tool error");

  // info: the same records as `info --json`; unknown ids come back with close ids.
  const info = await data("info", { ids: ["vcb", "Phở Bò", "nope-xyz"] });
  assert.deepEqual(info.items, JSON.parse(execFileSync("node", [join(pkgDir, "bin/vnlogos.js"), "info", "vcb", "pho-bo", "--json"]).toString()));
  assert.equal(info.items[0].files[0].url, `https://cdn.jsdelivr.net/npm/vnlogos@${meta.version}/logos/banks/vcb.svg`);
  assert.deepEqual(info.notFound.map((n) => n.id), ["nope-xyz"]);
  assert.equal((await data("info", { ids: ["bun-bo-hue"], lines: true })).items[0].kind, "line", "info lines");
  assert.ok((await call("info", {})).isError, "info needs ids");

  // add: writes into the given project, picking Vue from its package.json, and keeps existing files.
  const added = await data("add", { ids: ["hsbc", "khue-van-cac", "nope"], project });
  assert.equal(added.framework, "vue");
  assert.deepEqual(added.written.map((w) => w.file), ["src/components/logos/HsbcLogo.vue", "src/components/logos/KhueVanCacIcon.vue"]);
  assert.ok(read(join(project, "src/components/logos/HsbcLogo.vue"), "utf8").includes("<script setup>"));
  assert.equal(added.import, 'import HsbcLogo from "./src/components/logos/HsbcLogo.vue";');
  assert.deepEqual(added.problems.map((p) => [p.id, p.reason]), [["nope", "unknown"]]);
  write(join(project, "src/components/logos/HsbcLogo.vue"), "mine");
  const again = await data("add", { ids: ["hsbc"], project, framework: "vue" });
  assert.equal(again.kept[0].file, "src/components/logos/HsbcLogo.vue");
  assert.equal(read(join(project, "src/components/logos/HsbcLogo.vue"), "utf8"), "mine", "add keeps existing files");
  const react = await data("add", { ids: ["python"], project, framework: "react", language: "ts", dir: "ui/logos" });
  assert.ok(existsSync(join(project, "ui/logos/python.tsx")) && react.written[0].component === "PythonLogo", "framework, language, dir");
  for (const dir of ["../outside", "ui/../../outside", tmpdir()]) {
    assert.ok((await call("add", { ids: ["vcb"], project, dir })).isError, `dir ${dir} must stay inside project`);
  }
  assert.ok(!existsSync(join(project, "../outside")), "nothing written next to the project");
  // A folder without its own package.json is still the project: nothing goes into the one above it.
  const sub = join(project, "packages/site");
  mkdir(sub, { recursive: true });
  const nested = await data("add", { ids: ["vcb"], project: sub, framework: "react", language: "js" });
  assert.equal(nested.written[0].file, "components/logos/vcb.jsx");
  assert.ok(existsSync(join(sub, "components/logos/vcb.jsx")));
  assert.ok((await call("add", { ids: ["vcb"], project: "relative/path" })).isError, "project must be absolute");
  assert.ok((await call("add", { ids: ["vcb"], project: join(project, "package.json") })).isError, "project must be a folder");

  // match: the package's matchBrand, with the logo.
  const matched = await data("match", { statements: ["POS GS25 HCM", "MINISTOP Q.3", "random shop"] });
  assert.deepEqual(matched.results.map((r) => r.brand?.id ?? null), ["gs25", "ministop", null]);
  assert.equal(matched.results[0].brand.logo, `https://cdn.jsdelivr.net/npm/vnlogos@${meta.version}/logos/brands/gs25.png`);
  for (let i = 0; i < statements.length; i += 50) {
    const chunk = statements.slice(i, i + 50);
    const { results } = await data("match", { statements: chunk.map(([line]) => line) });
    chunk.forEach(([line, id], j) => assert.equal(results[j].brand?.id ?? null, id, `match ${JSON.stringify(line)}`));
  }
  assert.ok((await call("match", { statements: Array(51).fill("x") })).isError, "at most 50 lines at once");

  // Protocol edges: unknown tools and methods are JSON-RPC errors; bad JSON gets a parse error.
  assert.equal((await rpc("tools/call", { name: "nope", arguments: {} })).error.code, -32602);
  assert.equal((await rpc("no/such/method")).error.code, -32601);
  const parse = new Promise((done) => waiting.set(null, done));
  child.stdin.write("not json\n");
  assert.equal((await parse).error.code, -32700);

  child.stdin.end();
  await new Promise((done) => child.on("close", done));
  rmSync(project, { recursive: true, force: true });
  console.log("ok · MCP server (search, info, add, match over stdio)");
}

// server.json, the official MCP registry listing: the registry fetches registry.npmjs.org/vnlogos/<version>
// and refuses the listing unless that package's mcpName is the server name, so both must agree with package.json.
{
  const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));
  const server = JSON.parse(readFileSync(join(pkgDir, "server.json"), "utf8"));
  assert.equal(server.version, pkg.version, "server.json version = package.json version (npm run build syncs it)");
  assert.equal(server.name, pkg.mcpName, "server.json name = package.json mcpName");
  assert.match(server.name, /^io\.github\.RinNguyens\/[a-zA-Z0-9._-]+$/, "GitHub sign-in only grants io.github.RinNguyens/*");
  assert.match(server.$schema, /^https:\/\/static\.modelcontextprotocol\.io\/schemas\/\d{4}-\d{2}-\d{2}\/server\.schema\.json$/);
  assert.ok(server.description.length <= 100, "registry caps description at 100 characters");
  assert.equal(server.packages.length, 1);
  const [npm] = server.packages;
  assert.deepEqual(
    [npm.registryType, npm.identifier, npm.version, npm.transport.type],
    ["npm", pkg.name, pkg.version, "stdio"],
    "server.json points at this npm package and version, over stdio",
  );
  assert.deepEqual(npm.packageArguments, [{ type: "positional", value: "mcp" }], "runs as `npx vnlogos mcp`");
  console.log(`ok · server.json (${server.name} ${server.version})`);
}

// The Agent Skill: valid front matter, ships in the package, and the Claude Code plugin finds it.
{
  const skill = readFileSync(join(pkgDir, "skills/vnlogos/SKILL.md"), "utf8");
  const front = skill.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(front, "SKILL.md starts with front matter");
  assert.match(front[1], /^name: vnlogos$/m, "skill name");
  const description = front[1].match(/^description: (.+)$/m)?.[1] || "";
  assert.ok(description.length > 50 && description.length <= 1024, "skill description length");
  const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));
  assert.ok(pkg.files.includes("skills"), "the npm package ships skills/");
  const market = JSON.parse(readFileSync(join(pkgDir, ".claude-plugin/marketplace.json"), "utf8"));
  for (const plugin of market.plugins)
    for (const path of plugin.skills) assert.ok(existsSync(join(pkgDir, plugin.source, path, "SKILL.md")), `plugin skill ${path}`);
  console.log("ok · Agent Skill and Claude Code plugin");
}

// Trademark guards: the rules in TRADEMARKS.md, checked so a release can't break them by accident.
{
  const { readdirSync } = await import("node:fs");
  const read = (p) => readFileSync(join(pkgDir, p), "utf8");
  const pkg = JSON.parse(read("package.json"));
  const license = read("LICENSE"), trademarks = read("TRADEMARKS.md");

  // LICENSE stays the plain MIT text so GitHub and package registries detect it as MIT;
  // which folders it covers is spelled out in TRADEMARKS.md instead.
  assert.ok(license.startsWith("MIT License\n\nCopyright (c) "), "LICENSE must stay the plain MIT text");
  assert.ok(!/logos\//.test(license), "say which folders MIT covers in TRADEMARKS.md, not in LICENSE");

  // Every logo folder is named in TRADEMARKS.md, so a new folder can't ship
  // without saying whose it is.
  for (const dir of [...readdirSync(join(pkgDir, "logos")).map((d) => `logos/${d}/`), "extra/logos/"]) {
    assert.ok(trademarks.includes(`\`${dir}\``), `TRADEMARKS.md does not say who owns ${dir}`);
  }

  // The npm package carries the trademark notice and never the paid collection or its previews.
  assert.ok(pkg.files.includes("TRADEMARKS.md"), "package.json files must include TRADEMARKS.md");
  for (const f of pkg.files) assert.ok(!/^(premium|site)\b/.test(f), `package.json files must not publish ${f}`);
  assert.ok(/^premium\/$/m.test(read(".gitignore")), ".gitignore must keep premium/ out of git");

  // Logos removed at the owner's request never come back.
  const { removed } = JSON.parse(read("data/removed.json"));
  const sources = JSON.parse(read("extra/sources.json"));
  const shipped = new Set([...esm.brands.map((b) => b.id), ...esm.banks.map((b) => b.id), ...sources.map((s) => s.id)]);
  for (const id of removed) assert.ok(!shipped.has(id), `${id} was removed at its owner's request; it can't be added back`);

  // Every company logo in extra/ says where it came from; a redraw needs the official image it traced.
  for (const s of sources) {
    if (s.status !== "ok") { assert.ok(!s.files, `${s.id}: not_found but has files`); continue; }
    assert.ok(["source-svg", "site-inline-svg", "redrawn"].includes(s.method), `${s.id}: unknown method ${s.method}`);
    assert.ok(/^https:\/\//.test(s.source ?? ""), `${s.id}: needs an https source link`);
    for (const f of Object.values(s.files ?? {})) assert.ok(existsSync(join(pkgDir, "extra", f)), `${s.id}: missing extra/${f}`);
  }

  // The paid Pro collection is hand-drawn only: its page data names no bank or brand.
  // Names match with their capitals, so "Thanh long Châu Thành" is not the Long Châu pharmacy.
  // Brand names that are also the name of a place, which the heritage drawings may name.
  const PLACES = new Set(["hoa-binh", "Hòa Bình", "Mường Thanh"]);
  if (existsSync(join(pkgDir, "extra/pro/pro.json"))) {
    const pro = read("extra/pro/pro.json").replace(/https?:\/\/\S+/g, "");
    const names = [...esm.brands, ...esm.banks, ...sources.filter((s) => s.status === "ok")].flatMap((b) => [b.id, b.name]).filter((n) => n.length > 3 && !PLACES.has(n));
    for (const n of new Set(names)) {
      const re = new RegExp(`(?<![\\p{L}\\d-])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\d-])`, "u");
      assert.ok(!re.test(pro), `extra/pro/pro.json mentions "${n}": Pro must not use any bank or brand`);
    }
  }
  console.log(`ok · trademark guards (${removed.length} removed, ${sources.length} sourced companies)`);
}

// vnlogos.com's _headers: the sandbox policy for a logo opened on its own must reach every logo file and
// no page. A rule on /logos/* once caught /logos/, /logos/global/ and /logos/tech/, which then loaded
// with no script, style or picture.
{
  const rules = [];
  for (const line of readFileSync(join(pkgDir, "web/public/_headers"), "utf8").split("\n")) {
    if (line.startsWith("/")) rules.push({ path: line.trim(), headers: [] });
    else if (/^\s+\S/.test(line) && rules.length) rules.at(-1).headers.push(line.trim());
  }
  const glob = (p) => new RegExp(`^${p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/:\w+/g, "[^/]+")}$`);
  const sandboxed = rules.filter((r) => r.headers.some((h) => /^content-security-policy:.*\bsandbox\b/i.test(h))).map((r) => glob(r.path));
  const generated = join(pkgDir, "web/src/generated/pages.json");
  const pages = new Set(["", "logos/", "logos/global/", "logos/tech/", ...(existsSync(generated) ? JSON.parse(readFileSync(generated, "utf8")).pages : [])]);
  for (const p of pages) assert.ok(!sandboxed.some((re) => re.test(`/${p}`)), `web/public/_headers: the sandbox policy would cover the page /${p}`);
  const logoFiles = [...esm.banks.flatMap((b) => Object.values(b.logos)), ...esm.brands.flatMap((b) => [b.logo, b.wordmark]), ...esm.dishes.flatMap((d) => Object.values(d.logos)), ...esm.lines.map((l) => l.logo), ...esm.flags.flatMap((f) => Object.values(f.logos))].filter(Boolean);
  for (const f of logoFiles) assert.ok(sandboxed.some((re) => re.test(`/logos/${f.file}`)), `web/public/_headers: no sandbox policy for /logos/${f.file}`);
  console.log(`ok · _headers sandbox: ${logoFiles.length} logo files covered, ${pages.size} pages left alone`);
}
