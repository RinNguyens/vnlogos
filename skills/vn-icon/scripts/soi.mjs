#!/usr/bin/env node
// soi.mjs: render and measure hand-drawn SVG artworks with headless Chrome. No dependencies.
//
//   node soi.mjs <file.svg|dir>... [--kho <dir>]... [--out <dir>] [--nguong 0.88]
//
// Writes <out>/soi.png (a contact sheet: 16/24/48 px on light and dark, 96 px with the
// keyline grid, and the closest icons from --kho) and <out>/soi.json (measurements and
// findings). Line icons (viewBox 0 0 24 24) get the full checks from references/line-icon.md;
// other SVGs get the file-hygiene checks and a render.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve, basename } from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const argv = process.argv.slice(2);
const inputs = [], kho = [];
let out = resolve("soi-out"), nguong = 0.88;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--kho") kho.push(argv[++i]);
  else if (a === "--out") out = resolve(argv[++i]);
  else if (a === "--nguong") nguong = Number(argv[++i]);
  else if (a === "-h" || a === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 9).join("\n")); process.exit(0); }
  else inputs.push(a);
}
if (!inputs.length) { console.error("cần ít nhất một file hoặc thư mục .svg (xem --help)"); process.exit(2); }

const svgsIn = (p) => statSync(p).isDirectory()
  ? readdirSync(p).filter((f) => f.endsWith(".svg")).sort().map((f) => join(p, f))
  : [p];
const items = inputs.flatMap(svgsIn).map((p) => ({ id: basename(p, ".svg"), path: resolve(p), svg: readFileSync(p, "utf8") }));
// An icon is never compared with a kho file of the same id (its own earlier version).
const corpus = [...new Set(kho.flatMap(svgsIn).map((p) => resolve(p)))]
  .map((p) => ({ id: basename(p, ".svg"), svg: readFileSync(p, "utf8") }));

// ---- static checks (no browser needed) ----
for (const it of items) {
  const s = it.svg, f = (it.findings = []);
  const err = (m) => f.push(["lỗi", m]), warn = (m) => f.push(["cảnh báo", m]);
  const vb = s.match(/viewBox="([^"]+)"/)?.[1];
  it.viewBox = vb || null;
  it.line = vb?.trim().split(/[\s,]+/).join(" ") === "0 0 24 24";
  if (!vb) err("thiếu viewBox");
  const size = vb?.trim().split(/[\s,]+/).slice(2).join("x");
  it.kind = it.line ? "line" : size === "160x160" ? "minh-hoa" : size === "200x200" ? "mon-an" : "khac";
  if (/<text[\s>]/.test(s)) (it.kind === "line" || it.kind === "minh-hoa" ? err : warn)("<text>: chữ phụ thuộc font máy người xem, dấu tiếng Việt có thể lệch; đổi thành path");
  for (const [re, m] of [[/<style[\s>]/, "<style>"], [/<image[\s>]/, "<image> nhúng ảnh"],
    [/<script[\s>]/, "<script>"], [/\son[a-z]+=/i, "thuộc tính sự kiện on*"], [/(?:xlink:)?href="(?:https?:)?\/\//, "link ngoài"],
    [/<foreignObject/, "<foreignObject>"], [/filter="/, "filter (blur, glow…): xem chong-slop.md"]]) if (re.test(s)) err(m);
  if (!/<title>[^<]+<\/title>/.test(s)) warn("thiếu <title>");
  if (!/aria-label="[^"]+"/.test(s)) warn("thiếu aria-label");
  const ids = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const long = (s.match(/-?\d+\.\d{3,}/g) || []).length;
  if (long) warn(`${long} toạ độ có hơn 2 chữ số thập phân`);
  const colours = new Set((s.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) || []).map((c) => c.toUpperCase()));
  it.colours = [...colours];
  if (it.kind === "minh-hoa" && /<(linear|radial)Gradient/.test(s)) warn("có gradient: icon minh hoạ nên là mảng màu phẳng");

  // Hygiene added 2026-12-02 from the image/SVG tech research: the usual tells of traced,
  // AI-generated or editor-exported SVG.
  if (/data:[a-z]+\/[a-z0-9.+-]+[;,]/i.test(s)) err("có data: URI: thường là ảnh raster hoặc font giấu trong SVG; vẽ lại bằng path");
  const junk = [[/<metadata[\s>]/, "<metadata>"], [/\s(?:inkscape|sodipodi|sketch|figma|serif):[a-z-]+=/i, "thuộc tính của editor"],
    [/<!--/, "chú thích <!-- -->"], [/\sdata-name=/, "data-name (Illustrator)"], [/xml:space=|enable-background=/, "xml:space / enable-background"]]
    .filter(([re]) => re.test(s)).map(([, m]) => m);
  if (junk.length) warn(`rác từ editor: ${junk.join(", ")}`);
  const hidden = (s.match(/\s(?:display="none"|visibility="hidden"|opacity="0(?:\.0+)?")/g) || []).length;
  if (hidden) warn(`${hidden} phần tử bị ẩn: xoá đi thay vì giấu`);
  const empty = (s.match(/<g\b[^>]*>\s*<\/g>|<g\b[^>]*\/>|<defs>\s*<\/defs>|\sd="\s*"/g) || []).length;
  if (empty) warn(`${empty} nhóm/path rỗng`);
  // Two identical elements one right after the other: a doubled outline. Drawing the same
  // path twice with different strokes (dark under, light over) is a real technique and is
  // not matched, since the attributes differ.
  const twin = s.match(/(<[a-z]+\b[^>]*\/>)\s*\1/);
  const stroked = twin && (it.line || /\sstroke="(?!none)/.test(twin[1]));
  if (twin) (stroked ? err : warn)(`${stroked ? "nét đôi" : "mảng thừa"}: hai phần tử y hệt nằm liền nhau (${twin[1].slice(0, 60)}…)`);
  // Path bloat: traced or generated paths carry hundreds of tiny segments in one path.
  // Measured 2026-12-02: line icons max 36 commands per path; 160 px illustrations p99 80; món ăn p99 ~500.
  const cmdsIn = (d) => (d.match(/[MLHVCSQTAZ]/gi) || []).length;
  const per = [...s.matchAll(/\sd="([^"]*)"/g)].map((m) => cmdsIn(m[1]));
  it.commands = per.reduce((a, b) => a + b, 0);
  const fattest = Math.max(0, ...per);
  const [warnAt, errAt] = it.line ? [40, 80] : it.kind === "minh-hoa" ? [150, 600] : [600, 1500];
  if (fattest > errAt) err(`một path có ${fattest} lệnh: dáng của ảnh trace/AI, vẽ lại bằng ít nút hơn`);
  else if (fattest > warnAt) warn(`một path có ${fattest} lệnh: xem có đơn giản được không`);
  // The main ink stroke is measured in the browser below (real path length) and compared
  // across the batch after that. Scaled drawings would need the scale folded in, so skip them.
  it.inkable = !it.line && !/scale\(/.test(s);

  if (it.line) {
    if (ids.length) err(`line icon không được có id (${ids.slice(0, 3).join(", ")})`);
    if (!/stroke="currentColor"/.test(s)) err('thiếu stroke="currentColor"');
    if (!/<svg[^>]*fill="none"/.test(s)) err('thẻ <svg> thiếu fill="none"');
    const sw = s.match(/<svg[^>]*stroke-width="([^"]+)"/)?.[1];
    if (sw !== "1.75") err(`stroke-width ${sw ?? "thiếu"}, chuẩn là 1.75`);
    if (/<(?!svg\b)[a-z]+\b[^>]*\sstroke-width=/.test(s)) err("có phần tử tự đổi độ dày nét");
    if (/\sstyle="/.test(s)) err('có style="…": line icon chỉ dùng thuộc tính');
    const paints = [...s.matchAll(/\s(?:fill|stroke)="([^"]+)"/g)].map((m) => m[1]).filter((v) => !/^(none|currentColor|#[0-9a-f]{3,6})$/i.test(v));
    if (paints.length) err(`line icon có màu ngoài currentColor: ${[...new Set(paints)].join(" ")}`);
    if (/<rect\b(?=[^>]*\swidth="24")(?=[^>]*\sheight="24")[^>]*>/.test(s)) err("có hình chữ nhật phủ kín khung: line icon không có nền");
    if (!/stroke-linecap="round"/.test(s) || !/stroke-linejoin="round"/.test(s)) err("đầu và góc nét phải round");
    if (colours.size) err(`line icon có màu cứng ${[...colours].join(" ")}`);
    if (/transform=/.test(s)) warn("có transform: nên áp thẳng vào toạ độ");
  } else {
    const bad = ids.filter((i) => !i.startsWith(it.id + "-") && !i.startsWith(it.id.replace(/-(seal|sm|mono|ink)$/, "") + "-"));
    if (bad.length) err(`id không có tiền tố "${it.id}-": ${bad.slice(0, 4).join(", ")}`);
  }
}

// ---- batch check: one main stroke width across a set ----
// What AI vector tools cannot do yet is keep one stroke weight across a whole set. Line icons
// are pinned to 1.75 above; for other kinds, compare each artwork's main ink stroke with the
// batch median (needs at least 4 of the same kind; files with scale() are skipped). Illustration
// sets legitimately mix weights, so this is information, not a finding: on an approved illustration
// set (median 2.2) every artwork beyond a factor of 2 was a subject drawn mostly in fine line
// (strings, blossoms, kumquats, brocade motifs) or thick rings (Cổ Loa), none was a drifted
// outline. The spread and the far ones are printed at the end for the eye.
// The main stroke itself is measured in the page (inkOf): among visible strokes in the darkest
// colour, leaving out data-detail and any path drawn twice (dark underlay + lighter top), the
// width with the greatest total length (getTotalLength, so a long path of short decimals or
// thirty tiny petals cannot outweigh the outline).
const spreads = [];
const batchStroke = (list) => { for (const kind of new Set(list.filter((x) => !x.line).map((x) => x.kind))) {
  const set = list.filter((x) => x.kind === kind && x.mainStroke);
  if (set.length < 4) continue;
  const ws = set.map((x) => x.mainStroke).sort((a, b) => a - b);
  const med = ws[Math.floor(ws.length / 2)];
  const count = {}; for (const w of ws) count[w] = (count[w] || 0) + 1;
  spreads.push(`nét mực chính (${kind}, ${set.length} tạo tác, trung vị ${med}): ` +
    Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([w, n]) => `${w}×${n}`).join(" "));
  const far = set.filter((x) => x.mainStroke > med * 2 || x.mainStroke < med / 2);
  if (far.length) spreads.push(`  lệch xa trung vị (chỉ để mắt xem, không phải lỗi): ${far.map((x) => `${x.id} ${x.mainStroke}`).join(", ")}`);
} };

// ---- browser page: measure, rasterise, compare, draw the sheet ----
const SW = 1.75;
const page = `<!doctype html><meta charset="utf-8"><style>
body{margin:16px;font:12px -apple-system,Helvetica,sans-serif;background:#fff;color:#111;width:1180px}
.row{display:grid;grid-template-columns:190px 230px 222px 110px 1fr;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid #ddd}
.sz{display:flex;gap:10px;align-items:end;padding:8px;border-radius:6px}.sz.dark{background:#16161a;color:#eee}
.big{position:relative;width:96px;height:96px}.px{display:flex;gap:8px;font-size:10px;color:#666}.px>div{display:flex;flex-direction:column;gap:3px;width:66px}.px canvas{image-rendering:pixelated;width:64px;height:64px;border:1px solid #eee}.big svg{position:absolute;inset:0}
.f{font-size:11px;line-height:1.45}.f .loi{color:#b3261e;font-weight:600}.f .canh{color:#9a6a00}.f .ok{color:#2e7d32}
.sim{display:flex;gap:10px}.sim div{text-align:center;font-size:10px;width:72px;overflow:hidden}.hi{color:#b3261e;font-weight:600}
h1{font-size:15px;margin:0 0 6px}.id{font-weight:600;word-break:break-all}</style>
<h1>Soi · ${items.length} tạo tác${corpus.length ? ` · kho ${corpus.length}` : ""}</h1><div id="rows"></div><pre id="out" style="display:none"></pre>
<script>
const ITEMS=${JSON.stringify(items.map(({ id, svg, line, inkable }) => ({ id, svg, line, inkable }))).replace(/<\//g, "<\\/")};
const CORPUS=${JSON.stringify(corpus).replace(/<\//g, "<\\/")};
const SW=${SW}, N=48;
const sized=(svg,px)=>svg.replace(/<svg([^>]*?)\\swidth="[^"]*"/,"<svg$1").replace(/<svg([^>]*?)\\sheight="[^"]*"/,"<svg$1").replace("<svg",'<svg width="'+px+'" height="'+px+'"');
const KEY='<svg viewBox="0 0 24 24" width="96" height="96" fill="none" stroke-width=".08">'+
  Array.from({length:23},(_,i)=>'<path d="M'+(i+1)+' 0V24M0 '+(i+1)+'H24" stroke="#e3e3e3"/>').join("")+
  '<rect x="2" y="2" width="20" height="20" stroke="#e57373" stroke-width=".12"/><rect x="1" y="1" width="22" height="22" stroke="#e57373" stroke-width=".06" stroke-dasharray=".3 .3"/><circle cx="12" cy="12" r="10" stroke="#64b5f6"/>'+
  '<rect x="3" y="3" width="18" height="18" stroke="#64b5f6"/><rect x="2" y="4" width="20" height="16" stroke="#81c784"/><rect x="4" y="2" width="16" height="20" stroke="#81c784"/>'+
  '<path d="M0 20H24" stroke="#ffb74d" stroke-width=".12"/></svg>';
function inkOf(svg){const d=document.createElement("div");d.style.cssText="position:absolute;left:-9999px";d.innerHTML=svg;document.body.appendChild(d);
  const els=[...d.querySelectorAll("path,circle,rect,ellipse,line,polyline,polygon")].filter(e=>!e.closest("defs,clipPath,mask,pattern,symbol,[data-detail]"));
  const vb=d.querySelector("svg").viewBox.baseVal;const big=e=>{try{const q=e.getBBox();return q.width>=vb.width*.9&&q.height>=vb.height*.9}catch(x){return false}};
  const dn={};for(const e of els){const k=e.getAttribute("d");if(k)dn[k]=(dn[k]||0)+1}
  const ink=[];for(const e of els){const k=e.getAttribute("d");if(k&&dn[k]>1)continue;if(big(e))continue;const cs=getComputedStyle(e);
    const m=cs.stroke.match(/rgba?\\(([^)]+)\\)/);const w=parseFloat(cs.strokeWidth);if(!m||!(w>0)||cs.display==="none"||cs.visibility==="hidden")continue;
    const c=m[1].split(",").map(Number);if(c.length>3&&c[3]===0)continue;let L=0;try{L=e.getTotalLength()}catch(x){}
    if(L>0)ink.push([.2126*c[0]+.7152*c[1]+.0722*c[2],Math.round(w*100)/100,L])}
  d.remove();if(!ink.length)return null;const dark=Math.min(...ink.map(x=>x[0])),cover={};
  for(const [l,w,L] of ink)if(l<=dark+20)cover[w]=(cover[w]||0)+L;return Number(Object.entries(cover).sort((a,b)=>b[1]-a[1])[0][0])}
function bbox(svg){const d=document.createElement("div");d.style.cssText="position:absolute;left:-9999px";d.innerHTML=svg;document.body.appendChild(d);
  const s=d.querySelector("svg");let b=null;try{b=s.getBBox()}catch(e){}const n=s.querySelectorAll("path,circle,rect,ellipse,line,polyline,polygon").length;d.remove();
  return b?{x0:b.x,y0:b.y,x1:b.x+b.width,y1:b.y+b.height,n}:{n}}
// Similarity: render at 48 px, blur, then Pearson correlation of the coverage maps. Blurring
// compares overall shape (where the mass sits) rather than exact strokes, which is what makes
// two icons easy to confuse at a glance.
async function mask(svg){const img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sized(svg,N));await img.decode();
  const c=document.createElement("canvas");c.width=c.height=N;const x=c.getContext("2d");x.drawImage(img,0,0,N,N);const a=x.getImageData(0,0,N,N).data;
  let m=new Float32Array(N*N);for(let i=0;i<N*N;i++)m[i]=a[i*4+3]/255;
  for(let pass=0;pass<2;pass++){const t=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x2=0;x2<N;x2++){let s=0,k=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const yy=y+dy,xx=x2+dx;if(yy>=0&&yy<N&&xx>=0&&xx<N){s+=m[yy*N+xx];k++}}t[y*N+x2]=s/k}m=t}
  let mean=0;for(const v of m)mean+=v;mean/=m.length;let n2=0;for(let i=0;i<m.length;i++){m[i]-=mean;n2+=m[i]*m[i]}n2=Math.sqrt(n2)||1;for(let i=0;i<m.length;i++)m[i]/=n2;return m}
const iou=(a,b)=>{let s=0;for(let k=0;k<a.length;k++)s+=a[k]*b[k];return s};
const r1=(v)=>Math.round(v*100)/100;
(async()=>{
  const corpusM=[];for(const c of CORPUS){try{if(/viewBox="0 0 24 24"/.test(c.svg))corpusM.push({id:c.id,svg:c.svg,m:await mask(c.svg)})}catch(e){}}
  const res=[];
  for(const it of ITEMS){
    const r={id:it.id,findings:[]};const F=(k,m)=>r.findings.push([k,m]);const b=bbox(it.svg);r.elements=b.n;if(it.inkable)r.mainStroke=inkOf(it.svg);
    if(it.line&&b.x0!==undefined){
      // Measured on the stroke centre line; the outer edge is 0.875 further out.
      const e={x0:b.x0,y0:b.y0,x1:b.x1,y1:b.y1};r.box=Object.fromEntries(Object.entries(e).map(([k,v])=>[k,r1(v)]));
      const W=e.x1-e.x0,H=e.y1-e.y0;r.size=[r1(W),r1(H)];r.centre=[r1((e.x0+e.x1)/2),r1((e.y0+e.y1)/2)];
      const lo=1+SW/2,hi=23-SW/2;
      if(e.x0<lo||e.y0<lo||e.x1>hi||e.y1>hi)F("lỗi","mép nét cách mép khung dưới 1 px (tâm nét phải trong 2–22): "+JSON.stringify(r.box));
      else if(e.x0<1.95||e.y0<1.95||e.x1>22.05||e.y1>22.05)F("cảnh báo","tâm nét ra ngoài vùng vẽ 2–22: "+JSON.stringify(r.box));
      if(Math.max(W,H)<14)F("cảnh báo","cạnh dài nhất "+r1(Math.max(W,H))+" < 14: icon trông nhỏ");
      if(Math.min(W,H)<9)F("cảnh báo","dẹt: cạnh ngắn "+r1(Math.min(W,H))+"; kéo cao phần đứng hoặc dùng keyline ngang");
      if(Math.abs(r.centre[0]-12)>0.75)F("cảnh báo","tâm ngang lệch "+r1(r.centre[0]-12));
      if(Math.abs(r.centre[1]-12)>1.5&&e.y1<19.5)F("cảnh báo","tâm dọc lệch "+r1(r.centre[1]-12)+" mà không đứng trên đường đất/nước (y ≥ 19.5)");
      if(b.n>8)F("lỗi",b.n+" phần tử: quá dày cho 16 px");else if(b.n>7)F("cảnh báo",b.n+" phần tử: xem kỹ ở 16 px");
      if(corpusM.length){const m=await mask(it.svg);r.similar=corpusM.filter(c=>c.id!==it.id).map(c=>({id:c.id,svg:c.svg,s:r1(iou(m,c.m))})).sort((a,b)=>b.s-a.s).slice(0,4);
        const top=r.similar[0];if(top&&top.s>=${nguong})F("cảnh báo","giống "+top.id+" ("+top.s+"): đặt cạnh nhau xem có nhầm không");}
    }
    res.push(r);
  }
  const rows=document.getElementById("rows");
  for(const it of ITEMS){const r=res.find(x=>x.id===it.id);const sizes=[16,24,48];
    const all=[...(window.STATIC[it.id]||[]),...r.findings];
    const fl=all.length?all.map(([k,m])=>'<div class="'+(k==="lỗi"?"loi":"canh")+'">'+k+": "+String(m).replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</div>").join(""):'<div class="ok">sạch</div>';
    const meta=it.line&&r.size?"<div>khung "+r.size.join("×")+" · tâm "+r.centre.join(",")+" · "+r.elements+" phần tử</div>":"<div>"+r.elements+" phần tử</div>";
    const big=it.line?'<div class="big">'+KEY+sized(it.svg,96)+"</div>":'<div class="big">'+sized(it.svg,96)+"</div>";
    const lightS=it.line?sizes:[24,48,96],dark=lightS.map(p=>sized(it.svg,p)).join("");
    const sim=r.similar?'<div class="sim">'+r.similar.map(c=>"<div>"+sized(c.svg,48)+'<br><span class="'+(c.s>=${nguong}?"hi":"")+'">'+c.s+"</span> "+c.id+"</div>").join("")+"</div>":"";
    rows.insertAdjacentHTML("beforeend",'<div class="row"><div><div class="id">'+it.id+'</div><div class="f">'+meta+fl+'</div></div><div><div class="sz">'+lightS.map(p=>sized(it.svg,p)).join("")+'</div><div class="sz dark">'+dark+'</div></div><div class="px"><div><canvas width="16" height="16"></canvas>16 px thật ×4</div><div><canvas width="48" height="48"></canvas>nheo mắt</div><div><canvas width="48" height="48"></canvas>đen trắng</div></div>'+big+sim+"</div>");
    const cvs=rows.lastElementChild.querySelectorAll(".px canvas");
    const img=async(px)=>{const im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sized(it.svg,px));await im.decode();return im};
    cvs[0].getContext("2d").drawImage(await img(16),0,0,16,16);
    // squint: what survives when detail is gone; grey: whether light and dark alone separate the subject
    const im48=await img(48);
    for(const [k,flt] of [[1,"blur(1.4px)"],[2,"grayscale(1)"]]){const x=cvs[k].getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,48,48);x.filter=flt;x.drawImage(im48,0,0,48,48);x.filter="none"}}
  document.getElementById("out").textContent=JSON.stringify(res.map(({similar,...r})=>({...r,similar:similar&&similar.map(({id,s})=>({id,s}))})));
  document.title="done";
})();
</script>`;
const staticFindings = Object.fromEntries(items.map((x) => [x.id, x.findings]));
mkdirSync(out, { recursive: true });
const html = join(out, "soi.html");
writeFileSync(html, page.replace("<script>\n", `<script>\nwindow.STATIC=${JSON.stringify(staticFindings).replace(/<\//g, "<\\/")};\n`));

const chrome = process.env.CHROME || [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find(existsSync);
if (!chrome) { console.error("không tìm thấy Chrome/Chromium; đặt biến CHROME. Đã ghi " + html); process.exit(1); }
const base = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=20000", "--no-first-run", "--no-default-browser-check"];
const dom = execFileSync(chrome, [...base, "--dump-dom", pathToFileURL(html).href], { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }).toString();
const raw = dom.match(/<pre id="out"[^>]*>([\s\S]*?)<\/pre>/)?.[1];
if (!raw) { console.error("trang đo không chạy xong; mở " + html + " trong trình duyệt để xem lỗi"); process.exit(1); }
const unesc = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const measured = JSON.parse(unesc(raw));
const report = items.map((it) => {
  const m = measured.find((x) => x.id === it.id) || {};
  return { id: it.id, path: it.path, viewBox: it.viewBox, line: it.line, kind: it.kind, colours: it.colours, commands: it.commands, ...m, findings: [...it.findings, ...(m.findings || [])] };
});
batchStroke(report);
writeFileSync(join(out, "soi.json"), JSON.stringify(report, null, 2));
const height = 60 + items.reduce((h, x) => h + (x.line ? 160 : 260), 0);
execFileSync(chrome, [...base, `--window-size=1220,${Math.min(height, 16000)}`, `--screenshot=${join(out, "soi.png")}`, pathToFileURL(html).href], { stdio: "ignore" });

let errs = 0, warns = 0;
for (const r of report) {
  const e = r.findings.filter((f) => f[0] === "lỗi"), w = r.findings.filter((f) => f[0] !== "lỗi");
  errs += e.length; warns += w.length;
  const tag = e.length ? "✗" : w.length ? "△" : "✓";
  console.log(`${tag} ${r.id}${r.size ? `  khung ${r.size.join("×")} tâm ${r.centre.join(",")} ${r.elements} phần tử` : ""}`);
  for (const [k, m] of r.findings) console.log(`    ${k}: ${m}`);
}
for (const line of spreads) console.log(`\n${line}`);
console.log(`\n${report.length} tạo tác · ${errs} lỗi · ${warns} cảnh báo\n→ ${join(out, "soi.png")}\n→ ${join(out, "soi.json")}`);
if (height > 16000) console.log("(ảnh bị cắt ở 16000 px; chia nhỏ đợt soi nếu cần xem hết)");
process.exit(errs ? 1 : 0);
