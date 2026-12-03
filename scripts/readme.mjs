// Rewrites the gallery in README.md between the GALLERY markers, and draws the line icon
// sheet it shows (.github/readme/readme-lines-{light,dark}.svg). Run after build.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { brands, banks, dishes, lines: icons, tech, techCategories } = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const esc = (s) => s.replace(/[|<>]/g, (c) => ({ "|": "\\|", "<": "&lt;", ">": "&gt;" })[c]);
const fold = (title, body) => [`<details>`, `<summary><b>${title}</b></summary>`, "", ...body, "</details>", ""];

const out = [];

// ---- Banks
{
  const body = ["| | id | Name |", "| --- | --- | --- |"];
  for (const b of banks) {
    const img = b.logos.color ? `<img src="logos/${b.logos.color.file}" height="20" alt="${esc(b.name)}">` : "—";
    body.push(`| ${img} | \`${b.id}\` | ${esc(b.name)} |`);
  }
  out.push(...fold(`Banks · Ngân hàng (${banks.length})`, [...body, ""]));
}

// ---- Brands, by category
{
  const groups = new Map();
  for (const b of brands) groups.set(b.category, [...(groups.get(b.category) || []), b]);
  const body = [];
  for (const [category, list] of groups) {
    body.push(`**${esc(category)}** · MCC ${list[0].mccs.join(", ")}`, "");
    body.push(list.map((b) => `<img src="logos/${b.logo.file}" width="36" height="36" alt="${esc(b.name)}" title="${esc(b.name)} (${b.id})">`).join(" "), "");
  }
  out.push(...fold(`Brands · Thương hiệu (${brands.length})`, body));
}

// ---- Dishes, by region
const REGION = { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" };
{
  const body = [];
  for (const [region, label] of Object.entries(REGION)) {
    const list = dishes.filter((d) => d.region === region);
    body.push(`**${label}**`, "");
    body.push(list.map((d) => `<img src="logos/${d.logos.icon.file}" width="56" height="56" alt="${esc(d.name)}" title="${esc(d.name)} (${d.id})">`).join(" "), "");
    body.push(list.map((d) => `<img src="logos/${d.logos.seal.file}" width="56" height="56" alt="${esc(d.name)} seal" title="${esc(d.name)} · ${esc(d.place)}">`).join(" "), "");
  }
  out.push(...fold(`Dishes · Món ăn (${dishes.length})`, body));
}

// ---- Line icons: an <img> can't inherit currentColor, so draw a sheet in each theme's ink.
{
  const provinces = [...new Set(icons.map((l) => l.province))];
  const pick = provinces.flatMap((p) => icons.filter((l) => l.province === p).slice(0, 3));
  const cols = 16, cell = 48, pad = 16, scale = 1.25;
  const rows = Math.ceil(pick.length / cols);
  const w = cols * cell + pad * 2, h = rows * cell + pad * 2;
  const glyphs = pick.map((l, k) => {
    const svg = readFileSync(join(root, "logos", l.logo.file), "utf8");
    const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title>[\s\S]*?<\/title>/, "").trim();
    const x = pad + (k % cols) * cell + (cell - 24 * scale) / 2, y = pad + Math.floor(k / cols) * cell + (cell - 24 * scale) / 2;
    return `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
  }).join("");
  for (const [theme, ink] of [["light", "#22170F"], ["dark", "#F6EEDF"]]) {
    writeFileSync(join(root, `.github/readme/readme-lines-${theme}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" stroke="${ink}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${glyphs}</svg>\n`);
  }
  out.push(...fold(`Line icons · Di sản (${icons.length})`, [
    `Three icons from each of the ${provinces.length} provinces. All ${icons.length}, with names and a copy button, are on the [icons page](https://vnlogos.com/icons/).`,
    "",
    `<picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/readme-lines-dark.svg"><img src=".github/readme/readme-lines-light.svg" width="${w}" alt="${pick.length} line icons, three from each province: ${esc(pick.slice(0, 6).map((l) => l.name).join(", "))}…"></picture>`,
    "",
  ]));
}

// ---- Tech logos, by their main group
{
  const body = [`All ${tech.length}, with their one-colour and dark versions, are under Tech on the [home page](https://vnlogos.com/#logos?cat=Tech).`, ""];
  for (const c of techCategories) {
    const list = tech.filter((l) => l.categories[0] === c.slug);
    if (!list.length) continue;
    body.push(`**${esc(c.name)}** (${list.length})`, "");
    body.push(list.map((l) => `<img src="logos/${l.logos.icon.file}" height="28" alt="${esc(l.name)}" title="${esc(l.name)} (${l.id})">`).join(" "), "");
  }
  out.push(...fold(`Tech logos · Công nghệ (${tech.length})`, body));
}

const readme = readFileSync(join(root, "README.md"), "utf8");
const start = "<!-- GALLERY:START -->", end = "<!-- GALLERY:END -->";
const i = readme.indexOf(start), j = readme.indexOf(end);
if (i < 0 || j < 0) throw new Error("README.md has no GALLERY markers");
writeFileSync(join(root, "README.md"), readme.slice(0, i + start.length) + "\n" + out.join("\n") + "\n" + readme.slice(j));
console.log(`README gallery: ${banks.length} banks, ${brands.length} brands, ${dishes.length} dishes, ${icons.length} line icons, ${tech.length} tech logos`);
