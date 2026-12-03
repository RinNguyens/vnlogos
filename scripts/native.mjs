// Writes native/assets/, the files the Swift package and the Android library share:
//   vnlogos.json        brands, banks, dishes and line icons (line icons as SVG path data)
//   brands/<id>.png     the 512 px tiles, as they are
//   banks/<id>.png      colour wordmark, 144 px high (SVGs rasterised)
//   banks/<id>-mono.png one-colour wordmark, for banks with oneColour
//   dishes/<id>.png     dish icon, 384 px; dishes/<id>-seal.png the seal
//   tech/<id>.png       tech logo in colour, 160 px on its long side; -mono (a template image) and -dark too
// and native/fixtures/match.json: statement names with the brand matchBrand() finds in
// JavaScript, which the Swift and Kotlin tests must find too.
// SVGs are rasterised by scripts/rasterize.swift, so this runs on macOS. Unchanged files are
// kept: a PNG is only redrawn when its SVG is newer. `--check` fails if anything is stale.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const out = join(root, "native/assets");
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const core = await import(pathToFileURL(join(root, "dist/index.js")).href);
const BANK_HEIGHT = 144;
const DISH_SIZE = 384;
const TECH_SIZE = 160;

const stale = [];
const jobs = [];
const keep = new Set(["vnlogos.json"]);

function want(dest, source, raster) {
  keep.add(dest);
  const to = join(out, dest);
  const from = join(root, "logos", source);
  // A fresh checkout gives every file the same age, so --check only asks that the file exists.
  if (existsSync(to) && (check || statSync(to).mtimeMs >= statSync(from).mtimeMs)) return dest;
  stale.push(dest);
  if (check) return dest;
  mkdirSync(dirname(to), { recursive: true });
  if (raster) jobs.push([from, to, raster[0], raster[1]].join("\t"));
  else copyFileSync(from, to);
  return dest;
}

/** A PNG copied as it is, or an SVG drawn at `height` px high (or `size` square). */
function file(logo, dest, { height, size }) {
  if (logo.format === "png") return want(dest, logo.file);
  const w = size ?? Math.round((logo.width / logo.height) * height);
  return want(dest, logo.file, [w, size ?? height]);
}

/** An SVG drawn with its long side `long` px, keeping its shape. */
function fit(logo, dest, long) {
  const a = logo.width / logo.height;
  return want(dest, logo.file, a >= 1 ? [long, Math.max(1, Math.round(long / a))] : [Math.max(1, Math.round(long * a)), long]);
}

// ---------- Line icons: every shape as path data ----------

const num = (s) => Number(s);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

function ellipse(cx, cy, rx, ry) {
  return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
}

function shapes(svg, id) {
  const body = svg.replace(/^[\s\S]*?<\/title>/, "").replace(/<\/svg>\s*$/, "");
  const list = [];
  for (const [tag, name] of body.matchAll(/<(path|circle|ellipse|rect)\b[^>]*>/g)) {
    const a = attrs(tag);
    let d;
    if (name === "path") d = a.d;
    else if (name === "circle") d = ellipse(num(a.cx), num(a.cy), num(a.r), num(a.r));
    else if (name === "ellipse") d = ellipse(num(a.cx), num(a.cy), num(a.rx), num(a.ry));
    else {
      const [x, y, w, h] = [a.x, a.y, a.width, a.height].map(num);
      const r = Math.min(num(a.rx ?? a.ry ?? 0), w / 2, h / 2);
      d = r
        ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`
        : `M${x} ${y}h${w}v${h}h${-w}Z`;
    }
    if (!d) throw new Error(`${id}: <${name}> without a shape`);
    if (a.transform) throw new Error(`${id}: transforms are not supported`);
    list.push(a.fill === "currentColor" ? { d, fill: true } : { d });
  }
  const left = body.replace(/<(path|circle|ellipse|rect)\b[^>]*>/g, "").trim();
  if (left) throw new Error(`${id}: unexpected markup ${left.slice(0, 60)}`);
  return list;
}

// ---------- Data ----------

const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o[k] !== undefined && o[k] !== null && o[k] !== "").map((k) => [k, o[k]]));

const data = {
  version: meta.version,
  brands: meta.brands.map((b) => ({
    ...pick(b, ["id", "name", "mark", "background", "foreground", "category", "mccs", "aliases", "notWith"]),
    ...(b.logo ? { file: file(b.logo, `brands/${b.id}.png`, {}) } : {}),
  })),
  banks: meta.banks.map((b) => {
    const color = b.logos.color;
    const mono = b.oneColour && (b.logos.mono || color);
    return {
      ...pick(b, ["id", "name", "color", "accent", "oneColour"]),
      ...(color ? { file: file(color, `banks/${b.id}.png`, { height: BANK_HEIGHT }), aspect: Math.round((color.width / color.height) * 1000) / 1000 } : {}),
      ...(mono ? { mono: mono === color ? `banks/${b.id}.png` : file(mono, `banks/${b.id}-mono.png`, { height: BANK_HEIGHT }) } : {}),
    };
  }),
  dishes: meta.dishes.map((d) => ({
    ...pick(d, ["id", "name", "english", "region", "place", "description", "background", "color"]),
    icon: file(d.logos.icon, `dishes/${d.id}.png`, { size: DISH_SIZE }),
    seal: file(d.logos.seal, `dishes/${d.id}-seal.png`, { size: DISH_SIZE }),
  })),
  lines: meta.lines.map((l) => ({
    ...pick(l, ["id", "name", "province", "provinceName", "region", "oldProvince", "place"]),
    paths: shapes(readFileSync(join(root, "logos", l.logo.file), "utf8"), l.id),
  })),
  techCategories: meta.techCategories,
  tech: meta.tech.map((l) => ({
    ...pick(l, ["id", "name", "aliases", "categories", "hex", "website"]),
    icon: fit(l.logos.icon, `tech/${l.id}.png`, TECH_SIZE),
    ...(l.logos.mono ? { mono: fit(l.logos.mono, `tech/${l.id}-mono.png`, TECH_SIZE) } : {}),
    ...(l.logos.dark ? { dark: fit(l.logos.dark, `tech/${l.id}-dark.png`, TECH_SIZE) } : {}),
    aspect: Math.round((l.logos.icon.width / l.logos.icon.height) * 1000) / 1000,
  })),
};

// Statement names: every brand's name and aliases, with noise around them, plus near misses.
const cases = [];
for (const b of meta.brands) {
  for (const a of [b.name, ...b.aliases]) cases.push(a, `POS ${a.toUpperCase()} HCM`, `${a} Q.3`);
}
cases.push("random shop", "Corner shop", "", "   ", "Bách hoá xanh Q7", "MINISTOP Q.3", "Phở Thìn Lò Đúc", "Co.opmart Đà Nẵng");
const match = [...new Set(cases)].map((text) => [text, core.matchBrand(text)?.id ?? null]);

const json = JSON.stringify(data) + "\n";
const fixtures = JSON.stringify({ version: meta.version, tokens: ["Phở Thìn Lò Đúc", "Co.opmart", "ĐẶNG  văn-Ngữ 24h"].map((t) => [t, core.tokens(t)]), match }, null, 0) + "\n";
const writeIfChanged = (path, text) => {
  if (existsSync(path) && readFileSync(path, "utf8") === text) return;
  stale.push(path.slice(root.length + 1));
  if (!check) { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); }
};
writeIfChanged(join(out, "vnlogos.json"), json);
writeIfChanged(join(root, "native/fixtures/match.json"), fixtures);

// Files of logos that are gone.
for (const dir of ["brands", "banks", "dishes", "tech"]) {
  if (!existsSync(join(out, dir))) continue;
  for (const name of readdirSync(join(out, dir))) {
    if (keep.has(`${dir}/${name}`)) continue;
    stale.push(`${dir}/${name} (removed)`);
    if (!check) rmSync(join(out, dir, name));
  }
}

if (check) {
  if (stale.length) {
    console.error(`native/ is out of date (${stale.length}): ${stale.slice(0, 8).join(", ")}${stale.length > 8 ? " …" : ""}\nRun npm run native on a Mac and commit the result.`);
    process.exit(1);
  }
  console.log("ok · native/assets is up to date");
} else {
  if (jobs.length) execFileSync("swift", [join(root, "scripts/rasterize.swift")], { input: jobs.join("\n") + "\n", stdio: ["pipe", "inherit", "inherit"] });
  const paths = data.lines.reduce((n, l) => n + l.paths.length, 0);
  console.log(`native/assets: ${data.brands.length} brands, ${data.banks.length} banks, ${data.dishes.length} dishes, ${data.lines.length} line icons (${paths} paths), ${data.tech.length} tech logos · ${stale.length} files written · ${match.length} match cases`);
}
