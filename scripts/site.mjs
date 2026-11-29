// Builds the website into _site/: Home, Docs, one page per logo, and a shadcn registry.
//   npm run site   (after `npm run build`)
// Pages are plain HTML written here, so every logo page works without JavaScript and
// can be indexed. On macOS, brand tiles also get 128 px thumbnails (sips).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { componentName, componentSource } from "../bin/component.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "_site");
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const SITE = "https://rinnguyens.github.io/vnlogos/";
const REPO = "https://github.com/RinNguyens/vnlogos";
const CDN = `https://cdn.jsdelivr.net/npm/vnlogos@${pkg.version}`;
const { brands, banks, dishes } = meta;
const REGION = { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" };

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ["styles.css", "pro.css", "app.js", "home.js", "logo.js", "docs.js"]) cpSync(join(root, "site", f), join(out, f));
cpSync(join(root, "site/assets"), join(out, "assets"), { recursive: true });
cpSync(join(root, "site/assets/favicon.ico"), join(out, "favicon.ico"));
cpSync(join(root, "logos"), join(out, "logos"), { recursive: true });
cpSync(join(root, "site/pro/img"), join(out, "pro/img"), { recursive: true });
writeFileSync(join(out, "meta.json"), JSON.stringify(meta));
writeFileSync(join(out, ".nojekyll"), "");

// Grid thumbnails.
mkdirSync(join(out, "thumbs/brands"), { recursive: true });
let sips = true;
try { execFileSync("sips", ["--help"], { stdio: "ignore" }); } catch { sips = false; }
for (const b of brands) {
  const src = join(root, "logos", b.logo.file), dest = join(out, "thumbs/brands", `${b.id}.png`);
  sips ? execFileSync("sips", ["-Z", "128", src, "--out", dest], { stdio: "ignore" }) : cpSync(src, dest);
}

// ---------- Helpers ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const kb = (n) => (n < 1024 ? `${n} B` : `${Math.round(n / 1024)} KB`);
const stamp = (f) => createHash("sha1").update(readFileSync(join(out, f))).digest("hex").slice(0, 8);
const icon = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
  out: '<svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
};
const code = (text, lang = "js") => `<pre data-lang="${lang}"><code>${esc(text)}</code></pre>`;
const blk = (title, text, lang, extra = "") =>
  `<div class="blk"><div class="blk-head"><span>${esc(title)}</span><button class="ibtn" type="button" data-copy="@pre" aria-label="Copy ${esc(title)}">${icon.copy}</button></div>${lang ? code(text, lang) : `<pre><code>${esc(text)}</code></pre>`}${extra}</div>`;

const bankFiles = banks.reduce((n, b) => n + Object.keys(b.logos).length, 0);
const TOTAL = brands.length + bankFiles + dishes.length * 2; // files
const COUNT = brands.length + banks.length; // bank and brand logos
const ALL = COUNT + dishes.length; // everything in the grid
const categories = [...new Set(brands.map((b) => b.category))];

// ---------- Layout ----------
function page({ rootPath, title, description, active, body, scripts = [], styles = [], lang = "en", image = "assets/xu-512.png", canonical }) {
  const R = rootPath;
  const v = (f) => `${R}${f}?v=${stamp(f)}`;
  return `<!doctype html>
<html lang="${lang}" data-root="${R}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${canonical}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#120d0a">
<link rel="icon" href="${R}assets/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="${R}assets/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="${R}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${v("styles.css")}">
${styles.map((s) => `<link rel="stylesheet" href="${v(s)}">`).join("\n")}
<script>try{var t=localStorage.getItem("vn-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="top-in">
  <a class="brand" href="${R}./" aria-label="vnlogos home"><img src="${R}assets/favicon-32.png" srcset="${R}assets/xu-512.png 4x" alt="" width="28" height="28"><span class="word">vn<span>logos</span></span></a>
  <nav class="nav" aria-label="Main">
    <a href="${R}./#logos"${active === "logos" ? ' aria-current="page"' : ""}>Logos</a>
    <a href="${R}docs/"${active === "docs" ? ' aria-current="page"' : ""}>Docs</a>
    <a href="${R}pro/"${active === "pro" ? ' aria-current="page"' : ""}>Pro</a>
  </nav>
  <div class="top-end">
    <button class="kbtn" type="button" data-palette aria-label="Search logos">${icon.search.replace("<svg", '<svg width="15" height="15"')}<span>Search logos</span><kbd><span data-mod>⌘</span>K</kbd></button>
    <button class="ibtn theme" type="button" aria-label="Switch to light theme">
      <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
      <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
    <a class="gh" href="${REPO}" aria-label="Star vnlogos on GitHub">${icon.gh}<span>Star on GitHub</span><svg class="gh-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z"/></svg></a>
  </div>
</div></header>
${body}
<footer class="frame cross foot">
  <span>Logos are trademarks of their owners. Code and data are MIT. Mascot: Xu.</span>
  <nav aria-label="Footer">
    <a href="${R}docs/">Docs</a>
    <a href="${R}pro/">Pro</a>
    <a href="https://www.npmjs.com/package/vnlogos">npm</a>
    <a href="${REPO}">GitHub</a>
    <a href="${REPO}/issues/new?template=add-logo.yml">Suggest a logo</a>
    <a href="${REPO}/blob/main/TRADEMARKS.md">Trademarks</a>
  </nav>
</footer>
<script src="${v("data.js")}"></script>
<script src="${v("app.js")}"></script>
${scripts.map((s) => `<script src="${v(s)}"></script>`).join("\n")}
</body>
</html>
`;
}

// ---------- Shared pieces ----------
/** One-colour drawing of a bank logo: its mask file (or colour file) as a CSS mask. */
function mask(e, R, cls = "mask") {
  if (!e.oneColour) return "";
  const f = e.logos.mono || e.logos.color, c = e.logos.color;
  return `<span class="${cls}" aria-hidden="true" style="--m:url('${R}logos/${f.file}');aspect-ratio:${c.width} / ${c.height}"></span>`;
}
function cardArt(kind, e, R) {
  if (kind === "dish") return `<img class="dish" src="${R}logos/${e.logos.icon.file}" alt="" width="76" height="76" loading="lazy" style="background:${e.background}">`;
  if (kind === "brand") return `<img class="sq" src="${R}thumbs/brands/${e.id}.png" alt="" width="58" height="58" loading="lazy" style="background:${e.background}">`;
  const f = e.logos.color;
  return `<span class="plate${e.oneColour ? " can-mono" : ""}">${f ? `<img src="${R}logos/${f.file}" alt="" loading="lazy">${mask(e, R)}` : `<b>${esc(e.name)}</b>`}</span>`;
}
const cardGroup = (kind, e) => (kind === "bank" ? "Banks" : kind === "dish" ? "Dishes" : e.category);
const cardTag = (kind, e) => (kind === "bank" ? "BANK" : kind === "dish" ? { bac: "BẮC", trung: "TRUNG", nam: "NAM" }[e.region] : e.mccs[0]);
const card = (kind, e, R) => `<a class="card" href="${R}logo/${e.id}/" data-kind="${kind}" data-cat="${esc(cardGroup(kind, e))}">
  <span class="stage">${cardArt(kind, e, R)}</span>${icon.out}
  <span class="meta"><span>${esc(e.name)}</span><small>${cardTag(kind, e)}</small></span></a>`;

// ---------- data.js (search on every page) ----------
const data = {
  version: pkg.version,
  brands: brands.map((b) => ({ id: b.id, name: b.name, category: b.category, mccs: b.mccs, aliases: b.aliases, background: b.background })),
  banks: banks.map((b) => ({ id: b.id, name: b.name, hex: b.color, color: b.logos.color?.file ?? null, mono: b.logos.mono?.file ?? null })),
  dishes: dishes.map((d) => ({ id: d.id, name: d.name, english: d.english, place: d.place, region: d.region, background: d.background, icon: d.logos.icon.file })),
};
writeFileSync(join(out, "data.js"), `window.VN_DATA=${JSON.stringify(data)};\n`);

// ---------- Home ----------
{
  const R = "";
  const { matchBrand } = await import("../dist/index.js");
  const pick = (ids) => ids.map((id) => brands.find((b) => b.id === id)).filter(Boolean);

  // Mặt trống đồng: a Đông Sơn drum face, drawn here (14-point star, ring bands).
  function drum() {
    const C = 300, P = (r, deg) => { const a = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)].map((v) => +v.toFixed(2)); };
    const ring = (r, o = 0.5, w = 1) => `<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}" opacity="${o}"/>`;
    let s = `<svg class="drum-svg" viewBox="0 0 600 600" aria-hidden="true" focusable="false">`;
    s += `<defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="currentColor" stop-opacity=".35"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>`;
    s += `<circle cx="${C}" cy="${C}" r="140" fill="url(#sun)"/>`;
    // 14-point star with hatched wedges between the rays.
    const star = [];
    for (let i = 0; i < 28; i++) star.push(P(i % 2 ? 24 : 88, i * (360 / 28)).join(","));
    s += `<polygon points="${star.join(" ")}" fill="currentColor" opacity=".92"/>`;
    for (let i = 0; i < 14; i++) {
      const mid = i * (360 / 14) + 360 / 28;
      for (const r of [44, 56, 68]) { const [a, b] = [P(r, mid - 4), P(r, mid + 4)]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="1.2" opacity=".55"/>`; }
    }
    s += `<circle cx="${C}" cy="${C}" r="9" fill="var(--bg)"/>` + ring(98, .6);
    // Band: lozenges.
    for (let d = 0; d < 360; d += 15) { const [x, y] = P(110, d); s += `<rect x="${x - 3.2}" y="${y - 3.2}" width="6.4" height="6.4" transform="rotate(${d + 45} ${x} ${y})" fill="currentColor" opacity=".55"/>`; }
    s += ring(122, .55);
    s += ring(182, .4);
    // Band: comb ticks.
    for (let d = 0; d < 360; d += 3) { const [a, b] = [P(186, d), P(200, d)]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="1" opacity=".45"/>`; }
    s += ring(204, .5);
    s += ring(262, .4);
    // Band: tangent circles with a dot.
    for (let d = 0; d < 360; d += 9) { const [x, y] = P(276, d); s += `<circle cx="${x}" cy="${y}" r="5.6" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"/><circle cx="${x}" cy="${y}" r="1.6" fill="currentColor" opacity=".6"/>`; }
    s += ring(290, .45) + ring(297, .3);
    return s + `</svg>`;
  }
  const orbit = (list, r, cls) => list.map((b, i) => {
    const a = (i / list.length) * 2 * Math.PI - Math.PI / 2;
    const x = (50 + (r * Math.cos(a)) / 6).toFixed(2), y = (50 + (r * Math.sin(a)) / 6).toFixed(2);
    return `<a class="t" href="logo/${b.id}/" tabindex="-1" style="left:${x}%;top:${y}%" title="${esc(b.name)}"><img src="thumbs/brands/${b.id}.png" alt="" width="52" height="52" style="background:${b.background}"></a>`;
  }).join("");
  const inner = pick(["highlands", "gs25", "grab", "phuc-long", "shopee", "banh-mi-huynh-hoa"]);
  const outer = pick(["pho-thin", "circle-k", "the-coffee-house", "vietnam-airlines", "katinat", "be", "winmart", "pizza-4ps", "cgv", "petrolimex", "mixue", "lotteria"]);
  if (outer.length < 10) for (const b of brands) if (outer.length < 12 && !outer.includes(b) && !inner.includes(b)) outer.push(b);

  // A card statement, as banks print it. Every line must match through matchBrand().
  const lines = [
    ["02/11", "POS GS25 NGUYEN TRAI Q1", 45000],
    ["04/11", "HIGHLANDS COFFEE BEN THANH", 59000],
    ["07/11", "GRAB* A-5XKQ2 HCMC", 87000],
    ["11/11", "SHOPEEPAY*SHOPEE VN", 249000],
    ["15/11", "PHUC LONG LE LOI", 65000],
    ["19/11", "BANH MI HUYNH HOA Q1", 68000],
    ["22/11", "PETROLIMEX CHXD SO 12", 100000],
    ["26/11", "CGV VINCOM DONG KHOI", 190000],
  ].map(([d, text, amount]) => ({ d, text, amount, brand: matchBrand(text) })).filter((l) => l.brand);
  if (lines.length < 6) throw new Error("statement lines no longer match their brands");
  const vnd = (n) => `${n.toLocaleString("vi-VN")} ₫`;
  const total = lines.reduce((n, l) => n + l.amount, 0);
  const vcb = banks.find((b) => b.id === "vcb");
  const receipt = `<div class="receipt" aria-label="Sample card statement">
    <div class="rc-head"><span class="rc-bank"><img src="logos/${vcb.logos.color.file}" alt="Vietcombank" height="22"></span><span>SAO KÊ THẺ · 11/2026<br><b>VISA •••• 2048</b></span></div>
    <ol class="rc-lines">${lines.map((l) => `<li><span class="rc-d">${l.d}</span><a class="rc-m" href="logo/${l.brand.id}/"><img src="thumbs/brands/${l.brand.id}.png" alt="" width="26" height="26" style="background:${l.brand.background}"><span><span class="rc-raw">${esc(l.text)}</span><small>${esc(l.brand.name)} · MCC ${l.brand.mccs[0]}</small></span></a><span class="rc-a">${vnd(l.amount)}</span></li>`).join("")}</ol>
    <div class="rc-total"><span>TỔNG CỘNG</span><b>${vnd(total)}</b></div>
    <label class="rc-try"><span>Try a line</span><input id="match-in" type="text" value="KFC VINCOM THU DUC" autocomplete="off" spellcheck="false"></label>
    <div class="match-out" id="match-out" aria-live="polite"></div>
  </div>`;

  const tag = (kind, e) => kind === "brand"
    ? `<a class="tag" href="logo/${e.id}/"><img class="sq" src="thumbs/brands/${e.id}.png" alt="" width="28" height="28" loading="lazy">${esc(e.name)}</a>`
    : `<a class="tag" href="logo/${e.id}/"><span class="plate"><img src="logos/${e.logos.color.file}" alt="" loading="lazy"></span>${esc(e.name)}</a>`;
  const rail = (list, rev, t) => {
    const items = list.join("");
    return `<div class="rail${rev ? " rev" : ""}" style="--t:${t}s"><div class="rail-in">${items}</div><div class="rail-in" aria-hidden="true">${items.replace(/<a /g, '<a tabindex="-1" ')}</div></div>`;
  };
  const bankRail = banks.filter((b) => b.logos.color).slice(0, 18).map((b) => tag("bank", b));
  const brandRail = brands.slice(0, 40).filter((_, i) => i % 2 === 0).map((b) => tag("brand", b));

  const counts = new Map(categories.map((c) => [c, brands.filter((b) => b.category === c).length]));
  const chips = [["all", "All", ALL], ["Banks", "Banks", banks.length], ...categories.map((c) => [c, c, counts.get(c)]), ["Dishes", "Món ăn · Dishes", dishes.length]]
    .map(([k, label, n], i) => `<button class="chip" type="button" data-cat="${esc(k)}" aria-pressed="${i === 0}">${esc(label)} <small>${n}</small></button>`).join("");

  const sample = banks.find((b) => b.id === "hsbc");
  const body = `<main id="main" class="frame">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy" data-enter>
      <span class="pill"><i></i>Made in Việt Nam · ${COUNT} logos · MIT</span>
      <h1 id="hero-title">Every logo on a Vietnamese card statement</h1>
      <p class="viet" lang="vi">Logo ngân hàng &amp; thương hiệu Việt</p>
      <p class="sub">${banks.length} banks and ${brands.length} merchant brands, from Vietcombank to the bánh mì stall, with their colours, statement spellings and MCCs. Download a file, or add a React component with one command.</p>
      <form class="find" role="search" action="#logos" id="hero-find"><label class="sr-only" for="hero-q">Search logos</label>${icon.search}
        <input id="hero-q" type="search" placeholder="vietcombank, phở, 5812…" autocomplete="off" spellcheck="false"><button type="submit">Search</button></form>
      <div class="cmd"><code>$ npx vnlogos add <b>vcb</b></code><button class="ibtn" type="button" data-copy="npx vnlogos add vcb" data-copy-label="Copied the command" aria-label="Copy the command">${icon.copy}</button><a class="hero-more" href="docs/">Docs ${icon.arrow}</a></div>
    </div>
    <div class="drum" aria-hidden="true">
      ${drum()}
      <div class="orbit o1">${orbit(inner, 150)}</div>
      <div class="orbit o2">${orbit(outer.slice(0, 12), 233)}</div>
    </div>
  </section>

  <section class="strip" aria-label="Logos in the library">
    <p>From the bank that issues the card to the bánh mì stall that charges it</p>
    ${rail(bankRail, false, 70)}
    ${rail(brandRail, true, 80)}
  </section>

  <section class="cross sec statement" aria-labelledby="st-title">
    <div class="st-copy">
      <span class="eyebrow" lang="vi">Sao kê · the statement</span>
      <h2 id="st-title">Reads the statement your bank prints</h2>
      <p class="lead">Banks print merchant names in capitals, without accents, with a terminal code tacked on. <code>matchBrand()</code> finds the brand anyway, and every brand comes with its logo, colours and MCC.</p>
      ${blk("statement.ts", `import { matchBrand } from "vnlogos";\n\nmatchBrand("POS GS25 NGUYEN TRAI Q1");\n// → { id: "gs25", name: "GS25", mccs: ["5499"], … }\n\nmatchBrand("Bánh mì Huỳnh Hoa")?.id;\n// → "banh-mi-huynh-hoa"`, "js")}
    </div>
    ${receipt}
  </section>

  <section class="cross sec" id="logos" aria-labelledby="logos-title">
    <div class="sec-head"><div><span class="eyebrow" lang="vi">Tra cứu · browse</span><h2 id="logos-title">Browse ${ALL} logos</h2>
      <p class="lead">Search by name, by how it is written on a statement, or by MCC. Open a logo for its colours, files and code.</p></div></div>
    <div class="bar">
      <label class="find"><span class="sr-only">Search logos</span>${icon.search}<input id="q" type="search" placeholder="Search ${ALL} logos…" autocomplete="off" spellcheck="false"><kbd>/</kbd></label>
      <div class="seg" role="group" aria-label="Logo colour"><button type="button" data-mode="color" aria-pressed="true">Color</button><button type="button" data-mode="mono" aria-pressed="false">Mono</button></div>
      <span class="count" id="count" aria-live="polite">${ALL} logos</span>
    </div>
    <div class="chips cats" role="group" aria-label="Filter by category">${chips}</div>
    <div class="grid" id="grid">${banks.map((b) => card("bank", b, R)).join("")}${brands.map((b) => card("brand", b, R)).join("")}${dishes.map((d) => card("dish", d, R)).join("")}
      <p class="empty" id="empty" hidden>No logo matches that yet. <a href="${REPO}/issues/new?template=add-logo.yml">Suggest it</a>.</p></div>
  </section>

  <section class="cross sec" id="dishes" aria-labelledby="dishes-title">
    <div class="sec-head"><div><span class="eyebrow" lang="vi">Món ăn · dishes</span><h2 id="dishes-title">${dishes.length} dishes, north to south</h2>
      <p class="lead">Phở to cà phê sữa đá, drawn for vnlogos. Each dish has an icon on a clear ground and a round seal with its name and hometown, both SVG.</p></div></div>
    <div class="regions">${Object.entries(REGION).map(([k, label]) => `<div class="region"><h3 lang="vi">${label}</h3><div class="seals">${dishes.filter((d) => d.region === k).map((d) => `<a href="logo/${d.id}/" title="${esc(d.name)} · ${esc(d.place)}"><img src="logos/${d.logos.seal.file}" alt="${esc(d.name)}" width="96" height="96" loading="lazy"></a>`).join("")}</div></div>`).join("")}</div>
    ${blk("dish.tsx", `import { DishLogo } from "vnlogos/react";\n\n<DishLogo dish="pho-bo" size={48} tile />\n<DishLogo dish="bun-bo-hue" variant="seal" size={96} />`, "js")}
  </section>

  <section class="cross sec" aria-labelledby="ways-title">
    <div class="sec-head"><div><span class="eyebrow" lang="vi">Cách dùng · use it</span><h2 id="ways-title">One logo, every way you ship it</h2>
      <p class="lead">Write a component into your project, import from the package, or link the file from a CDN.</p></div></div>
    <div class="ways">
      <div class="box">
        <div class="term"><span class="dim">$</span> npx vnlogos add vcb highlands<br><span class="ok">✓</span> components/logos/vcb.tsx<br><span class="ok">✓</span> components/logos/highlands.tsx</div>
        <h3>Add it as a component</h3><p>One file per logo, the image inside it. Yours to edit, nothing to keep updated. Works with npx, pnpm dlx, yarn dlx and bunx.</p>
      </div>
      <div class="box">
        <div class="duo"><span class="plate"><img src="logos/${sample.logos.color.file}" alt="HSBC logo in colour"></span><span class="plate dark" role="img" aria-label="HSBC logo in one colour">${mask(sample, "")}</span></div>
        <h3>Colour or mono</h3><p>Bank wordmarks as published, or drawn in any one colour, the way a card prints them.</p>
      </div>
      <div class="box">
        ${blk("app.tsx", `import { BrandTile } from "vnlogos/react";\n\n<BrandTile brand="gs25" size={44} />`, "js")}
        <h3>Or use the package</h3><p>Typed data, PNG and SVG files, data URIs and React components. No dependencies.</p>
      </div>
    </div>
  </section>
</main>`;
  writeFileSync(join(out, "index.html"), page({
    rootPath: R, active: "logos", canonical: "",
    title: "vnlogos · Vietnamese bank and brand logos for developers",
    description: `${COUNT} logos of ${banks.length} Vietnamese banks and ${brands.length} merchant brands, with colours, statement spellings and MCCs. Add one with npx vnlogos add.`,
    body, scripts: ["home.js"],
  }));
}

// ---------- Logo pages ----------
const all = [...banks.map((e) => ({ kind: "bank", e })), ...brands.map((e) => ({ kind: "brand", e }))];
for (const { kind, e } of all) {
  const R = "../../";
  const dir = join(out, "logo", e.id);
  mkdirSync(dir, { recursive: true });
  const name = componentName(e.id);
  const color = kind === "bank" ? e.logos.color : e.logo;
  const mono = kind === "bank" ? e.logos.mono : null;
  const files = [color && ["Colour", color], mono && ["Mask", mono]].filter(Boolean);
  const group = kind === "bank" ? "Banks" : e.category;
  const host = kind === "bank" ? new URL(e.cardsUrl).host.replace(/^www\./, "") : "";

  const desc = kind === "bank"
    ? `${e.name} is one of ${banks.length} banks in vnlogos that issue credit cards in Vietnam. ${color ? `Its wordmark comes as ${color.format.toUpperCase()}${e.oneColour ? " and draws in any one colour" : ""}, ready to copy, download, or add to a React app as a component.` : "There is no logo file for it yet; the package prints the name instead."}`
    : `${e.name} shows up on Vietnamese card statements under ${e.category.toLowerCase()}, usually with MCC ${e.mccs.join(" or ")}. Its logo is a ${color.width} px square tile on the brand colour, ready to copy, download, or add to a React app as a component.`;

  const variants = kind === "brand"
    ? `<button type="button" data-variant="color" aria-pressed="true">Tile</button><button type="button" data-variant="mono" aria-pressed="false">Mono</button>`
    : color ? `<button type="button" data-variant="color" aria-pressed="true">Colour</button>${e.oneColour ? `<button type="button" data-variant="mono" aria-pressed="false">Mono</button>` : ""}` : "";
  const art = !color
    ? `<span class="none">${esc(e.name)}</span>`
    : kind === "brand"
      ? `<img class="sq" id="art" src="${R}logos/${color.file}" alt="${esc(e.name)} logo" width="190" height="190">`
      : `<img class="wm" id="art" src="${R}logos/${color.file}" alt="${esc(e.name)} logo">${mask(e, R, "mask wm-mask")}`;
  const brandBg = kind === "brand" ? e.background : e.color;

  const swatch = (label, hex) => `<button class="swatch" type="button" data-copy="${hex}" data-copy-label="Copied ${hex}" aria-label="Copy ${label} ${hex}"><i style="background:${hex}"></i>${hex}</button>`;
  const facts = kind === "brand" ? [
    ["Brand colour", swatch("brand colour", e.background)],
    ["Mark colour", swatch("mark colour", e.foreground)],
    ["Category", `<a class="mini" href="${R}./#logos" data-goto-cat="${esc(e.category)}">${esc(e.category)}</a>`],
    ["MCC", e.mccs.map((m) => `<span class="mini">${m}</span>`).join("")],
    ...(e.aliases.length ? [["On statements", e.aliases.slice(0, 4).map((a) => `<span class="mini">${esc(a)}</span>`).join("")]] : []),
    ["File", `PNG · ${color.width}×${color.height} · ${kb(color.bytes)}`],
  ] : [
    ["Brand colour", swatch("brand colour", e.color)],
    ["Accent", swatch("accent colour", e.accent)],
    ["Category", `<a class="mini" href="${R}./#logos" data-goto-cat="Banks">Banks</a>`],
    ["Files", files.length ? files.map(([v, f]) => `${v} ${f.format.toUpperCase()}`).join(" · ") : "None yet"],
    ["One colour", e.oneColour ? "Yes, as a CSS mask" : color ? "No, the file has a solid box" : "None yet"],
    ["Credit cards", `<a href="${esc(e.cardsUrl)}" rel="noopener">${esc(host)} ${icon.ext}</a>`],
  ];

  const usage = kind === "brand"
    ? `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} size={40} />\n<${name} size={24} radius={6} />`
    : `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} height={24} />${e.oneColour ? `\n<${name} variant="mono" tint="#ffffff" />` : ""}`;
  const pkgUse = kind === "brand"
    ? `import { getBrand } from "vnlogos";\nimport { BrandTile } from "vnlogos/react";\nimport { brand${name.replace(/^Logo|Logo$/g, "")} } from "vnlogos/inline";\n\ngetBrand("${e.id}");\n<BrandTile brand="${e.id}" size={44} />`
    : `import { getBank } from "vnlogos";\nimport { BankLogo } from "vnlogos/react";\nimport logo from "vnlogos/${color ? color.file : `banks/${e.id}.png`}";\n\ngetBank("${e.id}");\n<BankLogo bank="${e.id}" height={24} />`;
  const html = color
    ? `<img src="${CDN}/logos/${color.file}"\n     ${kind === "brand" ? 'width="44" height="44"' : 'height="24"'} alt="${e.name}">`
    : "";

  const related = (kind === "bank" ? banks.filter((b) => b.id !== e.id && b.logos.color).slice(0, 12).map((b) => card("bank", b, R))
    : brands.filter((b) => b.category === e.category && b.id !== e.id).concat(brands.filter((b) => b.category !== e.category && b.mccs.some((m) => e.mccs.includes(m))))
      .slice(0, 12).map((b) => card("brand", b, R))).join("");

  const body = `<main id="main" class="frame">
  <div class="page-head">
    <nav class="crumbs" aria-label="Breadcrumb"><a class="back" href="${R}./#logos">${icon.back} Back</a><a href="${R}./#logos">Logos</a>/<a href="${R}./#logos" data-goto-cat="${esc(group)}">${esc(group)}</a>/<b>${esc(e.name)}</b></nav>
    <h1>${esc(e.name)} logo</h1>
    <p>${esc(desc)}</p>
  </div>
  <section class="show" aria-label="Preview and details" style="--brand:${brandBg}">
    <div class="viewer">
      <div class="canvas" id="canvas" data-bg="light">${art}
        ${color ? `<div class="canvas-tools"><button class="ibtn" type="button" data-copy="${CDN}/logos/${color.file}" data-copy-label="Copied the CDN link" aria-label="Copy CDN link">${icon.link}</button><a class="ibtn" id="dl" href="${R}logos/${color.file}" download aria-label="Download">${icon.down}</a></div>` : ""}
      </div>
      <div class="viewer-foot">
        <div class="seg" role="group" aria-label="Variant">${variants}</div>
        <div class="dots" role="group" aria-label="Background">
          <button type="button" data-bg="light" aria-pressed="true" aria-label="White background"></button>
          <button type="button" data-bg="dark" aria-pressed="false" aria-label="Black background"></button>
          <button type="button" data-bg="grid" aria-pressed="false" aria-label="Checkered background"></button>
          <button type="button" data-bg="brand" aria-pressed="false" aria-label="Brand colour background" style="background:${brandBg}"></button>
        </div>
      </div>
    </div>
    <div>
      <div class="facts">${facts.map(([k, v]) => `<div class="fact"><span>${k}</span><span class="val">${v}</span></div>`).join("")}</div>
      <div class="side-cta"><img src="${R}assets/favicon-32.png" srcset="${R}assets/xu-512.png 4x" alt="" width="46" height="46"><p><b>Missing a logo?</b>Suggest a bank or brand and we will add it. <a href="${REPO}/issues/new?template=add-logo.yml">Open an issue</a></p></div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="use-title">
    <h2 id="use-title">Use the ${esc(e.name)} logo</h2>
    <p class="lead" style="margin-bottom:22px">${color ? `Add it as a component, import it from the package, or link the file.` : `There is no file yet. The package components print the name until one is added.`}</p>
    ${color ? `<div class="use">
      <div class="col">
        ${blk("CLI", `npx vnlogos add ${e.id}`)}
        <p class="blk-note">Writes <code>components/logos/${e.id}.${"tsx"}</code> with the logo inside (<code>.jsx</code> without a tsconfig). Also <code>pnpm dlx</code>, <code>yarn dlx</code>, <code>bunx</code>.</p>
        ${blk("React", usage, "js")}
        ${blk("shadcn", `npx shadcn@latest add ${SITE}r/${e.id}.json`)}
      </div>
      <div class="col">
        ${blk("npm package", pkgUse, "js")}
        ${blk("HTML · CDN", html, "js")}
        <div class="downloads">${files.map(([v, f]) => `<a class="btn" href="${R}logos/${f.file}" download>${icon.down} ${v} ${f.format.toUpperCase()}</a>`).join("")}<a class="btn" href="${R}docs/">Read the docs ${icon.arrow}</a></div>
      </div>
    </div>` : `<a class="btn" href="${REPO}/issues/new?template=add-logo.yml">Send an official file</a>`}
  </section>

  ${related ? `<section class="cross sec" aria-labelledby="rel-title"><div class="sec-head"><h2 id="rel-title">${kind === "bank" ? "Other banks" : "Related logos"}</h2></div><div class="grid">${related}</div>
    <p class="tm">${esc(e.name)} and its logo are trademarks of their owner. vnlogos is not affiliated with or endorsed by ${esc(e.name)}; the logo is here to identify ${kind === "bank" ? "the bank" : "the brand"}. Follow the owner's brand guidelines. Own this brand and want it changed or removed? <a href="${REPO}/issues/new?template=removal.yml">Tell us</a>.</p></section>` : ""}
</main>`;
  writeFileSync(join(dir, "index.html"), page({
    rootPath: R, active: "logos", canonical: `logo/${e.id}/`,
    title: `${e.name} logo · PNG, SVG and React · vnlogos`,
    description: desc,
    body, scripts: ["logo.js"],
    image: color ? `logos/${color.file}` : undefined,
  }));

  // shadcn registry item.
  const source = componentSource(e, kind, join(root, "logos"), { ts: true });
  if (source) {
    mkdirSync(join(out, "r"), { recursive: true });
    writeFileSync(join(out, "r", `${e.id}.json`), JSON.stringify({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: e.id, type: "registry:component", title: `${e.name} logo`, description: desc,
      files: [{ path: `logos/${e.id}.tsx`, type: "registry:component", content: source }],
    }));
  }
}

// ---------- Dish pages ----------
for (const e of dishes) {
  const R = "../../";
  const dir = join(out, "logo", e.id);
  mkdirSync(dir, { recursive: true });
  const name = componentName(e.id);
  const { icon: ic, seal } = e.logos;
  const desc = `${e.name} (${e.english}) is a dish from ${e.place}, ${REGION[e.region]}. vnlogos draws it as an icon and a round seal logo, both SVG, ready to download or add to a React app.`;
  const swatch = (label, hex) => `<button class="swatch" type="button" data-copy="${hex}" data-copy-label="Copied ${hex}" aria-label="Copy ${label} ${hex}"><i style="background:${hex}"></i>${hex}</button>`;
  const facts = [
    ["Tên món", `<span lang="vi">${esc(e.name)}</span>`],
    ["English", esc(e.english)],
    ["Region", `<a class="mini" href="${R}./#logos" data-goto-cat="Dishes">${REGION[e.region]}</a> <span class="mini">${esc(e.place)}</span>`],
    ["Tile colour", swatch("tile colour", e.background)],
    ["Seal colour", swatch("seal colour", e.color)],
    ["Files", `Icon SVG · ${kb(ic.bytes)} · Seal SVG · ${kb(seal.bytes)}`],
  ];
  const usage = `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} size={48} tile />\n<${name} variant="seal" size={96} />`;
  const pkgUse = `import { getDish } from "vnlogos";\nimport { DishLogo } from "vnlogos/react";\nimport icon from "vnlogos/${ic.file}";\n\ngetDish("${e.id}");\n<DishLogo dish="${e.id}" size={48} />`;
  const html = `<img src="${CDN}/logos/${ic.file}"\n     width="48" height="48" alt="${e.name}">`;
  const related = dishes.filter((d) => d.region === e.region && d.id !== e.id).map((d) => card("dish", d, R)).join("");
  const body = `<main id="main" class="frame">
  <div class="page-head">
    <nav class="crumbs" aria-label="Breadcrumb"><a class="back" href="${R}./#logos">${icon.back} Back</a><a href="${R}./#logos">Logos</a>/<a href="${R}./#logos" data-goto-cat="Dishes">Dishes</a>/<b>${esc(e.name)}</b></nav>
    <h1 lang="vi">${esc(e.name)}</h1>
    <p lang="vi">${esc(e.description)}</p>
  </div>
  <section class="show" aria-label="Preview and details" style="--brand:${e.background}">
    <div class="viewer">
      <div class="canvas" id="canvas" data-bg="brand"><img class="dish-art" id="art" src="${R}logos/${ic.file}" data-icon="${R}logos/${ic.file}" data-seal="${R}logos/${seal.file}" alt="${esc(e.name)}" width="240" height="240">
        <div class="canvas-tools"><button class="ibtn" type="button" data-copy="${CDN}/logos/${ic.file}" data-copy-label="Copied the CDN link" aria-label="Copy CDN link">${icon.link}</button><a class="ibtn" id="dl" href="${R}logos/${ic.file}" download aria-label="Download">${icon.down}</a></div>
      </div>
      <div class="viewer-foot">
        <div class="seg" role="group" aria-label="Variant"><button type="button" data-variant="icon" aria-pressed="true">Icon</button><button type="button" data-variant="seal" aria-pressed="false">Seal</button></div>
        <div class="dots" role="group" aria-label="Background">
          <button type="button" data-bg="light" aria-pressed="false" aria-label="White background"></button>
          <button type="button" data-bg="dark" aria-pressed="false" aria-label="Black background"></button>
          <button type="button" data-bg="grid" aria-pressed="false" aria-label="Checkered background"></button>
          <button type="button" data-bg="brand" aria-pressed="true" aria-label="Tile colour background" style="background:${e.background}"></button>
        </div>
      </div>
    </div>
    <div>
      <div class="facts">${facts.map(([k, v]) => `<div class="fact"><span>${k}</span><span class="val">${v}</span></div>`).join("")}</div>
      <div class="side-cta"><img src="${R}assets/favicon-32.png" srcset="${R}assets/xu-512.png 4x" alt="" width="46" height="46"><p><b>Missing a dish?</b>Suggest one and we will draw it. <a href="${REPO}/issues/new?template=add-logo.yml">Open an issue</a></p></div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="use-title">
    <h2 id="use-title">Use the ${esc(e.name)} icon</h2>
    <p class="lead" style="margin-bottom:22px">Add it as a component, import it from the package, or link the file.</p>
    <div class="use">
      <div class="col">
        ${blk("CLI", `npx vnlogos add ${e.id}`)}
        <p class="blk-note">Writes <code>components/logos/${e.id}.tsx</code> with the icon and the seal inside (<code>.jsx</code> without a tsconfig).</p>
        ${blk("React", usage, "js")}
        ${blk("shadcn", `npx shadcn@latest add ${SITE}r/${e.id}.json`)}
      </div>
      <div class="col">
        ${blk("npm package", pkgUse, "js")}
        ${blk("HTML · CDN", html, "js")}
        <div class="downloads"><a class="btn" href="${R}logos/${ic.file}" download>${icon.down} Icon SVG</a><a class="btn" href="${R}logos/${seal.file}" download>${icon.down} Seal SVG</a><a class="btn" href="${R}docs/">Read the docs ${icon.arrow}</a></div>
      </div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="rel-title"><div class="sec-head"><h2 id="rel-title" lang="vi">Món ${REGION[e.region].replace("Miền ", "miền ")} khác</h2></div><div class="grid">${related}</div>
    <p class="tm">The dish drawings are original artwork made for vnlogos and are MIT licensed with the code.</p></section>
</main>`;
  writeFileSync(join(dir, "index.html"), page({
    rootPath: R, active: "logos", canonical: `logo/${e.id}/`,
    title: `${e.name} icon and logo · SVG and React · vnlogos`,
    description: desc, body, scripts: ["logo.js"], image: `logos/${seal.file}`,
  }));
  mkdirSync(join(out, "r"), { recursive: true });
  writeFileSync(join(out, "r", `${e.id}.json`), JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: e.id, type: "registry:component", title: `${e.name} icon`, description: desc,
    files: [{ path: `logos/${e.id}.tsx`, type: "registry:component", content: componentSource(e, "dish", join(root, "logos"), { ts: true }) }],
  }));
}

// ---------- Docs ----------
{
  const R = "../";
  const tpl = readFileSync(join(root, "site/docs.html"), "utf8").replace(/\{\{(\w+)\}\}/g, (m, k) => ({
    TOTAL, COUNT, BANKS: banks.length, BRANDS: brands.length, DISHES: dishes.length, VERSION: pkg.version, SITE, REPO, CDN,
  })[k] ?? m);
  // ```lang ... ``` fences in the template become copyable blocks.
  const body = tpl.replace(/<pre class="x" data-title="([^"]+)"(?: data-lang="(\w+)")?>([\s\S]*?)<\/pre>/g,
    (_, title, lang, text) => blk(title, text.replace(/^\n/, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), lang))
    .replace(/<div class="x-tabs">([\s\S]*?)<\/div>/g, (_, inner) => {
      const tabs = [...inner.matchAll(/<pre data-tab="(\w+)">([\s\S]*?)<\/pre>/g)];
      return `<div class="blk" data-tabs><div class="blk-head"><div class="tabs" role="tablist" aria-label="Package manager"></div><button class="ibtn" type="button" data-copy="@pre" aria-label="Copy">${icon.copy}</button></div>${tabs.map(([, t, txt], i) => `<pre data-tab="${t}"${i ? " hidden" : ""}><code>${txt.trim()}</code></pre>`).join("")}</div>`;
    });
  // Tables scroll sideways on a narrow screen instead of squeezing their code.
  const docBody = body.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
  mkdirSync(join(out, "docs"), { recursive: true });
  writeFileSync(join(out, "docs/index.html"), page({
    rootPath: R, active: "docs", canonical: "docs/",
    title: "Docs · vnlogos",
    description: `How to use vnlogos: the npx CLI, React components, the npm package, files, CDN links and the shadcn registry.`,
    body: docBody, scripts: ["docs.js"],
  }));
}

// ---------- Pro (paid collection: watermarked previews only, files are sold through Lemon Squeezy) ----------
// site/pro.json is written by the private heritage repo (tools/publish_pro.py); edit tiers and checkout links here.
{
  const pro = JSON.parse(readFileSync(join(root, "site/pro.json"), "utf8"));
  const eds = pro.editions;
  const nIcons = eds.reduce((n, e) => n + e.icons.length, 0);
  const nSeals = eds.reduce((n, e) => n + e.seals.length, 0);
  const vnd = (n) => n.toLocaleString("vi-VN");
  const personal = pro.tiers.find((t) => typeof t.checkout === "object");
  const from = Math.min(...pro.tiers.map((t) => t.price));
  const img = (base, id, alt, w = 320) => `<img src="${base}${id}.png" alt="${esc(alt)}" width="${w}" height="${w}" loading="lazy" decoding="async">`;
  const isLive = (url) => /^https:\/\/[\w.-]+\.lemonsqueezy\.com\//.test(url || "");
  const buy = (url, label, solid) => isLive(url)
    ? `<a class="btn${solid ? " solid" : ""}" href="${esc(url)}" rel="noopener">${esc(label)}</a>`
    : `<a class="btn${solid ? " solid" : ""}" aria-disabled="true" role="link">Sắp mở bán</a>`;
  const tier = (t) => {
    // the one-region tier is bought on each region's page
    const btn = typeof t.checkout === "object"
      ? `<a class="btn${t.featured ? " solid" : ""}" href="#vung">Chọn vùng để mua</a>`
      : buy(t.checkout, `Mua gói ${t.name}`, t.featured);
    return `<div class="tier${t.featured ? " featured" : ""}">
      <h3>${esc(t.name)}</h3>
      <div class="price">${vnd(t.price)}<small>đ</small></div>
      <p class="for">${esc(t.for)}</p>
      <ul>${t.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <div class="buy">${btn}</div>
    </div>`;
  };
  const provinces = (e) => [...new Set(e.icons.map((i) => i.oldProvince))].map((p) => `${p} ${e.icons.filter((i) => i.oldProvince === p).length}`).join(" · ");
  const faq = [
    ["Mua xong nhận file thế nào?", "Thanh toán xong, Lemon Squeezy gửi email xác nhận đơn hàng có link tải gói .zip và mã license của bạn."],
    ["Gói Cá nhân được những vùng nào?", "Một vùng bạn chọn trên trang của vùng đó, ví dụ chỉ Huế. Gói Thương mại và Mở rộng gồm mọi vùng đã có và các vùng ra sau."],
    ["Thanh toán bằng gì?", "Thẻ quốc tế qua trang thanh toán của Lemon Squeezy. Giá trên trang tính bằng đồng; số tiền cuối cùng theo loại tiền của bạn hiện ở trang thanh toán trước khi bạn trả."],
    ["Ảnh trên trang này khác gì file trong gói?", "Ảnh ở đây là PNG nhỏ có đóng dấu vnlogos PRO để xem trước. Trong gói là SVG gốc, PNG nền trong suốt nhiều cỡ và component React, không có dấu."],
    ["Có được bán lại hay chia sẻ file không?", "Không. Bạn dùng hình trong sản phẩm của mình theo gói đã mua, nhưng không bán lại hay chia sẻ lại file gốc, kể cả khi đã chỉnh sửa, và không đăng ký hình làm nhãn hiệu."],
    ["Nơi thờ tự, di tích chiến tranh dùng thế nào?", "Hình nào gắn với nơi thờ tự, tín ngưỡng, di tích chiến tranh hay tưởng niệm đều có ghi chú sử dụng trong gói. Không dùng các hình này cho đồ uống có cồn, cờ bạc hay nội dung chế giễu."],
    ["Có phải logo chính thức của tỉnh, thành phố không?", "Không. Mọi hình là tranh vẽ riêng của vnlogos. Đừng trình bày chúng như biểu tượng, logo hay ấn phẩm của cơ quan nhà nước, và không ghép với quốc kỳ, quốc huy hay bản đồ đường biên giới."],
    ["Logo ngân hàng, thương hiệu và món ăn có tính phí không?", "Không. Các bộ đó vẫn miễn phí và mã nguồn mở như trước. Chỉ bộ Di sản do vnlogos tự vẽ là trả phí."],
  ];
  const areas = [...new Set(eds.map((e) => e.area))];
  const regionCard = (e) => `<a class="pro-region" href="${e.id}/">${img(`img/${e.id}/`, `seal-${e.seals[0].id}`, "", 160)}<span><small>${esc(e.batch)}</small><b>${esc(e.name)}</b><em>${e.icons.length} icon · ${e.seals.length} con dấu</em></span></a>`;

  const indexBody = `<main id="main" class="frame" lang="vi">
  <section class="pro-hero">
    <div>
      <span class="pill"><i></i>vnlogos Pro · ${esc(pro.collection)}</span>
      <h1>Văn hoá từng vùng, vẽ tay từng nét.</h1>
      <p class="sub">${eds.length} tỉnh, thành theo địa giới mới từ 1/7/2025. ${vnd(nIcons)} chủ đề văn hoá và ${nSeals} con dấu, mỗi chủ đề có icon minh hoạ, bản nhỏ và line icon, kèm mốc lịch sử đã đối chiếu nguồn.</p>
      <div class="pro-cta"><a class="btn solid" href="#vung">Chọn vùng</a><a class="btn" href="#gia">Xem giá · từ ${vnd(from)}đ</a></div>
    </div>
    <div class="pro-seals">${["ninh-binh", "ha-noi", "hue", "ho-chi-minh"].map((id) => eds.find((e) => e.id === id)).filter(Boolean).map((e) => img(`img/${e.id}/`, `seal-${e.seals[0].id}`, `Con dấu ${e.seals[0].name}`)).join("")}</div>
  </section>
  <p class="pro-strip-note">Cảnh nào có nước hoặc đất thì chân trời đặt ở cùng một độ cao, nên icon của mọi vùng xếp cạnh nhau thành một dải liền.</p>

  <section class="sec cross" id="vung" aria-labelledby="h-vung">
    <div class="sec-head"><div><span class="eyebrow">${eds.length} VÙNG</span><h2 id="h-vung">Chọn vùng</h2>
    <p class="lead">Mỗi vùng là một gói riêng: 16 icon minh hoạ, 16 line icon và 4 con dấu. Bấm vào một vùng để xem đủ hình và mốc lịch sử.</p></div></div>
    ${areas.map((a) => `<h3 class="pro-sub">${esc(a)} <small>${eds.filter((e) => e.area === a).length} vùng</small></h3>
    <div class="pro-regions-grid">${eds.filter((e) => e.area === a).map(regionCard).join("")}</div>`).join("\n    ")}
  </section>

  <section class="sec cross" aria-labelledby="h-pack">
    <div class="sec-head"><div><span class="eyebrow">TRONG MỖI GÓI .ZIP</span><h2 id="h-pack">Tải về là dùng được ngay</h2></div></div>
    <div class="pro-facts">
      <div><b>60</b><span>file SVG mỗi vùng: icon, bản nhỏ, line icon, con dấu</span></div>
      <div><b>PNG</b><span>nền trong suốt, từ 24 đến 800 px</span></div>
      <div><b>60</b><span>component React mỗi vùng, TypeScript, không cần thư viện</span></div>
      <div><b>${eds.length}</b><span>vùng đã có, thêm dần các vùng còn lại</span></div>
    </div>
    ${blk("React", `import { KhueVanCacIcon, DoanMonLine, HaNoiSeal } from "@/components/vnlogos-pro";

<KhueVanCacIcon size={96} />
<DoanMonLine size={24} style={{ color: "#A8541F" }} />
<HaNoiSeal size={160} title="Hà Nội" />`, "tsx")}
  </section>

  <section class="sec cross" id="gia" aria-labelledby="h-price">
    <div class="sec-head"><div><span class="eyebrow">GIÁ</span><h2 id="h-price">Chọn gói</h2>
    <p class="lead">Trả một lần, dùng lâu dài. Thanh toán và giao file qua Lemon Squeezy.</p></div></div>
    <div class="pro-tiers">${pro.tiers.map(tier).join("")}</div>
    <p class="pro-note">Mọi gói đều không cho phép bán lại hay chia sẻ lại file gốc. Ảnh trên trang này có đóng dấu; file trong gói thì không.</p>
  </section>

  <section class="sec cross" aria-labelledby="h-faq">
    <div class="sec-head"><div><h2 id="h-faq">Câu hỏi thường gặp</h2></div></div>
    <div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </section>
</main>`;
  mkdirSync(join(out, "pro"), { recursive: true });
  writeFileSync(join(out, "pro/index.html"), page({
    rootPath: "../", active: "pro", canonical: "pro/", lang: "vi", styles: ["pro.css"], image: "pro/img/og.jpg",
    title: "vnlogos Pro · Di sản văn hoá các tỉnh, thành",
    description: `${vnd(nIcons)} icon, line icon và ${nSeals} con dấu văn hoá của ${eds.length} tỉnh, thành Việt Nam do vnlogos vẽ tay. SVG, PNG và React.`,
    body: indexBody,
  }));

  eds.forEach((e, k) => {
    const base = `../img/${e.id}/`;
    const prev = eds[k - 1], next = eds[k + 1];
    const body = `<main id="main" class="frame" lang="vi">
  <section class="pro-hero pro-hero-ed">
    <div>
      <nav class="crumbs" aria-label="Vị trí"><a href="../">Pro</a><span aria-hidden="true">/</span><a href="../#vung">${esc(e.area)}</a></nav>
      <span class="pill"><i></i>${esc(e.batch)} · bản ${esc(e.version)}</span>
      <h1>${esc(e.name)}</h1>
      <p class="sub">${esc(e.lead)}</p>
      <div class="pro-buybox">
        <div><b>${vnd(personal.price)}<small>đ</small></b><span>Gói ${esc(personal.name)}: chỉ ${esc(e.short)}</span></div>
        ${buy(personal.checkout[e.id], `Mua ${e.short}`, true)}
        <a class="btn" href="../#gia">Mọi vùng · từ ${vnd(Math.min(...pro.tiers.filter((t) => t !== personal).map((t) => t.price)))}đ</a>
      </div>
    </div>
    <div class="pro-seals">${e.seals.map((s) => img(base, `seal-${s.id}`, `Con dấu ${s.name}`)).join("")}</div>
  </section>
  <div class="pro-strip" role="img" aria-label="${e.icons.length} icon ${esc(e.short)} xếp liền một dải">${e.icons.map((i) => img(base, i.id, "", 320)).join("")}</div>

  <section class="sec cross" aria-labelledby="h-icons">
    <div class="sec-head"><div><span class="eyebrow">${e.icons.length} CHỦ ĐỀ</span><h2 id="h-icons">Icon minh hoạ</h2>
    <p class="lead">${esc(provinces(e))}</p></div></div>
    <div class="pro-grid">${e.icons.map((i) => `<figure class="pro-card">${img(base, i.id, i.name)}<figcaption><b>${esc(i.name)}<small>${String(i.no).padStart(2, "0")}</small></b><span class="where">${esc(i.oldProvince)}${i.place ? ` · ${esc(i.place)}` : ""}</span><span class="fact">${esc(i.fact)}</span></figcaption></figure>`).join("")}</div>
  </section>

  <section class="sec cross" aria-labelledby="h-seals">
    <div class="sec-head"><div><span class="eyebrow">${e.seals.length} CON DẤU</span><h2 id="h-seals">Con dấu</h2>
    <p class="lead">Bản màu và bản son một màu. Trong gói còn có bản mực, chữ khoét trong suốt.</p></div></div>
    <div class="pro-seal-row">${e.seals.map((s) => `<figure><div class="pair">${img(base, `seal-${s.id}`, `Con dấu ${s.name}`)}${img(base, `seal-${s.id}-mono`, `Con dấu ${s.name}, bản một màu`)}</div><figcaption><b>${esc(s.name)}</b>${esc(s.bottom)}</figcaption></figure>`).join("")}</div>
  </section>

  <section class="sec cross" aria-labelledby="h-lines">
    <div class="sec-head"><div><span class="eyebrow">24 PX</span><h2 id="h-lines">Line icon</h2>
    <p class="lead">Một màu theo currentColor, nét 1.75, cùng lưới 24 với Lucide.</p></div></div>
    <div class="pro-lines"><img src="${base}line-sheet.png" alt="${e.icons.length} line icon của bộ ${esc(e.short)}" width="768" height="192" loading="lazy"></div>
  </section>

  <nav class="sec cross pro-pager" aria-label="Vùng khác">
    ${prev ? `<a href="../${prev.id}/"><small>← ${esc(prev.batch)}</small>${esc(prev.name)}</a>` : "<span></span>"}
    ${next ? `<a href="../${next.id}/"><small>${esc(next.batch)} →</small>${esc(next.name)}</a>` : "<span></span>"}
  </nav>
</main>`;
    mkdirSync(join(out, "pro", e.id), { recursive: true });
    writeFileSync(join(out, "pro", e.id, "index.html"), page({
      rootPath: "../../", active: "pro", canonical: `pro/${e.id}/`, lang: "vi", styles: ["pro.css"], image: `pro/img/${e.id}/seal-${e.seals[0].id}.png`,
      title: `${e.name} · vnlogos Pro`,
      description: `${e.icons.length} icon, line icon và ${e.seals.length} con dấu văn hoá ${e.name} do vnlogos vẽ tay: ${e.icons.slice(0, 5).map((i) => i.name).join(", ")}…`,
      body,
    }));
  });
}

console.log(`_site: home, docs, pro, ${all.length + dishes.length} logo pages, ${TOTAL} logo files${sips ? "" : " (no sips: full-size thumbnails)"}`);
if (!existsSync(join(out, "index.html"))) process.exit(1);
