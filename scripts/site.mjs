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
const { brands, banks, dishes, lines } = meta;
// The bronze-drum mark, inlined so it takes the text colour and follows the theme.
const DRUM = readFileSync(join(root, "site/assets/favicon.svg"), "utf8").match(/<g[\s\S]*<\/g>/)[0].replace(/\n\s*/g, "");
const drum = (size) => `<svg class="vn-mark" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${DRUM}</svg>`;
const REGION = { bac: "North", trung: "Central", nam: "South" };
const REGION_LONG = { bac: "northern Vietnam", trung: "central Vietnam", nam: "southern Vietnam" };

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ["styles.css", "pro.css", "app.js", "home.js", "logo.js", "docs.js", "footer.js", "icons.js", "dragon.js"]) cpSync(join(root, "site", f), join(out, f));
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

// A command with npm / pnpm / yarn / bun tabs. app.js draws the tabs and remembers the pick.
const PM = [["npm", "npx"], ["pnpm", "pnpm dlx"], ["yarn", "yarn dlx"], ["bun", "bunx"]];
const tabBlk = (cmds, cls = "") =>
  `<div class="blk pm${cls ? ` ${cls}` : ""}" data-tabs><div class="blk-head"><div class="tabs" role="tablist" aria-label="Package manager"></div><button class="ibtn" type="button" data-copy="@pre" data-copy-label="Copied the command" aria-label="Copy the command">${icon.copy}</button></div>${cmds.map(([t, cmd], i) => `<pre data-tab="${t}"${i ? " hidden" : ""}><code><span class="dim">$ </span>${cmd}</code></pre>`).join("")}</div>`;
const pmBlk = (args, cls = "") => tabBlk(PM.map(([t, run]) => [t, `${run} vnlogos ${args}`]), cls);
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
function page({ rootPath, title, description, active, body, scripts = [], styles = [], lang = "en", image = "assets/drum-og.png", canonical, noindex = false }) {
  const R = rootPath;
  const v = (f) => `${R}${f}?v=${stamp(f)}`;
  return `<!doctype html>
<html lang="${lang}" data-root="${R}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(snippet(description))}">${noindex ? `
<meta name="robots" content="noindex">` : `
<link rel="canonical" href="${SITE}${canonical}">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${canonical}">
<meta property="og:image" content="${SITE}${image}">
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
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="top-in">
  <a class="brand" href="${R}./" aria-label="vnlogos home">${drum(28)}<span class="word">vn<span>logos</span></span></a>
  <nav class="nav" aria-label="Main">
    <a href="${R}./#logos"${active === "logos" ? ' aria-current="page"' : ""}>Logos</a>
    <a href="${R}icons/"${active === "icons" ? ' aria-current="page"' : ""}>Icons</a>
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
<footer class="frame cross site-foot">
  <div class="nb">
    <canvas role="img" aria-label="Ninh Bình drawn in dots: the limestone towers of Tràng An, boats on the river at Tam Cốc, the stairs and stone dragon of Hang Múa, and the pagoda tower of Bái Đính."></canvas>
    <div class="nb-tags" aria-hidden="true"><span>Tràng An</span><span>Tam Cốc</span><span>Hang Múa</span><span>Bái Đính</span></div>
    <div class="nb-cap"><span class="eyebrow">Ninh Bình</span><p>Tràng An, Tam Cốc, Hang Múa and Bái Đính, drawn in <b class="nb-n">thousands of</b> dots. Drag to look around.</p></div>
  </div>
  <div class="fcols">
    <div class="fbrand">
      <a class="brand" href="${R}./" aria-label="vnlogos home">${drum(28)}<span class="word">vn<span>logos</span></span></a>
      <p>Open logos of Vietnamese banks, merchant brands and dishes, with their colours, statement spellings and MCCs. Add one with npx, import the package, or link a file from a CDN.</p>
      <div class="fsocial">
        <a class="ibtn" href="${REPO}" aria-label="vnlogos on GitHub">${icon.gh}</a>
        <a class="ibtn" href="https://www.npmjs.com/package/vnlogos" aria-label="vnlogos on npm"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 3h18v18H3zM6.5 6.5v11h5.25V9.75H14.5v7.75h3v-11z"/></svg></a>
        <a class="ibtn" href="${R}meta.json" aria-label="All the data as JSON"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/></svg></a>
      </div>
    </div>
    <nav aria-label="Library"><h4>Library</h4>
      <a href="${R}./#logos">All logos</a><a href="${R}./#dishes">Dishes</a><a href="${R}icons/">Line icons</a><a href="${R}./#cards">Card studio</a><a href="${R}./#mcc">MCC lookup</a><a href="${R}./#colours">Brand colours</a><a href="${R}./#ideas">Build ideas</a></nav>
    <nav aria-label="Developers"><h4>Developers</h4>
      <a href="${R}docs/">Docs</a><a href="${R}docs/#cli">CLI</a><a href="${R}docs/#components">React components</a><a href="https://www.npmjs.com/package/vnlogos">npm package</a><a href="${R}docs/#shadcn">shadcn registry</a><a href="${R}docs/#cdn">CDN and JSON</a></nav>
    <nav aria-label="Project"><h4>Project</h4>
      <a href="${REPO}">GitHub</a><a href="${REPO}/issues/new?template=add-logo.yml">Suggest a logo</a><a href="${R}contributing/">Contributing</a><a href="${REPO}/issues/new">Report a problem</a></nav>
    <nav aria-label="Legal"><h4>Legal</h4>
      <a href="${R}legal/">Legal notice</a><a href="${R}legal/#trademarks">Trademarks</a><a href="${R}license/">MIT license</a><a href="${R}privacy/">Privacy</a><a href="${R}legal/#removal">Request removal</a></nav>
  </div>
  <div class="fnote">
    <p>Bank and brand names and logos belong to their owners. They are shown here only to identify the bank or shop, and their use does not imply endorsement. Owners can ask for a change or removal with a <a href="${R}legal/#removal">removal request</a>. The dish drawings and line icons are original and <a href="${R}license/">MIT licensed</a>.</p>
    <p>Code and data open source on <a href="${REPO}">GitHub</a> · Made in Vietnam by <a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> · v${pkg.version}</p>
  </div>
  <div class="foot">
  <span>Logos are trademarks of their owners. Code and data are MIT.</span>
  <nav aria-label="Footer">
    <a href="${R}docs/">Docs</a>
    <a href="${R}pro/">Pro</a>
    <a href="https://www.npmjs.com/package/vnlogos">npm</a>
    <a href="${REPO}">GitHub</a>
    <a href="${REPO}/issues/new?template=add-logo.yml">Suggest a logo</a>
    <a href="${R}legal/#trademarks">Trademarks</a>
    <a href="${R}privacy/">Privacy</a>
  </nav>
  </div>
</footer>
<script src="${v("data.js")}"></script>
<script src="${v("app.js")}"></script>
<script src="${v("footer.js")}"></script>
<script src="${v("dragon.js")}"></script>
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
 * below the site root (the GitHub Pages /vnlogos/ base).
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
const cardTag = (kind, e) => (kind === "line" ? esc(e.provinceName.replace(/ mới$/, "")).toUpperCase() : kind === "bank" ? "BANK" : kind === "dish" ? { bac: "NORTH", trung: "CENTRAL", nam: "SOUTH" }[e.region] : e.mccs[0]);
const card = (kind, e, R) => `<a class="card" href="${R}${kind === "line" ? `icons/#li-${e.id}` : `logo/${e.id}/`}" data-key="${kind === "line" ? "line:" : ""}${e.id}" data-kind="${kind}" data-cat="${esc(cardGroup(kind, e))}">
  <span class="stage">${cardArt(kind, e, R)}</span>${icon.out}
  <span class="meta"><span>${esc(e.name)}</span><small>${cardTag(kind, e)}</small></span></a>`;

// ---------- data.js (search on every page) ----------
const data = {
  version: pkg.version,
  brands: brands.map((b) => ({ id: b.id, name: b.name, category: b.category, mccs: b.mccs, aliases: b.aliases, background: b.background })),
  banks: banks.map((b) => ({ id: b.id, name: b.name, hex: b.color, color: b.logos.color?.file ?? null, mono: b.logos.mono?.file ?? null })),
  dishes: dishes.map((d) => ({ id: d.id, name: d.name, english: d.english, place: d.place, region: d.region, background: d.background, icon: d.logos.icon.file })),
  lines: lines.map((l) => ({ id: l.id, name: l.name, province: l.provinceName, old: l.oldProvince, place: l.place, region: l.region })),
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
  const vcb = banks.find((b) => b.id === "vcb");
  const receipt = `<div class="receipt" aria-label="Sample card statement">
    <div class="rc-head"><span class="rc-bank"><img src="logos/${vcb.logos.color.file}" alt="Vietcombank"${wh(vcb.logos.color)}></span><span>CARD STATEMENT · 11/2026<br><b>VISA •••• 2048</b></span></div>
    <ol class="rc-lines">${stmt.map((l) => `<li><span class="rc-d">${l.d}</span><a class="rc-m" href="logo/${l.brand.id}/"><img src="thumbs/brands/${l.brand.id}.png" alt="" width="26" height="26" style="background:${l.brand.background}"><span><span class="rc-raw">${esc(l.text)}</span><small>${esc(l.brand.name)} · MCC ${l.brand.mccs[0]}</small></span></a><span class="rc-a">${vnd(l.amount)}</span></li>`).join("")}</ol>
    <div class="rc-total"><span>TOTAL</span><b>${vnd(total)}</b></div>
    <label class="rc-try"><span>Try a line</span><input id="match-in" type="text" value="KFC VINCOM THU DUC" autocomplete="off" spellcheck="false"></label>
    <div class="match-out" id="match-out" aria-live="polite"></div>
  </div>`;

  const tag = (kind, e) => kind === "brand"
    ? `<a class="tag" href="logo/${e.id}/"><img class="sq" src="thumbs/brands/${e.id}.png" alt="" width="28" height="28" loading="lazy">${esc(e.name)}</a>`
    : `<a class="tag" href="logo/${e.id}/"><span class="plate"><img src="logos/${e.logos.color.file}" alt=""${wh(e.logos.color)} loading="lazy"></span>${esc(e.name)}</a>`;
  const rail = (list, rev, t) => {
    const items = list.join("");
    return `<div class="rail${rev ? " rev" : ""}" style="--t:${t}s"><div class="rail-in">${items}</div><div class="rail-in" aria-hidden="true">${items.replace(/<a /g, '<a tabindex="-1" ')}</div></div>`;
  };
  const bankRail = banks.filter((b) => b.logos.color).slice(0, 18).map((b) => tag("bank", b));
  const brandRail = brands.slice(0, 40).filter((_, i) => i % 2 === 0).map((b) => tag("brand", b));

  const counts = new Map(categories.map((c) => [c, brands.filter((b) => b.category === c).length]));
  const chips = [["all", "All", ALL], ["Banks", "Banks", banks.length], ...categories.map((c) => [c, c, counts.get(c)]), ["Dishes", "Dishes", dishes.length], ["Line icons", "Line icons", lines.length]]
    .map(([k, label, n], i) => `<button class="chip" type="button" data-cat="${esc(k)}" aria-pressed="${i === 0}">${esc(label)} <small>${n}</small></button>`).join("");

  const sample = banks.find((b) => b.id === "hsbc");

  // ---- Con số: the library in numbers.
  const mccCodes = [...new Set(brands.flatMap((b) => b.mccs))].sort();
  const stats = [
    [banks.length, "Banks", "card issuers"],
    [brands.length, "Merchant brands", "shops, cafés and apps"],
    [dishes.length, "Dishes", "drawn for vnlogos"],
    [lines.length, "Line icons", "places and culture, 31 provinces"],
    [mccCodes.length, "MCC codes", "merchant categories"],
    [brands.reduce((n, b) => n + b.aliases.length, 0), "Statement spellings", "aliases the matcher knows"],
    [0, "Dependencies", "in the package"],
  ];
  const statsBand = `<section class="stats" aria-label="vnlogos in numbers"><dl>${stats.map(([n, vi, en]) => `<div><dt><span>${vi}</span><small>${en}</small></dt><dd data-count="${n}">${n}</dd></div>`).join("")}</dl></section>`;

  // ---- Thẻ: a card mockup that takes any bank drawn in one colour.
  const cardBanks = banks.filter((b) => b.oneColour && b.logos.color);
  const first = cardBanks.find((b) => b.id === "tcb") || cardBanks[0];
  const markFile = (b) => (b.logos.mono || b.logos.color).file;
  const ar = (b) => +(b.logos.color.width / b.logos.color.height).toFixed(3);
  // Same text as cardCode() in home.js.
  const FIN = { bank: (b) => [b.color, "#ffffff"], black: () => ["#141210", "#ffffff"], gold: () => ["#d6ae5c", "#2a1d0c"], paper: (b) => ["#f6efe2", b.color] };
  const cardCode = (b, f) => { const [bg, tint] = FIN[f](b); return `import { BankLogo } from "vnlogos/react";\n\n<div className="card" style={{ background: "${bg}" }}>\n  <BankLogo bank="${b.id}" variant="mono" tint="${tint}" height={28} />\n</div>`; };
  const finishes = [["bank", "Bank colour"], ["black", "Black"], ["gold", "Gold"], ["paper", "Paper"]];
  const studio = `<section class="cross sec" id="cards" aria-labelledby="studio-title">
    <div class="sec-head"><div><span class="eyebrow">Card studio</span><h2 id="studio-title">Put any bank on a card</h2>
      <p class="lead">Pick a bank and a finish. The logo is drawn in one colour through a CSS mask, the way issuers print it on plastic, and the code under the card follows what you pick.</p></div></div>
    <div class="studio">
      <div class="studio-stage">
        <div class="vcard" id="vcard" data-finish="bank" style="--c:${first.color};--a:${first.accent}" role="img" aria-label="Card mockup with the ${esc(first.name)} logo">
          <svg class="vc-drum" viewBox="0 0 64 64" aria-hidden="true">${DRUM}</svg>
          <span class="vc-logo mask" id="vc-logo" style="${maskStyle(`logos/${markFile(first)}`)};--ar:${ar(first)}"></span>
          <span class="vc-tier">PLATINUM</span>
          <span class="vc-chip"></span>
          <svg class="vc-wave" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8.5 7.5a6.5 6.5 0 0 1 0 9M12 5a10 10 0 0 1 0 14M15.5 2.8a13 13 0 0 1 0 18.4"/></svg>
          <span class="vc-num">9704 •••• •••• 2048</span>
          <span class="vc-row"><span>NGUYEN VAN AN</span><span><small>VALID THRU</small>11/30</span></span>
        </div>
        <p class="vc-note">A mockup for previewing a logo, not any bank's real card design.</p>
      </div>
      <div class="studio-ctl">
        <div class="seg" role="group" aria-label="Card finish" id="vc-finish">${finishes.map(([k, l], i) => `<button type="button" data-finish="${k}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div>
        <div class="bank-pick" role="group" aria-label="Bank" id="vc-banks">${cardBanks.map((b) => `<button type="button" data-bank="${b.id}" data-name="${esc(b.name)}" data-hex="${b.color}" data-accent="${b.accent}" data-m="logos/${markFile(b)}" data-ar="${ar(b)}" aria-pressed="${b === first}"><i style="background:${b.color}"></i>${esc(b.name)}</button>`).join("")}</div>
        ${blk("card.tsx", cardCode(first, "bank"), "js").replace("<code>", '<code id="vc-code">')}
      </div>
    </div>
  </section>`;

  // ---- Mã MCC: who charges under each merchant category code.
  const MCC = {
    // [short name, the category's longer description]
    1520: ["General contractors", "Residential and commercial"], 1771: ["Concrete work", "Special trade contractors"], 4121: ["Taxis and ride-hailing", "Taxicabs and limousines"],
    4511: ["Airlines", "Air carriers"], 4722: ["Travel agencies", "Travel agencies and tour operators"], 4814: ["Telecom", "Telecommunication services"], 4899: ["Cable and streaming", "Cable, satellite and pay TV"],
    5039: ["Construction materials", "Construction materials, wholesale"], 5045: ["Computers", "Computers and peripherals"], 5211: ["Building materials", "Lumber and building supply"],
    5300: ["Wholesale clubs", "Warehouse stores"], 5399: ["General merchandise", "Miscellaneous general stores"], 5411: ["Supermarkets", "Grocery stores and supermarkets"], 5462: ["Bakeries", "Bread and pastry shops"],
    5499: ["Convenience stores", "Miscellaneous food stores"], 5541: ["Fuel", "Service stations"], 5651: ["Clothing", "Family clothing stores"], 5712: ["Furniture", "Furniture and home equipment"],
    5719: ["Home goods", "Miscellaneous home furnishings"], 5722: ["Appliances", "Household appliance stores"], 5732: ["Electronics", "Electronics stores"], 5812: ["Restaurants", "Eating places"],
    5813: ["Bars and karaoke", "Drinking places and nightclubs"], 5814: ["Fast food and cafés", "Quick-service restaurants"], 5912: ["Pharmacies", "Drug stores and pharmacies"], 5942: ["Book stores", "Books"],
    5968: ["Subscriptions", "Continuity and subscription merchants"], 5969: ["Online sellers", "Direct marketing, other"], 5977: ["Cosmetics", "Cosmetic stores"], 7832: ["Cinemas", "Motion picture theatres"],
    8911: ["Architecture and engineering", "Architectural and engineering services"],
  };
  const mccName = (c) => MCC[c] || ["Other", "Other merchants"];
  const byMcc = new Map(mccCodes.map((c) => [c, brands.filter((b) => b.mccs.includes(c))]));
  const mcc0 = byMcc.has("5814") ? "5814" : mccCodes[0];
  const mccTiles = (c) => byMcc.get(c).map((b) => `<a href="logo/${b.id}/" title="${esc(b.name)}"><img src="thumbs/brands/${b.id}.png" alt="" width="44" height="44" loading="lazy" style="background:${b.background}"><span>${esc(b.name)}</span></a>`).join("");
  const mccCode = (c) => `import { brands } from "vnlogos";\n\n// MCC ${c}: ${mccName(c)[1]}\nconst list = brands.filter((b) => b.mccs.includes("${c}"));\n// → ${byMcc.get(c).length} brands: ${byMcc.get(c).slice(0, 3).map((b) => b.name).join(", ")}${byMcc.get(c).length > 3 ? ", …" : ""}`;
  const mccSec = `<section class="cross sec" id="mcc" aria-labelledby="mcc-title">
    <div class="sec-head"><div><span class="eyebrow">Merchant codes</span><h2 id="mcc-title">Look brands up by the code they charge under</h2>
      <p class="lead">Every card payment is filed under a four-digit merchant category code. Cashback rules, budgets and fraud checks run on it. Pick a code to see which brands in vnlogos use it.</p></div></div>
    <div class="mcc">
      <div class="mcc-list" role="group" aria-label="Merchant category codes" id="mcc-list">${mccCodes.map((c) => `<button type="button" data-mcc="${c}" aria-pressed="${c === mcc0}"><b>${c}</b><span>${mccName(c)[0]}<small>${mccName(c)[1]}</small></span><em>${byMcc.get(c).length}</em></button>`).join("")}</div>
      <div class="mcc-panel">
        <div class="mcc-head"><b id="mcc-code">${mcc0}</b><span><span id="mcc-vi">${mccName(mcc0)[0]}</span><small id="mcc-en">${mccName(mcc0)[1]} · ${byMcc.get(mcc0).length} brands</small></span></div>
        ${mccCodes.map((c) => `<div class="mcc-tiles" data-for="${c}"${c === mcc0 ? "" : " hidden"}>${mccTiles(c)}</div>`).join("")}
        ${blk("mcc.ts", mccCode(mcc0), "js").replace("<code>", '<code id="mcc-snip">')}
      </div>
    </div>
    <script type="application/json" id="mcc-data">${JSON.stringify(Object.fromEntries(mccCodes.map((c) => [c, { vi: mccName(c)[0], en: mccName(c)[1], n: byMcc.get(c).length, code: mccCode(c) }]))).replace(/</g, "\\u003c")}</script>
  </section>`;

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
    ...brands.map((b) => ({ id: b.id, name: b.name, hex: b.background.toUpperCase(), kind: b.category, img: `thumbs/brands/${b.id}.png` })),
    ...banks.map((b) => ({ id: b.id, name: b.name, hex: b.color.toUpperCase(), kind: "Bank", img: b.logos.color ? `logos/${b.logos.color.file}` : "" })),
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
    <div class="sec-head"><div><span class="eyebrow">Colours</span><h2 id="cw-title">${swatches.length} colours from ${nLogos} logos, sorted by hue</h2>
      <p class="lead">Every tile and bank colour in the library, with repeats merged. Point at one to see whose it is, click to copy the hex. Use it for a fallback tile, a chart series or a theme that matches the logo.</p></div></div>
    <div class="cw">
      <div class="cw-grid" id="cw-grid">${swatches.map((s) => `<button type="button" style="background:${s.hex}" data-copy="${s.hex}" data-copy-label="Copied ${s.hex} · ${esc(who(s))}" data-name="${esc(who(s))}" data-kind="${esc(s.more ? `${s.more + 1} logos` : s.kind)}" data-id="${s.id}" data-img="${s.img}" aria-label="${esc(who(s))} ${s.hex}"></button>`).join("")}</div>
      <div class="cw-read" id="cw-read" aria-live="polite"><span class="cw-chip" style="background:${swatches[0].hex}"></span><span><b>${esc(who(swatches[0]))}</b><small>${swatches[0].hex} · ${esc(swatches[0].kind)}</small></span></div>
    </div>
  </section>`;

  // ---- Ý tưởng: what to build, starting from the statement above.
  const byCat = [...stmt.reduce((m, l) => m.set(l.brand.category, (m.get(l.brand.category) || 0) + l.amount), new Map())].sort((a, b) => b[1] - a[1]);
  const top = byCat[0][1];
  const plate = (b) => `<span class="ib-plate"><img src="logos/${b.logos.color.file}" alt="${esc(b.name)}"${wh(b.logos.color)} loading="lazy"></span>`;
  const tiny = (b) => `<img class="ib-sq" src="thumbs/brands/${b.id}.png" alt="${esc(b.name)}" width="30" height="30" loading="lazy" style="background:${b.background}">`;
  const ideas = [
    ["Expense tracker", "Turn raw statement lines into brands, logos and categories with one call, then group them by month.", "matchBrand(line.text)", stmt.slice(0, 5).map((l) => tiny(l.brand)).join("")],
    ["Bank picker", "A checkout or transfer form where people pick their bank by its logo, not by a code they have to remember.", "<BankLogo bank={id} height={20} />", ["vcb", "tcb", "mbb", "bidv"].map((id) => banks.find((b) => b.id === id)).filter((b) => b?.logos.color).map(plate).join("")],
    ["Cashback rules", "Show which shops a card's “5% on dining” really covers, using the MCCs each brand charges under.", 'b.mccs.includes("5812")', ["5812", "5814", "5411", "5541"].map((c) => `<span class="mini">${c}</span>`).join("")],
    ["Menus and food apps", "Drawn dish icons and round seals for menus, food blogs, recipe apps and travel guides, north to south.", '<DishLogo dish="pho-bo" tile />', dishes.slice(0, 5).map((d) => `<img class="ib-sq" src="logos/${d.logos.icon.file}" alt="${esc(d.name)}" width="30" height="30" loading="lazy" style="background:${d.background}">`).join("")],
  ];
  const build = `<section class="cross sec" id="ideas" aria-labelledby="ideas-title">
    <div class="sec-head"><div><span class="eyebrow">Build with it</span><h2 id="ideas-title">What people build with it</h2>
      <p class="lead">The statement above, grouped by category, is most of a budgeting app already. Here is that screen, and three more ideas the data is ready for.</p></div></div>
    <div class="ideas">
      <div class="phone" aria-label="Sample spending screen built from the statement above">
        <div class="ph-top"><span>Spending in November</span><b>${vnd(total)}</b></div>
        <ol class="ph-cats">${byCat.map(([c, n]) => `<li><span>${esc(c)}</span><em>${vnd(n)}</em><i style="--w:${Math.max(6, Math.round((n / top) * 100))}%"></i></li>`).join("")}</ol>
        <ol class="ph-list">${stmt.slice().sort((a, b) => b.amount - a.amount).slice(0, 5).map((l) => `<li><img src="thumbs/brands/${l.brand.id}.png" alt="" width="30" height="30" loading="lazy" style="background:${l.brand.background}"><span>${esc(l.brand.name)}<small>${l.d} · ${esc(l.brand.category)}</small></span><b>−${vnd(l.amount)}</b></li>`).join("")}</ol>
      </div>
      <div class="idea-grid">${ideas.map(([title, text, api, art]) => `<div class="idea"><div class="ib-art">${art}</div><h3>${title}</h3><p>${text}</p><code>${esc(api)}</code></div>`).join("")}</div>
    </div>
  </section>`;

  // ---- Đóng góp & hỏi đáp.
  const faq = [
    ["Can I use these logos in a commercial app?", `The code and data are MIT. The bank and brand logos stay trademarks of their owners: use them to identify the bank or shop, as next to a card or a transaction, and follow the owner's brand guidelines. The dish drawings were made for vnlogos and are MIT with the code. <a href="${REPO}/blob/main/TRADEMARKS.md">Read the trademark notes</a>.`],
    ["Where do the logos come from?", "Brand tiles are mostly the brand's own app icon from the Vietnamese App Store, or its official logo set on a square tile. Bank logos come from each bank's website or Wikimedia Commons."],
    ["Do I have to type the accents to search?", "No. Search folds accents and đ, so <code>pho</code> finds Phở, <code>banh mi</code> finds Bánh mì Huỳnh Hoa, and a statement line in capitals still matches its brand. You can also search by MCC, like <code>5812</code>."],
    ["Does it work offline?", "Yes. The files ship inside the npm package, <code>vnlogos/inline</code> gives every logo as a data URI, and <code>npx vnlogos add</code> writes the image into the component file itself. Nothing is fetched at runtime."],
    ["I own a brand and want it changed or removed.", `Open a <a href="${REPO}/issues/new?template=removal.yml">removal request</a>. Requests from the owner are handled in the next release.`],
  ];
  const help = `<section class="cross sec help" id="contribute" aria-labelledby="help-title">
    <div class="help-in">
      <div>
        <span class="eyebrow">Contribute</span><h2 id="help-title">Missing a logo? Bring it in</h2>
        <p class="lead">The library grows one issue at a time. If you saw it on a statement and it is not here, it should be.</p>
        <ol class="steps">
          <li><b>Open an issue</b><span>Name the bank, brand or dish, and how it is printed on your statement.</span></li>
          <li><b>Point to an official file</b><span>The brand's website, its app icon or its press kit. No redrawn or fan-made logos.</span></li>
          <li><b>It ships in the next release</b><span>With colours, aliases and MCCs filled in, and <code>npx vnlogos add</code> picks it up.</span></li>
        </ol>
        <div class="downloads"><a class="btn solid" href="${REPO}/issues/new?template=add-logo.yml"><svg class="vn-mark" viewBox="0 0 64 64" width="16" height="16" aria-hidden="true">${DRUM}</svg>Suggest a logo</a><a class="btn" href="${REPO}/blob/main/CONTRIBUTING.md">Contributing guide ${icon.arrow}</a></div>
      </div>
      <div>
        <span class="eyebrow">FAQ</span>
        <div class="faq">${faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${a}</p></details>`).join("")}</div>
      </div>
    </div>
  </section>`;

  const body = `<main id="main" class="frame">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy" data-enter>
      <span class="pill"><i></i>Made in Vietnam · ${COUNT} logos · MIT</span>
      <h1 id="hero-title">Every logo on a Vietnamese card statement</h1>
      <p class="viet">Vietnamese bank &amp; brand logos</p>
      <p class="sub">${banks.length} banks and ${brands.length} merchant brands, from Vietcombank to the bánh mì stall, with their colours, statement spellings and MCCs. Download a file, or add a React component with one command.</p>
      <form class="find" role="search" action="#logos" id="hero-find"><label class="sr-only" for="hero-q">Search logos</label>${icon.search}
        <input id="hero-q" type="search" placeholder="vietcombank, phở, 5812…" autocomplete="off" spellcheck="false"><button type="submit">Search</button></form>
      <div class="pm-row"><span class="pm-label" id="install-label">Install vnlogos</span>${installBlk("hero-pm").replace("data-tabs>", 'data-tabs role="group" aria-labelledby="install-label">')}</div>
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

  ${statsBand}

  <section class="cross sec statement" aria-labelledby="st-title">
    <div class="st-copy">
      <span class="eyebrow">The statement</span>
      <h2 id="st-title">Reads the statement your bank prints</h2>
      <p class="lead">Banks print merchant names in capitals, without accents, with a terminal code tacked on. <code>matchBrand()</code> finds the brand anyway, and every brand comes with its logo, colours and MCC.</p>
      ${blk("statement.ts", `import { matchBrand } from "vnlogos";\n\nmatchBrand("POS GS25 NGUYEN TRAI Q1");\n// → { id: "gs25", name: "GS25", mccs: ["5499"], … }\n\nmatchBrand("Bánh mì Huỳnh Hoa")?.id;\n// → "banh-mi-huynh-hoa"`, "js")}
    </div>
    ${receipt}
  </section>

  ${studio}

  <section class="cross sec" id="logos" aria-labelledby="logos-title">
    <div class="sec-head"><div><span class="eyebrow">Browse</span><h2 id="logos-title">Browse ${ALL} logos</h2>
      <p class="lead">Search by name, by how it is written on a statement, or by MCC. Open a logo for its colours, files and code.</p></div></div>
    <div class="bar">
      <label class="find"><span class="sr-only">Search logos</span>${icon.search}<input id="q" type="search" placeholder="Search ${COUNT + dishes.length} logos and ${lines.length} icons…" autocomplete="off" spellcheck="false"><kbd>/</kbd></label>
      <div class="seg" role="group" aria-label="Logo colour"><button type="button" data-mode="color" aria-pressed="true">Color</button><button type="button" data-mode="mono" aria-pressed="false">Mono</button></div>
      <span class="count" id="count" aria-live="polite">${ALL} logos</span>
    </div>
    <div class="chips cats" role="group" aria-label="Filter by category">${chips}</div>
    <div class="grid" id="grid">${banks.map((b) => card("bank", b, R)).join("")}${brands.map((b) => card("brand", b, R)).join("")}${dishes.map((d) => card("dish", d, R)).join("")}${lines.map((l) => card("line", l, R)).join("")}
      <p class="empty" id="empty" hidden>No logo matches that yet. <a href="${REPO}/issues/new?template=add-logo.yml">Suggest it</a>.</p></div>
  </section>

  ${mccSec}

  <section class="cross sec" id="dishes" aria-labelledby="dishes-title">
    <div class="sec-head"><div><span class="eyebrow">Dishes</span><h2 id="dishes-title">${dishes.length} dishes, north to south</h2>
      <p class="lead">From beef noodle soup to iced milk coffee, drawn for vnlogos. Each dish has an icon on a clear ground and a round seal with its name and hometown, both SVG.</p></div></div>
    <div class="regions">${Object.entries(REGION).map(([k, label]) => `<div class="region"><h3>${label}</h3><div class="seals">${dishes.filter((d) => d.region === k).map((d) => `<a href="logo/${d.id}/" title="${esc(d.name)} · ${esc(d.place)}"><img src="logos/${d.logos.seal.file}" alt="${esc(d.name)}" width="96" height="96" loading="lazy"></a>`).join("")}</div></div>`).join("")}</div>
    ${blk("dish.tsx", `import { DishLogo } from "vnlogos/react";\n\n<DishLogo dish="pho-bo" size={48} tile />\n<DishLogo dish="bun-bo-hue" variant="seal" size={96} />`, "js")}
  </section>

  ${wall}

  <section class="cross sec" aria-labelledby="ways-title">
    <div class="sec-head"><div><span class="eyebrow">Use it</span><h2 id="ways-title">One logo, every way you ship it</h2>
      <p class="lead">Write a component into your project, import from the package, or link the file from a CDN.</p></div></div>
    <div class="ways">
      <div class="box">
        <div class="term"><span class="dim">$</span> npx vnlogos add vcb highlands<br><span class="ok">✓</span> components/logos/vcb.tsx<br><span class="ok">✓</span> components/logos/highlands.tsx</div>
        <h3>Add it as a component</h3><p>One file per logo, the image inside it. Yours to edit, nothing to keep updated. Works with npx, pnpm dlx, yarn dlx and bunx.</p>
      </div>
      <div class="box">
        <div class="duo"><span class="plate"><img src="logos/${sample.logos.color.file}" alt="HSBC logo in colour"${wh(sample.logos.color)}></span><span class="plate dark" role="img" aria-label="HSBC logo in one colour">${mask(sample, "")}</span></div>
        <h3>Colour or mono</h3><p>Bank wordmarks as published, or drawn in any one colour, the way a card prints them.</p>
      </div>
      <div class="box">
        ${blk("app.tsx", `import { BrandTile } from "vnlogos/react";\n\n<BrandTile brand="gs25" size={44} />`, "js")}
        <h3>Or use the package</h3><p>Typed data, PNG and SVG files, data URIs and React components. No dependencies.</p>
      </div>
    </div>
  </section>

  ${build}

  ${help}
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
      : `<img class="wm" id="art" src="${R}logos/${color.file}" alt="${esc(e.name)} logo"${wh(color)}>${mask(e, R, "mask wm-mask")}`;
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
      <div class="side-cta">${drum(46)}<p><b>Missing a logo?</b>Suggest a bank or brand and we will add it. <a href="${REPO}/issues/new?template=add-logo.yml">Open an issue</a></p></div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="use-title">
    <h2 id="use-title">Use the ${esc(e.name)} logo</h2>
    <p class="lead" style="margin-bottom:22px">${color ? `Add it as a component, import it from the package, or link the file.` : `There is no file yet. The package components print the name until one is added.`}</p>
    ${color ? `<div class="use">
      <div class="col">
        ${pmBlk(`add ${e.id}`)}
        <p class="blk-note">Writes <code>components/logos/${e.id}.${"tsx"}</code> with the logo inside (<code>.jsx</code> without a tsconfig). Also <code>pnpm dlx</code>, <code>yarn dlx</code>, <code>bunx</code>.</p>
        ${blk("React", usage, "js")}
        ${blk("shadcn", `npx shadcn@latest add ${SITE}r/${e.id}.json`)}
        <p class="blk-note">shadcn writes it to your components folder, so the import is <code>@/components/${e.id}</code>.</p>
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
  const desc = `${e.name} (${e.english}) is a dish from ${e.place}, in ${REGION_LONG[e.region]}. vnlogos draws it as an icon and a round seal logo, both SVG, ready to download or add to a React app.`;
  const swatch = (label, hex) => `<button class="swatch" type="button" data-copy="${hex}" data-copy-label="Copied ${hex}" aria-label="Copy ${label} ${hex}"><i style="background:${hex}"></i>${hex}</button>`;
  const facts = [
    ["Name", `<span lang="vi">${esc(e.name)}</span>`],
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
    <p>${esc(desc)}</p>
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
      <div class="side-cta">${drum(46)}<p><b>Missing a dish?</b>Suggest one and we will draw it. <a href="${REPO}/issues/new?template=add-logo.yml">Open an issue</a></p></div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="use-title">
    <h2 id="use-title">Use the ${esc(e.name)} icon</h2>
    <p class="lead" style="margin-bottom:22px">Add it as a component, import it from the package, or link the file.</p>
    <div class="use">
      <div class="col">
        ${pmBlk(`add ${e.id}`)}
        <p class="blk-note">Writes <code>components/logos/${e.id}.tsx</code> with the icon and the seal inside (<code>.jsx</code> without a tsconfig).</p>
        ${blk("React", usage, "js")}
        ${blk("shadcn", `npx shadcn@latest add ${SITE}r/${e.id}.json`)}
        <p class="blk-note">shadcn writes it to your components folder, so the import is <code>@/components/${e.id}</code>.</p>
      </div>
      <div class="col">
        ${blk("npm package", pkgUse, "js")}
        ${blk("HTML · CDN", html, "js")}
        <div class="downloads"><a class="btn" href="${R}logos/${ic.file}" download>${icon.down} Icon SVG</a><a class="btn" href="${R}logos/${seal.file}" download>${icon.down} Seal SVG</a><a class="btn" href="${R}docs/">Read the docs ${icon.arrow}</a></div>
      </div>
    </div>
  </section>

  <section class="cross sec" aria-labelledby="rel-title"><div class="sec-head"><h2 id="rel-title">More dishes from ${REGION_LONG[e.region]}</h2></div><div class="grid">${related}</div>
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

// ---------- Line icons (free, MIT) ----------
{
  const R = "../";
  const REG = { bac: "North", trung: "Central", nam: "South" };
  const fold = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");
  const provinces = [...new Map(lines.map((l) => [l.province, { id: l.province, name: l.provinceName, region: l.region }])).values()];
  const svgOf = (l) => readFileSync(join(root, "logos", l.logo.file), "utf8").trim();
  const glyph = lineGlyph;
  const tile = (l) => `<button class="li" id="li-${l.id}" type="button" data-copy-label="Copied the ${esc(l.name)} SVG" data-q="${esc(fold(`${l.name} ${l.id} ${l.provinceName} ${l.oldProvince} ${l.place}`))}" title="${esc(l.name)}${l.place ? ` · ${esc(l.place)}` : ""} · ${esc(l.oldProvince)}">${glyph(l)}<span>${esc(l.name)}</span></button>`;
  const sample = lines.find((l) => l.id === "khue-van-cac") || lines[0];
  const body = `<main id="main" class="frame">
  <section class="sec li-hero" aria-labelledby="h-icons">
    <span class="eyebrow">Free · MIT</span>
    <h1 id="h-icons">Line icons of every province</h1>
    <p class="lead">${lines.length} line icons of places, festivals, crafts and food from ${provinces.length} provinces and cities of Vietnam, grouped by the provinces formed on 1 July 2025. Each is a 24 × 24 stroke drawing in <code>currentColor</code>, on the same grid as Lucide, so it takes your text colour. Click one to copy its SVG.</p>
    <div class="li-tools">
      <label class="li-search">${icon.search.replace("<svg", '<svg width="16" height="16"')}<span class="sr-only">Filter icons</span><input type="search" placeholder="Filter: chùa, cầu, Huế, chợ nổi…" data-li-filter autocomplete="off"></label>
      <div class="li-chips" role="group" aria-label="Region">${[["all", "All"], ...Object.entries(REG)].map(([k, label], i) => `<button type="button" class="chip" data-li-region="${k}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div>
      <span class="li-count" data-li-count>${lines.length} icons</span>
    </div>
  </section>

  <section class="sec cross" aria-labelledby="h-use">
    <div class="sec-head"><div><h2 id="h-use">Use them</h2></div></div>
    <div class="li-use">
      ${blk("React", `import { LineIcon } from "vnlogos/react";\n\n<LineIcon icon="${sample.id}" />\n<LineIcon icon="${sample.id}" size={32} color="#A8541F" />`, "tsx")}
      ${blk("Inline", `import ${sample.id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())} from "vnlogos/inline/lines/${sample.id}";\n// data:image/svg+xml URI`, "js")}
      ${blk("CDN", `${CDN}/logos/lines/${sample.id}.svg`, "")}
    </div>
    <p class="li-note">An <code>&lt;img&gt;</code> draws the icon black because images can't inherit <code>currentColor</code>. Paste the SVG inline, use <code>LineIcon</code> (a CSS mask), or set it as a mask yourself.</p>
  </section>

  ${Object.entries(REG).map(([k, label]) => `<section class="sec cross li-region" data-region="${k}" aria-labelledby="h-${k}">
    <div class="sec-head"><div><span class="eyebrow">${label}</span><h2 id="h-${k}">${provinces.filter((p) => p.region === k).length} provinces</h2></div></div>
    ${provinces.filter((p) => p.region === k).map((p) => `<div class="li-prov" id="${p.id}">
      <h3>${esc(p.name)} <a href="${R}pro/${p.id}/">Full drawings in Pro ${icon.arrow.replace("<svg", '<svg width="14" height="14"')}</a></h3>
      <div class="li-grid">${lines.filter((l) => l.province === p.id).map(tile).join("")}</div>
    </div>`).join("\n    ")}
  </section>`).join("\n  ")}
  <p class="li-empty" data-li-empty hidden>No icon matches. Try a place, a province or a word like “chùa”.</p>
</main>`;
  mkdirSync(join(out, "icons"), { recursive: true });
  writeFileSync(join(out, "icons/index.html"), page({
    rootPath: R, active: "icons", canonical: "icons/", scripts: ["icons.js"],
    title: `${lines.length} free line icons of Vietnam's provinces · vnlogos`,
    description: `${lines.length} MIT line icons of landmarks, festivals, crafts and food from ${provinces.length} Vietnamese provinces and cities, in currentColor on a 24 px grid. SVG, React and data URIs.`,
    body,
  }));
}

// ---------- Pro (paid collection: watermarked previews only, files are sold through Polar) ----------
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
      <p class="sub">${eds.length} tỉnh, thành theo địa giới mới từ 1/7/2025. ${vnd(nIcons)} icon minh hoạ vẽ tay và ${nSeals} con dấu, kèm mốc lịch sử đã đối chiếu nguồn. Line icon của mọi vùng thì <a href="../icons/">miễn phí</a>.</p>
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
      <div><b>${lines.length}</b><span>line icon của mọi vùng: <a href="../icons/">miễn phí, MIT</a></span></div>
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
  mkdirSync(join(out, "pro"), { recursive: true });
  writeFileSync(join(out, "pro/index.html"), page({
    rootPath: "../", active: "pro", canonical: "pro/", lang: "vi", styles: ["pro.css"], image: "pro/img/og.jpg",
    title: "vnlogos Pro · Di sản văn hoá các tỉnh, thành",
    description: `${vnd(nIcons)} icon minh hoạ và ${nSeals} con dấu văn hoá của ${eds.length} tỉnh, thành Việt Nam do vnlogos vẽ tay. SVG, PNG và React.`,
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
    <div class="sec-head"><div><span class="eyebrow">MIỄN PHÍ · MIT</span><h2 id="h-lines">Line icon</h2>
    <p class="lead">Line icon 24 px của ${esc(e.short)} miễn phí cho mọi người, có sẵn trong gói npm <code>vnlogos</code>. Không cần mua gói nào.</p></div>
    <a class="btn" href="../../icons/#${e.id}">Lấy line icon ${esc(e.short)}</a></div>
    <div class="pro-li">${lines.filter((l) => l.province === e.id).map((l) => `<span title="${esc(l.name)}">${readFileSync(join(root, "logos", l.logo.file), "utf8").replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "").replace("<svg ", '<svg aria-hidden="true" ').replace(/\swidth="24" height="24"/, "")}</span>`).join("")}</div>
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
      description: `${e.icons.length} icon minh hoạ và ${e.seals.length} con dấu văn hoá ${e.name} do vnlogos vẽ tay: ${e.icons.slice(0, 5).map((i) => i.name).join(", ")}…`,
      body,
    }));
  });
}

// ---------- Legal, license, privacy, contributing ----------
// One layout for the small text pages: a side menu of all of them, the page, and its contents.
const UPDATED = "28 November 2026";
const PAGES = [
  ["legal", "Legal notice"],
  ["license", "MIT license"],
  ["privacy", "Privacy"],
  ["contributing", "Contributing"],
];
const tbl = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
function textPage({ slug, title, description, intro, body }) {
  const R = "../";
  const side = `<aside class="side" id="side" aria-label="Pages">
    <button class="side-toggle" type="button" aria-expanded="false" aria-controls="side-links">${esc(title)}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
    <div class="side-links" id="side-links">
      <h5>Legal and project</h5>
      ${PAGES.map(([s, t]) => `<a href="${R}${s}/"${s === slug ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}
      <h5>Elsewhere</h5>
      <a href="${R}docs/">Docs</a>
      <a href="${REPO}">GitHub</a>
    </div>
  </aside>`;
  const html = `<div class="frame docs text-page">
  ${side}
  <main id="main" class="doc">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${R}">vnlogos</a>/<b>${esc(title)}</b></nav>
    <h1>${esc(title)}</h1>
    <p class="intro">${intro}</p>
    <p class="updated">Last updated ${UPDATED}</p>
    ${body}
  </main>
  <nav class="toc" aria-label="On this page"><h5>On this page</h5><div id="toc"></div></nav>
</div>`;
  mkdirSync(join(out, slug), { recursive: true });
  writeFileSync(join(out, slug, "index.html"), page({ rootPath: R, active: "", canonical: `${slug}/`, title: `${title} · vnlogos`, description, body: html, scripts: ["docs.js"] }));
}

const removalUrl = `${REPO}/issues/new?template=removal.yml`;
const addUrl = `${REPO}/issues/new?template=add-logo.yml`;

textPage({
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

const licenseText = readFileSync(join(root, "LICENSE"), "utf8").trim();
textPage({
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

textPage({
  slug: "privacy", title: "Privacy",
  description: "vnlogos has no accounts, cookies, analytics or ads. What the website stores in your browser, which third parties it loads, and what the npm package does on your machine.",
  intro: "This website has no accounts, no forms, no cookies, no analytics and no ads. The npm package and the CLI make no network requests of their own.",
  body: `
    <h2 id="collect">What this site collects</h2>
    <p>Nothing about you. There is no sign-in, no tracking script, no advertising and nothing you can submit. Searching, filtering and copying all happen in your browser.</p>

    <h2 id="storage">Stored in your browser</h2>
    <p>Two small settings are saved in your browser's local storage so the site remembers them. They never leave your device.</p>
    ${tbl(["Key", "What it remembers"], [
      ["<code>vn-theme</code>", "Dark or light theme, once you switch it"],
      ["<code>vn-pm</code>", "The package manager tab you picked: npm, pnpm, yarn or bun"],
    ])}
    <p>Clear your site data in the browser to remove them.</p>

    <h2 id="third-parties">Third parties</h2>
    <ul>
      <li><b>GitHub Pages</b> hosts the site. Like any web server it receives your IP address and browser details when a page loads; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a>.</li>
      <li><b>Google Fonts</b> serves the Be Vietnam Pro and JetBrains Mono typefaces, so your browser contacts Google's font servers; see the <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy FAQ</a>.</li>
      <li><b>GitHub, npm and jsDelivr</b> are only reached when you follow a link to them, or when your own app loads a logo from the jsDelivr CDN.</li>
    </ul>

    <h2 id="package">The package and the CLI</h2>
    <p>The <code>vnlogos</code> package is data, files and components. It has no dependencies, no telemetry and no network code. <code>npx vnlogos add</code> writes files into your project and does nothing else; npm, pnpm, yarn or bun download the package from the npm registry as for any other package.</p>

    <h2 id="changes">Changes</h2>
    <p>If this ever changes, for example if the site adds privacy-friendly analytics, this page will say so first, and the change will be in the <a href="${REPO}">repository history</a>.</p>`,
});

textPage({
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
// GitHub Pages serves this for any missing path, so links here are absolute to the site root.
{
  const R = new URL(SITE).pathname;
  const pick = dishes.filter((_, i) => i % 6 === 0).slice(0, 6);
  const body = `<main id="main" class="frame lost">
    <div class="lost-in">
      <span class="eyebrow">404 · page not found</span>
      <h1>This page took a wrong turn</h1>
      <p class="lead">The link may be old, or the logo may have a new id. Search the library, or start from one of these.</p>
      <div class="downloads"><button class="btn solid" type="button" data-palette>${icon.search} Search logos</button><a class="btn" href="${R}">Home</a><a class="btn" href="${R}docs/">Docs</a><a class="btn" href="${addUrl}">Suggest a logo</a></div>
      <div class="lost-seals">${pick.map((d) => `<a href="${R}logo/${d.id}/" title="${esc(d.name)}"><img src="${R}logos/${d.logos.seal.file}" alt="${esc(d.name)}" width="84" height="84"></a>`).join("")}</div>
    </div>
  </main>`;
  writeFileSync(join(out, "404.html"), page({ rootPath: R, active: "", canonical: "404.html", noindex: true, title: "Page not found · vnlogos", description: "This page does not exist.", body }));
}

// ---------- sitemap.xml, robots.txt ----------
{
  const proIds = JSON.parse(readFileSync(join(root, "site/pro.json"), "utf8")).editions.map((e) => `pro/${e.id}/`);
  const urls = ["", "docs/", "icons/", "pro/", ...proIds, ...PAGES.map(([s]) => `${s}/`), ...all.map(({ e }) => `logo/${e.id}/`), ...dishes.map((d) => `logo/${d.id}/`)];
  writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
  writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
}

console.log(`_site: home, docs, icons (${lines.length}), pro, ${PAGES.length} text pages, 404, ${all.length + dishes.length} logo pages, ${TOTAL} logo files${sips ? "" : " (no sips: full-size thumbnails)"}`);
if (!existsSync(join(out, "index.html"))) process.exit(1);
