// The tech logos are not among the site's static files: ~2,600 of them would leave little of the
// 20,000 files Workers Free serves. The site loads them from the npm package of this version on
// jsDelivr; the few added or changed since that release sit in /svg/tech/ until the next one
// (scripts/web-assets.mjs, web/src/lib/tech-file.ts).

import pkg from "../package.json";

export const TECH_CDN = `https://cdn.jsdelivr.net/npm/vnlogos@${pkg.version}/logos/tech/`;
const FILE = /^\/logos\/tech\/([a-z0-9][a-z0-9.-]*\.svg)$/;

/** A tech logo's bytes, for code that draws with it (the strip): its copy in /svg/tech/, else the CDN's. */
export async function techAsset(env, origin, file) {
  const local = await env.ASSETS.fetch(new Request(`${origin}/svg/tech/${file}`));
  if (local.ok) return local;
  return fetch(TECH_CDN + file, { cf: { cacheTtl: 86400, cacheEverything: true } });
}

/**
 * GET or HEAD /logos/tech/<file>.svg, an older link to a file the site used to hold: what the assets
 * say first (public/_redirects sends a few on to other files), and when they have nothing, a 302 to
 * where the file is now. Not 301: the CDN address names a version, and the next release moves it.
 * Returns null for any other path.
 */
export async function techRedirect(req, env, url) {
  const m = url.pathname.match(FILE);
  if (!m || (req.method !== "GET" && req.method !== "HEAD")) return null;
  const res = await env.ASSETS.fetch(req);
  if (res.status !== 404) return res;
  const local = await env.ASSETS.fetch(new Request(`${url.origin}/svg/tech/${m[1]}`, { method: "HEAD" }));
  return new Response(null, { status: 302, headers: { location: local.ok ? `${url.origin}/svg/tech/${m[1]}` : TECH_CDN + m[1], "cache-control": "public, max-age=3600" } });
}
