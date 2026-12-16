// Share cards: one square PNG per logo that ships only as SVG, for og:image. Facebook, Zalo and X
// don't draw SVG, so without these a shared bank, tech, icon or dish page showed the site's drum.
//   npm run site   (runs this after scripts/web-assets.mjs)
// Writes web/public/og/<kind>/<id>.png (git-ignored), OG_SIZE px square: the logo centred on a white
// ground (near-black for a white logo) at its own shape, MARGIN of the side clear around it (less for a wide wordmark).
//   bank/  the colour wordmark, for banks whose wordmark is SVG (the others already have a PNG)
//   dish/  the round seal
//   icon/  the line icon
//   tech/  the colour logo
// The routes point og:image at these paths (web/src/lib/seo.ts, ogCard), so a kind added here
// needs its route changed too. SVGs are rasterised by scripts/rasterize.swift (macOS, as CI's
// pages.yml is). Unchanged cards are kept: a card is only redrawn when its SVG, this script or the
// rasteriser is newer. Elsewhere it warns and writes nothing; the pages then name cards that
// aren't there, so build the site you deploy on a Mac.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "web/public/og");
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const swift = join(root, "scripts/rasterize.swift");
// Same size as og:image:width and og:image:height in web/src/lib/seo.ts.
const OG_SIZE = 600;
// White, or near-black for a logo drawn mostly in white (rasterize.swift decides).
const GROUND = "#ffffff/#18181b";
const MARGIN = 0.2, WIDE_MARGIN = 0.1;

const cards = [
  ...meta.banks.filter((b) => b.logos.color?.format === "svg").map((b) => ["bank", b.id, b.logos.color]),
  ...meta.dishes.map((d) => ["dish", d.id, d.logos.seal]),
  ...meta.lines.map((l) => ["icon", l.id, l.logo]),
  ...meta.tech.map((t) => ["tech", t.id, t.logos.icon]),
];

try {
  execFileSync("swift", ["--version"], { stdio: "ignore" });
} catch {
  console.warn("og cards: skipped, no swift (scripts/rasterize.swift needs macOS); og:image on bank, tech, icon and dish pages will point at missing files");
  process.exit(0);
}

const tools = Math.max(statSync(swift).mtimeMs, statSync(fileURLToPath(import.meta.url)).mtimeMs);
const keep = new Set();
const jobs = [];
for (const [kind, id, file] of cards) {
  const dest = join(out, kind, `${id}.png`), src = join(root, "logos", file.file);
  keep.add(`${kind}/${id}.png`);
  if (existsSync(dest) && statSync(dest).mtimeMs >= Math.max(statSync(src).mtimeMs, tools)) continue;
  mkdirSync(dirname(dest), { recursive: true });
  const margin = file.width / file.height > 2 ? WIDE_MARGIN : MARGIN;
  jobs.push([src, dest, OG_SIZE, OG_SIZE, GROUND, margin].join("\t"));
}

// Cards of logos that are gone.
let removed = 0;
if (existsSync(out)) {
  for (const kind of readdirSync(out)) {
    if (!statSync(join(out, kind)).isDirectory()) continue;
    for (const name of readdirSync(join(out, kind))) {
      if (keep.has(`${kind}/${name}`)) continue;
      rmSync(join(out, kind, name));
      removed++;
    }
  }
}

if (jobs.length) execFileSync("swift", [swift], { input: jobs.join("\n") + "\n", stdio: ["pipe", "ignore", "inherit"] });
console.log(`og cards: ${cards.length} (${jobs.length} drawn, ${cards.length - jobs.length} kept${removed ? `, ${removed} removed` : ""})`);
