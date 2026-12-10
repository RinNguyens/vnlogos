#!/usr/bin/env node
// dong.mjs: turn a static SVG icon into an animated SVG + CSS fragment, no script, no runtime.
//
//   node dong.mjs <icon.svg> --cong-thuc ve|hien|dua|rung|khoi [options] [--out file.svg] [--khung dir]
//   node dong.mjs --kiem <animated.svg>...
//
// Recipes (references/cong-thuc.md):
//   ve    draw each stroke in DOM order (stroke-dashoffset), dots pop in last   600–1400 ms total
//   hien  each element fades in and settles 1.5 px, staggered                    300–700 ms total
//   dua   damped swing of hanging or planted parts around a pivot (lantern, flag) 900–1800 ms
//   rung  short decaying tremor where struck (temple bell, gong): it does not swing  500–900 ms
//   khoi  chosen parts grow out of their source, drift and thin out, on a loop     2400–4000 ms loop
//         (incense smoke, steam, kitchen smoke); draw each smoke path starting at its source
//
// Options:
//   --ms 900          total duration (clamped to the recipe range)
//   --phan 2,3        which elements move (1-based, DOM order); default: all for ve/hien,
//                     the last element for dua/rung/khoi. Repeat --phan for parts that move on
//                     their own (two lanterns): each group gets its own pivot and timing.
//   --truc 12,3       pivot for dua/rung, in viewBox units, for the --phan just before it
//                     (default: top centre of that group)
//   --lap             loop ve/hien/dua (khoi always loops); default plays once
//   --id name         class prefix (default: file name); ids must be unique on a page
//   --khung dir       also render frames at 0/25/50/75/100% + the reduced-motion still, light
//                     and dark, to dir/khung.png (needs Chrome; set CHROME if unusual)
//
// The base state is the final pose: with no CSS animation support or prefers-reduced-motion,
// the icon is simply drawn. --kiem checks finished files against the output contract.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const RANGES = { ve: [600, 1400], hien: [300, 700], dua: [900, 1800], rung: [500, 900], khoi: [2400, 4000] };
const DEFAULT = { ve: 1000, hien: 500, dua: 1400, rung: 700, khoi: 3200 };
const SHAPES = ["path", "circle", "ellipse", "line", "polyline", "polygon", "rect"];
const EASE_OUT = "cubic-bezier(.22,.61,.36,1)";
const argv = process.argv.slice(2);
const opt = { files: [], groups: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--cong-thuc") opt.recipe = argv[++i];
  else if (a === "--ms") opt.ms = Number(argv[++i]);
  else if (a === "--phan") opt.groups.push({ parts: argv[++i].split(",").map(Number) });
  else if (a === "--truc") { if (!opt.groups.length) opt.groups.push({ parts: null }); opt.groups.at(-1).pivot = argv[++i].split(",").map(Number); }
  else if (a === "--lap") opt.loop = true;
  else if (a === "--id") opt.id = argv[++i];
  else if (a === "--out") opt.out = argv[++i];
  else if (a === "--khung") opt.frames = argv[++i];
  else if (a === "--kiem") opt.check = true;
  else if (a === "-h" || a === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 29).join("\n")); process.exit(0); }
  else opt.files.push(a);
}

// ---- output contract ----
function kiem(svg, name) {
  const f = [];
  const err = (m) => f.push(["lỗi", m]), warn = (m) => f.push(["cảnh báo", m]);
  const bytes = Buffer.byteLength(svg);
  if (bytes > 24 * 1024) err(`${(bytes / 1024).toFixed(1)} KB: quá ngân sách minh hoạ 24 KB`);
  else if (bytes > 8 * 1024) warn(`${(bytes / 1024).toFixed(1)} KB: quá ngân sách icon 8 KB`);
  for (const [re, m] of [[/<script[\s>]/, "<script>"], [/<(animate|animateTransform|animateMotion|set)\b/, "SMIL (<animate>…): dùng CSS"],
    [/\son[a-z]+=/i, "thuộc tính sự kiện on*"], [/(?:xlink:)?href="(?:https?:)?\/\//, "link ngoài"], [/@import/, "@import"],
    [/url\((?!#)/, "url() ra ngoài file"], [/data:[a-z]+\/[a-z0-9.+-]+[;,]/i, "data: URI"], [/<image[\s>]|<foreignObject/, "ảnh raster / foreignObject"],
    [/@font-face|font-family/, "font"]]) if (re.test(svg)) err(m);
  if (!/\sviewBox="/.test(svg)) err("thiếu viewBox");
  if (!/<title>[^<]+<\/title>/.test(svg) || !/aria-label="[^"]+"/.test(svg)) warn("thiếu <title> hay aria-label");
  if (/@keyframes/.test(svg) && !/prefers-reduced-motion:\s*reduce/.test(svg)) err("có chuyển động mà không có khối prefers-reduced-motion");
  const props = [...svg.matchAll(/@keyframes[^{]+\{([\s\S]*?\})\s*\}/g)].flatMap((m) => [...m[1].matchAll(/([a-z-]+)\s*:/g)].map((x) => x[1]));
  const bad = [...new Set(props.filter((p) => !["transform", "opacity", "stroke-dashoffset", "stroke-dasharray", "offset-distance", "clip-path"].includes(p)))];
  if (bad.length) err(`keyframes đổi thuộc tính bố cục hay tô màu: ${bad.join(", ")} (chỉ transform, opacity, stroke-dashoffset…)`);
  if (/transition:\s*all/.test(svg)) err("transition: all");
  const hard = (svg.match(/#[0-9a-f]{3,8}\b/gi) || []).filter((c) => !/^#(?:fff|000)$/i.test(c));
  if (hard.length) warn(`màu cứng ${[...new Set(hard)].join(" ")}: line icon nên theo currentColor`);
  const durs = [...svg.matchAll(/animation:[^;}]*?(\d+)ms/g)].map((m) => Number(m[1]));
  if (durs.some((d) => d > 4000)) warn("có animation dài hơn 4 giây");
  if (/infinite/.test(svg) && !/nd-loop/.test(svg)) warn("lặp vô hạn: chỉ dùng cho khói, hơi nước, hay khi người dùng yêu cầu");
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (ids.length !== new Set(ids).size) err("id trùng");
  return f;
}

if (opt.check) {
  if (!opt.files.length) { console.error("--kiem cần ít nhất một file"); process.exit(2); }
  let errs = 0;
  for (const p of opt.files) {
    const f = kiem(readFileSync(p, "utf8"), p);
    errs += f.filter((x) => x[0] === "lỗi").length;
    console.log(`${f.some((x) => x[0] === "lỗi") ? "✗" : f.length ? "△" : "✓"} ${p}`);
    for (const [k, m] of f) console.log(`    ${k}: ${m}`);
  }
  process.exit(errs ? 1 : 0);
}

// ---- build ----
const src = opt.files[0];
if (!src || !RANGES[opt.recipe]) { console.error("cần <icon.svg> và --cong-thuc ve|hien|dua|rung|khoi (xem --help)"); process.exit(2); }
let svg = readFileSync(src, "utf8").trim();
if (/@keyframes|<style[\s>]/.test(svg)) { console.error("file đã có <style>: làm từ bản tĩnh gốc"); process.exit(2); }
const id = (opt.id || basename(src, ".svg")).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
const P = `nd-${id}`;
const [lo, hi] = RANGES[opt.recipe];
const ms = Math.round(Math.min(hi, Math.max(lo, opt.ms || DEFAULT[opt.recipe])));
if (opt.ms && opt.ms !== ms) console.error(`--ms ${opt.ms} ngoài khoảng ${lo}–${hi} của "${opt.recipe}", dùng ${ms}`);
const vb = svg.match(/<svg\b[^>]*\sviewBox="([^"]+)"/)?.[1]?.split(/[\s,]+/).map(Number);
if (!vb) { console.error("thiếu viewBox"); process.exit(2); }

// Tag every drawable element with its 1-based index; dots (tiny circles) are noted for ve.
let n = 0;
const els = [];
svg = svg.replace(new RegExp(`<(${SHAPES.join("|")})\\b([^>]*?)(/?)>`, "g"), (m, tag, attrs, close) => {
  n++;
  const r = Number(attrs.match(/\sr="([^"]+)"/)?.[1] ?? NaN);
  const dot = tag === "circle" && r <= 1;
  const nums = (attrs.match(/-?\d*\.?\d+/g) || []).map(Number);
  els.push({ i: n, tag, dot, nums });
  const cls = `nd${n}`;
  const grows = opt.recipe === "ve" || (opt.recipe === "khoi" && (!opt.groups.length || opt.groups.some((g) => g.parts?.includes(n))));
  const extra = grows && !dot ? ' pathLength="1"' : "";
  const withCls = /\sclass="/.test(attrs) ? attrs.replace(/\sclass="([^"]*)"/, ` class="$1 ${cls}"`) : `${attrs} class="${cls}"`;
  return `<${tag}${withCls}${extra}${close}>`;
});
if (!n) { console.error("không có hình nào để chuyển động"); process.exit(2); }
const fallback = opt.recipe === "ve" || opt.recipe === "hien" ? els.map((e) => e.i) : [n];
const groups = opt.groups.length ? opt.groups.map((g) => ({ ...g, parts: g.parts || fallback })) : [{ parts: fallback }];
const parts = groups.flatMap((g) => g.parts);
for (const p of parts) if (p < 1 || p > n) { console.error(`--phan ${p}: chỉ có ${n} phần tử`); process.exit(2); }

const it = opt.loop || opt.recipe === "khoi" ? "infinite" : "1";
const sel = (i) => `.${P} .nd${i}`;
const r2 = (v) => Math.round(v * 100) / 100;
let css = "";
if (opt.recipe === "ve") {
  // Strokes share the time in DOM order, each overlapping the next by a third; dots pop at the end.
  const strokes = parts.filter((i) => !els[i - 1].dot), dots = parts.filter((i) => els[i - 1].dot);
  const drawMs = dots.length ? ms * 0.82 : ms;
  const each = strokes.length ? drawMs / (1 + (strokes.length - 1) * 0.67) : 0;
  // opacity 0 on the first frame: a round cap on a zero-length dash would show a dot before the stroke starts
  css += `@keyframes ${P}-ve{0%{stroke-dashoffset:1;opacity:0}4%{opacity:1}100%{stroke-dashoffset:0}}@keyframes ${P}-cham{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:none}}`;
  css += `${strokes.map(sel).join(",")}{stroke-dasharray:1;animation:${P}-ve ${Math.round(each)}ms ${EASE_OUT} backwards ${it}}`;
  strokes.forEach((i, k) => { if (k) css += `${sel(i)}{animation-delay:${Math.round(k * each * 0.67)}ms}`; });
  if (dots.length) {
    css += `${dots.map(sel).join(",")}{transform-box:fill-box;transform-origin:center;animation:${P}-cham ${Math.round(ms * 0.18)}ms ${EASE_OUT} backwards ${it}}`;
    dots.forEach((i, k) => { css += `${sel(i)}{animation-delay:${Math.round(drawMs + k * 40)}ms}`; });
  }
} else if (opt.recipe === "hien") {
  const each = Math.round(ms * 0.6), step = parts.length > 1 ? (ms - each) / (parts.length - 1) : 0;
  css += `@keyframes ${P}-hien{from{opacity:0;transform:translateY(1.5px)}to{opacity:1;transform:none}}`;
  css += `${parts.map(sel).join(",")}{animation:${P}-hien ${each}ms ${EASE_OUT} backwards ${it}}`;
  parts.forEach((i, k) => { if (k) css += `${sel(i)}{animation-delay:${Math.round(k * step)}ms}`; });
} else if (opt.recipe === "dua" || opt.recipe === "rung") {
  // dua: a damped pendulum, each swing about 0.6 of the last, ending at rest. A hanging thing pivots
  // at its hook (top); a planted thing (bamboo, flag pole) pivots at its foot: pass --truc.
  // rung: a struck bell or gong trembles in place, fast and small, and dies away; it does not swing.
  // Separate groups start a little apart and swing a little less each, so they never move in lockstep.
  const frames = opt.recipe === "dua"
    ? [[0, 0], [18, 7], [40, -4.2], [62, 2.5], [82, -1], [100, 0]]
    : [[0, 0], [8, 1.8], [18, -1.6], [28, 1.3], [38, -1], [50, .7], [64, -.45], [80, .2], [100, 0]];
  const pivotOf = (g) => {
    if (g.pivot) return g.pivot;
    const xs = [], ys = [];
    for (const i of g.parts) { const v = els[i - 1].nums; for (let k = 0; k + 1 < v.length; k += 2) { xs.push(v[k]); ys.push(v[k + 1]); } }
    return [r2((Math.min(...xs) + Math.max(...xs)) / 2), r2(Math.min(...ys))];
  };
  groups.forEach((g, k) => {
    const amp = 1 - 0.15 * k, name = `${P}-${opt.recipe}${k || ""}`, pv = pivotOf(g);
    css += `@keyframes ${name}{${frames.map(([t, a]) => `${t}%{transform:rotate(${r2(a * amp)}deg)}`).join("")}}`;
    css += `${g.parts.map(sel).join(",")}{transform-box:view-box;transform-origin:${pv[0]}px ${pv[1]}px;animation:${name} ${ms}ms ease-in-out ${k ? Math.round(k * 130) + "ms " : ""}${it}${k ? " backwards" : ""}}`;
  });
} else if (opt.recipe === "khoi") {
  // Smoke grows out of its source along the path (draw the path starting AT the source), stays
  // attached while the far end drifts with a light draught, then thins out. Staggered so there is
  // always some in the air.
  css += `@keyframes ${P}-khoi{0%{stroke-dashoffset:1;opacity:0;transform:none}4%{opacity:1}55%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0;transform:translate(.6px,-1.2px)}}`;
  css += `${parts.map(sel).join(",")}{stroke-dasharray:1;animation:${P}-khoi ${ms}ms ease-in-out ${it}}`;
  parts.forEach((i, k) => { if (k) css += `${sel(i)}{animation-delay:${Math.round((k * ms) / parts.length) - ms}ms}`; });
}
css += `@media (prefers-reduced-motion:reduce){.${P} *{animation:none!important}}`;

const loopMark = it === "infinite" ? " nd-loop" : "";
svg = svg.replace(/<svg\b([^>]*?)>/, (m, a) => /\sclass="/.test(a) ? `<svg${a.replace(/\sclass="([^"]*)"/, ` class="$1 ${P}${loopMark}"`)}>` : `<svg${a} class="${P}${loopMark}">`);
svg = /<\/title>/.test(svg) ? svg.replace("</title>", `</title>\n<style>${css}</style>`) : svg.replace(/(<svg\b[^>]*>)/, `$1\n<style>${css}</style>`);
svg += "\n";

const findings = kiem(svg, src);
if (opt.out) { writeFileSync(opt.out, svg); console.log(`${opt.out}: ${opt.recipe}, ${ms} ms, ${parts.length}/${n} phần tử chuyển động, ${(Buffer.byteLength(svg) / 1024).toFixed(1)} KB`); }
else process.stdout.write(svg);
for (const [k, m] of findings) console.error(`  ${k}: ${m}`);

// ---- frames: pause every CSS animation at 0/25/50/75/100% with the Web Animations API ----
if (opt.frames) {
  const chrome = process.env.CHROME || ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(existsSync);
  if (!chrome) { console.error("--khung: không tìm thấy Chrome; đặt biến CHROME"); process.exit(1); }
  const dir = resolve(opt.frames); mkdirSync(dir, { recursive: true });
  const total = (() => { let end = 0; for (const m of css.matchAll(/animation:[^;}]*?(\d+)ms/g)) end = Math.max(end, Number(m[1])); for (const m of css.matchAll(/animation-delay:(-?\d+)ms/g)) end = Math.max(end, Number(m[1]) + (opt.recipe === "ve" ? ms / 2 : 0)); return Math.max(end, ms); })();
  const T = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * total));
  // The still drops the <style> and the root class: inline SVG styles are page-global, so a copy
  // that kept the class would still be animated by the other copies' rules.
  const still = svg.replace(/<style>[\s\S]*?<\/style>/, "").replace(/\s?nd-[a-z0-9-]+(?: nd-loop)?(?=")/, "");
  const page = `<!doctype html><meta charset="utf-8"><style>body{margin:16px;font:12px -apple-system,Helvetica,sans-serif;width:${6 * 120 + 40}px}
.row{display:flex;gap:16px;padding:10px;border-radius:8px;margin-bottom:10px}.row.dark{background:#16161a;color:#eee}.f{display:flex;flex-direction:column;align-items:center;gap:4px;width:104px}
.f svg{width:96px;height:96px}</style><div id="rows"></div><script>
const SVG=${JSON.stringify(svg).replace(/<\//g, "<\\/")},STILL=${JSON.stringify(still).replace(/<\//g, "<\\/")},T=${JSON.stringify(T)};
const rows=document.getElementById("rows");
for(const dark of [false,true]){const r=document.createElement("div");r.className="row"+(dark?" dark":"");rows.appendChild(r);
for(const t of T){const d=document.createElement("div");d.className="f";d.innerHTML=SVG+"<span>"+t+" ms</span>";r.appendChild(d);
for(const a of d.querySelector("svg").getAnimations({subtree:true})){a.pause();a.currentTime=t}}
const d=document.createElement("div");d.className="f";d.innerHTML=STILL+"<span>giảm chuyển động</span>";r.appendChild(d)}
document.title="done";
</script>`;
  const html = join(dir, "khung.html");
  writeFileSync(html, page);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=3000", "--window-size=" + (6 * 120 + 72) + ",330", `--screenshot=${join(dir, "khung.png")}`, pathToFileURL(html).href], { stdio: "ignore" });
  console.log(`→ ${join(dir, "khung.png")} (khung ${T.join(", ")} ms, sáng và tối, và bản tĩnh khi giảm chuyển động)`);
}
process.exit(findings.some((x) => x[0] === "lỗi") ? 1 : 0);
