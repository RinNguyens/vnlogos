// vnlogos.com Worker. Everything is static (web/dist/client/, the prerendered site, served by the assets binding) except:
//   POST /e              counts a page view, Copy or Download (no cookies, no IP kept)
//   POST /e/search       a search that found no logo: its text, cleaned (worker/searches.js)
//   /mv/s.js, POST /mv/e  minkview's script and collector, passed to the minkview Worker (binding MINKVIEW)
//   POST /mv/import      copies this site's own counter history into minkview (needs minkview's API token)
//   /stats/              the private stats page, after signing in
//   /stats/login/        the sign-in page (POST checks the name and password, sets a session cookie)
//   POST /stats/logout   signs out
//   /stats/api           the numbers it shows, gathered here so no token ever reaches the browser
//   /stats/api/live      the last hour of site events and today's totals, asked for every few seconds
//   /api/pulse           the public part of them for the home page: daily totals since launch, nothing else
//   /api/countries       the countries vnlogos.com is opened from, for the home page's map: codes with
//                        a shade from 1 to 10, no counts; kept since launch in D1 (view_country)
//   /api/open.json       the numbers of the public /open/ page: daily totals for the last 30 days, npm,
//                        jsDelivr and PyPI downloads, GitHub stars. Totals only, nothing per page or person
//   /api/match           the brand behind a card-statement line ("POS GS25 HCM" → GS25), with its logo: the
//                        package's matchBrand(), for apps that are not in JavaScript. GET ?q= (up to 50) or
//                        POST a JSON array (up to 1,000 with an API key); worker/match.js
//   /api/address/*       provinces and wards (vnlogos/address) for shops that can't npm install: search,
//                        lists, a ward by code, and a province–ward check; the same API keys; worker/address.js
//   /stats/match/        the owner's view of statement lines that matched nothing and of use per API key
//   /stats/searches/     the owner's list of those searches, the most wanted first
//   /stats/sites/        the websites and repositories that use vnlogos (worker/usedby.js, filled hourly)
//   /stats/orders/       the owner's list of orders and buyers (a static page filled from /stats/orders/api),
//                        and the "Đã nhận tiền" button that marks orders paid once their VietQR transfer is in
//                        the bank (worker/orders-admin.js)
//   /strip.svg           a payment strip ("Chấp nhận thanh toán") as one self-contained image, for shops
//                        that paste HTML: the /payments/ maker's query, drawn by its own code; worker/strip.js
//   /logos/tech/*.svg    older links to the tech logos, which load from jsDelivr now: a 302 there
//                        (worker/tech-files.js)
//   /r/<name>.json       a shadcn registry item for older `npx shadcn add` links, read from its shard in
//                        /r/_/ (worker/registry-shards.js); /r/registry.json stays static
//   /og/<kind>/<id>.png  a share card, read from its pack in /og/_/ (worker/og-packs.js)
//   /svg/banks/*, /svg/brands/*  the SVG of a logo that ships as PNG, read from its pack in /svg/_/
//                        (worker/svg-packs.js); /svg/tech/ stays static
//   /ko/, /ja/, /zh/, /fr/, /hi/  the pages in these languages, read from their packs in /_pages/
//                        (worker/page-packs.js); the English and Vietnamese ones are static files
//   /art/<path>          one drawing from the private R2 bucket (not in the repository or npm)
//   /api/sponsor*, /hooks/*  sponsor cards paid by VietQR and confirmed by hand on /stats/orders/ (worker/sponsor.js)
//   /api/commission/*    hand-drawn sets ordered on /commission/ (worker/commission.js)
//   /api/heritage/*      Di sản packs bought by VietQR on /heritage/pay/ (worker/heritage.js)
//   /api/order           any of those orders for its token holder: the checkout and receipt of the
//                        order page /order/ (worker/receipt.js)
//   /api/order/*, /hooks/polar  the same orders paid by card on Polar (worker/polar.js)
//   /auth/*, /api/me     signing in with Google or GitHub, and who is signed in (worker/auth.js)
//   /api/account/*       what a signed-in buyer owns and their orders, for /account/ (worker/account.js)
//   /api/claim/*         official brand pages: a DNS TXT token, its check, and the claim mailed to the
//                        owner, nothing stored (worker/claim.js; closed until claim.json says open)
//   every page           served from the assets as before; a fetch by an AI crawler (GPTBot, ClaudeBot...)
//                        is also counted in minkview: the bot's name, the path and the status, nothing else
// What is counted is described on /privacy/. Setup steps: worker/README.md.
// The stats and sign-in pages are prerendered static files (web/src/routes/stats*.tsx); the
// stats page is only handed out from here, after the check.

import { sponsorRoutes, visitorMeta } from "./sponsor.js";
import { giftsCron } from "./gifts.js";
import { commissionRoutes } from "./commission.js";
import { heritageRoutes } from "./heritage.js";
import { polarRoutes } from "./polar.js";
import { receiptRoutes } from "./receipt.js";
import { claimRoutes } from "./claim.js";
import { authRoutes } from "./auth.js";
import { accountRoutes } from "./account.js";
import { matchRoutes, matchAdmin } from "./match.js";
import { addressRoutes } from "./address.js";
import { stripRoute } from "./strip.js";
import { registryItem } from "./registry-shards.js";
import { techRedirect } from "./tech-files.js";
import { ogCard } from "./og-packs.js";
import { svgFile } from "./svg-packs.js";
import { packedPage } from "./page-packs.js";
import { ordersAdmin } from "./orders-admin.js";
import { countEmbed, usedbyAdmin, usedbyCron } from "./usedby.js";
import { missedSearch, searchesAdmin, searchesCron } from "./searches.js";
import { publicJson } from "./public-json.js";

const DATASET = "vnlogos_events";
const PKG = "vnlogos";
const REPO = "RinNguyens/vnlogos";
const ZONE = "vnlogos.com";
// The day vnlogos.com went public (and npm first published the package). Nothing before it is counted.
// Same date as LAUNCH in web/src/lib/stats.ts.
const LAUNCH = "2026-11-29";
const ORIGINS = new Set(["https://vnlogos.com", "https://www.vnlogos.com"]);
const ACTIONS = new Set(["view", "copy-svg", "copy-url", "copy-hex", "copy-code", "download"]);

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === "/e") return event(req, env);
    if (url.pathname === "/e/search") return missedSearch(req, env, ORIGINS);
    if (url.pathname.startsWith("/_ref/")) return countEmbed(req, env, url, packedFile);
    if (url.pathname.startsWith("/mv/")) return minkview(req, env, ctx, url);
    if (url.pathname.startsWith("/art/")) return art(req, env, ctx, url);
    if (url.pathname === "/api/pulse") return pulse(env, ctx, url);
    if (url.pathname === "/api/countries") return countryList(env, ctx, url);
    if (url.pathname === "/api/open.json") return openNumbers(req, env, ctx, url);
    if (url.pathname === "/api/match") return matchRoutes(req, env, ctx, url);
    if (url.pathname === "/api/address" || url.pathname.startsWith("/api/address/")) return addressRoutes(req, env, ctx, url);
    if (url.pathname === "/strip.svg") return stripRoute(req, env, ctx, url);
    const file = await packedFile(req, env, url);
    if (file) return file;
    if (url.pathname === "/hooks/polar" || url.pathname.startsWith("/api/order/")) return polarRoutes(req, env, ctx, url);
    if (url.pathname.startsWith("/api/sponsor") || url.pathname.startsWith("/hooks/")) return sponsorRoutes(req, env, ctx, url);
    if (url.pathname.startsWith("/api/commission/")) return commissionRoutes(req, env, ctx, url);
    if (url.pathname.startsWith("/api/heritage/")) return heritageRoutes(req, env, ctx, url);
    if (url.pathname === "/api/order") return receiptRoutes(req, env, ctx, url);
    if (url.pathname.startsWith("/api/claim/")) return claimRoutes(req, env, ctx, url);
    if (url.pathname.startsWith("/auth/") || url.pathname === "/api/me") return authRoutes(req, env, ctx, url);
    if (url.pathname === "/api/account" || url.pathname.startsWith("/api/account/")) return accountRoutes(req, env, ctx, url);
    if (url.pathname === "/stats") return Response.redirect(`${url.origin}/stats/`, 301);
    const moved = movedPage(url);
    if (moved) return Response.redirect(moved, 301);
    if (url.pathname.startsWith("/stats/")) return statsRoutes(req, env, ctx, url);
    const res = (await packedPage(req, env, url)) ?? slashRedirect(await env.ASSETS.fetch(req), url);
    aiCrawler(req, env, ctx, url, res);
    return res;
  },
  // Hourly (wrangler.jsonc triggers): who uses vnlogos, a little at a time (worker/usedby.js).
  async scheduled(event, env, ctx) {
    ctx.waitUntil(usedbyCron(env).then((log) => console.log("usedby", log.join("; "))));
    ctx.waitUntil(giftsCron(env, () => githubStars(env)).then((ids) => ids.length && console.log("gifts", ids.join(", ")), (e) => console.error("gifts", e)));
    ctx.waitUntil(storeCountries(env).then((n) => console.log("countries", n), (e) => console.error("countries", e)));
    if (env.DB) ctx.waitUntil(searchesCron(env).catch((e) => console.error("searches", e)));
  },
};

// ---------- Files that are not single static files ----------
// A tech logo on jsDelivr, or a share card, registry item or SVG kept in a pack; null for any other path.
async function packedFile(req, env, url) {
  const p = url.pathname;
  if (p.startsWith("/logos/tech/")) return techRedirect(req, env, url);
  if (p.startsWith("/og/")) return ogCard(req, env, url);
  if (p.startsWith("/r/")) return registryItem(req, env, url);
  if (p.startsWith("/svg/")) return svgFile(req, env, url);
  return null;
}

// ---------- Pages that moved ----------
// Every page path is English, in both languages (/heritage/ and /vi/heritage/); the Vietnamese ones
// they had until Dec 2026 send old links (mails, order links, shared pages) on, with the rest of the
// path and the query (?code=…&t=…) kept. A page's anchors moved too; web/src/lib/old-anchors.ts
// handles those in the browser, since the server never sees a #. The international brands at
// /global/ became the second tab of /logos/ on 18 Dec 2026.
const MOVED = { "di-san": "heritage", "dat-ve": "commission", "li-xi": "lucky-money", "tai-khoan": "account", global: "logos/global" };
export function movedPage(url) {
  const m = url.pathname.match(/^(\/vi)?\/(di-san|dat-ve|li-xi|tai-khoan|global)(\/.*)?$/);
  if (!m) return null;
  return `${url.origin}${m[1] || ""}/${MOVED[m[2]]}${m[3] || "/"}${url.search}`;
}

// ---------- The trailing slash ----------
// Static assets send /logo/vcb on to /logo/vcb/ with a 307, which search engines read as "for now":
// the link from another site keeps pointing at the old address. Every page lives at its slash for
// good, so that hop is made a 301. Other redirects from the assets (none today) are left alone.
export function slashRedirect(res, url) {
  if (res.status !== 307 && res.status !== 302) return res;
  const to = new URL(res.headers.get("location") || "", url);
  if (to.origin !== url.origin || to.pathname !== `${url.pathname}/`) return res;
  return new Response(null, { status: 301, headers: { location: `${to.pathname}${to.search || url.search}`, "cache-control": "public, max-age=86400" } });
}

// ---------- AI crawlers ----------
// Bots of AI companies run no JavaScript, so minkview's script never sees them. A page fetch whose
// User-Agent names one is passed to minkview, after the page is sent: the bot's name, the path and the
// status. No address. Requests from people and other bots are not passed on. The list follows
// AI_BOTS in minkview's worker/src/crawlers.ts; minkview ignores anything that is not on its own list.
const AI_CRAWLER = /ChatGPT-User|OAI-SearchBot|GPTBot|Claude-User|Claude-SearchBot|ClaudeBot|anthropic-ai|Claude-Web|Perplexity-User|PerplexityBot|Gemini-Deep-Research|Google-NotebookLM|Google-CloudVertexBot|meta-externalfetcher|meta-externalagent|MistralAI-User|DuckAssistBot|cohere-ai|cohere-training-data-crawler|Amazonbot|Applebot|YouBot|Bytespider|TikTokSpider|CCBot|AI2Bot|Diffbot|PanguBot|Timpibot|omgili|ImagesiftBot/i;
function aiCrawler(req, env, ctx, url, res) {
  if (!env.MINKVIEW || (req.method !== "GET" && req.method !== "HEAD")) return;
  const ua = req.headers.get("user-agent") || "";
  if (!AI_CRAWLER.test(ua)) return;
  ctx.waitUntil(env.MINKVIEW.crawl(ZONE, { ua, path: url.pathname, status: res.status }).catch((e) => console.error("minkview crawl", e)));
}

async function statsRoutes(req, env, ctx, url) {
  const p = url.pathname;
  if (!configured(env)) return html(setupPage(), 503);
  if (p === "/stats/login" || p === "/stats/login/") {
    if (req.method === "POST") return login(req, env, url);
    if (await signedIn(req, env)) return to(url, "/stats/");
    return asset(req, env, url, "/stats/login/");
  }
  if (p === "/stats/logout") return to(url, "/stats/login/?e=out", { "set-cookie": cookie("", 0) });
  if (!(await signedIn(req, env))) {
    if (p === "/stats/api" || p === "/stats/api/live" || p === "/stats/orders/api" || p === "/stats/searches/api" || p === "/stats/sites/api" || p === "/stats/sites/api/live") return new Response(JSON.stringify({ error: "Sign in again" }), { status: 401, headers: { ...PRIVATE, "content-type": "application/json" } });
    return to(url, "/stats/login/");
  }
  if (p === "/stats/") return asset(req, env, url, "/stats/");
  if (p === "/stats/api") return stats(url, env);
  if (p === "/stats/api/live") return live(env);
  if (p === "/stats/match") return to(url, "/stats/match/");
  if (p === "/stats/match/") return matchAdmin(req, env, url);
  if (p === "/stats/orders") return to(url, "/stats/orders/");
  // The page is a static shell; its data, the payment button and the CSV come from orders-admin.js.
  if (p === "/stats/orders/" && url.searchParams.get("format") !== "csv") return asset(req, env, url, "/stats/orders/");
  if (p === "/stats/orders/" || p === "/stats/orders/api") return ordersAdmin(req, env, ctx, url);
  if (p === "/stats/searches") return to(url, "/stats/searches/");
  if (p === "/stats/searches/") return asset(req, env, url, "/stats/searches/");
  if (p === "/stats/searches/api") return searchesAdmin(req, env, url);
  if (p === "/stats/sites") return to(url, "/stats/sites/");
  if (p === "/stats/sites/") return asset(req, env, url, "/stats/sites/");
  if (p === "/stats/sites/api" || p === "/stats/sites/api/live") return usedbyAdmin(req, env, ctx, url);
  return new Response("Not found", { status: 404, headers: PRIVATE });
}

const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" };
const html = (body, status = 200) => new Response(body, { status, headers: { ...PRIVATE, "content-type": "text/html; charset=utf-8" } });
const json = (data) => new Response(JSON.stringify(data), { headers: { ...PRIVATE, "content-type": "application/json" } });

// ---------- Counting ----------
// One data point per event: what happened, to which logo or icon, on which page, from which
// site (host only) and country. The IP address and the browser string are never written.
async function event(req, env) {
  const none = new Response(null, { status: 204 });
  if (req.method !== "POST" || !ORIGINS.has(req.headers.get("origin") || "")) return none;
  let e;
  try {
    const text = await req.text();
    if (text.length > 600) return none;
    e = JSON.parse(text);
  } catch { return none; }
  const a = String(e.a || ""), id = String(e.id || ""), p = String(e.p || "/"), r = String(e.r || "");
  if (!ACTIONS.has(a) || !/^((line|tech):)?[a-z0-9-]{0,64}$/.test(id) || !/^\/[\w\-/.]{0,160}$/.test(p) || !/^[a-z0-9.-]{0,80}$/.test(r)) return none;
  env.EVENTS?.writeDataPoint({
    blobs: [a, id, p, r === "vnlogos.com" || r === "www.vnlogos.com" ? "" : r, req.cf?.country || ""],
    doubles: [1],
    indexes: [a],
  });
  return none;
}

// ---------- minkview ----------
// The script and the collector of minkview (the analytics Worker on this account), under this domain
// so they are first party. The collector gets the IP address and browser string only to hash them
// with a salt that changes every day; it stores neither. The private stats pages are not counted.
async function minkview(req, env, ctx, url) {
  if (!env.MINKVIEW) return new Response(null, { status: 404 });
  if (url.pathname === "/mv/s.js") {
    return new Response(await env.MINKVIEW.script(), {
      headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=3600" },
    });
  }
  if (url.pathname === "/mv/import" && req.method === "POST") return minkviewImport(req, env);
  const none = new Response(null, { status: 204 });
  if (url.pathname !== "/mv/e" || req.method !== "POST" || !ORIGINS.has(req.headers.get("origin") || "")) return none;
  const body = await req.text();
  if (body.length > 4000 || /"u":"https:\/\/(www\.)?vnlogos\.com\/stats/.test(body)) return none;
  ctx.waitUntil(env.MINKVIEW.hit(body, visitorMeta(req)).catch((e) => console.error("minkview", e)));
  return none;
}

// The counter's history since LAUNCH (at most 90 days), by hour, and the zone's unique visitors per
// day, handed to minkview so its charts start before the day it was switched on. Only minkview's API
// token may start it; minkview checks the token, then this Worker runs the queries with its own
// CF_API_TOKEN, which never leaves it.
async function minkviewImport(req, env) {
  const fail = (error, status) => new Response(JSON.stringify({ error }), { status, headers: { ...PRIVATE, "content-type": "application/json" } });
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token || !(await env.MINKVIEW.canImport(token))) return fail("unauthorized", 401);
  if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN) return fail("Set the CF_ACCOUNT_ID and CF_API_TOKEN secrets", 503);
  const sql = async (q) => {
    const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/analytics_engine/sql`, {
      method: "POST", headers: { authorization: `Bearer ${env.CF_API_TOKEN}` }, body: `${q} FORMAT JSON`,
    });
    if (!r.ok) throw new Error(`Analytics Engine ${r.status}: ${(await r.text()).slice(0, 160)}`);
    return (await r.json()).data || [];
  };
  const hours = Math.min(90 * 24, Math.ceil((Date.now() - Date.parse(`${LAUNCH}T00:00:00Z`)) / 36e5));
  const W = `FROM ${DATASET} WHERE timestamp > NOW() - INTERVAL '${hours}' HOUR`;
  const H = "toStartOfInterval(timestamp, INTERVAL '1' HOUR) AS h", N = "SUM(_sample_interval) AS n";
  try {
    const [views, pages, refs, countries, actions] = await Promise.all([
      sql(`SELECT ${H}, ${N} ${W} AND blob1 = 'view' GROUP BY h`),
      sql(`SELECT ${H}, blob3 AS k, ${N} ${W} AND blob1 = 'view' GROUP BY h, k LIMIT 200000`),
      sql(`SELECT ${H}, blob4 AS k, ${N} ${W} AND blob1 = 'view' GROUP BY h, k LIMIT 200000`),
      sql(`SELECT ${H}, blob5 AS k, ${N} ${W} AND blob1 = 'view' GROUP BY h, k LIMIT 200000`),
      sql(`SELECT ${H}, blob1 AS k, ${N} ${W} AND blob1 != 'view' GROUP BY h, k LIMIT 200000`),
    ]);
    // Unique visitors per day from the zone's own analytics (by IP, bots included): minkview keeps them
    // apart, marked as estimates, for the days before it counted visitors itself.
    let zoneError = null;
    const zone = await zoneTraffic(env, 90).catch((e) => ((zoneError = String(e?.message || e)), []));
    const out = await env.MINKVIEW.importHistory(token, ZONE, { views, pages, refs, countries, actions, zone: zone.map((z) => ({ d: z.d, uniques: z.uniques })) });
    return json(zoneError ? { ...out, zoneError } : out);
  } catch (e) {
    return fail(String(e?.message || e), 502);
  }
}

// ---------- Drawings from R2 ----------
// Drawings that are not in the repository or the npm package live in the private bucket
// vnlogos-art (binding ART), pushed by scripts/art-push.mjs. Only keys under art/ are served,
// one file per request; premium/ (the paid originals) never is. Each address gets 120 files a
// minute (ART_LIMIT): enough for any page, slow for a script that walks the whole collection.
// Browsers keep a file for a day, so a page seen again costs nothing.
const ART_TYPES = { svg: "image/svg+xml", png: "image/png", webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg" };
const ART_PATH = /^\/art\/((?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*[a-z0-9]+(?:-[a-z0-9]+)*\.(svg|png|webp|jpe?g))$/;
const ART_HEADERS = { "x-content-type-options": "nosniff", "x-robots-tag": "noimageindex", "cross-origin-resource-policy": "same-site" };
const gone = (status, text, headers = {}) => new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", ...headers } });

async function art(req, env, ctx, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return gone(405, "Method not allowed", { allow: "GET, HEAD" });
  const m = url.pathname.match(ART_PATH);
  if (!m || !env.ART) return gone(404, "Not found");
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ART_LIMIT && !(await env.ART_LIMIT.limit({ key: ip })).success) return gone(429, "Too many files at once. Try again in a minute.", { "retry-after": "60" });

  const download = url.searchParams.has("dl");
  const finish = (res) => {
    if (!download) return res;
    const out = new Response(res.body, res);
    out.headers.set("content-disposition", `attachment; filename="${m[1].split("/").pop()}"`);
    return out;
  };
  // The edge cache holds the plain file, keyed without the query, so R2 is read once per place.
  const cache = caches.default, cacheKey = new Request(`${url.origin}${url.pathname}`);
  const hit = await cache.match(cacheKey);
  if (hit) return finish(hit.headers.get("etag") && hit.headers.get("etag") === req.headers.get("if-none-match") ? new Response(null, { status: 304, headers: hit.headers }) : hit);

  const obj = await env.ART.get(`art/${m[1]}`);
  if (!obj) return gone(404, "Not found");
  const headers = new Headers({
    ...ART_HEADERS,
    "content-type": ART_TYPES[m[2]],
    "cache-control": "public, max-age=86400",
    etag: obj.httpEtag,
  });
  // An SVG opened on its own must not run anything, whatever is inside it.
  if (m[2] === "svg") headers.set("content-security-policy", "default-src 'none'; style-src 'unsafe-inline'; img-src data:");
  const res = new Response(obj.body, { headers });
  ctx.waitUntil(cache.put(cacheKey, res.clone()));
  if (req.headers.get("if-none-match") === obj.httpEtag) return finish(new Response(null, { status: 304, headers }));
  return finish(req.method === "HEAD" ? new Response(null, { headers }) : res);
}

// ---------- Signing in ----------
// A name and password, set as the Worker secrets STATS_USER and STATS_PASSWORD (never in the
// repository). A right pair gets a signed session cookie for 30 days, scoped to /stats/; changing
// the password signs every session out. Five tries a minute per address (LOGIN_LIMIT), and a
// wrong pair waits a second. Cloudflare Access still works instead, if it is set up.
const enc = new TextEncoder();
const DAY = 86400;
const configured = (env) => env.STATS_DEV === "1" || (env.STATS_USER && env.STATS_PASSWORD) || accessOn(env);
const accessOn = (env) => Boolean(env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD);
const to = (url, path, headers = {}) => new Response(null, { status: 303, headers: { ...PRIVATE, location: `${url.origin}${path}`, ...headers } });
async function asset(req, env, url, path) {
  const page = await env.ASSETS.fetch(new Request(new URL(path, url), { headers: req.headers }));
  return new Response(page.body, { status: page.status, headers: { ...Object.fromEntries(page.headers), ...PRIVATE } });
}
const cookie = (value, maxAge) => `vn_stats=${value}; Path=/stats/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const sha = async (text) => new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(text)));
async function sign(env, exp) {
  const key = await crypto.subtle.importKey("raw", enc.encode(`${env.STATS_USER}\n${env.STATS_PASSWORD}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(`vnlogos-stats:${exp}`)));
}
/** Compares two strings in constant time (through their hashes, so lengths don't leak). */
async function same(a, b) {
  const [x, y] = await Promise.all([sha(a), sha(b)]);
  return crypto.subtle.timingSafeEqual ? crypto.subtle.timingSafeEqual(x, y) : x.every((v, i) => v === y[i]);
}

async function signedIn(req, env) {
  if (env.STATS_DEV === "1") return true;
  if (accessOn(env) && (await access(req, env))) return true;
  if (!env.STATS_USER || !env.STATS_PASSWORD) return false;
  const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)vn_stats=(\d+)\.([\w-]+)/);
  if (!m || +m[1] < Date.now() / 1000) return false;
  return same(m[2], await sign(env, m[1]));
}

async function login(req, env, url) {
  if (!env.STATS_USER || !env.STATS_PASSWORD) return to(url, "/stats/login/?e=1");
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.LOGIN_LIMIT && !(await env.LOGIN_LIMIT.limit({ key: ip })).success) return to(url, "/stats/login/?e=rate");
  let form;
  try { form = await req.formData(); } catch { return to(url, "/stats/login/?e=1"); }
  const user = String(form.get("username") || ""), pass = String(form.get("password") || "");
  const ok = (await same(user, env.STATS_USER)) & (await same(pass, env.STATS_PASSWORD));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 1000));
    return to(url, "/stats/login/?e=1");
  }
  const exp = Math.floor(Date.now() / 1000) + 30 * DAY;
  return to(url, "/stats/", { "set-cookie": cookie(`${exp}.${await sign(env, exp)}`, 30 * DAY) });
}

// ---------- Cloudflare Access (optional) ----------
// If Access sits in front of /stats/, it signs every request it lets through; a valid signature
// counts as signed in. The Worker checks the signature itself, so a forged header gets nothing.
let certs = null;
async function access(req, env) {
  const team = String(env.ACCESS_TEAM_DOMAIN || "").replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const tok = req.headers.get("cf-access-jwt-assertion");
  if (!team || !env.ACCESS_AUD || !tok) return null;
  try {
    const [h, p, s] = tok.split(".");
    const head = JSON.parse(b64text(h)), body = JSON.parse(b64text(p));
    const auds = [].concat(body.aud || []);
    if (body.iss !== `https://${team}` || !auds.includes(env.ACCESS_AUD) || !(body.exp > Date.now() / 1000)) return null;
    const load = async () => (await (await fetch(`https://${team}/cdn-cgi/access/certs`)).json()).keys || [];
    if (!certs || certs.team !== team || !certs.keys.some((k) => k.kid === head.kid)) certs = { team, keys: await load() };
    const jwk = certs.keys.find((k) => k.kid === head.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64bytes(s), enc.encode(`${h}.${p}`));
    return ok ? body.email || "ok" : null;
  } catch { return null; }
}
const b64bytes = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const b64text = (s) => new TextDecoder().decode(b64bytes(s));

function setupPage() {
  return `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Stats · setup</title>
<body style="font:15px/1.6 system-ui;max-width:620px;margin:60px auto;padding:0 16px;background:#120d0a;color:#f6eedf">
<h1 style="font-size:20px">The stats page is locked</h1>
<p>Set a name and a password for it as Worker secrets, from the repository folder:</p>
<pre style="background:#1a130f;padding:12px;border-radius:8px">npx wrangler@4 secret put STATS_USER
npx wrangler@4 secret put STATS_PASSWORD</pre>
<p>Steps are in <code>worker/README.md</code> in the repository.</p></body>`;
}

// ---------- Numbers ----------
// Days since launch, today included: what days=all asks for.
const sinceLaunch = () => Math.max(1, Math.floor((Date.now() - Date.parse(`${LAUNCH}T00:00:00Z`)) / 864e5) + 1);
async function stats(url, env) {
  const q = url.searchParams.get("days");
  const days = q === "all" ? Math.min(365, sinceLaunch()) : [1, 7, 30, 90].includes(+q) ? +q : 30;
  if (env.STATS_DEV === "1" && !env.CF_API_TOKEN) return json(sample(days));
  const parts = {
    events: siteEvents(env, days), zone: zoneTraffic(env, days), cdn: jsdelivr(days), npm: npm(days), github: github(env),
    pypi: pypi(days), releases: releases(),
  };
  const out = { days, launch: LAUNCH, generated: new Date().toISOString() };
  const done = await Promise.allSettled(Object.values(parts));
  Object.keys(parts).forEach((k, i) => (out[k] = done[i].status === "fulfilled" ? done[i].value : { error: String(done[i].reason?.message || done[i].reason) }));
  return json(out);
}

// ---------- Live ----------
// What the open stats page asks for every five seconds: two reads of Analytics Engine (the last
// hour's events, and the totals per day of yesterday and today), so it stays cheap to ask for often.
// The other sources have nothing newer to give: npm, PyPI and jsDelivr count a day once it is over.
const FEED = 14, TOP = 10, HOUR_ROWS = 5000;
async function live(env) {
  const now = Date.now();
  if (env.STATS_DEV === "1" && !env.CF_API_TOKEN) return json({ ...liveShape(sampleHour(now), sampleDays(now), now), sample: true });
  try {
    const sql = eventSql(env), N = "SUM(_sample_interval)";
    const [rows, days] = await Promise.all([
      sql(`SELECT timestamp AS t, blob1 AS a, blob2 AS id, blob3 AS p, blob4 AS r, blob5 AS c, _sample_interval AS n FROM ${DATASET} WHERE timestamp > NOW() - INTERVAL '1' HOUR ORDER BY t DESC LIMIT ${HOUR_ROWS}`),
      sql(`SELECT toStartOfInterval(timestamp, INTERVAL '1' DAY) AS d, blob1 AS a, ${N} AS n FROM ${DATASET} WHERE timestamp > NOW() - INTERVAL '48' HOUR GROUP BY d, a ORDER BY d`),
    ]);
    return json(liveShape(rows, days, now));
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e?.message || e) }), { status: 502, headers: { ...PRIVATE, "content-type": "application/json" } });
  }
}
/** The hour's rows (newest first) as sixty minutes, the top pages, referrers and countries, and the
 *  newest events. `days` holds yesterday and today only: 48 hours back is always all of yesterday. */
export function liveShape(rows, days, now) {
  const nowMin = Math.floor(now / 6e4);
  const minutes = Array.from({ length: 60 }, () => ({ view: 0, act: 0 }));
  const pages = new Map(), refs = new Map(), countries = new Map();
  const add = (m, k, n) => m.set(k, (m.get(k) || 0) + n);
  const top = (m) => [...m].map(([k, n]) => ({ k, n })).sort((a, b) => b.n - a.n || (a.k < b.k ? -1 : 1)).slice(0, TOP);
  // Analytics Engine writes "2026-12-25 07:12:33", in UTC.
  const at = (t) => Date.parse(`${String(t).replace(" ", "T").slice(0, 19)}Z`);
  const feed = [];
  for (const x of rows) {
    const t = at(x.t), n = num(x.n), age = Math.max(0, nowMin - Math.floor(t / 6e4));
    if (!(age < 60)) continue;
    minutes[59 - age][x.a === "view" ? "view" : "act"] += n;
    if (x.a === "view") {
      add(pages, x.p || "/", n);
      add(countries, x.c || "?", n);
      if (x.r) add(refs, x.r, n);
    }
    if (feed.length < FEED) feed.push({ t: new Date(t).toISOString(), a: x.a, id: x.id || "", p: x.p || "/", r: x.r || "", c: x.c || "?" });
  }
  const since = new Date(now - 864e5).toISOString().slice(0, 10);
  return {
    now: new Date(now).toISOString(), since, minutes, feed,
    pages: top(pages), refs: top(refs), countries: top(countries),
    days: days.map((x) => ({ d: String(x.d).slice(0, 10), a: x.a, n: num(x.n) })).filter((x) => x.d >= since && x.d >= LAUNCH),
  };
}

// The first day of the period, never before LAUNCH.
const since = (days) => {
  const d = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
  return d < LAUNCH ? LAUNCH : d;
};
const num = (x) => Number(x) || 0;

// ---------- Public numbers ----------
// The home page's report: page views, copies and downloads counted here, Cloudflare visitors, jsDelivr
// and npm downloads, one row per day since LAUNCH. Only daily totals: no pages, referrers, countries or
// logos. Built at most once an hour per data centre; a source that fails is left out (its field null).
async function pulse(env, ctx, url) {
  const cache = caches.default, key = new Request(`${url.origin}/api/pulse`);
  const hit = await cache.match(key);
  if (hit) return hit;
  const days = Math.min(90, Math.ceil((Date.now() - Date.parse(`${LAUNCH}T00:00:00Z`)) / 864e5) + 1);
  const all = env.STATS_DEV === "1" && !env.CF_API_TOKEN ? sample(days) : null;
  const [ev, zone, cdn, pkg] = all ? [all.events, all.zone, all.cdn, all.npm] : (await Promise.allSettled([siteEvents(env, days, true), zoneTraffic(env, days), jsdelivr(90), npm(days)]))
    .map((r) => (r.status === "fulfilled" ? r.value : null));
  const dates = Array.from({ length: days }, (_, i) => new Date(Date.now() - (days - 1 - i) * 864e5).toISOString().slice(0, 10)).filter((d) => d >= LAUNCH);
  const by = (list, pick = (x) => x.n) => { const m = new Map(); for (const x of list || []) m.set(x.d, (m.get(x.d) || 0) + pick(x)); return m; };
  const evOf = (...acts) => ev && by(ev.daily.filter((x) => acts.includes(x.a)));
  const cols = {
    view: evOf("view"), svg: evOf("copy-svg"), link: evOf("copy-url", "copy-hex", "copy-code"), download: evOf("download"),
    visitors: zone && by(zone, (z) => z.uniques), cdn: cdn && by(cdn.daily), npm: pkg && !pkg.note && by(pkg.daily),
  };
  // jsDelivr and npm count a day only after it ends: later days are null, not zero.
  const through = { cdn: cdn?.through, npm: pkg?.through };
  const daily = dates.map((d) => Object.fromEntries([["d", d], ...Object.entries(cols).map(([k, m]) => [k, !m || (through[k] && d > through[k]) ? null : m.get(d) || 0])]));
  const res = new Response(JSON.stringify({ launch: LAUNCH, generated: new Date().toISOString(), sample: !!all || undefined, daily }), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=600", "access-control-allow-origin": "*" },
  });
  const ok = !all && Object.values(cols).every(Boolean);
  ctx.waitUntil(cache.put(key, new Response(res.clone().body, { headers: { ...Object.fromEntries(res.headers), "cache-control": `public, max-age=${ok ? 3600 : 300}` } })));
  return res;
}

// The home page's map: the countries page views have come from since LAUNCH, each with a shade from 1
// to 10 (the log of its views against the largest). The counts, shares and ranks stay here. Analytics
// Engine forgets after about three months, so the hourly cron keeps each day's totals in D1
// (view_country); until that table has rows, the list is read from Analytics Engine itself.
export function shades(rows) {
  const m = new Map();
  // Cloudflare marks an unknown country XX and Tor T1.
  for (const r of rows) if (/^[A-Z]{2}$/.test(r.k) && r.k !== "XX" && r.n > 0) m.set(r.k, (m.get(r.k) || 0) + r.n);
  const top = Math.log(Math.max(2, ...m.values()));
  return [...m].map(([k, n]) => ({ k, s: Math.max(1, Math.round((Math.log(n) / top) * 10)) })).sort((a, b) => b.s - a.s || (a.k < b.k ? -1 : 1));
}
const launchDays = () => Math.min(90, Math.ceil((Date.now() - Date.parse(`${LAUNCH}T00:00:00Z`)) / 864e5) + 1);
/** Cron: the last three days' views per country into D1, or every day still known on the first run. A
 *  day only ever grows, so one that Analytics Engine has half forgotten never lowers what is stored. */
export async function storeCountries(env) {
  if (!env.DB || !env.CF_API_TOKEN) return 0;
  const some = await env.DB.prepare("SELECT 1 AS x FROM view_country LIMIT 1").first();
  const rows = await siteEvents(env, some ? 3 : launchDays(), "countryDays");
  const st = rows.map((r) => env.DB.prepare("INSERT INTO view_country (day, country, n) VALUES (?, ?, ?) ON CONFLICT(day, country) DO UPDATE SET n = MAX(n, excluded.n)").bind(r.d, r.k, r.n));
  for (let i = 0; i < st.length; i += 90) await env.DB.batch(st.slice(i, i + 90));
  return st.length;
}
async function countryList(env, ctx, url) {
  const cache = caches.default, key = new Request(`${url.origin}/api/countries`);
  const hit = await cache.match(key);
  if (hit) return hit;
  const dev = env.STATS_DEV === "1" && !env.CF_API_TOKEN;
  let rows;
  try {
    if (dev) rows = sample(launchDays()).events.countries;
    else {
      rows = await env.DB.prepare("SELECT country AS k, SUM(n) AS n FROM view_country GROUP BY country").all().then((r) => r.results, () => []);
      if (!rows.length) rows = await siteEvents(env, launchDays(), "countries");
    }
  } catch { return new Response(JSON.stringify({ error: "unavailable" }), { status: 503, headers: { "content-type": "application/json", "cache-control": "no-store" } }); }
  const res = new Response(JSON.stringify({ sample: dev || undefined, since: LAUNCH, countries: shades(rows) }), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=3600", "access-control-allow-origin": "*" },
  });
  if (!dev) ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

// ---------- Open numbers (/open/) ----------
// The public /open/ page's numbers: the last OPEN_DAYS full days (UTC, yesterday last, never before
// LAUNCH) of page views, copies and downloads counted here, Cloudflare's unique IPs per day, jsDelivr
// hits and npm downloads, plus npm's and jsDelivr's week and month, PyPI's day, week and month, and
// the GitHub star count. Only totals: one number per source per day, nothing per page, logo, referrer,
// country or person, and no IP address. Built at most once an hour per data centre (five minutes when
// a source failed); a source that fails is null, its days null too.
// TODO(Rin): money (sponsor cards, Pro packs) is left out on purpose until Rin decides what to show.
// When that is decided, add it here as its own aggregate, never per sponsor or per order.
const OPEN_DAYS = 30;
async function openNumbers(req, env, ctx, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });
  const cache = caches.default, key = new Request(`${url.origin}/api/open.json`);
  const hit = await cache.match(key);
  if (hit) return req.method === "HEAD" ? new Response(null, { headers: hit.headers }) : hit;

  const today = Date.parse(`${new Date().toISOString().slice(0, 10)}T00:00:00Z`);
  const dates = Array.from({ length: OPEN_DAYS }, (_, i) => new Date(today - (OPEN_DAYS - i) * 864e5).toISOString().slice(0, 10)).filter((d) => d >= LAUNCH);
  const all = env.STATS_DEV === "1" && !env.CF_API_TOKEN ? sample(OPEN_DAYS + 1) : null;
  const settle = async (list) => (await Promise.allSettled(list)).map((r) => (r.status === "fulfilled" ? r.value : null));
  const [ev, zone, cdn, pkg, week, month, pypi, stars] = all
    ? [all.events, all.zone, all.cdn, all.npm, { downloads: 31, end: all.npm.through }, { downloads: all.npm.total, end: all.npm.through }, { last_day: 4, last_week: 27, last_month: 96 }, 128]
    : await settle([
      siteEvents(env, OPEN_DAYS + 1, true), zoneTraffic(env, OPEN_DAYS + 1), jsdelivrMonth(), npm(OPEN_DAYS + 1),
      pub(`https://api.npmjs.org/downloads/point/last-week/${PKG}`), pub(`https://api.npmjs.org/downloads/point/last-month/${PKG}`),
      pub(`https://pypistats.org/api/packages/${PKG}/recent`).then((j) => j.data), githubStars(env),
    ]);

  const by = (list, pick = (x) => x.n) => { const m = new Map(); for (const x of list || []) m.set(x.d, (m.get(x.d) || 0) + pick(x)); return m; };
  const evOf = (...acts) => ev && by(ev.daily.filter((x) => acts.includes(x.a)));
  const cols = {
    views: evOf("view"), copies: evOf("copy-svg", "copy-url", "copy-hex", "copy-code"), downloads: evOf("download"),
    ips: zone && by(zone, (z) => z.uniques), cdn: cdn && by(cdn.daily), npm: pkg && !pkg.note && by(pkg.daily),
  };
  // jsDelivr and npm count a day only after it ends (jsDelivr two days late): later days are null, not zero.
  const through = { cdn: cdn?.through, npm: pkg?.through };
  const daily = dates.map((d) => Object.fromEntries([["d", d], ...Object.entries(cols).map(([k, m]) => [k, !m || (through[k] && d > through[k]) ? null : m.get(d) || 0])]));
  const count = (x) => (Number.isFinite(Number(x)) ? Number(x) : null);
  const body = {
    about: "https://vnlogos.com/open/",
    launch: LAUNCH,
    generated: new Date().toISOString(),
    ...(all ? { sample: true } : {}),
    from: dates[0] ?? null, to: dates.at(-1) ?? null,
    daily,
    npm: week || month ? { week: count(week?.downloads), month: count(month?.downloads), through: month?.end || week?.end || null } : null,
    jsdelivr: cdn ? { week: cdn.daily.slice(-7).reduce((s, x) => s + x.n, 0), month: cdn.total, through: cdn.through ?? null } : null,
    pypi: pypi ? { day: count(pypi.last_day), week: count(pypi.last_week), month: count(pypi.last_month) } : null,
    github: stars != null ? { stars } : null,
  };
  const ok = !all && Object.values(cols).every(Boolean) && Boolean(body.npm && body.pypi && body.github);
  const res = new Response(JSON.stringify(body), {
    headers: {
      "content-type": "application/json; charset=utf-8", "cache-control": `public, max-age=${ok ? 3600 : 300}`,
      "access-control-allow-origin": "*", "x-content-type-options": "nosniff",
    },
  });
  ctx.waitUntil(cache.put(key, res.clone()));
  return req.method === "HEAD" ? new Response(null, { headers: res.headers }) : res;
}

// jsDelivr's last 30 days for the package: the total and one number per day, without the per-file
// breakdown the private page asks for.
async function jsdelivrMonth() {
  const sum = await pub(`https://data.jsdelivr.com/v1/stats/packages/npm/${PKG}?period=month`);
  const daily = Object.entries(sum.hits?.dates || {}).filter(([d]) => d >= LAUNCH).map(([d, n]) => ({ d, n: num(n) }));
  return { total: num(sum.hits?.total), daily, through: daily.at(-1)?.d };
}
async function githubStars(env) {
  const headers = { accept: "application/vnd.github+json", "user-agent": "vnlogos-stats", ...(env.GITHUB_TOKEN ? { authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}) };
  const r = await fetch(`https://api.github.com/repos/${REPO}`, { headers, cf: { cacheTtl: 3600 } });
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  const n = (await r.json()).stargazers_count;
  if (!Number.isFinite(n)) throw new Error("GitHub: no star count");
  return n;
}

/** Asks Analytics Engine: one SQL query in, its rows out. */
function eventSql(env) {
  if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN) throw new Error("Set the CF_ACCOUNT_ID and CF_API_TOKEN secrets");
  return async (q) => {
    const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/analytics_engine/sql`, {
      method: "POST", headers: { authorization: `Bearer ${env.CF_API_TOKEN}` }, body: `${q} FORMAT JSON`,
    });
    if (!r.ok) throw new Error(`Analytics Engine ${r.status}: ${(await r.text()).slice(0, 160)}`);
    return (await r.json()).data || [];
  };
}
async function siteEvents(env, days, dailyOnly = false) {
  const sql = eventSql(env);
  // The last `days` days, cut at the start of LAUNCH (UTC) so test events from before it never count.
  const hours = Math.min(days * 24, Math.ceil((Date.now() - Date.parse(`${LAUNCH}T00:00:00Z`)) / 36e5));
  const W = `FROM ${DATASET} WHERE timestamp > NOW() - INTERVAL '${hours}' HOUR`;
  const N = "SUM(_sample_interval)";
  const byCountry = dailyOnly === "countries" || dailyOnly === "countryDays";
  if (byCountry) {
    const day = dailyOnly === "countryDays" ? "toStartOfInterval(timestamp, INTERVAL '1' DAY) AS d, " : "";
    const rows = await sql(`SELECT ${day}blob5 AS c, ${N} AS n ${W} AND blob1 = 'view' GROUP BY ${day ? "d, " : ""}c ORDER BY n DESC LIMIT ${day ? 10000 : 300}`);
    return rows.filter((x) => x.c).map((x) => ({ d: day ? String(x.d).slice(0, 10) : undefined, k: x.c, n: num(x.n) }));
  }
  if (dailyOnly) return { daily: (await sql(`SELECT toStartOfInterval(timestamp, INTERVAL '1' DAY) AS d, blob1 AS a, ${N} AS n ${W} GROUP BY d, a ORDER BY d`)).map((x) => ({ d: String(x.d).slice(0, 10), a: x.a, n: num(x.n) })) };
  // Pages, referrers and countries by page view, for the period and for its last 7 days.
  const where = (w) => [
    sql(`SELECT blob3 AS p, ${N} AS n ${w} AND blob1 = 'view' GROUP BY p ORDER BY n DESC LIMIT 30`),
    sql(`SELECT blob4 AS r, ${N} AS n ${w} AND blob1 = 'view' AND blob4 != '' GROUP BY r ORDER BY n DESC LIMIT 20`),
    // Every country (about 250 at most), so the page can list them all.
    sql(`SELECT blob5 AS c, ${N} AS n ${w} AND blob1 = 'view' GROUP BY c ORDER BY n DESC LIMIT 300`),
    sql(`SELECT ${N} AS n ${w} AND blob1 = 'view'`),
  ];
  const W7 = `FROM ${DATASET} WHERE timestamp > NOW() - INTERVAL '${Math.min(hours, 7 * 24)}' HOUR`;
  const [daily, items, ...lists] = await Promise.all([
    sql(`SELECT toStartOfInterval(timestamp, INTERVAL '1' DAY) AS d, blob1 AS a, ${N} AS n ${W} GROUP BY d, a ORDER BY d`),
    sql(`SELECT blob2 AS id, blob1 AS a, ${N} AS n ${W} AND blob2 != '' GROUP BY id, a ORDER BY n DESC LIMIT 3000`),
    ...where(W), ...(days > 7 ? where(W7) : []),
  ]);
  const shape = ([pages, refs, countries, views]) => ({
    views: num(views[0]?.n),
    pages: pages.map((x) => ({ k: x.p, n: num(x.n) })),
    refs: refs.map((x) => ({ k: x.r, n: num(x.n) })),
    countries: countries.map((x) => ({ k: x.c || "?", n: num(x.n) })),
  });
  const all = shape(lists.slice(0, 4));
  return {
    daily: daily.map((x) => ({ d: String(x.d).slice(0, 10), a: x.a, n: num(x.n) })),
    items: items.map((x) => ({ id: x.id, a: x.a, n: num(x.n) })),
    ...all,
    // Since when these lists count: the period's first hour, never before launch.
    // (hours is rounded up to whole hours, so without the max it would start the evening before.)
    from: new Date(Math.max(Date.parse(`${LAUNCH}T00:00:00Z`), Date.now() - hours * 36e5)).toISOString(),
    week: days > 7 ? shape(lists.slice(4)) : all,
  };
}

let zoneId = null;
async function zoneTraffic(env, days) {
  if (!env.CF_API_TOKEN) throw new Error("Set the CF_API_TOKEN secret");
  const auth = { authorization: `Bearer ${env.CF_API_TOKEN}`, "content-type": "application/json" };
  zoneId ||= env.CF_ZONE_ID || (await (await fetch(`https://api.cloudflare.com/client/v4/zones?name=${ZONE}`, { headers: auth })).json()).result?.[0]?.id;
  if (!zoneId) throw new Error("Zone not found: give the token Zone › Zone › Read, or set CF_ZONE_ID");
  const query = `query($z:String!,$a:Date!,$b:Date!){viewer{zones(filter:{zoneTag:$z}){httpRequests1dGroups(limit:400,filter:{date_geq:$a,date_leq:$b},orderBy:[date_ASC]){dimensions{date}sum{requests pageViews bytes}uniq{uniques}}}}}`;
  const r = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST", headers: auth, body: JSON.stringify({ query, variables: { z: zoneId, a: since(days - 1), b: new Date().toISOString().slice(0, 10) } }),
  });
  const j = await r.json();
  if (j.errors?.length) throw new Error(j.errors[0].message);
  return (j.data?.viewer?.zones?.[0]?.httpRequests1dGroups || []).map((g) => ({
    d: g.dimensions.date, requests: g.sum.requests, pageViews: g.sum.pageViews, bytes: g.sum.bytes, uniques: g.uniq.uniques,
  }));
}

// Public numbers: good answers cached at the edge for 10 minutes, a rate limit retried once, then
// the last good copy (worker/public-json.js).
const pub = (u) => publicJson(u);
// jsDelivr's periods are fixed: the smallest that holds the days asked for. Its totals then count
// only from the first day asked for (and never before launch), so they match the daily numbers.
async function jsdelivr(days) {
  const period = days <= 1 ? "day" : days <= 7 ? "week" : days <= 30 ? "month" : days <= 90 ? "quarter" : "year";
  const base = `https://data.jsdelivr.com/v1/stats/packages/npm/${PKG}`;
  const [sum, versions] = await Promise.all([pub(`${base}?period=${period}`), pub(`${base}/versions?period=${period}`)]);
  const used = versions.filter((v) => v.hits?.total > 0);
  // Files of the six most used versions: jsDelivr gives the first 100 of each.
  const files = new Map();
  for (const list of await Promise.all(used.slice(0, 6).map((v) => pub(`${base}@${v.version}/files?period=${period}&limit=100`))))
    for (const f of list) files.set(f.name, (files.get(f.name) || 0) + num(f.hits?.total));
  const first = since(days - 1);
  const daysOf = (dates) => Object.entries(dates || {}).filter(([d]) => d >= first).map(([d, n]) => ({ d, n: num(n) }));
  const daily = daysOf(sum.hits?.dates);
  const bytes = daysOf(sum.bandwidth?.dates);
  return {
    total: daily.reduce((s, x) => s + x.n, 0),
    daily,
    // jsDelivr publishes a day's numbers 48 hours late, so its window ends two days back.
    through: daily.at(-1)?.d,
    // Bytes sent each day, and the package's rank among npm packages on jsDelivr (hits, bytes).
    bandwidth: { total: bytes.reduce((s, x) => s + x.n, 0), daily: bytes, rank: sum.bandwidth?.typeRank ?? null },
    rank: sum.hits?.typeRank ?? null,
    period,
    versions: used.map((v) => ({ k: v.version, n: num(v.hits.total) })),
    files: [...files].map(([k, n]) => ({ k, n })).sort((a, b) => b.n - a.n),
  };
}
// PyPI downloads a day, without mirrors (pypistats.org counts a day once it ends).
async function pypi(days) {
  const j = await pub(`https://pypistats.org/api/packages/${PKG}/overall?mirrors=false`);
  const first = since(days - 1);
  const daily = (j.data || []).filter((x) => x.category === "without_mirrors" && x.date >= first).map((x) => ({ d: x.date, n: num(x.downloads) })).sort((a, b) => (a.d < b.d ? -1 : 1));
  return { total: daily.reduce((s, x) => s + x.n, 0), daily, through: daily.at(-1)?.d };
}
// When each version went up on npm, for the release marks on the charts. Pre-releases are left out.
async function releases() {
  const j = await pub(`https://registry.npmjs.org/${PKG}`);
  return Object.entries(j.time || {}).filter(([v]) => /^\d+\.\d+\.\d+$/.test(v)).map(([k, at]) => ({ k, at })).sort((a, b) => (a.at < b.at ? -1 : 1));
}
// npm counts a UTC day only after it ends, often hours later, and the range API returns 0 for the
// days it has not counted yet. The last-day point says which day it counted last; later days are dropped.
async function npm(days) {
  const [r, last] = await Promise.all([
    pub(`https://api.npmjs.org/downloads/range/${since(days)}:${new Date().toISOString().slice(0, 10)}/${PKG}`),
    pub(`https://api.npmjs.org/downloads/point/last-day/${PKG}`).catch(() => ({})),
  ]);
  if (r.error) return { total: 0, daily: [], note: r.error };
  const through = /^\d{4}-\d{2}-\d{2}$/.test(last.end) ? last.end : undefined;
  const daily = (r.downloads || []).filter((x) => !through || x.day <= through).map((x) => ({ d: x.day, n: x.downloads }));
  return { total: daily.reduce((s, x) => s + x.n, 0), daily, through, ...(r.stale ? { stale: r.stale } : {}) };
}
async function github(env) {
  if (!env.GITHUB_TOKEN) return { note: "Set the GITHUB_TOKEN secret (fine-grained, this repository, Administration: read) to see repository traffic" };
  const gh = (p) => fetch(`https://api.github.com/repos/${REPO}${p ? `/${p}` : ""}`, { headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: "application/vnd.github+json", "user-agent": "vnlogos-stats" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`GitHub ${r.status}`))));
  const [views, clones, paths, refs, repo] = await Promise.all([gh("traffic/views"), gh("traffic/clones"), gh("traffic/popular/paths"), gh("traffic/popular/referrers"), gh("").catch(() => ({}))]);
  const day = (list) => (list || []).map((x) => ({ d: String(x.timestamp).slice(0, 10), n: num(x.count), people: num(x.uniques) }));
  return {
    views: views.count, uniques: views.uniques, clones: clones.count, cloners: clones.uniques,
    // GitHub keeps 14 days: one row a day, with the people (accounts, or for clones, machines) that day.
    viewsDaily: day(views.views), clonesDaily: day(clones.clones),
    stars: repo.stargazers_count ?? null, forks: repo.forks_count ?? null,
    paths: paths.map((x) => ({ k: x.path, n: x.count })), refs: refs.map((x) => ({ k: x.referrer, n: x.count })),
  };
}

// Made-up events for the live part under `wrangler dev`: one every seven seconds or so, the same each
// time a given moment is asked for, so the page is seen moving without ever jumping back.
function sampleHour(now) {
  const pages = [["/", ""], ["/icons/", ""], ["/logo/vcb/", "vcb"], ["/vi/", ""], ["/logo/momo/", "momo"], ["/docs/", ""], ["/payments/", ""], ["/logo/highlands/", "highlands"]];
  const refs = ["", "", "www.google.com", "", "github.com", "l.facebook.com", "", "chatgpt.com"], from = ["VN", "VN", "US", "VN", "VN", "CN", "VN", "SG", "JP"];
  const acts = ["view", "view", "view", "download", "view", "view", "copy-svg", "view", "view", "copy-url", "view"];
  const pick = (list, k, m) => list[Math.floor(Math.abs(Math.sin(k * m)) * 1e4) % list.length];
  const last = Math.floor(now / 7000), out = [];
  for (let k = last; k > last - 514; k--) {
    if (Math.abs(Math.sin(k * 0.013)) < 0.35 && k % 3) continue;
    let a = pick(acts, k, 1.7);
    const [p, id] = pick(pages, k, 2.3);
    if (!id) a = "view";
    out.push({ t: new Date(k * 7000).toISOString(), a, id, p, r: a === "view" ? pick(refs, k, 3.1) : "", c: pick(from, k, 4.9), n: 1 });
  }
  return out;
}
function sampleDays(now) {
  const day = (ms) => new Date(ms).toISOString().slice(0, 10), done = now % 864e5;
  const row = (d, ms) => [["view", 60], ["download", 1100], ["copy-svg", 4300], ["copy-url", 3100]].map(([a, s]) => ({ d, a, n: Math.floor(ms / 1000 / s) }));
  return [...row(day(now - 864e5), 864e5), ...row(day(now), done)];
}

// Made-up numbers for `wrangler dev`, so the page can be looked at before anything is counted.
function sample(days) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const ids = ["vcb", "tcb", "gs25", "highlands", "pho-bo", "line:trang-an", "line:ho-guom", "circle-k", "grab", "line:hang-mua", "banh-mi-huynh-hoa", "7-eleven"];
  const dates = Array.from({ length: days }, (_, i) => new Date(Date.now() - (days - 1 - i) * 864e5).toISOString().slice(0, 10));
  const daily = dates.flatMap((d, i) => [{ d, a: "view", n: Math.round(80 + i * 3 + rnd() * 60) }, { d, a: "copy-svg", n: Math.round(6 + rnd() * 14) }, { d, a: "download", n: Math.round(3 + rnd() * 8) }, { d, a: "copy-url", n: Math.round(rnd() * 5) }]);
  const items = ids.flatMap((id, i) => [{ id, a: "view", n: Math.round((400 - i * 28) * (0.6 + rnd())) }, { id, a: "copy-svg", n: Math.round((60 - i * 4) * rnd()) }, { id, a: "download", n: Math.round((40 - i * 3) * rnd()) }]);
  const lists = {
    views: 3200, pages: [{ k: "/", n: 1800 }, { k: "/logo/vcb/", n: 420 }, { k: "/icons/", n: 380 }, { k: "/vi/", n: 300 }, { k: "/docs/", n: 210 }],
    refs: [{ k: "github.com", n: 220 }, { k: "www.google.com", n: 160 }, { k: "facebook.com", n: 40 }, { k: "chatgpt.com", n: 30 }],
    countries: [{ k: "VN", n: 2400 }, { k: "US", n: 710 }, { k: "CN", n: 90 }, { k: "SG", n: 90 }, { k: "HK", n: 60 }, { k: "JP", n: 40 }, { k: "FR", n: 34 }, { k: "KR", n: 28 }, { k: "DE", n: 25 }, { k: "IN", n: 24 }, { k: "TH", n: 22 }, { k: "MY", n: 20 }, { k: "AU", n: 18 }, { k: "GB", n: 16 }, { k: "CA", n: 15 }, { k: "TW", n: 14 }, { k: "BR", n: 12 }, { k: "ID", n: 11 }, { k: "PH", n: 9 }, { k: "NL", n: 9 }, { k: "UA", n: 8 }, { k: "PL", n: 7 }, { k: "MX", n: 6 }, { k: "IT", n: 5 }, { k: "RU", n: 4 }, { k: "KH", n: 4 }, { k: "CO", n: 3 }, { k: "AR", n: 3 }, { k: "ZA", n: 3 }, { k: "SA", n: 3 }, { k: "ES", n: 2 }, { k: "FI", n: 2 }, { k: "EG", n: 2 }, { k: "NZ", n: 2 }, { k: "TR", n: 1 }, { k: "SE", n: 1 }, { k: "NG", n: 1 }, { k: "PE", n: 1 }, { k: "MM", n: 1 }],
  };
  const cdnDays = dates.slice(0, -2).map((d) => ({ d, n: Math.round(rnd() * 60) }));
  return {
    days, generated: new Date().toISOString(), sample: true,
    pypi: { total: 90, daily: dates.slice(0, -1).map((d) => ({ d, n: Math.round(rnd() * 8) })), through: dates.at(-2) },
    releases: [{ k: "0.1.0", at: `${dates[0]}T10:00:00Z` }, { k: "0.1.1", at: `${dates[Math.floor(days / 2)]}T10:00:00Z` }],
    events: { daily, items, ...lists, from: new Date(Date.now() - days * 864e5).toISOString(), week: lists },
    zone: dates.map((d, i) => ({ d, requests: 3000 + i * 90, pageViews: 300 + i * 9, bytes: 9e7 + i * 1e6, uniques: Math.round(120 + i * 4 + rnd() * 40) })),
    cdn: { total: cdnDays.reduce((s, x) => s + x.n, 0), daily: cdnDays, through: dates.at(-3), rank: 12000, period: "month",
      bandwidth: { total: cdnDays.reduce((s, x) => s + x.n * 9000, 0), daily: cdnDays.map((x) => ({ d: x.d, n: x.n * 9000 })), rank: 16000 },
      versions: [{ k: "0.1.1", n: 900 }, { k: "0.1.0", n: 40 }], files: [{ k: "/logos/banks/vcb.png", n: 310 }, { k: "/logos/brands/grab.png", n: 190 }, { k: "/logos/tech/npm.svg", n: 120 }, { k: "/logos/banks/vcb-mono.svg", n: 30 }, { k: "/logos/lines/trang-an.svg", n: 80 }] },
    npm: { total: 132, daily: dates.slice(0, -2).map((d) => ({ d, n: Math.round(rnd() * 9) })), through: dates.at(-3) },
    github: { views: 512, uniques: 140, clones: 22, cloners: 9, stars: 12, forks: 2,
      viewsDaily: dates.slice(-14).map((d) => ({ d, n: Math.round(rnd() * 60), people: Math.round(rnd() * 20) })),
      clonesDaily: dates.slice(-14).map((d) => ({ d, n: Math.round(rnd() * 9), people: Math.round(rnd() * 4) })),
      paths: [{ k: "/RinNguyens/vnlogos", n: 400 }, { k: "/RinNguyens/vnlogos/issues", n: 40 }], refs: [{ k: "news.ycombinator.com", n: 60 }] },
  };
}
