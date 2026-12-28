// Share cards: one square PNG per logo that ships only as SVG, for og:image. Facebook, Zalo and X
// don't draw SVG, so without these a shared bank, tech, icon or dish page showed the site's drum.
//   npm run site   (runs this after scripts/web-assets.mjs)
// Each card is OG_SIZE px square: the logo centred on a white ground (near-black for a white logo)
// at its own shape, MARGIN of the side clear around it (less for a wide wordmark).
//   bank/  the colour wordmark, for banks whose wordmark is SVG (the others already have a PNG)
//   dish/  the round seal
//   icon/  the line icon
//   tech/  the colour logo
//   flag/  the 4:3 flag
// One file per card came to ~2,300 static files, too many for the Workers plan's file limit, so they are
// written (git-ignored) as 64 packs, web/public/og/_/<key>.bin, and the Worker answers
// /og/<kind>/<id>.png from its pack (worker/og-packs.js, which also describes the format).
// The routes point og:image at these paths (web/src/lib/seo.ts, ogCard), so a kind added here
// needs its route changed too. Drawn with sharp, from web/'s dev dependencies, on any system.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { availableParallelism } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { packCards } from "../worker/og-packs.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sharp = createRequire(join(root, "web/package.json"))("sharp");
const out = join(root, "web/public/og");
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
// Same size as og:image:width and og:image:height in web/src/lib/seo.ts.
const OG_SIZE = 600;
const WHITE = "#ffffff", NEAR_BLACK = "#18181b";
const MARGIN = 0.2, WIDE_MARGIN = 0.1;

const cards = [
  ...meta.banks.filter((b) => b.logos.color?.format === "svg").map((b) => ["bank", b.id, b.logos.color]),
  ...meta.dishes.map((d) => ["dish", d.id, d.logos.seal]),
  ...meta.lines.map((l) => ["icon", l.id, l.logo]),
  ...meta.tech.map((t) => ["tech", t.id, t.logos.icon]),
  ...meta.flags.map((f) => ["flag", f.code, f.logos.icon]),
];

/** Of the pixels the logo covers, the share that is near-white (RGBA, not premultiplied). */
function whiteShare(px) {
  let ink = 0, white = 0;
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] < 128) continue;
    ink++;
    if (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2] > 0.9 * 255) white++;
  }
  return ink ? white / ink : 0;
}

async function draw(file) {
  const svg = readFileSync(join(root, "logos", file.file));
  const { width, height } = await sharp(svg).metadata();
  const box = OG_SIZE * (1 - 2 * (width / height > 2 ? WIDE_MARGIN : MARGIN));
  const scale = Math.min(box / width, box / height);
  const w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale));
  // The density draws the SVG at the size it has on the card (72 is its own size), not blown up from a small one.
  const { data, info } = await sharp(svg, { density: Math.min(100000, Math.max(1, 72 * scale)) })
    .resize(w, h, { fit: "fill" }).toColourspace("srgb").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return sharp({ create: { width: OG_SIZE, height: OG_SIZE, channels: 3, background: whiteShare(data) > 0.5 ? NEAR_BLACK : WHITE } })
    .composite([{ input: data, raw: info, left: Math.floor((OG_SIZE - w) / 2), top: Math.floor((OG_SIZE - h) / 2) }])
    .png({ compressionLevel: 9 }).toBuffer();
}

const drawn = new Map();
const queue = cards.values();
await Promise.all(Array.from({ length: availableParallelism() }, async () => {
  for (const [kind, id, file] of queue) {
    try { drawn.set(`${kind}/${id}`, await draw(file)); }
    catch (err) { throw new Error(`og cards: cannot draw ${file.file}: ${err.message}`, { cause: err }); }
  }
}));

// In the order of `cards`, so the same logos always give the same packs.
const packs = packCards(cards.map(([kind, id]) => [`${kind}/${id}`, drawn.get(`${kind}/${id}`)]));
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "_"), { recursive: true });
for (const [key, pack] of packs) writeFileSync(join(out, "_", `${key}.bin`), pack);
console.log(`og cards: ${cards.length} in ${packs.size} packs`);
