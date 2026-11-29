// Shared by every page: theme, ⌘K search, copy buttons, code colour, statement matching.
(() => {
  const DATA = window.VN_DATA;
  // Absolute, so URLs built from it also work inside CSS custom properties (url() in --m
  // resolves against the stylesheet, not the page).
  const ROOT = new URL(document.documentElement.dataset.root || "./", location.href).href;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fold = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");
  // Words for this page's language (data.js is built per language). {n}, {m} and {q} are filled in.
  const UI = DATA.ui || {};
  const tr = (key, vars = {}) => (UI[key] || key).replace(/\{(\w)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const cat = (c) => (DATA.cats && DATA.cats[c]) || c;

  const items = [
    ...DATA.banks.map((b) => ({ kind: "bank", id: b.id, name: b.name, group: "Banks", b, img: b.color && `${ROOT}logos/${b.color}`, hay: fold(`${b.id} ${b.name} bank ngan hang`) })),
    ...DATA.brands.map((b) => ({ kind: "brand", id: b.id, name: b.name, group: b.category, b, img: `${ROOT}thumbs/brands/${b.id}.png`,
      hay: fold([b.id, b.name, ...b.aliases, b.category, cat(b.category), ...b.mccs].join(" ")) })),
    ...(DATA.dishes || []).map((d) => ({ kind: "dish", id: d.id, name: d.name, group: "Dishes", b: d, img: `${ROOT}logos/${d.icon}`,
      hay: fold([d.id, d.name, d.english, d.place, "dish mon an food", d.region].join(" ")) })),
    // Line icons share ids with dishes (bun-bo-hue), so they are keyed apart and open on the icons page.
    ...(DATA.lines || []).map((l) => ({ kind: "line", id: l.id, key: `line:${l.id}`, name: l.name, group: "Line icons", b: l,
      hay: fold([l.id, l.name, l.province, l.old, l.place, "line icon di san", l.region].join(" ")) })),
  ];
  const url = (it) => (it.kind === "line" ? `${ROOT}icons/${it.id}/` : `${ROOT}logo/${it.id}/`);

  function search(query, list = items) {
    const q = fold(query).trim();
    if (!q) return list;
    const words = q.split(/\s+/);
    return list
      .filter((it) => words.every((w) => it.hay.includes(w)))
      .map((it) => {
        const n = fold(it.name);
        const s = n === q || it.id === q ? 4 : n.startsWith(q) || it.id.startsWith(q) ? 3 : n.split(/\W+/).some((w) => w.startsWith(words[0])) ? 2 : 1;
        return [s, it];
      })
      .sort((a, b) => b[0] - a[0])
      .map((x) => x[1]);
  }

  // Same rules as matchBrand() in the package.
  const tokens = (t) => fold(t).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const index = DATA.brands.map((brand) => {
    const seen = new Set();
    return { brand, aliases: [brand.name, ...brand.aliases].map(tokens).filter((t) => t.length && !seen.has(t.join(" ")) && seen.add(t.join(" "))) };
  });
  function matchBrand(text) {
    const words = tokens(text);
    if (!words.length) return null;
    const compact = words.join("");
    let best = null;
    for (const { brand, aliases } of index) for (const a of aliases) {
      const j = a.join("");
      let start = -1;
      if (j.length <= 2) start = words.length === a.length && a.every((w, i) => w === words[i]) ? 0 : -1;
      else if (compact === j) start = 0;
      else for (let s = 0; s + a.length <= words.length; s++) if (a.every((w, i) => words[s + i] === w)) { start = s; break; }
      if (start < 0) continue;
      if (best && (start > best.start || (start === best.start && j.length <= best.len))) continue;
      best = { brand, start, len: j.length };
    }
    return best && best.brand;
  }

  // ---------- Toast, copy ----------
  const toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.append(toast);
  let tt;
  const say = (t) => { toast.textContent = t; toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("on"), 1500); };
  async function copy(text, label = tr("copied")) {
    try { await navigator.clipboard.writeText(text); say(label); } catch { say(tr("copyFail")); }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    // A shell prompt ("$ ") is shown, never copied.
    const shown = b.dataset.copy === "@pre" && [...b.closest(".blk").querySelectorAll("pre")].find((p) => !p.closest("[hidden]"));
    const from = shown ? shown.textContent.replace(/^\$ /gm, "") : b.dataset.copy;
    copy(from, b.dataset.copyLabel || tr("copied"));
  });

  // ---------- Code colour ----------
  function paint(code) {
    const text = code.textContent;
    const re = /(\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\})|("(?:[^"\\\n]|\\.)*")|\b(import|from|export|function|return|const|default|type)\b|(<\/?[A-Za-z][\w.]*)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(text))) {
      out += esc(text.slice(last, m.index));
      out += `<span class="${m[1] ? "tok-c" : m[2] ? "tok-s" : m[3] ? "tok-k" : "tok-t"}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    code.innerHTML = out + esc(text.slice(last));
  }
  document.querySelectorAll("pre[data-lang] code").forEach(paint);

  // Tabbed code blocks (package managers): remembered, and every block on the page follows one pick.
  const PM_ICON = {
    npm: '<path fill="currentColor" fill-rule="evenodd" d="M3 3h18v18H3zM6.5 6.5v11h5.25V9.75H14.5v7.75h3v-11z"/>',
    npx: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3.5" width="19" height="17" rx="2.5"/><path d="m7 9.5 3 2.5-3 2.5M12.5 15h4.5"/></g>',
    pnpm: '<g fill="currentColor"><path d="M2 2h6v6H2zM9 2h6v6H9zM16 2h6v6h-6zM16 9h6v6h-6z"/><path opacity=".45" d="M9 9h6v6H9zM2 16h6v6H2zM9 16h6v6H9zM16 16h6v6h-6z"/></g>',
    yarn: '<g fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-width="2"/><path stroke-width="1.6" d="M6.4 9.6c3 .7 7.4-.2 10.6-3M5.6 13.4c3.6.8 8.6-.1 12.6-3.3M7.6 17.4c3 .1 6.8-1 9.6-3.6"/></g>',
    bun: '<path fill="currentColor" fill-rule="evenodd" d="M12 4.5c5.2 0 9.5 3.3 9.5 7.9S17.2 19.5 12 19.5 2.5 17 2.5 12.4 6.8 4.5 12 4.5zM9.1 11.6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3zm5.8 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z"/>',
  };
  let pm = "npm";
  try { pm = localStorage.getItem("vn-pm") || "npm"; } catch {}
  // data-tabs="code" blocks (React, shadcn, npm, HTML) switch on their own and aren't remembered.
  const pickers = [];
  document.querySelectorAll(".blk[data-tabs]").forEach((blk) => {
    const group = blk.dataset.tabs || "pm";
    const tabs = blk.querySelector(".tabs"), pres = [...blk.querySelectorAll(":scope > [data-tab]")];
    tabs.innerHTML = pres.map((p) => { const t = p.dataset.tab; return `<button type="button" role="tab" data-tab="${t}">${PM_ICON[t] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${PM_ICON[t]}</svg>` : ""}${t}</button>`; }).join("");
    const pick = (n) => {
      if (!pres.some((p) => p.dataset.tab === n)) return;
      tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === n));
      pres.forEach((p) => (p.hidden = p.dataset.tab !== n));
    };
    if (group === "pm") pickers.push(pick);
    pick(group === "pm" && pres.some((p) => p.dataset.tab === pm) ? pm : pres[0].dataset.tab);
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (group !== "pm") return pick(b.dataset.tab);
      pickers.forEach((f) => f(b.dataset.tab));
      try { localStorage.setItem("vn-pm", b.dataset.tab); } catch {}
    });
  });

  // ---------- Theme ----------
  document.querySelector(".theme")?.addEventListener("click", (e) => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    e.currentTarget.setAttribute("aria-label", next === "light" ? tr("toDark") : tr("toLight"));
    try { localStorage.setItem("vn-theme", next); } catch {}
  });

  // ---------- ⌘K palette ----------
  const pal = document.createElement("dialog");
  pal.className = "palette"; pal.setAttribute("aria-label", tr("search"));
  pal.innerHTML = `<div class="p-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" placeholder="${esc(tr("searchAll", { n: items.filter((it) => it.kind !== "line").length, m: items.filter((it) => it.kind === "line").length }))}" aria-label="${esc(tr("search"))}" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="p-list"><kbd>Esc</kbd></div>
    <ul class="p-list" id="p-list" role="listbox"></ul>
    <div class="p-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> ${esc(tr("move"))}</span><span><kbd>Enter</kbd> ${esc(tr("open"))}</span></div>`;
  document.body.append(pal);
  const pin = $("input", pal), plist = $("ul", pal);
  let res = [], sel = 0;
  function draw() {
    res = search(pin.value).slice(0, 40);
    sel = Math.min(sel, Math.max(0, res.length - 1));
    plist.innerHTML = res.length ? res.map((it, i) => {
      const ico = it.kind === "line" ? `<span class="p-line" style="--m:url('${ROOT}logos/lines/${it.id}.svg')"></span>` : it.kind === "dish" ? `<img class="sq" src="${it.img}" alt="" style="background:${it.b.background}">` : it.kind === "brand" ? `<img class="sq" src="${it.img}" alt="">` : it.img ? `<img class="wm" src="${it.img}" alt="">` : `<b style="color:#111;font-size:10px">${esc(it.id.toUpperCase())}</b>`;
      return `<li><a href="${url(it)}" role="option" id="p-${i}" data-i="${i}" aria-selected="${i === sel}"><span class="p-ico">${ico}</span><span class="p-name">${esc(it.name)}</span>
        <span class="p-meta">${esc(cat(it.group))}${it.kind === "brand" ? `<br>MCC ${it.b.mccs[0]}` : it.kind === "dish" ? `<br>${esc(it.b.place)}` : it.kind === "line" ? `<br>${esc(it.b.province)}` : ""}</span></a></li>`;
    }).join("") : `<li class="p-empty">${esc(tr("noMatch", { q: pin.value }))} <a href="${ROOT}request/?name=${encodeURIComponent(pin.value.trim())}">${esc(tr("askIt"))}</a></li>`;
    pin.setAttribute("aria-activedescendant", `p-${sel}`);
  }
  function move(d) {
    if (!res.length) return;
    sel = (sel + d + res.length) % res.length;
    plist.querySelectorAll("[data-i]").forEach((a) => a.setAttribute("aria-selected", a.dataset.i == sel));
    plist.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
    pin.setAttribute("aria-activedescendant", `p-${sel}`);
  }
  function openPalette(q = "") { pin.value = q; sel = 0; draw(); pal.showModal(); pin.focus(); }
  pin.addEventListener("input", () => { sel = 0; draw(); });
  pin.addEventListener("keydown", (e) => {
    // Esc closes at once: a search field would otherwise spend the first press clearing itself.
    if (e.key === "Escape") { e.preventDefault(); pal.close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" && res[sel]) { e.preventDefault(); location.href = url(res[sel]); }
  });
  pal.addEventListener("click", (e) => { if (e.target === pal) pal.close(); });
  document.querySelectorAll("[data-palette]").forEach((b) => b.addEventListener("click", () => openPalette()));
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.open ? pal.close() : openPalette(); }
    else if (e.key === "/" && !typing && !pal.open) {
      e.preventDefault();
      const field = document.getElementById("q");
      field ? field.focus() : openPalette();
    }
  });
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelectorAll("[data-mod]").forEach((k) => (k.textContent = "Ctrl"));

  // ---------- GitHub stars ----------
  // The build prints the count it saw; this brings it up to date, at most once per session.
  const starEls = document.querySelectorAll("[data-stars]");
  if (starEls.length) {
    const short = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}k` : String(n));
    const show = (n) => starEls.forEach((el) => { el.textContent = short(n); el.hidden = false; });
    let cached = null;
    try { cached = sessionStorage.getItem("vn-stars"); } catch {}
    if (cached !== null && !isNaN(+cached)) show(+cached);
    else fetch("https://api.github.com/repos/RinNguyens/vnlogos", { headers: { accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (typeof j?.stargazers_count !== "number") return;
        show(j.stargazers_count);
        try { sessionStorage.setItem("vn-stars", j.stargazers_count); } catch {}
      })
      .catch(() => {});
  }

  // ---------- Language ----------
  // The other language's copy of a page has the same sections, so keep the #anchor.
  document.querySelectorAll(".lang a[href]").forEach((a) => a.addEventListener("click", () => {
    if (location.hash) a.href = a.href.split("#")[0] + location.hash;
  }));

  // ---------- Counting ----------
  // On vnlogos.com only: a page view, and each Copy or Download, with the logo or icon it was
  // for. No cookie, no id, nothing stored in the browser; the Worker keeps no IP address.
  // What is sent is listed on /privacy/.
  const COUNT = /^(www\.)?vnlogos\.com$/.test(location.hostname);
  const here = location.pathname.match(/\/(logo|icons)\/([a-z0-9-]+)\/$/);
  const pageId = here ? (here[1] === "icons" ? `line:${here[2]}` : here[2]) : "";
  const fromFile = (s) => {
    const m = String(s || "").match(/logos\/(brands|banks|dishes|lines|seals|wordmarks)\/([a-z0-9-]+?)(-(mono|color|seal|wordmark))?\.(png|svg|webp)/);
    return m ? (m[1] === "lines" ? `line:${m[2]}` : m[2]) : "";
  };
  const idOf = (el) => {
    const cell = el.closest(".li-cell"); // a tile on the Icons page
    if (cell) return `line:${cell.id.slice(3)}`;
    const tile = el.closest("[data-id]:not(#tune)"); // a swatch on the colour wall
    if (tile) return tile.dataset.id;
    return pageId || fromFile(el.dataset.copy || el.getAttribute("href"));
  };
  function count(a, id = "") {
    if (!COUNT) return;
    let r = "";
    try { r = document.referrer ? new URL(document.referrer).hostname : ""; } catch {}
    try { navigator.sendBeacon(`${location.origin}/e`, JSON.stringify({ a, id: String(id).slice(0, 70), p: location.pathname.slice(0, 160), r })); } catch {}
  }
  count("view", pageId);
  document.addEventListener("click", (e) => {
    const b = e.target.closest("#copysvg, [data-copy-svg], [data-copy], .li-copy, a[download]");
    if (!b || b.hasAttribute("data-counted")) return;
    if (b.matches("a[download]")) return count("download", idOf(b) || fromFile(b.getAttribute("href")));
    if (!b.matches("[data-copy]")) return count("copy-svg", idOf(b));
    const v = b.dataset.copy || "";
    count(v === "@pre" ? "copy-code" : /^#[0-9a-f]{3,8}$/i.test(v) ? "copy-hex" : /^https?:/.test(v) ? "copy-url" : "copy-svg", idOf(b));
  }, true);

  window.VN = { DATA, ROOT, items, search, matchBrand, esc, fold, url, copy, say, openPalette, paint, tr, cat, count };
})();
