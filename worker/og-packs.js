// The share cards, vnlogos.com/og/<kind>/<id>.png (scripts/og-cards.mjs). One file per card came to
// ~2,300 static files, too many for the Workers plan's file limit, so they are written into ~256 packs,
// og/_/<key>.bin, and the Worker answers a card from its pack: one fetch from the assets and one slice.
// The addresses are the ones the single files had. The packs themselves stay plain static files.
//
// A pack: four bytes, the length of the index (unsigned, little-endian); the index, JSON of
// { "<kind>/<id>": [start, length], ... }; then the PNGs one after another, `start` counted from the
// first of them.

import { shardKey } from "./registry-shards.js";

export const PACK_DIR = "/og/_/";
const CARD = /^\/og\/([a-z]+\/[a-z0-9][a-z0-9.-]*)\.png$/;

/** [["tech/bitcoin", <PNG bytes>], ...] → Map of pack key → the pack's bytes. */
export function packCards(cards) {
  const groups = new Map();
  for (const [name, png] of cards) {
    const key = shardKey(name);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push([name, png]);
  }
  const packs = new Map();
  for (const [key, list] of groups) {
    const index = {};
    let size = 0;
    for (const [name, png] of list) { index[name] = [size, png.length]; size += png.length; }
    const head = new TextEncoder().encode(JSON.stringify(index));
    const pack = new Uint8Array(4 + head.length + size);
    new DataView(pack.buffer).setUint32(0, head.length, true);
    pack.set(head, 4);
    for (const [name, png] of list) pack.set(png, 4 + head.length + index[name][0]);
    packs.set(key, pack);
  }
  return packs;
}

/** A card's bytes in its pack (an ArrayBuffer), or null when the pack does not hold it. */
export function cardIn(buffer, name) {
  const length = new DataView(buffer).getUint32(0, true);
  const index = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length)));
  if (!Object.hasOwn(index, name)) return null;
  const [start, size] = index[name];
  return new Uint8Array(buffer, 4 + length + start, size);
}

// GET or HEAD /og/<kind>/<id>.png. A card no pack holds goes to the assets, for their 404 page.
// Returns null when the path is not one of these, so the caller carries on.
export async function ogCard(req, env, url) {
  const m = url.pathname.match(CARD);
  if (!m || (req.method !== "GET" && req.method !== "HEAD")) return null;
  const res = await env.ASSETS.fetch(new Request(new URL(`${PACK_DIR}${shardKey(m[1])}.bin`, url)));
  if (res.ok) {
    const png = cardIn(await res.arrayBuffer(), m[1]);
    if (png) {
      // The headers the pack got from the assets (the ones for /og/* in _headers), less the ones that
      // describe the pack's own bytes.
      const headers = new Headers(res.headers);
      for (const h of ["etag", "last-modified", "content-encoding"]) headers.delete(h);
      headers.set("content-type", "image/png");
      headers.set("content-length", String(png.length));
      return new Response(req.method === "HEAD" ? null : png, { headers });
    }
  }
  return env.ASSETS.fetch(req);
}
