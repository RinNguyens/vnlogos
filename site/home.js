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
  const { ROOT, esc, paint, tr } = window.VN;
  const $ = (s) => document.querySelector(s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const setCode = (el, text) => { if (!el) return; el.textContent = text; paint?.(el); };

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

  // MCC explorer.
  const list = $("#mcc-list");
  if (list) {
    const info = JSON.parse($("#mcc-data").textContent);
    list.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mcc]");
      if (!btn) return;
      const c = btn.dataset.mcc, m = info[c];
      list.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === btn));
      document.querySelectorAll(".mcc-tiles").forEach((t) => (t.hidden = t.dataset.for !== c));
      $("#mcc-code").textContent = c;
      $("#mcc-vi").textContent = m.vi;
      $("#mcc-en").textContent = `${m.en} · ${m.n === 1 ? tr("brand1") : tr("brands", { n: m.n })}`;
      setCode($("#mcc-snip"), m.code);
    });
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
(() => {
  const box = document.getElementById("ls");
  if (!box) return;
  const { items, search, esc, ROOT, tr, paint } = window.VN;
  const $ = (id) => document.getElementById(id);
  const CDN = box.dataset.cdn;
  const S = 512; // the drawing's own size; sliders are in these units
  const LINE_BG = "#F6EEDF", LINE_INK = "#B04A17";

  // What can be restyled, and how each kind behaves.
  const pickable = items.filter((it) => it.kind !== "bank" || it.b.color);
  const byKey = new Map(pickable.map((it) => [it.key || it.id, it]));
  function kindOf(it) {
    const b = it.b;
    if (it.kind === "brand") return { file: b.file, bg: b.background, clip: true, pad: 0 };
    if (it.kind === "bank") return { file: b.color, monoFile: b.mono || b.color, bg: b.hex, startBg: "#FFFFFF", tint: b.hex, canMono: b.one, pad: 14 };
    if (it.kind === "dish") return { file: b.icon, bg: b.background, pad: 8 };
    return { file: b.file, bg: LINE_BG, tint: LINE_INK, line: true, pad: 20 };
  }

  const st = { it: null, k: null, mode: "orig", tint: "", bg: "", radius: 22, pad: 0, border: 0, bcolor: "#e7b14c", stroke: 1.75, px: 512 };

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
    return { b, rx, inner, pad, size, x: b + pad, innerRx: Math.max(0, rx - b) * (size / inner) };
  }
  const mono = () => st.k.canMono && st.mode === "mono";
  const tint = () => st.tint || st.k.tint;
  const ground = () => (st.bg === "none" ? "none" : st.bg || st.k.bg);
  const n = (v) => +v.toFixed(2);

  function svg(art) {
    const g = geo(), bg = ground();
    let defs = "", attrs = "";
    if (st.k.clip) { defs += `<clipPath id="c"><rect x="${n(g.x)}" y="${n(g.x)}" width="${n(g.size)}" height="${n(g.size)}" rx="${n(g.innerRx)}"/></clipPath>`; attrs += ' clip-path="url(#c)"'; }
    if (mono()) { defs += `<filter id="t" color-interpolation-filters="sRGB"><feFlood flood-color="${tint()}"/><feComposite in2="SourceGraphic" operator="in"/></filter>`; attrs += ' filter="url(#t)"'; }
    const frame = `<rect x="${n(g.b / 2)}" y="${n(g.b / 2)}" width="${n(S - g.b)}" height="${n(S - g.b)}" rx="${n(Math.max(0, g.rx - g.b / 2))}" fill="${bg}"${g.b ? ` stroke="${st.bcolor}" stroke-width="${g.b}"` : ""}/>`;
    const logo = st.k.line
      ? `<svg x="${n(g.x)}" y="${n(g.x)}" width="${n(g.size)}" height="${n(g.size)}" viewBox="0 0 24 24" fill="none" stroke="${tint()}" stroke-width="${st.stroke}" stroke-linecap="round" stroke-linejoin="round">${lineInner(art.text).replace(/currentColor/g, tint())}</svg>`
      : `<image x="${n(g.x)}" y="${n(g.x)}" width="${n(g.size)}" height="${n(g.size)}" preserveAspectRatio="xMidYMid meet" href="${art.uri}"${attrs}/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><title>${esc(st.it.name)}</title>${defs ? `<defs>${defs}</defs>` : ""}${frame}${logo}</svg>`;
  }

  // The same tile as plain HTML at 128 px, pointing at the files on the CDN.
  function html(art) {
    const g = geo(), k = 128 / S, px = (v) => `${n(v * k)}px`, bg = ground(), name = esc(st.it.name);
    const css = ["width:128px; height:128px; box-sizing:border-box;", `display:grid; place-items:center;${g.pad ? ` padding:${px(g.pad)};` : ""}`];
    const look = [bg !== "none" && `background:${bg};`, g.b && `border:${px(g.b)} solid ${st.bcolor};`, g.rx && `border-radius:${g.rx >= S / 2 ? "50%" : px(g.rx)};`, "overflow:hidden"].filter(Boolean).join(" ");
    css.push(look);
    const src = `${CDN}/logos/${mono() ? st.k.monoFile : st.k.file}`;
    let inside;
    if (st.k.line) {
      inside = `  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"\n    stroke="${tint()}" stroke-width="${st.stroke}" stroke-linecap="round"\n    stroke-linejoin="round" role="img" aria-label="${name}">\n    ${lineInner(art.text).replace(/currentColor/g, tint()).replace(/>\s*</g, ">\n    <")}\n  </svg>`;
    } else if (mono()) {
      inside = `  <span role="img" aria-label="${name}" style="width:100%; height:100%;\n    background:${tint()};\n    -webkit-mask:url(${src}) center / contain no-repeat;\n    mask:url(${src}) center / contain no-repeat"></span>`;
    } else {
      const r = st.k.clip && g.pad && g.innerRx ? `; border-radius:${px(g.innerRx)}` : "";
      inside = `  <img src="${src}"\n    alt="${name}" style="width:100%; height:100%; object-fit:contain${r}">`;
    }
    return `<div style="${css[0]}\n  ${css[1]}\n  ${css[2]}">\n${inside}\n</div>`;
  }

  // ---- Drawing.
  const big = $("ls-big"), smalls = [...box.querySelectorAll(".ls-sizes img")], code = $("ls-code");
  let url = "", text = "", token = 0;
  async function draw() {
    const my = ++token;
    let art;
    try { art = await load(mono() ? st.k.monoFile : st.k.file); } catch { return; }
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
    show("ls-mode-row", !!st.k.canMono);
    show("ls-tint-row", !!(st.k.line || mono()));
    show("ls-radius-row", st.radius > 0 && st.radius < 50);
    show("ls-stroke-row", !!st.k.line);
    press("#ls-mode button", (b) => b.dataset.mode === st.mode);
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
    st.mode = "orig"; st.tint = ""; st.bg = st.k.startBg || ""; st.pad = st.k.pad;
    draw();
  }

  // ---- The picker: a few to start with, search for the rest.
  const picks = $("ls-picks"), lq = $("ls-q");
  const start = picks.dataset.start.split(" ").map((k) => byKey.get(k)).filter(Boolean);
  const thumb = (it) => it.kind === "line"
    ? `<i class="mask" style="--m:url('${ROOT}logos/${it.b.file}')"></i>`
    : it.kind === "bank" ? `<span class="lp-plate"><img src="${ROOT}logos/${it.b.color}" alt="" loading="lazy"></span>`
    : `<img src="${it.img}" alt="" loading="lazy"${it.kind === "brand" ? ` style="background:${it.b.background}"` : ""}>`;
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
  on("ls-mode", "click", (e) => { const b = e.target.closest("button"); if (b) { st.mode = b.dataset.mode; draw(); } });
  on("ls-shape", "click", (e) => { const b = e.target.closest("button"); if (b) { st.radius = { square: 0, rounded: 22, circle: 50 }[b.dataset.shape]; draw(); } });
  on("ls-px", "click", (e) => { const b = e.target.closest("button"); if (b) { st.px = +b.dataset.px; sync(); } });
  on("ls-tints", "click", (e) => { const b = e.target.closest("button[data-tint]"); if (b) { st.tint = b.dataset.tint; draw(); } });
  on("ls-grounds", "click", (e) => { const b = e.target.closest("button[data-bg]"); if (b) { st.bg = b.dataset.bg; draw(); } });
  on("ls-tint", "input", (e) => { st.tint = e.target.value; draw(); });
  on("ls-bg", "input", (e) => { st.bg = e.target.value; draw(); });
  on("ls-bcolor", "input", (e) => { st.bcolor = e.target.value; if (!st.border) st.border = 8; draw(); });
  for (const id of ["radius", "pad", "border", "stroke"]) on(`ls-${id}`, "input", (e) => { st[id] = +e.target.value; draw(); });

  // ---- Downloads.
  const save = (href, name) => { const a = document.createElement("a"); a.href = href; a.download = name; document.body.append(a); a.click(); a.remove(); };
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
