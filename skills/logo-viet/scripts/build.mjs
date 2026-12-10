#!/usr/bin/env node
// build.mjs: build a logo deck from one manifest and two hand-drawn masters. No dependencies.
//
//   node build.mjs <logo.json> [--out <dir>] [--png]
//
// Masters (paths in the manifest are relative to it): symbol.svg and wordmark.svg, flat filled
// shapes (path, rect, circle, ellipse, polygon), each tagged data-tone="ink|brand|accent".
// Everything else is generated, so never hand-edit the deck: fix a master or the manifest and
// build again. --png also writes favicon-16/32/48.png and app-icon-180/512/1024.png through
// headless Chrome (set CHROME if it is somewhere unusual).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { parseMaster, shape, svgDoc, esc, r2, contrastTable, findChrome } from "./lib.mjs";

const argv = process.argv.slice(2);
let manifestPath, outArg, png = false;
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--out") outArg = argv[++i];
  else if (argv[i] === "--png") png = true;
  else if (argv[i] === "-h" || argv[i] === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 10).join("\n")); process.exit(0); }
  else manifestPath = argv[i];
}
if (!manifestPath) { console.error("cần đường dẫn logo.json (xem --help)"); process.exit(2); }
const base = dirname(resolve(manifestPath));
const M = JSON.parse(readFileSync(manifestPath, "utf8"));
for (const k of ["id", "name", "symbol", "wordmark", "palette"]) if (!M[k]) { console.error(`manifest thiếu "${k}"`); process.exit(2); }
for (const mode of ["light", "dark"]) for (const t of ["paper", "ink", "brand"]) if (!M.palette?.[mode]?.[t]) { console.error(`manifest thiếu palette.${mode}.${t}`); process.exit(2); }
const id = M.id, name = M.name;
const out = resolve(outArg ? outArg : join(base, M.out || "deck"));
mkdirSync(out, { recursive: true });

const sym = parseMaster(readFileSync(join(base, M.symbol), "utf8"), M.symbol);
const word = parseMaster(readFileSync(join(base, M.wordmark), "utf8"), M.wordmark);
const P = { light: M.palette.light, dark: M.palette.dark };
for (const mode of ["light", "dark"]) P[mode].accent ??= P[mode].brand;
const used = new Set([...sym.els, ...word.els].map((e) => e.tone));

const fills = {
  color: (t) => P.light[t],
  dark: (t) => P.dark[t],
  mono: () => "currentColor",
};
const body = (master, tone, tx = "") => {
  const inner = master.els.map((e) => shape(e, fills[tone](e.tone))).join("\n");
  return tx ? `<g transform="${tx}">\n${inner}\n</g>` : inner;
};
const files = {};
const write = (f, s) => { writeFileSync(join(out, f), s); files[f] = s; };
const monoAttr = ' fill="currentColor"';

// 1. symbol and wordmark in three tones
for (const [key, m] of [["symbol", sym], ["wordmark", word]]) {
  write(`${key}.svg`, svgDoc({ box: m.box, title: name, body: body(m, "color") }));
  write(`${key}-dark.svg`, svgDoc({ box: m.box, title: name, body: body(m, "dark") }));
  write(`${key}-mono.svg`, svgDoc({ box: m.box, title: name, body: body(m, "mono"), attrs: monoAttr }));
}

// 2. lockups: horizontal (symbol left) and vertical (symbol above), symbol height = 100 units
const L = { gap: 0.28, wordHeight: 0.4, ...(M.lockup || {}) };
const fit = (m, h) => h / m.box[3];
const place = (m, x, y, s) => `translate(${r2(x - m.box[0] * s)} ${r2(y - m.box[1] * s)}) scale(${r2(s * 1e4) / 1e4})`;
function lockup(kind, tone) {
  const ss = fit(sym, 100), sw = sym.box[2] * ss;
  const ws = fit(word, 100 * L.wordHeight), ww = word.box[2] * ws, wh = word.box[3] * ws;
  const gap = 100 * L.gap;
  if (kind === "ngang") {
    const W = sw + gap + ww;
    return { box: [0, 0, W, 100], body: body(sym, tone, place(sym, 0, 0, ss)) + "\n" + body(word, tone, place(word, sw + gap, (100 - wh) / 2, ws)) };
  }
  const W = Math.max(sw, ww), H = 100 + gap + wh;
  return { box: [0, 0, W, H], body: body(sym, tone, place(sym, (W - sw) / 2, 0, ss)) + "\n" + body(word, tone, place(word, (W - ww) / 2, 100 + gap, ws)) };
}
for (const kind of ["ngang", "doc"]) for (const [tone, suffix] of [["color", ""], ["dark", "-dark"], ["mono", "-mono"]]) {
  const l = lockup(kind, tone);
  write(`lockup-${kind}${suffix}.svg`, svgDoc({ box: l.box, title: name, body: l.body, attrs: tone === "mono" ? monoAttr : "" }));
}

// 3. icons: favicon (follows the system theme), app icon (rounded), maskable (full bleed, 80% safe circle)
const A = { bg: "paper", padding: 0.16, radius: 0.225, ...(M.app || {}) };
function square(size, pad, radius, tone, extraBody = "") {
  const [, , w, h] = sym.box, inner = size * (1 - 2 * pad), s = inner / Math.max(w, h);
  const x = (size - w * s) / 2, y = (size - h * s) / 2;
  const bg = `<rect width="${size}" height="${size}"${radius ? ` rx="${r2(size * radius)}"` : ""} fill="${tone === "dark" ? P.dark[A.bg] : P.light[A.bg]}"${extraBody}/>`;
  return bg + "\n" + body(sym, tone, place(sym, x, y, s));
}
// The favicon is the one file allowed a <style>: a media query swaps light and dark tones.
{
  const [, , w, h] = sym.box, size = 64, pad = 0.06, s = size * (1 - 2 * pad) / Math.max(w, h);
  const tx = place(sym, (size - w * s) / 2, (size - h * s) / 2, s);
  const cls = sym.els.map((e) => shape(e, P.light[e.tone]).replace("<" + e.tag, `<${e.tag} class="t-${e.tone}"`)).join("\n");
  const css = `@media (prefers-color-scheme: dark){${["ink", "brand", "accent"].map((t) => `.t-${t}{fill:${P.dark[t]}}`).join("")}}`;
  write("favicon.svg", svgDoc({ box: [0, 0, size, size], title: name, body: `<style>${css}</style>\n<g transform="${tx}">\n${cls}\n</g>` }));
}
write("app-icon.svg", svgDoc({ box: [0, 0, 1024, 1024], title: name, body: square(1024, A.padding, A.radius, "color") }));
write("app-icon-dark.svg", svgDoc({ box: [0, 0, 1024, 1024], title: name, body: square(1024, A.padding, A.radius, "dark") }));
write("maskable.svg", svgDoc({ box: [0, 0, 1024, 1024], title: name, body: square(1024, Math.max(A.padding, 0.22), 0, "color") }));

// 4. palette.css and tokens.json
const vars = (p) => Object.entries(p).map(([k, v]) => `  --${id}-${k}: ${v};`).join("\n");
write("palette.css", `/* ${name}: generated by logo-viet build.mjs from ${M.symbol} and the manifest. Do not edit by hand. */
:root, [data-theme="light"] {
${vars(P.light)}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${vars(P.dark).replace(/^/gm, "  ")}
  }
}
[data-theme="dark"] {
${vars(P.dark)}
}
`);
const table = contrastTable(P, used);
const deckFiles = () => Object.keys(files).sort();
const tokens = { id, name, story: M.story || null, palette: P, materials: M.materials || null, tonesUsed: [...used], contrast: table, lockup: L, app: A };

// 5. React component: inline paths, typed props, no Tailwind, no dangerouslySetInnerHTML
const pascal = id.split(/[^a-z0-9]+/i).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("") + "Logo";
const jsx = (k) => ({ "fill-rule": "fillRule", "clip-rule": "clipRule" })[k] || k;
const data = (m) => JSON.stringify({ box: m.box.map(Number), els: m.els.map((e) => ({ tag: e.tag, tone: e.tone, a: Object.fromEntries(Object.entries(e.attrs).map(([k, v]) => [jsx(k), v])) })) });
write(`${pascal}.tsx`, `// ${name}: generated by logo-viet build.mjs. Do not edit by hand; rebuild from the masters.
import * as React from "react";

type Tone = "ink" | "brand" | "accent";
type Shape = { tag: "path" | "rect" | "circle" | "ellipse" | "polygon" | "polyline"; tone: Tone; a: Record<string, string> };
type Master = { box: number[]; els: Shape[] };

const SYMBOL: Master = ${data(sym)};
const WORDMARK: Master = ${data(word)};
const PALETTE = ${JSON.stringify({ light: { ink: P.light.ink, brand: P.light.brand, accent: P.light.accent }, dark: { ink: P.dark.ink, brand: P.dark.brand, accent: P.dark.accent } })} as const;
const LOCKUP = { gap: ${L.gap * 100}, word: ${L.wordHeight * 100} };

export type ${pascal}Props = {
  /** symbol, wordmark, horizontal lockup or vertical lockup */
  variant?: "symbol" | "wordmark" | "horizontal" | "vertical";
  /** color: light backgrounds; dark: dark backgrounds; mono: one colour from CSS color; theme: follows palette.css variables */
  tone?: "color" | "dark" | "mono" | "theme";
  /** rendered height (number = px) */
  size?: number | string;
  /** accessible name; pass "" when the logo sits next to the same words */
  title?: string;
} & Omit<React.SVGProps<SVGSVGElement>, "children">;

function fill(tone: NonNullable<${pascal}Props["tone"]>, t: Tone): string {
  if (tone === "mono") return "currentColor";
  if (tone === "theme") return \`var(--${id}-\${t}, \${PALETTE.light[t]})\`;
  return PALETTE[tone === "dark" ? "dark" : "light"][t];
}

function shapes(m: Master, tone: NonNullable<${pascal}Props["tone"]>, key: string) {
  return m.els.map((e, i) => React.createElement(e.tag, { key: key + i, ...e.a, fill: fill(tone, e.tone) }));
}

function placed(m: Master, x: number, y: number, s: number, tone: NonNullable<${pascal}Props["tone"]>, key: string) {
  return <g key={key} transform={\`translate(\${x - m.box[0] * s} \${y - m.box[1] * s}) scale(\${s})\`}>{shapes(m, tone, key)}</g>;
}

export function ${pascal}({ variant = "horizontal", tone = "color", size = 32, title = ${JSON.stringify(name)}, ...rest }: ${pascal}Props) {
  let box: number[];
  let content: React.ReactNode;
  if (variant === "symbol" || variant === "wordmark") {
    const m = variant === "symbol" ? SYMBOL : WORDMARK;
    box = m.box;
    content = shapes(m, tone, "m");
  } else {
    const ss = 100 / SYMBOL.box[3], sw = SYMBOL.box[2] * ss;
    const ws = LOCKUP.word / WORDMARK.box[3], ww = WORDMARK.box[2] * ws, wh = WORDMARK.box[3] * ws;
    if (variant === "horizontal") {
      box = [0, 0, sw + LOCKUP.gap + ww, 100];
      content = [placed(SYMBOL, 0, 0, ss, tone, "s"), placed(WORDMARK, sw + LOCKUP.gap, (100 - wh) / 2, ws, tone, "w")];
    } else {
      const W = Math.max(sw, ww);
      box = [0, 0, W, 100 + LOCKUP.gap + wh];
      content = [placed(SYMBOL, (W - sw) / 2, 0, ss, tone, "s"), placed(WORDMARK, (W - ww) / 2, 100 + LOCKUP.gap, ws, tone, "w")];
    }
  }
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={box.join(" ")} height={size} {...a11y} {...rest}>
      {title ? <title>{title}</title> : null}
      {content}
    </svg>
  );
}

export default ${pascal};
`);

// 6. preview.html: every file on light and dark, small sizes, contrast table
const list = deckFiles().filter((f) => f.endsWith(".svg"));
// Inline the SVG so mono files take the tile's text colour; the favicon goes in an <img> so its
// <style> stays scoped (in an <img> it follows the system theme, so it sits on the light row).
const show = (f) => (f === "favicon.svg" ? `<img src="${f}" alt="">` : files[f].replace("<svg", '<svg style="max-width:100%;max-height:96px"'));
const tile = (f, bg, fg) => `<figure style="background:${bg};color:${fg}">${show(f)}<figcaption>${f}</figcaption></figure>`;
const darkFor = (f) => /-dark\.svg$/.test(f);
write("preview.html", `<!doctype html><meta charset="utf-8"><title>${esc(name)} · logo deck</title>
<link rel="stylesheet" href="palette.css">
<style>
body{margin:24px;font:13px/1.5 -apple-system,"Be Vietnam Pro",Helvetica,sans-serif;background:#fafafa;color:#222}
h1{font-size:18px;margin:0 0 4px}h2{font-size:14px;margin:28px 0 8px}p{margin:0 0 12px;color:#555;max-width:70ch}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
figure{margin:0;padding:16px;border-radius:10px;border:1px solid #0001;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;min-height:150px}
figure img{max-width:100%;max-height:96px}figure svg{height:96px;width:auto}figcaption{font-size:11px;opacity:.7;color:inherit}
.sizes{display:flex;gap:18px;align-items:end;padding:16px;border-radius:10px}.sizes img{image-rendering:auto}
table{border-collapse:collapse}td,th{padding:4px 10px;border-bottom:1px solid #ddd;text-align:left}.bad{color:#b3261e;font-weight:600}
.sw{display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:middle;border:1px solid #0002}
</style>
<h1>${esc(name)}</h1><p>${esc(M.story || "")}</p>
<h2>Trên nền sáng</h2><div class="grid">${list.filter((f) => !darkFor(f)).map((f) => tile(f, P.light.paper, P.light.ink)).join("")}</div>
<h2>Trên nền tối</h2><div class="grid">${list.filter((f) => darkFor(f) || f.includes("-mono")).map((f) => tile(f, P.dark.paper, P.dark.ink)).join("")}</div>
<h2>Cỡ nhỏ: 16 · 24 · 32 · 48 · 64 px</h2>
<div class="sizes" style="background:${P.light.paper}">${[16, 24, 32, 48, 64].map((s) => `<img src="symbol.svg" width="${s}" height="${s}" alt="">`).join("")}${[16, 32].map((s) => `<img src="favicon.svg" width="${s}" height="${s}" alt="">`).join("")}</div>
<div class="sizes" style="background:${P.dark.paper};color:${P.dark.ink}">${[16, 24, 32, 48, 64].map((s) => `<img src="symbol-dark.svg" width="${s}" height="${s}" alt="">`).join("")}</div>
<h2>Màu và tương phản</h2>
<table><tr><th>Chế độ</th><th>Màu</th><th></th><th>Trên nền</th><th>Tỷ lệ</th><th>Sàn</th><th>Chất liệu</th></tr>
${table.map((r) => `<tr><td>${r.mode}</td><td>${r.tone}</td><td><span class="sw" style="background:${P[r.mode][r.tone]}"></span> ${P[r.mode][r.tone]}</td><td><span class="sw" style="background:${P[r.mode].paper}"></span> ${P[r.mode].paper}</td><td class="${r.ok || !r.counts ? "" : "bad"}">${r.ratio}:1</td><td>${r.floor}:1${r.counts ? "" : " (không vẽ trong logo)"}</td><td>${esc(M.materials?.[r.tone] || "")}</td></tr>`).join("\n")}
</table>
`);

// 7. optional PNGs through headless Chrome: draw each SVG on a canvas, read the data URLs back
if (png) {
  const chrome = findChrome();
  if (!chrome) { console.error("--png: không tìm thấy Chrome/Chromium; đặt biến CHROME"); process.exit(1); }
  const jobs = [["favicon.svg", 16], ["favicon.svg", 32], ["favicon.svg", 48], ["app-icon.svg", 180], ["app-icon.svg", 512], ["app-icon.svg", 1024], ["maskable.svg", 512]];
  const page = `<!doctype html><meta charset="utf-8"><pre id="o"></pre><script>
const J=${JSON.stringify(jobs.map(([f, s]) => [files[f], s, f]))};
(async()=>{const r=[];for(const [svg,s,f] of J){const im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);await im.decode();
const c=document.createElement("canvas");c.width=c.height=s;c.getContext("2d").drawImage(im,0,0,s,s);r.push([f.replace(".svg","-"+s+".png"),c.toDataURL("image/png").split(",")[1]])}
document.getElementById("o").textContent=JSON.stringify(r);document.title="done"})();</script>`;
  const html = join(out, ".png.html");
  writeFileSync(html, page);
  const dom = execFileSync(chrome, ["--headless=new", "--disable-gpu", "--virtual-time-budget=10000", "--dump-dom", pathToFileURL(html).href], { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }).toString();
  const raw = dom.match(/<pre id="o">([\s\S]*?)<\/pre>/)?.[1];
  if (!raw) { console.error("--png: trang vẽ không chạy xong"); process.exit(1); }
  for (const [f, b64] of JSON.parse(raw.replace(/&quot;/g, '"').replace(/&amp;/g, "&"))) { writeFileSync(join(out, f), Buffer.from(b64, "base64")); files[f] = true; }
  execFileSync("rm", ["-f", html]);
}

tokens.files = deckFiles();
writeFileSync(join(out, "tokens.json"), JSON.stringify(tokens, null, 2) + "\n");
files["tokens.json"] = true;

const low = table.filter((r) => r.counts && !r.ok);
console.log(`${Object.keys(files).length} file → ${out}`);
for (const r of table) console.log(`  ${r.ok ? "✓" : r.counts ? "✗" : "·"} ${r.mode} ${r.tone} trên paper ${r.ratio}:1 (sàn ${r.floor}:1${r.counts ? "" : ", không vẽ trong logo"})`);
if (low.length) console.log(`\n${low.length} cặp màu dưới sàn tương phản: sửa bảng màu rồi build lại. Chạy kiem.mjs để soát cả bộ.`);
console.log(`→ mở ${join(out, "preview.html")} để nhìn`);
