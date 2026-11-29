// Logo and icon pages: background, variant and size switches for the preview, Copy SVG, and the
// SVG source panel (also on the Icons page, which has the panel but no preview).
(() => {
  const canvas = document.getElementById("canvas");
  const art = document.getElementById("art");
  if (!canvas && !document.getElementById("svg-code")) return;

  document.querySelectorAll(".dots [data-bg]").forEach((b) => b.addEventListener("click", () => {
    if (canvas) canvas.dataset.bg = b.dataset.bg;
    document.querySelectorAll(".dots [data-bg]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    // A wordmark is drawn for light grounds: give it a white plate on black.
    art?.classList.toggle("on-dark-pad", b.dataset.bg === "dark" && art.classList.contains("wm"));
  }));

  // SVG of the variant on show: #copysvg carries data-src, and data-src-mono / data-src-seal for
  // the other variants. The preview's Copy SVG button, the copy button on the source panel and
  // the source panel itself all follow it.
  const copySvg = document.getElementById("copysvg");
  const svgCode = document.getElementById("svg-code");
  let variant = "color";
  // What Copy SVG, Download and the source panel give out; the Customise panel replaces it.
  let tuned = (s) => s;
  const texts = new Map();
  const srcNow = () => {
    const d = copySvg?.dataset || {};
    return d[`src${variant[0].toUpperCase()}${variant.slice(1)}`] || d.src || svgCode?.dataset.src;
  };
  const textOf = (src) => {
    if (!texts.has(src)) texts.set(src, fetch(src).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).then((s) => s.trim()));
    return texts.get(src);
  };
  // Handing the clipboard a promise keeps Safari's user gesture while the file loads.
  async function copyNow(e) {
    const text = textOf(srcNow()).then((s) => tuned(s));
    const { say, tr } = window.VN;
    const label = e.currentTarget.dataset.copyLabel || copySvg?.dataset.copyLabel || tr("copied");
    try {
      if (window.ClipboardItem && navigator.clipboard.write) {
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": text.then((s) => new Blob([s], { type: "text/plain" })) })]);
      } else await navigator.clipboard.writeText(await text);
      say(label);
    } catch {
      try { await navigator.clipboard.writeText(await text); say(label); } catch { say(tr("copyFail")); }
    }
  }
  copySvg?.addEventListener("click", copyNow);
  document.querySelectorAll("[data-copy-svg]").forEach((b) => b.addEventListener("click", copyNow));

  // The source panel: shows the file, and its name and download link follow the variant.
  async function showSource() {
    if (!svgCode) return;
    const src = srcNow(), file = src.split("/").pop();
    const name = document.getElementById("svg-name"), dl = document.getElementById("svg-dl");
    if (name) name.textContent = file;
    if (dl) { dl.href = src; dl.download = file; }
    try {
      const text = await textOf(src);
      if (srcNow() !== src) return;
      const code = svgCode.querySelector("code");
      const shown = tuned(text);
      if (code.textContent === shown) return;
      code.textContent = shown;
      window.VN.paint?.(code);
    } catch { /* keep the "Open file" link */ }
  }
  showSource();

  document.querySelectorAll("[data-variant]").forEach((b) => b.addEventListener("click", () => {
    const mono = b.dataset.variant === "mono";
    variant = b.dataset.variant;
    showSource();
    document.querySelectorAll("[data-variant]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    if (!art) return;
    if (art.dataset.seal) {
      const file = b.dataset.variant === "seal" ? art.dataset.seal : art.dataset.icon;
      art.src = file;
      const dl = document.getElementById("dl");
      if (dl) dl.href = file;
      return;
    }
    if (art.classList.contains("wm")) canvas?.classList.toggle("mono-on", mono);
    else art.classList.toggle("tile-mono", mono);
  }));

  // Line icon pages: preview the drawing at 24, 48 or 128 px.
  document.querySelectorAll(".seg [data-size]").forEach((b) => b.addEventListener("click", () => {
    if (canvas) canvas.dataset.size = b.dataset.size;
    document.querySelectorAll(".seg [data-size]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  }));

  // Line icon pages: Customise panel (stroke colour, drop shadow). The shadow is an SVG
  // feDropShadow in the drawing's own 24-unit space, so the preview and the exported file match;
  // the export grows its viewBox so the shadow isn't cut off. The choice is remembered per browser.
  const tune = document.getElementById("tune");
  if (tune && art) {
    const DEF = { color: "", shadow: false, sc: "#000000", x: 0, y: 1, blur: 1.5, opacity: 35 };
    let T = { ...DEF };
    try { T = { ...DEF, ...JSON.parse(localStorage.getItem("vn-tune") || "{}") }; } catch {}
    const $ = (id) => document.getElementById(id);
    const svgEl = art.querySelector("svg");
    const inner = svgEl.innerHTML;
    const id = tune.dataset.id;
    const isTuned = () => Boolean(T.color || T.shadow);
    const fe = () => `<feDropShadow dx="${T.x}" dy="${T.y}" stdDeviation="${T.blur / 2}" flood-color="${T.sc}" flood-opacity="${T.opacity / 100}"/>`;
    const filter = (fid) => `<defs><filter id="${fid}" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">${fe()}</filter></defs>`;
    const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgb(${n >> 16} ${(n >> 8) & 255} ${n & 255} / ${a})`; };

    tuned = (s) => {
      if (T.color) s = s.replaceAll("currentColor", T.color);
      if (!T.shadow) return s;
      const p = Math.max(1, Math.ceil(T.blur * 1.5 + Math.max(Math.abs(T.x), Math.abs(T.y))));
      const n = 24 + 2 * p, fid = `vnl-${id}-shadow`;
      s = s.replace('viewBox="0 0 24 24"', `viewBox="${-p} ${-p} ${n} ${n}"`).replace('width="24" height="24"', `width="${n}" height="${n}"`);
      const at = s.includes("</title>") ? s.indexOf("</title>") + 8 : s.indexOf(">") + 1;
      return `${s.slice(0, at)}\n${filter(fid)}\n<g filter="url(#${fid})">${s.slice(at).replace(/<\/svg>\s*$/, "</g>\n</svg>")}`;
    };

    // React and package code: the first JSX line gets the colour and the shadow as props.
    const codes = [...document.querySelectorAll(".code-tabs .pane code")].map((c) => ({ c, orig: c.textContent })).filter((x) => /^<[A-Z]/m.test(x.orig));
    const jsx = (orig) => {
      if (!isTuned()) return orig;
      const lines = orig.split("\n"), i = lines.findIndex((l) => /^<[A-Z]/.test(l));
      const props = [T.color && `color="${T.color}"`, T.shadow && `style={{ filter: "drop-shadow(${T.x}px ${T.y}px ${T.blur}px ${rgba(T.sc, T.opacity / 100)})" }}`].filter(Boolean).join(" ");
      return [...lines.slice(0, i), `${lines[i].replace(/\s*\/>$/, "")} ${props} />`].join("\n");
    };

    let frame = 0;
    function apply() {
      svgEl.style.color = T.color;
      svgEl.innerHTML = T.shadow ? `${filter(`vnl-${id}-preview`)}<g filter="url(#vnl-${id}-preview)">${inner}</g>` : inner;
      $("tune-hex").textContent = T.color || "currentColor";
      try { localStorage.setItem("vn-tune", JSON.stringify(T)); } catch {}
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        showSource();
        for (const { c, orig } of codes) {
          const next = jsx(orig);
          if (c.textContent !== next) { c.textContent = next; window.VN.paint?.(c); }
        }
      });
    }
    function sync() {
      tune.querySelectorAll("[data-color]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.color === T.color));
      const custom = Boolean(T.color) && !tune.querySelector(`[data-color="${T.color}"]`);
      $("tune-color").closest(".tune-pick").classList.toggle("on", custom);
      if (T.color) $("tune-color").value = T.color.toLowerCase();
      $("tune-shadow").checked = T.shadow;
      $("tune-shadow-opts").hidden = !T.shadow;
      $("tune-shadow-pick").hidden = !T.shadow;
      $("tune-shadow-color").value = T.sc;
      tune.querySelectorAll("[data-shadow]").forEach((r) => {
        r.value = T[r.dataset.shadow];
        r.nextElementSibling.textContent = `${T[r.dataset.shadow]}${r.dataset.shadow === "opacity" ? "%" : ""}`;
      });
      apply();
    }
    tune.querySelectorAll("[data-color]").forEach((b) => b.addEventListener("click", () => { T.color = b.dataset.color; sync(); }));
    $("tune-color").addEventListener("input", (e) => { T.color = e.target.value.toUpperCase(); sync(); });
    $("tune-shadow").addEventListener("change", (e) => { T.shadow = e.target.checked; sync(); });
    $("tune-shadow-color").addEventListener("input", (e) => { T.sc = e.target.value.toUpperCase(); apply(); });
    tune.querySelectorAll("[data-shadow]").forEach((r) => r.addEventListener("input", () => {
      T[r.dataset.shadow] = Number(r.value);
      r.nextElementSibling.textContent = `${r.value}${r.dataset.shadow === "opacity" ? "%" : ""}`;
      apply();
    }));
    $("tune-reset").addEventListener("click", () => { T = { ...DEF }; sync(); });

    // Downloads give the customised file too.
    document.addEventListener("click", async (e) => {
      const a = e.target.closest("a[download]");
      if (!a || !isTuned() || !/\.svg$/.test(a.getAttribute("href") || "")) return;
      e.preventDefault();
      const url = URL.createObjectURL(new Blob([tuned(await textOf(a.getAttribute("href")))], { type: "image/svg+xml" }));
      const link = Object.assign(document.createElement("a"), { href: url, download: `${id}.svg` });
      link.dataset.counted = ""; // already counted as the click on the real link
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
    sync();
  }

  // Category links go back to Home with that category picked.
  document.querySelectorAll("[data-goto-cat]").forEach((a) => {
    a.href = `${window.VN.ROOT}./#logos?cat=${encodeURIComponent(a.dataset.gotoCat)}`;
  });
})();
