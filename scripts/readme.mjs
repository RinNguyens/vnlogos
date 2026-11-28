// Rewrites the logo gallery in README.md between the GALLERY markers. Run after build.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { brands, banks, dishes } = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const esc = (s) => s.replace(/[|<>]/g, (c) => ({ "|": "\\|", "<": "&lt;", ">": "&gt;" })[c]);

const lines = [];
lines.push(`### Banks · Ngân hàng (${banks.length})`, "", "| | id | Name |", "| --- | --- | --- |");
for (const b of banks) {
  const img = b.logos.color ? `<img src="logos/${b.logos.color.file}" height="20" alt="${esc(b.name)}">` : "—";
  lines.push(`| ${img} | \`${b.id}\` | ${esc(b.name)} |`);
}

const groups = new Map();
for (const b of brands) groups.set(b.category, [...(groups.get(b.category) || []), b]);
lines.push("", `### Brands · Thương hiệu (${brands.length})`, "");
for (const [category, list] of groups) {
  lines.push(`**${esc(category)}** · MCC ${list[0].mccs.join(", ")}`, "");
  lines.push(
    list.map((b) => `<img src="logos/${b.logo.file}" width="36" height="36" alt="${esc(b.name)}" title="${esc(b.name)} (${b.id})">`).join(" "),
    "",
  );
}

const REGION = { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" };
lines.push("", `### Dishes · Món ăn (${dishes.length})`, "", "Icon and seal for each dish. Original artwork, MIT.", "");
for (const [region, label] of Object.entries(REGION)) {
  const list = dishes.filter((d) => d.region === region);
  lines.push(`**${label}**`, "");
  lines.push(list.map((d) => `<img src="logos/${d.logos.icon.file}" width="56" height="56" alt="${esc(d.name)}" title="${esc(d.name)} (${d.id})">`).join(" "), "");
  lines.push(list.map((d) => `<img src="logos/${d.logos.seal.file}" width="56" height="56" alt="${esc(d.name)} seal" title="${esc(d.name)} · ${esc(d.place)}">`).join(" "), "");
}

const readme = readFileSync(join(root, "README.md"), "utf8");
const start = "<!-- GALLERY:START -->", end = "<!-- GALLERY:END -->";
const i = readme.indexOf(start), j = readme.indexOf(end);
if (i < 0 || j < 0) throw new Error("README.md has no GALLERY markers");
writeFileSync(join(root, "README.md"), readme.slice(0, i + start.length) + "\n" + lines.join("\n") + "\n" + readme.slice(j));
console.log(`README gallery: ${banks.length} banks, ${brands.length} brands, ${dishes.length} dishes`);
