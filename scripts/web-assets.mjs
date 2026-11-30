// Everything the website serves as plain files, and the data its pages are built from.
//   npm run web:assets   (after `npm run build`)
// Writes into web/ (all git-ignored):
//   public/logos/         the logo files, as in the package
//   public/thumbs/brands/ 128 px brand tiles for grids (sips on macOS, else a copy)
//   public/svg/           SVGs for "Copy SVG" of logos that ship as PNG (from extra/logos/)
//   public/r/             the shadcn registry: one item per logo and icon, and registry.json
//   public/sponsor/di-san/ a few Di sản previews for /sponsor/
//   public/meta.json, sitemap.xml, robots.txt, .nojekyll
//   src/generated/        meta.json (every entry), site.json (version, stars, svg map)
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { componentFile, componentSource } from "../bin/component.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const web = join(root, "web");
const pub = join(web, "public");
const gen = join(web, "src/generated");
const SITE = "https://vnlogos.com/";
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const { brands, banks, dishes, lines } = meta;

for (const d of ["logos", "thumbs", "svg", "r"]) rmSync(join(pub, d), { recursive: true, force: true });
mkdirSync(gen, { recursive: true });

// ---- Files
cpSync(join(root, "logos"), join(pub, "logos"), { recursive: true });
writeFileSync(join(pub, "meta.json"), JSON.stringify(meta));
writeFileSync(join(pub, ".nojekyll"), "");

let sips = true;
try { execFileSync("sips", ["--help"], { stdio: "ignore" }); } catch { sips = false; }
mkdirSync(join(pub, "thumbs/brands"), { recursive: true });
for (const b of brands) {
  const src = join(root, "logos", b.logo.file), dest = join(pub, "thumbs/brands", `${b.id}.png`);
  sips ? execFileSync("sips", ["-Z", "128", src, "--out", dest], { stdio: "ignore" }) : cpSync(src, dest);
}

// A few watermarked Di sản previews (extra/pro/img/) for the /sponsor/ page.
const PREVIEWS = ["ha-noi/khue-van-cac", "ninh-binh/trang-an", "cao-bang/thac-ban-gioc", "hue/cau-truong-tien", "da-nang/bai-choi-hoi-an", "an-giang/mam-chau-doc"];
mkdirSync(join(pub, "sponsor/di-san"), { recursive: true });
for (const p of PREVIEWS) cpSync(join(root, "extra/pro/img", `${p}.png`), join(pub, "sponsor/di-san", `${p.split("/")[1]}.png`));

// SVGs for Copy SVG: brand tiles ship as PNG, and some bank wordmarks too; their SVG comes from
// extra/logos/ (the tile, or the bank wordmark in ngan-hang/).
const svgMap = {};
for (const g of readdirSync(join(root, "extra/logos"))) {
  for (const f of readdirSync(join(root, "extra/logos", g))) {
    if (!f.endsWith(".svg")) continue;
    const id = f.slice(0, -4);
    const key = g === "ngan-hang" ? `banks/${id}` : id.endsWith("-tile") ? `brands/${id.slice(0, -5)}` : null;
    if (!key) continue;
    mkdirSync(dirname(join(pub, "svg", `${key}.svg`)), { recursive: true });
    cpSync(join(root, "extra/logos", g, f), join(pub, "svg", `${key}.svg`));
    svgMap[key] = `svg/${key}.svg`;
  }
}

// ---- shadcn registry
mkdirSync(join(pub, "r"), { recursive: true });
const REGION_LONG = { bac: "northern Vietnam", trung: "central Vietnam", nam: "southern Vietnam" };
const items = [];
const item = (name, title, description, content) => {
  const file = { path: `logos/${name}.tsx`, type: "registry:component" };
  writeFileSync(join(pub, "r", `${name}.json`), JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry-item.json", name, type: "registry:component", title, description, files: [{ ...file, content }],
  }));
  items.push({ name, type: "registry:component", title, description, files: [file] });
};
for (const e of banks) {
  const color = e.logos.color;
  const src = componentSource(e, "bank", join(root, "logos"), { ts: true });
  if (!src) continue;
  item(e.id, `${e.name} logo`, `${e.name} is one of ${banks.length} banks in vnlogos that issue credit cards in Vietnam. ${color ? `Its wordmark comes as ${color.format.toUpperCase()}${e.oneColour ? " and draws in any one colour" : ""}, ready to copy, download, or add to a React app as a component.` : ""}`.trim(), src);
}
for (const e of brands) {
  item(e.id, `${e.name} logo`, `${e.name} shows up on Vietnamese card statements under ${e.category.toLowerCase()}, usually with MCC ${e.mccs.join(" or ")}. Its logo is a ${e.logo.width} px square tile on the brand colour, ready to copy, download, or add to a React app as a component.`,
    componentSource(e, "brand", join(root, "logos"), { ts: true }));
}
for (const e of dishes) {
  item(e.id, `${e.name} icon`, `${e.name} (${e.english}) is a dish from ${e.place}, in ${REGION_LONG[e.region]}. vnlogos draws it as an icon and a round seal logo, both SVG, ready to download or add to a React app.`,
    componentSource(e, "dish", join(root, "logos"), { ts: true }));
}
for (const l of lines) {
  const prov = l.provinceName.replace(/ mới$/, "");
  const where = [...new Set([l.place, l.oldProvince].filter(Boolean))].join(", ");
  item(componentFile(l.id, "line"), `${l.name} line icon`, `${l.name} is a line icon from ${where}${prov !== l.oldProvince ? ` (now part of ${prov})` : ""}, in ${REGION_LONG[l.region]}. It is a 24 × 24 stroke drawing in currentColor on the same grid as Lucide, MIT licensed: copy the SVG, download it, or add it to a React app.`,
    componentSource(l, "line", join(root, "logos"), { ts: true }));
}
items.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(join(pub, "r", "registry.json"), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "vnlogos", homepage: SITE, items }, null, 2));

// ---- Sitemap and robots: every page in English and in Vietnamese.
const paths = ["", "docs/", "icons/", "request/", "legal/", "license/", "privacy/", "contributing/", "sponsor/",
  ...[...banks, ...brands, ...dishes].map((e) => `logo/${e.id}/`), ...lines.map((l) => `icons/${l.id}/`)];
writeFileSync(join(pub, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.flatMap((p) => [p, `vi/${p}`]).map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(pub, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /stats/\n\nSitemap: ${SITE}sitemap.xml\n`);

// ---- Data for the app
const STARS = await fetch("https://api.github.com/repos/RinNguyens/vnlogos", { headers: { accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(5000) })
  .then((r) => (r.ok ? r.json() : null)).then((j) => j?.stargazers_count ?? null).catch(() => null);
writeFileSync(join(gen, "meta.json"), JSON.stringify(meta));
writeFileSync(join(gen, "site.json"), JSON.stringify({ version: pkg.version, stars: STARS, svg: svgMap, pages: paths }, null, 2));

console.log(`web assets: ${brands.length} brands, ${banks.length} banks, ${dishes.length} dishes, ${lines.length} line icons · ${items.length} registry items · ${Object.keys(svgMap).length} extra SVGs · ${paths.length * 2} pages${existsSync(join(pub, "thumbs")) && sips ? "" : " · thumbnails copied (no sips)"}`);
