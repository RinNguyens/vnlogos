// Statement matching for apps that are not in JavaScript: the npm package's own matchBrand() over its
// own data (dist/index.js, built by scripts/build.mjs), loaded on the first call so pages never wait.
//
//   GET  /api/match?q=…&q=…   up to 50 lines, open to every site, no key needed
//   POST /api/match           a JSON array of lines: up to 50 without a key, 1,000 with one
//   /stats/match/             the owner's view: most common misses and use per key (index.js signs in)
//
// A key is sent as `Authorization: Bearer vnl_<id>_<secret>`. Keys are made and revoked by the owner
// with scripts/match-keys.mjs; D1 keeps only their SHA-256 (table api_keys, worker/schema.sql).
// Calls without a key get MATCH_LIMIT per address, calls with one MATCH_KEY_LIMIT per key (wrangler.jsonc).
//
// Each call adds its line count and match count to api_usage (per key and Vietnam day; no key is
// key_id ''). Lines that match nothing go to match_misses, scrubbed first by scrub(): lower case, no
// accents, every run of digits that could be a card, account or phone number replaced by #, and lines
// that look like person-to-person transfers (which carry names) or hold an email address not kept at
// all. Nothing else about the caller is written: no address, no key on the miss, no time of day.

const ZONE = "vnlogos.com";
const SITE = `https://${ZONE}/`;
export const MAX_PUBLIC = 50;
export const MAX_KEYED = 1000;
const MAX_CHARS = 200; // per line; longer lines are cut
const MAX_BODY = 512 * 1024;
const MAX_MISSES = 200; // distinct misses written per call
const KEY_TTL = 60e3; // a key looked up in D1 is trusted this long, so a revoke takes up to a minute
const KEY = /^vnl_([a-z0-9]{8})_([A-Za-z0-9_-]{32,64})$/;

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST",
  "access-control-allow-headers": "authorization, content-type",
};
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" };

let core;
const load = async () => (core ??= await import("../dist/index.js"));

/** The day in Vietnam (UTC+7), "2026-12-12". */
export const vnDay = (ms = Date.now()) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);

// ---------- Keys ----------

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
export const hashKey = async (key) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key)));

/** A new key: { id, key, hash }. Only the hash goes into D1; the key is shown to the owner once. */
export async function newKey() {
  const abc = "abcdefghijklmnopqrstuvwxyz0123456789";
  const id = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => abc[b % 36]).join("");
  const secret = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(30)))).replace(/\+/g, "-").replace(/\//g, "_");
  const key = `vnl_${id}_${secret}`;
  return { id, key, hash: await hashKey(key) };
}

const known = new Map(); // hash → { id, until }
/** The key's id, null for no key, or false for a key that is wrong, unknown or revoked. Also used by address.js. */
export async function keyOf(req, env) {
  const auth = req.headers.get("authorization");
  if (!auth) return null;
  const key = auth.replace(/^Bearer\s+/i, "").trim();
  if (!KEY.test(key) || !env.DB) return false;
  const hash = await hashKey(key);
  const hit = known.get(hash);
  if (hit && hit.until > Date.now()) return hit.id;
  const row = await env.DB.prepare("SELECT id FROM api_keys WHERE hash = ? AND revoked IS NULL").bind(hash).first();
  if (!row) { known.delete(hash); return false; }
  if (known.size > 1000) known.clear();
  known.set(hash, { id: row.id, until: Date.now() + KEY_TTL });
  return row.id;
}

// ---------- Scrubbing misses ----------

// Words that mark a bank transfer between people ("NGUYEN VAN A chuyen tien", "CK cho B"): such lines
// carry names, so they are never kept.
const TRANSFER = new Set(["chuyen", "ck", "ibft", "mbvcb", "transfer", "trf", "gui"]);

/**
 * The text kept for a line that matched nothing, or null when it is not kept.
 * "POS 4111 1111 1111 1111 Phở Thìn" → "pos # pho thin". A word, or a run of number words next to
 * each other, holding four digits or more loses every digit; letters stay.
 */
export function scrub(text, tokens) {
  const raw = String(text ?? "");
  if (raw.includes("@")) return null;
  const words = tokens(raw);
  if (words.some((w) => TRANSFER.has(w))) return null;
  const out = [];
  let run = [];
  const flush = () => {
    if (run.join("").length >= 4) out.push("#");
    else out.push(...run);
    run = [];
  };
  for (const w of words) {
    if (/^\d+$/.test(w)) { run.push(w); continue; }
    flush();
    out.push((w.match(/\d/g) || []).length >= 4 ? w.replace(/\d+/g, "#") : w);
  }
  flush();
  const kept = out.filter((w, i) => !(w === "#" && out[i - 1] === "#"));
  if (!kept.some((w) => /\p{L}{2}/u.test(w))) return null;
  return kept.join(" ").slice(0, 100).trim();
}

// ---------- The API ----------

export async function matchRoutes(req, env, ctx, url) {
  const reply = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
    status, headers: { ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...CORS, "access-control-max-age": "86400" } });
  const post = req.method === "POST";
  if (!post && req.method !== "GET" && req.method !== "HEAD") return reply({ error: "GET or POST" }, 405, { allow: "GET, HEAD, POST, OPTIONS" });

  const id = await keyOf(req, env);
  if (id === false) return reply({ error: "Unknown or revoked API key" }, 401, { "www-authenticate": 'Bearer realm="vnlogos"' });
  const limiter = id ? env.MATCH_KEY_LIMIT : env.MATCH_LIMIT;
  const who = id || req.headers.get("cf-connecting-ip") || "local";
  if (limiter && !(await limiter.limit({ key: who })).success) {
    return reply({ error: id ? "Too many calls for this key. Try again in a minute." : "Too many calls from this address. Try again in a minute, or ask for an API key." }, 429, { "retry-after": "60" });
  }

  const max = post && id ? MAX_KEYED : MAX_PUBLIC;
  let lines;
  if (post) {
    const text = await req.text();
    if (text.length > MAX_BODY) return reply({ error: "Body too large" }, 413);
    try { lines = JSON.parse(text); } catch { return reply({ error: 'Send a JSON array of lines: ["POS GS25 HCM", "GRAB* A-8KZ2QW3"]' }, 400); }
    if (!Array.isArray(lines)) return reply({ error: 'Send a JSON array of lines: ["POS GS25 HCM", "GRAB* A-8KZ2QW3"]' }, 400);
    const bad = lines.findIndex((x) => typeof x !== "string");
    if (bad >= 0) return reply({ error: `Line ${bad} is not a string` }, 400);
  } else {
    lines = url.searchParams.getAll("q");
  }
  lines = lines.map((q) => q.slice(0, MAX_CHARS));
  if (!lines.length) return reply({ error: post ? "The array is empty" : "Give one or more q: /api/match?q=POS%20GS25%20HCM" }, 400);
  if (lines.length > max) {
    const more = post && !id ? `; ${MAX_KEYED} with an API key` : !post ? `; POST a JSON array for more` : "";
    return reply({ error: `At most ${max} lines at once${more}` }, 400);
  }

  const { matchBrand, tokens } = await load();
  const results = lines.map((q) => {
    const b = matchBrand(q);
    return {
      q,
      brand: b ? {
        id: b.id, name: b.name, category: b.category, background: b.background, foreground: b.foreground,
        logo: `${SITE}logos/${b.logo.file}`, page: `${SITE}logo/${b.id}/`,
      } : null,
    };
  });
  if (env.DB && req.method !== "HEAD") ctx.waitUntil(record(env, id || "", results, tokens).catch((e) => console.error("match record", e)));

  // A GET without a key is the same for everyone and changes only with a deploy: browsers keep it a day.
  const cache = !post && !id ? { "cache-control": "public, max-age=86400", vary: "authorization" } : {};
  // One q answers with its result; several, or any POST, with { results } in the same order.
  return reply(!post && lines.length === 1 ? results[0] : { results }, 200, cache);
}

async function record(env, keyId, results, tokens) {
  const day = vnDay();
  const matched = results.filter((r) => r.brand).length;
  const misses = new Map();
  for (const r of results) {
    if (r.brand || misses.size >= MAX_MISSES) continue;
    const t = scrub(r.q, tokens);
    if (t) misses.set(t, (misses.get(t) || 0) + 1);
  }
  const stmts = [
    env.DB.prepare(`INSERT INTO api_usage (key_id, day, calls, lines, matched) VALUES (?, ?, 1, ?, ?)
      ON CONFLICT (key_id, day) DO UPDATE SET calls = calls + 1, lines = lines + excluded.lines, matched = matched + excluded.matched`)
      .bind(keyId, day, results.length, matched),
    ...[...misses].map(([text, n]) => env.DB.prepare(`INSERT INTO match_misses (text, n, first_day, last_day) VALUES (?, ?, ?, ?)
      ON CONFLICT (text) DO UPDATE SET n = n + excluded.n, last_day = excluded.last_day`).bind(text, n, day, day)),
  ];
  await env.DB.batch(stmts);
}

// ---------- The owner's view ----------
// /stats/match/: the 200 most common misses (with the brand each matches now, after new aliases are
// deployed) and the lines per key per day. index.js hands it out only after the /stats/ sign-in.
// ?format=json gives the same numbers. A POST from the page itself forgets misses.

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => Number(n || 0).toLocaleString("en-US");

export async function matchAdmin(req, env, url) {
  if (!env.DB) return new Response("No database (binding DB)", { status: 503, headers: PRIVATE });
  if (req.method === "POST") {
    // Only a form on this site. The page is sent with no-referrer, so browsers post it with Origin: null;
    // Sec-Fetch-Site, which a page cannot set, says it came from the same origin.
    const same = req.headers.get("origin") === url.origin || req.headers.get("sec-fetch-site") === "same-origin";
    if (!same) return new Response("Forbidden", { status: 403, headers: PRIVATE });
    const form = await req.formData().catch(() => null);
    const action = String(form?.get("action") || "");
    if (action === "forget") {
      await env.DB.prepare("DELETE FROM match_misses WHERE text = ?").bind(String(form.get("text") || "")).run();
    } else if (action === "clear-matched") {
      const { matchBrand } = await load();
      const all = (await env.DB.prepare("SELECT text FROM match_misses").all()).results;
      const gone = all.filter((m) => matchBrand(m.text));
      if (gone.length) await env.DB.batch(gone.map((m) => env.DB.prepare("DELETE FROM match_misses WHERE text = ?").bind(m.text)));
    } else return new Response("Unknown action", { status: 400, headers: PRIVATE });
    return new Response(null, { status: 303, headers: { ...PRIVATE, location: `${url.origin}/stats/match/` } });
  }
  if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: PRIVATE });

  const data = await adminData(env);
  if (url.searchParams.get("format") === "json") return new Response(JSON.stringify(data), { headers: { ...PRIVATE, "content-type": "application/json" } });
  return new Response(adminPage(data), { headers: { ...PRIVATE, "content-type": "text/html; charset=utf-8" } });
}

async function adminData(env) {
  const { matchBrand } = await load();
  const today = vnDay(), d7 = vnDay(Date.now() - 6 * 864e5), d30 = vnDay(Date.now() - 29 * 864e5), d14 = vnDay(Date.now() - 13 * 864e5);
  const [misses, totals, keys, daily, address] = await Promise.all([
    env.DB.prepare("SELECT text, n, first_day, last_day FROM match_misses ORDER BY n DESC, last_day DESC LIMIT 200").all(),
    env.DB.prepare("SELECT COUNT(*) AS kinds, COALESCE(SUM(n), 0) AS lines FROM match_misses").first(),
    env.DB.prepare(`SELECT k.id, k.name, k.note, k.created, k.revoked,
        COALESCE(SUM(CASE WHEN u.day = ?1 THEN u.lines END), 0) AS today,
        COALESCE(SUM(CASE WHEN u.day >= ?2 THEN u.lines END), 0) AS week,
        COALESCE(SUM(CASE WHEN u.day >= ?3 THEN u.lines END), 0) AS month,
        COALESCE(SUM(CASE WHEN u.day >= ?3 THEN u.matched END), 0) AS month_matched
      FROM (SELECT id, name, note, created, revoked FROM api_keys UNION ALL SELECT '', '(không key)', 'GET và POST không có key', '', NULL) k
      LEFT JOIN api_usage u ON u.key_id = k.id
      GROUP BY k.id ORDER BY k.revoked IS NOT NULL, month DESC, k.created`).bind(today, d7, d30).all(),
    env.DB.prepare("SELECT key_id, day, calls, lines, matched FROM api_usage WHERE day >= ? AND key_id NOT LIKE 'address:%' ORDER BY day DESC, lines DESC").bind(d14).all(),
    // /api/address (address.js) counts under "address:<key id>", "address:" without a key.
    env.DB.prepare(`SELECT substr(key_id, 9) AS key_id,
        COALESCE(SUM(CASE WHEN day = ?1 THEN calls END), 0) AS today,
        COALESCE(SUM(CASE WHEN day >= ?2 THEN calls END), 0) AS week,
        COALESCE(SUM(calls), 0) AS month,
        COALESCE(SUM(matched), 0) AS month_found
      FROM api_usage WHERE key_id LIKE 'address:%' AND day >= ?3
      GROUP BY key_id ORDER BY month DESC`).bind(today, d7, d30).all(),
  ]);
  return {
    today,
    misses: { kinds: totals?.kinds || 0, lines: totals?.lines || 0, top: misses.results.map((m) => ({ ...m, now: matchBrand(m.text)?.id || null })) },
    keys: keys.results,
    daily: daily.results,
    address: address.results,
  };
}

function adminPage({ today, misses, keys, daily, address }) {
  const name = new Map(keys.map((k) => [k.id, k.id ? `${k.name} (${k.id})` : k.name]));
  const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : "–");
  const forget = (text) => `<form method="post"><input type="hidden" name="action" value="forget"><input type="hidden" name="text" value="${esc(text)}"><button title="Bỏ dòng này khỏi danh sách">Bỏ</button></form>`;
  return `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Khớp sao kê · vnlogos</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;max-width:1000px;margin:40px auto;padding:0 16px;background:#000;color:#f2f2f2}
a{color:inherit}h1{font-size:20px}h2{font-size:16px;margin-top:36px}
table{border-collapse:collapse;width:100%}th,td{padding:5px 8px;border-bottom:1px solid #262626;text-align:left;vertical-align:top}
th{font-weight:600;color:#a3a3a3}td.n{text-align:right;font-variant-numeric:tabular-nums}code{font:13px ui-monospace,monospace}
.dim{color:#8a8a8a}button{font:inherit;background:#171717;color:inherit;border:1px solid #333;border-radius:6px;padding:2px 10px;cursor:pointer}
form{margin:0;display:inline}.off{opacity:.5}
</style>
<p class="dim"><a href="/stats/">← Thống kê</a> · hôm nay ${esc(today)} (giờ Việt Nam) · <a href="?format=json">JSON</a></p>
<h1>Khớp sao kê</h1>

<h2>Theo key, số dòng</h2>
<table><tr><th>Key</th><th>Tạo</th><th class="n">Hôm nay</th><th class="n">7 ngày</th><th class="n">30 ngày</th><th class="n">Khớp (30 ngày)</th></tr>
${keys.map((k) => `<tr${k.revoked ? ' class="off"' : ""}><td>${esc(k.name)}${k.id ? ` <code class="dim">${esc(k.id)}</code>` : ""}${k.revoked ? ` <span class="dim">· thu hồi ${esc(k.revoked.slice(0, 10))}</span>` : ""}${k.note ? `<br><span class="dim">${esc(k.note)}</span>` : ""}</td><td class="dim">${esc((k.created || "").slice(0, 10))}</td><td class="n">${fmt(k.today)}</td><td class="n">${fmt(k.week)}</td><td class="n">${fmt(k.month)}</td><td class="n">${pct(k.month_matched, k.month)}</td></tr>`).join("\n")}
</table>

<h2>14 ngày gần nhất</h2>
${daily.length ? `<table><tr><th>Ngày</th><th>Key</th><th class="n">Lượt gọi</th><th class="n">Dòng</th><th class="n">Khớp</th></tr>
${daily.map((d) => `<tr><td>${esc(d.day)}</td><td>${esc(name.get(d.key_id) || d.key_id)}</td><td class="n">${fmt(d.calls)}</td><td class="n">${fmt(d.lines)}</td><td class="n">${pct(d.matched, d.lines)}</td></tr>`).join("\n")}
</table>` : `<p class="dim">Chưa có lượt gọi nào.</p>`}

<h2>Địa chỉ (/api/address), lượt gọi</h2>
${address.length ? `<table><tr><th>Key</th><th class="n">Hôm nay</th><th class="n">7 ngày</th><th class="n">30 ngày</th><th class="n">Có kết quả (30 ngày)</th></tr>
${address.map((r) => `<tr><td>${esc(name.get(r.key_id) || r.key_id)}</td><td class="n">${fmt(r.today)}</td><td class="n">${fmt(r.week)}</td><td class="n">${fmt(r.month)}</td><td class="n">${pct(r.month_found, r.month)}</td></tr>`).join("\n")}
</table>` : `<p class="dim">Chưa có lượt gọi nào.</p>`}

<h2>Dòng không khớp</h2>
<p class="dim">${fmt(misses.kinds)} dòng khác nhau, ${fmt(misses.lines)} lượt. Đã bỏ chữ số dài (thẻ, tài khoản, số điện thoại) thành #. Thêm alias vào <code>data/brands.json</code>, deploy, rồi
<form method="post"><input type="hidden" name="action" value="clear-matched"><button>Xoá những dòng giờ đã khớp</button></form></p>
${misses.top.length ? `<table><tr><th>Dòng</th><th class="n">Lượt</th><th>Lần đầu</th><th>Lần cuối</th><th>Giờ khớp</th><th></th></tr>
${misses.top.map((m) => `<tr><td><code>${esc(m.text)}</code></td><td class="n">${fmt(m.n)}</td><td class="dim">${esc(m.first_day)}</td><td class="dim">${esc(m.last_day)}</td><td>${m.now ? `<a href="/logo/${esc(m.now)}/">${esc(m.now)}</a>` : ""}</td><td>${forget(m.text)}</td></tr>`).join("\n")}
</table>` : `<p class="dim">Chưa có dòng nào.</p>`}
`;
}
