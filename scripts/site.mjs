// Builds the website into _site/: Home, Docs, one page per logo, and a shadcn registry.
//   npm run site   (after `npm run build`)
// Pages are plain HTML written here, so every logo page works without JavaScript and
// can be indexed. On macOS, brand tiles also get 128 px thumbnails (sips).
// English is built into _site/, then this script runs again with VNLOGOS_LANG=vi and builds
// the same pages in Vietnamese into _site/vi/. Pro is Vietnamese only and stays at _site/pro/.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { componentFile, componentName, componentSource } from "../bin/component.js";

const VI = process.env.VNLOGOS_LANG === "vi";
const LANG = VI ? "vi" : "en";
/** The English or the Vietnamese text, for the language being built. */
const t = (en, vi) => (VI ? vi : en);
// Pro (the paid heritage collection) is hidden for now: no pages, no links, not in the sitemap.
// Set it back to true, or build with VNLOGOS_PRO=1, to bring it back.
const SHOW_PRO = process.env.VNLOGOS_PRO === "1" || false;
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const base = join(root, "_site");
const out = VI ? join(base, "vi") : base;
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"));
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const SITE = "https://vnlogos.com/";
const REPO = "https://github.com/RinNguyens/vnlogos";
const CDN = `https://cdn.jsdelivr.net/npm/vnlogos@${pkg.version}`;
const { brands, banks, dishes, lines } = meta;
// Stars on the repo, for the GitHub button. app.js refreshes it in the browser; offline builds show none.
const STARS = await fetch("https://api.github.com/repos/RinNguyens/vnlogos", { headers: { accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(5000) })
  .then((r) => (r.ok ? r.json() : null)).then((j) => j?.stargazers_count ?? null).catch(() => null);
/** 19 → "19", 1234 → "1.2k": the way GitHub shortens it. */
const starText = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}k` : String(n));
// The bronze-drum mark, inlined so it takes the text colour and follows the theme.
const DRUM = readFileSync(join(root, "site/assets/favicon.svg"), "utf8").match(/<g[\s\S]*<\/g>/)[0].replace(/\n\s*/g, "");
const drum = (size) => `<svg class="vn-mark" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${DRUM}</svg>`;
const REGION = t({ bac: "North", trung: "Central", nam: "South" }, { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" });
const REGION_LONG = t({ bac: "northern Vietnam", trung: "central Vietnam", nam: "southern Vietnam" }, { bac: "miền Bắc", trung: "miền Trung", nam: "miền Nam" });
// Brand categories are English in the data; they stay the filter keys, and show translated.
const CAT_VI = {
  Banks: "Ngân hàng", Dishes: "Món ăn", "Line icons": "Line icon",
  Convenience: "Cửa hàng tiện lợi", Supermarkets: "Siêu thị", "Coffee & fast food": "Cà phê & đồ ăn nhanh", "Coffee & tea": "Cà phê & trà",
  "Fast food": "Đồ ăn nhanh", Restaurants: "Nhà hàng", "Hotpot & BBQ": "Lẩu & nướng", Bakeries: "Tiệm bánh", "Bars & karaoke": "Bar & karaoke",
  "Ride-hailing": "Gọi xe", "E-commerce": "Thương mại điện tử", "Electronics & retail": "Điện máy & bán lẻ", "Pharmacy & beauty": "Nhà thuốc & làm đẹp",
  Entertainment: "Giải trí", "Fuel & travel": "Xăng dầu & đi lại", Construction: "Xây dựng", "Building materials": "Vật liệu xây dựng",
  Architecture: "Kiến trúc", Furniture: "Nội thất", "Electronics & appliances": "Điện tử & gia dụng", Computers: "Máy tính",
  "Electronics chains": "Chuỗi điện máy", Telecom: "Viễn thông",
};
const catName = (c) => (VI ? CAT_VI[c] || c : c);

if (VI) {
  // The English build has just made _site/; the Vietnamese tree gets its own copy of the
  // shared files, so every relative link in it works the same as in English.
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const f of ["styles.css", "pro.css", "app.js", "home.js", "logo.js", "docs.js", "footer.js", "icons.js", "request.js", "meta.json", "favicon.ico"]) cpSync(join(base, f), join(out, f));
  for (const d of ["assets", "logos", "thumbs", "svg"]) cpSync(join(base, d), join(out, d), { recursive: true });
} else {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const f of ["styles.css", "pro.css", "app.js", "home.js", "logo.js", "docs.js", "footer.js", "icons.js", "request.js"]) cpSync(join(root, "site", f), join(out, f));
  cpSync(join(root, "site/assets"), join(out, "assets"), { recursive: true });
  cpSync(join(root, "site/assets/favicon.ico"), join(out, "favicon.ico"));
  cpSync(join(root, "logos"), join(out, "logos"), { recursive: true });
  if (SHOW_PRO) cpSync(join(root, "site/pro/img"), join(out, "pro/img"), { recursive: true });
  writeFileSync(join(out, "meta.json"), JSON.stringify(meta));
  writeFileSync(join(out, ".nojekyll"), "");
}

// Grid thumbnails.
let sips = true;
try { execFileSync("sips", ["--help"], { stdio: "ignore" }); } catch { sips = false; }
if (!VI) {
  mkdirSync(join(out, "thumbs/brands"), { recursive: true });
  for (const b of brands) {
    const src = join(root, "logos", b.logo.file), dest = join(out, "thumbs/brands", `${b.id}.png`);
    sips ? execFileSync("sips", ["-Z", "128", src, "--out", dest], { stdio: "ignore" }) : cpSync(src, dest);
  }
}

// SVGs for "Copy SVG" on logo pages. Brand tiles ship as PNG, and some bank wordmarks too, so
// their SVG comes from extra/logos/ (the tile, or the bank wordmark in ngan-hang/) and is
// served from svg/brands/ and svg/banks/. A bank that ships an SVG uses its own file.
const extraSvg = new Map();
for (const g of readdirSync(join(root, "extra/logos"))) {
  for (const f of readdirSync(join(root, "extra/logos", g))) {
    if (!f.endsWith(".svg")) continue;
    const id = f.slice(0, -4);
    if (g === "ngan-hang") extraSvg.set(`banks/${id}`, join(root, "extra/logos", g, f));
    else if (id.endsWith("-tile")) extraSvg.set(`brands/${id.slice(0, -5)}`, join(root, "extra/logos", g, f));
  }
}
if (!VI) for (const [key, src] of extraSvg) {
  mkdirSync(dirname(join(out, "svg", `${key}.svg`)), { recursive: true });
  cpSync(src, join(out, "svg", `${key}.svg`));
}
/** Where "Copy SVG" reads a logo variant from, or null when there is no SVG of it. */
function svgSrc(kind, e, variant, R) {
  if (kind === "brand") return extraSvg.has(`brands/${e.id}`) ? `${R}svg/brands/${e.id}.svg` : null;
  const own = variant === "mono" ? e.logos.mono : e.logos.color;
  if (own?.format === "svg") return `${R}logos/${own.file}`;
  const key = `banks/${variant === "mono" ? `${e.id}-mono` : e.id}`;
  return extraSvg.has(key) ? `${R}svg/${key}.svg` : null;
}
/** The "Copy SVG" button for the preview; logo.js copies the file of the variant on show. */
function copySvgButton(name, src, more = {}) {
  if (!src) return "";
  const alt = Object.entries(more).filter(([, v]) => v).map(([k, v]) => ` data-src-${k}="${v}"`).join("");
  const label = t("Copy SVG", "Chép SVG");
  return `<button class="ibtn" type="button" id="copysvg" data-src="${src}"${alt} data-copy-label="${t(`Copied the ${esc(name)} SVG`, `Đã chép SVG ${esc(name)}`)}" aria-label="${label}" title="${label}">${icon.copy}</button>`;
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
  `<div class="blk"><div class="blk-head"><span>${esc(title)}</span><button class="ibtn" type="button" data-copy="@pre" aria-label="${t("Copy", "Chép")} ${esc(title)}">${icon.copy}</button></div>${lang ? code(text, lang) : `<pre><code>${esc(text)}</code></pre>`}${extra}</div>`;

// A command with npm / pnpm / yarn / bun tabs. app.js draws the tabs and remembers the pick.
const PM = [["npm", "npx"], ["pnpm", "pnpm dlx"], ["yarn", "yarn dlx"], ["bun", "bunx"]];
const tabBlk = (cmds, cls = "", foot = "") =>
  `<div class="blk pm${cls ? ` ${cls}` : ""}" data-tabs><div class="blk-head"><div class="tabs" role="tablist" aria-label="${t("Package manager", "Trình quản lý gói")}"></div><button class="ibtn" type="button" data-copy="@pre" data-copy-label="${t("Copied the command", "Đã chép lệnh")}" aria-label="${t("Copy the command", "Chép lệnh")}">${icon.copy}</button></div>${cmds.map(([t, cmd], i) => `<pre data-tab="${t}"${i ? " hidden" : ""}><code><span class="dim">$ </span>${cmd}</code></pre>`).join("")}${foot ? `<p class="blk-foot">${foot}</p>` : ""}</div>`;
const pmBlk = (args, cls = "", foot = "") => tabBlk(PM.map(([t, run]) => [t, `${run} vnlogos ${args}`]), cls, foot);

// "Use this logo" on logo and dish pages: the CLI command and one tabbed code panel on the
// left, the SVG source on the right (logo.js fills it in), and one row of downloads under both.
// panes: [tab, code, lang, note?]. The tabs group is "code", so picking one doesn't move the
// package-manager tabs.
const codeTabs = (panes) =>
  `<div class="blk code-tabs" data-tabs="code"><div class="blk-head"><div class="tabs" role="tablist" aria-label="${t("Ways to use it", "Cách dùng")}"></div><button class="ibtn" type="button" data-copy="@pre" aria-label="${t("Copy the code", "Chép code")}">${icon.copy}</button></div>${panes.map(([tab, text, lang, note], i) => `<div class="pane" data-tab="${tab}"${i ? " hidden" : ""}>${lang ? code(text, lang) : `<pre><code>${esc(text)}</code></pre>`}${note ? `<p class="blk-foot">${note}</p>` : ""}</div>`).join("")}</div>`;
const svgSource = (name, src) => {
  const file = src.split("/").pop();
  return `<div class="blk svg-src"><div class="blk-head"><span id="svg-name">${file}</span><span class="blk-acts"><button class="ibtn" type="button" data-copy-svg data-copy-label="${t(`Copied the ${esc(name)} SVG`, `Đã chép SVG ${esc(name)}`)}" aria-label="${t("Copy SVG", "Chép SVG")}" title="${t("Copy SVG", "Chép SVG")}">${icon.copy}</button><a class="ibtn" id="svg-dl" href="${src}" download="${file}" aria-label="${t("Download SVG", "Tải SVG")}" title="${t("Download SVG", "Tải SVG")}">${icon.down}</a></span></div><pre id="svg-code" data-src="${src}"><code><a href="${src}">${t(`Open ${file}`, `Mở ${file}`)}</a></code></pre></div>`;
};
const useBlock = ({ cli, cliNote, panes, name, svg, downloads, R }) => `<div class="use">
      <div class="col">
        ${pmBlk(cli, "", cliNote)}
        ${codeTabs(panes)}
      </div>
      ${svg ? svgSource(name, svg) : ""}
    </div>
    <div class="dl-row"><span class="dl-label">${t("Download", "Tải về")}</span>${downloads.map(([label, href]) => `<a class="btn" href="${href}" download="${href.split("/").pop()}">${icon.down} ${label}</a>`).join("")}<a class="dl-docs" href="${R}docs/">${t("Read the docs", "Đọc tài liệu")} ${icon.arrow}</a></div>`;
// Installing the package with each package manager.
const installBlk = (cls = "") => tabBlk([["npm", "npm i vnlogos"], ["pnpm", "pnpm add vnlogos"], ["yarn", "yarn add vnlogos"], ["bun", "bun add vnlogos"]], cls);

const bankFiles = banks.reduce((n, b) => n + Object.keys(b.logos).length, 0);
const TOTAL = brands.length + bankFiles + dishes.length * 2; // files
const COUNT = brands.length + banks.length; // bank and brand logos
const ALL = COUNT + dishes.length + lines.length; // everything in the grid
const categories = [...new Set(brands.map((b) => b.category))];

// ---------- Layout ----------
/** Search results show about 160 characters: end on a sentence, else a word, under that. */
function snippet(text, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  if (stop > max * 0.6) return cut.slice(0, stop + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;·–-]+$/, "") + "…";
}
/**
 * The page frame: head, header and footer. `canonical` is the page's path in the English tree;
 * the Vietnamese copy of the page sits at vi/<canonical>. `only` marks a page that exists in
 * this language alone (Pro), so it has no counterpart to switch to.
 */
function page({ rootPath, title, description, active, body, scripts = [], styles = [], image = "assets/drum-og.png", canonical, noindex = false, only = false, otherHref }) {
  const R = rootPath;
  const v = (f) => `${R}${f}?v=${stamp(f)}`;
  const self = only || !VI ? canonical : `vi/${canonical}`;
  // Pro is one tree, at the site root: the Vietnamese pages reach it one level up.
  const PRO = VI ? `${R}../pro/` : `${R}pro/`;
  const other = otherHref || (only ? null : VI ? `${R}../${canonical}` : `${R}vi/${canonical}`);
  const langLink = (code, label, name) => code === LANG
    ? `<a aria-current="true" lang="${code}" title="${name}">${label}</a>`
    : other
      ? `<a href="${other}" hreflang="${code}" lang="${code}" title="${name}">${label}</a>`
      : `<a aria-disabled="true" lang="${code}" title="${t("This page is only in English", "Trang này chỉ có tiếng Việt")}">${label}</a>`;
  return `<!doctype html>
<html lang="${LANG}" data-root="${R}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(snippet(description))}">${noindex ? `
<meta name="robots" content="noindex">` : `
<link rel="canonical" href="${SITE}${self}">`}${noindex || only ? "" : `
<link rel="alternate" hreflang="en" href="${SITE}${canonical}">
<link rel="alternate" hreflang="vi" href="${SITE}vi/${canonical}">
<link rel="alternate" hreflang="x-default" href="${SITE}${canonical}">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${self}">
<meta property="og:image" content="${SITE}${image}">
<meta property="og:locale" content="${t("en_US", "vi_VN")}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#120d0a">
<link rel="icon" href="${R}assets/favicon.ico" sizes="32x32">
<link rel="icon" type="image/svg+xml" href="${R}assets/favicon.svg">
<link rel="apple-touch-icon" href="${R}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${v("styles.css")}">
${styles.map((s) => `<link rel="stylesheet" href="${v(s)}">`).join("\n")}
<script>try{var t=localStorage.getItem("vn-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
</head>
<body>
<a class="skip" href="#main">${t("Skip to content", "Bỏ qua, tới nội dung")}</a>
<header class="top"><div class="top-in">
  <a class="brand" href="${R}./" aria-label="${t("vnlogos home", "Trang chủ vnlogos")}">${drum(28)}<span class="word">vn<span>logos</span></span></a>
  <nav class="nav" aria-label="${t("Main", "Chính")}">
    <a href="${R}./#logos"${active === "logos" ? ' aria-current="page"' : ""}>Logo${t("s", "")}</a>
    <a href="${R}icons/"${active === "icons" ? ' aria-current="page"' : ""}>Icon${t("s", "")}</a>
    <a href="${R}docs/"${active === "docs" ? ' aria-current="page"' : ""}>${t("Docs", "Tài liệu")}</a>
    <a class="nav-req" href="${R}request/"${active === "request" ? ' aria-current="page"' : ""}>${t("Request", "Yêu cầu")}</a>
    ${SHOW_PRO ? `<a href="${PRO}"${active === "pro" ? ' aria-current="page"' : ""}>Pro</a>` : ""}
  </nav>
  <div class="top-end">
    <button class="kbtn" type="button" data-palette aria-label="${t("Search logos", "Tìm logo")}">${icon.search.replace("<svg", '<svg width="15" height="15"')}<span>${t("Search logos", "Tìm logo")}</span><kbd><span data-mod>⌘</span>K</kbd></button>
    <nav class="lang" aria-label="${t("Language", "Ngôn ngữ")}">${langLink("en", "EN", "English")}${langLink("vi", "VI", "Tiếng Việt")}</nav>
    <button class="ibtn theme" type="button" aria-label="${t("Switch to light theme", "Chuyển sang nền sáng")}">
      <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
      <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
    <a class="gh" href="${REPO}" aria-label="${t("Star vnlogos on GitHub", "Gắn sao vnlogos trên GitHub")}">${icon.gh}<span>${t("Star on GitHub", "Gắn sao GitHub")}</span><b class="gh-count" data-stars${STARS === null ? " hidden" : ""} title="${t("Stars on GitHub", "Số sao trên GitHub")}">${STARS === null ? "" : starText(STARS)}</b><span class="gh-peace" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5.9" y="1.6" width="3.6" height="12.5" rx="1.8" transform="rotate(-13 7.7 13.5)"/><rect x="11.9" y="1.2" width="3.6" height="12.9" rx="1.8" transform="rotate(13 13.7 13.5)"/><path d="M5.4 13.8c0-1.5 1.1-2.4 2.5-2.4h7.6c2.2 0 3.6 1.4 3.6 3.6v3.2c0 2.6-2 4.4-4.6 4.4H9.6c-2.4 0-4.2-1.8-4.2-4.2Z"/><path class="fold" d="M12.4 12.2c2.2-.2 3.4.5 3.4 1.7s-1.2 1.8-3.4 1.6M12.6 15.6c2.6-.2 4 .6 4 1.8"/><rect x="4.6" y="14.6" width="9.2" height="3.6" rx="1.8" transform="rotate(-10 9.2 16.4)"/></svg><i>hi</i><i>hi</i></span></a>
  </div>
</div></header>
${body}
<footer class="frame cross site-foot">
  <div class="nb">
    <canvas role="img" aria-label="${t("Ninh Bình drawn in dots: the limestone towers of Tràng An, boats on the river at Tam Cốc, the stairs and stone dragon of Hang Múa, and the pagoda tower of Bái Đính.", "Ninh Bình vẽ bằng chấm: núi đá vôi Tràng An, thuyền trên sông Tam Cốc, bậc đá và rồng đá Hang Múa, tháp chùa Bái Đính.")}"></canvas>
    <div class="nb-tags" aria-hidden="true"><span>Tràng An</span><span>Tam Cốc</span><span>Hang Múa</span><span>Bái Đính</span></div>
    <div class="nb-cap"><span class="eyebrow">Ninh Bình</span><p>${t(`Tràng An, Tam Cốc, Hang Múa and Bái Đính, drawn in <b class="nb-n">thousands of</b> dots. Drag to look around.`, `Tràng An, Tam Cốc, Hang Múa và Bái Đính, vẽ bằng <b class="nb-n">hàng nghìn</b> chấm. Kéo để xoay xem.`)}</p></div>
  </div>
  <div class="fcols">
    <div class="fbrand">
      <a class="brand" href="${R}./" aria-label="${t("vnlogos home", "Trang chủ vnlogos")}">${drum(28)}<span class="word">vn<span>logos</span></span></a>
      <p>${t("Open logos and icons from Vietnam: brands, restaurants and cafés, street food, banks and places, with their colours and data. Add one with npx, import the package, or link a file from a CDN.", "Logo và icon mở của Việt Nam: thương hiệu, nhà hàng, quán cà phê, món ăn đường phố, ngân hàng và địa danh, kèm màu và dữ liệu. Thêm bằng npx, import từ gói npm, hoặc dẫn file từ CDN.")}</p>
      <div class="fsocial">
        <a class="ibtn" href="${REPO}" aria-label="${t("vnlogos on GitHub", "vnlogos trên GitHub")}">${icon.gh}</a>
        <a class="ibtn" href="https://www.npmjs.com/package/vnlogos" aria-label="${t("vnlogos on npm", "vnlogos trên npm")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 3h18v18H3zM6.5 6.5v11h5.25V9.75H14.5v7.75h3v-11z"/></svg></a>
        <a class="ibtn" href="${R}meta.json" aria-label="${t("All the data as JSON", "Toàn bộ dữ liệu dạng JSON")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/></svg></a>
      </div>
    </div>
    <nav aria-label="${t("Library", "Thư viện")}"><h4>${t("Library", "Thư viện")}</h4>
      <a href="${R}./#logos">${t("All logos", "Mọi logo")}</a><a href="${R}./#dishes">${t("Dishes", "Món ăn")}</a><a href="${R}icons/">Line icon${t("s", "")}</a><a href="${R}./#studio">Logo Studio</a><a href="${R}./#inside">${t("Logos in dots", "Logo bằng chấm")}</a><a href="${R}./#colours">${t("Brand colours", "Bảng màu thương hiệu")}</a><a href="${R}./#ideas">${t("Build ideas", "Ý tưởng làm app")}</a></nav>
    <nav aria-label="${t("Developers", "Lập trình")}"><h4>${t("Developers", "Lập trình")}</h4>
      <a href="${R}docs/">${t("Docs", "Tài liệu")}</a><a href="${R}docs/#cli">CLI</a><a href="${R}docs/#components">${t("React components", "Component React")}</a><a href="https://www.npmjs.com/package/vnlogos">${t("npm package", "Gói npm")}</a><a href="${R}docs/#shadcn">shadcn registry</a><a href="${R}docs/#cdn">${t("CDN and JSON", "CDN và JSON")}</a></nav>
    <nav aria-label="${t("Project", "Dự án")}"><h4>${t("Project", "Dự án")}</h4>
      <a href="${REPO}">GitHub</a><a href="${R}request/">${t("Request a logo or icon", "Yêu cầu logo, icon")}</a><a href="${R}contributing/">${t("Contributing", "Đóng góp")}</a><a href="${REPO}/issues/new">${t("Report a problem", "Báo lỗi")}</a></nav>
    <nav aria-label="${t("Legal", "Pháp lý")}"><h4>${t("Legal", "Pháp lý")}</h4>
      <a href="${R}legal/">${t("Legal notice", "Thông tin pháp lý")}</a><a href="${R}legal/#trademarks">${t("Trademarks", "Nhãn hiệu")}</a><a href="${R}license/">${t("MIT license", "Giấy phép MIT")}</a><a href="${R}privacy/">${t("Privacy", "Quyền riêng tư")}</a><a href="${R}legal/#removal">${t("Request removal", "Yêu cầu gỡ logo")}</a></nav>
  </div>
  <div class="fnote">
    <p>${t(`Bank and brand names and logos belong to their owners. They are shown here only to identify the bank or shop, and their use does not imply endorsement. Owners can ask for a change or removal with a <a href="${R}legal/#removal">removal request</a>. The dish drawings and line icons are original and <a href="${R}license/">MIT licensed</a>.`, `Tên và logo ngân hàng, thương hiệu thuộc về chủ sở hữu. Chúng chỉ có ở đây để nhận ra ngân hàng hay cửa hàng, và việc dùng chúng không có nghĩa là được chủ sở hữu bảo trợ. Chủ sở hữu có thể gửi <a href="${R}legal/#removal">yêu cầu sửa hoặc gỡ</a>. Hình món ăn và line icon là tranh vẽ riêng, theo <a href="${R}license/">giấy phép MIT</a>.`)}</p>
    <p>${t(`Code and data open source on <a href="${REPO}">GitHub</a> · Made in Vietnam by <a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> · v${pkg.version}`, `Mã nguồn và dữ liệu mở trên <a href="${REPO}">GitHub</a> · Làm tại Việt Nam bởi <a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> · v${pkg.version}`)}</p>
  </div>
  <div class="foot">
  <span>${t("Logos are trademarks of their owners. Code and data are MIT.", "Logo là nhãn hiệu của chủ sở hữu. Mã nguồn và dữ liệu theo MIT.")}</span>
  <nav aria-label="${t("Footer", "Chân trang")}">
    <a href="${R}docs/">${t("Docs", "Tài liệu")}</a>
    ${SHOW_PRO ? `<a href="${PRO}">Pro</a>` : ""}
    <a href="https://www.npmjs.com/package/vnlogos">npm</a>
    <a href="${REPO}">GitHub</a>
    <a href="${R}request/">${t("Request a logo", "Yêu cầu logo")}</a>
    <a href="${R}legal/#trademarks">${t("Trademarks", "Nhãn hiệu")}</a>
    <a href="${R}privacy/">${t("Privacy", "Quyền riêng tư")}</a>
  </nav>
  </div>
</footer>
<script src="${v("data.js")}"></script>
<script src="${v("app.js")}"></script>
<script src="${v("footer.js")}"></script>
${scripts.map((s) => `<script src="${v(s)}"></script>`).join("\n")}
</body>
</html>
`;
}

// ---------- Shared pieces ----------
/** A line icon as inline SVG, so it takes the text colour and needs no extra request. */
const lineGlyph = (l) => readFileSync(join(root, "logos", l.logo.file), "utf8").trim()
  .replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "")
  .replace("<svg ", '<svg aria-hidden="true" focusable="false" ').replace(/\swidth="24" height="24"/, "").replace(/\n/g, "");
/**
 * Inline CSS mask for a file. Written out in full rather than as `--m`: a url() inside a custom
 * property resolves against the stylesheet that uses it, which breaks relative paths on pages
 * below the site root (the old GitHub Pages /vnlogos/ base).
 */
const maskStyle = (href) => `-webkit-mask:url('${href}') center / contain no-repeat;mask:url('${href}') center / contain no-repeat`;
/** width/height attributes from a logo file, so the browser reserves its box before it loads. */
const wh = (f) => (f && f.width && f.height ? ` width="${f.width}" height="${f.height}"` : "");
/** One-colour drawing of a bank logo: its mask file (or colour file) as a CSS mask. */
function mask(e, R, cls = "mask") {
  if (!e.oneColour) return "";
  const f = e.logos.mono || e.logos.color, c = e.logos.color;
  return `<span class="${cls}" aria-hidden="true" style="${maskStyle(`${R}logos/${f.file}`)};aspect-ratio:${c.width} / ${c.height}"></span>`;
}
function cardArt(kind, e, R) {
  if (kind === "line") return `<span class="lnart">${lineGlyph(e)}</span>`;
  if (kind === "dish") return `<img class="dish" src="${R}logos/${e.logos.icon.file}" alt="" width="76" height="76" loading="lazy" style="background:${e.background}">`;
  if (kind === "brand") return `<img class="sq" src="${R}thumbs/brands/${e.id}.png" alt="" width="58" height="58" loading="lazy" style="background:${e.background}">`;
  const f = e.logos.color;
  return `<span class="plate${e.oneColour ? " can-mono" : ""}">${f ? `<img src="${R}logos/${f.file}" alt=""${wh(f)} loading="lazy">${mask(e, R)}` : `<b>${esc(e.name)}</b>`}</span>`;
}
const cardGroup = (kind, e) => (kind === "bank" ? "Banks" : kind === "dish" ? "Dishes" : kind === "line" ? "Line icons" : e.category);
const cardTag = (kind, e) => (kind === "line" ? esc(e.provinceName.replace(/ mới$/, "")).toUpperCase() : kind === "bank" ? t("BANK", "NGÂN HÀNG") : kind === "dish" ? t({ bac: "NORTH", trung: "CENTRAL", nam: "SOUTH" }, { bac: "BẮC", trung: "TRUNG", nam: "NAM" })[e.region] : e.mccs[0]);
const card = (kind, e, R) => `<a class="card" href="${R}${kind === "line" ? `icons/${e.id}/` : `logo/${e.id}/`}" data-key="${kind === "line" ? "line:" : ""}${e.id}" data-kind="${kind}" data-cat="${esc(cardGroup(kind, e))}">
  <span class="stage">${cardArt(kind, e, R)}</span>${icon.out}
  <span class="meta"><span>${esc(e.name)}</span><small>${cardTag(kind, e)}</small></span></a>`;

// ---------- data.js (search on every page) ----------
const data = {
  version: pkg.version,
  brands: brands.map((b) => ({ id: b.id, name: b.name, category: b.category, mccs: b.mccs, aliases: b.aliases, background: b.background, file: b.logo.file })),
  banks: banks.map((b) => ({ id: b.id, name: b.name, hex: b.color, color: b.logos.color?.file ?? null, mono: b.logos.mono?.file ?? null, one: !!b.oneColour })),
  dishes: dishes.map((d) => ({ id: d.id, name: d.name, english: d.english, place: d.place, region: d.region, background: d.background, ink: d.color, icon: d.logos.icon.file })),
  lines: lines.map((l) => ({ id: l.id, name: l.name, province: l.provinceName, old: l.oldProvince, place: l.place, region: l.region, file: l.logo.file })),
};
// Words the scripts in site/ put on the page, in the language of this tree. {n} and {q} are filled in.
const UI = t({
  copied: "Copied", copyFail: "Couldn't copy. Select the text instead.",
  toLight: "Switch to light theme", toDark: "Switch to dark theme",
  search: "Search logos", searchAll: "Search {n} logos and {m} icons: bank, brand, dish, place…",
  move: "move", open: "open", noMatch: "No logo matches “{q}”.",
  logos: "{n} logos", logo1: "1 logo", icons: "{n} icons", icon1: "1 icon", brands: "{n} brands", brand1: "1 brand",
  noBrand: "No brand in “{q}” yet", openLogo: "Open", sample: "{n} of {m}, at random",
  studioOf: "{q}, restyled in Logo Studio", noPick: "No dish or line icon matches “{q}”.",
  askIt: "Request it",
}, {
  copied: "Đã chép", copyFail: "Không chép được. Hãy bôi đen để chép.",
  toLight: "Chuyển sang nền sáng", toDark: "Chuyển sang nền tối",
  search: "Tìm logo", searchAll: "Tìm trong {n} logo và {m} icon: ngân hàng, thương hiệu, món ăn, địa danh…",
  move: "chọn", open: "mở", noMatch: "Chưa có logo nào khớp “{q}”.",
  logos: "{n} logo", logo1: "1 logo", icons: "{n} icon", icon1: "1 icon", brands: "{n} thương hiệu", brand1: "1 thương hiệu",
  noBrand: "Chưa có thương hiệu nào trong “{q}”", openLogo: "Mở", sample: "{n} / {m}, chọn ngẫu nhiên",
  studioOf: "{q}, chỉnh trong Logo Studio", noPick: "Không có món ăn hay line icon nào khớp “{q}”.",
  askIt: "Gửi yêu cầu",
});
data.lang = LANG;
data.ui = UI;
if (VI) data.cats = CAT_VI;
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
    return `<a class="t" href="logo/${b.id}/" tabindex="-1" style="left:${x}%;top:${y}%" title="${esc(b.name)}"><img src="thumbs/brands/${b.id}.png" alt="${esc(b.name)}" width="52" height="52" style="background:${b.background}"></a>`;
  }).join("");
  const inner = pick(["highlands", "gs25", "grab", "phuc-long", "shopee", "banh-mi-huynh-hoa"]);
  const outer = pick(["pho-thin", "circle-k", "the-coffee-house", "vietnam-airlines", "katinat", "be", "winmart", "pizza-4ps", "cgv", "petrolimex", "mixue", "lotteria"]);
  if (outer.length < 10) for (const b of brands) if (outer.length < 12 && !outer.includes(b) && !inner.includes(b)) outer.push(b);

  // A card statement, as banks print it. Every line must match through matchBrand().
  const stmt = [
    ["02/11", "POS GS25 NGUYEN TRAI Q1", 45000],
    ["04/11", "HIGHLANDS COFFEE BEN THANH", 59000],
    ["07/11", "GRAB* A-5XKQ2 HCMC", 87000],
    ["11/11", "SHOPEEPAY*SHOPEE VN", 249000],
    ["15/11", "PHUC LONG LE LOI", 65000],
    ["19/11", "BANH MI HUYNH HOA Q1", 68000],
    ["22/11", "PETROLIMEX CHXD SO 12", 100000],
    ["26/11", "CGV VINCOM DONG KHOI", 190000],
  ].map(([d, text, amount]) => ({ d, text, amount, brand: matchBrand(text) })).filter((l) => l.brand);
  if (stmt.length < 6) throw new Error("statement lines no longer match their brands");
  const vnd = (n) => `${n.toLocaleString("vi-VN")} ₫`;
  const total = stmt.reduce((n, l) => n + l.amount, 0);

  const tag = (kind, e) => kind === "brand"
    ? `<a class="tag" href="logo/${e.id}/"><img class="sq" src="thumbs/brands/${e.id}.png" alt="" width="28" height="28" loading="lazy">${esc(e.name)}</a>`
    : `<a class="tag" href="logo/${e.id}/"><span class="plate"><img src="logos/${e.logos.color.file}" alt=""${wh(e.logos.color)} loading="lazy"></span>${esc(e.name)}</a>`;
  const rail = (list, rev, t) => {
    const items = list.join("");
    return `<div class="rail${rev ? " rev" : ""}" style="--t:${t}s"><div class="rail-in">${items}</div><div class="rail-in" aria-hidden="true">${items.replace(/<a /g, '<a tabindex="-1" ')}</div></div>`;
  };
  // One rail of brands across every category; the other mixes banks in with more brands.
  const brandRail = brands.filter((_, i) => i % 4 === 0).map((b) => tag("brand", b));
  const withBanks = banks.filter((b) => b.logos.color).slice(0, 18);
  const mixRail = brands.filter((_, i) => i % 4 === 2).flatMap((b, i) => (withBanks[i] ? [tag("brand", b), tag("bank", withBanks[i])] : [tag("brand", b)]));

  const counts = new Map(categories.map((c) => [c, brands.filter((b) => b.category === c).length]));
  const chips = [["all", t("All", "Tất cả"), ALL], ["Banks", catName("Banks"), banks.length], ...categories.map((c) => [c, catName(c), counts.get(c)]), ["Dishes", catName("Dishes"), dishes.length], ["Line icons", catName("Line icons"), lines.length]]
    .map(([k, label, n], i) => `<button class="chip" type="button" data-cat="${esc(k)}" aria-pressed="${i === 0}">${esc(label)} <small>${n}</small></button>`).join("");

  const sample = banks.find((b) => b.id === "hsbc");

  // ---- Browse: every card is in the page (search and SEO), but only SAMPLE show at once.
  // A fixed shuffle picks the ones shown before home.js runs; it then draws its own.
  const SAMPLE = 60;
  const allCards = [...banks.map((b) => card("bank", b, R)), ...brands.map((b) => card("brand", b, R)), ...dishes.map((d) => card("dish", d, R)), ...lines.map((l) => card("line", l, R))];
  const kindAt = (i) => allCards[i].match(/data-kind="(\w+)"/)[1];
  const SHARE = { brand: 28, line: 14, dish: 9, bank: 9 }; // same as home.js
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const order = allCards.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const shown = new Set(Object.entries(SHARE).flatMap(([k, n]) => order.filter((i) => kindAt(i) === k).slice(0, n)));
  const gridCards = order.map((i) => (shown.has(i) ? allCards[i] : allCards[i].replace('<a class="card"', '<a class="card" hidden'))).join("");

  // ---- Con số: the library in numbers.
  const mccCodes = [...new Set(brands.flatMap((b) => b.mccs))].sort();
  const stats = [
    [brands.length, t("Brands", "Thương hiệu"), t("food, cafés, shops and apps", "ăn uống, cà phê, cửa hàng, ứng dụng")],
    [dishes.length, t("Dishes", "Món ăn"), t("drawn for vnlogos", "vẽ riêng cho vnlogos")],
    [lines.length, "Line icon" + t("s", ""), t("places and culture, 31 provinces", "địa danh và văn hoá, 31 tỉnh")],
    [banks.length, t("Banks", "Ngân hàng"), t("logos and wordmarks", "logo và logo chữ")],
    [mccCodes.length, t("MCC codes", "Mã MCC"), t("merchant categories", "nhóm ngành hàng")],
    [brands.reduce((n, b) => n + b.aliases.length, 0), t("Statement spellings", "Cách in trên sao kê"), t("aliases the matcher knows", "bí danh bộ so khớp nhận ra")],
    [0, t("Dependencies", "Thư viện phụ thuộc"), t("in the package", "trong gói")],
  ];
  const statsBand = `<section class="stats" aria-label="${t("vnlogos in numbers", "vnlogos qua con số")}"><dl>${stats.map(([n, vi, en]) => `<div><dt><span>${vi}</span><small>${en}</small></dt><dd data-count="${n}">${n}</dd></div>`).join("")}</dl></section>`;

  // ---- Vẽ tay: a replay of the drawings being made, a north-to-south trip in eight scenes.
  // Line icons are drawn stroke by stroke; dishes are painted in with a brush. home.js plays it.
  const dishSvg = (d) => readFileSync(join(root, "logos", d.logos.icon.file), "utf8").trim()
    .replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "").replace("<svg ", '<svg aria-hidden="true" focusable="false" ');
  const scenes = [["line", "chua-mot-cot"], ["dish", "pho-bo"], ["line", "ao-dai-hue"], ["dish", "bun-bo-hue"], ["line", "chua-cau-hoi-an"], ["dish", "banh-mi-hoi-an"], ["line", "cho-ben-thanh"], ["dish", "com-tam"]]
    .map(([kind, id]) => ({ kind, e: (kind === "line" ? lines : dishes).find((x) => x.id === id) })).filter((x) => x.e);
  const sceneName = ({ e }) => e.name;
  const scenePlace = ({ kind, e }) => (kind === "line" ? e.provinceName.replace(/ mới$/, "") : e.place);
  const reel = `<section class="cross sec drawn" id="drawn" aria-labelledby="drawn-title">
    <div class="dr-copy">
      <span class="eyebrow">${t("Behind the icons", "Hậu trường")}</span>
      <h2 id="drawn-title">${t("Every dish and line icon is drawn by hand", "Từng món ăn, từng line icon đều được vẽ tay")}</h2>
      <p class="lead">${t(`The ${dishes.length} dishes and ${lines.length} line icons were drawn for vnlogos, one stroke at a time, then cleaned up into SVGs that stay sharp at any size. Watch eight of them being drawn, from Hà Nội to Sài Gòn.`, `${dishes.length} món ăn và ${lines.length} line icon được vẽ riêng cho vnlogos, từng nét một, rồi làm sạch thành SVG sắc nét ở mọi kích thước. Xem tám hình trong số đó được vẽ ra, từ Hà Nội vào Sài Gòn.`)}</p>
      <ol class="dr-chapters" id="dr-chapters">${scenes.map((sc, i) => `<li><button type="button" data-scene="${i}"><b>${String(i + 1).padStart(2, "0")}</b><span>${esc(sceneName(sc))}<small>${esc(scenePlace(sc))}</small></span><i></i></button></li>`).join("")}</ol>
    </div>
    <figure class="reel" id="reel" aria-label="${t("Animation: icons and dishes being drawn by hand", "Hoạt ảnh: icon và món ăn đang được vẽ tay")}">
      <div class="reel-screen">
        <span class="reel-rec"><i></i>${t("DRAWING", "ĐANG VẼ")}</span>
        <span class="reel-count" id="reel-count">01 / ${String(scenes.length).padStart(2, "0")}</span>
        <div class="reel-stage" id="reel-stage"></div>
        <svg class="reel-pen" id="reel-pen" viewBox="0 0 48 48" aria-hidden="true"><path d="M3 45l4-13L34 5a4.2 4.2 0 0 1 6 0l3 3a4.2 4.2 0 0 1 0 6L16 41z" fill="#2b2119"/><path d="M34 5l9 9" stroke="#e7b14c" stroke-width="3.2"/><path d="M7 32l9 9" stroke="#f6eedf" stroke-width="1.6" opacity=".7"/><path d="M3 45l2.2-7 4.8 4.8z" fill="#c9a067"/></svg>
        <figcaption class="reel-cap" id="reel-cap"></figcaption>
      </div>
      <div class="reel-bar">
        <button class="ibtn" type="button" id="reel-play" aria-label="${t("Pause", "Tạm dừng")}" data-play="${t("Play", "Phát")}" data-pause="${t("Pause", "Tạm dừng")}"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button>
        <div class="reel-track" id="reel-track" role="slider" tabindex="0" aria-label="${t("Position", "Vị trí")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="reel-fill"></i></div>
        <span class="reel-time" id="reel-time">0:00</span>
      </div>
      ${scenes.map((sc, i) => `<template data-scene="${i}" data-kind="${sc.kind}" data-name="${esc(sceneName(sc))}" data-place="${esc(scenePlace(sc))}">${sc.kind === "line" ? lineGlyph(sc.e) : dishSvg(sc.e)}</template>`).join("")}
    </figure>
  </section>`;

  // ---- Logo Studio: restyle a dish or line icon and take it away as SVG, PNG or HTML.
  // Only the drawings made for vnlogos: brand and bank logos stay as their owners made them.
  // home.js draws the tile; this is the frame and the controls, with Phở bò picked to start.
  const swatch = (k, c, label) => `<button type="button" class="sw" data-${k}="${c}" style="--sw:${c}" aria-label="${label}" title="${label}"></button>`;
  const lsTints = [["#FFFFFF", t("White", "Trắng")], ["#17120E", t("Ink", "Mực")], ["#DA251D", t("Red", "Đỏ")], ["#E7B14C", t("Gold", "Vàng")], ["#0A8FD1", t("Blue", "Xanh dương")], ["#2F7D4F", t("Green", "Xanh lá")]];
  const lsGrounds = [["#FFFFFF", t("White", "Trắng")], ["#F6EEDF", t("Cream", "Kem")], ["#17120E", t("Ink", "Mực")], ["#DA251D", t("Red", "Đỏ")], ["#FFCD00", t("Yellow", "Vàng")], ["#0E3B2E", t("Forest", "Xanh rêu")]];
  const lsPicks = ["pho-bo", "line:chua-mot-cot", "bun-bo-hue", "line:ao-dai-hue", "banh-mi-hoi-an", "line:chua-cau-hoi-an", "com-tam", "line:cho-ben-thanh", "ca-phe-sua-da", "line:trang-an", "banh-xeo", "line:den-long-hoi-an"];
  const range = (id, label, min, max, val, step = 1) => `<label class="ls-row ls-range" id="${id}-row"><span>${label}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output for="${id}" id="${id}-out">${val}</output></label>`;
  const studio = `<section class="cross sec" id="studio" aria-labelledby="studio-title">
    <div class="sec-head"><div><span class="eyebrow">Logo Studio</span><h2 id="studio-title">${t("Make an icon your own", "Chỉnh icon theo ý bạn")}</h2>
      <p class="lead">${t("Pick a dish or a line icon drawn for vnlogos, then set its colour, background, shape and border. Take it away as SVG or PNG, or copy the HTML. Brand and bank logos belong to their owners, so they stay as they are and are not in the studio.", "Chọn một món ăn hoặc line icon vẽ riêng cho vnlogos, rồi đổi màu, nền, hình dạng và viền. Tải về dạng SVG hoặc PNG, hoặc chép mã HTML. Logo thương hiệu và ngân hàng thuộc về chủ sở hữu nên được giữ nguyên, không chỉnh ở đây.")}</p></div></div>
    <div class="ls" id="ls" data-cdn="${CDN}">
      <div class="ls-stage">
        <div class="ls-canvas"><img id="ls-big" alt="" width="280" height="280"></div>
        <div class="ls-sizes" aria-hidden="true"><span class="ls-on-light"><img alt="" width="56" height="56"><img alt="" width="36" height="36"><img alt="" width="22" height="22"></span><span class="ls-on-dark"><img alt="" width="56" height="56"><img alt="" width="36" height="36"><img alt="" width="22" height="22"></span></div>
        <div class="ls-dl">
          <div class="seg" role="group" aria-label="${t("PNG size", "Cỡ PNG")}" id="ls-px">${[128, 256, 512, 1024].map((n) => `<button type="button" data-px="${n}" aria-pressed="${n === 512}">${n}</button>`).join("")}</div>
          <button class="btn" type="button" id="ls-png">${icon.down}PNG</button>
          <button class="btn solid" type="button" id="ls-svg">${icon.down}SVG</button>
        </div>
      </div>
      <div class="ls-ctl">
        <div class="ls-pick">
          <label class="find"><span class="sr-only">${t("Find a dish or line icon", "Tìm món ăn hoặc line icon")}</span>${icon.search}<input id="ls-q" type="search" placeholder="${t("Find a dish or icon: phở, áo dài, hội an…", "Tìm món ăn hoặc icon: phở, áo dài, hội an…")}" autocomplete="off" spellcheck="false"></label>
          <div class="ls-picks" id="ls-picks" role="group" aria-label="${t("Icons to restyle", "Icon để chỉnh")}" data-start="${lsPicks.join(" ")}"></div>
        </div>
        <div class="ls-rows">
          <div class="ls-row" id="ls-tint-row"><span>${t("Colour", "Màu nét")}</span><div class="sws" id="ls-tints"><button type="button" class="sw sw-own" data-tint="" aria-label="${t("The icon's own colour", "Màu gốc của icon")}" title="${t("The icon's own colour", "Màu gốc của icon")}"></button>${lsTints.map(([c, l]) => swatch("tint", c, l)).join("")}<label class="sw sw-pick" title="${t("Any colour", "Màu bất kỳ")}"><input type="color" id="ls-tint" value="#ffffff" aria-label="${t("Any logo colour", "Chọn màu logo")}"></label></div></div>
          <div class="ls-row"><span>${t("Background", "Nền")}</span><div class="sws" id="ls-grounds"><button type="button" class="sw sw-own" data-bg="" aria-label="${t("The drawing's own colour", "Màu gốc của hình")}" title="${t("The drawing's own colour", "Màu gốc của hình")}"></button>${lsGrounds.map(([c, l]) => swatch("bg", c, l)).join("")}<button type="button" class="sw sw-none" data-bg="none" aria-label="${t("No background", "Không nền")}" title="${t("No background", "Không nền")}"></button><label class="sw sw-pick" title="${t("Any colour", "Màu bất kỳ")}"><input type="color" id="ls-bg" value="#ffffff" aria-label="${t("Any background colour", "Chọn màu nền")}"></label></div></div>
          <div class="ls-row"><span>${t("Shape", "Hình")}</span><div class="seg" role="group" aria-label="${t("Shape", "Hình dạng")}" id="ls-shape"><button type="button" data-shape="square" aria-pressed="false">${t("Square", "Vuông")}</button><button type="button" data-shape="rounded" aria-pressed="true">${t("Rounded", "Bo góc")}</button><button type="button" data-shape="circle" aria-pressed="false">${t("Circle", "Tròn")}</button></div></div>
          ${range("ls-radius", t("Corners", "Bo góc"), 0, 50, 22)}
          ${range("ls-pad", t("Padding", "Lề trong"), 0, 40, 0)}
          <div class="ls-row ls-range"><span>${t("Border", "Viền")}</span><input type="range" id="ls-border" min="0" max="48" step="2" value="0"><output for="ls-border" id="ls-border-out">0</output><label class="sw sw-pick sw-line" title="${t("Border colour", "Màu viền")}"><input type="color" id="ls-bcolor" value="#e7b14c" aria-label="${t("Border colour", "Màu viền")}"></label></div>
          ${range("ls-stroke", t("Stroke", "Nét"), 1, 3, 1.75, 0.25)}
        </div>
        ${blk("logo.html", "", "html").replace("<code>", '<code id="ls-code">')}
      </div>
    </div>
  </section>`;

  // ---- What's inside: brand logos and line icons, each rebuilt from tiny dots, morphing one
  // into the next. home.js picks 5 brands and 5 line icons at random on every visit and
  // samples their files; this fixed list is only the first paint and the no-JS fallback.
  const DOT_SHOW = [
    ["brand", "highlands"], ["line", "chua-mot-cot"], ["brand", "shopee"], ["line", "den-long-hoi-an"], ["brand", "grab"],
    ["line", "ngo-mon-hue"], ["brand", "vietnam-airlines"], ["line", "cho-ben-thanh"], ["brand", "be"], ["line", "trong-dong-ngoc-lu"],
  ];
  const dotItems = DOT_SHOW.map(([kind, id]) => {
    if (kind === "brand") {
      const b = brands.find((x) => x.id === id);
      return b && { kind, id, name: b.name, meta: `${catName(b.category)} · ${b.background}`, href: `logo/${id}/`, pick: `<img src="thumbs/brands/${id}.png" alt="" width="40" height="40" loading="lazy" style="background:${b.background}">` };
    }
    const l = lines.find((x) => x.id === id);
    return l && { kind, id, name: l.name, meta: `Line icon · ${l.provinceName.replace(/ mới$/, "")}`, href: `icons/${id}/`, pick: `<img class="ds-line" src="logos/lines/${id}.svg" alt="" width="40" height="40" loading="lazy">` };
  }).filter(Boolean);
  const dot0 = dotItems[0];
  const dotSec = dot0 ? `<section class="cross sec" id="inside" aria-labelledby="inside-title">
    <div class="sec-head"><div><span class="eyebrow">${t("What's inside", "Bên trong")}</span><h2 id="inside-title">${t("Logos and icons, rebuilt from tiny dots", "Logo và icon dựng lại từ những chấm nhỏ")}</h2>
      <p class="lead">${t("Five brands and five line icons, picked at random from the library on every visit and drawn again as a grid of dots sampled from their files. The dots move to the next one every few seconds. Pick one to hold it.", "Năm thương hiệu và năm line icon, chọn ngẫu nhiên từ thư viện mỗi lần bạn ghé, vẽ lại bằng một lưới chấm lấy mẫu từ chính file của chúng. Cứ vài giây các chấm lại chạy sang hình kế tiếp. Chọn một hình để giữ lại.")}</p></div></div>
    <div class="dotshow" id="dotshow">
      <canvas class="ds-dots" aria-hidden="true"></canvas>
      <div class="ds-copy">
        <span class="ds-eye" aria-hidden="true"><span id="ds-count">01 / ${String(dotItems.length).padStart(2, "0")}</span></span>
        <b id="ds-name">${esc(dot0.name)}</b>
        <small id="ds-cat">${esc(dot0.meta)}</small>
        <a class="ds-open" id="ds-open" href="${dot0.href}">${t("Open it", "Mở hình này")} <span aria-hidden="true">→</span></a>
        <div class="ds-picks" role="group" aria-label="${t("Logos and icons in the show", "Logo và icon đang trình chiếu")}">${dotItems.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}" title="${esc(d.name)}">${d.pick}<span class="sr-only">${esc(d.name)}</span><i aria-hidden="true"></i></button>`).join("")}</div>
      </div>
      <div class="ds-art" role="img" aria-label="${esc(dot0.name)}" id="ds-art"></div>
    </div>
    <script type="application/json" id="ds-data">${JSON.stringify(dotItems.map(({ pick, ...d }) => d)).replace(/</g, "\\u003c")}</script>
  </section>` : "";

  // ---- Bảng màu: every brand and bank colour, sorted by hue.
  const hsl = (hex) => {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    let h = 0;
    if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, s, l];
  };
  // Identical colours share one swatch (dozens of tiles sit on plain white).
  const shared = new Map();
  for (const s of [
    ...brands.map((b) => ({ id: b.id, name: b.name, hex: b.background.toUpperCase(), kind: catName(b.category), img: `thumbs/brands/${b.id}.png` })),
    ...banks.map((b) => ({ id: b.id, name: b.name, hex: b.color.toUpperCase(), kind: t("Bank", "Ngân hàng"), img: b.logos.color ? `logos/${b.logos.color.file}` : "" })),
  ]) shared.has(s.hex) ? shared.get(s.hex).more++ : shared.set(s.hex, { ...s, more: 0 });
  const grey = (c) => c.hsl[1] < 0.15 || c.hsl[2] > 0.94 || c.hsl[2] < 0.08;
  const swatches = [...shared.values()].map((s) => ({ ...s, hsl: hsl(s.hex) }))
    .sort((a, b) => {
      const ga = grey(a), gb = grey(b);
      if (ga !== gb) return ga ? 1 : -1;
      if (ga) return b.hsl[2] - a.hsl[2];
      // Start the circle a little before red, so reds sit together at the front.
      const ha = Math.floor(((a.hsl[0] + 20) % 360) / 12), hb = Math.floor(((b.hsl[0] + 20) % 360) / 12);
      return ha - hb || b.hsl[2] - a.hsl[2];
    });
  const who = (s) => (s.more ? `${s.name} +${s.more}` : s.name);
  const nLogos = brands.length + banks.length;
  const wall = `<section class="cross sec" id="colours" aria-labelledby="cw-title">
    <div class="sec-head"><div><span class="eyebrow">${t("Colours", "Bảng màu")}</span><h2 id="cw-title">${t(`${swatches.length} colours from ${nLogos} logos, sorted by hue`, `${swatches.length} màu từ ${nLogos} logo, xếp theo sắc độ`)}</h2>
      <p class="lead">${t("Every tile and bank colour in the library, with repeats merged. Point at one to see whose it is, click to copy the hex. Use it for a fallback tile, a chart series or a theme that matches the logo.", "Mọi màu nền tile và màu ngân hàng trong thư viện, màu trùng gộp làm một. Trỏ vào một ô để xem màu của ai, bấm để chép mã hex. Dùng cho tile dự phòng, màu biểu đồ hay giao diện hợp với logo.")}</p></div></div>
    <div class="cw">
      <div class="cw-grid" id="cw-grid">${swatches.map((s) => `<button type="button" style="background:${s.hex}" data-copy="${s.hex}" data-copy-label="${t("Copied", "Đã chép")} ${s.hex} · ${esc(who(s))}" data-name="${esc(who(s))}" data-kind="${esc(s.more ? UI.logos.replace("{n}", s.more + 1) : s.kind)}" data-id="${s.id}" data-img="${s.img}" aria-label="${esc(who(s))} ${s.hex}"></button>`).join("")}</div>
      <div class="cw-read" id="cw-read" aria-live="polite"><span class="cw-chip" style="background:${swatches[0].hex}"></span><span><b>${esc(who(swatches[0]))}</b><small>${swatches[0].hex} · ${esc(swatches[0].kind)}</small></span></div>
    </div>
  </section>`;

  // ---- Ý tưởng: what to build, starting from the statement above.
  const byCat = [...stmt.reduce((m, l) => m.set(l.brand.category, (m.get(l.brand.category) || 0) + l.amount), new Map())].sort((a, b) => b[1] - a[1]);
  const top = byCat[0][1];
  const plate = (b) => `<span class="ib-plate"><img src="logos/${b.logos.color.file}" alt="${esc(b.name)}"${wh(b.logos.color)} loading="lazy"></span>`;
  const tiny = (b) => `<img class="ib-sq" src="thumbs/brands/${b.id}.png" alt="${esc(b.name)}" width="30" height="30" loading="lazy" style="background:${b.background}">`;
  const ideas = [
    [t("Expense tracker", "Theo dõi chi tiêu"), t("Turn raw statement lines into brands, logos and categories with one call, then group them by month.", "Biến từng dòng sao kê thành thương hiệu, logo và nhóm chi tiêu chỉ bằng một lệnh, rồi gom theo tháng."), "matchBrand(line.text)", stmt.slice(0, 5).map((l) => tiny(l.brand)).join("")],
    [t("Bank picker", "Chọn ngân hàng"), t("A checkout or transfer form where people pick their bank by its logo, not by a code they have to remember.", "Form thanh toán hay chuyển khoản cho người dùng chọn ngân hàng bằng logo, không phải nhớ mã."), "<BankLogo bank={id} height={20} />", ["vcb", "tcb", "mbb", "bidv"].map((id) => banks.find((b) => b.id === id)).filter((b) => b?.logos.color).map(plate).join("")],
    [t("Cashback rules", "Luật hoàn tiền"), t("Show which shops a card's “5% on dining” really covers, using the MCCs each brand charges under.", "Cho thấy “hoàn 5% ăn uống” của một thẻ thật ra áp dụng cho quán nào, dựa vào mã MCC mỗi thương hiệu dùng."), 'b.mccs.includes("5812")', ["5812", "5814", "5411", "5541"].map((c) => `<span class="mini">${c}</span>`).join("")],
    [t("Menus and food apps", "Thực đơn và app ẩm thực"), t("Drawn dish icons and round seals for menus, food blogs, recipe apps and travel guides, north to south.", "Icon món ăn vẽ tay và con dấu tròn cho thực đơn, blog ẩm thực, app công thức và cẩm nang du lịch, từ Bắc vào Nam."), '<DishLogo dish="pho-bo" tile />', dishes.slice(0, 5).map((d) => `<img class="ib-sq" src="logos/${d.logos.icon.file}" alt="${esc(d.name)}" width="30" height="30" loading="lazy" style="background:${d.background}">`).join("")],
  ];
  const build = `<section class="cross sec" id="ideas" aria-labelledby="ideas-title">
    <div class="sec-head"><div><span class="eyebrow">${t("Build with it", "Làm gì với nó")}</span><h2 id="ideas-title">${t("Ideas for your next app", "Ý tưởng cho app tiếp theo của bạn")}</h2>
      <p class="lead">${t("A month of card payments, matched to brands and grouped by category, is most of a budgeting app already. Here is that screen, and three more ideas the data is ready for.", "Một tháng giao dịch thẻ, khớp với thương hiệu và gom theo nhóm chi tiêu, đã gần thành một app quản lý tiền. Đây là màn hình đó, và thêm ba ý tưởng mà dữ liệu đã sẵn sàng.")}</p></div></div>
    <div class="ideas">
      <div class="phone" aria-label="${t("Sample spending screen built from a month of card payments", "Màn hình chi tiêu mẫu dựng từ một tháng giao dịch thẻ")}">
        <div class="ph-top"><span>${t("Spending in November", "Chi tiêu tháng 11")}</span><b>${vnd(total)}</b></div>
        <ol class="ph-cats">${byCat.map(([c, n]) => `<li><span>${esc(catName(c))}</span><em>${vnd(n)}</em><i style="--w:${Math.max(6, Math.round((n / top) * 100))}%"></i></li>`).join("")}</ol>
        <ol class="ph-list">${stmt.slice().sort((a, b) => b.amount - a.amount).slice(0, 5).map((l) => `<li><img src="thumbs/brands/${l.brand.id}.png" alt="" width="30" height="30" loading="lazy" style="background:${l.brand.background}"><span>${esc(l.brand.name)}<small>${l.d} · ${esc(catName(l.brand.category))}</small></span><b>−${vnd(l.amount)}</b></li>`).join("")}</ol>
      </div>
      <div class="idea-grid">${ideas.map(([title, text, api, art]) => `<div class="idea"><div class="ib-art">${art}</div><h3>${title}</h3><p>${text}</p><code>${esc(api)}</code></div>`).join("")}</div>
    </div>
  </section>`;

  // ---- Đóng góp & hỏi đáp.
  const faq = VI ? [
    ["Có được dùng các logo này trong app thương mại không?", `Mã nguồn và dữ liệu theo MIT. Logo ngân hàng và thương hiệu vẫn là nhãn hiệu của chủ sở hữu: dùng chúng để chỉ đúng ngân hàng hay cửa hàng, như cạnh một thẻ hay một giao dịch, và theo hướng dẫn thương hiệu của chủ sở hữu. Hình món ăn vẽ riêng cho vnlogos và theo MIT cùng mã nguồn. <a href="${REPO}/blob/main/TRADEMARKS.md">Đọc ghi chú về nhãn hiệu</a>.`],
    ["Logo lấy từ đâu?", "Tile thương hiệu phần lớn là icon ứng dụng chính thức của thương hiệu trên App Store Việt Nam, hoặc bộ logo chính thức đặt trên nền vuông. Logo ngân hàng lấy từ website của từng ngân hàng hoặc Wikimedia Commons."],
    ["Tìm kiếm có cần gõ dấu không?", "Không. Bộ tìm kiếm bỏ dấu và đ, nên <code>pho</code> ra Phở, <code>banh mi</code> ra Bánh mì Huỳnh Hoa, và một dòng sao kê viết hoa vẫn khớp đúng thương hiệu. Bạn cũng tìm được theo mã MCC, như <code>5812</code>."],
    ["Có chạy offline được không?", "Được. File nằm sẵn trong gói npm, <code>vnlogos/inline</code> cho mọi logo dạng data URI, và <code>npx vnlogos add</code> ghi ảnh thẳng vào file component. Không có gì phải tải lúc chạy."],
    ["Tôi là chủ thương hiệu và muốn sửa hoặc gỡ logo.", `Hãy mở một <a href="${REPO}/issues/new?template=removal.yml">yêu cầu gỡ logo</a>. Yêu cầu từ chủ sở hữu được xử lý ngay trong bản phát hành kế tiếp.`],
  ] : [
    ["Can I use these logos in a commercial app?", `The code and data are MIT. The bank and brand logos stay trademarks of their owners: use them to identify the bank or shop, as next to a card or a transaction, and follow the owner's brand guidelines. The dish drawings were made for vnlogos and are MIT with the code. <a href="${REPO}/blob/main/TRADEMARKS.md">Read the trademark notes</a>.`],
    ["Where do the logos come from?", "Brand tiles are mostly the brand's own app icon from the Vietnamese App Store, or its official logo set on a square tile. Bank logos come from each bank's website or Wikimedia Commons."],
    ["Do I have to type the accents to search?", "No. Search folds accents and đ, so <code>pho</code> finds Phở, <code>banh mi</code> finds Bánh mì Huỳnh Hoa, and a statement line in capitals still matches its brand. You can also search by MCC, like <code>5812</code>."],
    ["Does it work offline?", "Yes. The files ship inside the npm package, <code>vnlogos/inline</code> gives every logo as a data URI, and <code>npx vnlogos add</code> writes the image into the component file itself. Nothing is fetched at runtime."],
    ["I own a brand and want it changed or removed.", `Open a <a href="${REPO}/issues/new?template=removal.yml">removal request</a>. Requests from the owner are handled in the next release.`],
  ];
  const help = `<section class="cross sec help" id="contribute" aria-labelledby="help-title">
    <div class="help-in">
      <div>
        <span class="eyebrow">${t("Contribute", "Đóng góp")}</span><h2 id="help-title">${t("Missing a logo? Bring it in", "Thiếu logo? Thêm vào nhé")}</h2>
        <p class="lead">${t("The library grows one issue at a time. If you saw it on a shop sign, a menu or a statement and it is not here, it should be.", "Thư viện lớn dần theo từng issue. Bạn thấy nó trên biển hiệu, thực đơn hay sao kê mà ở đây chưa có, thì nó nên có.")}</p>
        <ol class="steps">${t(`
          <li><b>Send a request</b><span>Name the bank, brand, dish or icon you need. Startups can bring their own logo.</span></li>
          <li><b>Point to an official file</b><span>The brand's website, its app icon or its press kit. No redrawn or fan-made logos.</span></li>
          <li><b>It ships in the next release</b><span>With colours, aliases and MCCs filled in, and <code>npx vnlogos add</code> picks it up.</span></li>`, `
          <li><b>Gửi yêu cầu</b><span>Ghi tên ngân hàng, thương hiệu, món ăn hay icon bạn cần. Startup có thể gửi logo của chính mình.</span></li>
          <li><b>Chỉ ra file chính thức</b><span>Website của thương hiệu, icon ứng dụng hoặc bộ tài liệu báo chí. Không nhận logo vẽ lại hay tự chế.</span></li>
          <li><b>Có trong bản phát hành kế tiếp</b><span>Kèm đủ màu, bí danh và mã MCC, và <code>npx vnlogos add</code> dùng được ngay.</span></li>`)}
        </ol>
        <div class="downloads"><a class="btn solid" href="${R}request/"><svg class="vn-mark" viewBox="0 0 64 64" width="16" height="16" aria-hidden="true">${DRUM}</svg>${t("Request a logo or icon", "Yêu cầu logo, icon")}</a><a class="btn" href="${REPO}/blob/main/CONTRIBUTING.md">${t("Contributing guide", "Hướng dẫn đóng góp")} ${icon.arrow}</a></div>
      </div>
      <div>
        <span class="eyebrow">${t("FAQ", "Hỏi đáp")}</span>
        <div class="faq">${faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${a}</p></details>`).join("")}</div>
      </div>
    </div>
  </section>`;

  const body = `<main id="main" class="frame">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy" data-enter>
      <span class="pill"><i></i>${t(`Made in Vietnam · ${ALL} logos & icons · MIT`, `Làm tại Việt Nam · ${ALL} logo & icon · MIT`)}</span>
      <h1 id="hero-title">${t("Vietnamese logos and icons, ready for your app", "Logo và icon Việt Nam, sẵn sàng cho app của bạn")}</h1>
      <p class="viet">${t("Brands, food, cafés, banks and places", "Thương hiệu, quán ăn, cà phê, ngân hàng, địa danh")}</p>
      <p class="sub">${t(`${brands.length} brands, from street stalls and cafés to shops, airlines and apps, plus ${banks.length} banks, ${dishes.length} hand-drawn dishes and ${lines.length} line icons of places across the country. Download a file, restyle a dish or line icon in Logo Studio, or add a React component with one command.`, `${brands.length} thương hiệu, từ xe đồ ăn đường phố, quán cà phê đến cửa hàng, hãng bay và ứng dụng, cùng ${banks.length} ngân hàng, ${dishes.length} món ăn vẽ tay và ${lines.length} line icon địa danh khắp cả nước. Tải file về, chỉnh món ăn hay line icon trong Logo Studio, hoặc thêm component React bằng một lệnh.`)}</p>
      <form class="find" role="search" action="#logos" id="hero-find"><label class="sr-only" for="hero-q">${t("Search logos", "Tìm logo")}</label>${icon.search}
        <input id="hero-q" type="search" placeholder="${t("highlands, phở, áo dài…", "highlands, phở, áo dài…")}" autocomplete="off" spellcheck="false"><button type="submit">${t("Search", "Tìm")}</button></form>
      <div class="pm-row"><span class="pm-label" id="install-label">${t("Install vnlogos", "Cài vnlogos")}</span>${installBlk("hero-pm").replace("data-tabs>", 'data-tabs role="group" aria-labelledby="install-label">')}</div>
    </div>
    <div class="drum" aria-hidden="true">
      ${drum()}
      <div class="orbit o1">${orbit(inner, 150)}</div>
      <div class="orbit o2">${orbit(outer.slice(0, 12), 233)}</div>
    </div>
  </section>

  <section class="strip" aria-label="${t("Logos in the library", "Logo trong thư viện")}">
    <p>${t("From the phở stall and the corner café to supermarkets, airlines and banks", "Từ quán phở, quán cà phê đầu ngõ đến siêu thị, hãng bay và ngân hàng")}</p>
    ${rail(brandRail, false, 110)}
    ${rail(mixRail, true, 120)}
  </section>

  ${statsBand}


  <section class="cross sec" id="logos" aria-labelledby="logos-title">
    <div class="sec-head"><div><span class="eyebrow">${t("Browse", "Duyệt")}</span><h2 id="logos-title">${t(`Search ${ALL} logos and icons`, `Tìm trong ${ALL} logo và icon`)}</h2>
      <p class="lead">${t(`${SAMPLE} picked at random from the whole library. Search by name, place or MCC to find any of the rest, or shuffle for another ${SAMPLE}.`, `${SAMPLE} logo chọn ngẫu nhiên từ cả thư viện. Tìm theo tên, địa danh hay mã MCC để ra bất kỳ logo nào còn lại, hoặc xáo để xem ${SAMPLE} logo khác.`)}</p></div></div>
    <div class="bar">
      <label class="find"><span class="sr-only">${t("Search logos", "Tìm logo")}</span>${icon.search}<input id="q" type="search" placeholder="${t(`Search ${COUNT + dishes.length} logos and ${lines.length} icons…`, `Tìm trong ${COUNT + dishes.length} logo và ${lines.length} icon…`)}" autocomplete="off" spellcheck="false"><kbd>/</kbd></label>
      <div class="seg" role="group" aria-label="${t("Logo colour", "Màu logo")}"><button type="button" data-mode="color" aria-pressed="true">${t("Color", "Màu")}</button><button type="button" data-mode="mono" aria-pressed="false">${t("Mono", "Một màu")}</button></div>
      <button class="btn shuffle" type="button" id="shuffle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>${t("Shuffle", "Xáo")}</button>
      <span class="count" id="count" aria-live="polite">${UI.sample.replace("{n}", SAMPLE).replace("{m}", ALL)}</span>
    </div>
    <div class="chips cats" role="group" aria-label="${t("Filter by category", "Lọc theo nhóm")}">${chips}</div>
    <div class="grid" id="grid" data-sample="${SAMPLE}">${gridCards}
      <p class="empty" id="empty" hidden>${t("No logo matches that yet.", "Chưa có logo nào khớp.")} <a href="${R}request/" id="empty-ask">${t("Request it", "Gửi yêu cầu")}</a>.</p></div>
  </section>

  ${studio}

  <section class="cross sec" id="dishes" aria-labelledby="dishes-title">
    <div class="sec-head"><div><span class="eyebrow">${t("Dishes", "Món ăn")}</span><h2 id="dishes-title">${t(`${dishes.length} dishes, north to south`, `${dishes.length} món ăn, từ Bắc vào Nam`)}</h2>
      <p class="lead">${t("From beef noodle soup to iced milk coffee, drawn for vnlogos. Each dish has an icon on a clear ground and a round seal with its name and hometown, both SVG.", "Từ phở bò đến cà phê sữa đá, vẽ riêng cho vnlogos. Mỗi món có một icon nền trong và một con dấu tròn ghi tên món và quê của món, đều là SVG.")}</p></div></div>
    <div class="regions">${Object.entries(REGION).map(([k, label]) => `<div class="region"><h3>${label}</h3><div class="seals">${dishes.filter((d) => d.region === k).map((d) => `<a href="logo/${d.id}/" title="${esc(d.name)} · ${esc(d.place)}"><img src="logos/${d.logos.seal.file}" alt="${esc(d.name)}" width="96" height="96" loading="lazy"></a>`).join("")}</div></div>`).join("")}</div>
    ${blk("dish.tsx", `import { DishLogo } from "vnlogos/react";\n\n<DishLogo dish="pho-bo" size={48} tile />\n<DishLogo dish="bun-bo-hue" variant="seal" size={96} />`, "js")}
  </section>

  ${reel}

  ${dotSec}

  ${wall}

  <section class="cross sec" aria-labelledby="ways-title">
    <div class="sec-head"><div><span class="eyebrow">${t("Use it", "Cách dùng")}</span><h2 id="ways-title">${t("Three ways to put a logo in your app", "Ba cách đưa logo vào app")}</h2>
      <p class="lead">${t("Write a component into your project, import from the package, or link the file from a CDN.", "Ghi component vào dự án, import từ gói npm, hoặc dẫn file từ CDN.")}</p></div></div>
    <div class="ways">
      <div class="box">
        <div class="term"><span class="dim">$</span> npx vnlogos add vcb highlands<br><span class="ok">✓</span> components/logos/vcb.tsx<br><span class="ok">✓</span> components/logos/highlands.tsx</div>
        <h3>${t("Add it as a component", "Thêm dạng component")}</h3><p>${t("One file per logo, the image inside it. Yours to edit, nothing to keep updated. Works with npx, pnpm dlx, yarn dlx and bunx.", "Mỗi logo một file, ảnh nằm ngay trong đó. Bạn tự sửa thoải mái, không phải cập nhật gì. Chạy được với npx, pnpm dlx, yarn dlx và bunx.")}</p>
      </div>
      <div class="box">
        <div class="duo"><span class="plate"><img src="logos/${sample.logos.color.file}" alt="${t("HSBC logo in colour", "Logo HSBC bản màu")}"${wh(sample.logos.color)}></span><span class="plate dark" role="img" aria-label="${t("HSBC logo in one colour", "Logo HSBC bản một màu")}">${mask(sample, "")}</span></div>
        <h3>${t("Colour or mono", "Màu hoặc một màu")}</h3><p>${t("Wordmarks as published, or drawn in any one colour to sit on your own background.", "Logo chữ như bản gốc, hoặc vẽ bằng một màu bất kỳ để đặt lên nền của bạn.")}</p>
      </div>
      <div class="box">
        ${blk("app.tsx", `import { BrandTile } from "vnlogos/react";\n\n<BrandTile brand="gs25" size={44} />`, "js")}
        <h3>${t("Or use the package", "Hoặc dùng gói npm")}</h3><p>${t("Typed data, PNG and SVG files, data URIs and React components. No dependencies.", "Dữ liệu có kiểu, file PNG và SVG, data URI và component React. Không phụ thuộc thư viện nào.")}</p>
      </div>
    </div>
  </section>

  ${build}

  ${help}
</main>`;
  writeFileSync(join(out, "index.html"), page({
    rootPath: R, active: "logos", canonical: "",
    title: t("vnlogos · Vietnamese logos and icons: brands, food, cafés, banks", "vnlogos · Logo và icon Việt Nam: thương hiệu, ẩm thực, cà phê, ngân hàng"),
    description: t(`${ALL} Vietnamese logos and icons: ${brands.length} brands, ${banks.length} banks, ${dishes.length} dishes and ${lines.length} line icons of places. Restyle the dishes and line icons in Logo Studio, or add any logo with npx vnlogos add.`, `${ALL} logo và icon Việt Nam: ${brands.length} thương hiệu, ${banks.length} ngân hàng, ${dishes.length} món ăn và ${lines.length} line icon địa danh. Chỉnh màu, nền, viền cho món ăn và line icon trong Logo Studio, hoặc thêm logo bằng npx vnlogos add.`),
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
  const files = [color && [kind === "brand" ? "Tile" : t("Colour", "Màu"), color], mono && [t("Mask", "Mask"), mono]].filter(Boolean);
  const group = kind === "bank" ? "Banks" : e.category;
  const host = kind === "bank" ? new URL(e.cardsUrl).host.replace(/^www\./, "") : "";

  const desc = VI ? (kind === "bank"
    ? `${e.name} là một trong ${banks.length} ngân hàng phát hành thẻ tín dụng ở Việt Nam có trong vnlogos. ${color ? `Logo chữ có dạng ${color.format.toUpperCase()}${e.oneColour ? " và vẽ được bằng một màu bất kỳ" : ""}, sẵn sàng để chép, tải về, hoặc thêm vào app React dạng component.` : "Chưa có file logo; gói npm sẽ in tên ngân hàng thay vào."}`
    : `${e.name} xuất hiện trên sao kê thẻ ở Việt Nam trong nhóm ${catName(e.category).toLowerCase()}, thường với mã MCC ${e.mccs.join(" hoặc ")}. Logo là tile vuông ${color.width} px trên màu thương hiệu, sẵn sàng để chép, tải về, hoặc thêm vào app React dạng component.`)
    : kind === "bank"
    ? `${e.name} is one of ${banks.length} banks in vnlogos that issue credit cards in Vietnam. ${color ? `Its wordmark comes as ${color.format.toUpperCase()}${e.oneColour ? " and draws in any one colour" : ""}, ready to copy, download, or add to a React app as a component.` : "There is no logo file for it yet; the package prints the name instead."}`
    : `${e.name} shows up on Vietnamese card statements under ${e.category.toLowerCase()}, usually with MCC ${e.mccs.join(" or ")}. Its logo is a ${color.width} px square tile on the brand colour, ready to copy, download, or add to a React app as a component.`;

  const variants = kind === "brand"
    ? `<button type="button" data-variant="color" aria-pressed="true">Tile</button><button type="button" data-variant="mono" aria-pressed="false">${t("Mono", "Một màu")}</button>`
    : color ? `<button type="button" data-variant="color" aria-pressed="true">${t("Colour", "Màu")}</button>${e.oneColour ? `<button type="button" data-variant="mono" aria-pressed="false">${t("Mono", "Một màu")}</button>` : ""}` : "";
  const art = !color
    ? `<span class="none">${esc(e.name)}</span>`
    : kind === "brand"
      ? `<img class="sq" id="art" src="${R}logos/${color.file}" alt="${t(`${esc(e.name)} logo`, `Logo ${esc(e.name)}`)}" width="190" height="190">`
      : `<img class="wm" id="art" src="${R}logos/${color.file}" alt="${t(`${esc(e.name)} logo`, `Logo ${esc(e.name)}`)}"${wh(color)}>${mask(e, R, "mask wm-mask")}`;
  const brandBg = kind === "brand" ? e.background : e.color;
  const svg = color ? svgSrc(kind, e, "color", R) : null;
  const svgMono = kind === "bank" && color ? svgSrc(kind, e, "mono", R) : null;
  // SVG downloads for the files that only ship as PNG; a shipped SVG is already in `files`.
  const svgDownloads = [
    svg && color.format !== "svg" && [kind === "brand" ? "Tile" : t("Colour", "Màu"), svg],
    svgMono && mono?.format !== "svg" && [t("Mask", "Mask"), svgMono],
  ].filter(Boolean);

  const swatch = (label, hex) => `<button class="swatch" type="button" data-copy="${hex}" data-copy-label="${UI.copied} ${hex}" aria-label="${t("Copy", "Chép")} ${label} ${hex}"><i style="background:${hex}"></i>${hex}</button>`;
  const facts = kind === "brand" ? [
    [t("Brand colour", "Màu thương hiệu"), swatch(t("brand colour", "màu thương hiệu"), e.background)],
    [t("Mark colour", "Màu biểu tượng"), swatch(t("mark colour", "màu biểu tượng"), e.foreground)],
    [t("Category", "Nhóm"), `<a class="mini" href="${R}./#logos" data-goto-cat="${esc(e.category)}">${esc(catName(e.category))}</a>`],
    ["MCC", e.mccs.map((m) => `<span class="mini">${m}</span>`).join("")],
    ...(e.aliases.length ? [[t("On statements", "Trên sao kê"), e.aliases.slice(0, 4).map((a) => `<span class="mini">${esc(a)}</span>`).join("")]] : []),
    ["File", `PNG · ${color.width}×${color.height} · ${kb(color.bytes)}`],
  ] : [
    [t("Brand colour", "Màu thương hiệu"), swatch(t("brand colour", "màu thương hiệu"), e.color)],
    [t("Accent", "Màu phụ"), swatch(t("accent colour", "màu phụ"), e.accent)],
    [t("Category", "Nhóm"), `<a class="mini" href="${R}./#logos" data-goto-cat="Banks">${catName("Banks")}</a>`],
    [t("Files", "File"), files.length ? files.map(([v, f]) => `${v} ${f.format.toUpperCase()}`).join(" · ") : t("None yet", "Chưa có")],
    [t("One colour", "Một màu"), e.oneColour ? t("Yes, as a CSS mask", "Có, qua CSS mask") : color ? t("No, the file has a solid box", "Không, file có nền đặc") : t("None yet", "Chưa có")],
    [t("Credit cards", "Thẻ tín dụng"), `<a href="${esc(e.cardsUrl)}" rel="noopener">${esc(host)} ${icon.ext}</a>`],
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
    <nav class="crumbs" aria-label="${t("Breadcrumb", "Đường dẫn")}"><a class="back" href="${R}./#logos">${icon.back} ${t("Back", "Quay lại")}</a><a href="${R}./#logos">Logo${t("s", "")}</a>/<a href="${R}./#logos" data-goto-cat="${esc(group)}">${esc(catName(group))}</a>/<b>${esc(e.name)}</b></nav>
    <h1>${esc(e.name)} logo</h1>
    <p>${esc(desc)}</p>
  </div>
  <section class="show" aria-label="${t("Preview and details", "Xem trước và thông tin")}" style="--brand:${brandBg}">
    <div class="viewer">
      <div class="canvas" id="canvas" data-bg="light">${art}
        ${color ? `<div class="canvas-tools">${copySvgButton(e.name, svg, { mono: svgMono })}<button class="ibtn" type="button" data-copy="${CDN}/logos/${color.file}" data-copy-label="${t("Copied the CDN link", "Đã chép link CDN")}" aria-label="${t("Copy CDN link", "Chép link CDN")}">${icon.link}</button><a class="ibtn" id="dl" href="${R}logos/${color.file}" download aria-label="${t("Download", "Tải về")}">${icon.down}</a></div>` : ""}
      </div>
      <div class="viewer-foot">
        <div class="seg" role="group" aria-label="${t("Variant", "Phiên bản")}">${variants}</div>
        <div class="dots" role="group" aria-label="${t("Background", "Nền")}">
          <button type="button" data-bg="light" aria-pressed="true" aria-label="${t("White background", "Nền trắng")}"></button>
          <button type="button" data-bg="dark" aria-pressed="false" aria-label="${t("Black background", "Nền đen")}"></button>
          <button type="button" data-bg="grid" aria-pressed="false" aria-label="${t("Checkered background", "Nền ô caro")}"></button>
          <button type="button" data-bg="brand" aria-pressed="false" aria-label="${t("Brand colour background", "Nền màu thương hiệu")}" style="background:${brandBg}"></button>
        </div>
      </div>
    </div>
    <div>
      <div class="facts">${facts.map(([k, v]) => `<div class="fact"><span>${k}</span><span class="val">${v}</span></div>`).join("")}</div>
      <div class="side-cta">${drum(46)}<p><b>${t("Missing a logo?", "Thiếu logo?")}</b>${t("Ask for a bank or brand and we will add it.", "Yêu cầu ngân hàng hay thương hiệu, chúng tôi sẽ thêm vào.")} <a href="${R}request/">${t("Request a logo", "Gửi yêu cầu")}</a></p></div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="use-title">
    <h2 id="use-title">${t(`Use the ${esc(e.name)} logo`, `Dùng logo ${esc(e.name)}`)}</h2>
    <p class="lead" style="margin-bottom:22px">${color ? t("Add it as a component, import it from the package, or link the file.", "Thêm dạng component, import từ gói npm, hoặc dẫn link tới file.") : t("There is no file yet. The package components print the name until one is added.", "Chưa có file. Component trong gói sẽ in tên cho tới khi có file.")}</p>
    ${color ? useBlock({
      R, name: e.name, svg,
      cli: `add ${e.id}`,
      cliNote: t(`Writes <code>components/logos/${e.id}.tsx</code> with the logo inside (<code>.jsx</code> without a tsconfig).`, `Ghi file <code>components/logos/${e.id}.tsx</code> có sẵn logo bên trong (<code>.jsx</code> nếu không có tsconfig).`),
      panes: [
        ["React", usage, "js"],
        ["shadcn", `npx shadcn@latest add ${SITE}r/${e.id}.json`, "", t(`Written to your components folder, so the import is <code>@/components/${e.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${e.id}</code>.`)],
        [t("Package", "Gói npm"), pkgUse, "js"],
        ["HTML", html, "js"],
      ],
      downloads: [
        ...files.map(([v, f]) => [`${v} ${f.format.toUpperCase()}`, `${R}logos/${f.file}`]),
        ...svgDownloads.map(([v, src]) => [`${v} SVG`, src]),
      ],
    }) : `<a class="btn" href="${REPO}/issues/new?template=add-logo.yml">${t("Send an official file", "Gửi file chính thức")}</a>`}
  </section>

  ${related ? `<section class="cross sec" aria-labelledby="rel-title"><div class="sec-head"><h2 id="rel-title">${kind === "bank" ? t("Other banks", "Ngân hàng khác") : t("Related logos", "Logo liên quan")}</h2></div><div class="grid">${related}</div>
    <p class="tm">${t(`${esc(e.name)} and its logo are trademarks of their owner. vnlogos is not affiliated with or endorsed by ${esc(e.name)}; the logo is here to identify ${kind === "bank" ? "the bank" : "the brand"}. Follow the owner's brand guidelines. Own this brand and want it changed or removed? <a href="${REPO}/issues/new?template=removal.yml">Tell us</a>.`, `${esc(e.name)} và logo của nó là nhãn hiệu của chủ sở hữu. vnlogos không liên kết với và không được ${esc(e.name)} bảo trợ; logo ở đây để nhận ra ${kind === "bank" ? "ngân hàng" : "thương hiệu"}. Hãy theo hướng dẫn thương hiệu của chủ sở hữu. Bạn là chủ thương hiệu và muốn sửa hoặc gỡ? <a href="${REPO}/issues/new?template=removal.yml">Báo cho chúng tôi</a>.`)}</p></section>` : ""}
</main>`;
  writeFileSync(join(dir, "index.html"), page({
    rootPath: R, active: "logos", canonical: `logo/${e.id}/`,
    title: t(`${e.name} logo · PNG, SVG and React · vnlogos`, `Logo ${e.name} · PNG, SVG và React · vnlogos`),
    description: desc,
    body, scripts: ["logo.js"],
    image: color ? `logos/${color.file}` : undefined,
  }));

  // shadcn registry item.
  const source = componentSource(e, kind, join(root, "logos"), { ts: true });
  if (source && !VI) {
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
  const desc = t(`${e.name} (${e.english}) is a dish from ${e.place}, in ${REGION_LONG[e.region]}. vnlogos draws it as an icon and a round seal logo, both SVG, ready to download or add to a React app.`,
    `${e.name} là món ăn của ${e.place}, ${REGION_LONG[e.region]}. vnlogos vẽ món này thành một icon và một con dấu tròn, đều là SVG, sẵn sàng để tải về hoặc thêm vào app React.`);
  const swatch = (label, hex) => `<button class="swatch" type="button" data-copy="${hex}" data-copy-label="${UI.copied} ${hex}" aria-label="${t("Copy", "Chép")} ${label} ${hex}"><i style="background:${hex}"></i>${hex}</button>`;
  const facts = [
    [t("Name", "Tên"), `<span lang="vi">${esc(e.name)}</span>`],
    [t("English", "Tiếng Anh"), `<span lang="en">${esc(e.english)}</span>`],
    [t("Region", "Vùng"), `<a class="mini" href="${R}./#logos" data-goto-cat="Dishes">${REGION[e.region]}</a> <span class="mini">${esc(e.place)}</span>`],
    [t("Tile colour", "Màu tile"), swatch(t("tile colour", "màu tile"), e.background)],
    [t("Seal colour", "Màu con dấu"), swatch(t("seal colour", "màu con dấu"), e.color)],
    [t("Files", "File"), `Icon SVG · ${kb(ic.bytes)} · ${t("Seal", "Con dấu")} SVG · ${kb(seal.bytes)}`],
  ];
  const usage = `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} size={48} tile />\n<${name} variant="seal" size={96} />`;
  const pkgUse = `import { getDish } from "vnlogos";\nimport { DishLogo } from "vnlogos/react";\nimport icon from "vnlogos/${ic.file}";\n\ngetDish("${e.id}");\n<DishLogo dish="${e.id}" size={48} />`;
  const html = `<img src="${CDN}/logos/${ic.file}"\n     width="48" height="48" alt="${e.name}">`;
  const related = dishes.filter((d) => d.region === e.region && d.id !== e.id).map((d) => card("dish", d, R)).join("");
  const body = `<main id="main" class="frame">
  <div class="page-head">
    <nav class="crumbs" aria-label="${t("Breadcrumb", "Đường dẫn")}"><a class="back" href="${R}./#logos">${icon.back} ${t("Back", "Quay lại")}</a><a href="${R}./#logos">Logo${t("s", "")}</a>/<a href="${R}./#logos" data-goto-cat="Dishes">${catName("Dishes")}</a>/<b>${esc(e.name)}</b></nav>
    <h1 lang="vi">${esc(e.name)}</h1>
    <p>${esc(desc)}</p>
  </div>
  <section class="show" aria-label="${t("Preview and details", "Xem trước và thông tin")}" style="--brand:${e.background}">
    <div class="viewer">
      <div class="canvas" id="canvas" data-bg="brand"><img class="dish-art" id="art" src="${R}logos/${ic.file}" data-icon="${R}logos/${ic.file}" data-seal="${R}logos/${seal.file}" alt="${esc(e.name)}" width="240" height="240">
        <div class="canvas-tools">${copySvgButton(e.name, `${R}logos/${ic.file}`, { seal: `${R}logos/${seal.file}` })}<button class="ibtn" type="button" data-copy="${CDN}/logos/${ic.file}" data-copy-label="${t("Copied the CDN link", "Đã chép link CDN")}" aria-label="${t("Copy CDN link", "Chép link CDN")}">${icon.link}</button><a class="ibtn" id="dl" href="${R}logos/${ic.file}" download aria-label="${t("Download", "Tải về")}">${icon.down}</a></div>
      </div>
      <div class="viewer-foot">
        <div class="seg" role="group" aria-label="${t("Variant", "Phiên bản")}"><button type="button" data-variant="icon" aria-pressed="true">Icon</button><button type="button" data-variant="seal" aria-pressed="false">${t("Seal", "Con dấu")}</button></div>
        <div class="dots" role="group" aria-label="${t("Background", "Nền")}">
          <button type="button" data-bg="light" aria-pressed="false" aria-label="${t("White background", "Nền trắng")}"></button>
          <button type="button" data-bg="dark" aria-pressed="false" aria-label="${t("Black background", "Nền đen")}"></button>
          <button type="button" data-bg="grid" aria-pressed="false" aria-label="${t("Checkered background", "Nền ô caro")}"></button>
          <button type="button" data-bg="brand" aria-pressed="true" aria-label="${t("Tile colour background", "Nền màu tile")}" style="background:${e.background}"></button>
        </div>
      </div>
    </div>
    <div>
      <div class="facts">${facts.map(([k, v]) => `<div class="fact"><span>${k}</span><span class="val">${v}</span></div>`).join("")}</div>
      <div class="side-cta">${drum(46)}<p><b>${t("Missing a dish?", "Thiếu món?")}</b>${t("Ask for one and we will draw it.", "Yêu cầu một món, chúng tôi sẽ vẽ.")} <a href="${R}request/?kind=icon">${t("Request a dish", "Gửi yêu cầu")}</a></p></div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="use-title">
    <h2 id="use-title">${t(`Use the ${esc(e.name)} icon`, `Dùng icon ${esc(e.name)}`)}</h2>
    <p class="lead" style="margin-bottom:22px">${t("Add it as a component, import it from the package, or link the file.", "Thêm dạng component, import từ gói npm, hoặc dẫn link tới file.")}</p>
    ${useBlock({
      R, name: e.name, svg: `${R}logos/${ic.file}`,
      cli: `add ${e.id}`,
      cliNote: t(`Writes <code>components/logos/${e.id}.tsx</code> with the icon and the seal inside (<code>.jsx</code> without a tsconfig).`, `Ghi file <code>components/logos/${e.id}.tsx</code> có sẵn icon và con dấu bên trong (<code>.jsx</code> nếu không có tsconfig).`),
      panes: [
        ["React", usage, "js"],
        ["shadcn", `npx shadcn@latest add ${SITE}r/${e.id}.json`, "", t(`Written to your components folder, so the import is <code>@/components/${e.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${e.id}</code>.`)],
        [t("Package", "Gói npm"), pkgUse, "js"],
        ["HTML", html, "js"],
      ],
      downloads: [["Icon SVG", `${R}logos/${ic.file}`], [`${t("Seal", "Con dấu")} SVG`, `${R}logos/${seal.file}`]],
    })}
  </section>

  <section class="cross sec" aria-labelledby="rel-title"><div class="sec-head"><h2 id="rel-title">${t(`More dishes from ${REGION_LONG[e.region]}`, `Thêm món ${REGION_LONG[e.region]}`)}</h2></div><div class="grid">${related}</div>
    <p class="tm">${t("The dish drawings are original artwork made for vnlogos and are MIT licensed with the code.", "Hình món ăn là tranh vẽ riêng cho vnlogos và theo giấy phép MIT cùng mã nguồn.")}</p></section>
</main>`;
  writeFileSync(join(dir, "index.html"), page({
    rootPath: R, active: "logos", canonical: `logo/${e.id}/`,
    title: t(`${e.name} icon and logo · SVG and React · vnlogos`, `${e.name}: icon và logo · SVG và React · vnlogos`),
    description: desc, body, scripts: ["logo.js"], image: `logos/${seal.file}`,
  }));
  if (VI) continue;
  mkdirSync(join(out, "r"), { recursive: true });
  writeFileSync(join(out, "r", `${e.id}.json`), JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: e.id, type: "registry:component", title: `${e.name} icon`, description: desc,
    files: [{ path: `logos/${e.id}.tsx`, type: "registry:component", content: componentSource(e, "dish", join(root, "logos"), { ts: true }) }],
  }));
}

// ---------- Line icon pages (icons/<id>/) ----------
// Customise panel under the preview: stroke colour and a drop shadow. logo.js draws them on the
// preview and writes them into what Copy SVG, Download and the source panel give out.
const TUNE_COLOURS = ["#17120E", "#A8541F", "#C0321F", "#2F6B3F", "#1F4E8C", "#E7B14C"];
const TUNE_SHADOW = [["x", "X", -4, 4, 0.25, 0], ["y", "Y", -4, 4, 0.25, 1], ["blur", t("Blur", "Nhoè"), 0, 6, 0.25, 1.5], ["opacity", t("Opacity", "Độ đậm"), 0, 100, 5, 35]];
const tunePanel = (l) => `<div class="tune" id="tune" data-id="${l.id}">
        <div class="tune-row">
          <span class="tune-label">${t("Colour", "Màu")}</span>
          <div class="tune-sw" role="group" aria-label="${t("Stroke colour", "Màu nét")}">
            <button type="button" class="auto" data-color="" aria-pressed="true" title="${t("Text colour (currentColor)", "Màu chữ (currentColor)")}" aria-label="${t("Text colour", "Màu chữ")}"></button>${TUNE_COLOURS.map((c) => `<button type="button" data-color="${c}" aria-pressed="false" style="--c:${c}" title="${c}" aria-label="${c}"></button>`).join("")}
            <label class="tune-pick" title="${t("Any colour", "Màu bất kỳ")}"><input type="color" id="tune-color" value="#A8541F" aria-label="${t("Pick a stroke colour", "Chọn màu nét")}"></label>
          </div>
          <code class="tune-hex" id="tune-hex">currentColor</code>
        </div>
        <div class="tune-row">
          <span class="tune-label">${t("Shadow", "Bóng")}</span>
          <label class="tune-switch"><input type="checkbox" id="tune-shadow"><span>${t("Drop shadow", "Đổ bóng")}</span></label>
          <label class="tune-pick small" id="tune-shadow-pick" title="${t("Shadow colour", "Màu bóng")}" hidden><input type="color" id="tune-shadow-color" value="#000000" aria-label="${t("Pick a shadow colour", "Chọn màu bóng")}"></label>
          <button class="tune-reset" type="button" id="tune-reset">${t("Reset", "Đặt lại")}</button>
        </div>
        <div class="tune-sliders" id="tune-shadow-opts" hidden>${TUNE_SHADOW.map(([k, label, min, max, step, v]) => `
          <label><span>${label}</span><input type="range" data-shadow="${k}" min="${min}" max="${max}" step="${step}" value="${v}"><output>${v}${k === "opacity" ? "%" : ""}</output></label>`).join("")}
        </div>
      </div>`;
{
  const logoIds = new Set([...brands, ...banks, ...dishes].map((x) => x.id));
  const camel = (id) => id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
  for (const l of lines) {
    const R = "../../";
    const dir = join(out, "icons", l.id);
    mkdirSync(dir, { recursive: true });
    const name = componentName(l.id, "line"), file = componentFile(l.id, "line");
    const prov = l.provinceName.replace(/ mới$/, "");
    const where = [...new Set([l.place, l.oldProvince].filter(Boolean))].join(", ");
    const now = prov !== l.oldProvince ? t(` (now part of ${prov})`, ` (nay thuộc ${prov})`) : "";
    const desc = t(`${l.name} is a line icon from ${where}${now}, in ${REGION_LONG[l.region]}. It is a 24 × 24 stroke drawing in currentColor on the same grid as Lucide, MIT licensed: copy the SVG, download it, or add it to a React app.`,
      `${l.name} là line icon về ${where}${now}, ${REGION_LONG[l.region]}. Nét vẽ 24 × 24 bằng currentColor, cùng lưới với Lucide, giấy phép MIT: chép SVG, tải về hoặc thêm vào app React.`);
    const src = `${R}logos/${l.logo.file}`;
    const clash = logoIds.has(l.id) ? " --lines" : "";
    const facts = [
      [t("Province", "Tỉnh, thành"), `<a class="mini" href="${R}icons/#${l.province}">${esc(prov)}</a>`],
      ...(prov !== l.oldProvince ? [[t("Before 1 Jul 2025", "Trước 1/7/2025"), `<span class="mini">${esc(l.oldProvince)}</span>`]] : []),
      ...(l.place ? [[t("Place", "Địa danh"), `<span class="mini" lang="vi">${esc(l.place)}</span>`]] : []),
      [t("Region", "Vùng"), `<span class="mini">${REGION[l.region]}</span>`],
      [t("Grid", "Lưới"), `24 × 24 · ${t("stroke", "nét")} 1.75 · currentColor`],
      ["File", `SVG · ${kb(l.logo.bytes)} · MIT`],
    ];
    const related = lines.filter((x) => x.province === l.province && x.id !== l.id).slice(0, 12).map((x) => card("line", x, R)).join("");
    const body = `<main id="main" class="frame">
  <div class="page-head">
    <nav class="crumbs" aria-label="${t("Breadcrumb", "Đường dẫn")}"><a class="back" href="${R}icons/">${icon.back} ${t("Back", "Quay lại")}</a><a href="${R}icons/">Icons</a>/<a href="${R}icons/#${l.province}">${esc(prov)}</a>/<b>${esc(l.name)}</b></nav>
    <h1 lang="vi">${esc(l.name)}</h1>
    <p>${esc(desc)}</p>
  </div>
  <section class="show" aria-label="${t("Preview and details", "Xem trước và thông tin")}" style="--brand:var(--accent)">
    <div class="viewer">
      <div class="canvas line-canvas" id="canvas" data-bg="light" data-size="128"><span class="line-art" id="art">${lineGlyph(l)}</span>
        <div class="canvas-tools">${copySvgButton(l.name, src)}<button class="ibtn" type="button" data-copy="${CDN}/logos/${l.logo.file}" data-copy-label="${t("Copied the CDN link", "Đã chép link CDN")}" aria-label="${t("Copy CDN link", "Chép link CDN")}">${icon.link}</button><a class="ibtn" id="dl" href="${src}" download="${l.id}.svg" aria-label="${t("Download", "Tải về")}">${icon.down}</a></div>
      </div>
      <div class="viewer-foot">
        <div class="seg" role="group" aria-label="${t("Size", "Cỡ")}">${[24, 48, 128].map((s) => `<button type="button" data-size="${s}" aria-pressed="${s === 128}">${s}</button>`).join("")}</div>
        <div class="dots" role="group" aria-label="${t("Background", "Nền")}">
          <button type="button" data-bg="light" aria-pressed="true" aria-label="${t("White background", "Nền trắng")}"></button>
          <button type="button" data-bg="dark" aria-pressed="false" aria-label="${t("Black background", "Nền đen")}"></button>
          <button type="button" data-bg="grid" aria-pressed="false" aria-label="${t("Checkered background", "Nền ô caro")}"></button>
          <button type="button" data-bg="brand" aria-pressed="false" aria-label="${t("Accent background", "Nền màu nhấn")}" style="background:var(--accent)"></button>
        </div>
      </div>
      ${tunePanel(l)}
    </div>
    <div>
      <div class="facts">${facts.map(([k, v]) => `<div class="fact"><span>${k}</span><span class="val">${v}</span></div>`).join("")}</div>
      <div class="side-cta">${drum(46)}<p><b>${t("Missing a place?", "Thiếu địa danh?")}</b>${t("Ask for an icon and we will draw it.", "Yêu cầu một icon, chúng tôi sẽ vẽ.")} <a href="${R}request/?kind=icon">${t("Request an icon", "Gửi yêu cầu")}</a></p></div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="use-title">
    <h2 id="use-title">${t(`Use the ${esc(l.name)} icon`, `Dùng icon ${esc(l.name)}`)}</h2>
    <p class="lead" style="margin-bottom:22px">${t("Add it as a component, import it from the package, or paste the SVG. It draws in the text colour.", "Thêm dạng component, import từ gói npm, hoặc dán thẳng SVG. Icon tự lấy màu chữ.")}</p>
    ${useBlock({
      R, name: l.name, svg: src,
      cli: `add ${l.id}${clash}`,
      cliNote: t(`Writes <code>components/logos/${file}.tsx</code>, an inline SVG with <code>size</code>, <code>color</code> and <code>strokeWidth</code>.${clash ? ` <code>--lines</code> because a dish has the same id.` : ""}`, `Ghi file <code>components/logos/${file}.tsx</code>, SVG nội tuyến có <code>size</code>, <code>color</code> và <code>strokeWidth</code>.${clash ? ` Cần <code>--lines</code> vì có món ăn trùng id.` : ""}`),
      panes: [
        ["React", `import { ${name} } from "@/components/logos/${file}";\n\n<${name} />\n<${name} size={32} color="#A8541F" />`, "js"],
        ["shadcn", `npx shadcn@latest add ${SITE}r/${file}.json`, "", t(`Written to your components folder, so the import is <code>@/components/${file}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${file}</code>.`)],
        [t("Package", "Gói npm"), `import { LineIcon } from "vnlogos/react";\nimport ${camel(l.id)} from "vnlogos/inline/lines/${l.id}";\n\n<LineIcon icon="${l.id}" />\n<LineIcon icon="${l.id}" size={32} color="#A8541F" />`, "js"],
        ["HTML", `<img src="${CDN}/logos/${l.logo.file}"\n     width="24" height="24" alt="${l.name}">`, "js", t("An <code>&lt;img&gt;</code> draws it black: images can't take <code>currentColor</code>. Paste the SVG inline to colour it.", "Thẻ <code>&lt;img&gt;</code> vẽ icon màu đen vì ảnh không nhận <code>currentColor</code>. Dán thẳng SVG để đổi màu.")],
      ],
      downloads: [["SVG", src]],
    })}
  </section>

  ${related ? `<section class="cross sec" aria-labelledby="rel-title"><div class="sec-head"><h2 id="rel-title">${t(`More from ${esc(prov)}`, `Thêm icon ${esc(prov)}`)}</h2><a class="dl-docs" href="${R}icons/#${l.province}">${t("All icons", "Tất cả icon")} ${icon.arrow}</a></div><div class="grid">${related}</div>
    <p class="tm">${t("The line icons are original drawings made for vnlogos and are MIT licensed with the code.", "Các line icon là nét vẽ riêng cho vnlogos và theo giấy phép MIT cùng mã nguồn.")}</p></section>` : ""}
</main>`;
    writeFileSync(join(dir, "index.html"), page({
      rootPath: R, active: "icons", canonical: `icons/${l.id}/`,
      title: t(`${l.name} line icon · SVG and React · vnlogos`, `Line icon ${l.name} · SVG và React · vnlogos`),
      description: desc, body, scripts: ["logo.js"],
    }));
    if (VI) continue;
    mkdirSync(join(out, "r"), { recursive: true });
    writeFileSync(join(out, "r", `${file}.json`), JSON.stringify({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: file, type: "registry:component", title: `${l.name} line icon`, description: desc,
      files: [{ path: `logos/${file}.tsx`, type: "registry:component", content: componentSource(l, "line", join(root, "logos"), { ts: true }) }],
    }));
  }
}

// ---------- shadcn registry index ----------
// r/registry.json lists every item in r/ (without file content), as the
// shadcn Registry Directory asks: https://ui.shadcn.com/docs/registry/registry-index
if (!VI) {
  const items = readdirSync(join(out, "r")).filter((f) => f.endsWith(".json") && f !== "registry.json").sort()
    .map((f) => {
      const { $schema, files, ...item } = JSON.parse(readFileSync(join(out, "r", f), "utf8"));
      return { ...item, files: files.map(({ content, ...file }) => file) };
    });
  writeFileSync(join(out, "r", "registry.json"), JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "vnlogos", homepage: SITE, items,
  }, null, 2));
}

// ---------- Docs ----------
{
  const R = "../";
  const tpl = readFileSync(join(root, t("site/docs.html", "site/docs.vi.html")), "utf8").replace(/\{\{(\w+)\}\}/g, (m, k) => ({
    TOTAL, COUNT, BANKS: banks.length, BRANDS: brands.length, DISHES: dishes.length, VERSION: pkg.version, SITE, REPO, CDN,
  })[k] ?? m);
  // ```lang ... ``` fences in the template become copyable blocks.
  const body = tpl.replace(/<pre class="x" data-title="([^"]+)"(?: data-lang="(\w+)")?>([\s\S]*?)<\/pre>/g,
    (_, title, lang, text) => blk(title, text.replace(/^\n/, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), lang))
    .replace(/<div class="x-tabs">([\s\S]*?)<\/div>/g, (_, inner) => {
      const tabs = [...inner.matchAll(/<pre data-tab="(\w+)">([\s\S]*?)<\/pre>/g)];
      return `<div class="blk" data-tabs><div class="blk-head"><div class="tabs" role="tablist" aria-label="${t("Package manager", "Trình quản lý gói")}"></div><button class="ibtn" type="button" data-copy="@pre" aria-label="${t("Copy", "Chép")}">${icon.copy}</button></div>${tabs.map(([, t, txt], i) => `<pre data-tab="${t}"${i ? " hidden" : ""}><code>${txt.trim()}</code></pre>`).join("")}</div>`;
    });
  // Tables scroll sideways on a narrow screen instead of squeezing their code.
  const docBody = body.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
  mkdirSync(join(out, "docs"), { recursive: true });
  writeFileSync(join(out, "docs/index.html"), page({
    rootPath: R, active: "docs", canonical: "docs/",
    title: t("Docs · vnlogos", "Tài liệu · vnlogos"),
    description: t(`How to use vnlogos: the npx CLI, React components, the npm package, files, CDN links and the shadcn registry.`, `Cách dùng vnlogos: CLI npx, component React, gói npm, file, link CDN và shadcn registry.`),
    body: docBody, scripts: ["docs.js"],
  }));
}

// ---------- Line icons (free, MIT) ----------
{
  const R = "../";
  const REG = REGION;
  const fold = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");
  const provinces = [...new Map(lines.map((l) => [l.province, { id: l.province, name: l.provinceName, region: l.region }])).values()];
  const svgOf = (l) => readFileSync(join(root, "logos", l.logo.file), "utf8").trim();
  const glyph = lineGlyph;
  // A tile opens the icon's page; its corner button copies the SVG (icons.js fills data-copy).
  const tile = (l) => `<div class="li-cell" id="li-${l.id}" data-q="${esc(fold(`${l.name} ${l.id} ${l.provinceName} ${l.oldProvince} ${l.place}`))}"><a class="li" href="${l.id}/" title="${esc(l.name)}${l.place ? ` · ${esc(l.place)}` : ""} · ${esc(l.oldProvince)}">${glyph(l)}<span>${esc(l.name)}</span></a><button class="ibtn li-copy" type="button" data-copy-label="${t(`Copied the ${esc(l.name)} SVG`, `Đã chép SVG ${esc(l.name)}`)}" aria-label="${t(`Copy the ${esc(l.name)} SVG`, `Chép SVG ${esc(l.name)}`)}" title="${t("Copy SVG", "Chép SVG")}">${icon.copy}</button></div>`;
  const sample = lines.find((l) => l.id === "khue-van-cac") || lines[0];
  const body = `<main id="main" class="frame">
  <section class="sec li-hero" aria-labelledby="h-icons">
    <span class="eyebrow">${t("Free · MIT", "Miễn phí · MIT")}</span>
    <h1 id="h-icons">${t("Line icons of every province", "Line icon của mọi tỉnh, thành")}</h1>
    <p class="lead">${t(`${lines.length} line icons of places, festivals, crafts and food from ${provinces.length} provinces and cities of Vietnam, grouped by the provinces formed on 1 July 2025. Each is a 24 × 24 stroke drawing in <code>currentColor</code>, on the same grid as Lucide, so it takes your text colour. Click one to open it, or use its copy button to copy the SVG.`, `${lines.length} line icon về địa danh, lễ hội, nghề thủ công và món ăn của ${provinces.length} tỉnh, thành Việt Nam, xếp theo địa giới mới từ 1/7/2025. Mỗi icon là nét vẽ 24 × 24 bằng <code>currentColor</code>, cùng lưới với Lucide, nên tự lấy màu chữ của bạn. Bấm vào một icon để mở trang của nó, hoặc bấm nút chép ở góc để chép SVG.`)}</p>
    <div class="li-tools">
      <label class="li-search">${icon.search.replace("<svg", '<svg width="16" height="16"')}<span class="sr-only">${t("Filter icons", "Lọc icon")}</span><input type="search" placeholder="${t("Filter", "Lọc")}: chùa, cầu, Huế, chợ nổi…" data-li-filter autocomplete="off"></label>
      <div class="li-chips" role="group" aria-label="${t("Region", "Vùng")}">${[["all", t("All", "Tất cả")], ...Object.entries(REG)].map(([k, label], i) => `<button type="button" class="chip" data-li-region="${k}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div>
      <span class="li-count" data-li-count>${UI.icons.replace("{n}", lines.length)}</span>
    </div>
  </section>

  <section class="sec cross" aria-labelledby="h-use">
    <div class="sec-head"><div><h2 id="h-use">${t("Use them", "Cách dùng")}</h2><p class="lead">${t(`Shown here with <a href="${sample.id}/">${esc(sample.name)}</a>. Every icon has its own page with the same code and its SVG.`, `Ví dụ dưới đây dùng <a href="${sample.id}/">${esc(sample.name)}</a>. Mỗi icon đều có trang riêng với đoạn code này và file SVG của nó.`)}</p></div></div>
    ${useBlock({
      R, name: sample.name, svg: `${R}logos/${sample.logo.file}`,
      cli: `add ${sample.id}`,
      cliNote: t(`Writes <code>components/logos/${componentFile(sample.id, "line")}.tsx</code>, an inline SVG with <code>size</code>, <code>color</code> and <code>strokeWidth</code>.`, `Ghi file <code>components/logos/${componentFile(sample.id, "line")}.tsx</code>, SVG nội tuyến có <code>size</code>, <code>color</code> và <code>strokeWidth</code>.`),
      panes: [
        ["React", `import { LineIcon } from "vnlogos/react";\n\n<LineIcon icon="${sample.id}" />\n<LineIcon icon="${sample.id}" size={32} color="#A8541F" />`, "js"],
        ["Inline", `import ${sample.id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())} from "vnlogos/inline/lines/${sample.id}";\n// data:image/svg+xml URI`, "js"],
        ["CDN", `<img src="${CDN}/logos/lines/${sample.id}.svg"\n     width="24" height="24" alt="${sample.name}">`, "js", t("An <code>&lt;img&gt;</code> draws it black: images can't take <code>currentColor</code>. Paste the SVG inline, use <code>LineIcon</code> (a CSS mask), or set it as a mask yourself.", "Thẻ <code>&lt;img&gt;</code> vẽ icon màu đen vì ảnh không nhận <code>currentColor</code>. Hãy dán thẳng SVG, dùng <code>LineIcon</code> (một CSS mask), hoặc tự đặt nó làm mask.")],
      ],
      downloads: [[`${esc(sample.name)} SVG`, `${R}logos/${sample.logo.file}`]],
    })}
  </section>

  ${Object.entries(REG).map(([k, label]) => `<section class="sec cross li-region" data-region="${k}" aria-labelledby="h-${k}">
    <div class="sec-head"><div><span class="eyebrow">${label}</span><h2 id="h-${k}">${provinces.filter((p) => p.region === k).length} ${t("provinces", "tỉnh, thành")}</h2></div></div>
    ${provinces.filter((p) => p.region === k).map((p) => `<div class="li-prov" id="${p.id}">
      <h3>${esc(p.name)}${SHOW_PRO ? ` <a href="${t(`${R}pro/`, `${R}../pro/`)}${p.id}/">${t("Full drawings in Pro", "Tranh vẽ đầy đủ trong Pro")} ${icon.arrow.replace("<svg", '<svg width="14" height="14"')}</a>` : ""}</h3>
      <div class="li-grid">${lines.filter((l) => l.province === p.id).map(tile).join("")}</div>
    </div>`).join("\n    ")}
  </section>`).join("\n  ")}
  <p class="li-empty" data-li-empty hidden>${t("No icon matches. Try a place, a province or a word like “chùa”.", "Không có icon nào khớp. Thử tên địa danh, tên tỉnh hoặc một từ như “chùa”.")}</p>
</main>`;
  mkdirSync(join(out, "icons"), { recursive: true });
  writeFileSync(join(out, "icons/index.html"), page({
    rootPath: R, active: "icons", canonical: "icons/", scripts: ["icons.js", "logo.js"],
    title: t(`${lines.length} free line icons of Vietnam's provinces · vnlogos`, `${lines.length} line icon miễn phí của các tỉnh, thành Việt Nam · vnlogos`),
    description: t(`${lines.length} MIT line icons of landmarks, festivals, crafts and food from ${provinces.length} Vietnamese provinces and cities, in currentColor on a 24 px grid. SVG, React and data URIs.`, `${lines.length} line icon MIT về danh thắng, lễ hội, nghề thủ công và món ăn của ${provinces.length} tỉnh, thành Việt Nam, vẽ bằng currentColor trên lưới 24 px. SVG, React và data URI.`),
    body,
  }));
}

// ---------- Request a logo or icon ----------
// For startups and people building apps: a form that opens a pre-filled GitHub issue
// (.github/ISSUE_TEMPLATE/request.yml), and the open requests, most 👍 first (request.js).
{
  const R = "../";
  const thumb = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3l4-8a2.5 2.5 0 0 1 2.5 2.5V10h5.6a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.9 21H7"/></svg>';
  // The dropdown options of request.yml, word for word: GitHub pre-selects the one that matches.
  const KINDS = [
    ["brand", "A brand or bank logo · Logo thương hiệu / ngân hàng", t("A brand or bank logo", "Logo thương hiệu, ngân hàng"), t("It exists, and you can point to the official file.", "Đã có sẵn, và bạn chỉ được ra file chính thức.")],
    ["own", "My own startup's logo · Logo startup của tôi", t("My startup's logo", "Logo startup của tôi"), t("You own the brand and want it in the library.", "Bạn sở hữu thương hiệu và muốn nó có trong thư viện.")],
    ["icon", "A new icon or drawing · Icon hoặc hình vẽ mới", t("A new icon or drawing", "Icon hay hình vẽ mới"), t("A place, a dish or an object, drawn for vnlogos under MIT.", "Một địa danh, món ăn hay đồ vật, vẽ riêng cho vnlogos theo MIT.")],
  ];
  const ui = t({
    repo: REPO,
    kinds: Object.fromEntries(KINDS.map(([k, opt]) => [k, opt])),
    kindShort: { brand: "Logo", own: "Startup", icon: "Icon" },
    ph: { brand: "Phúc Long, MoMo, Vietjet…", own: "Your startup's name", icon: "Cầu Rồng Đà Nẵng, bánh xèo, VietQR…" },
    src: { brand: "Link to the official logo", own: "Your website or press kit", icon: "A reference photo or link" },
    srcPh: { brand: "https://… the brand's site, app icon or press kit", own: "https://yourstartup.vn/press", icon: "https://… optional" },
    have: "Already in vnlogos:", needName: "Give it a name first.", needSrc: "Add a link to the official file or website.",
    votes: "{n} 👍", comments1: "1 comment", comments: "{n} comments", empty: "No open requests yet. Yours can be the first.",
    error: "Couldn't load the list from GitHub right now.", errorLink: "See the requests on GitHub",
    opened: "Your request is open in a new tab. Press Create on GitHub to post it.",
  }, {
    repo: REPO,
    kinds: Object.fromEntries(KINDS.map(([k, opt]) => [k, opt])),
    kindShort: { brand: "Logo", own: "Startup", icon: "Icon" },
    ph: { brand: "Phúc Long, MoMo, Vietjet…", own: "Tên startup của bạn", icon: "Cầu Rồng Đà Nẵng, bánh xèo, VietQR…" },
    src: { brand: "Link tới logo chính thức", own: "Website hoặc bộ tài liệu báo chí", icon: "Ảnh hoặc link tham khảo" },
    srcPh: { brand: "https://… website, icon app hoặc press kit của thương hiệu", own: "https://startupcuaban.vn/press", icon: "https://… không bắt buộc" },
    have: "Đã có trong vnlogos:", needName: "Hãy ghi tên trước đã.", needSrc: "Thêm link tới file hoặc website chính thức.",
    votes: "{n} 👍", comments1: "1 bình luận", comments: "{n} bình luận", empty: "Chưa có yêu cầu nào đang mở. Yêu cầu của bạn có thể là cái đầu tiên.",
    error: "Lúc này chưa tải được danh sách từ GitHub.", errorLink: "Xem các yêu cầu trên GitHub",
    opened: "Yêu cầu đã mở ở tab mới. Bấm Create trên GitHub để đăng.",
  });
  const listUrl = `${REPO}/issues?q=${encodeURIComponent("is:issue is:open label:request")}`;
  const faq = t([
    ["Is it free?", `Yes. Asking costs nothing and so do the files. Drawn icons are MIT; bank and brand logos stay trademarks of their owners, so use them to identify the brand. <a href="${R}legal/#trademarks">Read the trademark notes</a>.`],
    ["How long does it take?", "A logo with an official file usually goes out in the next release. A new drawing takes longer. Requests with the most 👍 are made first."],
    ["Can I add my own startup's logo?", "Yes. Pick “My startup's logo”, link the official file (an SVG, or a square PNG of at least 512 px), and tick the box on GitHub that says you represent the brand."],
    ["I don't have a GitHub account.", `Requests live on GitHub so anyone can follow them and vote, and a free account takes a minute. If you already have the file, you can also send it as a pull request: see the <a href="${R}contributing/">contributing guide</a>.`],
    ["What can't be requested?", "A redrawn or fan-made version of a brand's logo, or a logo with no official source. A new drawing of a place, a dish or an object is fine."],
  ], [
    ["Có mất phí không?", `Không. Gửi yêu cầu và dùng file đều miễn phí. Hình vẽ theo MIT; logo ngân hàng và thương hiệu vẫn là nhãn hiệu của chủ sở hữu, nên hãy dùng để nhận diện thương hiệu. <a href="${R}legal/#trademarks">Đọc ghi chú về nhãn hiệu</a>.`],
    ["Bao lâu thì có?", "Logo có file chính thức thường có trong bản phát hành kế tiếp. Hình vẽ mới mất lâu hơn. Yêu cầu nhiều 👍 nhất được làm trước."],
    ["Tôi thêm logo startup của mình được không?", "Được. Chọn “Logo startup của tôi”, gửi link file chính thức (SVG, hoặc PNG vuông tối thiểu 512 px), và đánh dấu ô xác nhận bạn đại diện cho thương hiệu trên GitHub."],
    ["Tôi chưa có tài khoản GitHub.", `Yêu cầu nằm trên GitHub để ai cũng theo dõi và bình chọn được, và tạo tài khoản miễn phí chỉ mất một phút. Nếu đã có file, bạn cũng có thể gửi pull request: xem <a href="${R}contributing/">hướng dẫn đóng góp</a>.`],
    ["Những gì không nhận?", "Bản vẽ lại hay bản tự chế logo của một thương hiệu, hoặc logo không có nguồn chính thức. Hình vẽ mới về địa danh, món ăn hay đồ vật thì được."],
  ]);
  const body = `<main id="main" class="frame">
  <section class="sec rq-hero" aria-labelledby="h-rq">
    <span class="eyebrow">${t("For startups and anyone building an app", "Cho startup và người đang làm app")}</span>
    <h1 id="h-rq">${t("Ask for the logo your app is missing", "App còn thiếu logo nào? Cứ yêu cầu")}</h1>
    <p class="lead">${t("Building a payment flow, a food delivery MVP or a weekend vibe-coded app, and can’t find the Vietnamese brand, bank, dish or place you need? Ask here. Every request is public on GitHub, and the ones with the most 👍 get made first.", "Đang làm luồng thanh toán, MVP giao đồ ăn hay app vibe code cuối tuần mà không tìm thấy thương hiệu, ngân hàng, món ăn hay địa danh Việt Nam bạn cần? Gửi yêu cầu ở đây. Mọi yêu cầu đều công khai trên GitHub, cái nào nhiều 👍 nhất được làm trước.")}</p>
  </section>

  <section class="sec cross rq-main" aria-label="${t("Request form and open requests", "Form yêu cầu và các yêu cầu đang mở")}">
    <form class="rq-form" id="rq-form" novalidate>
      <fieldset class="rq-kinds"><legend>${t("What do you need?", "Bạn cần gì?")}</legend>
        ${KINDS.map(([k, , label, hint], i) => `<label class="rq-kind"><input type="radio" name="kind" value="${k}"${i ? "" : " checked"}><span><b>${label}</b><small>${hint}</small></span></label>`).join("\n        ")}
      </fieldset>
      <label class="rq-field"><span>${t("Name", "Tên")}</span><input name="name" id="rq-name" required autocomplete="off" spellcheck="false" placeholder="${esc(ui.ph.brand)}"></label>
      <p class="rq-have" id="rq-have" hidden></p>
      <label class="rq-field"><span data-rq-src>${esc(ui.src.brand)}</span><input name="source" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="${esc(ui.srcPh.brand)}"></label>
      <label class="rq-field"><span>${t("What is it for?", "Dùng vào việc gì?")} <i>${t("optional", "không bắt buộc")}</i></span><textarea name="use" rows="3" placeholder="${t("The app or screen, and the size or style you need", "App hay màn hình nào, kích thước hoặc kiểu bạn cần")}"></textarea></label>
      <p class="rq-err" id="rq-err" role="alert" hidden></p>
      <div class="rq-go"><button class="btn solid" type="submit">${icon.gh}${t("Continue on GitHub", "Tiếp tục trên GitHub")}</button>
        <span>${t("Opens a pre-filled issue in a new tab. Nothing is posted until you press Create there.", "Mở một issue đã điền sẵn trong tab mới. Chưa có gì được đăng cho tới khi bạn bấm Create ở đó.")}</span></div>
      <p class="rq-ok" id="rq-ok" role="status" hidden></p>
    </form>

    <aside class="rq-board" aria-labelledby="h-open">
      <div class="rq-board-head"><h2 id="h-open">${t("Open requests", "Yêu cầu đang mở")}</h2><a href="${listUrl}">${t("All on GitHub", "Xem trên GitHub")} ${icon.out}</a></div>
      <p class="rq-board-sub">${thumb}${t("Most 👍 first. Need one of these too? Add a 👍 to it on GitHub.", "Nhiều 👍 nhất ở trên. Bạn cũng cần? Thả 👍 cho nó trên GitHub.")}</p>
      <ol class="rq-list" id="rq-list" aria-busy="true">${'<li class="rq-skel"></li>'.repeat(4)}</ol>
      <div class="rq-shipped" id="rq-shipped" hidden><h3>${t("Recently made", "Mới làm xong")}</h3><ul></ul></div>
    </aside>
  </section>

  <section class="cross sec help" aria-labelledby="h-how">
    <div class="help-in">
      <div>
        <span class="eyebrow">${t("How it works", "Cách hoạt động")}</span><h2 id="h-how">${t("From request to <code>npx vnlogos add</code>", "Từ yêu cầu tới <code>npx vnlogos add</code>")}</h2>
        <ol class="steps">${t(`
          <li><b>Ask</b><span>Fill in the form. It opens a GitHub issue with everything filled in, ready to post.</span></li>
          <li><b>Vote</b><span>Others who need the same logo add a 👍. The list on this page is sorted by them.</span></li>
          <li><b>Ship</b><span>It goes out in the next npm release with colours and aliases, and the issue is closed with its id, so <code>npx vnlogos add &lt;id&gt;</code> works.</span></li>`, `
          <li><b>Yêu cầu</b><span>Điền form. Nó mở một issue GitHub đã điền sẵn, chỉ việc đăng.</span></li>
          <li><b>Bình chọn</b><span>Ai cần cùng logo thì thả 👍. Danh sách trên trang này xếp theo số 👍.</span></li>
          <li><b>Phát hành</b><span>Logo có trong bản npm kế tiếp, kèm màu và bí danh, và issue được đóng kèm id, để <code>npx vnlogos add &lt;id&gt;</code> chạy được.</span></li>`)}
        </ol>
      </div>
      <div>
        <span class="eyebrow">${t("FAQ", "Hỏi đáp")}</span>
        <div class="faq">${faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${a}</p></details>`).join("")}</div>
      </div>
    </div>
  </section>
  <script type="application/json" id="rq-ui">${JSON.stringify(ui).replace(/</g, "\\u003c")}</script>
</main>`;
  mkdirSync(join(out, "request"), { recursive: true });
  writeFileSync(join(out, "request/index.html"), page({
    rootPath: R, active: "request", canonical: "request/", scripts: ["request.js"],
    title: t("Request a Vietnamese logo or icon · vnlogos", "Yêu cầu logo, icon Việt Nam · vnlogos"),
    description: t("Missing a Vietnamese brand, bank, dish or place icon for your app? Ask for it. Requests are public on GitHub, and the most-voted are made first.", "Thiếu logo thương hiệu, ngân hàng, món ăn hay icon địa danh Việt Nam cho app của bạn? Gửi yêu cầu. Yêu cầu được đăng công khai trên GitHub, cái nào nhiều bình chọn nhất được làm trước."),
    body,
  }));
}

// ---------- Pro (paid collection: watermarked previews only, files are sold through Polar) ----------
// site/pro.json is written by the private heritage repo (tools/publish_pro.py); edit tiers and checkout links here.
// Pro is in Vietnamese only: it is built with the Vietnamese pages but stays at _site/pro/, and
// its header and footer link into _site/vi/.
if (VI && SHOW_PRO) {
  const pro = JSON.parse(readFileSync(join(root, "site/pro.json"), "utf8"));
  const eds = pro.editions;
  const nIcons = eds.reduce((n, e) => n + e.icons.length, 0);
  const nSeals = eds.reduce((n, e) => n + e.seals.length, 0);
  const vnd = (n) => n.toLocaleString("vi-VN");
  const personal = pro.tiers.find((t) => typeof t.checkout === "object");
  const from = Math.min(...pro.tiers.map((t) => t.price));
  const img = (dir, id, alt, w = 320) => `<img src="${dir}${id}.png" alt="${esc(alt)}" width="${w}" height="${w}" loading="lazy" decoding="async">`;
  const isLive = (url) => /^https:\/\/(buy\.polar\.sh|sandbox-api\.polar\.sh|[\w.-]+\.lemonsqueezy\.com)\//.test(url || "");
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
    ["Mua xong nhận file thế nào?", "Thanh toán xong, Polar gửi email xác nhận đơn hàng. Bạn tải gói .zip trong trang khách hàng của Polar, đăng nhập bằng chính email đã dùng để mua."],
    ["Gói Cá nhân được những vùng nào?", "Một vùng bạn chọn trên trang của vùng đó, ví dụ chỉ Huế. Gói Thương mại và Mở rộng gồm mọi vùng đã có và các vùng ra sau."],
    ["Thanh toán bằng gì?", "Thẻ quốc tế qua trang thanh toán của Polar. Mỗi gói có giá bằng đồng như trên trang và giá USD tương đương; số tiền và loại tiền bạn trả hiện rõ ở trang thanh toán trước khi bạn bấm trả."],
    ["Line icon có mất phí không?", `Không. ${lines.length} line icon của mọi vùng miễn phí theo giấy phép MIT, có trong gói npm vnlogos và trên trang Line icons. Gói trả phí là icon minh hoạ và con dấu.`],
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
      <p class="sub">${eds.length} tỉnh, thành theo địa giới mới từ 1/7/2025. ${vnd(nIcons)} icon minh hoạ vẽ tay và ${nSeals} con dấu, kèm mốc lịch sử đã đối chiếu nguồn. Line icon của mọi vùng thì <a href="../vi/icons/">miễn phí</a>.</p>
      <div class="pro-cta"><a class="btn solid" href="#vung">Chọn vùng</a><a class="btn" href="#gia">Xem giá · từ ${vnd(from)}đ</a></div>
    </div>
    <div class="pro-seals">${["ninh-binh", "ha-noi", "hue", "ho-chi-minh"].map((id) => eds.find((e) => e.id === id)).filter(Boolean).map((e) => img(`img/${e.id}/`, `seal-${e.seals[0].id}`, `Con dấu ${e.seals[0].name}`)).join("")}</div>
  </section>
  <p class="pro-strip-note">Cảnh nào có nước hoặc đất thì chân trời đặt ở cùng một độ cao, nên icon của mọi vùng xếp cạnh nhau thành một dải liền.</p>

  <section class="sec cross" id="vung" aria-labelledby="h-vung">
    <div class="sec-head"><div><span class="eyebrow">${eds.length} VÙNG</span><h2 id="h-vung">Chọn vùng</h2>
    <p class="lead">Mỗi vùng là một gói riêng: 16 icon minh hoạ (kèm bản nhỏ) và 4 con dấu. Bấm vào một vùng để xem đủ hình và mốc lịch sử.</p></div></div>
    ${areas.map((a) => `<h3 class="pro-sub">${esc(a)} <small>${eds.filter((e) => e.area === a).length} vùng</small></h3>
    <div class="pro-regions-grid">${eds.filter((e) => e.area === a).map(regionCard).join("")}</div>`).join("\n    ")}
  </section>

  <section class="sec cross" aria-labelledby="h-pack">
    <div class="sec-head"><div><span class="eyebrow">TRONG MỖI GÓI .ZIP</span><h2 id="h-pack">Tải về là dùng được ngay</h2></div></div>
    <div class="pro-facts">
      <div><b>44</b><span>file SVG mỗi vùng: icon, bản nhỏ, con dấu ba bản</span></div>
      <div><b>PNG</b><span>nền trong suốt, từ 24 đến 800 px</span></div>
      <div><b>${lines.length}</b><span>line icon của mọi vùng: <a href="../vi/icons/">miễn phí, MIT</a></span></div>
      <div><b>${eds.length}</b><span>vùng đã có, thêm dần các vùng còn lại</span></div>
    </div>
    ${blk("React", `import { KhueVanCacIcon, DoanMonLine, HaNoiSeal } from "@/components/vnlogos-pro";

<KhueVanCacIcon size={96} />
<DoanMonLine size={24} style={{ color: "#A8541F" }} />
<HaNoiSeal size={160} title="Hà Nội" />`, "tsx")}
  </section>

  <section class="sec cross" id="gia" aria-labelledby="h-price">
    <div class="sec-head"><div><span class="eyebrow">GIÁ</span><h2 id="h-price">Chọn gói</h2>
    <p class="lead">Trả một lần, dùng lâu dài. Thanh toán và giao file qua Polar.</p></div></div>
    <div class="pro-tiers">${pro.tiers.map(tier).join("")}</div>
    <p class="pro-note">Mọi gói đều không cho phép bán lại hay chia sẻ lại file gốc. Ảnh trên trang này có đóng dấu; file trong gói thì không.</p>
  </section>

  <section class="sec cross" aria-labelledby="h-faq">
    <div class="sec-head"><div><h2 id="h-faq">Câu hỏi thường gặp</h2></div></div>
    <div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </section>
</main>`;
  mkdirSync(join(base, "pro"), { recursive: true });
  writeFileSync(join(base, "pro/index.html"), page({
    rootPath: "../vi/", active: "pro", canonical: "pro/", only: true, styles: ["pro.css"], image: "pro/img/og.jpg",
    title: "vnlogos Pro · Di sản văn hoá các tỉnh, thành",
    description: `${vnd(nIcons)} icon minh hoạ và ${nSeals} con dấu văn hoá của ${eds.length} tỉnh, thành Việt Nam do vnlogos vẽ tay. SVG, PNG và React.`,
    body: indexBody,
  }));

  eds.forEach((e, k) => {
    const imgs = `../img/${e.id}/`;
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
    <div class="pro-seals">${e.seals.map((s) => img(imgs, `seal-${s.id}`, `Con dấu ${s.name}`)).join("")}</div>
  </section>
  <div class="pro-strip" role="img" aria-label="${e.icons.length} icon ${esc(e.short)} xếp liền một dải">${e.icons.map((i) => img(imgs, i.id, "", 320)).join("")}</div>

  <section class="sec cross" aria-labelledby="h-icons">
    <div class="sec-head"><div><span class="eyebrow">${e.icons.length} CHỦ ĐỀ</span><h2 id="h-icons">Icon minh hoạ</h2>
    <p class="lead">${esc(provinces(e))}</p></div></div>
    <div class="pro-grid">${e.icons.map((i) => `<figure class="pro-card">${img(imgs, i.id, i.name)}<figcaption><b>${esc(i.name)}<small>${String(i.no).padStart(2, "0")}</small></b><span class="where">${esc(i.oldProvince)}${i.place ? ` · ${esc(i.place)}` : ""}</span><span class="fact">${esc(i.fact)}</span></figcaption></figure>`).join("")}</div>
  </section>

  <section class="sec cross" aria-labelledby="h-seals">
    <div class="sec-head"><div><span class="eyebrow">${e.seals.length} CON DẤU</span><h2 id="h-seals">Con dấu</h2>
    <p class="lead">Bản màu và bản son một màu. Trong gói còn có bản mực, chữ khoét trong suốt.</p></div></div>
    <div class="pro-seal-row">${e.seals.map((s) => `<figure><div class="pair">${img(imgs, `seal-${s.id}`, `Con dấu ${s.name}`)}${img(imgs, `seal-${s.id}-mono`, `Con dấu ${s.name}, bản một màu`)}</div><figcaption><b>${esc(s.name)}</b>${esc(s.bottom)}</figcaption></figure>`).join("")}</div>
  </section>

  <section class="sec cross" aria-labelledby="h-lines">
    <div class="sec-head"><div><span class="eyebrow">MIỄN PHÍ · MIT</span><h2 id="h-lines">Line icon</h2>
    <p class="lead">Line icon 24 px của ${esc(e.short)} miễn phí cho mọi người, có sẵn trong gói npm <code>vnlogos</code>. Không cần mua gói nào.</p></div>
    <a class="btn" href="../../vi/icons/#${e.id}">Lấy line icon ${esc(e.short)}</a></div>
    <div class="pro-li">${lines.filter((l) => l.province === e.id).map((l) => `<span title="${esc(l.name)}">${readFileSync(join(root, "logos", l.logo.file), "utf8").replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "").replace("<svg ", '<svg aria-hidden="true" ').replace(/\swidth="24" height="24"/, "")}</span>`).join("")}</div>
  </section>

  <nav class="sec cross pro-pager" aria-label="Vùng khác">
    ${prev ? `<a href="../${prev.id}/"><small>← ${esc(prev.batch)}</small>${esc(prev.name)}</a>` : "<span></span>"}
    ${next ? `<a href="../${next.id}/"><small>${esc(next.batch)} →</small>${esc(next.name)}</a>` : "<span></span>"}
  </nav>
</main>`;
    mkdirSync(join(base, "pro", e.id), { recursive: true });
    writeFileSync(join(base, "pro", e.id, "index.html"), page({
      rootPath: "../../vi/", active: "pro", canonical: `pro/${e.id}/`, only: true, styles: ["pro.css"], image: `pro/img/${e.id}/seal-${e.seals[0].id}.png`,
      title: `${e.name} · vnlogos Pro`,
      description: `${e.icons.length} icon minh hoạ và ${e.seals.length} con dấu văn hoá ${e.name} do vnlogos vẽ tay: ${e.icons.slice(0, 5).map((i) => i.name).join(", ")}…`,
      body,
    }));
  });
}

// ---------- Legal, license, privacy, contributing ----------
// One layout for the small text pages: a side menu of all of them, the page, and its contents.
const UPDATED = t("29 November 2026", "29/11/2026");
const PAGES = [
  ["legal", t("Legal notice", "Thông tin pháp lý")],
  ["license", t("MIT license", "Giấy phép MIT")],
  ["privacy", t("Privacy", "Quyền riêng tư")],
  ["contributing", t("Contributing", "Đóng góp")],
];
const tbl = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
function textPage({ slug, title, description, intro, body }) {
  const R = "../";
  const side = `<aside class="side" id="side" aria-label="${t("Pages", "Các trang")}">
    <button class="side-toggle" type="button" aria-expanded="false" aria-controls="side-links">${esc(title)}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
    <div class="side-links" id="side-links">
      <h5>${t("Legal and project", "Pháp lý và dự án")}</h5>
      ${PAGES.map(([s, name]) => `<a href="${R}${s}/"${s === slug ? ' class="on" aria-current="page"' : ""}>${name}</a>`).join("")}
      <h5>${t("Elsewhere", "Nơi khác")}</h5>
      <a href="${R}docs/">${t("Docs", "Tài liệu")}</a>
      <a href="${REPO}">GitHub</a>
    </div>
  </aside>`;
  const html = `<div class="frame docs text-page">
  ${side}
  <main id="main" class="doc">
    <nav class="crumbs" aria-label="${t("Breadcrumb", "Đường dẫn")}"><a href="${R}">vnlogos</a>/<b>${esc(title)}</b></nav>
    <h1>${esc(title)}</h1>
    <p class="intro">${intro}</p>
    <p class="updated">${t("Last updated", "Cập nhật lần cuối")} ${UPDATED}</p>
    ${body}
  </main>
  <nav class="toc" aria-label="${t("On this page", "Trong trang này")}"><h5>${t("On this page", "Trong trang này")}</h5><div id="toc"></div></nav>
</div>`;
  mkdirSync(join(out, slug), { recursive: true });
  writeFileSync(join(out, slug, "index.html"), page({ rootPath: R, active: "", canonical: `${slug}/`, title: `${title} · vnlogos`, description, body: html, scripts: ["docs.js"] }));
}

const removalUrl = `${REPO}/issues/new?template=removal.yml`;
const addUrl = `${REPO}/issues/new?template=add-logo.yml`;
const licenseText = readFileSync(join(root, "LICENSE"), "utf8").trim();

// The text pages in Vietnamese. The English pages below are the reference text.
const TEXT_VI = {
  legal: {
    slug: "legal", title: "Thông tin pháp lý",
    description: "Giấy phép MIT của vnlogos áp dụng cho phần nào, logo ngân hàng và thương hiệu được dùng ra sao, lấy từ đâu, và chủ sở hữu yêu cầu sửa hay gỡ logo thế nào.",
    intro: "Nói ngắn gọn: mã nguồn, dữ liệu và hình món ăn theo giấy phép MIT. Mỗi logo ngân hàng và thương hiệu thuộc về chủ sở hữu, và chỉ có ở đây để app hiển thị đúng ngân hàng hay cửa hàng nó nói tới.",
    body: `
    <p class="note">Đây là bản dịch. Nếu bản tiếng Việt và <a href="../../legal/" hreflang="en">bản tiếng Anh</a> khác nhau, bản tiếng Anh được dùng.</p>
    <h2 id="summary">Phần nào theo điều khoản nào</h2>
    ${tbl(["Phần", "Thuộc về", "Điều khoản"], [
      ["Mã nguồn, CLI, script build và website này", "Nguyễn Văn Rin và những người đóng góp", `<a href="../license/">MIT</a>`],
      ["Dữ liệu: tên, màu, cách in trên sao kê, mã MCC", "Nguyễn Văn Rin và những người đóng góp", `<a href="../license/">MIT</a>`],
      [`Icon và con dấu món ăn (${dishes.length})`, "Tranh vẽ riêng cho vnlogos", `<a href="../license/">MIT</a>`],
      [`Line icon địa danh và văn hoá (${lines.length})`, "Tranh vẽ riêng cho vnlogos", `<a href="../license/">MIT</a>`],
      [`Logo ngân hàng (${banks.length})`, "Từng ngân hàng", "Nhãn hiệu. Chỉ dùng để nhận ra ngân hàng"],
      [`Logo thương hiệu (${brands.length})`, "Từng thương hiệu", "Nhãn hiệu. Chỉ dùng để nhận ra thương hiệu"],
    ])}

    <h2 id="trademarks">Nhãn hiệu và cách dùng logo</h2>
    <p>Mọi logo trong <code>logos/banks/</code> và <code>logos/brands/</code> là nhãn hiệu hoặc nhãn hiệu đã đăng ký của chủ sở hữu. Giấy phép MIT không trao quyền gì đối với các logo này.</p>
    <p>Logo được gom lại để app nhận ra một ngân hàng hay cửa hàng, ví dụ cạnh một thẻ, một khoản thanh toán hay một dòng sao kê. Đó là cách dùng chúng được dành cho.</p>
    <ul>
      <li><b>Nên</b> đặt logo cạnh đúng ngân hàng hay cửa hàng mà nó đại diện, ở kích thước và màu vẫn nhận ra được.</li>
      <li><b>Nên</b> đọc hướng dẫn thương hiệu của chủ sở hữu trước khi phát hành, và làm theo ở những chỗ họ chặt hơn trang này.</li>
      <li><b>Không</b> dùng logo để ngụ ý một quan hệ đối tác, tài trợ hay bảo trợ không có thật.</li>
      <li><b>Không</b> sửa logo theo cách làm sai lệch thương hiệu, hoặc dùng nó làm biểu tượng cho sản phẩm của chính bạn.</li>
    </ul>

    <h2 id="sources">Logo lấy từ đâu</h2>
    <p><b>Tile thương hiệu</b> phần lớn là icon ứng dụng chính thức của thương hiệu trên App Store Việt Nam. Khi không có icon phù hợp, file logo của chính thương hiệu, lấy từ website của họ, website của tập đoàn hoặc Wikimedia Commons, được đặt lên tile vuông màu thương hiệu. Một số được vẽ lại dạng vector từ file chính thức, và vài tile là chữ cái vì không tìm được logo chính thức. Nguồn của từng logo ghi trong <code>extra/sources.json</code> trong repository.</p>
    <p><b>Logo ngân hàng</b> lấy từ website của từng ngân hàng hoặc Wikimedia Commons. PNG quá lớn được thu nhỏ về cao 240 px.</p>

    <h2 id="affiliation">Không liên kết</h2>
    <p>vnlogos là dự án mã nguồn mở độc lập. Dự án không liên kết với, không được bảo trợ hay tài trợ bởi bất kỳ ngân hàng, tổ chức thẻ hay thương hiệu nào có trong đó, và chưa ai trong số họ xem xét website này.</p>

    <h2 id="accuracy">Độ chính xác của dữ liệu</h2>
    <p>Màu, cách in trên sao kê và mã ngành hàng được gom từ nguồn công khai và sao kê thật. Chúng có thể thiếu hoặc đã cũ, và một cửa hàng có thể tính tiền dưới mã MCC khác ở máy POS khác. Hãy dùng chúng để hiển thị, phân nhóm và tìm kiếm, và hỏi lại ngân hàng hay đơn vị chấp nhận thẻ trước khi dựa vào MCC cho thanh toán, ưu đãi hay tuân thủ.</p>
    <p>Mọi thứ được cung cấp nguyên trạng, không có bảo đảm nào, như <a href="../license/">giấy phép MIT</a> ghi.</p>

    <h2 id="removal">Yêu cầu gỡ logo</h2>
    <p>Nếu bạn là chủ một thương hiệu và muốn sửa hoặc gỡ logo của nó, hãy <a href="${removalUrl}">mở yêu cầu gỡ logo</a>. Ghi rõ logo nào, bạn muốn làm gì, và bạn liên quan đến thương hiệu thế nào. Yêu cầu từ chủ sở hữu được xử lý trong bản phát hành kế tiếp, và logo cũng được gỡ khỏi website này.</p>
    <p>Thấy màu sai, logo cũ hay cách in sao kê sai? Hãy <a href="${REPO}/issues/new">mở một issue</a>; ai cũng báo được những lỗi này.</p>

    <h2 id="contact">Liên hệ</h2>
    <p>vnlogos được làm công khai trên <a href="${REPO}">GitHub</a>. Issue là cách nhanh nhất để liên hệ người duy trì, và mọi thay đổi đều xem được trong lịch sử repository.</p>`,
  },
  license: {
    slug: "license", title: "Giấy phép MIT",
    description: "Giấy phép MIT của vnlogos: áp dụng cho gì (mã nguồn, dữ liệu, hình món ăn), không áp dụng cho gì (logo ngân hàng và thương hiệu), và toàn văn giấy phép.",
    intro: "vnlogos được dùng, chép, sửa và bán tự do, trong dự án mã nguồn mở lẫn thương mại, miễn là giữ kèm thông báo bản quyền. Logo ngân hàng và thương hiệu là ngoại lệ.",
    body: `
    <h2 id="covers">Áp dụng cho gì</h2>
    ${tbl(["Theo MIT", "Không theo MIT"], [
      ["Mã nguồn, CLI và script build", "Logo ngân hàng trong <code>logos/banks/</code>"],
      ["Dữ liệu trong <code>data/*.json</code> và <code>dist/meta.json</code>", "Logo thương hiệu trong <code>logos/brands/</code>"],
      ["Icon và con dấu món ăn trong <code>logos/dishes/</code>", "Mọi tên ngân hàng hay thương hiệu dùng như nhãn hiệu"],
      ["Line icon trong <code>logos/lines/</code>", ""],
      ["Website này và biểu tượng trống đồng", ""],
    ])}
    <p>Các logo là nhãn hiệu của chủ sở hữu. Xem <a href="../legal/#trademarks">thông tin pháp lý</a> để biết cách dùng chúng.</p>

    <h2 id="you-can">Bạn được làm gì</h2>
    <ul>
      <li>Dùng gói npm, component và dữ liệu trong dự án cá nhân, mã nguồn mở và thương mại.</li>
      <li>Chép, sửa và phân phối lại mã nguồn và dữ liệu, riêng lẻ hay trong một sản phẩm lớn hơn.</li>
      <li>Đưa hình món ăn và line icon vào app của bạn, có sửa hay không.</li>
    </ul>
    <p>Điều kiện duy nhất: giữ thông báo bản quyền và giấy phép trong các bản sao đáng kể. Component do <code>npx vnlogos add</code> ghi ra là của bạn để sửa, và không cần thông báo riêng.</p>

    <h2 id="text">Toàn văn giấy phép</h2>
    <p>Giấy phép chỉ có hiệu lực bằng bản tiếng Anh dưới đây.</p>
    ${blk("LICENSE", licenseText)}`,
  },
  privacy: {
    slug: "privacy", title: "Quyền riêng tư",
    description: "vnlogos không có tài khoản, cookie hay quảng cáo. Website đếm gì (lượt xem, Copy, Tải, không gì về bạn), lưu gì trong trình duyệt, tải gì từ bên thứ ba, và gói npm làm gì trên máy bạn.",
    intro: "Website này không có tài khoản, không có form, không cookie và không quảng cáo. Nó đếm lượt xem trang và lượt Copy, Tải cho từng logo, mà không biết ai đã làm. Gói npm và CLI không tự gửi yêu cầu mạng nào.",
    body: `
    <h2 id="collect">Website thu thập gì</h2>
    <p>Không gì về bạn. Không đăng nhập, không quảng cáo và không có gì để bạn gửi đi. Tìm kiếm và lọc chạy trong trình duyệt của bạn.</p>

    <h2 id="counting">Website đếm gì</h2>
    <p>Từ ngày 29/11/2026, để biết logo và icon nào được dùng nhiều, vnlogos.com gửi một dòng ngắn về máy chủ của chính nó (<code>vnlogos.com/e</code>) khi bạn mở một trang, và khi bạn bấm Copy hay Tải. Mỗi dòng gồm:</p>
    ${tbl(["Mục", "Ví dụ"], [
      ["Việc vừa làm", "xem trang, copy SVG, copy link, copy mã màu, copy đoạn mã, tải về"],
      ["Logo hay icon đó", "<code>vcb</code>, <code>line:trang-an</code>"],
      ["Đường dẫn trang", "<code>/logo/vcb/</code>"],
      ["Trang dẫn bạn tới, chỉ tên miền", "<code>github.com</code>"],
      ["Quốc gia, do Cloudflare suy ra", "<code>VN</code>"],
    ])}
    <p>Không có cookie, không có mã định danh, không gì được lưu trong trình duyệt, và địa chỉ IP cùng thông tin trình duyệt không được ghi lại, nên không thể ghép các dòng thành một người. Số liệu nằm trong Cloudflare Workers Analytics Engine, giữ khoảng ba tháng, và chỉ người duy trì xem được. Địa chỉ cũ trên GitHub Pages và bản chạy trên máy bạn không đếm gì.</p>

    <h2 id="storage">Lưu trong trình duyệt</h2>
    <p>Hai cài đặt nhỏ được lưu trong local storage của trình duyệt để website nhớ. Chúng không bao giờ rời khỏi máy bạn.</p>
    ${tbl(["Khoá", "Ghi nhớ điều gì"], [
      ["<code>vn-theme</code>", "Nền tối hay sáng, khi bạn đã đổi"],
      ["<code>vn-pm</code>", "Tab trình quản lý gói bạn chọn: npm, pnpm, yarn hay bun"],
    ])}
    <p>Số sao GitHub được giữ trong session storage dưới khoá <code>vn-stars</code> để không phải hỏi lại trên mỗi trang. Nó mất khi bạn đóng tab.</p>
    <p>Xoá dữ liệu trang web trong trình duyệt để xoá chúng.</p>

    <h2 id="third-parties">Bên thứ ba</h2>
    <ul>
      <li><b>Cloudflare</b> lưu trữ website ở vnlogos.com. Như mọi máy chủ web, nó nhận địa chỉ IP và thông tin trình duyệt khi trang tải; xem <a href="https://www.cloudflare.com/privacypolicy/">chính sách quyền riêng tư của Cloudflare</a>. Địa chỉ cũ rinnguyens.github.io/vnlogos vẫn chạy trên <b>GitHub Pages</b>; xem <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">chính sách quyền riêng tư của GitHub</a>.</li>
      <li><b>GitHub API</b> trả về số sao của repo cho nút GitHub ở đầu trang. Trình duyệt hỏi <code>api.github.com</code> tối đa một lần mỗi phiên và không gửi gì về bạn ngoài những gì mọi yêu cầu web đều gửi. Trang <a href="../request/">Yêu cầu</a> cũng hỏi API này để lấy các yêu cầu công khai đang mở, tối đa một lần mỗi 10 phút. Form trên trang đó không gửi gì: nó chỉ mở GitHub với nội dung bạn điền, và bạn tự quyết có đăng hay không.</li>
      <li><b>Google Fonts</b> cung cấp phông Be Vietnam Pro và JetBrains Mono, nên trình duyệt của bạn kết nối tới máy chủ phông của Google; xem <a href="https://developers.google.com/fonts/faq/privacy">hỏi đáp quyền riêng tư của Google Fonts</a>.</li>
      <li><b>GitHub, npm và jsDelivr</b> chỉ được kết nối khi bạn bấm link tới đó, hoặc khi app của bạn tải logo từ CDN jsDelivr.</li>
    </ul>

    <h2 id="package">Gói npm và CLI</h2>
    <p>Gói <code>vnlogos</code> chỉ có dữ liệu, file và component. Nó không có thư viện phụ thuộc, không thu thập dữ liệu sử dụng và không có mã mạng. <code>npx vnlogos add</code> ghi file vào dự án của bạn và không làm gì khác; npm, pnpm, yarn hay bun tải gói từ npm registry như mọi gói khác.</p>

    <h2 id="changes">Thay đổi</h2>
    <p>Nếu điều này thay đổi, trang này sẽ ghi trước, và thay đổi sẽ có trong <a href="${REPO}">lịch sử repository</a>. Phần đếm ở trên được thêm ngày 29/11/2026.</p>`,
  },
  contributing: {
    slug: "contributing", title: "Đóng góp",
    description: "Cách đề xuất logo, thêm hoặc cập nhật ngân hàng hay thương hiệu, vẽ món ăn, và làm việc với mã nguồn vnlogos.",
    intro: "vnlogos lớn dần từng logo một. Nếu bạn thấy một ngân hàng hay cửa hàng trên sao kê mà ở đây chưa có, thì nó nên có. Bạn đề xuất được trong một phút, hoặc tự thêm bằng một pull request.",
    body: `
    <h2 id="suggest">Đề xuất logo</h2>
    <p>Cách nhanh nhất: <a href="${addUrl}">mở một issue</a> ghi tên ngân hàng, thương hiệu hay món ăn, cách nó được in trên sao kê của bạn, và link tới logo chính thức nếu có. Người duy trì chỉ cần vậy.</p>

    <h2 id="add">Thêm hoặc cập nhật logo</h2>
    <ol>
      <li><b>Chọn id.</b> Chữ thường, kebab-case, không dấu: <code>phuc-long</code>, <code>bach-hoa-xanh</code>. Ngân hàng dùng mã viết tắt: <code>vcb</code>, <code>tcb</code>.</li>
      <li><b>Thêm file.</b> Thương hiệu là <code>logos/brands/&lt;id&gt;.png</code>, vuông và ít nhất 512 px. Ngân hàng là <code>logos/banks/&lt;id&gt;.svg</code> (nên dùng) hoặc PNG cao tối đa 240 px; nếu tô một màu sẽ che mất chi tiết, thêm mask là <code>&lt;id&gt;-mono.svg</code>. SVG không được chứa script.</li>
      <li><b>Thêm dữ liệu</b> vào <code>data/brands.json</code> hoặc <code>data/banks.json</code>: tên, màu, cách in trên sao kê, nhóm và mã MCC cho thương hiệu; màu và trang thẻ tín dụng cho ngân hàng.</li>
      <li><b>Chạy kiểm tra.</b> Build sẽ lỗi nếu thiếu file, màu sai, trùng id hoặc tile không vuông.</li>
      <li><b>Mở pull request</b> kèm link tới nơi lấy logo.</li>
    </ol>
    ${blk("Terminal", "npm test\nnpm run readme")}

    <h2 id="sources">Nguồn được chấp nhận</h2>
    <ul>
      <li>Website hoặc bộ tài liệu báo chí của chính thương hiệu.</li>
      <li>Icon chính thức trên App Store hoặc Google Play.</li>
      <li>Wikimedia Commons.</li>
    </ul>
    <p>Không nhận bản vẽ lại, tự chế, tạo bằng AI hay bản theo mùa. <a href="../legal/#sources">Thông tin pháp lý</a> giải thích lý do.</p>

    <h2 id="dishes">Vẽ một món ăn</h2>
    <p>Món ăn được vẽ riêng cho vnlogos, nên quy tắc là về phong cách chứ không phải nguồn. Mỗi món có hai SVG trên view box 200 × 200: <code>logos/dishes/&lt;id&gt;.svg</code>, món ăn nhìn chéo ba phần tư trên nền trong, và <code>&lt;id&gt;-seal.svg</code>, cùng hình đó trong con dấu tròn màu của vùng, tên món ở trên và quê của món ở dưới. Thêm tiền tố <code>&lt;id&gt;-</code> cho mọi id bên trong để các hình dùng chung một trang được, rồi thêm mục vào <code>data/dishes.json</code>.</p>

    <h2 id="code">Làm việc với mã nguồn</h2>
    <p>Gói không có thư viện phụ thuộc lúc chạy; hãy giữ như vậy. <code>scripts/build.mjs</code> biến <code>data/</code> và <code>logos/</code> thành <code>dist/</code>, còn <code>src/</code> chứa phần viết tay. Website nằm trong <code>site/</code>.</p>
    ${blk("Terminal", "npm run site\npython3 -m http.server -d _site")}
    <p>Khi đóng góp, bạn đồng ý rằng mã nguồn và dữ liệu của bạn được phát hành theo <a href="../license/">giấy phép MIT</a>.</p>`,
  },
};


textPage(VI ? TEXT_VI.legal : {
  slug: "legal", title: "Legal notice",
  description: "What the MIT license covers in vnlogos, how bank and brand logos may be used, where they come from, and how owners can ask for a change or removal.",
  intro: "The short version: the code, the data and the dish drawings are MIT licensed. Every bank and brand logo belongs to its owner and is here only so apps can show which bank or shop they mean.",
  body: `
    <h2 id="summary">What is covered by what</h2>
    ${tbl(["Part", "Belongs to", "Terms"], [
      ["Code, CLI, build scripts and this website", "Nguyễn Văn Rin and contributors", `<a href="../license/">MIT</a>`],
      ["Data: names, colours, statement spellings, MCCs", "Nguyễn Văn Rin and contributors", `<a href="../license/">MIT</a>`],
      [`Dish icons and seals (${dishes.length})`, "Original artwork made for vnlogos", `<a href="../license/">MIT</a>`],
      [`Line icons of places and culture (${lines.length})`, "Original artwork made for vnlogos", `<a href="../license/">MIT</a>`],
      [`Bank logos (${banks.length})`, "Each bank", "Trademark. Use only to identify the bank"],
      [`Brand logos (${brands.length})`, "Each brand", "Trademark. Use only to identify the brand"],
    ])}

    <h2 id="trademarks">Trademarks and logo use</h2>
    <p>Every logo in <code>logos/banks/</code> and <code>logos/brands/</code> is a trademark or registered trademark of its owner. The MIT license grants no rights to any of them.</p>
    <p>The logos are collected so an app can identify a bank or merchant, for example next to a card, a payment or a line on a statement. That is the use they are meant for.</p>
    <ul>
      <li><b>Do</b> show a logo beside the bank or shop it stands for, at a size and colour that keeps it recognisable.</li>
      <li><b>Do</b> read the owner's brand guidelines before you ship, and follow them where they are stricter than this page.</li>
      <li><b>Don't</b> use a logo to suggest a partnership, sponsorship or endorsement that does not exist.</li>
      <li><b>Don't</b> alter a logo in a way that misrepresents the brand, or use it as your own product's mark.</li>
    </ul>

    <h2 id="sources">Where the logos come from</h2>
    <p><b>Brand tiles</b> are mostly the brand's official app icon on the Vietnamese App Store. Where there is no suitable icon, the brand's own logo file from its website, its group's website or Wikimedia Commons is set on a square tile in the brand colour. A few were redrawn as vector from the official file, and a handful are letter tiles because no official logo was found. Each source is listed in <code>extra/sources.json</code> in the repository.</p>
    <p><b>Bank logos</b> come from each bank's website or Wikimedia Commons. Very large PNGs were scaled down to 240 px high.</p>

    <h2 id="affiliation">No affiliation</h2>
    <p>vnlogos is an independent open-source project. It is not affiliated with, endorsed by or sponsored by any bank, card network or brand it includes, and none of them has reviewed this site.</p>

    <h2 id="accuracy">Accuracy of the data</h2>
    <p>Colours, statement spellings and merchant category codes are collected from public sources and real statements. They can be incomplete or out of date, and a merchant may charge under a different MCC at a different terminal. Use them for display, grouping and search, and check with your bank or acquirer before you rely on an MCC for payments, rewards or compliance.</p>
    <p>Everything is provided as is, without warranty of any kind, as the <a href="../license/">MIT license</a> says.</p>

    <h2 id="removal">Removal requests</h2>
    <p>If you own a brand and want its logo changed or removed, <a href="${removalUrl}">open a removal request</a>. Say which logo, what you would like done, and how you are connected to the brand. Requests from the owner are handled in the next release, and the logo is also removed from this website.</p>
    <p>Spotted a wrong colour, an outdated logo or a bad statement spelling? <a href="${REPO}/issues/new">Open an issue</a> instead; anyone can report those.</p>

    <h2 id="contact">Contact</h2>
    <p>vnlogos is run in the open on <a href="${REPO}">GitHub</a>. Issues are the fastest way to reach the maintainer, and every change is visible in the repository history.</p>`,
});

textPage(VI ? TEXT_VI.license : {
  slug: "license", title: "MIT license",
  description: "The MIT license for vnlogos: what it covers (code, data, dish drawings), what it does not (bank and brand logos), and the full license text.",
  intro: "vnlogos is free to use, copy, change and sell, in open-source and commercial projects alike, as long as the copyright notice comes along. The bank and brand logos are the exception.",
  body: `
    <h2 id="covers">What it covers</h2>
    ${tbl(["Covered by MIT", "Not covered"], [
      ["Source code, the CLI and build scripts", "Bank logos in <code>logos/banks/</code>"],
      ["The data in <code>data/*.json</code> and <code>dist/meta.json</code>", "Brand logos in <code>logos/brands/</code>"],
      ["The dish icons and seals in <code>logos/dishes/</code>", "Any bank or brand name used as a trademark"],
      ["The line icons in <code>logos/lines/</code>", ""],
      ["This website and its bronze-drum mark", ""],
    ])}
    <p>The logos are trademarks of their owners. See the <a href="../legal/#trademarks">legal notice</a> for how to use them.</p>

    <h2 id="you-can">What you can do</h2>
    <ul>
      <li>Use the package, the components and the data in personal, open-source and commercial projects.</li>
      <li>Copy, change and redistribute the code and data, alone or as part of something bigger.</li>
      <li>Ship the dish drawings and line icons in your own app, edited or not.</li>
    </ul>
    <p>The one condition: keep the copyright and license notice with substantial copies. Components written by <code>npx vnlogos add</code> are yours to edit and need no notice of their own.</p>

    <h2 id="text">License text</h2>
    ${blk("LICENSE", licenseText)}`,
});

textPage(VI ? TEXT_VI.privacy : {
  slug: "privacy", title: "Privacy",
  description: "vnlogos has no accounts, cookies or ads. What the website counts (views, copies and downloads, nothing about you), what it stores in your browser, which third parties it loads, and what the npm package does on your machine.",
  intro: "This website has no accounts, no forms, no cookies and no ads. It counts page views, and copies and downloads of each logo, without knowing who did them. The npm package and the CLI make no network requests of their own.",
  body: `
    <h2 id="collect">What this site collects</h2>
    <p>Nothing about you. There is no sign-in, no advertising and nothing you can submit. Searching and filtering happen in your browser.</p>

    <h2 id="counting">What this site counts</h2>
    <p>Since 29 November 2026, to learn which logos and icons are used most, vnlogos.com sends a short line to its own server (<code>vnlogos.com/e</code>) when you open a page, and when you press Copy or Download. Each line holds:</p>
    ${tbl(["Field", "Example"], [
      ["What happened", "page view, copy SVG, copy link, copy colour, copy code, download"],
      ["Which logo or icon", "<code>vcb</code>, <code>line:trang-an</code>"],
      ["The page path", "<code>/logo/vcb/</code>"],
      ["The site that sent you, domain only", "<code>github.com</code>"],
      ["Country, as Cloudflare infers it", "<code>VN</code>"],
    ])}
    <p>There is no cookie, no identifier and nothing stored in your browser, and your IP address and browser details are not written down, so the lines cannot be joined up into a person. The counts live in Cloudflare Workers Analytics Engine for about three months, and only the maintainer can see them. The old GitHub Pages address and copies of the site running on your own machine count nothing.</p>

    <h2 id="storage">Stored in your browser</h2>
    <p>Two small settings are saved in your browser's local storage so the site remembers them. They never leave your device.</p>
    ${tbl(["Key", "What it remembers"], [
      ["<code>vn-theme</code>", "Dark or light theme, once you switch it"],
      ["<code>vn-pm</code>", "The package manager tab you picked: npm, pnpm, yarn or bun"],
    ])}
    <p>The GitHub star count is kept in session storage under <code>vn-stars</code>, so it is not asked for again on every page. It goes when you close the tab.</p>
    <p>Clear your site data in the browser to remove them.</p>

    <h2 id="third-parties">Third parties</h2>
    <ul>
      <li><b>Cloudflare</b> hosts the site at vnlogos.com. Like any web server it receives your IP address and browser details when a page loads; see <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>. The old address, rinnguyens.github.io/vnlogos, still runs on <b>GitHub Pages</b>; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a>.</li>
      <li><b>The GitHub API</b> gives the repository's star count for the GitHub button at the top. Your browser asks <code>api.github.com</code> at most once per session and sends nothing about you beyond what any web request carries. The <a href="../request/">Request</a> page also asks it for the public open requests, at most once every 10 minutes. The form on that page sends nothing: it only opens GitHub with what you typed, and you decide there whether to post it.</li>
      <li><b>Google Fonts</b> serves the Be Vietnam Pro and JetBrains Mono typefaces, so your browser contacts Google's font servers; see the <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy FAQ</a>.</li>
      <li><b>GitHub, npm and jsDelivr</b> are only reached when you follow a link to them, or when your own app loads a logo from the jsDelivr CDN.</li>
    </ul>

    <h2 id="package">The package and the CLI</h2>
    <p>The <code>vnlogos</code> package is data, files and components. It has no dependencies, no telemetry and no network code. <code>npx vnlogos add</code> writes files into your project and does nothing else; npm, pnpm, yarn or bun download the package from the npm registry as for any other package.</p>

    <h2 id="changes">Changes</h2>
    <p>If this ever changes, this page will say so first, and the change will be in the <a href="${REPO}">repository history</a>. The counting above was added on 29 November 2026.</p>`,
});

textPage(VI ? TEXT_VI.contributing : {
  slug: "contributing", title: "Contributing",
  description: "How to suggest a logo, add or update a bank or brand, draw a dish, and work on the vnlogos code.",
  intro: "vnlogos grows one logo at a time. If you saw a bank or shop on a statement and it is not here, it should be. You can suggest it in a minute, or add it yourself with a pull request.",
  body: `
    <h2 id="suggest">Suggest a logo</h2>
    <p>The quickest way: <a href="${addUrl}">open an issue</a> with the name of the bank, brand or dish, how it is printed on your statement, and a link to an official logo if you have one. That is all the maintainer needs.</p>

    <h2 id="add">Add or update a logo</h2>
    <ol>
      <li><b>Pick an id.</b> Lower case, kebab-case, no diacritics: <code>phuc-long</code>, <code>bach-hoa-xanh</code>. Banks use their short code: <code>vcb</code>, <code>tcb</code>.</li>
      <li><b>Add the file.</b> A brand is <code>logos/brands/&lt;id&gt;.png</code>, square and at least 512 px. A bank is <code>logos/banks/&lt;id&gt;.svg</code> (preferred) or a PNG at most 240 px high; if a one-colour fill would cover a detail, add a mask as <code>&lt;id&gt;-mono.svg</code>. SVGs must not contain scripts.</li>
      <li><b>Add the data</b> to <code>data/brands.json</code> or <code>data/banks.json</code>: name, colours, statement spellings, category and MCCs for a brand; colours and the credit-card page for a bank.</li>
      <li><b>Run the checks.</b> The build fails on a missing file, a bad colour, a duplicate id or a tile that is not square.</li>
      <li><b>Open a pull request</b> with a link to where the logo came from.</li>
    </ol>
    ${blk("Terminal", "npm test\nnpm run readme")}

    <h2 id="sources">Sources we accept</h2>
    <ul>
      <li>The brand's own website or press kit.</li>
      <li>Its official App Store or Google Play icon.</li>
      <li>Wikimedia Commons.</li>
    </ul>
    <p>No redrawn, fan-made, AI-generated or seasonal versions. The <a href="../legal/#sources">legal notice</a> explains why.</p>

    <h2 id="dishes">Draw a dish</h2>
    <p>Dishes are drawn for vnlogos, so the rules are about style rather than sources. Each dish has two SVGs on a 200 × 200 view box: <code>logos/dishes/&lt;id&gt;.svg</code>, the dish in three-quarter view on a clear ground, and <code>&lt;id&gt;-seal.svg</code>, the same drawing in a round stamp with the region's colour, the name on top and the hometown below. Prefix every internal id with <code>&lt;id&gt;-</code> so drawings can share a page, then add the entry to <code>data/dishes.json</code>.</p>

    <h2 id="code">Work on the code</h2>
    <p>The package has no runtime dependencies; keep it that way. <code>scripts/build.mjs</code> turns <code>data/</code> and <code>logos/</code> into <code>dist/</code>, and <code>src/</code> holds the hand-written parts. The website lives in <code>site/</code>.</p>
    ${blk("Terminal", "npm run site\npython3 -m http.server -d _site")}
    <p>By contributing you agree that your code and data are released under the <a href="../license/">MIT license</a>.</p>`,
});

// ---------- 404 ----------
// Cloudflare (and GitHub Pages, at the old address) serves this for any missing path, so links here are absolute to the site root.
// One 404 for the site, in English, built with the English pages.
if (!VI) {
  const R = SITE; // full URLs, so the 404 also works on the old GitHub Pages address
  const pick = dishes.filter((_, i) => i % 6 === 0).slice(0, 6);
  const body = `<main id="main" class="frame lost">
    <div class="lost-in">
      <span class="eyebrow">404 · page not found</span>
      <h1>This page took a wrong turn</h1>
      <p class="lead">The link may be old, or the logo may have a new id. Search the library, or start from one of these.</p>
      <div class="downloads"><button class="btn solid" type="button" data-palette>${icon.search} Search logos</button><a class="btn" href="${R}">Home</a><a class="btn" href="${R}docs/">Docs</a><a class="btn" href="${R}request/">Request a logo</a></div>
      <div class="lost-seals">${pick.map((d) => `<a href="${R}logo/${d.id}/" title="${esc(d.name)}"><img src="${R}logos/${d.logos.seal.file}" alt="${esc(d.name)}" width="84" height="84"></a>`).join("")}</div>
    </div>
  </main>`;
  writeFileSync(join(out, "404.html"), page({ rootPath: R, active: "", canonical: "404.html", noindex: true, otherHref: `${R}vi/`, title: "Page not found · vnlogos", description: "This page does not exist.", body }));
}

// ---------- sitemap.xml, robots.txt ----------
if (!VI) {
  const proIds = JSON.parse(readFileSync(join(root, "site/pro.json"), "utf8")).editions.map((e) => `pro/${e.id}/`);
  const both = ["", "docs/", "icons/", "request/", ...PAGES.map(([s]) => `${s}/`), ...all.map(({ e }) => `logo/${e.id}/`), ...dishes.map((d) => `logo/${d.id}/`), ...lines.map((l) => `icons/${l.id}/`)];
  const urls = [...both, ...both.map((u) => `vi/${u}`), ...(SHOW_PRO ? ["pro/", ...proIds] : [])];
  writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
  writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
}

if (!existsSync(join(out, "index.html"))) process.exit(1);
if (VI) {
  console.log(`_site/vi: the same pages in Vietnamese${SHOW_PRO ? `, and pro (${JSON.parse(readFileSync(join(root, "site/pro.json"), "utf8")).editions.length + 1} pages)` : " (pro hidden)"}`);
} else {
  console.log(`_site: home, docs, icons (${lines.length}), ${PAGES.length} text pages, 404, ${all.length + dishes.length} logo pages, ${TOTAL} logo files${sips ? "" : " (no sips: full-size thumbnails)"}`);
  execFileSync(process.execPath, [fileURLToPath(import.meta.url)], { stdio: "inherit", env: { ...process.env, VNLOGOS_LANG: "vi" } });
}
