#!/usr/bin/env node
// kiem.mjs: audit a logo deck and its masters. Read-only. No dependencies.
//
//   node kiem.mjs <logo.json> [--out <deck dir>] [--json]
//
// Checks the masters (flat filled shapes, no text, raster, filter, gradient, trace bloat), the
// file matrix build.mjs should have written, every SVG's hygiene and accessible name, mono files
// in one colour, contrast floors from tokens.json, and the React component. Exit 1 on any error.
// It cannot judge whether the idea is good, whether it reads at 16 px, or whether it looks like
// someone else's mark: that is references/kiem-thu.md.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { parseMaster, TONES, SHAPES } from "./lib.mjs";

const argv = process.argv.slice(2);
let manifestPath, outArg, asJson = false;
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--out") outArg = argv[++i];
  else if (argv[i] === "--json") asJson = true;
  else if (argv[i] === "-h" || argv[i] === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 11).join("\n")); process.exit(0); }
  else manifestPath = argv[i];
}
if (!manifestPath) { console.error("cần đường dẫn logo.json (xem --help)"); process.exit(2); }
const base = dirname(resolve(manifestPath));
const M = JSON.parse(readFileSync(manifestPath, "utf8"));
const out = resolve(outArg ? outArg : join(base, M.out || "deck"));
const found = [];
const err = (where, m) => found.push({ level: "lỗi", where, m });
const warn = (where, m) => found.push({ level: "cảnh báo", where, m });

// ---- masters ----
const hygiene = (f, s, { allowStyle = false } = {}) => {
  for (const [re, m] of [[/<text[\s>]/, "<text>: chữ phải là path (scripts/chu.py)"], [/<image[\s>]/, "<image>: không nhúng ảnh raster"],
    [/<foreignObject/, "<foreignObject>"], [/<script[\s>]/, "<script>"], [/\sfilter="|<filter[\s>]/, "filter (blur, glow, bóng mờ)"],
    [/data:[a-z]+\/[a-z0-9.+-]+[;,]/i, "data: URI (ảnh hay font giấu trong file)"], [/(?:xlink:)?href="(?:https?:)?\/\//, "link ngoài"],
    [/\son[a-z]+=/i, "thuộc tính sự kiện on*"]]) if (re.test(s)) err(f, m);
  if (!allowStyle && /<style[\s>]/.test(s)) err(f, "<style>: chỉ favicon.svg được có");
  if (!/\sviewBox="/.test(s)) err(f, "thiếu viewBox");
  if (/<svg\b[^>]*\s(width|height)="/.test(s)) warn(f, "có width/height cố định trên <svg>: để viewBox quyết định");
  const ids = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) err(f, `id trùng: ${[...new Set(dup)].join(", ")}`);
};
for (const key of ["symbol", "wordmark"]) {
  const f = M[key];
  if (!f || !existsSync(join(base, f))) { err(key, `không thấy file master "${f}"`); continue; }
  const s = readFileSync(join(base, f), "utf8");
  hygiene(f, s);
  if (/<(linear|radial)Gradient/.test(s)) err(f, "gradient trong master: logo chính là mảng phẳng");
  if (/\sstroke="(?!none)[^"]+"|\sstroke-width="/.test(s)) warn(f, "master có stroke: đổi nét thành mảng (outline stroke) để logo không đổi khi in, khắc, thêu, cắt decal");
  for (const m of s.matchAll(/<([a-z]+)\b/g)) if (!["svg", "title", "desc", ...SHAPES].includes(m[1])) err(f, `<${m[1]}>: master phải là danh sách hình phẳng (${SHAPES.join(", ")}), không nhóm, không use`);
  let parsed; try { parsed = parseMaster(s, f); } catch (e) { err(f, e.message); continue; }
  if (!parsed.els.length) err(f, "không có hình nào");
  const bad = parsed.els.filter((e) => !TONES.includes(e.tone));
  if (bad.length) err(f, `data-tone lạ: ${[...new Set(bad.map((e) => e.tone))].join(", ")} (chỉ ${TONES.join(", ")}; khoét lỗ bằng fill-rule="evenodd", không tô màu nền)`);
  const cmds = parsed.els.map((e) => (e.attrs.d?.match(/[MLHVCSQTAZ]/gi) || []).length);
  const fat = Math.max(0, ...cmds);
  if (key === "symbol" && fat > 300) err(f, `một path có ${fat} lệnh: dáng của ảnh trace hay AI sinh, vẽ lại bằng ít nút hơn`);
  else if (key === "symbol" && fat > 120) warn(f, `một path có ${fat} lệnh: xem có đơn giản được không`);
  if ((s.match(/-?\d+\.\d{3,}/g) || []).length) warn(f, "toạ độ có hơn 2 chữ số thập phân");
  if (/\stransform="/.test(s)) warn(f, "có transform trong master: áp thẳng vào toạ độ");
  if (!/<title>[^<]+<\/title>/.test(s)) warn(f, "thiếu <title>");
}

// ---- deck ----
const expected = ["symbol", "wordmark", "lockup-ngang", "lockup-doc"].flatMap((k) => [`${k}.svg`, `${k}-dark.svg`, `${k}-mono.svg`])
  .concat(["favicon.svg", "app-icon.svg", "app-icon-dark.svg", "maskable.svg", "palette.css", "tokens.json", "preview.html"]);
if (!existsSync(out)) err("deck", `chưa có thư mục ${out}: chạy build.mjs trước`);
else {
  const have = new Set(readdirSync(out));
  for (const f of expected) if (!have.has(f)) err("deck", `thiếu ${f}`);
  const tsx = [...have].find((f) => f.endsWith(".tsx"));
  if (!tsx) err("deck", "thiếu component React (.tsx)");
  for (const f of [...have].filter((x) => x.endsWith(".svg")).sort()) {
    const s = readFileSync(join(out, f), "utf8");
    hygiene(f, s, { allowStyle: f === "favicon.svg" });
    if (!/role="img"/.test(s) || !/aria-label="[^"]+"/.test(s) || !/<title>[^<]+<\/title>/.test(s)) err(f, 'thiếu role="img", aria-label hay <title>');
    if (f.includes("-mono")) {
      const hexes = s.match(/#[0-9a-f]{3,8}\b/gi);
      if (hexes) err(f, `bản một màu có màu cứng ${[...new Set(hexes)].join(" ")}`);
      if (!/currentColor/.test(s)) err(f, "bản một màu phải dùng currentColor");
    }
  }
  const colours = new Set();
  for (const f of ["symbol.svg", "wordmark.svg"]) if (have.has(f)) for (const c of readFileSync(join(out, f), "utf8").match(/#[0-9a-f]{3,8}\b/gi) || []) colours.add(c.toUpperCase());
  if (colours.size > 4) err("symbol+wordmark", `${colours.size} màu: tối đa 4, tốt nhất 3 (${[...colours].join(" ")})`);
  else if (colours.size === 4) warn("symbol+wordmark", "4 màu: xem bớt được một màu không");
  if (have.has("tokens.json")) {
    const t = JSON.parse(readFileSync(join(out, "tokens.json"), "utf8"));
    for (const r of t.contrast || []) if (r.counts && !r.ok) err("tokens.json", `${r.mode}: ${r.tone} trên paper ${r.ratio}:1, dưới sàn ${r.floor}:1`);
    for (const r of t.contrast || []) if (!r.counts && !r.ok) warn("tokens.json", `${r.mode}: accent trên paper ${r.ratio}:1; logo không vẽ accent, nhưng đừng dùng nó cho chữ hay biểu tượng trên nền này`);
    if (!t.materials) warn("tokens.json", "manifest không có materials: mỗi màu nên kể được nó lấy từ chất liệu nào");
    else for (const tone of ["paper", "ink", "brand"]) if (!t.materials[tone]) warn("tokens.json", `màu ${tone} chưa có chất liệu`);
  }
  if (tsx) {
    const s = readFileSync(join(out, tsx), "utf8");
    if (/dangerouslySetInnerHTML/.test(s)) err(tsx, "dangerouslySetInnerHTML");
    if (/className="[^"]*\b(?:flex|w-|h-|text-|bg-)/.test(s)) err(tsx, "class Tailwind trong component");
    for (const p of ["variant", "tone", "size", "title"]) if (!new RegExp(`\\b${p}\\?:`).test(s)) err(tsx, `thiếu prop ${p}`);
  }
}

const errs = found.filter((x) => x.level === "lỗi");
if (asJson) console.log(JSON.stringify({ deck: out, errors: errs.length, warnings: found.length - errs.length, findings: found }, null, 2));
else {
  if (!found.length) console.log("✓ sạch");
  for (const x of found) console.log(`${x.level === "lỗi" ? "✗" : "△"} ${x.where}: ${x.m}`);
  console.log(`\n${errs.length} lỗi · ${found.length - errs.length} cảnh báo · ${out}`);
  console.log("Script không chấm được ý tưởng, độ đọc ở 16 px hay độ giống logo khác: làm tiếp các bài thử trong references/kiem-thu.md.");
}
process.exit(errs.length ? 1 : 0);
