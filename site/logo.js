// Logo page: background and variant switches for the preview.
(() => {
  const canvas = document.getElementById("canvas");
  const art = document.getElementById("art");
  if (!canvas) return;

  document.querySelectorAll(".dots [data-bg]").forEach((b) => b.addEventListener("click", () => {
    canvas.dataset.bg = b.dataset.bg;
    document.querySelectorAll(".dots [data-bg]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    // A wordmark is drawn for light grounds: give it a white plate on black.
    art?.classList.toggle("on-dark-pad", b.dataset.bg === "dark" && art.classList.contains("wm"));
  }));

  document.querySelectorAll("[data-variant]").forEach((b) => b.addEventListener("click", () => {
    const mono = b.dataset.variant === "mono";
    document.querySelectorAll("[data-variant]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    if (!art) return;
    if (art.dataset.seal) {
      const file = b.dataset.variant === "seal" ? art.dataset.seal : art.dataset.icon;
      art.src = file;
      const dl = document.getElementById("dl");
      if (dl) dl.href = file;
      return;
    }
    if (art.classList.contains("wm")) canvas.classList.toggle("mono-on", mono);
    else art.classList.toggle("tile-mono", mono);
  }));

  // Category links go back to Home with that category picked.
  document.querySelectorAll("[data-goto-cat]").forEach((a) => {
    a.href = `${window.VN.ROOT}./#logos?cat=${encodeURIComponent(a.dataset.gotoCat)}`;
  });
})();
