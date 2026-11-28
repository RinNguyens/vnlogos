// Shared by every page: theme, ⌘K search, copy buttons, code colour, statement matching.
(() => {
  const DATA = window.VN_DATA;
  const ROOT = document.documentElement.dataset.root || "";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fold = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");

  const items = [
    ...DATA.banks.map((b) => ({ kind: "bank", id: b.id, name: b.name, group: "Banks", b, img: b.color && `${ROOT}logos/${b.color}`, hay: fold(`${b.id} ${b.name} bank`) })),
    ...DATA.brands.map((b) => ({ kind: "brand", id: b.id, name: b.name, group: b.category, b, img: `${ROOT}thumbs/brands/${b.id}.png`,
      hay: fold([b.id, b.name, ...b.aliases, b.category, ...b.mccs].join(" ")) })),
    ...(DATA.dishes || []).map((d) => ({ kind: "dish", id: d.id, name: d.name, group: "Dishes", b: d, img: `${ROOT}logos/${d.icon}`,
      hay: fold([d.id, d.name, d.english, d.place, "dish mon an food", d.region].join(" ")) })),
  ];
  const url = (it) => `${ROOT}logo/${it.id}/`;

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
  async function copy(text, label = "Copied") {
    try { await navigator.clipboard.writeText(text); say(label); } catch { say("Couldn't copy. Select the text instead."); }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const from = b.dataset.copy === "@pre" ? b.closest(".blk").querySelector("pre:not([hidden])").textContent : b.dataset.copy;
    copy(from, b.dataset.copyLabel || "Copied");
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

  // Tabbed code blocks (package managers), remembered.
  let pm = "npm";
  try { pm = localStorage.getItem("vn-pm") || "npm"; } catch {}
  document.querySelectorAll(".blk[data-tabs]").forEach((blk) => {
    const tabs = blk.querySelector(".tabs"), pres = [...blk.querySelectorAll("pre[data-tab]")];
    tabs.innerHTML = pres.map((p) => `<button type="button" role="tab" data-tab="${p.dataset.tab}">${p.dataset.tab}</button>`).join("");
    const pick = (n) => { tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === n)); pres.forEach((p) => (p.hidden = p.dataset.tab !== n)); };
    pick(pres.some((p) => p.dataset.tab === pm) ? pm : pres[0].dataset.tab);
    tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; pick(b.dataset.tab); try { localStorage.setItem("vn-pm", b.dataset.tab); } catch {} });
  });

  // ---------- Theme ----------
  document.querySelector(".theme")?.addEventListener("click", (e) => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    e.currentTarget.setAttribute("aria-label", next === "light" ? "Switch to dark theme" : "Switch to light theme");
    try { localStorage.setItem("vn-theme", next); } catch {}
  });

  // ---------- ⌘K palette ----------
  const pal = document.createElement("dialog");
  pal.className = "palette"; pal.setAttribute("aria-label", "Search logos");
  pal.innerHTML = `<div class="p-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" placeholder="Search ${items.length} logos: bank, brand, dish, MCC…" aria-label="Search logos" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="p-list"><kbd>Esc</kbd></div>
    <ul class="p-list" id="p-list" role="listbox"></ul>
    <div class="p-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span></div>`;
  document.body.append(pal);
  const pin = $("input", pal), plist = $("ul", pal);
  let res = [], sel = 0;
  function draw() {
    res = search(pin.value).slice(0, 40);
    sel = Math.min(sel, Math.max(0, res.length - 1));
    plist.innerHTML = res.length ? res.map((it, i) => {
      const ico = it.kind === "dish" ? `<img class="sq" src="${it.img}" alt="" style="background:${it.b.background}">` : it.kind === "brand" ? `<img class="sq" src="${it.img}" alt="">` : it.img ? `<img class="wm" src="${it.img}" alt="">` : `<b style="color:#111;font-size:10px">${esc(it.id.toUpperCase())}</b>`;
      return `<li><a href="${url(it)}" role="option" id="p-${i}" data-i="${i}" aria-selected="${i === sel}"><span class="p-ico">${ico}</span><span class="p-name">${esc(it.name)}</span>
        <span class="p-meta">${esc(it.group)}${it.kind === "brand" ? `<br>MCC ${it.b.mccs[0]}` : it.kind === "dish" ? `<br>${esc(it.b.place)}` : ""}</span></a></li>`;
    }).join("") : `<li class="p-empty">No logo matches “${esc(pin.value)}”.</li>`;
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
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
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

  window.VN = { DATA, ROOT, items, search, matchBrand, esc, fold, url, copy, say, openPalette };
})();
