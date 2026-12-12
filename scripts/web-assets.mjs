// Everything the website serves as plain files, and the data its pages are built from.
//   npm run web:assets   (after `npm run build`)
// Writes into web/ (all git-ignored):
//   public/logos/         the logo files, as in the package
//   public/thumbs/brands/ 128 px brand tiles for grids (sips on macOS, else a copy)
//   public/svg/           SVGs for "Copy SVG" of logos that ship as PNG (from extra/logos/)
//   public/r/             hosted copies of the shadcn registry (scripts/registry.mjs), for old URLs
//   public/meta.json, sitemap.xml, robots.txt, .nojekyll
//   src/generated/        meta.json (banks, brands, dishes), lines.json, tech.json, site.json (version, stars, svg map, counts),
//                         pages.json (the pages to prerender: read by vite.config.ts only, never by the browser)
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { registryItems } from "./registry.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const web = join(root, "web");
const pub = join(web, "public");
const gen = join(web, "src/generated");
const SITE = "https://vnlogos.com/";
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
// Di sản provinces on sale (each has a page at /di-san/<id>/); written by premium/heritage/tools/publish_pro.py.
const heritage = JSON.parse(readFileSync(join(root, "extra/pro/pro.json"), "utf8")).editions;
const { brands, banks, dishes, lines, tech: techLogos, techCategories, ...rest } = meta;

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

// ---- shadcn registry, hosted copies: the source is registry.json and registry/ in the repo
// (installed as RinNguyens/vnlogos/<name>); these keep older vnlogos.com/r/<name>.json commands working.
mkdirSync(join(pub, "r"), { recursive: true });
const items = [];
for (const { name, title, description, content } of registryItems(root, meta)) {
  const file = { path: `logos/${name}.tsx`, type: "registry:component" };
  writeFileSync(join(pub, "r", `${name}.json`), JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry-item.json", name, type: "registry:component", title, description, files: [{ ...file, content }],
  }));
  items.push({ name, type: "registry:component", title, description, files: [file] });
}
// ---- Studio components (web/src/bits/): each is one self-contained file, served as a registry
// item at vnlogos.com/r/studio/<id>.json. The first comment line of the file is "Name: what it does".
const bitsDir = join(root, "web/src/bits");
const bits = existsSync(bitsDir) ? readdirSync(bitsDir).filter((f) => f.endsWith(".tsx")).sort() : [];
mkdirSync(join(pub, "r", "studio"), { recursive: true });
for (const f of bits) {
  const content = readFileSync(join(bitsDir, f), "utf8");
  const [, title, description] = content.match(/^\/\/ (\w+): (.+)$/m) || [];
  if (!title) throw new Error(`web/src/bits/${f}: the first line must be "// Name: what it does"`);
  writeFileSync(join(pub, "r", "studio", f.replace(/\.tsx$/, ".json")), JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry-item.json", name: f.replace(/\.tsx$/, ""), type: "registry:component", title, description,
    files: [{ path: `vnlogos/${f}`, type: "registry:component", content }],
  }));
}
// Studio pages are prerendered but stay out of the sitemap while the section is a preview.
const studioPages = ["studio/", "studio/installation/", "studio/tools/", ...bits.map((f) => `studio/${f.replace(/\.tsx$/, "")}/`)];
// Pages that are built but not ready to be found: prerendered, noindex, out of the sitemap.
// Sao kê Wrapped waits for real exports from each bank (web/src/routes/{-$lang}/wrapped.tsx).
const hiddenPages = ["wrapped/"];

writeFileSync(join(pub, "r", "registry.json"), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "vnlogos", homepage: SITE, items }, null, 2));

// A page per group of logos, /category/<slug>/: banks, dishes, each brand category. Same slugs as
// catSlug() in web/src/lib/data.ts.
const catSlug = (c) => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const categoryPages = ["Banks", "Dishes", ...new Set(brands.map((b) => b.category))].map((c) => `category/${catSlug(c)}/`);
// A group with one or two logos is too thin to offer search: its page exists (logo pages link to it),
// carries noindex (THIN in the category route), and stays out of the sitemap.
const thin = new Set([...new Set(brands.map((b) => b.category))].filter((c) => brands.filter((b) => b.category === c).length < 3).map((c) => `category/${catSlug(c)}/`));

// ---- Sitemap and robots: every page in English and in Vietnamese.
const paths = ["", "docs/", "icons/", "payments/", "qr/", "skills/", "request/", "legal/", "license/", "privacy/", "contributing/", "sponsor/", "sponsor/pay/", "sponsor/done/", "tet/", "di-san/", ...heritage.map((e) => `di-san/${e.id}/`),
  ...categoryPages,
  "vietnam/",
  ...[...banks, ...brands, ...dishes].map((e) => `logo/${e.id}/`), ...lines.map((l) => `icons/${l.id}/`), ...techLogos.map((l) => `tech/${l.id}/`)];
// Each logo and icon page names its picture (an image sitemap), so Google Images can tie the file to the page.
const pictures = new Map([
  ...banks.map((b) => [`logo/${b.id}/`, b.logos.color && (b.logos.color.format === "svg" ? `logos/${b.logos.color.file}` : svgMap[`banks/${b.id}`] ?? `logos/${b.logos.color.file}`)]),
  ...brands.map((b) => [`logo/${b.id}/`, svgMap[`brands/${b.id}`] ?? `logos/${b.logo.file}`]),
  ...dishes.map((d) => [`logo/${d.id}/`, `logos/${d.logos.icon.file}`]),
  ...lines.map((l) => [`icons/${l.id}/`, `logos/${l.logo.file}`]),
  ...techLogos.map((l) => [`tech/${l.id}/`, `logos/tech/${l.id}.svg`]),
]);
const urlEntry = (p, u) => {
  const pic = pictures.get(p);
  return pic ? `  <url><loc>${SITE}${u}</loc><image:image><image:loc>${SITE}${pic}</image:loc></image:image></url>` : `  <url><loc>${SITE}${u}</loc></url>`;
};
writeFileSync(join(pub, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${paths.filter((p) => !thin.has(p)).flatMap((p) => [urlEntry(p, p), urlEntry(p, `vi/${p}`)]).join("\n")}\n</urlset>\n`);
writeFileSync(join(pub, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /stats/\n\nSitemap: ${SITE}sitemap.xml\n`);

// ---- Data for the app
const STARS = await fetch("https://api.github.com/repos/RinNguyens/vnlogos", { headers: { accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(5000) })
  .then((r) => (r.ok ? r.json() : null)).then((j) => j?.stargazers_count ?? null).catch(() => null);
// Every page imports meta.json, so the 1,009 tech logos go apart, in tech.json: only the home Logos
// browser and the /tech/<id>/ pages load it (web/src/lib/tech.ts).
// The 513 line icons go apart too, in lines.json: the icon pages, the home page and the palette load
// it (web/src/lib/lines.ts); site.json carries their count for every other page.
writeFileSync(join(gen, "meta.json"), JSON.stringify({ brands, banks, dishes, ...rest }));
writeFileSync(join(gen, "lines.json"), JSON.stringify(lines));
writeFileSync(join(gen, "tech.json"), JSON.stringify({
  categories: techCategories,
  logos: techLogos.map(({ id, name, aliases, categories, hex, website, guidelines, logos }) => ({ id, name, aliases, categories, hex, website, guidelines, mono: Boolean(logos.mono), dark: Boolean(logos.dark) })),
}));
const provinceIds = new Set(lines.filter((l) => l.region !== "ca-nuoc").map((l) => l.province));
writeFileSync(join(gen, "site.json"), JSON.stringify({ version: pkg.version, stars: STARS, svg: svgMap, lineCount: lines.length, provinceCount: provinceIds.size }));
writeFileSync(join(gen, "pages.json"), JSON.stringify({ pages: paths, studio: studioPages, hidden: hiddenPages }, null, 2));

console.log(`web assets: ${brands.length} brands, ${banks.length} banks, ${dishes.length} dishes, ${lines.length} line icons, ${techLogos.length} tech logos · ${items.length} registry items · ${Object.keys(svgMap).length} extra SVGs · ${paths.length * 2} pages${existsSync(join(pub, "thumbs")) && sips ? "" : " · thumbnails copied (no sips)"}`);
