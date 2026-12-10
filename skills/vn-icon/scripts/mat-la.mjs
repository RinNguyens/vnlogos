#!/usr/bin/env node
// mat-la.mjs: prepare a blind recognition test ("thử mắt lạ").
//
//   node mat-la.mjs <file.svg|dir>... [--size 48] [--out dir] [--seed 7]
//
// Renders every SVG at the real size people will see (default 48 px), shuffled, numbered,
// with no names, onto one sheet (<out>/mat-la.png; each tile enlarged ×3 with hard pixels so
// the true pixels stay visible), plus <out>/dap-an.json (number → id). Give ONLY the sheet to
// a fresh agent that knows nothing about the work (prompt in references/mat-la.md), then score
// its guesses against dap-an.json. Never show the answer key or file names to the guesser.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve, basename } from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const argv = process.argv.slice(2), inputs = [];
let size = 48, out = resolve("mat-la-out"), seed = 7;
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--size") size = Number(argv[++i]);
  else if (argv[i] === "--out") out = resolve(argv[++i]);
  else if (argv[i] === "--seed") seed = Number(argv[++i]);
  else inputs.push(argv[i]);
}
if (!inputs.length) { console.error("cần ít nhất một file .svg"); process.exit(2); }
const files = inputs.flatMap((p) => statSync(p).isDirectory() ? readdirSync(p).filter((f) => f.endsWith(".svg")).sort().map((f) => join(p, f)) : [p]);

let a = seed >>> 0;
const rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const order = files.map((f) => [rnd(), f]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const key = Object.fromEntries(order.map((f, i) => [i + 1, basename(f, ".svg")]));

// Strip anything that names the subject: <title>, aria-label.
const clean = (s) => s.replace(/<title>[\s\S]*?<\/title>/g, "").replace(/\saria-label="[^"]*"/g, "");
const svgs = order.map((f) => clean(readFileSync(f, "utf8")));
const Z = 3, cols = Math.min(8, order.length), cell = size * Z + 28;
const page = `<!doctype html><meta charset="utf-8"><body style="margin:16px;background:#fff;font:600 14px Helvetica,sans-serif">
<div id="g" style="display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:14px"></div>
<script>
const S=${JSON.stringify(svgs).replace(/<\//g, "<\\/")}, N=${size}, Z=${Z};
const sized=s=>s.replace(/<svg([^>]*?)\\swidth="[^"]*"/,"<svg$1").replace(/<svg([^>]*?)\\sheight="[^"]*"/,"<svg$1").replace("<svg",'<svg width="'+N+'" height="'+N+'"');
(async()=>{const g=document.getElementById("g");
for(let i=0;i<S.length;i++){const im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sized(S[i]));await im.decode();
const c=document.createElement("canvas");c.width=c.height=N;c.getContext("2d").drawImage(im,0,0,N,N);
c.style.cssText="width:"+N*Z+"px;height:"+N*Z+"px;image-rendering:pixelated;border:1px solid #ddd";
const d=document.createElement("div");d.innerHTML="<div>"+(i+1)+"</div>";d.appendChild(c);g.appendChild(d)}
document.title="done"})();
</script>`;
mkdirSync(out, { recursive: true });
const html = join(out, "mat-la.html");
writeFileSync(html, page);
writeFileSync(join(out, "dap-an.json"), JSON.stringify({ size, key }, null, 2));
const chrome = process.env.CHROME || ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(existsSync);
if (!chrome) { console.error("không tìm thấy Chrome; đặt biến CHROME"); process.exit(1); }
const rows = Math.ceil(order.length / cols);
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=10000",
  `--window-size=${cols * (cell + 14) + 32},${rows * (cell + 30) + 40}`, `--screenshot=${join(out, "mat-la.png")}`, pathToFileURL(html).href], { stdio: "ignore" });
console.log(`${order.length} hình, ${size} px → ${join(out, "mat-la.png")}\nđáp án (đừng đưa cho người đoán) → ${join(out, "dap-an.json")}`);
