// The share cards, vnlogos.com/og/<kind>/<id>.png (scripts/og-cards.mjs). One file per card came to
// ~2,300 static files, too many for the Workers plan's file limit, so they are written into 64 packs,
// og/_/<key>.bin, and the Worker answers a card from its pack: one fetch from the assets and one slice.
// The addresses are the ones the single files had. The packs themselves stay plain static files.
//
// A pack: four bytes, the length of the index (unsigned, little-endian); the index, JSON of
// { "<kind>/<id>": [start, length], ... }; then the PNGs one after another, `start` counted from the
// first of them. worker/svg-packs.js keeps SVGs in the same format, worker/page-packs.js pages.

import { shardKey } from "./registry-shards.js";

export const PACK_DIR = "/og/_/";
const BITS = 6;
const CARD = /^\/og\/([a-z]+\/[a-z0-9][a-z0-9.-]*)\.png$/;

/** [["tech/bitcoin", <PNG bytes>], ...] → Map of pack key → the pack's bytes. */
export const packCards = (cards) => pack(cards, BITS);

/** [[name, <bytes>, <tag>?], ...] → Map of pack key → the pack's bytes, in at most 2^bits packs. A tag (the
 *  ETag of a page, page-packs.js) is kept beside the file's place in the index. */
export function pack(files, bits) {
  const groups = new Map();
  for (const [name, bytes, tag] of files) {
    const key = shardKey(name, bits);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push([name, bytes, tag]);
  }
  const packs = new Map();
  for (const [key, list] of groups) {
    const index = {};
    let size = 0;
    for (const [name, bytes, tag] of list) { index[name] = tag ? [size, bytes.length, tag] : [size, bytes.length]; size += bytes.length; }
    const head = new TextEncoder().encode(JSON.stringify(index));
    const out = new Uint8Array(4 + head.length + size);
    new DataView(out.buffer).setUint32(0, head.length, true);
    out.set(head, 4);
    for (const [name, bytes] of list) out.set(bytes, 4 + head.length + index[name][0]);
    packs.set(key, out);
  }
  return packs;
}

/** A file's bytes and tag in its pack (an ArrayBuffer), or null when the pack does not hold it. */
export function entryIn(buffer, name) {
  const length = new DataView(buffer).getUint32(0, true);
  const index = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length)));
  if (!Object.hasOwn(index, name)) return null;
  const [start, size, tag] = index[name];
  return { bytes: new Uint8Array(buffer, 4 + length + start, size), tag };
}

// GET or HEAD /og/<kind>/<id>.png. A card no pack holds goes to the assets, for their 404 page.
// Returns null when the path is not one of these, so the caller carries on.
export async function ogCard(req, env, url) {
  const m = url.pathname.match(CARD);
  if (!m || (req.method !== "GET" && req.method !== "HEAD")) return null;
  return fromPack(req, env, new URL(`${PACK_DIR}${shardKey(m[1], BITS)}.bin`, url), m[1], "image/png");
}

/** The answer to `req` with the file `name` of the pack at `packUrl`, or the assets' own (their 404 page). */
export async function fromPack(req, env, packUrl, name, type) {
  const res = await env.ASSETS.fetch(new Request(packUrl));
  if (res.ok) {
    const bytes = entryIn(await res.arrayBuffer(), name)?.bytes;
    if (bytes) {
      // The headers the pack got from the assets (the ones for its folder in _headers), less the ones
      // that describe the pack's own bytes.
      const headers = new Headers(res.headers);
      for (const h of ["etag", "last-modified", "content-encoding"]) headers.delete(h);
      headers.set("content-type", type);
      headers.set("content-length", String(bytes.length));
      return new Response(req.method === "HEAD" ? null : bytes, { headers });
    }
  }
  return env.ASSETS.fetch(req);
}
