// Home: hero search, catalog filter, colour/mono.
(() => {
  const { items, search, tr } = window.VN;
  const $ = (s) => document.querySelector(s);
  const grid = $("#grid"), q = $("#q"), count = $("#count"), empty = $("#empty");
  const cards = [...grid.querySelectorAll(".card")];
  const byKey = new Map(cards.map((c) => [c.dataset.key, c]));
  let cat = "all";

  // With nothing typed, show SAMPLE cards at random from the pool; a search shows every hit.
  const SAMPLE = +grid.dataset.sample || 60;
  const shuffleBtn = $("#shuffle");
  const rank = new Map();
  const reshuffle = () => { for (const it of items) rank.set(it.key || it.id, Math.random()); };
  reshuffle();
  // Line icons are two thirds of the library, so "All" takes a share of each kind, then mixes them.
  const SHARE = { brand: 28, line: 14, dish: 9, bank: 9 };
  const byRank = (a, b) => rank.get(a.key || a.id) - rank.get(b.key || b.id);
  function pickSample(pool) {
    const sorted = [...pool].sort(byRank);
    if (cat !== "all") return sorted.slice(0, SAMPLE);
    const out = [];
    for (const [kind, n] of Object.entries(SHARE)) out.push(...sorted.filter((it) => it.kind === kind).slice(0, n));
    for (const it of sorted) if (out.length < SAMPLE && !out.includes(it)) out.push(it);
    // Re-mix by other digits of the same random number, so the kinds interleave but stay put until Shuffle.
    const mix = (it) => (rank.get(it.key || it.id) * 1e4) % 1;
    return out.sort((a, b) => mix(a) - mix(b));
  }

  function apply() {
    const pool = items.filter((it) => cat === "all" || it.group === cat);
    let hits = search(q.value, pool);
    const sampled = !q.value.trim() && hits.length > SAMPLE;
    if (sampled) hits = pickSample(pool);
    const keep = new Set(hits.map((it) => it.key || it.id));
    for (const c of cards) c.hidden = true;
    for (const it of hits) { const c = byKey.get(it.key || it.id); if (c) { c.hidden = false; grid.insertBefore(c, empty); } }
    empty.hidden = keep.size > 0;
    // "Request it" carries the search to the request form.
    const ask = $("#empty-ask");
    if (ask && !empty.hidden) ask.search = `?name=${encodeURIComponent(q.value.trim())}`;
    count.textContent = sampled ? tr("sample", { n: SAMPLE, m: pool.length }) : keep.size === 1 ? tr("logo1") : tr("logos", { n: keep.size });
    if (shuffleBtn) shuffleBtn.hidden = !sampled;
  }
  shuffleBtn?.addEventListener("click", () => { reshuffle(); apply(); });

  document.querySelector(".cats").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    cat = chip.dataset.cat;
    document.querySelectorAll(".cats .chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
    apply();
  });
  q.addEventListener("input", apply);
  q.addEventListener("keydown", (e) => { if (e.key === "Escape") { q.value = ""; apply(); } });

  // Hero search fills the catalog search and jumps to it.
  $("#hero-find").addEventListener("submit", (e) => {
    e.preventDefault();
    q.value = $("#hero-q").value;
    apply();
    $("#logos").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  // Colour / mono.
  document.querySelectorAll(".seg [data-mode]").forEach((b) => b.addEventListener("click", () => {
    const mono = b.dataset.mode === "mono";
    document.querySelectorAll(".seg [data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    grid.classList.toggle("mono", mono);
  }));

  apply();

  // A category picked on a logo page arrives as #logos?cat=…
  const want = new URLSearchParams(location.hash.split("?")[1] || "").get("cat");
  if (want) {
    document.querySelector(`.cats .chip[data-cat="${CSS.escape(want)}"]`)?.click();
    requestAnimationFrame(() => $("#logos").scrollIntoView());
  }
})();

// Numbers, MCC lookup and colour wall.
(() => {
  const { ROOT, esc, tr, cat, DATA } = window.VN;
  const $ = (s) => document.querySelector(s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Numbers count up once they scroll into view.
  const nums = [...document.querySelectorAll(".stats [data-count]")];
  if (nums.length && !calm && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, t0 = performance.now();
      if (!to) return;
      const step = (t) => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      el.textContent = "0";
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
  }

  // What's inside: 5 brands and 5 line icons picked at random on each visit, drawn in dots
  // and morphing from one to the next. The server's picks only cover the first paint.
  const show = $("#dotshow");
  if (show) {
    const box = show.querySelector(".ds-picks");
    const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const brand = (b) => ({ kind: "brand", id: b.id, name: b.name, meta: `${cat(b.category)} · ${b.background}`, href: `logo/${b.id}/`, bg: b.background });
    const line = (l) => ({ kind: "line", id: l.id, name: l.name, meta: `Line icon · ${l.province.replace(/ mới$/, "")}`, href: `icons/${l.id}/` });
    const pool = DATA?.brands?.length && DATA?.lines?.length
      ? { brand: shuffle(DATA.brands).map(brand), line: shuffle(DATA.lines).map(line) }
      : null;
    const items = pool
      ? Array.from({ length: 10 }, (_, i) => pool[i % 2 ? "line" : "brand"].shift()).filter(Boolean)
      : JSON.parse($("#ds-data").textContent);
    const pickHTML = (it, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}" title="${esc(it.name)}">${it.kind === "line"
      ? `<img class="ds-line" src="${ROOT}logos/lines/${it.id}.svg" alt="" width="40" height="40">`
      : `<img src="${ROOT}thumbs/brands/${it.id}.png" alt="" width="40" height="40" style="background:${it.bg}">`}<span class="sr-only">${esc(it.name)}</span><i aria-hidden="true"></i></button>`;
    const drawPicks = () => { box.innerHTML = items.map(pickHTML).join(""); };
    if (pool) drawPicks();
    const pad = (n) => String(n).padStart(2, "0");
    const label = (i) => {
      const it = items[i];
      $("#ds-count").textContent = `${pad(i + 1)} / ${pad(items.length)}`;
      $("#ds-name").textContent = it.name;
      $("#ds-cat").textContent = it.meta;
      $("#ds-open").href = `${ROOT}${it.href}`;
      $("#ds-art").setAttribute("aria-label", it.name);
      box.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    };
    // A logo that doesn't read as dots (a photo, a gradient, almost empty) gets swapped for
    // another of the same kind, in place.
    const swap = (k) => {
      const next = pool?.[items[k].kind].shift();
      if (!next) return false;
      items[k] = next;
      const old = box.querySelector(`[data-i="${k}"]`);
      if (old) old.outerHTML = pickHTML(next, k);
      return true;
    };
    const ds = dotShow(show, items, ROOT, calm, label, swap);
    if (ds) {
      box.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) ds.pick(+b.dataset.i); });
      // A pick holds its logo until the pointer or focus leaves the stage.
      show.addEventListener("pointerleave", () => ds.release());
      show.addEventListener("focusout", (e) => { if (!show.contains(e.relatedTarget)) ds.release(); });
    }
  }

  // Colour wall: the readout follows the pointer and keyboard focus.
  const grid = $("#cw-grid"), read = $("#cw-read");
  if (grid && read) {
    let last;
    const show = (btn) => {
      if (!btn || btn === last || !btn.dataset.name) return;
      last = btn;
      const d = btn.dataset, hex = btn.dataset.copy;
      const art = d.img ? (d.img.startsWith("logos/banks/") ? `<span class="cw-plate"><img src="${ROOT}${d.img}" alt=""></span>` : `<img class="cw-sq" src="${ROOT}${d.img}" alt="">`) : "";
      read.innerHTML = `<span class="cw-chip" style="background:${hex}"></span><span><b>${esc(d.name)}</b><small>${hex} · ${esc(d.kind)}</small></span>${art}<a class="cw-open" href="${ROOT}logo/${d.id}/">${esc(tr("openLogo"))}</a>`;
    };
    grid.addEventListener("pointerover", (e) => show(e.target.closest("button")));
    grid.addEventListener("focusin", (e) => show(e.target.closest("button")));
  }
})();

// Logo Studio: one SVG string drives the preview, the SVG and PNG downloads, and the HTML.
// It takes only the drawings made for vnlogos (dishes and line icons): brand and bank logos
// belong to their owners and are shown as they made them.
(() => {
  const box = document.getElementById("ls");
  if (!box) return;
  const { items, search, esc, ROOT, tr, paint } = window.VN;
  const $ = (id) => document.getElementById(id);
  const CDN = box.dataset.cdn;
  const S = 512; // the drawing's own size; sliders are in these units
  const LINE_BG = "#F6EEDF", LINE_INK = "#B04A17";

  // What can be restyled, and how each kind behaves.
  const pickable = items.filter((it) => it.kind === "dish" || it.kind === "line");
  const byKey = new Map(pickable.map((it) => [it.key || it.id, it]));
  const kindOf = (it) => it.kind === "dish"
    ? { file: it.b.icon, bg: it.b.background, pad: 8 }
    : { file: it.b.file, bg: LINE_BG, tint: LINE_INK, line: true, pad: 20 };

  const st = { it: null, k: null, tint: "", bg: "", radius: 22, pad: 0, border: 0, bcolor: "#e7b14c", stroke: 1.75, px: 512 };

  // Files, loaded once each: SVG as text, PNG as a data URL (an SVG drawn as an image can't fetch).
  const cache = new Map();
  const load = (file) => {
    if (!cache.has(file)) cache.set(file, fetch(`${ROOT}logos/${file}`).then(async (r) => {
      if (!r.ok) throw new Error(file);
      if (file.endsWith(".svg")) { const text = await r.text(); return { text, uri: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}` }; }
      const blob = await r.blob();
      return { uri: await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(blob); }) };
    }));
    return cache.get(file);
  };
  const lineInner = (text) => text.replace(/<\?xml[^>]*>/, "").replace(/<title>[\s\S]*?<\/title>/, "").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").trim();

  // Geometry shared by the SVG and the HTML.
  function geo() {
    const b = st.border, rx = (st.radius / 100) * S, inner = S - 2 * b, pad = (st.pad / 100) * inner, size = inner - 2 * pad;
    return { b, rx, pad, size, x: b + pad };
  }
  const tint = () => st.tint || st.k.tint;
  const ground = () => (st.bg === "none" ? "none" : st.bg || st.k.bg);
  const n = (v) => +v.toFixed(2);

  function svg(art) {
    const g = geo(), bg = ground();
    const frame = `<rect x="${n(g.b / 2)}" y="${n(g.b / 2)}" width="${n(S - g.b)}" height="${n(S - g.b)}" rx="${n(Math.max(0, g.rx - g.b / 2))}" fill="${bg}"${g.b ? ` stroke="${st.bcolor}" stroke-width="${g.b}"` : ""}/>`;
    const logo = st.k.line
      ? `<svg x="${n(g.x)}" y="${n(g.x)}" width="${n(g.size)}" height="${n(g.size)}" viewBox="0 0 24 24" fill="none" stroke="${tint()}" stroke-width="${st.stroke}" stroke-linecap="round" stroke-linejoin="round">${lineInner(art.text).replace(/currentColor/g, tint())}</svg>`
      : `<image x="${n(g.x)}" y="${n(g.x)}" width="${n(g.size)}" height="${n(g.size)}" preserveAspectRatio="xMidYMid meet" href="${art.uri}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><title>${esc(st.it.name)}</title>${frame}${logo}</svg>`;
  }

  // The same tile as plain HTML at 128 px, pointing at the files on the CDN.
  function html(art) {
    const g = geo(), k = 128 / S, px = (v) => `${n(v * k)}px`, bg = ground(), name = esc(st.it.name);
    const css = ["width:128px; height:128px; box-sizing:border-box;", `display:grid; place-items:center;${g.pad ? ` padding:${px(g.pad)};` : ""}`];
    const look = [bg !== "none" && `background:${bg};`, g.b && `border:${px(g.b)} solid ${st.bcolor};`, g.rx && `border-radius:${g.rx >= S / 2 ? "50%" : px(g.rx)};`, "overflow:hidden"].filter(Boolean).join(" ");
    css.push(look);
    const src = `${CDN}/logos/${st.k.file}`;
    let inside;
    if (st.k.line) {
      inside = `  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"\n    stroke="${tint()}" stroke-width="${st.stroke}" stroke-linecap="round"\n    stroke-linejoin="round" role="img" aria-label="${name}">\n    ${lineInner(art.text).replace(/currentColor/g, tint()).replace(/>\s*</g, ">\n    <")}\n  </svg>`;
    } else {
      inside = `  <img src="${src}"\n    alt="${name}" style="width:100%; height:100%; object-fit:contain">`;
    }
    return `<div style="${css[0]}\n  ${css[1]}\n  ${css[2]}">\n${inside}\n</div>`;
  }

  // ---- Drawing.
  const big = $("ls-big"), smalls = [...box.querySelectorAll(".ls-sizes img")], code = $("ls-code");
  let url = "", text = "", token = 0;
  async function draw() {
    const my = ++token;
    let art;
    try { art = await load(st.k.file); } catch { return; }
    if (my !== token) return;
    text = svg(art);
    const next = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    for (const img of [big, ...smalls]) img.src = next;
    if (url) setTimeout(URL.revokeObjectURL, 1000, url);
    url = next;
    big.alt = tr("studioOf", { q: st.it.name });
    code.textContent = html(art);
    paint?.(code);
    sync();
  }

  // ---- Controls reflect the state.
  const press = (sel, on) => box.querySelectorAll(sel).forEach((b) => b.setAttribute("aria-pressed", on(b)));
  const show = (id, on) => { $(id).hidden = !on; };
  function sync() {
    show("ls-tint-row", !!st.k.line);
    show("ls-radius-row", st.radius > 0 && st.radius < 50);
    show("ls-stroke-row", !!st.k.line);
    press("#ls-shape button", (b) => b.dataset.shape === (st.radius <= 0 ? "square" : st.radius >= 50 ? "circle" : "rounded"));
    press("#ls-px button", (b) => +b.dataset.px === st.px);
    press("#ls-tints .sw[data-tint]", (b) => b.dataset.tint.toLowerCase() === st.tint.toLowerCase());
    press("#ls-grounds .sw[data-bg]", (b) => b.dataset.bg.toLowerCase() === st.bg.toLowerCase());
    box.querySelector("#ls-tints .sw-own").style.setProperty("--sw", st.k.tint || "transparent");
    box.querySelector("#ls-grounds .sw-own").style.setProperty("--sw", st.k.bg);
    const listed = (sel, v) => [...box.querySelectorAll(sel)].some((b) => b.dataset[sel.includes("tint") ? "tint" : "bg"].toLowerCase() === v.toLowerCase());
    $("ls-tint").parentElement.classList.toggle("on", !listed("#ls-tints .sw[data-tint]", st.tint));
    $("ls-bg").parentElement.classList.toggle("on", !listed("#ls-grounds .sw[data-bg]", st.bg));
    for (const id of ["radius", "pad", "border", "stroke"]) { $(`ls-${id}`).value = st[id]; $(`ls-${id}-out`).textContent = id === "pad" || id === "radius" ? `${st[id]}%` : st[id]; }
    press("#ls-picks button", (b) => b.dataset.key === (st.it.key || st.it.id));
  }

  function pick(it) {
    st.it = it;
    st.k = kindOf(it);
    st.tint = ""; st.bg = ""; st.pad = st.k.pad;
    draw();
  }

  // ---- The picker: a few to start with, search for the rest.
  const picks = $("ls-picks"), lq = $("ls-q");
  const start = picks.dataset.start.split(" ").map((k) => byKey.get(k)).filter(Boolean);
  const thumb = (it) => it.kind === "line"
    ? `<i class="mask" style="--m:url('${ROOT}logos/${it.b.file}')"></i>`
    : `<img src="${it.img}" alt="" loading="lazy" style="background:${it.b.background}">`;
  function list() {
    const found = lq.value.trim() ? search(lq.value, pickable).slice(0, 12) : start;
    picks.innerHTML = found.length
      ? found.map((it) => `<button type="button" data-key="${esc(it.key || it.id)}" aria-pressed="false">${thumb(it)}<span>${esc(it.name)}</span></button>`).join("")
      : `<p class="ls-none">${esc(tr("noPick", { q: lq.value }))}</p>`;
    if (st.it) sync();
  }
  lq.addEventListener("input", list);
  lq.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); picks.querySelector("button")?.click(); } });
  picks.addEventListener("click", (e) => { const b = e.target.closest("button[data-key]"); if (b) pick(byKey.get(b.dataset.key)); });

  // ---- Every other control.
  const on = (id, ev, fn) => $(id).addEventListener(ev, fn);
  on("ls-shape", "click", (e) => { const b = e.target.closest("button"); if (b) { st.radius = { square: 0, rounded: 22, circle: 50 }[b.dataset.shape]; draw(); } });
  on("ls-px", "click", (e) => { const b = e.target.closest("button"); if (b) { st.px = +b.dataset.px; sync(); } });
  on("ls-tints", "click", (e) => { const b = e.target.closest("button[data-tint]"); if (b) { st.tint = b.dataset.tint; draw(); } });
  on("ls-grounds", "click", (e) => { const b = e.target.closest("button[data-bg]"); if (b) { st.bg = b.dataset.bg; draw(); } });
  on("ls-tint", "input", (e) => { st.tint = e.target.value; draw(); });
  on("ls-bg", "input", (e) => { st.bg = e.target.value; draw(); });
  on("ls-bcolor", "input", (e) => { st.bcolor = e.target.value; if (!st.border) st.border = 8; draw(); });
  for (const id of ["radius", "pad", "border", "stroke"]) on(`ls-${id}`, "input", (e) => { st[id] = +e.target.value; draw(); });

  // ---- Downloads.
  // Not in the page, so app.js never sees the click: count the download here.
  const save = (href, name) => { window.VN.count?.("download", st.it.key || st.it.id); const a = document.createElement("a"); a.href = href; a.download = name; a.dataset.counted = ""; document.body.append(a); a.click(); a.remove(); };
  const fileName = () => (st.it.key || st.it.id).replace(":", "-");
  on("ls-svg", "click", () => {
    const u = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    save(u, `${fileName()}.svg`);
    setTimeout(URL.revokeObjectURL, 1000, u);
  });
  on("ls-png", "click", async () => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = c.height = st.px;
    c.getContext("2d").drawImage(img, 0, 0, st.px, st.px);
    c.toBlob((b) => { const u = URL.createObjectURL(b); save(u, `${fileName()}-${st.px}.png`); setTimeout(URL.revokeObjectURL, 1000, u); }, "image/png");
  });

  list();
  if (start[0]) pick(start[0]);
})();

// Drawn by hand: plays the drawings back. Everything on screen is a function of the time t,
// so chapters and the track can seek anywhere. Line icons draw stroke by stroke; dishes get a
// pencil underdrawing, then a brush paints the colour in, row by row.
(() => {
  const fig = document.getElementById("reel");
  if (!fig) return;
  const { esc } = window.VN;
  const $ = (id) => document.getElementById(id);
  const screen = fig.querySelector(".reel-screen"), stage = $("reel-stage"), pen = $("reel-pen"), cap = $("reel-cap");
  const fill = $("reel-fill"), clock = $("reel-time"), track = $("reel-track"), play = $("reel-play"), counter = $("reel-count");
  const chapters = [...document.querySelectorAll("#dr-chapters button")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LEAD = 0.35, LIFT = 0.12, HOLD = 1.5, PAINT = 3.4;
  const NS = "http://www.w3.org/2000/svg";
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const pad2 = (n) => String(n).padStart(2, "0");
  const mmss = (s) => `${Math.floor(s / 60)}:${pad2(Math.floor(s % 60))}`;

  // The brush's path over a 200 × 200 dish: left to right, then back, one row at a time.
  let brush = "M-6 8";
  for (let y = 8, r = 0; y <= 204; y += 24, r++) brush += `${r ? ` L${r % 2 ? 206 : -6} ${y}` : ""} L${r % 2 ? -6 : 206} ${y}`;

  // Build each scene once and measure it (lengths need the node in the page).
  const scenes = [...fig.querySelectorAll("template")].map((tpl, i) => {
    const sc = { kind: tpl.dataset.kind, name: tpl.dataset.name, place: tpl.dataset.place, i };
    const art = tpl.content.firstElementChild.cloneNode(true);
    if (sc.kind === "line") {
      art.setAttribute("class", "rl-line");
      sc.node = art;
    } else {
      art.setAttribute("id", `rl-dish-${i}`);
      art.setAttribute("width", "200");
      art.setAttribute("height", "200");
      const wrap = document.createElementNS(NS, "svg");
      wrap.setAttribute("viewBox", "0 0 200 200");
      wrap.setAttribute("class", "rl-dish");
      wrap.innerHTML = `<defs><mask id="rl-mask-${i}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="240"><path d="${brush}" fill="none" stroke="#fff" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/></mask></defs><use href="#rl-dish-${i}" class="rl-ghost"/><g mask="url(#rl-mask-${i})"></g>`;
      wrap.lastElementChild.append(art);
      sc.node = wrap;
    }
    stage.append(sc.node);
    if (sc.kind === "line") {
      const parts = [...sc.node.querySelectorAll("path, circle, ellipse, line, polyline, polygon, rect")];
      const lens = parts.map((p) => p.getTotalLength());
      const L = lens.reduce((a, b) => a + b, 0) || 1;
      const drawTime = clamp(L / 26, 2.6, 4.2);
      let at = LEAD;
      sc.segs = parts.map((el, k) => {
        const seg = { el, len: lens[k], start: at, dur: Math.max(0.12, (drawTime * lens[k]) / L) };
        at += seg.dur + LIFT;
        el.style.strokeDasharray = `${seg.len} ${seg.len}`;
        return seg;
      });
      sc.end = at - LIFT;
    } else {
      const el = sc.node.querySelector("mask path");
      sc.segs = [{ el, len: el.getTotalLength(), start: LEAD, dur: PAINT }];
      el.style.strokeDasharray = `${sc.segs[0].len} ${sc.segs[0].len}`;
      sc.end = LEAD + PAINT;
    }
    sc.node.remove();
    return sc;
  });
  let total = 0;
  for (const sc of scenes) { sc.start = total; sc.dur = sc.end + HOLD; total += sc.dur; }

  // ---- One frame.
  let shown = -1;
  function render(t) {
    let k = scenes.findIndex((s) => t < s.start + s.dur);
    if (k < 0) k = scenes.length - 1;
    const sc = scenes[k], local = t - sc.start;
    if (shown !== sc.i) {
      shown = sc.i;
      stage.replaceChildren(sc.node);
      stage.dataset.kind = sc.kind;
      cap.innerHTML = `<b>${pad2(sc.i + 1)}</b> ${esc(sc.name)}<small>${esc(sc.place)}</small>`;
      counter.textContent = `${pad2(sc.i + 1)} / ${pad2(scenes.length)}`;
      chapters.forEach((c, j) => c.toggleAttribute("aria-current", j === sc.i));
    }
    let tip = null;
    for (const s of sc.segs) {
      const p = clamp((local - s.start) / s.dur);
      s.el.style.strokeDashoffset = s.len * (1 - p);
      if (local >= s.start) tip = [s.el, s.len * p];
    }
    chapters[sc.i]?.style.setProperty("--p", clamp(local / sc.end));
    // The pen sits on the tip of whatever is being drawn, and lifts off once the scene is done.
    const drawing = tip && local < sc.end + 0.05;
    pen.classList.toggle("off", !drawing);
    if (drawing) {
      const [el, at] = tip, pt = el.getPointAtLength(at), m = el.getScreenCTM(), r = screen.getBoundingClientRect();
      if (m) {
        const sp = new DOMPoint(pt.x, pt.y).matrixTransform(m);
        pen.style.transform = `translate(${(sp.x - r.left - 2.7).toFixed(1)}px, ${(sp.y - r.top - 41).toFixed(1)}px)`;
      }
    }
    fill.style.width = `${(t / total) * 100}%`;
    track.setAttribute("aria-valuenow", Math.round((t / total) * 100));
    clock.textContent = `${mmss(t)} / ${mmss(total)}`;
  }

  // ---- Playback.
  let t = 0, playing = false, wanted = !calm, visible = false, last = 0;
  const loop = (now) => {
    if (!playing) return;
    t = (t + Math.min(0.1, (now - last) / 1000)) % total;
    last = now;
    render(t);
    requestAnimationFrame(loop);
  };
  function setPlaying(on) {
    if (on === playing) return;
    playing = on;
    fig.classList.toggle("paused", !on);
    play.setAttribute("aria-label", on ? play.dataset.pause : play.dataset.play);
    if (on) { last = performance.now(); requestAnimationFrame(loop); }
  }
  const settle = () => setPlaying(wanted && visible);
  play.addEventListener("click", () => { wanted = !playing; setPlaying(wanted); });
  const seek = (to, go = true) => { t = clamp(to, 0, total - 0.01); render(t); if (go) { wanted = true; visible = true; settle(); } };
  chapters.forEach((c, j) => c.addEventListener("click", () => seek(scenes[j].start)));
  track.addEventListener("pointerdown", (e) => {
    const r = track.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * total, playing);
  });
  track.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 2, ArrowLeft: -2, Home: -total, End: total }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    seek(t + step, playing);
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; settle(); }, { threshold: 0.35 }).observe(fig);
  }
  // Without motion, open on the first drawing finished.
  t = calm ? scenes[0].end : 0;
  fig.classList.add("paused");
  play.setAttribute("aria-label", play.dataset.play);
  render(t);
})();

// Dot show: brand logos and line icons rebuilt from a grid of tiny dots. Two layers share the grid: a
// faint tile of dots in the brand colour, and the logo's own dots, which fly to the next
// logo along a Hilbert curve so neighbours stay neighbours and the morph reads as a flow.
function dotShow(root, items, ROOT, calm, onLabel, onBad) {
  const cv = root.querySelector("canvas"), art = root.querySelector(".ds-art");
  const ctx = cv?.getContext("2d");
  if (!ctx || !art || !items.length) return null;

  const G = 46, S = 8, N = G * S, DUST = 110, DWELL = 3400, DUR = 1500;
  const INK = [246, 238, 223], GOLD = [231, 177, 76];
  const cells = [];
  for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) {
    const u = (gx + 0.5) / G, v = (gy + 0.5) / G, rr = 0.2;
    const dx = Math.max(rr - u, 0, u - 1 + rr), dy = Math.max(rr - v, 0, v - 1 + rr);
    if (dx * dx + dy * dy <= rr * rr) cells.push([gx, gy]);
  }
  const C = cells.length;

  // Hilbert index of a point on a 64×64 grid.
  const hil = (x, y) => {
    let d = 0;
    for (let s = 32; s > 0; s >>= 1) {
      const rx = (x & s) > 0 ? 1 : 0, ry = (y & s) > 0 ? 1 : 0;
      d += s * s * ((3 * rx) ^ ry);
      if (!ry) { if (rx) { x = s - 1 - x; y = s - 1 - y; } [x, y] = [y, x]; }
    }
    return d;
  };

  // Sample a logo into { tile: colour per cell, dots: [{i, r, c}] for the logo's own dots }.
  const off = document.createElement("canvas");
  off.width = off.height = N;
  const octx = off.getContext("2d", { willReadFrequently: true });
  const lum = (c) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
  const lift = (c) => { const l = lum(c); if (l >= 0.16) return c; const k = 0.1 + (0.16 - l) * 1.4; return c.map((x) => Math.round(x + (255 - x) * k)); };
  function sample(img) {
    octx.clearRect(0, 0, N, N);
    octx.drawImage(img, 0, 0, N, N);
    const d = octx.getImageData(0, 0, N, N).data;
    const px = (x, y) => { const i = (y * N + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    const corners = [px(2, 2), px(N - 3, 2), px(2, N - 3), px(N - 3, N - 3)];
    const bg = [0, 1, 2].map((k) => corners.map((c) => c[k]).sort((a, b) => a - b)[1]);
    // Corners that disagree mean a photo or a gradient: no flat tile to lift the logo off.
    if (Math.max(...corners.map((c) => Math.hypot(c[0] - bg[0], c[1] - bg[1], c[2] - bg[2]))) > 60) return null;
    const dots = [];
    cells.forEach(([gx, gy], i) => {
      let n = 0, r = 0, g = 0, b = 0;
      for (let y = 1; y < S; y += 2) for (let x = 1; x < S; x += 2) {
        const p = px(gx * S + x, gy * S + y);
        if (Math.hypot(p[0] - bg[0], p[1] - bg[1], p[2] - bg[2]) > 70) { n++; r += p[0]; g += p[1]; b += p[2]; }
      }
      const cov = n / 16;
      if (cov > 0.3) dots.push({ i, r: 0.55 + 0.45 * cov, c: lift([r / n, g / n, b / n].map(Math.round)), h: hil(gx * 64 / G | 0, gy * 64 / G | 0) });
    });
    // Too few dots is a speck; too many is a filled square with no shape in it.
    if (dots.length < C * 0.05 || dots.length > C * 0.6) return null;
    dots.sort((a, b) => a.h - b.h);
    return { tile: lift(bg), alpha: 0.85, dots };
  }
  // A line icon: the stroke's coverage per cell becomes gold dots on a faint cream tile.
  function sampleLine(img) {
    octx.clearRect(0, 0, N, N);
    const m = N * 0.14;
    octx.drawImage(img, m, m, N - 2 * m, N - 2 * m);
    const d = octx.getImageData(0, 0, N, N).data;
    const dots = [];
    cells.forEach(([gx, gy], i) => {
      let s = 0;
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) s += d[((gy * S + y) * N + gx * S + x) * 4 + 3];
      const cov = s / (S * S * 255);
      if (cov > 0.16) dots.push({ i, r: 0.5 + 0.5 * Math.min(1, cov * 1.6), c: GOLD, h: hil(gx * 64 / G | 0, gy * 64 / G | 0) });
    });
    if (dots.length < C * 0.03) return null;
    dots.sort((a, b) => a.h - b.h);
    return { tile: INK, alpha: 0.2, dots };
  }
  // The SVG is drawn at full size, so its strokes stay sharp before they are sampled.
  const lineImg = (id) => fetch(`${ROOT}logos/lines/${id}.svg`).then((r) => (r.ok ? r.text() : Promise.reject(r.status))).then((svg) => new Promise((res, rej) => {
    const url = URL.createObjectURL(new Blob([svg.replace(/ width="24" height="24"/, ` width="${N}" height="${N}"`).replace(/currentColor/g, "#000")], { type: "image/svg+xml" }));
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = (e) => { URL.revokeObjectURL(url); rej(e); };
    img.src = url;
  }));
  const frames = items.map(() => null);
  const read = (it) => (it.kind === "line"
    ? lineImg(it.id).then(sampleLine)
    : new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(sample(img));
      img.onerror = rej;
      img.src = `${ROOT}logos/brands/${it.id}.png`;
    })).catch(() => null);
  // A frame that can't be read or doesn't read well asks onBad for a replacement item.
  const load = (k) => frames[k] || (frames[k] = read(items[k]).then((f) => {
    if (f) return (frames[k] = f);
    if (onBad?.(k)) { frames[k] = null; return load(k); }
    return (frames[k] = "bad");
  }));
  const got = (k) => (frames[k] && !(frames[k] instanceof Promise) && frames[k] !== "bad" ? frames[k] : null);

  // Layout.
  let W = 0, H = 0, box = { x: 0, y: 0, s: 0 }, pitch = 0;
  const cellXY = (i) => [box.x + (cells[i][0] + 0.5) * pitch, box.y + (cells[i][1] + 0.5) * pitch];
  function layout() {
    const rb = root.getBoundingClientRect(), ab = art.getBoundingClientRect();
    W = rb.width; H = rb.height;
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    box = { x: ab.left - rb.left, y: ab.top - rb.top, s: ab.width };
    pitch = box.s / G;
    dust.forEach((p) => { p.x = Math.random() * W; p.y = Math.random() * H; });
  }

  // Pools. Logo dots: one per cell at most; when the next logo has fewer dots, several
  // stack on one target (and split again later), so nothing pops in or out.
  const rnd = Math.random;
  const dust = Array.from({ length: DUST }, () => ({ x: 0, y: 0, ph: rnd() * 6.3, r: 0.5 + rnd() * 0.8, a: 0.1 + rnd() * 0.25 }));
  const ps = Array.from({ length: C }, () => ({ x: 0, y: 0, r: 0, c: INK, fx: 0, fy: 0, fr: 0, fc: INK, t: -1, tr: 0, tc: INK, dl: 0, dup: false, sw: rnd() < 0.5 ? 1 : -1, ph: rnd() * 6.3 }));
  const tileFrom = cells.map(() => INK), tileTo = cells.map(() => INK);
  let tileA0 = 0, tileA1 = 0.18;
  let cur = -1, t0 = -1e9, nextAt = Infinity, held = false, seen = false, pending = false, visible = false, ptr = null, raf = 0;

  function to(k) {
    const f = got(k);
    if (!f) { nextAt = Infinity; load(k).then(() => { if (got(k)) to(k); else if (items.length > 1) to((k + 1) % items.length); }); return; }
    cur = k; onLabel(k);
    const now = performance.now();
    // Pair the dots in Hilbert order: the n-th dot by position goes to the n-th target.
    const key = (p) => hil(Math.max(0, Math.min(63, ((p.x - box.x) / box.s) * 64 | 0)), Math.max(0, Math.min(63, ((p.y - box.y) / box.s) * 64 | 0)));
    const order = ps.map((p) => [key(p), p]).sort((a, b) => a[0] - b[0]).map((e) => e[1]);
    const n = f.dots.length;
    let last = -1;
    order.forEach((p, j) => {
      const tg = f.dots[Math.min(n - 1, Math.floor((j * n) / C))];
      Object.assign(p, { fx: p.x, fy: p.y, fr: p.r, fc: p.c, t: tg.i, tr: tg.r, tc: tg.c, dup: tg.i === last, dl: (j / C) * 420 });
      last = tg.i;
    });
    cells.forEach((_, i) => { tileFrom[i] = tileTo[i]; tileTo[i] = f.tile; });
    tileA0 = mix(tileA0, tileA1, ease(Math.min(1, Math.max(0, (now - t0) / DUR)))); tileA1 = f.alpha;
    if (calm) t0 = -1e9; else if (!seen) { pending = true; t0 = Infinity; } else t0 = now;
    nextAt = now + DWELL + (calm ? 0 : DUR);
    load((k + 1) % items.length);
    kick();
  }
  const pick = (k) => { held = true; if (k !== cur) to(k); };
  const release = () => { held = false; nextAt = Math.max(nextAt, performance.now() + 1800); };

  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const mix = (a, b, k) => a + (b - a) * k;
  function draw(now) {
    raf = 0;
    if (!visible) return;
    if (pending) { pending = false; t0 = now; nextAt = now + DWELL + DUR; }
    seen = true;
    if (!held && !calm && now >= nextAt && items.length > 1) to((cur + 1) % items.length);
    ctx.clearRect(0, 0, W, H);
    const kt = ease(Math.min(1, Math.max(0, (now - t0) / DUR)));
    // Dust.
    for (const p of dust) {
      ctx.globalAlpha = p.a * (0.7 + 0.3 * Math.sin(now * 0.0012 + p.ph));
      ctx.fillStyle = "rgb(246,238,223)";
      ctx.beginPath(); ctx.arc(p.x + Math.sin(now * 0.00031 + p.ph) * 10, p.y + Math.cos(now * 0.00027 + p.ph * 1.7) * 8, p.r, 0, 6.2832); ctx.fill();
    }
    // Tile layer.
    const tr = pitch * 0.25;
    ctx.globalAlpha = mix(tileA0, tileA1, kt);
    for (let i = 0; i < C; i++) {
      const a = tileFrom[i], b = tileTo[i];
      ctx.fillStyle = kt >= 1 ? `rgb(${b[0]},${b[1]},${b[2]})` : `rgb(${mix(a[0], b[0], kt) | 0},${mix(a[1], b[1], kt) | 0},${mix(a[2], b[2], kt) | 0})`;
      const [x, y] = cellXY(i);
      ctx.beginPath(); ctx.arc(x, y, tr, 0, 6.2832); ctx.fill();
    }
    // Logo dots.
    ctx.globalAlpha = 1;
    for (const p of ps) {
      if (p.t < 0) continue;
      const k = Math.min(1, Math.max(0, (now - t0 - p.dl) / DUR)), e = ease(k);
      if (k >= 1 && p.dup && !ptr) { const [x, y] = cellXY(p.t); p.x = x; p.y = y; p.r = p.tr * pitch * 0.48; p.c = p.tc; continue; }
      const [tx, ty] = cellXY(p.t);
      let x = mix(p.fx, tx, e), y = mix(p.fy, ty, e);
      // A sideways swing mid-flight, so the dots curve instead of sliding in straight lines.
      const dx = tx - p.fx, dy = ty - p.fy, sw = Math.sin(Math.PI * e) * 0.22 * p.sw;
      x += -dy * sw; y += dx * sw;
      if (ptr) {
        const qx = x - ptr[0], qy = y - ptr[1], d = Math.hypot(qx, qy), R = 80;
        if (d < R && d > 0.01) { const f = (1 - d / R) ** 2 * 18; x += (qx / d) * f; y += (qy / d) * f; }
      }
      p.x = x; p.y = y;
      p.r = mix(p.fr, p.tr * pitch * 0.48, e) * (k >= 1 ? 1 + Math.sin(now * 0.002 + p.ph) * 0.05 : 1);
      p.c = k >= 1 ? p.tc : [0, 1, 2].map((j) => mix(p.fc[j], p.tc[j], e) | 0);
      ctx.fillStyle = `rgb(${p.c[0]},${p.c[1]},${p.c[2]})`;
      ctx.beginPath(); ctx.arc(x, y, Math.max(p.r, 0.4), 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!calm || now - t0 < DUR + 600 || ptr) kick();
  }
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(draw); };

  if (!calm) {
    root.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const b = root.getBoundingClientRect(); ptr = [e.clientX - b.left, e.clientY - b.top]; kick(); });
    root.addEventListener("pointerleave", () => { ptr = null; });
  }
  layout();
  // Before the first logo, the dots wait scattered over the stage and gather when it scrolls in.
  ps.forEach((p) => { p.x = rnd() * W; p.y = rnd() * H; p.r = 0.6 + rnd() * 0.6; p.c = INK; });
  new ResizeObserver(() => { layout(); kick(); }).observe(root);
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { threshold: 0.2 }).observe(root);
  else visible = true;
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  to(0);
  return { pick, release };
}
