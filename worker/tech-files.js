// The tech logos are not among the site's static files: ~2,600 of them would leave little of the
// 20,000 files Workers Free serves. The site loads them from the npm package of this version on
// jsDelivr; the few added or changed since that release sit in /svg/tech/ until the next one
// (scripts/web-assets.mjs, web/src/lib/tech-file.ts).
// The brand tiles and line icons load from there too, but /logos/{brands,lines}/* never reach the
// Worker: public/_redirects sends them on. siteAsset() below is for code here that reads one.

import pkg from "../package.json";

const CDN = `https://cdn.jsdelivr.net/npm/vnlogos@${pkg.version}/logos/`;
export const TECH_CDN = `${CDN}tech/`;
/** The tech logos removed since that release, a JSON array of file names (scripts/web-assets.mjs). */
export const TECH_GONE = "/svg/_/tech-gone.json";
const FILE = /^\/logos\/tech\/([a-z0-9][a-z0-9.-]*\.svg)$/;

// The list changes only with a deploy, which starts new isolates, so one reading per isolate will do. What is
// kept is the list, not the promise: a request may not wait on another's I/O.
const goneLists = new WeakMap();

/** Whether a tech logo was removed since the release: jsDelivr still has it, and it must not be sent there. */
async function isGone(env, origin, file) {
  let gone = goneLists.get(env.ASSETS);
  if (!gone) {
    const res = await env.ASSETS.fetch(new Request(origin + TECH_GONE));
    if (!res.ok) return false; // a site built without scripts/web-assets.mjs
    gone = new Set(await res.json());
    goneLists.set(env.ASSETS, gone);
  }
  return gone.has(file);
}

/**
 * A tech logo's bytes, for code that draws with it (the strip): its copy in /svg/tech/, else the CDN's.
 * A 404 for one removed since the release.
 */
export async function techAsset(env, origin, file) {
  const local = await env.ASSETS.fetch(new Request(`${origin}/svg/tech/${file}`));
  if (local.ok) return local;
  if (await isGone(env, origin, file)) return new Response(null, { status: 404 });
  return fetch(TECH_CDN + file, { cf: { cacheTtl: 86400, cacheEverything: true } });
}

/**
 * A file's bytes by its address on the site, for code that draws with it (the strip, the sponsor cards) or
 * checks that it is there. The assets answer some with a redirect (public/_redirects): within the site it is
 * asked for again, and one to this version on jsDelivr is fetched there; no other host is.
 */
export async function siteAsset(env, url) {
  let res;
  for (let at = new URL(url), hops = 0; hops < 4; hops++) {
    res = await env.ASSETS.fetch(new Request(at, { redirect: "manual" }));
    const to = res.status >= 300 && res.status < 400 && res.headers.get("location");
    if (!to) return res;
    const next = new URL(to, at);
    if (next.href.startsWith(CDN)) return fetch(next.href, { cf: { cacheTtl: 86400, cacheEverything: true } });
    if (next.origin !== at.origin) break;
    at = next;
  }
  return new Response(null, { status: 404 });
}

/**
 * GET or HEAD /logos/tech/<file>.svg, an older link to a file the site used to hold: what the assets
 * say first (public/_redirects sends a few on to other files), and when they have nothing, a 302 to
 * where the file is now. Not 301: the CDN address names a version, and the next release moves it.
 * One removed since the release is a 404, though jsDelivr still has it. Every answer is open to other
 * origins: a fetch from another site stops at a redirect that is not.
 * Returns null for any other path.
 */
export async function techRedirect(req, env, url) {
  const m = url.pathname.match(FILE);
  if (!m || (req.method !== "GET" && req.method !== "HEAD")) return null;
  const res = await env.ASSETS.fetch(req);
  if (res.status !== 404) return open(res);
  const local = await env.ASSETS.fetch(new Request(`${url.origin}/svg/tech/${m[1]}`, { method: "HEAD" }));
  if (!local.ok && (await isGone(env, url.origin, m[1]))) return open(res);
  return open(new Response(null, { status: 302, headers: { location: local.ok ? `${url.origin}/svg/tech/${m[1]}` : TECH_CDN + m[1], "cache-control": "public, max-age=3600" } }));
}

/** The same answer, for any origin to read. */
function open(res) {
  const out = new Response(res.body, res);
  out.headers.set("access-control-allow-origin", "*");
  return out;
}
