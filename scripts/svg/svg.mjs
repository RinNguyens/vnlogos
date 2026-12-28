// Optimise and check the SVGs in logos/.
//
//   pnpm --dir scripts/svg install
//   pnpm --dir scripts/svg optimize            SVGO over logos/banks, brands (the wordmarks), dishes, flags and tech, in place
//   pnpm --dir scripts/svg check               fails if a file is left to optimise or a line icon is cut
//   node scripts/svg/svg.mjs logos/banks/acb.svg …   only these files (optimise, or --check)
//
// Digits: each file is rounded as far as its picture allows. SVGO rounds to a fixed number of
// decimals, which is coarse in a 24-unit viewBox and needlessly fine in a 1000-unit one, so
// `optimize` tries 1 decimal, then 2, then 3 (svgo.config.mjs) and keeps the first that passes
// the pixel guard. digits.json records the choice with the file's hash, so the next run doesn't
// draw the file again until it changes. `check` only runs the 3-decimal pass, which leaves a file
// rounded to 1 or 2 decimals as it is.
//
// The pixel guard: every optimised file is drawn before and after with resvg, at 256 px and at
// 2048 px (people download these to print, and a shift too small to see at 256 px shows when the
// logo is blown up), and written only if the two pictures match. On macOS it is drawn with AppKit too (scripts/rasterize.swift, the
// renderer of the native PNGs), which reads some SVG differently from browsers and resvg. A file
// AppKit draws differently after SVGO is left as it is and listed in keep.json with its hash, so
// `check` (on Linux, without AppKit) doesn't ask for it again until the file changes.
// Small savings are skipped too (under 2 % or 64 bytes, unless the file carries editor leftovers), so a new SVGO release doesn't rewrite
// thousands of files for a few bytes each.
//
// logos/lines is only checked: those icons are hand-written in premium/heritage/line and copied
// here by publish_pro.py, so an edit here would be lost. A line icon fails when its strokes run
// into the edge of the 24 × 24 frame (under 0.5 px of room); the house rule is 1.1 px
// (strokes centred on 2–22), and icons under that are listed as warnings.
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { optimize } from "svgo";
import { Resvg } from "@resvg/resvg-js";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import config from "./svgo.config.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const OPTIMISED = ["banks", "brands", "dishes", "flags", "tech"];
const MIN_GAIN = 64, MIN_RATIO = 0.02;
const RENDER = 256, LARGE = 2048, MAX_DIFF = 0.0005;
const DIGITS = [1, 2, config.floatPrecision];
const LINE_CUT = 0.5, LINE_ROOM = 1.1;
// the same list build.mjs rejects: a file carrying any of it is cleaned whatever the saving
const JUNK = /<\?xml|<!DOCTYPE|<!--|<metadata\b|\s(?:sodipodi|inkscape):|\sdata-name=/;

const args = process.argv.slice(2);
const check = args.includes("--check");
const only = args.filter((a) => !a.startsWith("--")).map((a) => resolve(a));

function files(kind) {
  const dir = join(root, "logos", kind);
  return readdirSync(dir).filter((f) => f.endsWith(".svg")).sort().map((f) => join(dir, f));
}

/** RGBA pixels of an SVG, its long side `size` px. No system fonts: logos draw text as paths. */
function draw(svg, size = RENDER) {
  const probe = new Resvg(svg, { font: { loadSystemFonts: false } });
  const fit = probe.width >= probe.height ? { mode: "width", value: size } : { mode: "height", value: size };
  const img = new Resvg(svg, { fitTo: fit, font: { loadSystemFonts: false } }).render();
  return { w: img.width, h: img.height, px: img.pixels };
}

/** Share of pixels that differ between two drawings, or 1 if they don't even have the same size. */
function differ(x, y) {
  if (x.w !== y.w || x.h !== y.h) return 1;
  return pixelmatch(x.px, y.px, null, x.w, x.h, { threshold: 0.1 }) / (x.w * x.h);
}

/** The worse of the two differences between SVGs a and b, drawn at 256 and at 2048 px. `drawn`
 *  caches a's drawings, which every try of one file shares. */
function difference(a, b, drawn) {
  drawn.small ??= draw(a);
  const small = differ(drawn.small, draw(b));
  if (small > MAX_DIFF) return small;
  drawn.large ??= draw(a, LARGE);
  return Math.max(small, differ(drawn.large, draw(b, LARGE)));
}

const worth = (svg, out) => {
  const gain = Buffer.byteLength(svg) - Buffer.byteLength(out);
  return gain > 0 && (JUNK.test(svg) || (gain >= MIN_GAIN && gain / Buffer.byteLength(svg) >= MIN_RATIO));
};

/** The first rounding from `digits` on that is worth writing and keeps the picture, or null.
 *  Rejected tries go to `why`. */
function pick(file, svg, digits, drawn, why) {
  for (const d of DIGITS.filter((x) => x >= digits)) {
    let out;
    try { out = optimize(svg, { ...config, floatPrecision: d, path: file }).data; } catch { continue; }
    if (!worth(svg, out)) continue;
    const diff = difference(svg, out, drawn);
    if (diff <= MAX_DIFF) return { out, digits: d };
    why.push(`${(diff * 100).toFixed(2)} % at ${d} decimal${d > 1 ? "s" : ""}`);
  }
  return null;
}

/** Room between a line icon's ink and each edge of its 24 × 24 frame, in px (negative: cut off). */
function room(svg) {
  const wide = svg
    .replace(/currentColor/g, "#000")
    .replace(/viewBox="0 0 24 24"/, 'viewBox="-4 -4 32 32"')
    .replace(/width="24" height="24"/, 'width="32" height="32"');
  const { w, h, px } = draw(wide, 320), s = w / 32;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (px[(y * w + x) * 4 + 3] > 40) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  const r = (v) => Math.round(v * 10) / 10;
  return { left: r(x0 / s - 4), top: r(y0 / s - 4), right: r(28 - (x1 + 1) / s), bottom: r(28 - (y1 + 1) / s) };
}

/** Names of the jobs whose two SVGs AppKit draws differently. Each job: { name, a, b, w, h }. */
function appkitDiffers(jobs) {
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-svg-"));
  try {
    const lines = jobs.flatMap((j, i) => ["a", "b"].map((k) => {
      writeFileSync(join(dir, `${i}${k}.svg`), j[k]);
      return [join(dir, `${i}${k}.svg`), join(dir, `${i}${k}.png`), j.w, j.h].join("\t");
    }));
    execFileSync("swift", [join(root, "scripts/rasterize.swift")], { input: lines.join("\n") + "\n", stdio: ["pipe", "ignore", "ignore"] });
    return jobs.filter((j, i) => {
      const [x, y] = ["a", "b"].map((k) => PNG.sync.read(readFileSync(join(dir, `${i}${k}.png`))));
      return pixelmatch(x.data, y.data, null, j.w, j.h, { threshold: 0.1 }) / (j.w * j.h) > MAX_DIFF;
    }).map((j) => j.name);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
// git's blob hash, as scripts/changes.mjs and `vnlogos check` (fileKey in bin/component.js) know files
const blob = (s) => { const b = Buffer.from(s); return createHash("sha1").update(`blob ${b.length}\0`).update(b).digest("hex").slice(0, 12); };
// data/reencoded.json: every rewrite here keeps the picture, so the old file is not out of date
const reencodedPath = join(root, "data/reencoded.json");
const reencoded = existsSync(reencodedPath) ? JSON.parse(readFileSync(reencodedPath, "utf8")) : {};
const keepPath = join(dirname(fileURLToPath(import.meta.url)), "keep.json");
const keep = existsSync(keepPath) ? JSON.parse(readFileSync(keepPath, "utf8")) : {};
const digitsPath = join(dirname(fileURLToPath(import.meta.url)), "digits.json");
const chosen = existsSync(digitsPath) ? JSON.parse(readFileSync(digitsPath, "utf8")) : {};
const sortedJson = (o) => JSON.stringify(Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b))), null, 2) + "\n";

const errors = [], warnings = [];
let seen = 0, written = 0, before = 0, after = 0;
const kept = [], todo = [];

for (const kind of OPTIMISED) {
  for (const file of files(kind)) {
    if (only.length && !only.includes(file)) continue;
    seen++;
    const name = relative(root, file), svg = readFileSync(file, "utf8");
    if (keep[name]?.hash === hash(svg)) continue;
    if (check) {
      const out = optimize(svg, { ...config, path: file }).data;
      if (!worth(svg, out)) continue;
      const diff = difference(svg, out, {});
      if (diff > MAX_DIFF) { kept.push(`${name} (${(diff * 100).toFixed(2)} % of pixels would change)`); continue; }
      errors.push(`${name}: SVGO saves ${Buffer.byteLength(svg) - Buffer.byteLength(out)} bytes, run pnpm --dir scripts/svg optimize`);
      continue;
    }
    if (chosen[name]?.hash === hash(svg)) continue;
    const drawn = {}, why = [];
    const best = pick(file, svg, DIGITS[0], drawn, why);
    if (!best) {
      if (why.length) kept.push(`${name} (pixels would change: ${why.join(", ")})`);
      chosen[name] = { hash: hash(svg), digits: null };
      continue;
    }
    const { w, h } = draw(svg);
    todo.push({ name, file, a: svg, b: best.out, digits: best.digits, drawn, w, h });
  }
}

// AppKit draws the chosen files; one it draws differently tries the next rounding up, and is left
// as it is in keep.json once none is left.
if (todo.length && process.platform !== "darwin") console.log("not on macOS: AppKit guard skipped, resvg only");
for (let round = todo; round.length; ) {
  const differs = process.platform === "darwin" ? new Set(appkitDiffers(round)) : new Set();
  const next = [];
  for (const j of round) {
    if (differs.has(j.name)) {
      const best = pick(j.file, j.a, j.digits + 1, j.drawn, []);
      if (best) { next.push({ ...j, b: best.out, digits: best.digits }); continue; }
      keep[j.name] = { hash: hash(j.a), why: "AppKit draws it differently after SVGO" };
      kept.push(`${j.name} (AppKit draws it differently)`);
      continue;
    }
    delete keep[j.name];
    writeFileSync(j.file, j.b);
    chosen[j.name] = { hash: hash(j.b), digits: j.digits };
    reencoded[blob(j.a)] = blob(j.b);
    written++; before += Buffer.byteLength(j.a); after += Buffer.byteLength(j.b);
  }
  round = next;
}
if (!check) {
  for (const o of [keep, chosen]) for (const name of Object.keys(o)) if (!existsSync(join(root, name))) delete o[name];
  writeFileSync(keepPath, sortedJson(keep));
  // one line a file: 2,600 entries stay readable in a diff
  const lines = Object.keys(chosen).sort().map((n) => `  ${JSON.stringify(n)}: ${JSON.stringify(chosen[n]).replace(/([:,])/g, "$1 ")}`);
  writeFileSync(digitsPath, `{\n${lines.join(",\n")}\n}\n`);
  if (written) {
    const { _note, ...pairs } = reencoded;
    const rows = Object.keys(pairs).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(pairs[k])}`);
    writeFileSync(reencodedPath, `{\n  "_note": ${JSON.stringify(_note)},\n${rows.join(",\n")}\n}\n`);
  }
}

for (const file of files("lines")) {
  if (only.length && !only.includes(file)) continue;
  seen++;
  const m = room(readFileSync(file, "utf8")), least = Math.min(m.left, m.top, m.right, m.bottom);
  const where = Object.entries(m).filter(([, v]) => v === least).map(([k]) => k).join(", ");
  const id = basename(file, ".svg");
  if (least < LINE_CUT) errors.push(`logos/lines/${id}.svg: strokes run into the ${where} edge (${least} px), fix it in premium/heritage/line`);
  else if (least < LINE_ROOM) warnings.push(`${id} ${where} ${least}`);
}

if (kept.length) console.log(`kept as they are, SVGO would change the picture:\n  ${kept.join("\n  ")}`);
if (warnings.length) console.log(`${warnings.length} line icons have less than ${LINE_ROOM} px of room (house rule, not an error):\n  ${warnings.join(" · ")}`);
if (!check && written) console.log(`optimised ${written} files: ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(`svg: ${seen} files ${check ? "checked" : "looked at"}, all good`);
