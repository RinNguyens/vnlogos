// Everything the website serves as plain files, and the data its pages are built from.
//   npm run web:assets   (after `npm run build`)
// Writes into web/ (all git-ignored):
//   public/logos/         the bank logos and dishes, as in the package; in _/, the brand tiles and line icons changed
//                         since the last release (the rest load from jsDelivr)
//   public/_redirects     where the addresses of those lead: web/redirects.txt and the rules written here
//   public/thumbs/brands/ 128 px brand tiles for grids (drawn with sharp, from web/'s dev dependencies)
//   public/svg/           SVGs for "Copy SVG" of logos that ship as PNG (from extra/logos/), in packs,
//                         _/<key>.bin (worker/svg-packs.js), and in svg/tech/
//                         the tech logos changed since the last release (the rest load from jsDelivr);
//                         _/tech-gone.json names the ones removed since (worker/tech-files.js)
//   public/r/             hosted copies of the shadcn registry (scripts/registry.mjs), for old URLs: registry.json
//                         and the logo items in shards, _/<key>.json (worker/registry-shards.js)
//   public/meta.json, sitemap.xml, robots.txt, llms.txt, llms-full.txt, .nojekyll
//   public/changes.xml    Atom feed of the logos each release added, redrawn, renamed or removed (data/changes.json)
//   src/generated/        meta.json (banks, brands, dishes), lines.json, tech.json, flags.json, site.json (version, stars, svg map, counts),
//                         heritage.json (the Di sản packs, without each drawing's place and fact), changes.json (the /changes/ page),
//                         pages.json (the pages to prerender: read by vite.config.ts only, never by the browser)
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { registryItems } from "./registry.mjs";
import { shardKey } from "../worker/registry-shards.js";
import { packSvgs } from "../worker/svg-packs.js";
import { llmsTxt, robotsTxt } from "./llms.mjs";
import { libraryPrints, packLibrary } from "./logo-prints.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const web = join(root, "web");
const pub = join(web, "public");
const sharp = createRequire(join(web, "package.json"))("sharp");
const gen = join(web, "src/generated");
const SITE = "https://vnlogos.com/";
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
// Di sản provinces on sale (each has a page at /heritage/<id>/); written by premium/heritage/tools/publish_pro.py.
const pro = JSON.parse(readFileSync(join(root, "extra/pro/pro.json"), "utf8"));
const heritage = pro.editions;
const { brands, banks, dishes, lines, tech: techLogos, techCategories, flags, ...rest } = meta;

for (const d of ["logos", "thumbs", "svg", "r"]) rmSync(join(pub, d), { recursive: true, force: true });
mkdirSync(gen, { recursive: true });

// ---- Files
// Workers Free serves at most 20,000 static files, so most of the package's files are not among the site's:
//   logos/tech/ (~5,400), logos/brands/ (~900) and logos/lines/ (~525) load from jsDelivr, the npm package of
//   this version, the one the CDN links on the pages name too. A file added or changed since that release is
//   not in it yet, so the site holds it until the next one: a tech logo in svg/tech/, a tile or a line icon in
//   logos/_/<group>/. Read by web/src/lib/tech-file.ts (siteFile) through site.json.
//   The brand wordmarks (~540) are in the packs below (/svg/brands/<id>-wordmark.svg).
// The addresses the site had for them keep working: the Worker answers /logos/tech/* (worker/tech-files.js),
// _redirects (written below) the rest.
const CDN = `https://cdn.jsdelivr.net/npm/vnlogos@${pkg.version}/logos/`;
const ON_CDN = ["brands", "lines"];
const isWordmark = (f) => f.endsWith("-wordmark.svg");
const elsewhere = new Set(["tech", ...ON_CDN].map((d) => join(root, "logos", d)));
cpSync(join(root, "logos"), join(pub, "logos"), { recursive: true, filter: (f) => !elsewhere.has(f) });
writeFileSync(join(pub, "meta.json"), JSON.stringify(meta));

/** The files of logos/<dir>/ that are not in the release as they are now (`local`), and the ones it has that are gone since. */
const sinceRelease = (dir) => {
  const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  const tag = `v${pkg.version}`, path = `logos/${dir}`;
  const names = (out) => out.split("\n").filter(Boolean).map((f) => f.slice(path.length + 1)).filter((f) => !isWordmark(f)).sort();
  try {
    try { git("rev-parse", "--verify", "--quiet", `refs/tags/${tag}`); }
    catch { git("fetch", "--depth=1", "--no-tags", "origin", `refs/tags/${tag}:refs/tags/${tag}`); }
    const diff = (filter) => git("diff", "--name-only", "--no-renames", `--diff-filter=${filter}`, tag, "--", path);
    return { local: names(`${diff("AMT")}\n${git("ls-files", "--others", "--exclude-standard", "--", path)}`), gone: names(diff("D")) };
  } catch {
    // No release tag to compare with: every file stays here, which the file count in pages.yml will catch.
    console.warn(`web-assets: no git tag ${tag}, so every file of ${path} is served from vnlogos.com`);
    return { local: names(readdirSync(join(root, path)).map((f) => `${path}/${f}`).join("\n")), gone: [] };
  }
};
const { local: techLocal, gone: techGone } = sinceRelease("tech");
mkdirSync(join(pub, "svg/tech"), { recursive: true });
for (const f of techLocal) cpSync(join(root, "logos/tech", f), join(pub, "svg/tech", f));

const since = Object.fromEntries(ON_CDN.map((d) => [d, sinceRelease(d)]));
const logoLocal = ON_CDN.flatMap((d) => since[d].local.map((f) => `${d}/${f}`));
for (const f of logoLocal) cpSync(join(root, "logos", f), join(pub, "logos/_", f));
/** Where a file of the package is ("brands/momo.png"): on jsDelivr, or on the site. */
const fileUrl = (file) => {
  if (file.startsWith("tech/")) return techLocal.includes(file.slice(5)) ? `${SITE}svg/${file}` : CDN + file;
  return ON_CDN.includes(file.split("/")[0]) && !logoLocal.includes(file) ? CDN + file : `${SITE}logos/${file}`;
};

// public/_redirects: web/redirects.txt, kept by hand, and between its one-to-one rules and the end the rules
// for logos/brands/ and logos/lines/. Cloudflare applies them before it looks for a file and without calling
// the Worker (these folders skip it: run_worker_first in wrangler.jsonc), and puts the headers of _headers on
// them, so a fetch from another site may follow them. A file the site holds is answered in place (200); one
// removed since the release leads to no file, a 404, since jsDelivr still has it; any other goes to jsDelivr.
// 302, not 301: that address names a version, and the next release moves it.
const rules = [
  ...logoLocal.map((f) => `/logos/${f} /logos/_/${f} 200`),
  ...ON_CDN.flatMap((d) => since[d].gone.map((f) => `/logos/${d}/${f} /logos/_/gone 200`)),
];
const byHand = readFileSync(join(web, "redirects.txt"), "utf8");
const isRule = (l) => l.startsWith("/");
const ruled = new Set(byHand.split("\n").filter(isRule).map((l) => l.split(/\s+/)[0]));
const fixed = rules.filter((l) => !ruled.has(l.split(" ")[0]));
const total = fixed.length + ruled.size;
// Cloudflare reads at most 2,000 one-to-one rules and drops the rest.
if (total > 1900) throw new Error(`web-assets: ${total} redirects, and Cloudflare takes 2,000: release a version, so new logos load from jsDelivr`);
writeFileSync(join(pub, "_redirects"), `# Written by scripts/web-assets.mjs: edit web/redirects.txt.\n${fixed.join("\n")}\n\n${byHand.trimEnd()}\n\n# The rest of these folders, on jsDelivr.\n${ON_CDN.map((d) => `/logos/${d}/* ${CDN}${d}/:splat 302`).join("\n")}\n`);

writeFileSync(join(pub, ".nojekyll"), "");

mkdirSync(join(pub, "thumbs/brands"), { recursive: true });
await Promise.all(brands.map((b) => sharp(join(root, "logos", b.logo.file))
  .resize(128, 128, { fit: "inside" }).png({ compressionLevel: 9 }).toFile(join(pub, "thumbs/brands", `${b.id}.png`))));


// SVGs for Copy SVG: brand tiles ship as PNG, and some bank wordmarks too; their SVG comes from
// extra/logos/ (the tile, or the bank wordmark in ngan-hang/). ~900 files, so they go into packs,
// svg/_/<key>.bin, and the Worker answers /svg/<key>.svg from its pack (worker/svg-packs.js).
const svgMap = {};
const svgFiles = [];
for (const g of readdirSync(join(root, "extra/logos"))) {
  for (const f of readdirSync(join(root, "extra/logos", g))) {
    if (!f.endsWith(".svg")) continue;
    const id = f.slice(0, -4);
    const key = g === "ngan-hang" ? `banks/${id}` : id.endsWith("-tile") ? `brands/${id.slice(0, -5)}` : null;
    if (!key) continue;
    svgFiles.push([key, readFileSync(join(root, "extra/logos", g, f))]);
    svgMap[key] = `svg/${key}.svg`;
  }
}
for (const b of brands) if (b.wordmark) svgFiles.push([`brands/${b.id}-wordmark`, readFileSync(join(root, "logos", b.wordmark.file))]);
mkdirSync(join(pub, "svg/_"), { recursive: true });
// The tech logos removed since the release, for the Worker not to send anyone to jsDelivr's copy (worker/tech-files.js).
writeFileSync(join(pub, "svg/_/tech-gone.json"), JSON.stringify(techGone));
for (const [key, pack] of packSvgs(svgFiles)) writeFileSync(join(pub, "svg/_", `${key}.bin`), pack);

// ---- shadcn registry, hosted copies: the source is registry.json and registry/ in the repo
// (installed as RinNguyens/vnlogos/<name>); these keep older vnlogos.com/r/<name>.json commands working.
// One file per item would be ~2,300 static files, so they go into shards, r/_/<key>.json, each
// { "<name>": <item>, ... }, with the key from shardKey() (worker/registry-shards.js: FNV-1a of the name,
// low 8 bits, "00" to "ff"). The Worker answers /r/<name>.json from its shard with JSON.stringify(item),
// the bytes the single file had.
mkdirSync(join(pub, "r", "_"), { recursive: true });
const items = [];
const shards = new Map();
for (const { name, title, description, content, dependencies, registryDependencies } of registryItems(root, meta)) {
  const file = { path: dependencies ? `components/${name}.tsx` : `logos/${name}.tsx`, type: "registry:component" };
  const deps = dependencies && { dependencies, registryDependencies };
  const key = shardKey(name);
  if (!shards.has(key)) shards.set(key, {});
  shards.get(key)[name] = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json", name, type: "registry:component", title, description, ...deps, files: [{ ...file, content }],
  };
  items.push({ name, type: "registry:component", title, description, ...deps, files: [file] });
}
for (const [key, shard] of shards) writeFileSync(join(pub, "r", "_", `${key}.json`), JSON.stringify(shard));
// Pages that are built but not ready to be found: prerendered, noindex, out of the sitemap.
// Sao kê Wrapped waits for real exports from each bank (web/src/routes/{-$lang}/wrapped.tsx).
// Đặt vẽ riêng (/commission/) waits for Rin's prices: hidden until `open` in web/src/content/commission.json.
// Its payment page is noindex and stays out of the sitemap either way.
// So does the Di sản payment page (/heritage/pay/), which only makes sense with a pack or an order in its link,
// and the order page (/order/), which only opens with an order's code and token in its link,
// and the account page (/account/), which fills in only for someone signed in.
// The sponsor card's payment and set-up pages (/sponsor/pay/, /sponsor/done/) are noindex too, but every
// sponsor slot on the site links to them: they must be built, only left out of the sitemap.
const commissionOpen = JSON.parse(readFileSync(join(root, "web/src/content/commission.json"), "utf8")).open === true;
// Official brand pages (/claim/) stay hidden until `open` in web/src/content/claim.json.
const claimOpen = JSON.parse(readFileSync(join(root, "web/src/content/claim.json"), "utf8")).open === true;
const hiddenPages = ["wrapped/", ...(commissionOpen ? [] : ["commission/"]), "commission/pay/", "heritage/pay/", "sponsor/pay/", "sponsor/done/", "order/", "account/", ...(claimOpen ? [] : ["claim/"])];

writeFileSync(join(pub, "r", "registry.json"), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "vnlogos", homepage: SITE, items }, null, 2));

// A page per group of logos, /category/<slug>/: banks, dishes, each brand category. Same slugs as
// catSlug() in web/src/lib/data.ts.
const catSlug = (c) => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const categoryPages = ["Banks", "Dishes", ...new Set(brands.map((b) => b.category))].map((c) => `category/${catSlug(c)}/`);
// A group with one or two logos is too thin to offer search: its page exists (logo pages link to it),
// carries noindex (THIN in the category route), and stays out of the sitemap.
const thin = new Set([...new Set(brands.map((b) => b.category))].filter((c) => brands.filter((b) => b.category === c).length < 3).map((c) => `category/${catSlug(c)}/`));
// A page per tech group, /tech/category/<slug>/ (web/src/routes/{-$lang}/tech/category/$slug.tsx), and per
// province of line icons, /icons/province/<id>/ (…/icons/province/$slug.tsx). The nationwide sets (Tết,
// instruments) have none. Thin ones the same way as above: under 3, noindex and out of the sitemap.
const techCatPages = techCategories.map((c) => [`tech/category/${c.slug}/`, techLogos.filter((l) => l.categories.includes(c.slug)).length]);
const provincePages = [...new Set(lines.filter((l) => l.region !== "ca-nuoc").map((l) => l.province))].map((p) => [`icons/province/${p}/`, lines.filter((l) => l.province === p).length]);
for (const [p, n] of [...techCatPages, ...provincePages]) if (n < 3) thin.add(p);

// ---- Sitemap and robots: every page in English and in Vietnamese, and in Korean, Japanese, Chinese,
// French and Hindi too but for the paths in web/src/i18n/duo-only.json (Tech, private pages).
const DUO_ONLY = JSON.parse(readFileSync(join(root, "web/src/i18n/duo-only.json"), "utf8"));
const wide = (p) => !DUO_ONLY.some((d) => p.startsWith(d));
// The guides, /guides/<id>/ (web/src/content/guides.ts).
const guides = JSON.parse(readFileSync(join(root, "web/src/content/guides/list.json"), "utf8"));
const paths = ["", "docs/", "guides/", ...guides.map((g) => `guides/${g.id}/`), "changes/", "open/", "icons/", "payments/", "qr/", "lucky-money/", "check/", "backdrop/", "skills/", "request/", "about/", "contact/", "legal/", "license/", "privacy/", "contributing/", "sponsor/", "tet/", "heritage/", "flags/", ...(commissionOpen ? ["commission/"] : []), ...(claimOpen ? ["claim/"] : []), ...heritage.map((e) => `heritage/${e.id}/`),
  ...categoryPages, ...techCatPages.map(([p]) => p), ...provincePages.map(([p]) => p),
  "vietnam/", "logos/", "logos/global/", "logos/tech/", "groups/", ...rest.groups.map((g) => (g.tech ? `tech/group/${g.id}/` : `group/${g.id}/`)),
  ...[...banks, ...brands, ...dishes].map((e) => `logo/${e.id}/`), ...lines.map((l) => `icons/${l.id}/`), ...techLogos.map((l) => `tech/${l.id}/`), ...flags.map((f) => `flags/${f.code}/`)];
// Each logo and icon page names its pictures (an image sitemap), so Google Images can tie the files to the page.
// A bank's page has two: the wordmark and the round icon.
const pictures = new Map([
  ...banks.map((b) => [`logo/${b.id}/`, [b.logos.color && (b.logos.color.format === "svg" ? `logos/${b.logos.color.file}` : svgMap[`banks/${b.id}`] ?? `logos/${b.logos.color.file}`), b.logos.round && `logos/${b.logos.round.file}`].filter(Boolean)]),
  ...brands.map((b) => [`logo/${b.id}/`, [svgMap[`brands/${b.id}`] ?? fileUrl(b.logo.file), b.wordmark && `svg/brands/${b.id}-wordmark.svg`].filter(Boolean)]),
  ...dishes.map((d) => [`logo/${d.id}/`, `logos/${d.logos.icon.file}`]),
  ...lines.map((l) => [`icons/${l.id}/`, fileUrl(l.logo.file)]),
  ...techLogos.map((l) => [`tech/${l.id}/`, fileUrl(`tech/${l.id}.svg`)]),
  ...flags.map((f) => [`flags/${f.code}/`, `logos/${f.logos.icon.file}`]),
]);
// <lastmod> for a logo or icon page: the day of the last release that added, redrew or renamed it
// (data/changes.json), so a crawler comes back to the pages that changed and leaves the others.
// A logo no release has shipped yet gets none: its date is not known until the release.
const dirOf = { bank: "logo", brand: "logo", dish: "logo", line: "icons", tech: "tech", flag: "flags" };
/** A flag's page goes by its code: flag-vn is /flags/vn/. */
const pageId = (kind, id) => (kind === "flag" ? id.replace(/^flag-/, "") : id);
const lastmod = new Map();
for (const r of JSON.parse(readFileSync(join(root, "data/changes.json"), "utf8")).releases.slice().reverse()) {
  const touched = [...Object.entries(r.added), ...Object.entries(r.redrawn)].flatMap(([k, ids]) => ids.map((id) => `${k}:${id}`));
  for (const key of [...touched, ...r.renamed.map((x) => x.to)]) {
    const [k, id] = key.split(":");
    if (dirOf[k]) lastmod.set(`${dirOf[k]}/${pageId(k, id)}/`, r.date);
  }
}
for (const g of guides) lastmod.set(`guides/${g.id}/`, g.date);
const urlEntry = (p, u) => {
  const pic = pictures.get(p), day = lastmod.get(p);
  const pics = [pic ?? []].flat();
  return `  <url><loc>${SITE}${u}</loc>${day ? `<lastmod>${day}</lastmod>` : ""}${pics.map((x) => `<image:image><image:loc>${/^https:/.test(x) ? x : SITE + x}</image:loc></image:image>`).join("")}</url>`;
};
writeFileSync(join(pub, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${paths.filter((p) => !thin.has(p)).flatMap((p) => [urlEntry(p, p), ...["vi", ...(wide(p) ? ["ko", "ja", "zh", "fr", "hi"] : [])].map((l) => urlEntry(p, `${l}/${p}`))]).join("\n")}\n</urlset>\n`);
writeFileSync(join(pub, "robots.txt"), robotsTxt(SITE));
// What vnlogos is, for language models, and the whole catalogue beside it (scripts/llms.mjs).
const llms = llmsTxt({ site: SITE, meta, heritage, thin, guides });
writeFileSync(join(pub, "llms.txt"), llms.short);
writeFileSync(join(pub, "llms-full.txt"), llms.full);

// ---- Data for the app
// The star count goes into the prerendered header. Unauthenticated calls from CI runners are often
// rate-limited, so use GITHUB_TOKEN when there is one, and keep the last count we had otherwise: a
// header built without it grows a number after hydration and shifts the buttons beside it.
const lastStars = (() => { try { return JSON.parse(readFileSync(join(gen, "site.json"), "utf8")).stars ?? null; } catch { return null; } })();
const ghHeaders = { accept: "application/vnd.github+json", ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) };
const STARS = await fetch("https://api.github.com/repos/RinNguyens/vnlogos", { headers: ghHeaders, signal: AbortSignal.timeout(5000) })
  .then((r) => (r.ok ? r.json() : null)).then((j) => j?.stargazers_count ?? lastStars).catch(() => lastStars);
// The sponsor cards bought on the site, for the prerendered pages (web/src/components/site/sponsor-card.tsx):
// a card that only comes in once the page is open pushes down what is under it. Without an answer the
// pages list the hand-booked cards alone, and the bought ones come in when a page asks for them.
const boughtSponsors = await fetch(`${SITE}api/sponsors`, { signal: AbortSignal.timeout(5000) })
  .then((r) => (r.ok ? r.json() : null)).then((j) => (Array.isArray(j?.sponsors) ? j.sponsors : [])).catch(() => []);
// Every page imports meta.json, so the 1,009 tech logos go apart, in tech.json: only the home Logos
// browser and the /tech/<id>/ pages load it (web/src/lib/tech.ts).
// The 513 line icons go apart too, in lines.json: the icon pages, the home page and the palette load
// it (web/src/lib/lines.ts); site.json carries their count, and the tech logos', for every other page.
// The province and ward lists (rest.address, ~300 KB) are for the /api/address worker and
// public/meta.json only: no page reads them, so they stay out of the bundle.
// The tech logos an ecosystem holds (tech:<id> in data/groups.json: Google, Microsoft…) go with it, so the
// group pages and the Family chips draw them without loading tech.json.
const techEntry = ({ id, name, aliases, categories, hex, website, guidelines, logos }) => ({ id, name, aliases, categories, hex, website, guidelines, mono: Boolean(logos.mono), dark: Boolean(logos.dark) });
const groupTechIds = new Set(rest.groups.flatMap((g) => [g.parent ?? g.id, ...g.sections.flatMap((s) => s.members)]).filter((r) => r.startsWith("tech:")).map((r) => r.slice(5)));
const groupTech = techLogos.filter((l) => groupTechIds.has(l.id)).map(techEntry);
// A brand's wordmark is only its [width, height]: the rest follows from the id (wordmarkOf in web/src/lib/data.ts).
writeFileSync(join(gen, "meta.json"), JSON.stringify({ brands: brands.map((b) => (b.wordmark ? { ...b, wordmark: [b.wordmark.width, b.wordmark.height] } : b)), banks, dishes, groups: rest.groups, groupTech, version: rest.version }));
writeFileSync(join(gen, "lines.json"), JSON.stringify(lines));
writeFileSync(join(gen, "tech.json"), JSON.stringify({
  categories: techCategories,
  logos: techLogos.map(techEntry),
}));
// The flags load on their own pages, in the palette and nowhere else (web/src/lib/flags.ts). Their files
// follow from the code (web/src/lib/flag-file.ts).
writeFileSync(join(gen, "flags.json"), JSON.stringify(flags.map(({ logos, ...f }) => f)));
// The Di sản packs go to every page too (the header's cart, the home page), so they go light: the
// tiers (without their old Polar checkout links), and each province with only the id and name of its drawings and seals. The place and fact
// of each drawing and the lines of each seal (three quarters of pro.json) are shown only on
// /heritage/ and /heritage/<id>/, which import extra/pro/pro.json (web/src/content/heritage-detail.ts).
writeFileSync(join(gen, "heritage.json"), JSON.stringify({
  tiers: pro.tiers.map(({ checkout, ...tier }) => tier),
  editions: heritage.map(({ icons, seals, ...e }) => ({ ...e, icons: icons.map(({ id, no, name }) => ({ id, no, name })), seals: seals.map(({ id, name }) => ({ id, name })) })),
}));
// ---- What changed in each release: the /changes/ page and its Atom feed, from data/changes.json.
// Each list is { kind: [[id, name], …] } in name order; a third element 1 marks a logo with no page
// any more (removed, or renamed away).
const changes = JSON.parse(readFileSync(join(root, "data/changes.json"), "utf8"));
const KIND_ORDER = ["bank", "brand", "dish", "line", "tech", "flag"];
const live = new Map([["bank", banks], ["brand", brands], ["dish", dishes], ["line", lines], ["tech", techLogos], ["flag", flags]].map(([k, list]) => [k, new Map(list.map((e) => [e.id, e]))]));
const removedNames = new Map(changes.releases.flatMap((r) => [...r.removed.map((e) => [`${e.kind}:${e.id}`, e.name]), ...r.renamed.map((x) => [x.from, x.name])]));
const ref = (k, id) => {
  const e = live.get(k)?.get(id);
  return e ? [id, e.name] : [id, removedNames.get(`${k}:${id}`) || id, 1];
};
const group = (byKind) => Object.fromEntries(KIND_ORDER.filter((k) => byKind[k]?.length).map((k) => [k, byKind[k].map((id) => ref(k, id)).sort((a, b) => a[1].localeCompare(b[1], "vi"))]));
const split = (key) => key.split(/:(.*)/s);
const releases = changes.releases.map((r) => ({
  version: r.version, date: r.date,
  redrawn: group(r.redrawn), added: group(r.added),
  renamed: r.renamed.map((x) => ({ from: [split(x.from)[0], ...ref(...split(x.from))], to: [split(x.to)[0], ...ref(...split(x.to))] })),
  removed: group(r.removed.reduce((o, e) => ({ ...o, [e.kind]: [...(o[e.kind] || []), e.id] }), {})),
}));
writeFileSync(join(gen, "changes.json"), JSON.stringify(releases));

const pageOf = (k, [id, , gone]) => (gone ? null : `${SITE}${dirOf[k]}/${pageId(k, id)}/`);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const link = (k, item) => (pageOf(k, item) ? `<a href="${pageOf(k, item)}">${esc(item[1])}</a>` : esc(item[1]));
const count = (g) => Object.values(g).reduce((n, l) => n + l.length, 0);
const FEED_LIST = 60;
const KIND_NAME = { bank: "Banks", brand: "Brands", dish: "Dishes", line: "Line icons", tech: "Tech logos", flag: "Country flags" };
const section = (title, g, version) => !count(g) ? "" : `<h3>${title} (${count(g)})</h3>` + Object.entries(g).map(([k, items]) =>
  `<p>${KIND_NAME[k]}: ${items.slice(0, FEED_LIST).map((it) => link(k, it)).join(", ")}${items.length > FEED_LIST ? `, and ${items.length - FEED_LIST} more on <a href="${SITE}changes/#v${version}">the changes page</a>` : ""}.</p>`).join("");
const entries = releases.filter((r) => count(r.redrawn) + count(r.added) + r.renamed.length + count(r.removed)).map((r) => {
  const renamed = r.renamed.length ? `<h3>Renamed (${r.renamed.length})</h3><p>${r.renamed.map(({ from, to }) => `${esc(from[2])} (${from[0]}) → ${link(to[0], to.slice(1))} (${to[0]})`).join(", ")}.</p>` : "";
  const body = section("Redrawn", r.redrawn, r.version) + section("Added", r.added, r.version) + renamed + section("Removed", r.removed, r.version);
  const summary = [["redrawn", count(r.redrawn)], ["added", count(r.added)], ["renamed", r.renamed.length], ["removed", count(r.removed)]].filter(([, n]) => n).map(([w, n]) => `${n} ${w}`).join(", ");
  const update = count(r.redrawn) || r.renamed.length || count(r.removed) ? `<p>Find the files in your project that need updating: <code>npx vnlogos@latest check</code></p>` : "";
  return `  <entry>
    <title>vnlogos ${r.version}: ${summary}</title>
    <id>${SITE}changes/#v${r.version}</id>
    <link href="${SITE}changes/#v${r.version}"/>
    <updated>${r.date}T00:00:00Z</updated>
    <content type="html">${esc(body + update)}</content>
  </entry>`;
});
writeFileSync(join(pub, "changes.xml"), `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>vnlogos: logo changes</title>
  <subtitle>Logos and line icons each vnlogos release added, redrawn, renamed or removed.</subtitle>
  <id>${SITE}changes/</id>
  <link rel="self" href="${SITE}changes.xml"/>
  <link href="${SITE}changes/"/>
  <updated>${releases[0].date}T00:00:00Z</updated>
  <author><name>vnlogos</name></author>
${entries.join("\n")}
</feed>
`);

const provinceIds = new Set(lines.filter((l) => l.region !== "ca-nuoc").map((l) => l.province));
// The letter tiles that stand in for a logo not found yet (extra/traced.json): their pages say so.
const monograms = JSON.parse(readFileSync(join(root, "extra/traced.json"), "utf8")).monograms.map((m) => m.id);
writeFileSync(join(gen, "site.json"), JSON.stringify({ version: pkg.version, stars: STARS, svg: svgMap, monograms, cdn: CDN, techLocal, logoLocal, lineCount: lines.length, provinceCount: provinceIds.size, techCount: techLogos.length, flagCount: flags.length, web3Count: techLogos.filter((l) => l.categories.includes("web3")).length, sponsors: boughtSponsors }));
// What /check/ tells a logo by: a small print of every bank, brand and tech logo, loaded when a file is dropped there.
writeFileSync(join(gen, "prints.json"), JSON.stringify(packLibrary(await libraryPrints(sharp, root, meta))));
writeFileSync(join(gen, "pages.json"), JSON.stringify({ pages: paths, hidden: hiddenPages }, null, 2));

console.log(`web assets: ${brands.length} brands, ${banks.length} banks, ${dishes.length} dishes, ${lines.length} line icons, ${techLogos.length} tech logos, ${flags.length} flags · ${items.length} registry items · ${Object.keys(svgMap).length} extra SVGs · ${paths.length * 2} pages`);
