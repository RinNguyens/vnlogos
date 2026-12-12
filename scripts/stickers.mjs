// Telegram stickers from the free line icons: the 16 of Tết Đinh Mùi 2027 and a few more that belong
// to Tết (lion dance, lanterns, bánh chưng, áo dài…). Each is drawn thicker than the icon, in Tết red
// on a white halo trimmed with a thin gold edge, over a soft shadow, so it reads on light and dark chat
// grounds.
//   pnpm --dir scripts/svg install    once: resvg comes from there
//   npm run stickers
// Writes dist/stickers/telegram/<nn>-<id>.png (static stickers: PNG, one side 512 px, the other at most
// 512, clear ground, under 512 KB; checked after writing), stickers.json (file, icon, name, emoji, in
// the pack's order) and contact-sheet.png (every sticker on a light and a dark chat ground).
// Only logos/lines goes in (MIT). Nothing from premium/ or art/.
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { iconParts } from "./iconify.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let Resvg, PNG;
try {
  const req = createRequire(join(root, "scripts/svg/package.json"));
  ({ Resvg } = req("@resvg/resvg-js"));
  ({ PNG } = req("pngjs"));
} catch {
  console.error("stickers: needs resvg and pngjs, run pnpm --dir scripts/svg install first");
  process.exit(1);
}

// Pack order (Telegram shows them in the order they are added; the first is the pack's face), the
// emoji each answers to and, for the busy drawings, a thinner stroke so their small parts stay apart.
const STICKERS = [
  ["bao-li-xi", "🧧"],
  ["de-dong-ho", "🐐"],
  ["mai-vang-tet", "🌼"],
  ["canh-dao-tet", "🌸"],
  ["banh-chung-tet", "🔥"],
  ["banh-tet-mien-nam", "🍃"],
  ["cay-quat-tet", "🍊"],
  ["cay-neu-tet", "🎋"],
  ["mam-ngu-qua-bac", "🍌", 1.6],
  ["mam-ngu-qua-nam", "🥭", 1.6],
  ["ong-do-cau-doi", "✍️"],
  ["khay-mut-tet", "🍬", 1.6],
  ["dua-hanh", "🧅"],
  ["thit-kho-trung", "🥚"],
  ["ca-chep-ong-tao", "🐟"],
  ["de-me-de-con", "🥰"],
  ["mua-su-tu-meo", "🦁"],
  ["den-long-hoi-an", "🏮"],
  ["banh-chung-banh-giay-den-hung", "🙏"],
  ["mai-anh-dao-da-lat", "💮"],
  ["ga-dong-tao", "🐓"],
  ["ao-dai-hue", "👘"],
  ["bai-choi-hoi-an", "🎴"],
  ["keo-dua-ben-tre", "🥥"],
];

const RED = "#C8102E", GOLD = "#F2B533", WHITE = "#FFFFFF";
// In icon units (the 24 × 24 grid): the icon's own stroke is 1.75; a sticker is shown at 160–200 px,
// seven or eight times the icon's size, where 2 reads bold without closing up the drawing. The halo is
// the white round the red (2.5 wider), the gold edge a thin rim outside it (0.8 wider again).
const CORE = 2, HALO = 2.5, EDGE = 0.8;
const SIZE = 512, MAX_BYTES = 512 * 1024;
const PAD = 0.6; // clear room round the halo and shadow, in icon units

const lines = new Map(JSON.parse(readFileSync(join(root, "data/lines.json"), "utf8")).map((l) => [l.id, l]));
const out = join(root, "dist/stickers/telegram");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const layer = (drawing, width, colour) =>
  `<g fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" color="${colour}">${drawing}</g>`;

/** The whole sticker, or (top) only the white halo and the red drawing on it. */
function sticker(drawing, viewBox, core, top = false) {
  const halo = core + HALO, edge = halo + EDGE;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">` + (top ? "" :
    `<defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.35"/></filter></defs>` +
    `<g transform="translate(0 0.35)" opacity="0.3" filter="url(#s)">${layer(drawing, edge, "#1A0A05")}</g>` +
    layer(drawing, edge, GOLD)) + layer(drawing, halo, WHITE) + layer(drawing, core, RED) + `</svg>`;
}

/**
 * Draws the sticker as a die-cut one: the gaps the halo closes in (inside the envelope, between the
 * mai's branches) are white, so the gold edge and the shadow show only round the outside.
 * resvg's pixels are premultiplied RGBA; returns straight RGBA for the PNG.
 */
function dieCut(drawing, viewBox, core, fit) {
  const full = new Resvg(sticker(drawing, viewBox, core), { fitTo: fit }).render();
  const top = new Resvg(sticker(drawing, viewBox, core, true), { fitTo: fit }).render();
  const { width: w, height: h } = full;
  const f = full.pixels, t = top.pixels;
  // outside: reachable from the border without crossing the halo
  const outside = new Uint8Array(w * h), queue = new Int32Array(w * h);
  let head = 0, tail = 0;
  const visit = (i) => { if (!outside[i] && t[i * 4 + 3] < 128) { outside[i] = 1; queue[tail++] = i; } };
  for (let x = 0; x < w; x++) { visit(x); visit((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { visit(y * w); visit(y * w + w - 1); }
  while (head < tail) {
    const i = queue[head++], x = i % w;
    if (x > 0) visit(i - 1);
    if (x < w - 1) visit(i + 1);
    if (i >= w) visit(i - w);
    if (i < w * (h - 1)) visit(i + w);
  }
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const o = i * 4;
    let r, g, b, a;
    if (outside[i]) [r, g, b, a] = [f[o], f[o + 1], f[o + 2], f[o + 3]];
    else { const k = 255 - t[o + 3]; [r, g, b, a] = [t[o] + k, t[o + 1] + k, t[o + 2] + k, 255]; } // top over white
    rgba[o + 3] = a;
    if (a) { rgba[o] = Math.min(255, Math.round((r * 255) / a)); rgba[o + 1] = Math.min(255, Math.round((g * 255) / a)); rgba[o + 2] = Math.min(255, Math.round((b * 255) / a)); }
  }
  return { width: w, height: h, rgba };
}

/** Bounding box of the ink, in icon units, from a render of the whole frame with room to spare. */
function inkBox(drawing, core) {
  const S = 1024, M = 6, span = 24 + 2 * M;
  const img = new Resvg(sticker(drawing, `${-M} ${-M} ${span} ${span}`, core), { fitTo: { mode: "width", value: S } }).render();
  const { width: w, height: h, pixels: px } = img;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 2) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  const k = span / S;
  return { x: -M + x0 * k, y: -M + y0 * k, w: (x1 - x0 + 1) * k, h: (y1 - y0 + 1) * k };
}


const made = [];
STICKERS.forEach(([id, emoji, core = CORE], i) => {
  const line = lines.get(id);
  assert.ok(line, `${id}: not in data/lines.json`);
  const { drawing } = iconParts(readFileSync(join(root, "logos/lines", `${id}.svg`), "utf8"));
  const b = inkBox(drawing, core);
  const side = Math.max(b.w, b.h) + 2 * PAD;
  // The long side is 512 px; the short one keeps the drawing's shape, so the sticker isn't padded square.
  const vw = b.w >= b.h ? side : b.w + 2 * PAD, vh = b.h > b.w ? side : b.h + 2 * PAD;
  const vb = `${(b.x - (vw - b.w) / 2).toFixed(3)} ${(b.y - (vh - b.h) / 2).toFixed(3)} ${vw.toFixed(3)} ${vh.toFixed(3)}`;
  const fit = vw >= vh ? { mode: "width", value: SIZE } : { mode: "height", value: SIZE };
  const img = dieCut(drawing, vb, core, fit);
  const png = PNG.sync.write(Object.assign(new PNG({ width: img.width, height: img.height }), { data: img.rgba }), { colorType: 6 });
  const file = `${String(i + 1).padStart(2, "0")}-${id}.png`;
  writeFileSync(join(out, file), png);
  // Telegram's rules for a static sticker, checked on the file as read back: PNG, one side 512 and the
  // other no more, a clear ground (every edge pixel see-through, so nothing is cut off), 512 KB at most.
  const back = readFileSync(join(out, file));
  const { width: w, height: h, data: px } = PNG.sync.read(back);
  assert.ok(back.toString("latin1", 1, 4) === "PNG" && back[25] === 6, `${file}: RGBA PNG`);
  assert.ok(Math.max(w, h) === SIZE && Math.min(w, h) <= SIZE, `${file}: ${w} × ${h}`);
  for (let x = 0; x < w; x++) assert.ok(px[x * 4 + 3] === 0 && px[((h - 1) * w + x) * 4 + 3] === 0, `${file}: ink on the top or bottom edge`);
  for (let y = 0; y < h; y++) assert.ok(px[y * w * 4 + 3] === 0 && px[(y * w + w - 1) * 4 + 3] === 0, `${file}: ink on the left or right edge`);
  assert.ok(back.length <= MAX_BYTES, `${file}: ${back.length} bytes`);
  made.push({ file, id, name: line.name, emoji, width: w, height: h, bytes: back.length, png });
});

writeFileSync(join(out, "stickers.json"), JSON.stringify(made.map(({ png, ...s }) => s), null, 2) + "\n");

// Contact sheet: every sticker on Telegram's light chat ground and on its dark one.
{
  const COLS = 6, CELL = 196, GAP = 16, ICON = 156;
  const rows = Math.ceil(made.length / COLS);
  const panel = rows * (CELL + 28) + GAP;
  const W = COLS * CELL + (COLS + 1) * GAP, H = 2 * panel + 3 * GAP;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let body = "";
  for (const [p, ground, ink] of [[0, "#DCE8D2", "#33402E"], [1, "#0E1621", "#B8C4D0"]]) {
    const top = GAP + p * (panel + GAP);
    body += `<rect x="${GAP}" y="${top}" width="${W - 2 * GAP}" height="${panel}" rx="18" fill="${ground}"/>`;
    made.forEach((s, i) => {
      const cx = GAP + (i % COLS) * (CELL + GAP) + GAP / 2 + CELL / 2, cy = top + GAP + Math.floor(i / COLS) * (CELL + 28) + CELL / 2;
      const k = ICON / Math.max(s.width, s.height), w = s.width * k, h = s.height * k;
      body += `<image x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" href="data:image/png;base64,${s.png.toString("base64")}"/>`;
      body += `<text x="${cx}" y="${cy + CELL / 2 + 14}" text-anchor="middle" font-family="Arial" font-size="13" fill="${ink}">${esc(`${i + 1}. ${s.name}`)}</text>`;
    });
  }
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#FFFFFF"/>${body}</svg>`;
  // Arial has the Vietnamese letters; reading one file is much quicker than loading every system font.
  const arial = "/System/Library/Fonts/Supplemental/Arial.ttf";
  const font = existsSync(arial) ? { fontFiles: [arial], loadSystemFonts: false, defaultFontFamily: "Arial" } : { loadSystemFonts: true };
  writeFileSync(join(out, "contact-sheet.png"), new Resvg(sheet, { font }).render().asPng());
}

const largest = Math.max(...made.map((s) => s.bytes));
console.log(`stickers: ${made.length} in dist/stickers/telegram/ (PNG, long side ${SIZE} px, largest ${Math.round(largest / 1024)} KB), stickers.json, contact-sheet.png`);
