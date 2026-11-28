// Home: hero search, catalog filter, colour/mono, the statement matcher.
(() => {
  const { items, search, matchBrand, esc, url, ROOT } = window.VN;
  const $ = (s) => document.querySelector(s);
  const grid = $("#grid"), q = $("#q"), count = $("#count"), empty = $("#empty");
  const cards = [...grid.querySelectorAll(".card")];
  const byHref = new Map(cards.map((c) => [c.getAttribute("href").split("/").filter(Boolean).pop(), c]));
  let cat = "all";

  function apply() {
    const pool = items.filter((it) => cat === "all" || it.group === cat);
    const hits = search(q.value, pool);
    const keep = new Set(hits.map((it) => it.id));
    for (const c of cards) c.hidden = true;
    for (const it of hits) { const c = byHref.get(it.id); if (c) { c.hidden = false; grid.insertBefore(c, empty); } }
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
