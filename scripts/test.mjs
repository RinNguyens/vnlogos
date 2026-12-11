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
assert.ok(esm.tech.length >= 1000, "tech logos");
assert.deepEqual(cjs.tech, esm.tech);
assert.deepEqual(cjs.techCategories, esm.techCategories);
assert.ok(esm.tech.every((l) => l.logos.icon && l.categories.every((c) => esm.techCategories.some((k) => k.slug === c))), "every tech logo has a colour file and known groups");

const files = [
  ...esm.brands.map((b) => b.logo),
  ...esm.banks.flatMap((b) => Object.values(b.logos)),
  ...esm.dishes.flatMap((d) => Object.values(d.logos)),
  ...esm.lines.map((l) => l.logo),
  ...esm.tech.flatMap((l) => Object.values(l.logos)),
].filter(Boolean);
for (const f of files) assert.ok(existsSync(join(pkgDir, "logos", f.file)), `missing ${f.file}`);
assert.equal(files.length, Object.keys(inline).length, "one inline export per logo file");

assert.ok(inline.brandGs25.startsWith("data:image/png;base64,"));
assert.ok(inline.bankVcb.startsWith("data:image/svg+xml;base64,"));
assert.ok(inline.bankScb.startsWith("data:image/png;base64,"));
assert.ok(inline.bankAcb.startsWith("data:image/svg+xml;base64,"));
assert.ok(inline.bankHsbcMono);
assert.ok(inline.brand7Eleven);
assert.ok(inline.dishPhoBo.startsWith("data:image/svg+xml;base64,"));
assert.ok(inline.dishBunBoHueSeal.startsWith("data:image/svg+xml;base64,"));
assert.ok(inline.lineKhueVanCac.startsWith("data:image/svg+xml;base64,"));
assert.ok(inline.lineBunBoHue && inline.dishBunBoHue, "a line icon and a dish may share an id");
assert.ok(inline.techPython.startsWith("data:image/svg+xml;base64,") && inline.techPythonMono);
assert.ok(inline.techGolang && inline.brandGo, "Go the language is golang; go is GO! the supermarket");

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

for (const mod of [esm, cjs]) {
  assert.equal(mod.matchBrand("MINISTOP Q.3")?.id, "ministop");
  assert.equal(mod.matchBrand("POS GS25 HCM")?.id, "gs25");
  assert.equal(mod.matchBrand("Bách hoá xanh Q7")?.id, "bach-hoa-xanh");
  assert.equal(mod.matchBrand("random shop"), undefined);
  // Lines shaped like real card statements (scripts/fixtures/statements.json), each with the brand a person expects.
  for (const [line, id] of statements) assert.equal(mod.matchBrand(line)?.id ?? null, id, `matchBrand(${JSON.stringify(line)})`);
  assert.equal(mod.logoUrl(mod.getBrand("gs25")), "/logos/brands/gs25.png");
  assert.equal(mod.logoUrl(mod.getBank("hsbc"), "https://cdn.example/x/", "mono"), "https://cdn.example/x/banks/hsbc-mono.svg");
  assert.equal(mod.logoUrl(mod.getBank("ncb")), undefined);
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
  const names = ["LogoProvider", "BrandTile", "BankLogo", "DishLogo", "LineIcon", "TechLogo"];
  // React-only so far.
  assert.ok(readFileSync(join(pkgDir, "dist/react.js"), "utf8").includes("export function BankMarquee("), "react BankMarquee");
  assert.ok(readFileSync(join(pkgDir, "dist/react.d.ts"), "utf8").includes("export declare function BankMarquee("), "react BankMarquee types");
  const vue = readFileSync(join(pkgDir, "dist/vue.js"), "utf8");
  const svelte = readFileSync(join(pkgDir, "dist/svelte/index.js"), "utf8");
  for (const n of names) {
    assert.ok(vue.includes(`export const ${n} = defineComponent(`), `vue ${n}`);
    assert.ok(svelte.includes(`as ${n} } from "./${n}.svelte"`) && existsSync(join(pkgDir, `dist/svelte/${n}.svelte`)), `svelte ${n}`);
  }
}

const meta = JSON.parse(readFileSync(join(pkgDir, "dist/meta.json"), "utf8"));
assert.equal(meta.brands.length, esm.brands.length);
assert.equal(meta.dishes.length, esm.dishes.length);
console.log(`ok · ${files.length} logo files, ${Object.keys(inline).length} inline exports`);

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
  assert.equal(spawnSync("node", [bin, "add", "ncb"], { cwd: dir }).status, 1, "ncb has no file");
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
  assert.equal(status("info", "ncb"), 0, "info on a logo without a file");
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
  const [vcbInfo, ncbInfo] = runJson("info", "vcb", "ncb", "--json");
  assert.equal(vcbInfo.files[0].path, "logos/banks/vcb.svg");
  assert.equal(vcbInfo.files[0].url, `https://cdn.jsdelivr.net/npm/vnlogos@${meta.version}/logos/banks/vcb.svg`);
  assert.ok(existsSync(join(pkgDir, vcbInfo.files[0].path)), "info --json paths point at real files");
  assert.equal(ncbInfo.hasFile, false);
  assert.equal(ncbInfo.add, null, "no add command without a file");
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
  const PLACES = new Set(["hoa-binh", "Hòa Bình"]);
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
