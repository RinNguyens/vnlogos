import { createContext, createElement, useContext, useEffect, useRef, useState } from "react";
import { banks, getBank, getBrand, getDish, getLine, getTech, logoUrl } from "./index.js";

const BaseUrl = createContext("/logos");

/** An id looked up with `get`, or an entry passed in directly; anything else is null. */
function resolve(value, get) {
  if (typeof value === "string") return get(value) || null;
  return value && typeof value === "object" && typeof value.id === "string" ? value : null;
}

/** CSS url() with the URL quoted and escaped, so a `"` in `src` cannot end it. */
function cssUrl(url) {
  return `url(${JSON.stringify(String(url))})`;
}

/** Drops props that only mean something on an <img> before they reach a <span>. */
function spanProps({ alt, loading, decoding, crossOrigin, referrerPolicy, srcSet, sizes, fetchPriority, onError, onLoad, ...rest }) {
  return rest;
}

/** Where the logo files are served from. Default "/logos" (see `npx vnlogos copy`). */
export function LogoProvider({ baseUrl, children }) {
  return createElement(BaseUrl.Provider, { value: baseUrl }, children);
}

/**
 * Square brand tile, as in the app: the brand's logo on its colour, or its short mark
 * when there is no logo or it fails to load.
 * <BrandTile brand="gs25" size={44} />  ·  <BrandTile brand="gs25" src={importedUrl} />
 */
export function BrandTile({ brand, size = 44, radius, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const [failed, setFailed] = useState(null);
  const entry = resolve(brand, getBrand);
  if (!entry) return null;
  const url = src || logoUrl(entry, baseUrl || contextBase);
  const corner = radius ?? Math.round(size * 0.24);
  const ring = darkColour(entry.background) ? "inset 0 0 0 1px rgba(255,255,255,0.14)" : undefined;
  const box = {
    width: size,
    height: size,
    borderRadius: corner,
    background: entry.background,
    color: entry.foreground,
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "none",
    boxShadow: ring,
    fontWeight: 700,
    fontSize: Math.round(size * (String(entry.mark || "").length > 2 ? 0.28 : 0.4)),
    fontFamily: "system-ui, -apple-system, sans-serif",
    letterSpacing: "-0.02em",
    ...style,
  };
  const child =
    url && failed !== url
      ? createElement("img", {
          src: url,
          alt: "",
          width: size,
          height: size,
          draggable: false,
          onError: () => setFailed(url),
          style: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
        })
      : entry.mark;
  return createElement("span", { role: "img", "aria-label": entry.name, title: entry.name, ...rest, style: box }, child);
}

/**
 * Bank wordmark at a fixed height. `variant="mono"` draws it in one colour (the text
 * colour, or `color`), using the bank's mask file as a CSS mask. Banks without a logo
 * file (NCB) show the name.
 * <BankLogo bank="vcb" height={24} />  ·  <BankLogo bank="hsbc" variant="mono" color="#fff" />
 */
export function BankLogo({ bank, height = 24, width, variant = "color", color, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const [failed, setFailed] = useState(null);
  const entry = resolve(bank, getBank);
  if (!entry) return null;
  if (variant === "mono" && entry.oneColour) {
    const file = entry.logos.mono || entry.logos.color;
    const mask = `${cssUrl(src || logoUrl(entry, baseUrl || contextBase, "mono"))} center / contain no-repeat`;
    const ratio = file.width && file.height ? file.width / file.height : 4;
    return createElement("span", {
      role: "img",
      "aria-label": rest.alt ?? entry.name,
      ...spanProps(rest),
      style: { display: "inline-block", height, width: width ?? Math.round(height * ratio), backgroundColor: color || "currentColor", WebkitMask: mask, mask, ...style },
    });
  }
  const url = src || logoUrl(entry, baseUrl || contextBase, "color");
  if (!url || failed === url) {
    return createElement(
      "span",
      { ...spanProps(rest), style: { fontWeight: 700, fontSize: Math.round(height * 0.7), lineHeight: `${height}px`, color: entry.color, ...style } },
      entry.name,
    );
  }
  return createElement("img", {
    src: url,
    alt: entry.name,
    height,
    draggable: false,
    onError: () => setFailed(url),
    ...rest,
    style: { height, width: width ?? "auto", display: "inline-block", ...style },
  });
}

const MARQUEE_CSS =
  "@keyframes vnl-mq{to{transform:translateX(var(--vnl-mq-shift))}}" +
  ".vnl-mq-row{overflow:hidden}" +
  ".vnl-mq-track{display:flex;width:max-content;animation:vnl-mq var(--vnl-mq-time) linear infinite}" +
  ".vnl-mq[data-pause] .vnl-mq-row:hover .vnl-mq-track{animation-play-state:paused}" +
  ".vnl-mq-group{display:flex;align-items:center;flex:none;margin:0;list-style:none}" +
  ".vnl-mq-group>li{display:flex}" +
  "@media (prefers-reduced-motion:reduce){.vnl-mq-track{animation:none}.vnl-mq-row{overflow-x:auto}.vnl-mq-group[aria-hidden]{display:none}}";

/** One row of a marquee: the list repeated until it fills the box, sliding by one list width. */
function MarqueeRow({ list, speed, reverse, height, gap, mono, color, baseUrl }) {
  const box = useRef(null);
  const [boxWidth, setBoxWidth] = useState(1920);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(() => setBoxWidth(el.offsetWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const sized = list.map((entry) => {
    const file = (mono && entry.logos.mono) || entry.logos.color;
    return { entry, width: Math.round(height * (file.width && file.height ? file.width / file.height : 4)) };
  });
  const groupWidth = sized.reduce((sum, item) => sum + item.width + gap, 0);
  const copies = Math.min(40, Math.max(2, Math.ceil(boxWidth / groupWidth) + 1));
  const track = {
    "--vnl-mq-shift": `${-100 / copies}%`,
    "--vnl-mq-time": `${speed > 0 ? groupWidth / speed : 0}s`,
    animationDirection: reverse ? "reverse" : "normal",
  };
  return createElement(
    "div",
    { ref: box, className: "vnl-mq-row" },
    createElement(
      "div",
      { className: "vnl-mq-track", style: track },
      Array.from({ length: copies }, (_, copy) =>
        createElement(
          "ul",
          { key: copy, className: "vnl-mq-group", "aria-hidden": copy > 0 || undefined, style: { gap, padding: `0 ${gap}px 0 0` } },
          sized.map(({ entry, width }) =>
            createElement(
              "li",
              { key: entry.id },
              createElement(BankLogo, { bank: entry, height, width, variant: mono ? "mono" : "color", color, baseUrl, title: entry.name, loading: "lazy" }),
            ),
          ),
        ),
      ),
    ),
  );
}

/**
 * A strip of bank logos that slides sideways forever, for a "we support these banks" row.
 * It stops while the pointer is over it, and stands still under prefers-reduced-motion.
 * `speed` is px per second. `mono` draws the logos in one colour (currentColor, or `color`)
 * and leaves out the banks whose logo cannot be drawn that way.
 * <BankMarquee />  ·  <BankMarquee banks={["vcb", "tcb", "mb"]} rows={2} mono />
 */
export function BankMarquee({
  banks: only, speed = 40, direction = "left", rows = 1, mono = false, color, height = 28, gap = 56,
  fade = true, pauseOnHover = true, baseUrl, className, style, ...rest
}) {
  const list = (only ? only.map((bank) => resolve(bank, getBank)) : banks)
    .filter((entry) => entry && entry.logos && entry.logos.color && (!mono || entry.oneColour));
  if (!list.length) return null;
  const count = Math.max(1, Math.min(Math.floor(rows) || 1, list.length));
  const per = Math.ceil(list.length / count);
  const mask = "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)";
  return createElement(
    "div",
    {
      role: "group",
      "aria-label": "Banks",
      ...rest,
      className: className ? `vnl-mq ${className}` : "vnl-mq",
      "data-pause": pauseOnHover ? "" : undefined,
      style: { display: "grid", gap: Math.round(height * 0.8), ...(fade ? { WebkitMaskImage: mask, maskImage: mask } : null), ...style },
    },
    createElement("style", null, MARQUEE_CSS),
    Array.from({ length: count }, (_, row) =>
      createElement(MarqueeRow, {
        key: row, list: list.slice(row * per, (row + 1) * per), speed, reverse: (direction === "right") !== (row % 2 === 1),
        height, gap, mono, color, baseUrl,
      }),
    ).filter((row) => row.props.list.length),
  );
}

/**
 * Vietnamese dish logo, square. `variant="icon"` is the drawing (add `tile` to set it on
 * its region's colour); `variant="seal"` is the round stamp with the dish's name.
 * <DishLogo dish="pho-bo" size={48} />  ·  <DishLogo dish="bun-bo-hue" variant="seal" size={96} />
 */
export function DishLogo({ dish, size = 48, variant = "icon", tile = false, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const entry = resolve(dish, getDish);
  if (!entry) return null;
  const url = src || logoUrl(entry, baseUrl || contextBase, variant);
  const onTile = tile && variant !== "seal";
  return createElement("img", {
    src: url,
    alt: entry.name,
    width: size,
    height: size,
    draggable: false,
    ...rest,
    style: {
      width: size,
      height: size,
      display: "inline-block",
      ...(onTile ? { background: entry.background, borderRadius: Math.round(size * 0.24) } : null),
      ...style,
    },
  });
}

/**
 * Line icon of a place or a piece of culture, 24 × 24, drawn in one colour (the text
 * colour, or `color`) through a CSS mask.
 * <LineIcon icon="khue-van-cac" />  ·  <LineIcon icon="cho-noi-cai-rang" size={32} color="#A8541F" />
 */
export function LineIcon({ icon, size = 24, color, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const entry = resolve(icon, getLine);
  if (!entry) return null;
  const mask = `${cssUrl(src || logoUrl(entry, baseUrl || contextBase))} center / contain no-repeat`;
  return createElement("span", {
    role: "img",
    "aria-label": entry.name,
    ...rest,
    style: { display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color || "currentColor", WebkitMask: mask, mask, ...style },
  });
}

/**
 * Tech logo: a programming language, framework, cloud or dev tool. "icon" (default) is the
 * colour SVG, "dark" the version for dark backgrounds, "mono" one colour (the text colour, or
 * `color`) through a CSS mask.
 * <TechLogo tech="python" size={32} />  ·  <TechLogo tech="github" variant="mono" color="#fff" />
 */
export function TechLogo({ tech, size = 48, variant = "icon", color, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const entry = resolve(tech, getTech);
  if (!entry) return null;
  const url = src || logoUrl(entry, baseUrl || contextBase, variant);
  if (variant === "mono") {
    const mask = `${cssUrl(url)} center / contain no-repeat`;
    return createElement("span", {
      role: "img",
      "aria-label": entry.name,
      ...spanProps(rest),
      style: { display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color || "currentColor", WebkitMask: mask, mask, ...style },
    });
  }
  return createElement("img", {
    src: url,
    alt: entry.name,
    width: size,
    height: size,
    draggable: false,
    ...rest,
    style: { width: size, height: size, display: "inline-block", objectFit: "contain", ...style },
  });
}

function darkColour(hex) {
  if (typeof hex !== "string") return false;
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.16;
}
