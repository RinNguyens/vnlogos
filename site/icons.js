// Line icons page: filter by text and region. A tile links to the icon's page; copying is done
// by app.js (data-copy), and the SVG source is filled in from the tile's drawing just before
// app.js reads it.
(() => {
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".li-copy");
    if (!b || b.dataset.copy) return;
    const svg = b.closest(".li-cell").querySelector(".li svg").cloneNode(true);
    svg.removeAttribute("aria-hidden");
    svg.removeAttribute("focusable");
    svg.setAttribute("width", "24");
    svg.setAttribute("height", "24");
    b.dataset.copy = svg.outerHTML.replace(/ xmlns="[^"]*"/, "").replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  }, true);
  const input = document.querySelector("[data-li-filter]");
  if (!input) return;
  const tiles = [...document.querySelectorAll(".li-cell")];
  const chips = [...document.querySelectorAll("[data-li-region]")];
  const count = document.querySelector("[data-li-count]");
  const empty = document.querySelector("[data-li-empty]");
  const fold = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d").trim();
  let region = "all";
  function apply() {
    const words = fold(input.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const sec of document.querySelectorAll(".li-region")) {
      const inRegion = region === "all" || sec.dataset.region === region;
      let secShown = 0;
      for (const prov of sec.querySelectorAll(".li-prov")) {
        let n = 0;
        for (const t of prov.querySelectorAll(".li-cell")) {
          const ok = inRegion && words.every((w) => t.dataset.q.includes(w));
          t.hidden = !ok;
          if (ok) n++;
        }
        prov.hidden = n === 0;
        secShown += n;
      }
      sec.hidden = secShown === 0;
      shown += secShown;
    }
    count.textContent = shown === 1 ? window.VN.tr("icon1") : window.VN.tr("icons", { n: shown });
    empty.hidden = shown > 0;
  }
  input.addEventListener("input", apply);
  for (const c of chips) c.addEventListener("click", () => {
    region = c.dataset.liRegion;
    for (const o of chips) o.setAttribute("aria-pressed", String(o === c));
    apply();
  });
  if (tiles.length && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
