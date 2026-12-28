// The SVGs behind "Copy SVG" for the banks and brands whose logo ships as PNG, vnlogos.com/svg/banks/<id>.svg
// and /svg/brands/<id>.svg (scripts/web-assets.mjs). One file per logo came to ~900 static files, too
// many for the Workers plan's file limit, so they are written into 32 packs, svg/_/<key>.bin, in the format of
// the share cards' packs (og-packs.js), and the Worker answers a file from its pack. The addresses are
// the ones the single files had: the site, the Figma plugin and the Framer plugin all fetch them.
// The brand wordmarks, /svg/brands/<id>-wordmark.svg (logos/brands/ in the package), are in the packs too.
// The tech logos in /svg/tech/ are not packed: the pages show them as pictures, many at a time, so they
// stay plain static files that skip the Worker (run_worker_first in wrangler.jsonc).

import { shardKey } from "./registry-shards.js";
import { fromPack, pack } from "./og-packs.js";

export const SVG_DIR = "/svg/_/";
const BITS = 5;
const FILE = /^\/svg\/((?:banks|brands)\/[a-z0-9][a-z0-9.-]*)\.svg$/;

/** [["brands/momo", <SVG bytes>], ...] → Map of pack key → the pack's bytes. */
export const packSvgs = (files) => pack(files, BITS);

// GET or HEAD /svg/{banks,brands}/<id>.svg. One no pack holds goes to the assets, for their 404 page.
// Returns null when the path is not one of these, so the caller carries on.
export async function svgFile(req, env, url) {
  const m = url.pathname.match(FILE);
  if (!m || (req.method !== "GET" && req.method !== "HEAD")) return null;
  return fromPack(req, env, new URL(`${SVG_DIR}${shardKey(m[1], BITS)}.bin`, url), m[1], "image/svg+xml");
}
