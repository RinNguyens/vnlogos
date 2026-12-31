// Searches on vnlogos.com that found no logo, so the missing ones can be added.
//
//   POST /e/search            the text of one search, from the site's own pages (web/src/lib/missed-search.ts)
//   /stats/searches/          the owner's list (web/src/components/stats/searches.tsx; index.js signs in)
//   GET  /stats/searches/api  the texts with how often each came today, in 7 and 30 days and in all
//   POST /stats/searches/api  { action: "forget", texts: [...] } takes texts off the list
//
// Kept in D1 (search_misses): the text, the Vietnam day and a count. cleanSearch() decides what is kept
// (web/src/lib/search-text.ts): texts holding an email address or six digits or more are dropped whole.
// Nothing about who searched is written: no address, browser, country, page or time of day. The hourly
// cron deletes a day after KEEP_DAYS.

import { cleanSearch } from "../web/src/lib/search-text.ts";

const KEEP_DAYS = 180;
const MAX_NEW = 2000; // different texts a day; past that only the known ones are counted
const MAX_ROWS = 500; // on the owner's page
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" };
const out = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...PRIVATE, "content-type": "application/json" } });

/** The day in Vietnam (UTC+7), `back` days ago: "2026-12-29". */
const vnDay = (back = 0) => new Date(Date.now() + 7 * 3600e3 - back * 864e5).toISOString().slice(0, 10);

// Same as in schema.sql. Made here when it is missing, so going live needs no migration.
const TABLE = `CREATE TABLE IF NOT EXISTS search_misses (
  text TEXT NOT NULL,
  day  TEXT NOT NULL,
  n    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (text, day)
)`;
async function withTable(env, job) {
  try { return await job(); } catch (e) {
    if (!/no such table/i.test(String(e?.message))) throw e;
    await env.DB.prepare(TABLE).run();
    return job();
  }
}

/** POST /e/search. Always answers 204: the page does not wait for it and has nothing to do with it. */
export async function missedSearch(req, env, origins) {
  const none = new Response(null, { status: 204 });
  if (req.method !== "POST" || !origins.has(req.headers.get("origin") || "") || !env.DB) return none;
  const who = req.headers.get("cf-connecting-ip") || "local"; // for the limit only
  if (env.SEARCH_LIMIT && !(await env.SEARCH_LIMIT.limit({ key: who })).success) return none;
  const text = await req.text();
  const q = text.length <= 300 ? cleanSearch(text) : null;
  if (!q) return none;
  const day = vnDay();
  try {
    await withTable(env, () => env.DB.prepare(`INSERT INTO search_misses (text, day, n)
      SELECT ?1, ?2, 1 WHERE (SELECT COUNT(*) FROM search_misses WHERE day = ?2) < ${MAX_NEW}
        OR EXISTS (SELECT 1 FROM search_misses WHERE text = ?1 AND day = ?2)
      ON CONFLICT (text, day) DO UPDATE SET n = n + 1`).bind(q, day).run());
  } catch (e) { console.error("missed search", e); }
  return none;
}

/** The hourly cron's part: days past KEEP_DAYS go. */
export const searchesCron = (env) => withTable(env, () => env.DB.prepare("DELETE FROM search_misses WHERE day < ?").bind(vnDay(KEEP_DAYS)).run());

export async function searchesAdmin(req, env, url) {
  if (!env.DB) return out({ error: "No database (binding DB)" }, 503);
  if (req.method === "POST") return forget(req, env, url);
  if (req.method !== "GET" && req.method !== "HEAD") return out({ error: "Method not allowed" }, 405);
  return withTable(env, async () => {
    const today = vnDay();
    const all = await env.DB.prepare("SELECT COUNT(*) AS rows, COUNT(DISTINCT text) AS kinds, COALESCE(SUM(n), 0) AS n FROM search_misses").first();
    // Every search adds to n and every removal takes rows away, so these tell whether anything changed.
    const stamp = `${today}.${all.rows}.${all.n}`;
    if (url.searchParams.get("since") === stamp) return out({ same: true });
    const { results } = await env.DB.prepare(`SELECT text,
        SUM(CASE WHEN day = ?1 THEN n ELSE 0 END) AS today,
        SUM(CASE WHEN day >= ?2 THEN n ELSE 0 END) AS week,
        SUM(CASE WHEN day >= ?3 THEN n ELSE 0 END) AS month,
        SUM(n) AS total, MIN(day) AS first, MAX(day) AS last
      FROM search_misses GROUP BY text ORDER BY month DESC, total DESC, last DESC, text LIMIT ${MAX_ROWS}`).bind(today, vnDay(6), vnDay(29)).all();
    return out({ stamp, today, kinds: all.kinds, keep: KEEP_DAYS, rows: results });
  });
}

async function forget(req, env, url) {
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return out({ error: "JSON only" }, 415);
  // The page is sent with no-referrer, so a browser may post it with Origin: null; Sec-Fetch-Site, which
  // a page cannot set, then says it came from this site.
  if (req.headers.get("origin") !== url.origin && req.headers.get("sec-fetch-site") !== "same-origin") return out({ error: "Wrong origin" }, 403);
  const b = await req.json().catch(() => null);
  const texts = Array.isArray(b?.texts) ? b.texts.filter((t) => typeof t === "string" && t).slice(0, MAX_ROWS) : [];
  if (b?.action !== "forget" || !texts.length) return out({ error: "Unknown action" }, 400);
  await withTable(env, () => env.DB.batch(texts.map((t) => env.DB.prepare("DELETE FROM search_misses WHERE text = ?").bind(t))));
  return out({ ok: true });
}
