// JSON from the public APIs behind the stats pages (npm, jsDelivr, PyPI).
//
// Workers share their outgoing IPs, so api.npmjs.org (itself behind Cloudflare) at times answers a
// Worker with 429 and the text "error code: 1015" instead of JSON. Before, the Worker cached every
// answer for 10 minutes, errors included, and tried to read that text as JSON, so the stats pages
// showed npm as failed for minutes at a time. Here:
//   - only 2xx answers are cached at the edge (10 minutes); errors never are;
//   - a 429 or a 5xx is tried once more after a short wait (Retry-After, at most 2 s);
//   - each good answer is also kept for 2 days under a key of its own, and served when the source
//     still fails after the retry, marked with `stale` (when it was fetched) so the page can say so;
//   - an answer that is not JSON is an error that says what came back, not a JSON parse error.

const FRESH = 600, KEEP = 2 * 86400, MAX_WAIT = 2000;
// The Cache API stores under the Worker's own zone; this path is never served, only matched here.
const STALE_ORIGIN = "https://vnlogos.com/_stale/";

export class PublicError extends Error {}

const describe = (host, status, text) => {
  const code = /error code: (\d+)/.exec(text)?.[1];
  if (status === 429 || code === "1015") return `${host} is rate limiting us (${status}${code ? `, Cloudflare ${code}` : ""})`;
  return `${host} ${status}${code ? ` (Cloudflare ${code})` : ""}`;
};

async function once(u, fetchImpl) {
  const r = await fetchImpl(u, {
    headers: { "user-agent": "vnlogos-stats (+https://vnlogos.com/open/)", accept: "application/json" },
    cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": FRESH, "300-599": 0 } },
  });
  const text = await r.text();
  if (!r.ok) return { status: r.status, error: describe(new URL(u).host, r.status, text), retryAfter: Number(r.headers.get("retry-after")) };
  try {
    return { status: r.status, json: JSON.parse(text) };
  } catch {
    return { status: r.status, error: `${new URL(u).host} sent ${JSON.stringify(text.slice(0, 40))}, not JSON` };
  }
}

/**
 * The JSON at a public URL, retried once on 429 or 5xx, else the last good copy (with `stale`),
 * else a PublicError. `deps` is for tests: fetch, cache (the Cache API), sleep, now.
 */
export async function publicJson(u, deps = {}) {
  const fetchImpl = deps.fetch ?? globalThis.fetch;
  const cache = deps.cache === undefined ? globalThis.caches?.default : deps.cache;
  const sleep = deps.sleep ?? ((ms) => new Promise((ok) => setTimeout(ok, ms)));
  const now = deps.now ?? Date.now;
  const key = new Request(STALE_ORIGIN + encodeURIComponent(u));

  let got = await once(u, fetchImpl);
  if (got.error && (got.status === 429 || got.status >= 500)) {
    const wait = Number.isFinite(got.retryAfter) && got.retryAfter > 0 ? Math.min(MAX_WAIT, got.retryAfter * 1000) : 800;
    await sleep(wait);
    got = await once(u, fetchImpl);
  }
  if (!got.error) {
    if (cache) {
      const body = JSON.stringify({ at: new Date(now()).toISOString(), json: got.json });
      const put = cache.put(key, new Response(body, { headers: { "content-type": "application/json", "cache-control": `max-age=${KEEP}` } }));
      deps.waitUntil ? deps.waitUntil(put) : await put;
    }
    return got.json;
  }
  const kept = cache && (await cache.match(key));
  if (kept) {
    const { at, json } = await kept.json();
    if (json && typeof json === "object" && !Array.isArray(json)) return { ...json, stale: at };
    return json;
  }
  throw new PublicError(got.error);
}
