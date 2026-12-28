// The shadcn registry, as a GitHub registry: registry.json at the repo root and one React
// component per logo, line icon, tech logo and flag in registry/, plus the components written by hand in
// src/shadcn/ (address-picker, on shadcn's Command and Popover). The shadcn CLI reads them straight from GitHub:
//   npx shadcn@latest add RinNguyens/vnlogos/vcb
//   node scripts/registry.mjs           (after `npm run build`) writes them
//   node scripts/registry.mjs --check   fails if they don't match dist/meta.json and logos/
// web-assets.mjs uses registryItems() too, for the hosted copies at vnlogos.com/r/ that older
// `npx shadcn add https://vnlogos.com/r/<id>.json` commands still fetch.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { componentFile, componentSource } from "../bin/component.js";

const REGION_LONG = { bac: "northern Vietnam", trung: "central Vietnam", nam: "southern Vietnam", "ca-nuoc": "all of Vietnam" };

// Components written by hand: src/shadcn/<name>.tsx, with the packages and shadcn items they use.
const COMPONENTS = [
  {
    name: "address-picker",
    title: "Address picker",
    description: "Province, then ward, for Vietnamese addresses since 1 July 2025: 34 provinces and 3,321 wards, no districts. Two fields on shadcn's Popover and Command, searched without accents by vnlogos/address.",
    dependencies: ["vnlogos", "lucide-react"],
    registryDependencies: ["button", "command", "label", "popover"],
  },
];

/**
 * Every registry item, sorted by name: { name, title, description, content }, and for the
 * components also dependencies and registryDependencies.
 */
export function registryItems(root, meta) {
  const { brands, banks, dishes, lines, tech = [], techCategories = [], flags = [] } = meta;
  const group = new Map(techCategories.map((c) => [c.slug, c.name.toLowerCase()]));
  const logos = join(root, "logos");
  const items = [];
  const item = (name, title, description, content) => items.push({ name, title, description, content });
  for (const e of banks) {
    const color = e.logos.color;
    const src = componentSource(e, "bank", logos, { ts: true });
    if (!src) continue;
    item(e.id, `${e.name} logo`, `${e.name} is one of ${banks.length} banks in vnlogos that issue credit cards in Vietnam. ${color ? `Its wordmark comes as ${color.format.toUpperCase()}${e.oneColour ? " and draws in any one colour" : ""}, ready to copy, download, or add to a React app as a component.` : ""}`.trim(), src);
  }
  for (const e of brands) {
    item(e.id, `${e.name} logo`, `${e.name} shows up on Vietnamese card statements under ${e.category.toLowerCase()}. Its logo is a ${e.logo.width} px square tile on the brand colour, ready to copy, download, or add to a React app as a component.`,
      componentSource(e, "brand", logos, { ts: true }));
  }
  for (const e of dishes) {
    item(e.id, `${e.name} icon`, `${e.name} (${e.english}) is a dish from ${e.place}, in ${REGION_LONG[e.region]}. vnlogos draws it as an icon and a round seal logo, both SVG, ready to download or add to a React app.`,
      componentSource(e, "dish", logos, { ts: true }));
  }
  for (const l of lines) {
    const prov = l.provinceName.replace(/ mới$/, "");
    const where = [...new Set([l.place, l.oldProvince].filter(Boolean))].join(", ");
    const from = l.region === "ca-nuoc" ? `the ${prov} set${l.place ? ` (${l.place})` : ""}, for` : `${where}${prov !== l.oldProvince ? ` (now part of ${prov})` : ""}, in`;
    item(componentFile(l.id, "line"), `${l.name} line icon`, `${l.name} is a line icon from ${from} ${REGION_LONG[l.region]}. It is a 24 × 24 stroke drawing in currentColor on the same grid as Lucide, MIT licensed: copy the SVG, download it, or add it to a React app.`,
      componentSource(l, "line", logos, { ts: true }));
  }
  for (const l of tech) {
    const vers = ["in colour", l.logos.mono && "in one colour", l.logos.dark && "for dark backgrounds"].filter(Boolean);
    item(l.id, `${l.name} logo`, `${l.name} (${l.categories.map((c) => group.get(c) || c).join(", ")}) logo as SVG${vers.length > 1 ? `, ${vers.join(", ").replace(/, ([^,]+)$/, " and $1")}` : ""}, ready to copy, download, or add to a React app as a component.`,
      componentSource(l, "tech", logos, { ts: true }));
  }
  for (const f of flags) {
    item(f.id, `Flag of ${f.name}`, `The flag of ${f.name}${f.alpha3 ? ` (${f.code.toUpperCase()}, ${f.alpha3})` : ""} as SVG in three shapes, 4:3, square and round, ready to copy, download, or add to a React app.`,
      componentSource(f, "flag", logos, { ts: true }));
  }
  for (const c of COMPONENTS) {
    if (items.some((i) => i.name === c.name)) throw new Error(`registry: ${c.name} is a logo id and a component`);
    items.push({ ...c, content: readFileSync(join(root, "src/shadcn", `${c.name}.tsx`), "utf8") });
  }
  return items.sort((a, b) => a.name.localeCompare(b.name));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const check = process.argv.includes("--check");
  const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
  const items = registryItems(root, meta);
  const dir = join(root, "registry");
  const want = new Map(items.map((i) => [`${i.name}.tsx`, i.content]));
  const index = JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "vnlogos",
    homepage: "https://vnlogos.com/",
    items: items.map(({ name, title, description, dependencies, registryDependencies }) => ({
      name, type: "registry:component", title, description,
      ...(dependencies && { dependencies, registryDependencies }),
      files: [{ path: `registry/${name}.tsx`, type: "registry:component" }],
    })),
  }, null, 2) + "\n";
  want.set("../registry.json", index);

  const stale = [];
  for (const [file, text] of want) {
    const path = join(dir, file);
    if (existsSync(path) && readFileSync(path, "utf8") === text) continue;
    stale.push(file.replace("../", ""));
    if (!check) { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); }
  }
  for (const f of existsSync(dir) ? readdirSync(dir) : []) {
    if (want.has(f)) continue;
    stale.push(`${f} (removed)`);
    if (!check) rmSync(join(dir, f));
  }
  if (check && stale.length) {
    console.error(`registry/ is out of date (${stale.length}): ${stale.slice(0, 10).join(", ")}${stale.length > 10 ? ", …" : ""}\nRun \`npm run registry\` and commit.`);
    process.exit(1);
  }
  console.log(`registry: ${items.length} items${check ? ", up to date" : `, ${stale.length} written or removed`}`);
}
