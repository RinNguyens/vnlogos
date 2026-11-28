// Builds dist/ from data/*.json and logos/. No dependencies.
//   data/brands.json  merchant brands: name, tile colours, aliases, category, MCCs
//   data/banks.json   banks: name, brand colours, credit-card page
//   data/dishes.json  Vietnamese dishes: name, region, place, tile colours
//   logos/brands/<id>.png           square tile, 512 px
//   logos/banks/<id>.(svg|png)      colour wordmark
//   logos/banks/<id>-mono.(svg|png) one-colour wordmark (optional)
//   logos/dishes/<id>.svg           dish icon, 200 × 200, clear ground
//   logos/dishes/<id>-seal.svg      round stamp logo with the icon inside
// Fails on bad data, so CI catches a broken contribution before it ships.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const dist = join(root, "dist");
rmSync(dist, { recursive: true, force: true });
for (const d of ["inline/brands", "inline/banks", "inline/dishes"]) mkdirSync(join(dist, d), { recursive: true });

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
for (const d of dishesData) {
  if (!REGIONS.includes(d.region)) errors.push(`dish ${d.id}: region must be one of ${REGIONS.join(", ")}`);
  for (const k of ["english", "place", "description"]) if (typeof d[k] !== "string" || !d[k]) errors.push(`dish ${d.id}: missing ${k}`);
  if (!Array.isArray(d.seal) || d.seal.length !== 2) errors.push(`dish ${d.id}: seal must be [top text, bottom text]`);
}
// Ids are shared by the CLI and the website's logo pages, so they must not repeat across kinds.
{
  const owner = new Map();
  for (const [kind, list] of [["bank", banksData], ["brand", brandsData], ["dish", dishesData]]) for (const e of list) {
    if (owner.has(e.id) && owner.get(e.id) !== kind) errors.push(`${kind} ${e.id}: id already used by a ${owner.get(e.id)}`);
    owner.set(e.id, kind);
  }
}
for (const b of brandsData) {
  if (typeof b.mark !== "string" || b.mark.length < 1 || b.mark.length > 4) errors.push(`brand ${b.id}: mark must be 1-4 characters`);
  if (!Array.isArray(b.aliases)) errors.push(`brand ${b.id}: aliases must be an array`);
  if (!Array.isArray(b.mccs) || b.mccs.some((m) => !/^\d{4}$/.test(m))) errors.push(`brand ${b.id}: mccs must be 4-digit strings`);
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
    const vb = svg.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
    const w = svg.match(/<svg[^>]*\swidth="([\d.]+)/), h = svg.match(/<svg[^>]*\sheight="([\d.]+)/);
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

const brands = brandsData.map((b) => {
  const f = brandFiles.get(b.id);
  if (!f) errors.push(`brand ${b.id}: no logos/brands/${b.id}.png`);
  else if (f.format !== "png") errors.push(`brand ${b.id}: brand tiles are square PNGs`);
  const logo = f ? describe(f) : null;
  if (logo && logo.format === "png" && (logo.width !== logo.height || logo.width < 256))
    errors.push(`brand ${b.id}: tile must be square and at least 256 px (is ${logo.width}×${logo.height})`);
  return { ...b, logo };
});
for (const key of brandFiles.keys()) if (!brandsData.some((b) => b.id === key)) errors.push(`logos/brands/${key}: not in data/brands.json`);

const banks = banksData.map((b) => {
  const logos = {};
  for (const [variant, key] of [["color", b.id], ["mono", `${b.id}-mono`]]) {
    const f = bankFiles.get(key);
    if (f) logos[variant] = describe(f);
  }
  // Drawable in one colour (as a mask) unless the file sits on an opaque box.
  return { ...b, logos, oneColour: Boolean(logos.color) && b.oneColour !== false };
});
for (const key of bankFiles.keys()) {
  if (!banksData.some((b) => b.id === key.replace(/-mono$/, ""))) errors.push(`logos/banks/${key}: not in data/banks.json`);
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

if (errors.length) {
  console.error(`vnlogos: ${errors.length} problem(s)\n  ` + errors.join("\n  "));
  process.exit(1);
}

// ---------- Emit ----------

const banner = `// vnlogos ${pkg.version} · generated by scripts/build.mjs. Do not edit.\n`;
const data = `const brands = ${JSON.stringify(brands, null, 2)};\nconst banks = ${JSON.stringify(banks, null, 2)};\nconst dishes = ${JSON.stringify(dishes, null, 2)};\n`;
const core = readFileSync(join(root, "src/core.js"), "utf8");
const exportNames = ["getBrand", "getBank", "getDish", "logoUrl", "tokens", "matchBrand"];

writeFileSync(join(dist, "meta.json"), JSON.stringify({ version: pkg.version, brands, banks, dishes }, null, 2) + "\n");
writeFileSync(join(dist, "index.js"), banner + data + core + "\nexport { brands, banks, dishes };\n");
writeFileSync(
  join(dist, "index.cjs"),
  banner + '"use strict";\n' + data + core.replace(/^export function /gm, "function ") +
    `\nmodule.exports = { brands, banks, dishes, ${exportNames.join(", ")} };\n`,
);

const brandIds = brands.map((b) => JSON.stringify(b.id)).join(" | ");
const bankIds = banks.map((b) => JSON.stringify(b.id)).join(" | ");
const dishIds = dishes.map((d) => JSON.stringify(d.id)).join(" | ");
writeFileSync(
  join(dist, "index.d.ts"),
  banner +
    `export type BrandId = ${brandIds};
export type BankId = ${bankIds};
export type DishId = ${dishIds};

export interface LogoFile {
  /** Path under the package's logos folder (and a copied one): "brands/gs25.png". */
  file: string;
  format: "png" | "svg";
  width: number | null;
  height: number | null;
  bytes: number;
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
  category: string;
  /** Merchant category codes the brand usually charges under. */
  mccs: string[];
  /** Square PNG tile. */
  logo: LogoFile | null;
}

export interface Bank {
  id: BankId;
  name: string;
  color: string;
  accent: string;
  /** The bank's credit-card page. */
  cardsUrl: string;
  /** \`color\` as published; \`mono\` is a mask source for one-colour drawing (see oneColour). */
  logos: { color?: LogoFile; mono?: LogoFile };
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

export declare const brands: Brand[];
export declare const banks: Bank[];
export declare const dishes: Dish[];
export declare function getBrand(id: BrandId | (string & {})): Brand | undefined;
export declare function getBank(id: BankId | (string & {})): Bank | undefined;
export declare function getDish(id: DishId | (string & {})): Dish | undefined;
export declare function logoUrl(entry: Brand | Bank | Dish | undefined, baseUrl?: string, variant?: "color" | "mono" | "icon" | "seal"): string | undefined;
export declare function tokens(text: string): string[];
export declare function matchBrand(merchant: string): Brand | undefined;
`,
);

// Inline data URIs: one module per logo so bundlers keep only what is imported.
const camel = (s) => s.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
const inline = [];
function emitInline(kind, key, logo) {
  const bytes = readFileSync(join(root, "logos", logo.file));
  const mime = logo.format === "svg" ? "image/svg+xml" : "image/png";
  writeFileSync(join(dist, "inline", kind, `${key}.js`), `export default ${JSON.stringify(`data:${mime};base64,${bytes.toString("base64")}`)};\n`);
  inline.push({ name: { brands: "brand", banks: "bank", dishes: "dish" }[kind] + camel(key), path: `./${kind}/${key}.js` });
}
for (const b of brands) if (b.logo) emitInline("brands", b.id, b.logo);
for (const b of banks) for (const [variant, logo] of Object.entries(b.logos)) emitInline("banks", variant === "mono" ? `${b.id}-mono` : b.id, logo);
for (const d of dishes) for (const [variant, logo] of Object.entries(d.logos)) emitInline("dishes", variant === "seal" ? `${d.id}-seal` : d.id, logo);

writeFileSync(join(dist, "inline/index.js"), banner + inline.map((e) => `export { default as ${e.name} } from ${JSON.stringify(e.path)};`).join("\n") + "\n");
writeFileSync(join(dist, "inline/index.d.ts"), banner + inline.map((e) => `/** data: URI */\nexport declare const ${e.name}: string;`).join("\n") + "\n");
writeFileSync(join(dist, "inline/item.d.ts"), "/** data: URI of the logo. */\ndeclare const uri: string;\nexport default uri;\n");

writeFileSync(join(dist, "react.js"), banner + readFileSync(join(root, "src/react.js"), "utf8"));
writeFileSync(
  join(dist, "react.d.ts"),
  banner +
    `import type { ReactElement, ReactNode, HTMLAttributes, ImgHTMLAttributes } from "react";
import type { Bank, BankId, Brand, BrandId, Dish, DishId } from "./index.js";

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

export interface BankLogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height"> {
  bank: BankId | Bank | (string & {});
  /** Height in px. Default 24. */
  height?: number;
  /** "mono" draws the logo in one colour through a CSS mask (banks with oneColour). */
  variant?: "color" | "mono";
  /** Colour for variant="mono". Default: currentColor. */
  color?: string;
  src?: string;
  baseUrl?: string;
}
export declare function BankLogo(props: BankLogoProps): ReactElement | null;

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
`,
);

const bankLogos = banks.reduce((n, b) => n + Object.keys(b.logos).length, 0);
const missing = banks.filter((b) => !b.logos.color).map((b) => b.id);
console.log(`vnlogos ${pkg.version}: ${brands.length} brands, ${banks.length} banks (${bankLogos} logo files), ${dishes.length} dishes` +
  (missing.length ? ` · no logo yet: ${missing.join(", ")}` : ""));
