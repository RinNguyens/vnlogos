// Docs: table of contents, current section, sidebar menu on small screens.
(() => {
  const heads = [...document.querySelectorAll(".doc h2[id]")];
  const toc = document.getElementById("toc");
  toc.innerHTML = heads.map((h) => `<a href="#${h.id}">${window.VN.esc(h.textContent)}</a>`).join("");
  const sideLinks = [...document.querySelectorAll(".side a")];
  function mark() {
    let current = heads[0]?.id;
    for (const h of heads) if (h.getBoundingClientRect().top < 140) current = h.id;
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = heads[heads.length - 1].id;
    for (const a of [...toc.querySelectorAll("a"), ...sideLinks]) {
      const on = a.getAttribute("href") === `#${current}`;
      a.classList.toggle("on", on);
      on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
    }
  }
  addEventListener("scroll", mark, { passive: true });
  mark();

  const side = document.getElementById("side"), toggle = side.querySelector(".side-toggle");
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", side.classList.toggle("open")));
  side.addEventListener("click", (e) => {
    if (e.target.closest(".side-links a")) { side.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });
})();
