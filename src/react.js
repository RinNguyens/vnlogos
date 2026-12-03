import { createContext, createElement, useContext, useState } from "react";
import { getBank, getBrand, getDish, getLine, getTech, logoUrl } from "./index.js";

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
