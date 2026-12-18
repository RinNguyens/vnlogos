// The payment strip as one image, for shops on Haravan, Sapo, WordPress or Shopify that can paste
// HTML but can't install a package:
//
//   GET /strip.svg?l=vcb,momo,visa&h=36&s=plain&t=gray&bg=dark&g=16&r=4&a=start&title=…
//
// The same query as the /payments/ maker's address, drawn by the same code (web/src/lib/strip-core.ts)
// with the package's own data (dist/index.js, loaded on the first call like match.js does). Every logo
// is read from the site's files and put inside the SVG as a data URI: an SVG shown by <img> loads
// nothing from outside, so the image has to stand alone. The snippet /payments/ hands out wraps the
// image in a link to the maker; links inside an SVG don't work in <img>.
//
// Every parameter is checked: known ids only, values from the maker's own lists, a short title, no
// parameter twice and none the maker doesn't write. Anything else is a 400 with a line saying why.
// A good strip is kept a day by browsers and a week at the edge (caches.default, keyed by the
// canonical query and the package version, so a release redraws it), with an ETag for 304s.

import { DEFAULT_OPTS, GAPS, MAX_LOGOS, MAX_TITLE, PER_ROW, SIZES, layout, partFrom, stripSvg, svgRatio, writeQuery } from "../web/src/lib/strip-core.ts";
import pkg from "../package.json";
import { techAsset } from "./tech-files.js";

/** Logo bytes one image may carry: a few dozen payment logos come to well under this. */
export const MAX_BYTES = 2 * 1024 * 1024;
const MAX_QUERY = 1500;
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const KEYS = new Set(["l", "h", "s", "t", "bg", "g", "r", "a", "title"]);
const ENUMS = { s: ["badge", "plain"], t: ["color", "gray"], bg: ["light", "dark", "none"], a: ["center", "start"] };
const NUMS = { h: SIZES, g: GAPS, r: PER_ROW };
const TYPES = { svg: "image/svg+xml", png: "image/png", webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg" };

const CACHE = "public, max-age=86400, s-maxage=604800";
const IMAGE_HEADERS = {
  "content-type": "image/svg+xml; charset=utf-8",
  "cache-control": CACHE,
  "x-content-type-options": "nosniff",
  // Opened on its own in a tab, the file may draw its embedded pictures and nothing else.
  "content-security-policy": "default-src 'none'; img-src data:; style-src 'unsafe-inline'",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-origin": "*",
};
const fail = (status, text, headers = {}) => new Response(`${text}\n`, {
  status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=60", "x-content-type-options": "nosniff", "access-control-allow-origin": "*", ...headers },
});

let core;
const load = async () => (core ??= await import("../dist/index.js"));

/** The package's logos, in the shape partFrom reads. */
const catalog = (m) => ({
  bank: (id) => m.getBank(id),
  brand: (id) => m.getBrand(id),
  tech: (id, dark) => {
    const t = m.getTech(id);
    return t && { name: t.name, src: `/logos/${(dark && t.logos.dark ? t.logos.dark : t.logos.icon).file}` };
  },
});

/**
 * Reads the query strictly: { ids, o } or { error }. Ids are checked for shape here and against the
 * library by the caller, which needs the data loaded.
 */
export function readStrip(url) {
  if (url.search.length > MAX_QUERY) return { error: "The address is too long." };
  const q = url.searchParams;
  const seen = new Set();
  for (const k of q.keys()) {
    if (!KEYS.has(k)) return { error: `Unknown parameter ${JSON.stringify(k.slice(0, 20))}. Use l, h, s, t, bg, g, r, a, title.` };
    if (seen.has(k)) return { error: `"${k}" is given twice.` };
    seen.add(k);
  }
  const l = q.get("l");
  if (!l) return { error: `Pick logos with l=, ids split by commas (l=vcb,momo,visa).` };
  const ids = l.split(",");
  if (ids.length > MAX_LOGOS) return { error: `At most ${MAX_LOGOS} logos in one strip.` };
  for (const id of ids) if (id.length > 40 || !ID.test(id)) return { error: `"${id.slice(0, 40)}" is not a logo id.` };
  if (new Set(ids).size !== ids.length) return { error: "Each logo once." };

  const o = { ...DEFAULT_OPTS };
  for (const [k, list] of Object.entries(NUMS)) {
    const v = q.get(k);
    if (v === null) continue;
    if (!/^(0|[1-9]\d{0,2})$/.test(v) || !list.includes(Number(v))) return { error: `${k} takes ${list.join(", ")}.` };
    o[{ h: "h", g: "gap", r: "perRow" }[k]] = Number(v);
  }
  for (const [k, list] of Object.entries(ENUMS)) {
    const v = q.get(k);
    if (v === null) continue;
    if (!list.includes(v)) return { error: `${k} takes ${list.join(", ")}.` };
    o[{ s: "style", t: "tone", bg: "bg", a: "align" }[k]] = v;
  }
  const title = q.get("title");
  if (title !== null) {
    const t = title.normalize("NFC");
    if ([...t].length > MAX_TITLE) return { error: `The title takes at most ${MAX_TITLE} characters.` };
    // Control characters and line breaks never belong in a one-line title.
    if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(t)) return { error: "The title has characters that can't be shown." };
    o.title = t;
  }
  return { ids, o };
}

function base64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

async function etagOf(text) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  return `"${[...d.slice(0, 12)].map((b) => b.toString(16).padStart(2, "0")).join("")}"`;
}

/** Draws the strip: { svg, w, h } or { status, error }. */
export async function drawStrip(ids, o, env, origin) {
  const cat = catalog(await load());
  const dark = o.bg === "dark" && o.style === "plain";
  const first = ids.map((id) => partFrom(id, cat, new Map(), dark));
  const unknown = ids.find((_, i) => !first[i]);
  if (unknown) return { status: 400, error: `"${unknown}" is not in the library. Ids are on https://vnlogos.com/payments/.` };

  const files = new Map();
  let bytes = 0;
  for (const p of first) {
    if (files.has(p.src)) continue;
    const res = p.src.startsWith("/logos/tech/") ? await techAsset(env, origin, p.src.slice("/logos/tech/".length)) : await env.ASSETS.fetch(new Request(`${origin}${p.src}`));
    if (!res.ok) return { status: 502, error: `The file for "${p.id}" is missing.` };
    const buf = new Uint8Array(await res.arrayBuffer());
    bytes += buf.byteLength;
    if (bytes > MAX_BYTES) return { status: 400, error: "These logos are too heavy for one image. Take fewer." };
    files.set(p.src, buf);
  }
  // Tech logos come in many shapes: the page reads each file's viewBox, so the Worker does too.
  const ratios = new Map();
  for (const p of first) {
    if (p.kind !== "tech") continue;
    const r = svgRatio(new TextDecoder().decode(files.get(p.src)));
    if (r) ratios.set(p.id, r);
  }
  const parts = ids.map((id) => partFrom(id, cat, ratios, dark));
  const L = layout(parts, o);
  const uri = new Map([...files].map(([src, buf]) => [src, `data:${TYPES[src.split(".").pop()] || "application/octet-stream"};base64,${base64(buf)}`]));
  return { svg: stripSvg(L, o, (p) => uri.get(p.src)), w: L.w, h: L.h };
}

export async function stripRoute(req, env, ctx, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return fail(405, "Method not allowed", { allow: "GET, HEAD" });
  const q = readStrip(url);
  if (q.error) return fail(400, q.error);

  const canon = writeQuery(q.ids, q.o);
  const cacheKey = new Request(`${url.origin}/strip.svg${canon}&v=${pkg.version}`);
  const cache = caches.default;
  let res = await cache.match(cacheKey);
  if (!res) {
    const out = await drawStrip(q.ids, q.o, env, url.origin);
    if (out.error) return fail(out.status, out.error);
    res = new Response(out.svg, { headers: { ...IMAGE_HEADERS, etag: await etagOf(out.svg) } });
    ctx.waitUntil(cache.put(cacheKey, res.clone()));
  }
  const etag = res.headers.get("etag");
  if (etag && (req.headers.get("if-none-match") || "").split(/\s*,\s*/).includes(etag)) return new Response(null, { status: 304, headers: res.headers });
  return req.method === "HEAD" ? new Response(null, { headers: res.headers }) : res;
}
