import { getContext, setContext } from "svelte";

const KEY = Symbol("vnlogos-base-url");

/**
 * Where the logo files are served from, for this component and everything inside it.
 * Call it while a component initialises, e.g. in +layout.svelte: `setLogoBaseUrl("/logos")`.
 * Pass a function to keep it reactive: `setLogoBaseUrl(() => base)`.
 */
export function setLogoBaseUrl(url) {
  setContext(KEY, typeof url === "function" ? url : () => url);
}

/** The base URL a component uses: its own prop, then the nearest setLogoBaseUrl, then "/logos". */
export function useBase(own) {
  const ctx = getContext(KEY);
  return () => own() || (ctx ? ctx() : "/logos");
}

/** An id looked up with `get`, or an entry passed in directly; anything else is null. */
export function resolve(value, get) {
  if (typeof value === "string") return get(value) || null;
  return value && typeof value === "object" && typeof value.id === "string" ? value : null;
}

/** CSS url() with the URL quoted and escaped, so a `"` in `src` cannot end it. */
export function cssUrl(url) {
  return `url(${JSON.stringify(String(url))})`;
}

/** { fontSize: 12, flex: "none" } → "font-size:12px;flex:none", then the caller's own style. */
export function css(rules, extra) {
  const out = [];
  for (const [k, v] of Object.entries(rules)) {
    if (v == null || v === false) continue;
    const name = k.startsWith("Webkit") ? `-webkit-${kebab(k.slice(6))}` : kebab(k);
    out.push(`${name}:${typeof v === "number" ? `${v}px` : v}`);
  }
  const own = out.join(";");
  return extra ? `${own};${extra}` : own;
}

const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`).replace(/^-/, "");

export function darkColour(hex) {
  if (typeof hex !== "string") return false;
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.16;
}
