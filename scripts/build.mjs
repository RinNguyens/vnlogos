// Builds dist/ from data/*.json and logos/. No dependencies.
//   data/brands.json  merchant brands: name, tile colours, aliases, category
//   data/groups.json  ecosystems: a parent company and the brands under it, in sections
//   data/banks.json   banks: name, NAPAS BIN (for VietQR), brand colours, credit-card page
//   data/dishes.json  Vietnamese dishes: name, region, place, tile colours
//   data/lines.json   line icons of places and culture, grouped by province (34 after 1/7/2025)
//   data/tech.json    tech logos: programming languages, frameworks, cloud, AI and dev tools, in groups
//   data/flags.json   flags of countries, territories and a few regions, named in seven languages (scripts/flags-import.mjs)
//   data/provinces.json  the 34 provinces since 1/7/2025: code, name, type, merged provinces, line icon
//   data/wards.json      their phường, xã and đặc khu (scripts/address-import.mjs); empty until imported
//   logos/brands/<id>.png           square tile, 512 px, corners rounded by 30% (scripts/brand-tile.mjs)
//   logos/brands/<id>-wordmark.svg  the full logo with its name, for the brands that have one (scripts/brand-wordmarks.mjs)
//   logos/banks/<id>.(svg|png)      colour wordmark
//   logos/banks/<id>-mono.(svg|png) one-colour wordmark (optional)
//   logos/banks/<id>-round.svg      round icon, 512 × 512, the bank's mark in a circle
//   logos/dishes/<id>.svg           dish icon, 200 × 200, clear ground
//   logos/dishes/<id>-seal.svg      round stamp logo with the icon inside
//   logos/lines/<id>.svg            24 × 24 line icon drawn in currentColor
//   logos/tech/<id>.svg             tech logo in colour; <id>-mono.svg one colour, <id>-dark.svg for dark grounds, <id>-round.svg on a white disc
//   logos/flags/<code>.svg          flag, 4:3; <code>-square.svg 1:1, <code>-round.svg a circle
//   data/changes.json  what each release changed (scripts/changes.mjs), copied for `vnlogos check`
// Also writes the line icons as an Iconify icon set, dist/iconify/vnlogos-lines.json (scripts/iconify.mjs).
// Fails on bad data, so CI catches a broken contribution before it ships.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkProvinces, checkWards } from "./address-check.mjs";
import { checkVerified } from "../worker/claim-domains.js";
import { iconSet } from "./iconify.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const dist = join(root, "dist");
const [mode, metadataPath] = process.argv.slice(2);
if (mode === "--metadata" && !metadataPath) throw new Error("Usage: node scripts/build.mjs --metadata <file>");
if (mode !== "--metadata") {
  rmSync(dist, { recursive: true, force: true });
  for (const d of ["inline/brands", "inline/banks", "inline/dishes", "inline/flags", "inline/lines", "inline/tech"]) mkdirSync(join(dist, d), { recursive: true });
}

// ---------- Validate ----------

const errors = [];
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const HEX = /^#[0-9A-F]{6}$/;
const FORMATS = ["svg", "png"];

function check(kind, list, colourKeys) {
  const seen = new Set();
  for (const item of list) {
    const where = `${kind} ${item.id ?? JSON.stringify(item)}`;
    if (!ID.test(item.id || "")) errors.push(`${where}: id must be lower-case kebab-case`);
    if (seen.has(item.id)) errors.push(`${where}: duplicate id`);
    seen.add(item.id);
    if (!item.name) errors.push(`${where}: missing name`);
    for (const k of colourKeys) if (!HEX.test(item[k] || "")) errors.push(`${where}: ${k} must be "#RRGGBB" upper-case`);
  }
}

const brandsData = read("data/brands.json");
const banksData = read("data/banks.json");
const dishesData = read("data/dishes.json");
check("brand", brandsData, ["background", "foreground"]);
check("bank", banksData, ["color", "accent"]);
check("dish", dishesData, ["background", "color"]);
const REGIONS = ["bac", "trung", "nam"];
// Line icons also have "ca-nuoc": nationwide sets such as Tết, whose "province" is the set.
const LINE_REGIONS = [...REGIONS, "ca-nuoc"];
for (const d of dishesData) {
  if (!REGIONS.includes(d.region)) errors.push(`dish ${d.id}: region must be one of ${REGIONS.join(", ")}`);
  for (const k of ["english", "place", "description"]) if (typeof d[k] !== "string" || !d[k]) errors.push(`dish ${d.id}: missing ${k}`);
  if (!Array.isArray(d.seal) || d.seal.length !== 2) errors.push(`dish ${d.id}: seal must be [top text, bottom text]`);
}
// Line icons have their own id space: they are not logos, so they get no logo page or CLI entry.
const linesData = read("data/lines.json");
{
  const seen = new Set();
  for (const l of linesData) {
    const where = `line ${l.id ?? JSON.stringify(l)}`;
    if (!ID.test(l.id || "")) errors.push(`${where}: id must be lower-case kebab-case`);
    if (seen.has(l.id)) errors.push(`${where}: duplicate id`);
    seen.add(l.id);
    for (const k of ["name", "provinceName", "oldProvince"]) if (typeof l[k] !== "string" || !l[k]) errors.push(`${where}: missing ${k}`);
    if (typeof l.place !== "string") errors.push(`${where}: place must be a string`);
    if (!ID.test(l.province || "")) errors.push(`${where}: province must be a kebab-case id`);
    if (!LINE_REGIONS.includes(l.region)) errors.push(`${where}: region must be one of ${LINE_REGIONS.join(", ")}`);
  }
}
// Tech logos share the id space of banks, brands and dishes (the CLI adds any of them by id), so the Go
// language is "golang": "go" is GO! the supermarket.
const techData = read("data/tech.json");
const TECH_VARIANTS = ["icon", "mono", "dark", "round"];
{
  const seen = new Set();
  const slugs = new Set();
  for (const c of techData.categories ?? []) {
    if (!ID.test(c.slug || "") || !c.name) errors.push(`tech category ${JSON.stringify(c)}: needs a kebab-case slug and a name`);
    slugs.add(c.slug);
  }
  for (const l of techData.logos ?? []) {
    const where = `tech ${l.id ?? JSON.stringify(l)}`;
    if (!ID.test(l.id || "")) errors.push(`${where}: id must be lower-case kebab-case`);
    if (seen.has(l.id)) errors.push(`${where}: duplicate id`);
    seen.add(l.id);
    if (!l.name) errors.push(`${where}: missing name`);
    if (!Array.isArray(l.aliases)) errors.push(`${where}: aliases must be an array`);
    if (!Array.isArray(l.categories) || !l.categories.length) errors.push(`${where}: needs at least one category`);
    else for (const c of l.categories) if (!slugs.has(c)) errors.push(`${where}: unknown category ${c}`);
    if (l.hex !== null && !HEX.test(l.hex || "")) errors.push(`${where}: hex must be "#RRGGBB" upper-case or null`);
    for (const k of ["website", "guidelines"]) {
      if (l[k] === null) continue;
      let u = null;
      try { u = new URL(l[k]); } catch {}
      if (!u || u.protocol !== "https:") errors.push(`${where}: ${k} must be an https URL or null`);
    }
    if (!l.files?.icon) errors.push(`${where}: no colour file`);
    for (const [v, f] of Object.entries(l.files ?? {})) {
      if (!TECH_VARIANTS.includes(v)) errors.push(`${where}: unknown file ${v}`);
      else if (f !== `tech/${l.id}${v === "icon" ? "" : `-${v}`}.svg`) errors.push(`${where}: ${v} file must be tech/${l.id}${v === "icon" ? "" : `-${v}`}.svg`);
    }
  }
}
// Flags: the id is the code with "flag-" in front (flag-vn, flag-gb-eng), so it never meets a brand's (be, id, no…).
const flagsData = read("data/flags.json");
const FLAG_GROUPS = ["asia", "europe", "africa", "north-america", "south-america", "oceania", "antarctica", "regions", "organizations"];
const FLAG_VARIANTS = ["icon", "square", "round"];
check("flag", flagsData, []);
for (const f of flagsData) {
  const where = `flag ${f.id}`;
  if (f.id !== `flag-${f.code}`) errors.push(`${where}: id must be flag-<code>`);
  if (!FLAG_GROUPS.includes(f.group)) errors.push(`${where}: group must be one of ${FLAG_GROUPS.join(", ")}`);
  for (const l of ["vi", "ko", "ja", "zh", "fr", "hi"]) if (typeof f.names?.[l] !== "string" || !f.names[l].trim()) errors.push(`${where}: no name in ${l}`);
  if (!Array.isArray(f.aliases)) errors.push(`${where}: aliases must be an array`);
  if (!Array.isArray(f.colors) || !f.colors.length || f.colors.some((c) => !HEX.test(c))) errors.push(`${where}: colors must be "#RRGGBB" upper-case`);
  if (f.alpha3 !== null && !/^[A-Z]{3}$/.test(f.alpha3)) errors.push(`${where}: alpha3 must be three capitals or null`);
  if (f.parent !== undefined && !flagsData.some((x) => x.code === f.parent)) errors.push(`${where}: parent ${f.parent} is not a flag's code`);
}
// Ids are shared by the CLI and the website's logo pages, so they must not repeat across kinds.
{
  const owner = new Map();
  for (const [kind, list] of [["bank", banksData], ["brand", brandsData], ["dish", dishesData], ["tech", techData.logos ?? []], ["flag", flagsData]]) for (const e of list) {
    if (owner.has(e.id) && owner.get(e.id) !== kind) errors.push(`${kind} ${e.id}: id already used by a ${owner.get(e.id)}`);
    owner.set(e.id, kind);
  }
}
// Ecosystems (vnlogos.com/group/<id>/, a tech company's at /tech/group/<id>/): a parent company and the companies and brands under it, in
// sections. The group's id is the parent's brand or bank id (masan, mbb), so its page shows the parent's
// logo; every member is a logo already in the library, listed once in the group: a brand or bank id, or
// tech:<id> for a tech logo. A tech company's group ("tech": true, Google, Microsoft…) may name its
// parent apart from its id, as "parent": "tech:google", when the parent is a tech logo. A blockchain's
// group ("network": true beside "tech", Monad) lists the independent apps on it, which it does not own.
const groupsData = read("data/groups.json");
{
  const brandIds = new Set(brandsData.map((b) => b.id)), bankIds = new Set(banksData.map((b) => b.id)), techIds = new Set((techData.logos ?? []).map((l) => l.id));
  const isLogo = (ref) => (typeof ref === "string" && ref.startsWith("tech:") ? techIds.has(ref.slice(5)) : brandIds.has(ref) || bankIds.has(ref));
  const seen = new Set();
  for (const g of groupsData) {
    const where = `group ${g.id ?? JSON.stringify(g).slice(0, 40)}`;
    if (g.tech !== undefined && g.tech !== true) errors.push(`${where}: tech is true for a tech company's group, or left out`);
    if (g.network !== undefined && !(g.network === true && g.tech)) errors.push(`${where}: network is true for a blockchain's group, beside tech, or left out`);
    if (g.parent !== undefined && !(g.tech && /^tech:/.test(g.parent))) errors.push(`${where}: parent is only for a tech group whose parent is a tech logo, as tech:<id>`);
    if (!ID.test(g.id || "")) errors.push(`${where}: id must be kebab-case`);
    const parent = g.parent ?? g.id;
    if (g.parent !== undefined ? !isLogo(parent) : !brandIds.has(g.id) && !bankIds.has(g.id)) errors.push(`${where}: id must be the parent company's brand or bank id (or parent its tech:<id>)`);
    if (seen.has(g.id)) errors.push(`${where}: duplicate id`);
    seen.add(g.id);
    for (const k of ["name", "description", "english"]) if (typeof g[k] !== "string" || !g[k].trim()) errors.push(`${where}: missing ${k}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(g.asOf ?? "")) errors.push(`${where}: asOf must be the day the list was checked, YYYY-MM-DD`);
    if (!Array.isArray(g.sources) || !g.sources.length || g.sources.some((u) => !/^https:\/\//.test(u))) errors.push(`${where}: sources must be https links`);
    if (!Array.isArray(g.sections) || !g.sections.length) { errors.push(`${where}: needs sections`); continue; }
    const members = new Set();
    for (const s of g.sections) {
      if (typeof s.name !== "string" || !s.name || typeof s.english !== "string" || !s.english) errors.push(`${where}: each section needs a name and an english name`);
      if (!Array.isArray(s.members) || !s.members.length) { errors.push(`${where} ${s.english}: no members`); continue; }
      for (const m of s.members) {
        if (m === parent) errors.push(`${where}: the parent is not its own member`);
        else if (!isLogo(m)) errors.push(`${where}: member ${m} is not a brand, a bank or tech:<id> of a tech logo`);
        if (members.has(m)) errors.push(`${where}: ${m} is listed twice`);
        members.add(m);
      }
    }
  }
}
// What search and the logo pages name a bank by: its legal name on the VietQR list, the other spellings, and what it is.
for (const b of banksData) {
  if (typeof b.fullName !== "string" || !b.fullName.trim() || b.fullName !== b.fullName.trim()) errors.push(`bank ${b.id}: fullName is its legal name, as the VietQR list gives it`);
  if (!Array.isArray(b.aliases) || b.aliases.some((a) => typeof a !== "string" || !a.trim())) errors.push(`bank ${b.id}: aliases must be an array of names`);
  if (b.type !== undefined && !["wallet", "finance"].includes(b.type)) errors.push(`bank ${b.id}: type is "wallet" or "finance", or left out for a bank`);
}
// The NAPAS BIN a VietQR transfer code names the bank by (src/vietqr.js). Six digits, one bank each.
{
  const seen = new Map();
  for (const b of banksData) {
    if (!/^\d{6}$/.test(b.bin || "")) errors.push(`bank ${b.id}: bin must be the six-digit NAPAS bank id`);
    // A wallet run by another entry on its BIN (ViCasso on Bảo Kim's) says so with binOf; a lookup by BIN finds the owner.
    else if (seen.has(b.bin) && b.binOf !== seen.get(b.bin)) errors.push(`bank ${b.id}: bin ${b.bin} already used by ${seen.get(b.bin)}`);
    else if (!seen.has(b.bin) && b.binOf !== undefined) errors.push(`bank ${b.id}: binOf ${b.binOf} must be an earlier bank with bin ${b.bin}`);
    else seen.set(b.bin, b.id);
  }
}
// The brand's own homepage, shown on its logo page as the official site. A bare https URL.
for (const [kind, list] of [["bank", banksData], ["brand", brandsData]]) for (const e of list) {
  if (e.website === undefined) continue;
  let u = null;
  try { u = new URL(e.website); } catch {}
  if (!u || u.protocol !== "https:" || u.search || u.hash || u.username) errors.push(`${kind} ${e.id}: website must be an https URL without a query`);
}
// Official brand pages: `verified` is added by hand after a claim is reviewed (vnlogos.com/claim/,
// worker/claim.js). It names the domain that proved itself by DNS, which must be the brand's own.
for (const [kind, list] of [["bank", banksData], ["brand", brandsData]]) for (const e of list) errors.push(...checkVerified(`${kind} ${e.id}`, e));
/** WCAG contrast ratio of two "#RRGGBB" colours. */
function contrast(x, y) {
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [a, c] = [lum(x), lum(y)];
  return (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
}
for (const b of brandsData) {
  if (typeof b.mark !== "string" || b.mark.length < 1 || b.mark.length > 4) errors.push(`brand ${b.id}: mark must be 1-4 characters`);
  if (!Array.isArray(b.aliases)) errors.push(`brand ${b.id}: aliases must be an array`);
  if (/^#[0-9A-F]{6}$/i.test(b.background) && /^#[0-9A-F]{6}$/i.test(b.foreground) && contrast(b.background, b.foreground) < 2)
    errors.push(`brand ${b.id}: mark colour ${b.foreground} is unreadable on ${b.background}`);
  if (b.notWith !== undefined && (!Array.isArray(b.notWith) || b.notWith.some((w) => typeof w !== "string" || !w.trim())))
    errors.push(`brand ${b.id}: notWith must be an array of words`);
  // An international brand (vnlogos.com/logos/global/): true or left out, never false, so a filter on it is one test.
  if (b.global !== undefined && b.global !== true) errors.push(`brand ${b.id}: global is true or left out`);
}

// ---------- Logo files ----------

/** "gs25" → { file: "gs25.png", format: "png" } for each file in logos/<kind>. */
function files(kind) {
  const out = new Map();
  for (const name of readdirSync(join(root, "logos", kind))) {
    if (name.startsWith(".")) continue;
    const dot = name.lastIndexOf(".");
    const key = name.slice(0, dot), format = name.slice(dot + 1);
    if (!FORMATS.includes(format)) { errors.push(`logos/${kind}/${name}: only .svg and .png`); continue; }
    if (out.has(key)) errors.push(`logos/${kind}/${key}: both .svg and .png, keep one`);
    out.set(key, { file: `${kind}/${name}`, format });
  }
  return out;
}

function describe(logo) {
  const buf = readFileSync(join(root, "logos", logo.file));
  let width = null, height = null;
  if (logo.format === "png") {
    width = buf.readUInt32BE(16);
    height = buf.readUInt32BE(20);
  } else {
    const svg = buf.toString("utf8");
    if (/<script|\son\w+=|javascript:/i.test(svg)) errors.push(`logos/${logo.file}: scripts are not allowed in SVG`);
    if (/\sxlink:/.test(svg) && !/xmlns:xlink=/.test(svg)) errors.push(`logos/${logo.file}: uses xlink: without declaring xmlns:xlink, so it won't parse`);
    // what editors leave behind; `pnpm --dir scripts/svg optimize` strips it (lines: fix the source)
    const junk = svg.match(/<\?xml|<!DOCTYPE|<!--|<metadata\b|\s(?:sodipodi|inkscape):|\sdata-name=/);
    if (junk) errors.push(`logos/${logo.file}: editor leftovers (${junk[0].trim()}), run pnpm --dir scripts/svg optimize`);
    const vb = svg.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
    const w = svg.match(/<svg[^>]*\swidth="([\d.]+)/), h = svg.match(/<svg[^>]*\sheight="([\d.]+)/);
    // width and height that don't keep the viewBox's shape stretch the logo in an <img>
    if (vb && w && h && Math.abs((w[1] / h[1]) / (vb[1] / vb[2]) - 1) > 0.005) errors.push(`logos/${logo.file}: width × height ${w[1]} × ${h[1]} doesn't keep the viewBox's shape ${vb[1]} × ${vb[2]}`);
    if (vb) [width, height] = [+vb[1], +vb[2]];
    else if (w && h) [width, height] = [+w[1], +h[1]];
    width = width && Math.round(width * 100) / 100;
    height = height && Math.round(height * 100) / 100;
  }
  return { ...logo, width, height, bytes: buf.length };
}

const brandFiles = files("brands");
const bankFiles = files("banks");
const dishFiles = files("dishes");
const lineFiles = files("lines");
const techFiles = files("tech");
const flagFiles = files("flags");

const brands = brandsData.map((b) => {
  const f = brandFiles.get(b.id);
  if (!f) errors.push(`brand ${b.id}: no logos/brands/${b.id}.png`);
  else if (f.format !== "png") errors.push(`brand ${b.id}: brand tiles are square PNGs`);
  const logo = f ? describe(f) : null;
  if (logo && logo.format === "png" && (logo.width !== logo.height || logo.width < 256))
    errors.push(`brand ${b.id}: tile must be square and at least 256 px (is ${logo.width}×${logo.height})`);
  const w = brandFiles.get(`${b.id}-wordmark`);
  if (w && w.format !== "svg") errors.push(`brand ${b.id}: the wordmark is an SVG`);
  return { ...b, logo, ...(w && { wordmark: describe(w) }) };
});
for (const key of brandFiles.keys()) if (!brandsData.some((b) => b.id === key.replace(/-wordmark$/, ""))) errors.push(`logos/brands/${key}: not in data/brands.json`);

const banks = banksData.map((b) => {
  const logos = {};
  for (const [variant, key] of [["color", b.id], ["mono", `${b.id}-mono`], ["round", `${b.id}-round`]]) {
    const f = bankFiles.get(key);
    if (f) logos[variant] = describe(f);
  }
  if (logos.round && (logos.round.format !== "svg" || logos.round.width !== logos.round.height)) errors.push(`bank ${b.id}: the round icon is a square SVG`);
  // Drawable in one colour (as a mask) unless the file sits on an opaque box.
  return { ...b, logos, oneColour: Boolean(logos.color) && b.oneColour !== false };
});
for (const key of bankFiles.keys()) {
  if (!banksData.some((b) => b.id === key.replace(/-(mono|round)$/, ""))) errors.push(`logos/banks/${key}: not in data/banks.json`);
}

const dishes = dishesData.map((d) => {
  const logos = {};
  for (const [variant, key] of [["icon", d.id], ["seal", `${d.id}-seal`]]) {
    const f = dishFiles.get(key);
    if (!f) errors.push(`dish ${d.id}: no logos/dishes/${key}.svg`);
    else if (f.format !== "svg") errors.push(`dish ${d.id}: dish logos are SVG`);
    else logos[variant] = describe(f);
  }
  return { ...d, logos };
});
for (const key of dishFiles.keys()) {
  if (!dishesData.some((d) => d.id === key.replace(/-seal$/, ""))) errors.push(`logos/dishes/${key}: not in data/dishes.json`);
}

const lines = linesData.map((l) => {
  const f = lineFiles.get(l.id);
  if (!f) { errors.push(`line ${l.id}: no logos/lines/${l.id}.svg`); return { ...l, logo: null }; }
  if (f.format !== "svg") errors.push(`line ${l.id}: line icons are SVG`);
  const logo = describe(f);
  const svg = readFileSync(join(root, "logos", f.file), "utf8");
  if (logo.width !== 24 || logo.height !== 24) errors.push(`line ${l.id}: view box must be 24 × 24`);
  if (!svg.includes('stroke="currentColor"')) errors.push(`line ${l.id}: must draw in currentColor`);
  return { ...l, logo };
});
for (const key of lineFiles.keys()) if (!linesData.some((l) => l.id === key)) errors.push(`logos/lines/${key}: not in data/lines.json`);

const techCategories = techData.categories;
const tech = techData.logos.map(({ files: own, ...l }) => {
  const logos = {};
  for (const v of TECH_VARIANTS) {
    if (!own?.[v]) continue;
    const f = techFiles.get(own[v].slice("tech/".length, -".svg".length));
    if (!f) errors.push(`tech ${l.id}: no logos/${own[v]}`);
    else if (f.format !== "svg") errors.push(`tech ${l.id}: tech logos are SVG`);
    else logos[v] = describe(f);
  }
  return { ...l, logos };
});
{
  const named = new Set(techData.logos.flatMap((l) => Object.values(l.files ?? {})));
  for (const f of techFiles.values()) if (!named.has(f.file)) errors.push(`logos/${f.file}: not in data/tech.json`);
}

const flags = flagsData.map((f) => {
  const logos = {};
  for (const v of FLAG_VARIANTS) {
    const key = v === "icon" ? f.code : `${f.code}-${v}`, own = flagFiles.get(key);
    if (!own) { errors.push(`flag ${f.id}: no logos/flags/${key}.svg`); continue; }
    if (own.format !== "svg") errors.push(`flag ${f.id}: flags are SVG`);
    logos[v] = describe(own);
    const { width: w, height: h } = logos[v];
    if (v === "icon" ? w * 3 !== h * 4 : w !== h) errors.push(`logos/flags/${key}.svg: must be ${v === "icon" ? "4:3" : "square"} (is ${w} × ${h})`);
  }
  return { ...f, logos };
});
{
  const named = new Set(flagsData.flatMap((f) => FLAG_VARIANTS.map((v) => (v === "icon" ? f.code : `${f.code}-${v}`))));
  for (const key of flagFiles.keys()) if (!named.has(key)) errors.push(`logos/flags/${key}: not in data/flags.json`);
}

// Addresses (vnlogos/address): provinces always; wards only once the official list is imported.
// The hand-copied fixture in data/wards.json is for tests and never reaches dist/ or meta.json.
const provincesData = read("data/provinces.json");
const wardsData = read("data/wards.json");
errors.push(...checkProvinces(provincesData, linesData));
const wardsReady = Array.isArray(wardsData.wards) && wardsData.wards.length > 0;
if (wardsReady) {
  errors.push(...checkWards(wardsData.wards, provincesData.provinces ?? []).map((e) => `wards.json: ${e}`));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(wardsData.asOf || "")) errors.push("wards.json: asOf must be YYYY-MM-DD once wards are imported");
}
errors.push(...checkWards(wardsData.fixture?.wards ?? [], provincesData.provinces ?? [], { full: false }).map((e) => `wards.json fixture: ${e}`));
const address = {
  asOf: { provinces: provincesData.asOf, wards: wardsReady ? wardsData.asOf : null },
  provinces: provincesData.provinces,
  wards: wardsReady ? wardsData.wards.map(({ code, name, type, provinceCode }) => ({ code, name, type, provinceCode })) : null,
};

if (errors.length) {
  console.error(`vnlogos: ${errors.length} problem(s)\n  ` + errors.join("\n  "));
  process.exit(1);
}

// ---------- Emit ----------

const metadata = JSON.stringify({ version: pkg.version, brands, banks, dishes, groups: groupsData, lines, techCategories, tech, flags, address }, null, 2) + "\n";
if (mode === "--metadata") {
  writeFileSync(metadataPath, metadata);
  process.exit(0);
}

// server.json (the MCP registry listing) names the npm version it points at: keep it in step with
// package.json, so the version bump before a release carries it along. Commit the change.
{
  const serverPath = join(root, "server.json");
  const server = JSON.parse(readFileSync(serverPath, "utf8"));
  if (server.version !== pkg.version || server.packages.some((p) => p.version !== pkg.version)) {
    server.version = pkg.version;
    for (const p of server.packages) p.version = pkg.version;
    writeFileSync(serverPath, JSON.stringify(server, null, 2) + "\n");
    console.log(`server.json: version set to ${pkg.version}`);
  }
}

const banner = `// vnlogos ${pkg.version} · generated by scripts/build.mjs. Do not edit.\n`;
const data = `const brands = ${JSON.stringify(brands, null, 2)};\nconst banks = ${JSON.stringify(banks, null, 2)};\nconst dishes = ${JSON.stringify(dishes, null, 2)};\nconst lines = ${JSON.stringify(lines, null, 2)};\nconst techCategories = ${JSON.stringify(techCategories)};\nconst tech = ${JSON.stringify(tech)};\nconst flags = ${JSON.stringify(flags)};\n`;
const core = readFileSync(join(root, "src/core.js"), "utf8");
const exportNames = ["getBrand", "getBank", "getDish", "getLine", "getTech", "getFlag", "logoUrl", "tokens", "matchBrand"];

writeFileSync(join(dist, "meta.json"), metadata);
// For `npx vnlogos check`: the files earlier releases shipped, by content (data/changes.json, from scripts/changes.mjs).
const changes = read("data/changes.json");
writeFileSync(join(dist, "changes.json"), JSON.stringify({ releases: changes.releases.map(({ version, date }) => ({ version, date })), past: changes.past, same: changes.same || {} }));
// The line icons as an Iconify icon set: "vnlogos/iconify" (scripts/iconify.mjs).
mkdirSync(join(dist, "iconify"), { recursive: true });
writeFileSync(join(dist, "iconify/vnlogos-lines.json"), JSON.stringify(iconSet(root, lines, pkg.version)));
writeFileSync(join(dist, "index.js"), banner + data + core + "\nexport { brands, banks, dishes, lines, techCategories, tech, flags };\n");
// What the components draw a logo with (src/draw.js): names, colours and which files there are, a fifth
// to a tenth of the full entries. The paths are rebuilt from the id, so every file must be named that way.
{
  const expect = (what, id, file, want) => {
    if (file !== want) throw new Error(`${what} ${id}: the file is ${file}, the components expect ${want}`);
  };
  const brandDraw = {};
  for (const b of brands) {
    expect("brand", b.id, b.logo?.file, `brands/${b.id}.png`);
    if (b.wordmark) expect("brand", b.id, b.wordmark.file, `brands/${b.id}-wordmark.svg`);
    brandDraw[b.id] = [b.name, b.mark, b.background, b.foreground, ...(b.wordmark ? [1] : [])];
  }
  const bankDraw = {};
  for (const b of banks) {
    const logo = (v) => {
      const f = b.logos[v];
      if (!f) return 0;
      expect("bank", b.id, f.file, `banks/${b.id}${v === "color" ? "" : "-" + v}.${f.format}`);
      return [f.format, f.width, f.height];
    };
    for (const v of Object.keys(b.logos)) if (!["color", "mono", "round"].includes(v)) throw new Error(`bank ${b.id}: the components do not know the ${v} logo`);
    const row = [b.name, b.color, b.oneColour ? 1 : 0, logo("color")];
    if (b.logos.mono || b.logos.round) row.push(logo("mono"));
    if (b.logos.round) row.push(logo("round"));
    bankDraw[b.id] = row;
  }
  const dishDraw = {};
  for (const d of dishes) {
    expect("dish", d.id, d.logos.icon?.file, `dishes/${d.id}.svg`);
    expect("dish", d.id, d.logos.seal?.file, `dishes/${d.id}-seal.svg`);
    dishDraw[d.id] = [d.name, d.background];
  }
  const lineDraw = {};
  for (const l of lines) {
    expect("line icon", l.id, l.logo?.file, `lines/${l.id}.svg`);
    lineDraw[l.id] = l.name;
  }
  const techDraw = {};
  for (const l of tech) {
    expect("tech", l.id, l.logos.icon?.file, `tech/${l.id}.svg`);
    for (const [v, f] of Object.entries(l.logos)) expect("tech", l.id, f.file, `tech/${l.id}${v === "icon" ? "" : "-" + v}.svg`);
    techDraw[l.id] = [l.name, (l.logos.mono ? "m" : "") + (l.logos.dark ? "d" : "") + (l.logos.round ? "r" : "")];
  }
  const flagDraw = {};
  for (const f of flags) {
    for (const v of FLAG_VARIANTS) expect("flag", f.id, f.logos[v].file, `flags/${f.code}${v === "icon" ? "" : "-" + v}.svg`);
    flagDraw[f.code] = f.name;
  }
  const tables = [["bankDraw", bankDraw], ["brandDraw", brandDraw], ["dishDraw", dishDraw], ["lineDraw", lineDraw], ["techDraw", techDraw], ["flagDraw", flagDraw]].map(([n, t]) => `const ${n} = ${JSON.stringify(t)};\n`).join("");
  writeFileSync(join(dist, "draw.js"), banner + tables + readFileSync(join(root, "src/draw.js"), "utf8"));
}
writeFileSync(
  join(dist, "index.cjs"),
  banner + '"use strict";\n' + data + core.replace(/^export function /gm, "function ") +
    `\nmodule.exports = { brands, banks, dishes, lines, techCategories, tech, flags, ${exportNames.join(", ")} };\n`,
);

const brandIds = brands.map((b) => JSON.stringify(b.id)).join(" | ");
const bankIds = banks.map((b) => JSON.stringify(b.id)).join(" | ");
const dishIds = dishes.map((d) => JSON.stringify(d.id)).join(" | ");
const lineIds = lines.map((l) => JSON.stringify(l.id)).join(" | ");
const techIds = tech.map((l) => JSON.stringify(l.id)).join(" | ");
const flagIds = flags.map((f) => JSON.stringify(f.id)).join(" | ");
const flagCodes = flags.map((f) => JSON.stringify(f.code)).join(" | ");
const techSlugs = techCategories.map((c) => JSON.stringify(c.slug)).join(" | ");
writeFileSync(
  join(dist, "index.d.ts"),
  banner +
    `export type BrandId = ${brandIds};
export type BankId = ${bankIds};
export type DishId = ${dishIds};
export type LineId = ${lineIds};
export type TechId = ${techIds};
export type TechCategorySlug = ${techSlugs};
export type FlagId = ${flagIds};
/** ISO 3166 code in lower case ("vn", "gb-eng"), or "eu", "un", "xk", "occitania". */
export type FlagCode = ${flagCodes};

export interface LogoFile {
  /** Path under the package's logos folder (and a copied one): "brands/gs25.png". */
  file: string;
  format: "png" | "svg";
  width: number | null;
  height: number | null;
  bytes: number;
}

/** An official brand page: the brand proved it owns \`domain\` (a DNS TXT record) and its files were checked. */
export interface Verified {
  /** The brand's own domain, the one that proved itself: "gs25.com.vn". */
  domain: string;
  /** The day the claim was reviewed, YYYY-MM-DD. */
  date: string;
  /** The brand's own guidelines or press kit, when it sent one. */
  guidelines?: string;
}

export interface Brand {
  id: BrandId;
  name: string;
  /** One to four characters drawn when the logo is missing. */
  mark: string;
  /** Tile colour, "#RRGGBB". */
  background: string;
  /** Colour of \`mark\` on \`background\`. */
  foreground: string;
  /** Other spellings seen on receipts and bank statements. */
  aliases: string[];
  /** Words that rule the brand out: Prime (tiles) is not "AMAZON PRIME". */
  notWith?: string[];
  category: string;
  /** An international brand sold in Vietnam (Nike, BMW, OPPO…), listed at vnlogos.com/logos/global/. Left out for Vietnamese ones. */
  global?: true;
  /** The brand's official homepage in Vietnam. */
  website?: string;
  /** Set once the brand has claimed its page and proved its domain (vnlogos.com/claim/). */
  verified?: Verified;
  /** Square PNG tile. */
  logo: LogoFile | null;
  /** The full logo with the name in it, an SVG made for light backgrounds. Left out when there is none. */
  wordmark?: LogoFile;
}

export interface Bank {
  id: BankId;
  name: string;
  /** Legal name, as the VietQR bank list gives it: "Ngân hàng TMCP Ngoại Thương Việt Nam". */
  fullName: string;
  /** Other names it goes by on the VietQR list and in apps: "VCB", "MBBank". */
  aliases: string[];
  /** "wallet" for an e-wallet, "finance" for a consumer-finance company; left out for a bank. */
  type?: "wallet" | "finance";
  /** NAPAS bank id, six digits: what a VietQR transfer code names the bank by (vnlogos/vietqr). */
  bin: string;
  color: string;
  accent: string;
  /** The bank's credit-card page. */
  cardsUrl: string;
  /** The bank's official homepage. */
  website?: string;
  /** Set once the bank has claimed its page and proved its domain (vnlogos.com/claim/). */
  verified?: Verified;
  /** Another bank on the same BIN that runs this one (ViCasso → "baokim"); \`bankByBin\` gives that bank. */
  binOf?: BankId;
  /** \`color\` as published; \`mono\` is a mask source for one-colour drawing (see oneColour);
   * \`round\` the round icon, a square SVG with the bank's mark in a circle. */
  logos: { color?: LogoFile; mono?: LogoFile; round?: LogoFile };
  /** True when the logo can be drawn in one colour by using \`logos.mono ?? logos.color\` as a mask. */
  oneColour: boolean;
}

export interface Dish {
  id: DishId;
  /** Vietnamese name: "Phở bò". */
  name: string;
  /** Short English gloss: "Beef noodle soup". */
  english: string;
  /** Bắc (north), Trung (centre) or Nam (south). */
  region: "bac" | "trung" | "nam";
  /** Where the dish is famous from: "Hà Nội", "Hội An". */
  place: string;
  /** One sentence in Vietnamese on what goes into it. */
  description: string;
  /** Tile colour behind the icon, "#RRGGBB" (one per region). */
  background: string;
  /** Region colour, used for the seal's ring. */
  color: string;
  /** Text on the seal's ring: [top, bottom]. */
  seal: [string, string];
  /** \`icon\` is the drawing on a clear ground; \`seal\` is the round stamp logo. Both SVG, 200 × 200. */
  logos: { icon: LogoFile; seal: LogoFile };
}

export interface Line {
  id: LineId;
  /** Vietnamese name: "Khuê Văn Các". */
  name: string;
  /** Province id after 1/7/2025: "ha-noi", "ninh-binh". */
  province: string;
  /** Province name: "Hà Nội", "Ninh Bình mới". */
  provinceName: string;
  /** Bắc (north), Trung (centre), Nam (south), or "ca-nuoc" for a nationwide set such as Tết. */
  region: "bac" | "trung" | "nam" | "ca-nuoc";
  /** Province before the 2025 merger (or before 2008 for Hà Tây). */
  oldProvince: string;
  /** Town, district or site, may be empty. */
  place: string;
  /** 24 × 24 SVG drawn with stroke="currentColor". */
  logo: LogoFile;
}

export interface TechCategory {
  slug: TechCategorySlug;
  /** English name: "Languages", "Cloud & hosting". */
  name: string;
}

export interface Tech {
  id: TechId;
  /** "Python", "Next.js". */
  name: string;
  /** Other names people search for: "py", "nextjs". */
  aliases: string[];
  /** Group slugs (see \`techCategories\`), the main one first. */
  categories: TechCategorySlug[];
  /** Brand colour, "#RRGGBB", or null when the logo has none of its own. */
  hex: string | null;
  /** The project's or company's homepage. */
  website: string | null;
  /** The owner's brand or logo guidelines. */
  guidelines: string | null;
  /** SVG files: \`icon\` in colour, \`mono\` in one colour (use it as a mask), \`dark\` for dark backgrounds. */
  logos: { icon: LogoFile; mono?: LogoFile; dark?: LogoFile; round?: LogoFile };
}

export interface Flag {
  id: FlagId;
  code: FlagCode;
  /** English name: "Vietnam". */
  name: string;
  /** The name in Vietnamese, Korean, Japanese, Simplified Chinese, French and Hindi. */
  names: { vi: string; ko: string; ja: string; zh: string; fr: string; hi: string };
  /** The continent it is listed under, "regions" (Scotland, Catalonia…) or "organizations" (EU, UN). */
  group: ${FLAG_GROUPS.map((g) => JSON.stringify(g)).join(" | ")};
  /** ISO 3166-1 codes: "VNM", "704". Null for a region or an organization. */
  alpha3: string | null;
  numeric: string | null;
  emoji: string | null;
  /** English name of the capital. */
  capital: string | null;
  /** The code of the country a region belongs to: "gb" for Scotland. */
  parent?: FlagCode;
  /** Main colours, "#RRGGBB", the largest first. */
  colors: string[];
  /** Other names people search for. */
  aliases: string[];
  /** SVG files: \`icon\` is 4:3, \`square\` 1:1, \`round\` a circle. */
  logos: { icon: LogoFile; square: LogoFile; round: LogoFile };
}

export declare const brands: Brand[];
export declare const banks: Bank[];
export declare const dishes: Dish[];
export declare const lines: Line[];
export declare const techCategories: TechCategory[];
export declare const tech: Tech[];
export declare const flags: Flag[];
export declare function getBrand(id: BrandId | (string & {})): Brand | undefined;
export declare function getBank(id: BankId | (string & {})): Bank | undefined;
export declare function getDish(id: DishId | (string & {})): Dish | undefined;
export declare function getLine(id: LineId | (string & {})): Line | undefined;
export declare function getTech(id: TechId | (string & {})): Tech | undefined;
/** A flag by its code or id: "vn" or "flag-vn". */
export declare function getFlag(code: FlagCode | FlagId | (string & {})): Flag | undefined;
export declare function logoUrl(entry: Brand | Bank | Dish | Line | Tech | Flag | undefined, baseUrl?: string, variant?: "color" | "mono" | "round" | "icon" | "seal" | "dark" | "square" | "wordmark"): string | undefined;
export declare function tokens(text: string): string[];
export declare function matchBrand(merchant: string): Brand | undefined;
`,
);
// The same declarations as CommonJS types, so `require("vnlogos")` type-checks under node16/nodenext.
writeFileSync(join(dist, "index.d.cts"), readFileSync(join(dist, "index.d.ts"), "utf8"));

// VietQR (vnlogos/vietqr): src/vietqr.js with each bank's id, name, BIN and logo file. The website's
// /qr/ page imports dist/vietqr.js too (web/src/lib/vietqr.ts), so there is one copy of both.
{
  const vietqrBanks = banks.map((b) => ({ id: b.id, name: b.name, bin: b.bin, logo: b.logos.color?.file ?? null }));
  const src = banner + `const vietqrBanks = ${JSON.stringify(vietqrBanks, null, 2)};\n` + readFileSync(join(root, "src/vietqr.js"), "utf8");
  const names = [...src.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]);
  writeFileSync(join(dist, "vietqr.js"), src + "export { vietqrBanks };\n");
  writeFileSync(
    join(dist, "vietqr.cjs"),
    src.replace(banner, banner + '"use strict";\n').replace(/^export (function|const) /gm, "$1 ") + `\nmodule.exports = { vietqrBanks, ${names.join(", ")} };\n`,
  );
  const types = banner + `import type { BankId } from "./index.js";

/** A bank a VietQR code can name, with its logo file under logos/ ("banks/vcb.svg"; null while it has none). */
export interface VietqrBank {
  id: BankId;
  name: string;
  /** NAPAS bank id, six digits. */
  bin: string;
  logo: string | null;
}

export interface Transfer {
  /** vnlogos bank id ("vcb"), or a six-digit NAPAS BIN for a bank or wallet vnlogos does not have. */
  bank: BankId | (string & {});
  /** Account number: letters and digits, 4 to 19 once spaces, dots and dashes are taken out. */
  account: string;
  /** Whole đồng, up to 13 digits (more makes no code); leave out for a stand where the payer types the amount. */
  amount?: number;
  /** Transfer note, shown to the payer and the receiver. Folded to plain ASCII, up to 25 characters. */
  note?: string;
}

export interface Parsed {
  bin: string;
  /** vnlogos bank id, or null for a BIN vnlogos has no logo for (e-wallets, branches). */
  bank: BankId | null;
  account: string;
  /** 0 when the code leaves the amount to the payer. */
  amount: number;
  note: string;
}

/** Every bank in vnlogos, in data/banks.json order. */
export declare const vietqrBanks: VietqrBank[];
/** NAPAS bank ids (BIN), by vnlogos bank id: \`BIN.vcb\` → "970436". */
export declare const BIN: Record<string, string>;
/** vnlogos bank id by NAPAS BIN: \`bankByBin["970436"]\` → "vcb". */
export declare const bankByBin: Record<string, BankId>;
/** Longest transfer note, in characters, that the code carries: 25. */
export declare const NOTE_MAX: number;
/** The QR text for a transfer, or null when the bank or account can't make one. */
export declare function vietqr(transfer: Transfer): string | null;
/** A transfer read back out of VietQR text, or null when the text is not a VietQR transfer. */
export declare function parseVietqr(text: string): Parsed | null;
/** By vnlogos id, NAPAS BIN or name, any case, spaces and accents; null for a bank vnlogos does not have. */
export declare function bankForVietqr(key: string): VietqrBank | null;
/** CRC-16/CCITT-FALSE of the UTF-8 bytes, as four upper-case hex digits. */
export declare function crc16(text: string): string;
/** The text ends in a CRC tag (6304…) that matches the rest. */
export declare function crcOk(text: string): boolean;
/** QR text split into its tags: { "00": "01", "38": "...", ... }. */
export declare function readTlv(text: string): Record<string, string>;
/** "Cà phê Mộc" → "Ca phe Moc": what bank apps accept in a transfer note. */
export declare function plain(text: string): string;
/** "0123 456-789" → "0123456789". */
export declare function cleanAccount(account: string): string;
/** 4 to 19 letters and digits once cleaned. */
export declare function accountOk(account: string): boolean;
`;
  writeFileSync(join(dist, "vietqr.d.ts"), types);
  writeFileSync(join(dist, "vietqr.d.cts"), types.replace('from "./index.js"', 'from "./index.cjs"'));
}

// Addresses (vnlogos/address): src/address.js with the provinces, and the wards once imported
// (null before that, so every ward lookup throws instead of answering from an empty list).
{
  const src = banner +
    `const addressAsOf = ${JSON.stringify(address.asOf)};\nconst addressProvinces = ${JSON.stringify(address.provinces, null, 2)};\nconst addressWards = ${JSON.stringify(address.wards)};\n` +
    readFileSync(join(root, "src/address.js"), "utf8");
  const names = [...src.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]);
  writeFileSync(join(dist, "address.js"), src);
  writeFileSync(
    join(dist, "address.cjs"),
    src.replace(banner, banner + '"use strict";\n').replace(/^export (function|const) /gm, "$1 ") + `\nmodule.exports = { ${names.join(", ")} };\n`,
  );
  const slugs = address.provinces.map((p) => JSON.stringify(p.slug)).join(" | ");
  const codes = address.provinces.map((p) => JSON.stringify(p.code)).join(" | ");
  const types = banner + `import type { LineId } from "./index.js";

export type ProvinceCode = ${codes};
export type ProvinceSlug = ${slugs};

/** A province (tỉnh) or centrally-run city (thành phố) since 1 July 2025. */
export interface Province {
  /** Two digits, from Quyết định 19/2025/QĐ-TTg: "01". */
  code: ProvinceCode;
  /** Same id as the line icons' \`province\`: "ha-noi". */
  slug: ProvinceSlug;
  /** "Hà Nội". */
  name: string;
  /** Official name: "Thành phố Hà Nội". */
  fullName: string;
  type: "tỉnh" | "thành phố";
  region: "bac" | "trung" | "nam";
  /** The provinces before 1/7/2025 that make it up: ["Hồ Chí Minh", "Bình Dương", "Bà Rịa - Vũng Tàu"]. */
  mergedFrom: string[];
  /** Other names people type: "HCM", "Sài Gòn". */
  aliases?: string[];
  /** A line icon of the province (\`getLine\`, \`<LineIcon>\`), or null while it has none. */
  icon: LineId | null;
  /** The 2025 resolution that set its wards: "1656/NQ-UBTVQH15". */
  wardsResolution: string;
  /** The 2026 resolution that made it a centrally-run city, for Đồng Nai, Quảng Ninh and Bắc Ninh. */
  cityResolution?: string;
}

/** A ward (phường), commune (xã) or special zone (đặc khu). */
export interface Ward {
  /** Five digits: "00004". */
  code: string;
  /** Without the type: "Ba Đình". */
  name: string;
  /** With it: "Phường Ba Đình". */
  fullName: string;
  type: "phường" | "xã" | "đặc khu";
  provinceCode: ProvinceCode;
}

/** A province: its code ("01" or 1), slug, name in any case and accents, or an alias. */
export type ProvinceKey = ProvinceCode | ProvinceSlug | Province | number | (string & {});

export interface Address {
  /** False while there is no ward list; the ward functions throw then. */
  readonly hasWards: boolean;
  provinces(): Province[];
  province(key: ProvinceKey): Province | null;
  searchProvinces(query: string, options?: { limit?: number }): Province[];
  lineIcon(key: ProvinceKey): LineId | null;
  wards(province: ProvinceKey): Ward[];
  ward(code: string | number): Ward | null;
  search(query: string, options?: { province?: ProvinceKey; limit?: number }): Ward[];
}

export interface WardInput {
  code: string;
  name: string;
  type: "phường" | "xã" | "đặc khu";
  provinceCode: string;
  fullName?: string;
}

/** The message the ward functions throw while the build has no ward list. */
export declare const NO_WARDS: string;
/** When the lists were checked; \`wards\` is null until the official list is imported. */
export declare const asOf: { provinces: string; wards: string | null };
/** False until the build has the official ward list; \`wards\`, \`ward\` and \`search\` throw meanwhile. */
export declare const hasWards: boolean;
/** The 34 provinces since 1/7/2025, by code. */
export declare function provinces(): Province[];
/** By code ("01" or 1), slug ("ha-noi"), name in any case and accents, or an alias ("HCM"); null if none. */
export declare function province(key: ProvinceKey): Province | null;
/** Provinces matching a name, an alias or a province merged into it ("Bình Dương" → Hồ Chí Minh), best first. */
export declare function searchProvinces(query: string, options?: { limit?: number }): Province[];
/** The province's line icon id, or null while it has none. */
export declare function lineIcon(key: ProvinceKey): LineId | null;
/** The wards of a province, by code. Throws while the build has no ward list. */
export declare function wards(province: ProvinceKey): Ward[];
/** A ward by its five-digit code ("00004" or 4). Throws while the build has no ward list. */
export declare function ward(code: string | number): Ward | null;
/** Wards matching a name or code, best first, accents and case ignored. Throws while the build has no ward list. */
export declare function search(query: string, options?: { province?: ProvinceKey; limit?: number }): Ward[];
/** An address book over lists you pass: your own ward list, or a test fixture. */
export declare function createAddress(lists: { provinces: Province[]; wards?: WardInput[] | null }): Address;
/** "Đắk Lắk" → "dak lak": lower case, no accents, single spaces. */
export declare function fold(text: string): string;
/** What a key does in a combobox, for building your own picker; null for keys that edit the text. */
export declare function comboboxKey(
  key: string,
  state: { open: boolean; active: number; count: number; altKey?: boolean },
): { open?: boolean; active?: number; choose?: number; clear?: boolean; prevent?: boolean } | null;
`;
  writeFileSync(join(dist, "address.d.ts"), types);
  writeFileSync(join(dist, "address.d.cts"), types.replace('from "./index.js"', 'from "./index.cjs"'));
}

// Inline data URIs: one module per logo so bundlers keep only what is imported.
const camel = (s) => s.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
// An SVG is URL-encoded, a fifth smaller than base64 and better to gzip. The space between two numbers of
// a path would take three characters, so it becomes a comma, which draws the same. Quotes and brackets
// are encoded too: the URI holds in an attribute and in url() with either quote or none.
const svgUri = (svg) => "data:image/svg+xml," + svg
  .replace(/ (d|points)="([^"]*)"/g, (_, name, value) => ` ${name}="${value.replace(/(?<=[\d.]) +(?=[\d.])/g, ",")}"`)
  .replace(/[^A-Za-z0-9\-_.~!*$&+,;:=@/?]+/gu, encodeURIComponent)
  .replace(/['()]/g, (c) => "%" + c.charCodeAt(0).toString(16));
const inline = [];
function emitInline(kind, key, logo) {
  const bytes = readFileSync(join(root, "logos", logo.file));
  const uri = logo.format === "svg" ? svgUri(bytes.toString("utf8")) : `data:image/png;base64,${bytes.toString("base64")}`;
  writeFileSync(join(dist, "inline", kind, `${key}.js`), `export default ${JSON.stringify(uri)};\n`);
  inline.push({ name: { brands: "brand", banks: "bank", dishes: "dish", lines: "line", tech: "tech", flags: "flag" }[kind] + camel(key), path: `./${kind}/${key}.js` });
}
for (const b of brands) {
  if (b.logo) emitInline("brands", b.id, b.logo);
  if (b.wordmark) emitInline("brands", `${b.id}-wordmark`, b.wordmark);
}
for (const b of banks) for (const [variant, logo] of Object.entries(b.logos)) emitInline("banks", variant === "color" ? b.id : `${b.id}-${variant}`, logo);
for (const d of dishes) for (const [variant, logo] of Object.entries(d.logos)) emitInline("dishes", variant === "seal" ? `${d.id}-seal` : d.id, logo);
for (const l of lines) emitInline("lines", l.id, l.logo);
for (const l of tech) for (const [variant, logo] of Object.entries(l.logos)) emitInline("tech", variant === "icon" ? l.id : `${l.id}-${variant}`, logo);
for (const f of flags) for (const [variant, logo] of Object.entries(f.logos)) emitInline("flags", variant === "icon" ? f.code : `${f.code}-${variant}`, logo);

writeFileSync(join(dist, "inline/index.js"), banner + inline.map((e) => `export { default as ${e.name} } from ${JSON.stringify(e.path)};`).join("\n") + "\n");
writeFileSync(join(dist, "inline/index.d.ts"), banner + inline.map((e) => `/** data: URI */\nexport declare const ${e.name}: string;`).join("\n") + "\n");
writeFileSync(join(dist, "inline/item.d.ts"), "/** data: URI of the logo. */\ndeclare const uri: string;\nexport default uri;\n");

// The address pickers' value and labels, the same in React, Vue and Svelte.
const addressValueTypes = `export interface AddressValue {
  /** Province code, "01". */
  province?: string | null;
  /** Ward code, "00004". */
  ward?: string | null;
}
export interface AddressPickerLabels {
  province: string;
  ward: string;
  provincePlaceholder: string;
  wardPlaceholder: string;
  noResults: string;
  results: (count: number) => string;
}
`;

// "use client" first: the components use context and state, so Next.js must not run them as Server Components.
writeFileSync(join(dist, "react.js"), '"use client";\n' + banner + readFileSync(join(root, "src/react.js"), "utf8"));
writeFileSync(
  join(dist, "react.d.ts"),
  banner +
    `import type { ReactElement, ReactNode, HTMLAttributes, ImgHTMLAttributes } from "react";
import type { Bank, BankId, Brand, BrandId, Dish, DishId, Flag, FlagCode, FlagId, Line, LineId, Tech, TechId } from "./index.js";
import type { Address, Province, Ward } from "./address.js";

export declare function LogoProvider(props: { baseUrl: string; children?: ReactNode }): ReactElement;

export interface BrandTileProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  brand: BrandId | Brand | (string & {});
  /** Tile side in px. Default 44. */
  size?: number;
  /** Corner radius in px. Default 24% of size. */
  radius?: number;
  /** Logo URL to use instead of baseUrl + file (an imported asset or a data URI). */
  src?: string;
  baseUrl?: string;
}
export declare function BrandTile(props: BrandTileProps): ReactElement | null;

export interface BrandLogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height"> {
  brand: BrandId | Brand | (string & {});
  /** Height in px; the width follows the logo. Default 24. */
  height?: number;
  /** Logo URL to use instead of baseUrl + file (an imported asset or a data URI). */
  src?: string;
  baseUrl?: string;
}
/** The brand's full logo with its name (\`brand.wordmark\`), or its square tile when it has none. */
export declare function BrandLogo(props: BrandLogoProps): ReactElement | null;

export interface BankLogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height"> {
  bank: BankId | Bank | (string & {});
  /** Height in px. Default 24. */
  height?: number;
  /** "mono" draws the logo in one colour through a CSS mask (banks with oneColour);
   * "round" the round icon, \`height\` × \`height\` (the wordmark when a bank has none). */
  variant?: "color" | "mono" | "round";
  /** Colour for variant="mono". Default: currentColor. */
  color?: string;
  src?: string;
  baseUrl?: string;
}
export declare function BankLogo(props: BankLogoProps): ReactElement | null;

export interface BankMarqueeProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "color"> {
  /** Banks to show, in order. Default: every bank with a logo. */
  banks?: (BankId | Bank | (string & {}))[];
  /** Px per second. Default 40; 0 stands still. */
  speed?: number;
  /** Default "left". With two or more rows, every other row runs the opposite way. */
  direction?: "left" | "right";
  /** Default 1. */
  rows?: number;
  /** One colour through a CSS mask; leaves out banks without oneColour. */
  mono?: boolean;
  /** Colour for mono. Default: currentColor. */
  color?: string;
  /** Logo height in px. Default 28. */
  height?: number;
  /** Space between logos in px. Default 56. */
  gap?: number;
  /** Fade the two ends out. Default true. */
  fade?: boolean;
  /** Default true. */
  pauseOnHover?: boolean;
  baseUrl?: string;
}
export declare function BankMarquee(props: BankMarqueeProps): ReactElement | null;

export interface DishLogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> {
  dish: DishId | Dish | (string & {});
  /** Side in px. Default 48. */
  size?: number;
  /** "icon" (default) is the drawing; "seal" is the round stamp logo. */
  variant?: "icon" | "seal";
  /** For variant="icon": put the drawing on its region's tile colour. Default false. */
  tile?: boolean;
  src?: string;
  baseUrl?: string;
}
export declare function DishLogo(props: DishLogoProps): ReactElement | null;

export interface LineIconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  icon: LineId | Line | (string & {});
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: currentColor (the text colour). */
  color?: string;
  src?: string;
  baseUrl?: string;
}
/** Line icon drawn in one colour through a CSS mask, so it follows the text colour. */
export declare function LineIcon(props: LineIconProps): ReactElement | null;

export interface TechLogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> {
  tech: TechId | Tech | (string & {});
  /** Side in px. Default 48. */
  size?: number;
  /** "icon" (default) in colour, "dark" for dark backgrounds, "mono" in one colour through a CSS mask. */
  variant?: "icon" | "mono" | "dark" | "round";
  /** Colour for variant="mono". Default: currentColor. */
  color?: string;
  src?: string;
  baseUrl?: string;
}
/** Tech logo (language, framework, cloud, dev tool): an <img>, or a masked <span> for variant="mono" (the colour <img> when it has no mono file). */
export declare function TechLogo(props: TechLogoProps): ReactElement | null;

export interface FlagIconProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> {
  /** The code or id: "vn", "flag-vn", "gb-eng". */
  flag: FlagCode | FlagId | Flag | (string & {});
  /** Height in px; the width follows the shape. Default 24. */
  height?: number;
  /** "icon" (default) is 4:3, "square" 1:1, "round" a circle. */
  variant?: "icon" | "square" | "round";
  src?: string;
  baseUrl?: string;
}
/** Flag of a country, a territory or a region. */
export declare function FlagIcon(props: FlagIconProps): ReactElement | null;

${addressValueTypes}export interface AddressPickerProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Codes of the chosen province and ward (controlled). */
  value?: AddressValue;
  defaultValue?: AddressValue;
  onChange?: (value: { province: string | null; ward: string | null }, entries: { province: Province | null; ward: Ward | null }) => void;
  /** Which units to list: the built-in lists, or \`createAddress({ provinces, wards })\` from vnlogos/address. */
  address?: Address;
  /** Ask for the ward too. Default true; throws while the address book has no ward list. */
  wards?: boolean;
  /** Show each province's line icon in the list (needs the logos served, see baseUrl). Default false. */
  icons?: boolean;
  /** Field labels and messages, Vietnamese by default. */
  labels?: Partial<AddressPickerLabels>;
  disabled?: boolean;
  /** Prefix for the fields' ids. Default: generated. */
  id?: string;
  baseUrl?: string;
}
/**
 * Province then ward (no districts since 1/7/2025): two comboboxes, accent-insensitive search,
 * keyboard as in any combobox, unstyled. Throws when \`wards\` is on and there is no ward list.
 */
export declare function AddressPicker(props: AddressPickerProps): ReactElement;
`,
);

// Vue 3: render functions, so the file needs no compiler. Types share the React props' shape.
writeFileSync(join(dist, "vue.js"), banner + readFileSync(join(root, "src/vue.js"), "utf8"));
const sharedProps = `
export interface BrandTileProps {
  brand: BrandId | Brand | (string & {});
  /** Tile side in px. Default 44. */
  size?: number;
  /** Corner radius in px. Default 24% of size. */
  radius?: number;
  /** Logo URL to use instead of baseUrl + file (an imported asset or a data URI). */
  src?: string;
  baseUrl?: string;
}

export interface BrandLogoProps {
  brand: BrandId | Brand | (string & {});
  /** Height in px. Default 24. */
  height?: number;
  /** Width in px. Default: follows the logo. */
  width?: number;
  alt?: string;
  /** Logo URL to use instead of baseUrl + file (an imported asset or a data URI). */
  src?: string;
  baseUrl?: string;
}

export interface BankLogoProps {
  bank: BankId | Bank | (string & {});
  /** Height in px. Default 24. */
  height?: number;
  /** Width in px. Default: follows the logo. */
  width?: number;
  /** "mono" draws the logo in one colour through a CSS mask (banks with oneColour). "round" draws the round icon, \`height\` × \`height\`. */
  variant?: "color" | "mono" | "round";
  /** Colour for variant="mono". Default: currentColor. */
  color?: string;
  alt?: string;
  src?: string;
  baseUrl?: string;
}

export interface DishLogoProps {
  dish: DishId | Dish | (string & {});
  /** Side in px. Default 48. */
  size?: number;
  /** "icon" (default) is the drawing; "seal" is the round stamp logo. */
  variant?: "icon" | "seal";
  /** For variant="icon": put the drawing on its region's tile colour. Default false. */
  tile?: boolean;
  alt?: string;
  src?: string;
  baseUrl?: string;
}

export interface LineIconProps {
  icon: LineId | Line | (string & {});
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: currentColor (the text colour). */
  color?: string;
  src?: string;
  baseUrl?: string;
}

export interface TechLogoProps {
  tech: TechId | Tech | (string & {});
  /** Side in px. Default 48. */
  size?: number;
  /** "icon" (default) in colour, "dark" for dark backgrounds, "mono" in one colour through a CSS mask. */
  variant?: "icon" | "mono" | "dark" | "round";
  /** Colour for variant="mono". Default: currentColor. */
  color?: string;
  alt?: string;
  src?: string;
  baseUrl?: string;
}

export interface FlagIconProps {
  /** The code or id: "vn", "flag-vn", "gb-eng". */
  flag: FlagCode | FlagId | Flag | (string & {});
  /** Height in px; the width follows the shape. Default 24. */
  height?: number;
  /** "icon" (default) is 4:3, "square" 1:1, "round" a circle. */
  variant?: "icon" | "square" | "round";
  alt?: string;
  src?: string;
  baseUrl?: string;
}
`;
writeFileSync(
  join(dist, "vue.d.ts"),
  banner +
    `import type { DefineComponent, DefineSetupFnComponent, Plugin, SlotsType, VNode } from "vue";
import type { Bank, BankId, Brand, BrandId, Dish, DishId, Flag, FlagCode, FlagId, Line, LineId, Tech, TechId } from "./index.js";
import type { Address, Province, Ward } from "./address.js";
${sharedProps}
/** Where the logo files are served from, for everything inside it (its default slot). Default "/logos". */
export declare const LogoProvider: DefineSetupFnComponent<{ baseUrl: string }, {}, SlotsType<{ default?: () => VNode[] }>>;
/** \`app.use(vnlogos, { baseUrl: "/logos" })\` sets the base URL for the whole app. */
export declare const vnlogos: Plugin<[{ baseUrl?: string }?]>;
export declare const BrandTile: DefineComponent<BrandTileProps>;
/** The brand's full logo with its name (\`brand.wordmark\`), or its square tile when it has none. */
export declare const BrandLogo: DefineComponent<BrandLogoProps>;
export declare const BankLogo: DefineComponent<BankLogoProps>;
export declare const DishLogo: DefineComponent<DishLogoProps>;
/** Line icon drawn in one colour through a CSS mask, so it follows the text colour. */
export declare const LineIcon: DefineComponent<LineIconProps>;
/** Tech logo (language, framework, cloud, dev tool): an <img>, or a masked <span> for variant="mono" (the colour <img> when it has no mono file). */
export declare const TechLogo: DefineComponent<TechLogoProps>;
/** Flag of a country, a territory or a region. */
export declare const FlagIcon: DefineComponent<FlagIconProps>;

${addressValueTypes}export interface AddressPickerProps {
  /** v-model: codes of the chosen province and ward. */
  modelValue?: AddressValue;
  /** Which units to list: the built-in lists, or \`createAddress({ provinces, wards })\` from vnlogos/address. */
  address?: Address;
  /** Ask for the ward too. Default true; throws while the address book has no ward list. */
  wards?: boolean;
  /** Show each province's line icon in the list (needs the logos served, see baseUrl). Default false. */
  icons?: boolean;
  /** Field labels and messages, Vietnamese by default. */
  labels?: Partial<AddressPickerLabels>;
  disabled?: boolean;
  /** Prefix for the fields' ids. Default: generated. */
  id?: string;
  baseUrl?: string;
}
/**
 * Province then ward (no districts since 1/7/2025): two comboboxes, accent-insensitive search,
 * keyboard as in any combobox, unstyled. Emits update:modelValue and change(value, { province, ward }).
 * Throws when \`wards\` is on and there is no ward list.
 */
export declare const AddressPicker: DefineSetupFnComponent<AddressPickerProps, {
  "update:modelValue": (value: AddressValue) => true;
  change: (value: AddressValue, entries: { province: Province | null; ward: Ward | null }) => true;
}>;
`,
);

// Svelte 5: the .svelte sources ship as they are and the app's Svelte compiler builds them
// (the "svelte" export condition), the way Svelte libraries are published.
mkdirSync(join(dist, "svelte"), { recursive: true });
for (const name of readdirSync(join(root, "src/svelte"))) {
  const text = readFileSync(join(root, "src/svelte", name), "utf8");
  writeFileSync(join(dist, "svelte", name), name.endsWith(".js") ? banner + text : text);
}
writeFileSync(
  join(dist, "svelte/index.d.ts"),
  banner +
    `import type { Component, Snippet } from "svelte";
import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";
import type { Bank, BankId, Brand, BrandId, Dish, DishId, Flag, FlagCode, FlagId, Line, LineId, Tech, TechId } from "../index.js";
import type { Address, Province, Ward } from "../address.js";
${sharedProps.replace(/export interface (\w+) \{/g, (_, name) =>
  `export interface ${name} extends Omit<${name === "BrandTileProps" || name === "LineIconProps" ? "HTMLAttributes<HTMLSpanElement>" : "HTMLImgAttributes"}, "src" | "width" | "height" | "color" | "style"> {\n  style?: string;`)}
/** Where the logo files are served from, for everything inside it. Default "/logos". */
export declare const LogoProvider: Component<{ baseUrl: string; children?: Snippet }>;
/** Sets the base URL from a component's script, e.g. in +layout.svelte. Pass a function to keep it reactive. */
export declare function setLogoBaseUrl(url: string | (() => string)): void;
export declare const BrandTile: Component<BrandTileProps>;
/** The brand's full logo with its name (\`brand.wordmark\`), or its square tile when it has none. */
export declare const BrandLogo: Component<BrandLogoProps>;
export declare const BankLogo: Component<BankLogoProps>;
export declare const DishLogo: Component<DishLogoProps>;
/** Line icon drawn in one colour through a CSS mask, so it follows the text colour. */
export declare const LineIcon: Component<LineIconProps>;
/** Tech logo (language, framework, cloud, dev tool): an <img>, or a masked <span> for variant="mono" (the colour <img> when it has no mono file). */
export declare const TechLogo: Component<TechLogoProps>;
/** Flag of a country, a territory or a region. */
export declare const FlagIcon: Component<FlagIconProps>;

${addressValueTypes}export interface AddressPickerProps extends Omit<HTMLAttributes<HTMLDivElement>, "id" | "style" | "onchange" | "value" | "disabled"> {
  /** Codes of the chosen province and ward; \`bind:value\` to follow them. */
  value?: AddressValue;
  onchange?: (value: { province: string | null; ward: string | null }, entries: { province: Province | null; ward: Ward | null }) => void;
  /** Which units to list: the built-in lists, or \`createAddress({ provinces, wards })\` from vnlogos/address. */
  address?: Address;
  /** Ask for the ward too. Default true; throws while the address book has no ward list. */
  wards?: boolean;
  /** Show each province's line icon in the list (needs the logos served, see baseUrl). Default false. */
  icons?: boolean;
  /** Field labels and messages, Vietnamese by default. */
  labels?: Partial<AddressPickerLabels>;
  disabled?: boolean;
  /** Prefix for the fields' ids. Default: generated; pass one when the page is rendered on the server. */
  id?: string;
  baseUrl?: string;
  style?: string;
}
/**
 * Province then ward (no districts since 1/7/2025): two comboboxes, accent-insensitive search,
 * keyboard as in any combobox, unstyled. \`value\` is bindable. Throws when \`wards\` is on and there is no ward list.
 */
export declare const AddressPicker: Component<AddressPickerProps, {}, "value">;
`,
);

const bankLogos = banks.reduce((n, b) => n + Object.keys(b.logos).length, 0);
const missing = banks.filter((b) => !b.logos.color).map((b) => b.id);
console.log(`vnlogos ${pkg.version}: ${brands.length} brands, ${banks.length} banks (${bankLogos} logo files), ${dishes.length} dishes, ${lines.length} line icons, ${tech.length} tech logos, ${flags.length} flags` +
  (missing.length ? ` · no logo yet: ${missing.join(", ")}` : ""));
