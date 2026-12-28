// The pages in Korean, Japanese, Chinese, French and Hindi, vnlogos.com/fr/logo/vcb/ and so on
// (scripts/page-packs.mjs). One file per page came to ~8,600 static files, nearly half of what the Workers
// plan serves, so after the build they are written into 64 packs per language, _pages/<lang>-<key>.bin, in
// the format of the share cards' packs (og-packs.js), and the Worker answers a page from its pack: one
// fetch from the assets and one slice. The addresses are the ones the single files had. It costs no
// Worker request more: every page already runs the Worker (run_worker_first in wrangler.jsonc).
//
// Each page is kept gzipped (a tenth of its size, so a pack stays under 1 MB) and is unzipped here as it is
// sent; Cloudflare compresses it for the browser as it did the file. English and Vietnamese pages, and
// each language's 404.html, which the assets look for by themselves, stay plain static files.

import { shardKey } from "./registry-shards.js";
import { entryIn, pack } from "./og-packs.js";

export const PAGE_DIR = "/_pages/";
export const PACKED_LANGS = ["ko", "ja", "zh", "fr", "hi"];
const BITS = 6;
const PAGE = new RegExp(`^/(${PACKED_LANGS.join("|")})(?:/(.*))?$`);

const packPath = (lang, name) => `${PAGE_DIR}${lang}-${shardKey(name, BITS)}.bin`;

/** One language's pages, [["logo/vcb/", <gzipped HTML>, <etag>], ...] → Map of pack file name → its bytes. */
export const packPages = (lang, pages) => new Map([...pack(pages, BITS)].map(([key, bytes]) => [`${lang}-${key}.bin`, bytes]));

/** Whether If-None-Match names this tag; the edge sends a weak one (W/"…") for a page it compressed. */
const same = (header, tag) => Boolean(header) && header.split(",").some((t) => t.trim().replace(/^W\//, "") === tag || t.trim() === "*");

// GET or HEAD of a page in one of these languages. Without its slash, or with index.html, it is sent on to
// the page's address for good, as the assets and slashRedirect (index.js) do for the other pages. Returns
// null for a path no pack holds, so the caller goes to the assets (_redirects, the language's 404 page).
export async function packedPage(req, env, url) {
  const m = url.pathname.match(PAGE);
  if (!m || (req.method !== "GET" && req.method !== "HEAD")) return null;
  const [, lang, rest] = m;
  const name = (rest ?? "").replace(/(^|\/)index(\.html)?$/, "$1").replace(/([^/])$/, "$1/");
  const res = await env.ASSETS.fetch(new Request(new URL(packPath(lang, name), url)));
  if (!res.ok) return null;
  const page = entryIn(await res.arrayBuffer(), name);
  if (!page) return null;

  const path = `/${lang}/${name}`;
  if (url.pathname !== path) return new Response(null, { status: 301, headers: { location: `${path}${url.search}`, "cache-control": "public, max-age=86400" } });
  // The headers the pack got from the assets (cache-control, the site-wide ones from _headers), less the
  // ones that describe the pack's own bytes.
  const headers = new Headers(res.headers);
  for (const h of ["content-length", "content-encoding", "last-modified"]) headers.delete(h);
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("etag", page.tag);
  if (same(req.headers.get("if-none-match"), page.tag)) return new Response(null, { status: 304, headers });
  if (req.method === "HEAD") return new Response(null, { headers });
  return new Response(new Response(page.bytes).body.pipeThrough(new DecompressionStream("gzip")), { headers });
}
