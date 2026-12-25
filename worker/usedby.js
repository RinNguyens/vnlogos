// Who uses vnlogos: the websites and repositories that load its files, for the owner's /stats/sites/
// page (behind the /stats/ sign-in, checked in index.js before anything here runs). Four ways in, all
// run by the hourly cron (index.js scheduled()), each a little at a time to stay under a Worker's
// subrequest limit:
//
//   embed    Files fetched from other sites. Cloudflare's Free plan does not hand out the Referer of
//            past requests, so a Transform Rule on the zone (worker/README.md) rewrites a request for
//            /logos/, /svg/, /thumbs/ or /r/ whose Referer is another site to /_ref/<path>. Only those
//            reach the Worker: countEmbed() below writes one data point (the Referer's host and path,
//            no query, no fragment; the file; the visitor's country) to Analytics Engine
//            (dataset vnlogos_refs) and serves the file as usual. The cron sums them per UTC day. No
//            IP, no browser string, nothing that tells one visitor from another.
//   github   GitHub code search, once a day: public repositories whose package.json, requirements.txt
//            or pyproject.toml names vnlogos, or whose code links cdn.jsdelivr.net/npm/vnlogos,
//            unpkg.com/vnlogos or vnlogos.com/logos. Then each repository's public details (stars,
//            homepage, language, last push). A homepage becomes a site of its own.
//   check    Every site is opened once a week (its home page, 256 KB at most): its title,
//            description, icon and language, and whether the page itself names vnlogos and which files.
//
// jsDelivr does not tell who asked for a file, and npm does not list who installs a package, so the
// people who use vnlogos only through those never show here.
//
//   GET  /stats/sites/api                  every site and repository, with 30 days of numbers
//   GET  /stats/sites/api/live             today's fetches per site, straight from Analytics Engine, and
//                                          when the cron last ran; the page asks every five seconds
//   POST /stats/sites/api {action, key}    hide | show | check (open the site now) | note (with note)
//                         {action:"run"}   run the cron's work once now (first deploy, or to catch up)
//
// Tables: usedby_* in schema.sql (and migrations/2026-12-usedby.sql for a database made before them).

const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" };
const OWNER = "rinnguyens";
const UA = "vnlogos-usedby/1.0 (+https://vnlogos.com/privacy/)";
const DAY = 864e5;
const KEEP_DAYS = 30;
// Per cron run: older days of /_ref/ counts read (today is read on every run), repositories looked up, sites opened.
const PER_RUN = { days: 3, repos: 8, sites: 8 };
const RECHECK = 7 * DAY;
const FILES = /^\/(logos|svg|thumbs|r)\//;
const OURS = new Set(["vnlogos.com", "www.vnlogos.com"]);

const out = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...PRIVATE, "content-type": "application/json" } });
const today = () => new Date().toISOString().slice(0, 10);
const dayBefore = (d, n = 1) => new Date(Date.parse(d) - n * DAY).toISOString().slice(0, 10);

// ---------- Which site a Referer is ----------

/** The key a Referer host and path belong to, or null for ones never kept: no Referer, vnlogos.com
 *  itself, a machine on a local network, an address with no name. A page on github.com is its
 *  repository; preview deploys on Netlify and Cloudflare Pages fold into their project. */
export function siteKey(host, path = "/") {
  host = String(host || "").toLowerCase().replace(/\.$/, "").replace(/:\d+$/, "");
  if (!host || OURS.has(host)) return null;
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".test") || host.endsWith(".internal")) return null;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(":") || host.startsWith("[")) return null;
  if (!host.includes(".")) return null;
  if (host === "github.com" || host === "www.github.com") {
    const m = String(path).match(/^\/([\w.-]+)\/([\w.-]+)/);
    return m && !["orgs", "settings", "features", "topics", "search", "marketplace"].includes(m[1].toLowerCase()) ? `github:${m[1].toLowerCase()}/${m[2].toLowerCase().replace(/\.git$/, "")}` : null;
  }
  const net = host.match(/^(?:[\w-]+--)?([\w-]+)\.netlify\.app$/);
  if (net) return `${net[1]}.netlify.app`;
  const pages = host.match(/^[\w-]+\.([\w-]+)\.pages\.dev$/);
  if (pages) return `${pages[1]}.pages.dev`;
  return host.replace(/^www\./, "");
}

/** A Referer path as kept: no query or fragment, no trailing junk, at most 200 characters. */
export const cleanPath = (p) => (String(p || "/").split(/[?#]/)[0] || "/").slice(0, 200);

// ---------- Files fetched from other sites ----------

const REFS = "vnlogos_refs";
// The day the /_ref/ counter went live: nothing to read before it.
export const REF_START = "2026-12-14";

/** /_ref/<file>: count it if the Referer is another site, then serve <file> as if asked for directly:
 *  from `packed` (index.js packedFile) when it is not a static file of its own, else from the assets. */
export async function countEmbed(req, env, url, packed) {
  const file = url.pathname.slice(5);
  if (!FILES.test(file)) return new Response("Not found", { status: 404 });
  const ref = (() => { try { return new URL(req.headers.get("referer") || ""); } catch { return null; } })();
  if (ref && /^https?:$/.test(ref.protocol) && siteKey(ref.hostname, ref.pathname)) {
    env.REFS?.writeDataPoint({
      blobs: [ref.hostname.toLowerCase().slice(0, 100), cleanPath(ref.pathname), file.slice(0, 200), String(req.cf?.country || "")],
      doubles: [1],
      indexes: [siteKey(ref.hostname, ref.pathname).slice(0, 96)],
    });
  }
  const to = new URL(url);
  to.pathname = file;
  const asked = new Request(to, req);
  return (await packed(asked, env, to)) ?? env.ASSETS.fetch(asked);
}

async function refsSql(env, q) {
  if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN) throw new Error("Set the CF_ACCOUNT_ID and CF_API_TOKEN secrets (Account › Analytics › Read)");
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/analytics_engine/sql`, {
    method: "POST", headers: { authorization: `Bearer ${env.CF_API_TOKEN}` }, body: `${q} FORMAT JSON`,
  });
  const text = await r.text();
  // A dataset nobody has written to yet does not exist: that is an empty day, not an error.
  if (!r.ok) { if (/unknown table|does not exist|not found/i.test(text)) return []; throw new Error(`Analytics Engine ${r.status}: ${text.slice(0, 160)}`); }
  return JSON.parse(text).data || [];
}

/** One UTC day of /_ref/ counts from Analytics Engine: rows of { host, page, file, cc, n }. */
export async function fetchDay(env, day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error(`bad day ${day}`);
  const rows = await refsSql(env, `SELECT blob1 AS host, blob2 AS page, blob3 AS file, blob4 AS cc, SUM(_sample_interval) AS n FROM ${REFS}
    WHERE timestamp >= toDateTime('${day} 00:00:00') AND timestamp < toDateTime('${dayBefore(day, -1)} 00:00:00')
    GROUP BY host, page, file, cc ORDER BY n DESC LIMIT 20000`);
  return rows.map((x) => ({ host: x.host, page: x.page, file: x.file, cc: x.cc, n: Number(x.n) || 0 }));
}

/** Today's fetches per site and file, folded per site: the count, the newest fetch (Unix seconds) and
 *  the files, most fetched first. countEmbed() writes the site's key as the index. */
export function foldLive(rows) {
  const sites = new Map();
  for (const r of rows) {
    const n = Number(r.n) || 0;
    if (!r.k || !(n > 0)) continue;
    const s = sites.get(r.k) || sites.set(r.k, { key: r.k, n: 0, t: 0, files: [] }).get(r.k);
    s.n += n;
    s.t = Math.max(s.t, Number(r.t) || 0);
    if (s.files.length < 15 && FILES.test(r.file || "")) s.files.push(r.file);
  }
  return [...sites.values()].sort((a, b) => b.t - a.t);
}

// When the cron last finished. One row, so asking every few seconds costs next to nothing.
const lastRun = async (env) => (await env.DB.prepare("SELECT at FROM usedby_runs WHERE job = 'done'").first())?.at || "";

async function liveToday(env) {
  const day = today();
  if (env.STATS_DEV === "1" && !env.CF_API_TOKEN) return { now: new Date().toISOString(), day, stamp: await lastRun(env), sites: sampleLive() };
  const [rows, stamp] = await Promise.all([
    refsSql(env, `SELECT index1 AS k, blob3 AS file, SUM(_sample_interval) AS n, MAX(toUnixTimestamp(timestamp)) AS t FROM ${REFS}
      WHERE timestamp >= toDateTime('${day} 00:00:00') GROUP BY k, file ORDER BY n DESC LIMIT 5000`),
    lastRun(env),
  ]);
  return { now: new Date().toISOString(), day, stamp, sites: foldLive(rows) };
}

/** Folds one day's rows into per-site totals: { key: { files: {path: n}, pages: {path: n}, countries: {cc: n} } }. */
export function foldDay(rows) {
  const sites = new Map();
  for (const r of rows) {
    const key = siteKey(r.host, r.page);
    if (!key || !FILES.test(r.file || "") || !(r.n > 0)) continue;
    if (!sites.has(key)) sites.set(key, { files: {}, pages: {}, countries: {} });
    const s = sites.get(key);
    s.files[r.file] = (s.files[r.file] || 0) + r.n;
    const page = `${key.startsWith("github:") ? "" : String(r.host).toLowerCase()}${cleanPath(r.page)}`;
    s.pages[page] = (s.pages[page] || 0) + r.n;
    const cc = r.cc || "XX";
    s.countries[cc] = (s.countries[cc] || 0) + r.n;
  }
  return sites;
}

async function storeDay(env, day, sites) {
  const st = [env.DB.prepare("DELETE FROM usedby_daily WHERE day = ?").bind(day), env.DB.prepare("DELETE FROM usedby_country WHERE day = ?").bind(day), env.DB.prepare("DELETE FROM usedby_page_day WHERE day = ?").bind(day)];
  for (const [key, s] of sites) {
    st.push(upsertSite(env, key, "embed", day));
    for (const [file, n] of Object.entries(s.files)) st.push(env.DB.prepare("INSERT INTO usedby_daily (key, day, file, n) VALUES (?, ?, ?, ?)").bind(key, day, file, n));
    for (const [page, n] of Object.entries(s.pages).sort((a, b) => b[1] - a[1]).slice(0, 50)) st.push(env.DB.prepare("INSERT INTO usedby_page_day (key, day, page, n) VALUES (?, ?, ?, ?)").bind(key, day, page, n));
    for (const [cc, n] of Object.entries(s.countries)) st.push(env.DB.prepare("INSERT INTO usedby_country (key, day, country, n) VALUES (?, ?, ?, ?)").bind(key, day, cc, n));
  }
  st.push(env.DB.prepare("INSERT INTO usedby_runs (job, at, note) VALUES (?, ?, ?) ON CONFLICT(job) DO UPDATE SET at = excluded.at, note = excluded.note").bind(`cf:${day}`, new Date().toISOString(), String(sites.size)));
  for (let i = 0; i < st.length; i += 90) await env.DB.batch(st.slice(i, i + 90));
}

// A site or repository seen through `source`: made if new, its sources and days widened if not.
function upsertSite(env, key, source, day, extra = {}) {
  const kind = key.startsWith("github:") ? "repo" : "site";
  return env.DB.prepare(
    `INSERT INTO usedby_sites (key, kind, sources, first_seen, last_seen, link, version, files)
     VALUES (?1, ?2, ?3, ?4, ?4, ?5, ?6, ?7)
     ON CONFLICT(key) DO UPDATE SET
       sources = CASE WHEN instr(',' || sources || ',', ',' || ?3 || ',') > 0 THEN sources WHEN sources = '' THEN ?3 ELSE sources || ',' || ?3 END,
       first_seen = min(first_seen, ?4), last_seen = max(last_seen, ?4),
       link = CASE WHEN ?5 <> '' THEN ?5 ELSE link END,
       version = CASE WHEN ?6 <> '' THEN ?6 ELSE version END,
       files = CASE WHEN ?7 <> '' THEN ?7 ELSE files END`,
  ).bind(key, kind, source, day, extra.link || (kind === "repo" ? `https://github.com/${key.slice(7)}` : `https://${key}/`), extra.version || "", extra.files || "");
}

async function cfJob(env, log) {
  const now = today();
  const want = [];
  for (let d = dayBefore(now); d >= REF_START && want.length < KEEP_DAYS; d = dayBefore(d)) want.push(d);
  const done = new Set((await env.DB.prepare("SELECT job FROM usedby_runs WHERE job LIKE 'cf:%'").all()).results.map((r) => r.job.slice(3)));
  // Today on every run, so a new site shows within the hour; yesterday once more, for its last hours;
  // then any older day not read yet.
  const todo = [now, ...want.filter((d, i) => i === 0 || !done.has(d))].slice(0, PER_RUN.days + 1);
  for (const day of todo) {
    const sites = foldDay(await fetchDay(env, day));
    await storeDay(env, day, sites);
    log.push(`cf ${day}: ${sites.size} sites`);
  }
}

// ---------- GitHub: repositories that name vnlogos ----------

const SEARCHES = [
  { q: "vnlogos filename:package.json", file: "package.json", dep: /"vnlogos"\s*:\s*"([^"]*)"/ },
  { q: "vnlogos filename:requirements.txt", file: "requirements.txt", dep: /^\s*vnlogos\s*(?:[=<>~!]=?\s*([\w.*]+))?/m },
  { q: "vnlogos filename:pyproject.toml", file: "pyproject.toml", dep: /["']vnlogos\s*(?:[=<>~!]=?\s*([\w.*]+))?/ },
  { q: '"cdn.jsdelivr.net/npm/vnlogos"', file: "jsDelivr link" },
  { q: '"unpkg.com/vnlogos"', file: "unpkg link" },
  { q: '"vnlogos.com/logos"', file: "vnlogos.com link" },
];

function gh(env, path, accept = "application/vnd.github+json") {
  if (!env.GITHUB_TOKEN) return Promise.reject(new Error("Set the GITHUB_TOKEN secret"));
  return fetch(`https://api.github.com${path}`, { headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept, "user-agent": UA } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`GitHub ${r.status} on ${path.split("?")[0]}`))));
}

/** The repositories one code-search answer names, with the file and the vnlogos version it shows. */
export function reposFromSearch(items, s) {
  const found = new Map();
  for (const it of items || []) {
    const repo = it.repository;
    if (!repo || repo.fork || repo.owner?.login?.toLowerCase() === OWNER) continue;
    const text = (it.text_matches || []).map((m) => m.fragment).join("\n");
    // A file that only mentions the word (a note, another package's name) is not a dependency.
    let version = "";
    if (s.dep) {
      const m = text.match(s.dep);
      if (!m) continue;
      version = (m[1] || "").trim();
    }
    const key = `github:${repo.full_name.toLowerCase()}`;
    const prev = found.get(key);
    found.set(key, { key, version: prev?.version || version, files: [...new Set([...(prev?.files || []), `${it.path}`])] });
  }
  return [...found.values()];
}

async function githubJob(env, log) {
  const day = today();
  const ran = await env.DB.prepare("SELECT at FROM usedby_runs WHERE job = 'github'").first();
  const st = [];
  if (!ran || ran.at.slice(0, 10) < day) {
    let n = 0;
    for (const s of SEARCHES) {
      const j = await gh(env, `/search/code?q=${encodeURIComponent(s.q)}&per_page=100`, "application/vnd.github.text-match+json");
      for (const r of reposFromSearch(j.items, s)) {
        st.push(upsertSite(env, r.key, "github", day, { version: r.version, files: r.files.slice(0, 5).join(", ") }));
        // A dependency file also says which registry it installs from.
        if (s.dep) st.push(upsertSite(env, r.key, s.file === "package.json" ? "npm" : "pypi", day));
        n++;
      }
    }
    st.push(env.DB.prepare("INSERT INTO usedby_runs (job, at, note) VALUES ('github', ?, ?) ON CONFLICT(job) DO UPDATE SET at = excluded.at, note = excluded.note").bind(new Date().toISOString(), String(n)));
    await env.DB.batch(st);
    log.push(`github search: ${n} hits`);
  }
  // Details of repositories not looked up in a week, a few per run.
  const stale = new Date(Date.now() - RECHECK).toISOString();
  const repos = (await env.DB.prepare("SELECT key FROM usedby_sites WHERE kind = 'repo' AND hidden = 0 AND (checked_at IS NULL OR checked_at < ?) ORDER BY checked_at IS NOT NULL, last_seen DESC LIMIT ?").bind(stale, PER_RUN.repos).all()).results;
  for (const { key } of repos) {
    const up = [];
    try {
      const r = await gh(env, `/repos/${key.slice(7)}`);
      const home = r.homepage ? safeUrl(r.homepage) : null;
      const homeKey = home ? siteKey(home.host, home.pathname) : null;
      up.push(env.DB.prepare("UPDATE usedby_sites SET title = ?, description = ?, icon = ?, homepage = ?, stars = ?, language = ?, pushed_at = ?, owner_type = ?, archived = ?, checked_at = ?, check_status = 200 WHERE key = ?")
        .bind(r.full_name, (r.description || "").slice(0, 300), r.owner?.avatar_url || "", home ? home.href : "", r.stargazers_count ?? null, r.language || "", r.pushed_at || null, r.owner?.type || "", r.archived ? 1 : 0, new Date().toISOString(), key));
      if (homeKey && !homeKey.startsWith("github:")) up.push(upsertSite(env, homeKey, "github", day), env.DB.prepare("UPDATE usedby_sites SET repo = ? WHERE key = ? AND repo = ''").bind(key, homeKey));
    } catch (e) {
      const status = Number(String(e.message).match(/GitHub (\d+)/)?.[1]) || 0;
      up.push(env.DB.prepare("UPDATE usedby_sites SET checked_at = ?, check_status = ? WHERE key = ?").bind(new Date().toISOString(), status, key));
    }
    await env.DB.batch(up);
  }
  if (repos.length) log.push(`github repos: ${repos.length}`);
}

// ---------- Opening each site ----------

const safeUrl = (u) => { try { const x = new URL(/^https?:\/\//i.test(u) ? u : `https://${u}`); return /^https?:$/.test(x.protocol) ? x : null; } catch { return null; } };
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/\s+/g, " ").trim();
const attr = (tag, name) => decode(tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"))?.slice(2).find((x) => x != null) || "");

/** What a home page says about itself, and what it loads from vnlogos. */
export function readPage(html, base) {
  const head = html.slice(0, 200_000);
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const meta = (k) => attr(metas.find((t) => new RegExp(`(name|property)\\s*=\\s*["']?${k}["']?`, "i").test(t)) || "", "content");
  const iconTag = [...head.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).find((t) => /rel\s*=\s*["']?[^"'>]*\bicon\b/i.test(t));
  let icon = "";
  try { icon = new URL(iconTag ? attr(iconTag, "href") : "/favicon.ico", base).href; } catch {}
  const how = [];
  if (/cdn\.jsdelivr\.net\/(npm|gh)\/(vnlogos|rinnguyens\/vnlogos)/i.test(html)) how.push("jsdelivr");
  if (/unpkg\.com\/vnlogos/i.test(html)) how.push("unpkg");
  if (/vnlogos\.com\/(logos|svg|thumbs|r)\//i.test(html)) how.push("vnlogos.com");
  if (!how.length && /\bvnlogos\b/i.test(html)) how.push("name");
  const files = [...new Set([...html.matchAll(/(?:vnlogos\.com|npm\/vnlogos(?:@[\w.^~-]+)?|unpkg\.com\/vnlogos(?:@[\w.^~-]+)?)(\/(?:logos|svg|thumbs|r)\/[\w./-]+\.(?:svg|png|webp))/gi)].map((m) => m[1]))].slice(0, 40);
  return {
    title: (meta("og:site_name") || decode(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "")).slice(0, 160),
    description: (meta("description") || meta("og:description")).slice(0, 300),
    icon, lang: attr(head.match(/<html\b[^>]*>/i)?.[0] || "", "lang").slice(0, 20),
    generator: meta("generator").slice(0, 80), how, files,
  };
}

export async function checkSite(env, key) {
  const now = new Date().toISOString();
  const url = `https://${key}/`;
  let status = 0, page = null, final = url;
  try {
    const r = await fetch(url, { redirect: "follow", headers: { "user-agent": UA, accept: "text/html" }, signal: AbortSignal.timeout(8000) });
    status = r.status;
    final = r.url || url;
    if (r.ok && /html/i.test(r.headers.get("content-type") || "")) {
      // The first 256 KB is plenty for the head and the files a page names up front.
      const reader = r.body.getReader(), dec = new TextDecoder();
      let html = "";
      while (html.length < 256_000) { const { done, value } = await reader.read(); if (done) break; html += dec.decode(value, { stream: true }); }
      reader.cancel().catch(() => {});
      page = readPage(html, final);
    } else r.body?.cancel().catch(() => {});
  } catch (e) { status = /timed? ?out|abort/i.test(String(e?.message || e?.name)) ? -1 : 0; }
  const p = page || {};
  await env.DB.prepare(`UPDATE usedby_sites SET checked_at = ?, check_status = ?, final_url = ?,
      title = CASE WHEN ? <> '' THEN ? ELSE title END, description = CASE WHEN ? <> '' THEN ? ELSE description END,
      icon = CASE WHEN ? <> '' THEN ? ELSE icon END, lang = ?, generator = ?, found = ?, found_files = ? WHERE key = ?`)
    .bind(now, status, final, p.title || "", p.title || "", p.description || "", p.description || "", p.icon || "", p.icon || "", p.lang || "", p.generator || "", (p.how || []).join(","), (p.files || []).join(","), key).run();
  return { status, ...p };
}

async function checkJob(env, log) {
  const stale = new Date(Date.now() - RECHECK).toISOString();
  const sites = (await env.DB.prepare("SELECT key FROM usedby_sites WHERE kind = 'site' AND hidden = 0 AND (checked_at IS NULL OR checked_at < ?) ORDER BY checked_at IS NOT NULL, last_seen DESC LIMIT ?").bind(stale, PER_RUN.sites).all()).results;
  for (const { key } of sites) await checkSite(env, key);
  if (sites.length) log.push(`checked ${sites.length} sites`);
}

/** The cron's work: each part on its own, so one failing (a token missing, GitHub's rate limit) leaves the others. */
export async function usedbyCron(env) {
  if (!env.DB) return ["no DB"];
  const log = [];
  for (const [name, job] of [["cf", cfJob], ["github", githubJob], ["check", checkJob]]) {
    try {
      await job(env, log);
      await env.DB.prepare("DELETE FROM usedby_runs WHERE job = ?").bind(`error:${name}`).run();
    } catch (e) {
      log.push(`${name}: ${e.message}`);
      await env.DB.prepare("INSERT INTO usedby_runs (job, at, note) VALUES (?, ?, ?) ON CONFLICT(job) DO UPDATE SET at = excluded.at, note = excluded.note").bind(`error:${name}`, new Date().toISOString(), String(e.message).slice(0, 300)).run().catch(() => {});
    }
  }
  // Read by liveToday(): an open /stats/sites/ page then asks for the whole list again.
  await env.DB.prepare("INSERT INTO usedby_runs (job, at, note) VALUES ('done', ?, '') ON CONFLICT(job) DO UPDATE SET at = excluded.at").bind(new Date().toISOString()).run().catch(() => {});
  return log;
}

// ---------- The owner's page ----------

export async function usedbyAdmin(req, env, ctx, url) {
  if (!env.DB) return out({ error: "No database (binding DB)" }, 503);
  if (req.method === "POST") return post(req, env);
  if (req.method !== "GET" && req.method !== "HEAD") return out({ error: "Method not allowed" }, 405);
  if (url.pathname === "/stats/sites/api/live") {
    try { return out(await liveToday(env)); } catch (e) { return out({ error: String(e?.message || e) }, 502); }
  }
  try {
    const stamp = await lastRun(env), r = { stamp, ...await report(env) };
    // `wrangler dev` with nothing counted yet: made-up sites, so the page can be looked at.
    if (env.STATS_DEV === "1" && !r.sites.length) return out({ stamp, ...sampleReport() });
    return out(r);
  }
  catch (e) {
    // A database made before these tables: say what to run instead of failing blankly.
    if (/no such table/i.test(String(e.message))) return out({ error: "Run worker/migrations/2026-12-usedby.sql on the database first" }, 503);
    throw e;
  }
}

async function post(req, env) {
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return out({ error: "JSON only" }, 415);
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin && origin !== "null") return out({ error: "Wrong origin" }, 403);
  let b;
  try { b = await req.json(); } catch { return out({ error: "Bad JSON" }, 400); }
  if (b.action === "run") return out({ ok: true, log: await usedbyCron(env) });
  const key = String(b.key || "");
  const row = key && (await env.DB.prepare("SELECT key, kind FROM usedby_sites WHERE key = ?").bind(key).first());
  if (!row) return out({ error: "No such site" }, 404);
  if (b.action === "hide" || b.action === "show") await env.DB.prepare("UPDATE usedby_sites SET hidden = ? WHERE key = ?").bind(b.action === "hide" ? 1 : 0, key).run();
  else if (b.action === "note") await env.DB.prepare("UPDATE usedby_sites SET note = ? WHERE key = ?").bind(String(b.note || "").slice(0, 1000), key).run();
  else if (b.action === "check") {
    if (row.kind === "repo") {
      await env.DB.prepare("UPDATE usedby_sites SET checked_at = NULL WHERE key = ?").bind(key).run();
      await githubJob(env, []);
    } else await checkSite(env, key);
  } else return out({ error: "Unknown action" }, 400);
  return out({ ok: true, site: (await report(env, key)).sites[0] || null });
}

const top = (rows, n = 10) => rows.sort((a, b) => b.n - a.n).slice(0, n);

async function report(env, only) {
  const from = dayBefore(today(), KEEP_DAYS);
  const where = only ? " AND key = ?" : "";
  const bind = (s) => (only ? s.bind(from, only) : s.bind(from));
  const [sites, daily, files, pages, countries, runs] = await Promise.all([
    (only ? env.DB.prepare("SELECT * FROM usedby_sites WHERE key = ?").bind(only) : env.DB.prepare("SELECT * FROM usedby_sites")).all(),
    bind(env.DB.prepare(`SELECT key, day, SUM(n) AS n FROM usedby_daily WHERE day >= ?${where} GROUP BY key, day`)).all(),
    bind(env.DB.prepare(`SELECT key, file, SUM(n) AS n FROM usedby_daily WHERE day >= ?${where} GROUP BY key, file`)).all(),
    bind(env.DB.prepare(`SELECT key, page, SUM(n) AS n, MIN(day) AS first, MAX(day) AS last FROM usedby_page_day WHERE day >= ?${where} GROUP BY key, page`)).all(),
    bind(env.DB.prepare(`SELECT key, country, SUM(n) AS n FROM usedby_country WHERE day >= ?${where} GROUP BY key, country`)).all(),
    env.DB.prepare("SELECT job, at, note FROM usedby_runs WHERE job NOT LIKE 'cf:%' OR job = (SELECT MAX(job) FROM usedby_runs WHERE job LIKE 'cf:%')").all(),
  ]);
  const by = (list) => { const m = new Map(); for (const r of list.results) (m.get(r.key) || m.set(r.key, []).get(r.key)).push(r); return m; };
  const D = by(daily), F = by(files), P = by(pages), C = by(countries);
  return {
    generated: new Date().toISOString(), from, to: today(),
    runs: Object.fromEntries(runs.results.map((r) => [r.job.startsWith("cf:") ? "cf" : r.job, { at: r.at, note: r.note, day: r.job.startsWith("cf:") ? r.job.slice(3) : undefined }])),
    sites: sites.results.map((s) => {
      const days = (D.get(s.key) || []).map((r) => ({ d: r.day, n: r.n })).sort((a, b) => (a.d < b.d ? -1 : 1));
      return {
        ...s, sources: s.sources ? s.sources.split(",") : [], found: s.found ? s.found.split(",") : [], found_files: s.found_files ? s.found_files.split(",") : [],
        hidden: !!s.hidden, archived: !!s.archived, where: s.files,
        total: days.reduce((t, x) => t + x.n, 0), days,
        files: top((F.get(s.key) || []).map((r) => ({ k: r.file, n: r.n })), 30),
        pages: top((P.get(s.key) || []).map((r) => ({ k: r.page, n: r.n, first: r.first, last: r.last })), 30),
        countries: top((C.get(s.key) || []).map((r) => ({ k: r.country, n: r.n })), 20),
      };
    }),
  };
}

// Made-up fetches to go with them: two sites busy now, one that is new today.
function sampleLive() {
  const s = Math.floor(Date.now() / 1000), day = s % 86400;
  return [
    { key: "tracuu-nganhang-demo.app", n: 40 + Math.floor(day / 7), t: s - (s % 7), files: ["/logos/banks/vcb.png"] },
    { key: "banhmi-cuatui-demo.vn", n: 5 + Math.floor(day / 40), t: s - (s % 40), files: ["/logos/brands/momo.png"] },
    { key: "trang-moi-demo.vn", n: 1 + Math.floor(day / 600), t: s - (s % 600), files: ["/logos/brands/zalopay.png", "/logos/brands/momo.png"] },
  ];
}
// Made-up sites for `wrangler dev` (STATS_DEV=1 and empty tables). The names are invented.
function sampleReport() {
  const end = dayBefore(today());
  const series = (start, base, grow) => Array.from({ length: KEEP_DAYS }, (_, i) => ({ d: dayBefore(end, KEEP_DAYS - 1 - i), n: i < start ? 0 : Math.round(base + (i - start) * grow + ((i * 7) % 5)) })).filter((x) => x.n);
  const site = (key, o) => {
    const days = o.days || [];
    return {
      key, kind: key.startsWith("github:") ? "repo" : "site", sources: o.sources, first_seen: o.first || days[0]?.d || end, last_seen: o.last || days.at(-1)?.d || end,
      link: key.startsWith("github:") ? `https://github.com/${key.slice(7)}` : `https://${key}/`, title: o.title || "", description: o.description || "", icon: "", lang: o.lang || "",
      generator: "", final_url: "", found: o.found || [], found_files: o.found_files || [], homepage: o.homepage || "", repo: o.repo || "", version: o.version || "", where: o.files || "",
      stars: o.stars ?? null, language: o.language || "", pushed_at: o.pushed || null, owner_type: o.owner || "", archived: false,
      checked_at: o.checked === false ? null : new Date().toISOString(), check_status: o.status ?? 200, hidden: !!o.hidden, note: "",
      total: days.reduce((t, x) => t + x.n, 0), days,
      files: o.fileRows || [], pages: o.pages || [], countries: o.countries || [],
    };
  };
  const sites = [
    site("tracuu-nganhang-demo.app", { sources: ["embed"], title: "Tra cứu ngân hàng", description: "Tra mã ngân hàng và chi nhánh", lang: "vi", days: series(8, 40, 5), found: ["vnlogos.com"], found_files: ["/logos/banks/vcb.png", "/logos/banks/tcb.png"],
      fileRows: [{ k: "/logos/banks/vcb.png", n: 1120 }, { k: "/logos/banks/tcb.png", n: 860 }, { k: "/logos/banks/mb.png", n: 540 }], pages: [{ k: "tracuu-nganhang-demo.app/", n: 1800, first: end, last: end }, { k: "tracuu-nganhang-demo.app/ngan-hang/vcb", n: 420, first: end, last: end }], countries: [{ k: "VN", n: 2400 }, { k: "SG", n: 60 }] }),
    site("banhmi-cuatui-demo.vn", { sources: ["embed"], title: "Bánh mì Của Tui", lang: "vi", days: series(12, 12, 2.5), found: ["jsdelivr"], fileRows: [{ k: "/logos/brands/momo.png", n: 600 }, { k: "/logos/brands/grab.png", n: 300 }], pages: [{ k: "banhmi-cuatui-demo.vn/dat-hang", n: 900, first: end, last: end }], countries: [{ k: "VN", n: 1200 }] }),
    site("github:demo-user/hoc-code", { sources: ["github", "npm"], title: "demo-user/hoc-code", description: "Bài tập React", version: "^0.5.0", files: "package.json", stars: 12, language: "TypeScript", owner: "User", homepage: "https://hoc-code-demo.dev/", pushed: new Date().toISOString(), days: series(20, 5, 3), fileRows: [{ k: "/logos/brands/viettel.png", n: 80 }] }),
    site("hoc-code-demo.dev", { sources: ["embed", "github"], title: "Học code", repo: "github:demo-user/hoc-code", days: series(20, 5, 3), found: ["name"], fileRows: [{ k: "/logos/brands/gs25.png", n: 90 }], countries: [{ k: "VN", n: 300 }] }),
    site("du-an-demo.pages.dev", { sources: ["embed"], days: series(0, 20, -1).slice(0, 18), status: 404, fileRows: [{ k: "/logos/brands/zalopay.png", n: 88 }] }),
    site("github:demo-org/pay-widget", { sources: ["github", "pypi"], title: "demo-org/pay-widget", version: ">=0.4", files: "requirements.txt", stars: 3, language: "Python", owner: "Organization", first: end, last: end, checked: false }),
  ];
  return { generated: new Date().toISOString(), from: dayBefore(today(), KEEP_DAYS), to: end, sample: true, runs: { cf: { at: new Date().toISOString(), day: end, note: "4" }, github: { at: new Date().toISOString(), note: "2" } }, sites };
}
