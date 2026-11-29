// Home: hero search, catalog filter, colour/mono, the statement matcher.
(() => {
  const { items, search, matchBrand, esc, url, ROOT } = window.VN;
  const $ = (s) => document.querySelector(s);
  const grid = $("#grid"), q = $("#q"), count = $("#count"), empty = $("#empty");
  const cards = [...grid.querySelectorAll(".card")];
  const byKey = new Map(cards.map((c) => [c.dataset.key, c]));
  let cat = "all";

  function apply() {
    const pool = items.filter((it) => cat === "all" || it.group === cat);
    const hits = search(q.value, pool);
    const keep = new Set(hits.map((it) => it.key || it.id));
    for (const c of cards) c.hidden = true;
    for (const it of hits) { const c = byKey.get(it.key || it.id); if (c) { c.hidden = false; grid.insertBefore(c, empty); } }
    empty.hidden = keep.size > 0;
    count.textContent = `${keep.size} logo${keep.size === 1 ? "" : "s"}`;
  }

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

  // A category picked on a logo page arrives as #logos?cat=…
  const want = new URLSearchParams(location.hash.split("?")[1] || "").get("cat");
  if (want) {
    document.querySelector(`.cats .chip[data-cat="${CSS.escape(want)}"]`)?.click();
    requestAnimationFrame(() => $("#logos").scrollIntoView());
  }

  // Statement matcher demo.
  const mIn = $("#match-in"), mOut = $("#match-out");
  function match() {
    const b = matchBrand(mIn.value);
    mOut.innerHTML = b
      ? `<img src="${ROOT}thumbs/brands/${b.id}.png" alt="" width="36" height="36"><span><a href="${url({ id: b.id })}">${esc(b.name)}</a><br><small>${esc(b.id)} · MCC ${b.mccs.join(", ")}</small></span>`
      : `<small>No brand in “${esc(mIn.value)}” yet</small>`;
  }
  mIn.addEventListener("input", match);
  match();
})();

// Numbers, card studio, MCC lookup and colour wall.
(() => {
  const { ROOT, esc, paint } = window.VN;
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

  // Card studio. Same text as cardCode() in scripts/site.mjs.
  const card = $("#vcard");
  if (card) {
    const logo = $("#vc-logo"), code = $("#vc-code");
    const FIN = { bank: (b) => [b.hex, "#ffffff"], black: () => ["#141210", "#ffffff"], gold: () => ["#d6ae5c", "#2a1d0c"], paper: (b) => ["#f6efe2", b.hex] };
    let pick = $("#vc-banks [aria-pressed='true']"), fin = "bank";
    function draw() {
      const b = { ...pick.dataset };
      card.style.setProperty("--c", b.hex);
      card.style.setProperty("--a", b.accent);
      card.dataset.finish = fin;
      card.setAttribute("aria-label", `Card mockup with the ${b.name} logo`);
      logo.style.setProperty("-webkit-mask-image", `url('${ROOT}${b.m}')`);
      logo.style.setProperty("mask-image", `url('${ROOT}${b.m}')`);
      logo.style.setProperty("--ar", b.ar);
      const [bg, tint] = FIN[fin](b);
      setCode(code, `import { BankLogo } from "vnlogos/react";\n\n<div className="card" style={{ background: "${bg}" }}>\n  <BankLogo bank="${b.bank}" variant="mono" tint="${tint}" height={28} />\n</div>`);
    }
    $("#vc-banks").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-bank]");
      if (!btn) return;
      pick.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-pressed", "true");
      pick = btn;
      draw();
    });
    $("#vc-finish").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-finish]");
      if (!btn) return;
      fin = btn.dataset.finish;
      document.querySelectorAll("#vc-finish button").forEach((x) => x.setAttribute("aria-pressed", x === btn));
      draw();
    });
    // A little tilt toward the pointer.
    const stage = card.parentElement;
    if (!calm && matchMedia("(hover: hover)").matches) {
      stage.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
        card.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      });
      stage.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
    }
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
      $("#mcc-en").textContent = `${m.en} · ${m.n} brand${m.n === 1 ? "" : "s"}`;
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
      read.innerHTML = `<span class="cw-chip" style="background:${hex}"></span><span><b>${esc(d.name)}</b><small>${hex} · ${esc(d.kind)}</small></span>${art}<a class="cw-open" href="${ROOT}logo/${d.id}/">Open</a>`;
    };
    grid.addEventListener("pointerover", (e) => show(e.target.closest("button")));
    grid.addEventListener("focusin", (e) => show(e.target.closest("button")));
  }
})();
