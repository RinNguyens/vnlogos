// Tests for the Worker (worker/index.js, worker/sponsor.js, worker/commission.js, worker/match.js,
// worker/address.js, worker/orders-admin.js): sponsor-card orders with the buyer's name and email,
// payments confirmed by the owner on /stats/orders/, the card form, slots, the owner's turn-off link, hand-drawn sets from /commission/ (closed, open, full, paid), the /stats sign-in and /e counter, and
// /api/match with its keys, batches, limits, usage, scrubbed misses and the owner's /stats/match/ view,
// /api/address with its search, lists, ward, check, strict input, CORS, limits, use per key and edge
// cache, /api/open.json, the public numbers of /open/ (shape, caching, and that nothing private comes out),
// orders paid on Polar (worker/polar.js: the checkout, its webhook, and the way back to the order page),
// and /strip.svg (worker/strip.js), the payment strip as one image: its logos inside it, the checks on
// every parameter, escaping and caching; and /r/<name>.json, shadcn registry items read from their shard
// (worker/registry-shards.js); and /og/<kind>/<id>.png, share cards read from their pack (worker/og-packs.js),
// and /svg/{banks,brands}/<id>.svg from theirs (worker/svg-packs.js); and the pages in ko, ja, zh, fr and hi
// from theirs (worker/page-packs.js); and searches that found no logo (worker/searches.js).
// Run: npm run test:worker (Node 22.18 or later: it uses node:sqlite, module.registerHooks, and runs
// web/src/lib/strip-core.ts as is, with Node's type stripping).
//
// Nothing here talks to Cloudflare. The bindings are small stand-ins: D1 is an in-memory SQLite
// database loaded with worker/schema.sql, so every SQL statement in the Worker really runs; R2,
// the assets, mail, the rate limiter, minkview and the edge cache only record what they are given.
// The clock is fixed, so the launch offer's dates don't decide whether the tests pass.

import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { DatabaseSync } from "node:sqlite";

// The Worker imports sponsor-offer.json the way wrangler bundles it (no import attribute).
registerHooks({
  load(url, context, next) {
    if (!url.endsWith(".json")) return next(url, context);
    return { format: "module", shortCircuit: true, source: `export default ${readFileSync(new URL(url), "utf8")}` };
  },
});

const root = new URL("../", import.meta.url);
const offer = JSON.parse(readFileSync(new URL("web/src/content/sponsor-offer.json", root), "utf8"));
const schema = readFileSync(new URL("worker/schema.sql", root), "utf8");
const { sponsorRoutes, sponsorTerms } = await import(new URL("worker/sponsor.js", root));
const { giftsCron } = await import(new URL("worker/gifts.js", root));
const { default: worker, liveShape, movedPage, slashRedirect } = await import(new URL("worker/index.js", root));
const { searchesCron } = await import(new URL("worker/searches.js", root));
const { cleanSearch } = await import(new URL("web/src/lib/search-text.ts", root));
const { shardKey, SHARD_DIR } = await import(new URL("worker/registry-shards.js", root));
const { packCards, PACK_DIR } = await import(new URL("worker/og-packs.js", root));
const { packSvgs, SVG_DIR } = await import(new URL("worker/svg-packs.js", root));
const { packPages, PACKED_LANGS, PAGE_DIR } = await import(new URL("worker/page-packs.js", root));

const SITE = "https://vnlogos.com";
const SECRET = "test-order-secret";
const LOGO = "/logos/banks/vcb.png";
const DAY = 864e5;
// Noon in Vietnam on a day when no launch offer runs.
const QUIET = Date.parse("2030-03-10T05:00:00Z");

// ---------- Stand-ins for the bindings ----------

function d1() {
  const db = new DatabaseSync(":memory:");
  db.exec(schema);
  // Each call waits its turn the way a round trip to D1 does, so requests running at once interleave.
  const trip = () => new Promise((r) => setImmediate(r));
  // run() gives the rows of a RETURNING statement, as D1's does.
  const exec = (sql, args) => {
    const s = db.prepare(sql);
    if (/\bRETURNING\b/i.test(sql)) { const results = s.all(...args); return { results, meta: { changes: results.length } }; }
    return { results: [], meta: { changes: Number(s.run(...args).changes) } };
  };
  const stmt = (sql, args = []) => ({
    sql, args,
    bind: (...a) => stmt(sql, a),
    first: async () => { await trip(); return db.prepare(sql).get(...args) ?? null; },
    all: async () => { await trip(); return { results: db.prepare(sql).all(...args) }; },
    run: async () => { await trip(); return exec(sql, args); },
  });
  // D1 runs a batch as one transaction: all of it, or (on an error) none of it, with nothing else in between.
  const batch = async (list) => {
    await trip();
    db.exec("BEGIN");
    try {
      const out = list.map((s) => exec(s.sql, s.args));
      db.exec("COMMIT");
      return out;
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  };
  return { prepare: (sql) => stmt(sql), batch, raw: db };
}

const edge = new Map();
globalThis.caches = {
  default: {
    match: async (req) => edge.get(req.url)?.clone(),
    put: async (req, res) => void edge.set(req.url, res),
    delete: async (req) => edge.delete(req.url),
  },
};

function fresh(extra = {}) {
  edge.clear();
  mock.timers.reset();
  mock.timers.enable({ apis: ["Date"], now: QUIET });
  const env = {
    DB: d1(),
    ORDER_SECRET: SECRET,
    NOTIFY_EMAIL: "owner@example.com",
    mails: [], uploads: [], files: new Map(), visits: [], revenue: [], points: [],
    EMAIL: { send: async (m) => void env.mails.push(m) },
    ART: {
      put: async (key, bytes, opts) => { env.uploads.push({ key, size: bytes.byteLength, opts }); env.files.set(key, bytes); },
      get: async (key) => (key.startsWith("premium/heritage/release/") ? { body: `zip:${key}`, size: 7 } : env.files.has(key) ? { body: env.files.get(key) } : null),
      delete: async (key) => void env.files.delete(key),
    },
    ASSETS: { fetch: async (req) => new Response(new URL(req.url).pathname === LOGO || new URL(req.url).pathname.startsWith("/stats/") ? "file" : "none", { status: new URL(req.url).pathname === LOGO || new URL(req.url).pathname.startsWith("/stats/") ? 200 : 404 }) },
    ORDER_LIMIT: { limit: async () => ({ success: true }) },
    MINKVIEW: { identify: async (...a) => void env.visits.push(a), payment: async (p) => void env.revenue.push(p) },
    EVENTS: { writeDataPoint: (p) => void env.points.push(p) },
    ...extra,
  };
  return env;
}

/** One request to the sponsor routes; waits for the work the Worker left for after the reply. */
async function call(env, path, init = {}) {
  const later = [];
  const req = new Request(SITE + path, init);
  const res = await sponsorRoutes(req, env, { waitUntil: (p) => later.push(p) }, new URL(req.url));
  await Promise.all(later);
  return res;
}
const post = (env, path, body, headers = {}) =>
  call(env, path, { method: "POST", headers: { origin: SITE, ...(typeof body === "string" ? { "content-type": "application/json" } : {}), ...headers }, body });

const BUYER = { name: "Nguyễn Thị Mua", email: "mua@example.com" };
async function newOrder(env, body = {}) {
  const res = await post(env, "/api/sponsor/order", JSON.stringify({ lang: "vi", ...BUYER, ...body }));
  return { res, order: await res.json() };
}

/** The owner pressing "Đã nhận tiền" for one order on /stats/orders/ (signed in: STATS_DEV). The page's JSON call. */
async function pay(env, order) {
  const later = [];
  const req = new Request(`${SITE}/stats/orders/api`, { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ action: "paid", codes: [order.code] }) });
  const res = await worker.fetch(req, { ...env, STATS_DEV: "1" }, { waitUntil: (p) => later.push(p) });
  await Promise.all(later);
  assert.equal(res.status, 200);
  return (await res.json()).results[0];
}
/** What the page says after a press: ["ok", …the order's notes ("over", "lapsed", …)] or ["gone"]. */
const after = (r) => (r.ok ? ["ok", ...r.notes] : ["gone"]);

function card(order, fields = {}) {
  const f = new FormData();
  const all = { code: order.code, t: order.token, name: "Công ty Thử", url: "https://example.com", tagline: "Một dòng giới thiệu", email: "buyer@example.com", logo: LOGO, ...fields };
  for (const [k, v] of Object.entries(all)) if (v != null) f.set(k, v);
  return f;
}
const submit = (env, order, fields) => post(env, "/api/sponsor/submit", card(order, fields));

/** An order that is paid, ready for its card. */
async function paidOrder(env, body) {
  const { order } = await newOrder(env, body);
  await pay(env, order);
  return order;
}
const running = async (env) => (await call(env, "/api/sponsors")).json();
const row = (env, table, code) => env.DB.raw.prepare(`SELECT * FROM ${table} WHERE code = ?`).get(code);
const vnDay = (ms = Date.now()) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);

// ---------- Orders ----------

test("order: a payment code, the price and a VietQR for it", async () => {
  const env = fresh();
  const { res, order } = await newOrder(env);
  assert.equal(res.status, 200);
  assert.match(order.code, new RegExp(`^${offer.prefix}\\d{6}$`));
  assert.match(order.token, /^[0-9a-f]{32}$/);
  assert.equal(order.amount, offer.card.vnd);
  assert.equal(order.days, offer.card.days);
  assert.equal(order.status, "pending");
  const qr = new URL(order.qr);
  assert.equal(qr.searchParams.get("addInfo"), order.code);
  assert.equal(qr.searchParams.get("amount"), String(offer.card.vnd));
  assert.match(qr.pathname, new RegExp(`-${offer.bank.account}-`));
  assert.equal(row(env, "orders", order.code).lang, "vi");
  assert.equal(env.visits[0][1], order.code, "minkview ties the order to the visit");
});

test("order: only POST, only from the site", async () => {
  const env = fresh();
  assert.equal((await call(env, "/api/sponsor/order")).status, 405);
  assert.equal((await post(env, "/api/sponsor/order", "{}", { origin: "https://evil.example" })).status, 403);
  assert.equal((await post(env, "/api/sponsor/order", "{}", { origin: "http://localhost:3000" })).status, 403, "localhost only with SPONSOR_DEV");
  assert.equal((await post(fresh({ SPONSOR_DEV: "1" }), "/api/sponsor/order", JSON.stringify(BUYER), { origin: "http://localhost:3000" })).status, 200);
});

test("order: the rate limit answers 429", async () => {
  const env = fresh({ ORDER_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal((await newOrder(env)).res.status, 429);
});

test("order: the launch code works on its days only", { skip: !offer.promo }, async () => {
  const env = fresh();
  assert.equal((await newOrder(env, { promo: offer.promo.code })).res.status, 400, "outside its dates");
  mock.timers.setTime(Date.parse(`${offer.promo.from}T05:00:00Z`));
  const { order } = await newOrder(env, { promo: ` ${offer.promo.code.toLowerCase()} ` });
  assert.equal(order.days, offer.promo.days);
  assert.equal(order.promo, offer.promo.code);
  assert.equal(order.amount, offer.card.vnd, "same price, more days");
  assert.equal((await newOrder(env, { promo: "NOPE" })).res.status, 400);
  mock.timers.setTime(Date.parse(`${offer.promo.to}T05:00:00Z`) + DAY);
  assert.equal((await newOrder(env, { promo: offer.promo.code })).res.status, 400, "the day after it ends");
});

// ---------- Gifts: a lower price and more days while an event runs ----------

const dated = offer.gifts.filter((g) => g.from), sprung = offer.gifts.filter((g) => g.since);
const noon = (day) => Date.parse(`${day}T05:00:00Z`);

test("gifts: every one is cheaper than a card, runs at least as long, and has its own code", () => {
  assert.equal(new Set([...offer.gifts.map((g) => g.code), offer.promo?.code]).size, offer.gifts.length + (offer.promo ? 1 : 0));
  for (const g of offer.gifts) {
    assert.ok(g.vnd < offer.card.vnd && g.usd < offer.card.usd && g.days >= offer.card.days, g.id);
    assert.ok(Math.abs(g.vnd / offer.card.vnd - g.usd / offer.card.usd) < 0.02, `${g.id}: the same cut in both currencies`);
    assert.ok(g.from ? g.from <= g.to : g.run > 0, g.id);
  }
});

test("gifts: a dated one is announced and sets the price on its days only", async () => {
  for (const g of dated) {
    const env = fresh();
    assert.deepEqual((await running(env)).gifts, [], "a quiet day");
    for (const day of [g.from, g.to]) {
      edge.clear();
      mock.timers.setTime(noon(day));
      assert.deepEqual((await running(env)).gifts, [{ id: g.id, from: g.from, to: g.to }]);
      const { order } = await newOrder(env, { promo: ` ${g.code.toLowerCase()} ` });
      assert.deepEqual([order.amount, order.days, order.promo], [g.vnd, g.days, g.code]);
      assert.match(order.qr, new RegExp(`amount=${g.vnd}\\b`), "the QR asks for the lower price");
      assert.equal(row(env, "orders", order.code).amount, g.vnd);
      assert.equal((await newOrder(env)).order.amount, offer.card.vnd, "no code, no gift");
    }
    edge.clear();
    mock.timers.setTime(noon(g.to) + DAY);
    assert.equal((await newOrder(env, { promo: g.code })).res.status, 400, "the day after");
    assert.deepEqual((await running(env)).gifts, []);
  }
});

test("gifts: the 500th star and 1.0 on npm start theirs, once, from the day they are seen", async () => {
  const env = fresh();
  env.DB.raw.exec("DROP TABLE gift_days");
  assert.deepEqual((await running(env)).gifts, [], "no table before the first cron run");
  const [stars, v1] = sprung;
  const npm = { up: false };
  const real = globalThis.fetch;
  globalThis.fetch = async (u) => { assert.equal(String(u), "https://registry.npmjs.org/vnlogos/1.0.0"); return npm.up ? Response.json({ version: "1.0.0" }) : new Response("", { status: 404 }); };
  try {
    assert.deepEqual(await giftsCron(env, async () => 499), []);
    assert.equal((await newOrder(env, { promo: stars.code })).res.status, 400, "not yet");
    assert.deepEqual(await giftsCron(env, async () => 500), [stars.id]);
    edge.clear();
    assert.deepEqual((await running(env)).gifts, [{ id: stars.id, from: vnDay(), to: vnDay(Date.now() + 6 * DAY) }]);
    const { order } = await newOrder(env, { promo: stars.code });
    assert.deepEqual([order.amount, order.days], [stars.vnd, stars.days]);
    const first = vnDay();
    mock.timers.setTime(Date.now() + 2 * DAY);
    npm.up = true;
    assert.deepEqual(await giftsCron(env, async () => 480), [v1.id], "a star taken back changes nothing");
    edge.clear();
    assert.deepEqual((await running(env)).gifts.map((g) => [g.id, g.from]), [[stars.id, first], [v1.id, vnDay()]], "both, the lower price first");
    assert.deepEqual(await giftsCron(env, async () => { throw new Error("asked again"); }), [], "nothing left to look for");
    mock.timers.setTime(Date.now() + 5 * DAY);
    assert.equal((await newOrder(env, { promo: stars.code })).res.status, 400, "seven days, then over");
    assert.equal((await newOrder(env, { promo: v1.code })).order.amount, v1.vnd);
  } finally { globalThis.fetch = real; }
});

test("gifts: unpaid for 72 hours the order ends, and a transfer already sent still gets what was ordered", async () => {
  const env = fresh();
  const g = dated[0];
  mock.timers.setTime(noon(g.to));
  const { order } = await newOrder(env, { promo: g.code });
  const terms = () => sponsorTerms(row(env, "orders", order.code));
  assert.equal(terms().ended, false);
  assert.ok(terms().promoUntil);
  mock.timers.setTime(Date.now() + 73 * 3600e3);
  assert.deepEqual([terms().ended, terms().lapsed, terms().days, terms().promo], [true, false, g.days, g.code]);
  assert.deepEqual(after(await pay(env, order)), ["ok"], "nothing lapsed");
  const o = row(env, "orders", order.code);
  assert.deepEqual([o.status, o.paid, o.days, o.promo], ["paid", g.vnd, g.days, g.code]);
  assert.equal(env.revenue.at(-1).amount, g.vnd);
});

test("status: only for the holder of the token", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  const ok = await call(env, `/api/sponsor/status?code=${order.code}&t=${order.token}`);
  assert.equal(ok.status, 200);
  const body = await ok.json();
  assert.equal(body.status, "pending");
  assert.equal(body.sponsor, null);
  assert.equal(body.token, undefined, "the token is never sent back");
  assert.equal((await call(env, `/api/sponsor/status?code=${order.code}&t=${"0".repeat(32)}`)).status, 404);
  assert.equal((await call(env, `/api/sponsor/status?code=${order.code}`)).status, 404);
  assert.equal((await call(env, `/api/sponsor/status?code=${offer.prefix}000000&t=${order.token}`)).status, 404);
});

// ---------- Paying: the owner presses "Đã nhận tiền" ----------

test("order: a launch code holds its extra days for 72 hours; paid later, it is a plain card", { skip: !offer.promo }, async () => {
  const env = fresh();
  mock.timers.setTime(Date.parse(`${offer.promo.to}T05:00:00Z`));
  const { order: kept } = await newOrder(env, { promo: offer.promo.code });
  const { order: late } = await newOrder(env, { promo: offer.promo.code });
  mock.timers.setTime(Date.now() + 71 * 3600e3);
  await pay(env, kept);
  assert.equal(row(env, "orders", kept.code).days, offer.promo.days, "paid in time");
  mock.timers.setTime(Date.now() + 2 * 3600e3);
  const st = await (await call(env, `/api/sponsor/status?code=${late.code}&t=${late.token}`)).json();
  assert.deepEqual([st.days, st.promo], [offer.card.days, null], "the page shows what paying now gets");
  assert.deepEqual(after(await pay(env, late)), ["ok", "lapsed"], "the owner is told the offer lapsed");
  const o = row(env, "orders", late.code);
  assert.deepEqual([o.status, o.days, o.promo], ["paid", offer.card.days, null]);
  assert.equal(env.revenue.at(-1).meta.months, 1);
});

test("order: asks the buyer's name and email, keeps them, and mails the owner where to confirm", async () => {
  const env = fresh();
  for (const [body, error] of [[{ name: "" }, "name"], [{ name: " x " }, "name"], [{ email: "" }, "email"], [{ email: "a@b" }, "email"], [{ email: "a@evil.com,b@x.com" }, "email"]]) {
    const { res, order } = await newOrder(env, body);
    assert.equal(res.status, 400, JSON.stringify(body));
    assert.equal(order.error, error, JSON.stringify(body));
  }
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM orders").get().n, 0);
  const { order } = await newOrder(env, { name: "  Nguyễn\u0000 Thị Mua ", email: " mua@example.com " });
  const o = row(env, "orders", order.code);
  assert.deepEqual([o.name, o.email], ["Nguyễn  Thị Mua", "mua@example.com"]);
  assert.equal(order.name, undefined, "the order's page is not sent the buyer back");
  assert.equal(env.mails.length, 1);
  const m = env.mails[0];
  assert.equal(m.to, "owner@example.com");
  assert.equal(m.replyTo, "mua@example.com");
  assert.match(m.subject, new RegExp(`đơn mới ${order.code}`));
  assert.match(m.text, new RegExp(`/stats/orders/\\?q=${order.code}`));
});

test("paid: the owner's button marks the order paid in full, once", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  assert.equal((await call(env, `/api/sponsor/status?code=${order.code}&t=${order.token}`).then((r) => r.json())).status, "pending");
  assert.deepEqual(after(await pay(env, order)), ["ok"]);
  const o = row(env, "orders", order.code);
  assert.deepEqual([o.status, o.paid], ["paid", offer.card.vnd]);
  assert.ok(o.paid_at);
  assert.equal((await call(env, `/api/sponsor/status?code=${order.code}&t=${order.token}`).then((r) => r.json())).status, "paid", "the buyer's page moves on");
  assert.deepEqual(env.revenue.map((r) => [r.customer, r.amount, r.provider, r.eventId]), [[order.code, offer.card.vnd, "vietqr", `vietqr-${order.code}`]]);
  assert.equal(env.mails.length, 1, "only the new-order mail: the owner pressed it");
  assert.deepEqual(after(await pay(env, order)), ["gone"], "a second press changes nothing");
  assert.deepEqual(after(await pay(env, { code: `${offer.prefix}000000` })), ["gone"], "nor one for an order that isn't there");
  assert.equal(env.revenue.length, 1);
});

test("paid: two presses at once pay the order once", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  const both = await Promise.all([pay(env, order), pay(env, order)]);
  assert.deepEqual(both.map(after).map((x) => x[0]).sort(), ["gone", "ok"]);
  assert.equal(row(env, "orders", order.code).paid, offer.card.vnd);
  assert.equal(env.revenue.length, 1);
});

test("paid: the SePay webhook is gone", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  const res = await call(env, "/hooks/sepay-payment", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: 1, transferType: "in", transferAmount: offer.card.vnd, content: order.code }) });
  assert.equal(res.status, 404);
  assert.equal(row(env, "orders", order.code).status, "pending");
});

test("order: the VietQR image is VietQR's own link to the account, with the amount and the code", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  const qr = new URL(order.qr);
  assert.equal(qr.origin, "https://img.vietqr.io");
  assert.equal(qr.pathname, `/image/${offer.bank.bin}-${offer.bank.account}-compact.png`);
  assert.equal(qr.searchParams.get("addInfo"), order.code);
  assert.equal(qr.searchParams.get("amount"), String(offer.card.vnd));
});

// ---------- The card ----------

test("submit: a library logo puts the card up for the order's days", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  const res = await submit(env, order);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "live");
  assert.equal(body.card.from, vnDay());
  assert.equal(body.card.to, vnDay(Date.now() + (offer.card.days - 1) * DAY));
  const live = await running(env);
  assert.equal(live.sponsors.length, 1);
  assert.equal(live.sponsors[0].name, "Công ty Thử");
  assert.equal(live.sponsors[0].logo, LOGO);
  assert.equal(live.sponsors[0].email, undefined, "the buyer's email stays private");
  assert.equal(live.taken, 1);
  const mail = env.mails.at(-1);
  assert.equal(mail.replyTo, "buyer@example.com");
  assert.match(mail.text, /hooks\/sponsor-off\?id=/);
  const st = await (await call(env, `/api/sponsor/status?code=${order.code}&t=${order.token}`)).json();
  assert.equal(st.sponsor.status, "live");
});

test("submit: the line in Vietnamese and in English, each standing in for the other", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  let res = await submit(env, order, { tagline: "Dịch vụ số bản quyền", tagline_en: "Licensed digital services" });
  assert.deepEqual((await res.json()).card.tagline, { vi: "Dịch vụ số bản quyền", en: "Licensed digital services" });
  assert.deepEqual((await running(env)).sponsors[0].tagline, { vi: "Dịch vụ số bản quyền", en: "Licensed digital services" });
  res = await submit(env, order, { tagline: "Chỉ tiếng Việt", tagline_en: "" });
  assert.deepEqual((await res.json()).card.tagline, { vi: "Chỉ tiếng Việt", en: "Chỉ tiếng Việt" }, "no English line: the Vietnamese one stands in");
  res = await submit(env, order, { tagline: "", tagline_en: "English only" });
  assert.deepEqual((await res.json()).card.tagline, { vi: "English only", en: "English only" });
  assert.equal(row(env, "sponsors", order.code).tagline_en, "English only");
});

test("submit: needs a paid order, the token, and sound details", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  assert.equal((await submit(env, order)).status, 402, "not paid yet");
  await pay(env, order);
  assert.equal((await submit(env, { ...order, token: "f".repeat(32) })).status, 404);
  assert.equal((await post(env, "/api/sponsor/submit", card(order), { origin: "https://evil.example" })).status, 403);
  const refused = async (fields, error) => {
    const res = await submit(env, order, fields);
    assert.equal(res.status, 400, JSON.stringify(fields));
    assert.equal((await res.json()).error, error);
  };
  await refused({ name: "   " }, "name");
  await refused({ url: "javascript:alert(1)" }, "url");
  await refused({ url: "example.com" }, "url");
  await refused({ email: "not-an-email" }, "email");
  await refused({ logo: "/logos/../stats/index.html" }, "logo");
  await refused({ logo: "https://evil.example/x.png" }, "logo");
  await refused({ logo: "/logos/banks/no-such.png" }, "logo");
  await refused({ logo: null }, "nologo");
  assert.equal((await running(env)).sponsors.length, 0);
});

test("submit: long and odd text is trimmed, not stored whole", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  await submit(env, order, { name: `A\u0000B\n${"x".repeat(200)}`, tagline: "y".repeat(500) });
  const s = row(env, "sponsors", order.code);
  assert.equal(s.name.length, 60);
  assert.ok(s.name.startsWith("A B "));
  assert.equal(s.tagline.length, 90);
});

test("submit: a card waiting for its redraw can change its lines without a new file", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  await submit(env, order, { logo: null, file: new File(["<svg/>"], "logo.svg", { type: "image/svg+xml" }) });
  const upload = row(env, "sponsors", order.code).upload;
  const res = await submit(env, order, { logo: null, name: "Tên Mới" });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, "waiting");
  const s = row(env, "sponsors", order.code);
  assert.equal(s.name, "Tên Mới");
  assert.equal(s.status, "waiting");
  assert.equal(s.upload, upload, "the file sent before is still the one to redraw");
  assert.equal(env.uploads.length, 1, "nothing new stored");
  assert.equal(env.mails.at(-1).attachments, undefined);
  assert.match(env.mails.at(-1).text, /sửa thông tin/);
});

test("submit: an uploaded logo waits for the redraw and goes to the owner", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  const file = new File(["<svg/>"], "logo.svg", { type: "image/svg+xml" });
  const res = await submit(env, order, { logo: null, file });
  assert.equal((await res.json()).status, "waiting");
  assert.equal(env.uploads.length, 1);
  assert.match(env.uploads[0].key, new RegExp(`^sponsor-uploads/${order.code}/\\d+\\.svg$`));
  assert.equal(env.mails.at(-1).attachments.length, 1);
  const live = await running(env);
  assert.equal(live.sponsors.length, 0, "not shown yet");
  assert.equal(live.taken, 1, "but it holds its slot");
  // The redrawn logo is in the library: the buyer picks it and the card starts that day.
  mock.timers.setTime(Date.now() + 3 * DAY);
  assert.equal((await (await submit(env, order)).json()).card.from, vnDay());
  assert.equal(row(env, "sponsors", order.code).upload, env.uploads[0].key, "the upload is kept on record");

  const other = await paidOrder(env);
  assert.equal((await (await submit(env, other, { logo: null, file: new File(["MZ"], "a.exe", { type: "application/x-msdownload" }) })).json()).error, "filetype");
  assert.equal((await (await submit(env, other, { logo: null, file: new File([new Uint8Array(5 * 1024 * 1024 + 1)], "big.png", { type: "image/png" }) })).json()).error, "filesize");
});

test("submit: editing a live card keeps its dates", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  const first = (await (await submit(env, order)).json()).card;
  mock.timers.setTime(Date.now() + 5 * DAY);
  const again = (await (await submit(env, order, { name: "Tên Mới", logo: null })).json()).card;
  assert.equal(again.from, first.from);
  assert.equal(again.to, first.to);
  assert.equal(again.logo, LOGO, "the logo stays when none is sent");
  assert.equal((await running(env)).sponsors[0].name, "Tên Mới", "and the list is fresh, not the cached one");
});

// ---------- Slots ----------

test("slots: a paid order holds a slot before its card is filled in", async () => {
  const env = fresh();
  for (let i = 0; i < offer.card.slots; i++) await paidOrder(env);
  assert.equal((await running(env)).taken, offer.card.slots);
  const { res, order } = await newOrder(env);
  assert.equal(res.status, 409);
  assert.equal(order.error, "full");
});

test("slots: unpaid orders hold nothing; a payment past the last slot is flagged to the owner", async () => {
  const env = fresh();
  const open = [];
  for (let i = 0; i <= offer.card.slots; i++) open.push((await newOrder(env)).order); // one more QR than slots
  assert.equal((await running(env)).taken, 0);
  const notes = [];
  for (const o of open) notes.push(after(await pay(env, o)));
  assert.deepEqual(notes, [...Array(offer.card.slots).fill(["ok"]), ["ok", "over"]], "the last one is flagged to refund or queue");
});

test("slots: a card that ended, or was turned off, frees its slot", async () => {
  const env = fresh();
  const orders = [];
  for (let i = 0; i < offer.card.slots; i++) { orders.push(await paidOrder(env)); await submit(env, orders[i]); }
  assert.equal((await newOrder(env)).res.status, 409);
  mock.timers.setTime(Date.now() + (offer.card.days - 1) * DAY);
  assert.equal((await running(env)).sponsors.length, offer.card.slots, "the last day still counts");
  mock.timers.setTime(Date.now() + DAY);
  edge.clear(); // the edge keeps the list for a minute
  const after = await running(env);
  assert.equal(after.sponsors.length, 0);
  assert.equal(after.taken, 0);
  assert.equal((await newOrder(env)).res.status, 200);
});

// ---------- The owner's turn-off link ----------

test("turn off: the signed link shows a button, and only the POST takes the card down", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  await submit(env, order);
  const link = new URL(env.mails.at(-1).text.match(/Tắt thẻ: (\S+)/)[1]);
  const path = link.pathname + link.search;

  assert.equal((await call(env, path.replace(/sig=\w/, (m) => (m.endsWith("0") ? "sig=1" : "sig=0")))).status, 403);
  assert.equal((await call(env, `/hooks/sponsor-off?id=${link.searchParams.get("id")}`)).status, 403);

  const page = await call(env, path); // a mail scanner opening the link
  assert.equal(page.status, 200);
  assert.match(await page.text(), /<form method="post">/);
  assert.equal((await running(env)).sponsors.length, 1, "still up after the GET");

  assert.equal((await call(env, path, { method: "POST" })).status, 200);
  const after = await running(env);
  assert.equal(after.sponsors.length, 0);
  assert.equal(after.taken, 0);
  assert.equal((await submit(env, order)).status, 403, "the buyer cannot put it back");
});

test("turn off: a name with markup is shown as text", async () => {
  const env = fresh();
  const order = await paidOrder(env);
  await submit(env, order, { name: "<img src=x onerror=alert(1)>" });
  const link = new URL(env.mails.at(-1).text.match(/Tắt thẻ: (\S+)/)[1]);
  const text = await (await call(env, link.pathname + link.search)).text();
  assert.doesNotMatch(text, /<img/);
});

// ---------- The manage page: renewals, taking down, packs, counts ----------

const pro = JSON.parse(readFileSync(new URL("extra/pro/pro.json", root), "utf8"));
const postJson = (env, path, body) => post(env, path, JSON.stringify(body));
const status = async (env, order) => (await call(env, `/api/sponsor/status?code=${order.code}&t=${order.token}`)).json();
async function liveCard(env) {
  const order = await paidOrder(env);
  await submit(env, order);
  return order;
}

test("renew: a new code and QR that adds 30 days to the same card, without a slot of its own", async () => {
  const env = fresh();
  const order = await liveCard(env);
  const before = row(env, "sponsors", order.code);
  const res = await postJson(env, "/api/sponsor/renew", { code: order.code, t: order.token });
  assert.equal(res.status, 200);
  const r = await res.json();
  assert.notEqual(r.code, order.code);
  assert.equal(r.renews, order.code);
  assert.equal(r.amount, offer.card.vnd);
  assert.equal(new URL(r.qr).searchParams.get("addInfo"), r.code);
  assert.deepEqual([row(env, "orders", r.code).name, row(env, "orders", r.code).email], [BUYER.name, BUYER.email], "the buyer carries over");
  assert.match(env.mails.at(-1).text, /Gia hạn thẻ tài trợ/, "the owner hears of the renewal order");
  assert.equal((await (await postJson(env, "/api/sponsor/renew", { code: order.code, t: order.token })).json()).code, r.code, "asking again gives the same unpaid order");
  assert.equal((await status(env, order)).renewal.code, r.code);
  assert.equal((await status(env, { code: r.code, token: order.token })).status, "pending", "the renewal is polled with the same token");

  assert.deepEqual(after(await pay(env, r)), ["ok"]);
  const later = row(env, "sponsors", order.code);
  assert.equal(later.from_day, before.from_day);
  assert.equal(later.to_day, new Date(Date.parse(`${before.to_day}T00:00:00Z`) + offer.card.days * DAY).toISOString().slice(0, 10));
  const st = await status(env, order);
  assert.equal(st.renewal, null);
  assert.equal(st.renewed, 1);
  assert.equal((await running(env)).taken, 1, "the renewal holds no slot");
  assert.equal((await submit(env, { code: r.code, token: order.token })).status, 404, "a renewal cannot become a second card");
});

test("renew: paying a renewal twice at once adds its days once", async () => {
  const env = fresh();
  const order = await liveCard(env);
  const before = row(env, "sponsors", order.code);
  const r = await (await postJson(env, "/api/sponsor/renew", { code: order.code, t: order.token })).json();
  await Promise.all([pay(env, r), pay(env, r)]);
  assert.equal(row(env, "sponsors", order.code).to_day, new Date(Date.parse(`${before.to_day}T00:00:00Z`) + offer.card.days * DAY).toISOString().slice(0, 10));
  assert.equal(env.revenue.filter((x) => x.customer === r.code).length, 1);
});

test("renew: a card that ended comes back from today, if a slot is free", async () => {
  const env = fresh();
  const order = await liveCard(env);
  mock.timers.setTime(Date.now() + (offer.card.days + 3) * DAY);
  const r = await (await postJson(env, "/api/sponsor/renew", { code: order.code, t: order.token })).json();
  await pay(env, r);
  const s = row(env, "sponsors", order.code);
  assert.equal(s.from_day, vnDay());
  assert.equal(s.to_day, vnDay(Date.now() + (offer.card.days - 1) * DAY));
  edge.clear();
  assert.equal((await running(env)).sponsors.length, 1);
});

test("renew: refused for a card turned off, one being redrawn, or paid far ahead", async () => {
  const env = fresh();
  const waiting = await paidOrder(env);
  await submit(env, waiting, { logo: null, file: new File(["<svg/>"], "l.svg", { type: "image/svg+xml" }) });
  assert.equal((await (await postJson(env, "/api/sponsor/renew", { code: waiting.code, t: waiting.token })).json()).error, "waiting");
  assert.equal((await postJson(env, "/api/sponsor/renew", { code: waiting.code, t: "0".repeat(32) })).status, 404);

  const order = await liveCard(env);
  for (let i = 0; i < 12; i++) {
    const r = await (await postJson(env, "/api/sponsor/renew", { code: order.code, t: order.token })).json();
    if (r.code) await pay(env, r); // once it is far enough ahead, renew answers "ahead" and there is nothing to pay
  }
  assert.equal((await (await postJson(env, "/api/sponsor/renew", { code: order.code, t: order.token })).json()).error, "ahead");

  await postJson(env, "/api/sponsor/off", { code: order.code, t: order.token });
  assert.equal((await postJson(env, "/api/sponsor/renew", { code: order.code, t: order.token })).status, 403);
});

test("off: the buyer takes their own card down, and the owner hears of it", async () => {
  const env = fresh();
  const order = await liveCard(env);
  assert.equal((await postJson(env, "/api/sponsor/off", { code: order.code, t: "0".repeat(32) })).status, 404);
  assert.equal((await post(env, "/api/sponsor/off", JSON.stringify({ code: order.code, t: order.token }), { origin: "https://evil.example" })).status, 403);
  const res = await postJson(env, "/api/sponsor/off", { code: order.code, t: order.token });
  assert.equal((await res.json()).status, "off");
  assert.match(env.mails.at(-1).subject, /tự gỡ/);
  const after = await running(env);
  assert.equal(after.sponsors.length, 0);
  assert.equal(after.taken, 0);
});

test("packs: three picks per card, final, each zip downloadable with the manage link only", async () => {
  const env = fresh();
  const { order: unpaid } = await newOrder(env);
  const ids = pro.editions.map((e) => e.id);
  assert.equal((await postJson(env, "/api/sponsor/pick", { code: unpaid.code, t: unpaid.token, edition: ids[0] })).status, 404, "only after payment");

  const order = await paidOrder(env);
  assert.equal((await (await postJson(env, "/api/sponsor/pick", { code: order.code, t: order.token, edition: "no-such" })).json()).error, "edition");
  for (const id of ids.slice(0, 3)) assert.equal((await postJson(env, "/api/sponsor/pick", { code: order.code, t: order.token, edition: id })).status, 200);
  assert.equal((await postJson(env, "/api/sponsor/pick", { code: order.code, t: order.token, edition: ids[0] })).status, 200, "picking one again is fine");
  const full = await postJson(env, "/api/sponsor/pick", { code: order.code, t: order.token, edition: ids[3] });
  assert.equal(full.status, 409);
  assert.deepEqual((await full.json()).picked, ids.slice(0, 3));

  const st = await status(env, order);
  assert.equal(st.packs.limit, 3);
  assert.deepEqual(st.packs.picked.map((p) => p.id), ids.slice(0, 3));

  const e = pro.editions[0];
  const zip = await call(env, `/api/sponsor/pack?code=${order.code}&t=${order.token}&e=${e.id}`);
  assert.equal(zip.status, 200);
  assert.equal(zip.headers.get("content-type"), "application/zip");
  assert.match(zip.headers.get("content-disposition"), new RegExp(`vnlogos-pro-${e.id}-${e.version.replace(/\./g, "\\.")}\\.zip`));
  assert.equal(await zip.text(), `zip:premium/heritage/release/vnlogos-pro-${e.id}-${e.version}.zip`);
  assert.equal((await status(env, order)).packs.picked[0].downloads, 1);
  assert.equal((await call(env, `/api/sponsor/pack?code=${order.code}&t=${order.token}&e=${ids[3]}`)).status, 403, "not picked");
  assert.equal((await call(env, `/api/sponsor/pack?code=${order.code}&t=${"0".repeat(32)}&e=${e.id}`)).status, 404);
  assert.equal((await call(env, `/api/sponsor/pack?code=${order.code}&t=${order.token}&e=../../x`)).status, 404);
});

test("seen: views and clicks of live cards, by day, shown on the manage page", async () => {
  const env = fresh();
  const order = await liveCard(env);
  const id = row(env, "sponsors", order.code).id;
  const beacon = (body, headers = {}) => post(env, "/api/sponsor/seen", JSON.stringify(body), { "user-agent": "Mozilla/5.0", ...headers });
  assert.equal((await beacon({ v: [id, id, "nobody1"] })).status, 204);
  await beacon({ v: [id], c: id });
  await beacon({ v: [id] }, { "user-agent": "Googlebot/2.1" });
  await beacon("not json");
  let st = (await status(env, order)).stats;
  assert.equal(st.days.length, 30);
  assert.equal(st.days.at(-1).d, vnDay());
  assert.deepEqual([st.views, st.clicks], [2, 1]);
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM sponsor_stats WHERE id = 'nobody1'").get().n, 0, "only real cards");

  mock.timers.setTime(Date.now() + DAY);
  await beacon({ v: [id] });
  st = (await status(env, order)).stats;
  assert.deepEqual([st.days.at(-1).views, st.days.at(-2).views, st.views], [1, 2, 3]);

  await postJson(env, "/api/sponsor/off", { code: order.code, t: order.token });
  await beacon({ v: [id] });
  assert.equal((await status(env, order)).stats.views, 3, "a card taken down counts no more");
});

test("submit: a new logo for a live card keeps it up with the old one until the redraw", async () => {
  const env = fresh();
  const order = await liveCard(env);
  const before = row(env, "sponsors", order.code);
  const res = await submit(env, order, { logo: null, file: new File(["<svg/>"], "new.svg", { type: "image/svg+xml" }) });
  assert.equal((await res.json()).status, "live");
  const after = row(env, "sponsors", order.code);
  assert.deepEqual([after.status, after.logo, after.from_day, after.to_day], ["live", LOGO, before.from_day, before.to_day]);
  assert.ok(after.upload);
  assert.match(env.mails.at(-1).text, /logo cũ/);
});

test("sponsors.svg: the running cards as one image, logos inlined, names escaped", async () => {
  const env = fresh();
  let svg = await (await call(env, "/api/sponsors.svg")).text();
  assert.match(svg, /Your logo here/);
  edge.clear();
  const order = await paidOrder(env);
  await submit(env, order, { name: "<b>Acme</b>" });
  const res = await call(env, "/api/sponsors.svg");
  assert.equal(res.headers.get("content-type"), "image/svg+xml");
  svg = await res.text();
  assert.match(svg, /href="data:image\/png;base64,/);
  assert.doesNotMatch(svg, /<b>/);
  assert.match(svg, /&#60;b&#62;Acme/);
  assert.equal(res.headers.get("cache-control"), "public, max-age=600", "GitHub's proxy is told ten minutes");
  const again = await call(env, "/api/sponsors.svg?v=2");
  assert.equal(again.headers.get("cache-control"), "public, max-age=600", "and so is a copy from the edge cache");
  assert.equal(await again.text(), svg);
  await postJson(env, "/api/sponsor/off", { code: order.code, t: order.token });
  assert.doesNotMatch(await (await call(env, "/api/sponsors.svg")).text(), /Acme/, "a card taken down leaves the picture at once");
});

test("sponsors.svg: the cards set up by hand show too, as on the site, only while they run", async () => {
  const own = (await import(new URL("web/src/content/sponsors.json", root), { with: { type: "json" } })).default;
  const env = fresh();
  const files = [];
  env.ASSETS = { fetch: async (req) => { const p = new URL(req.url).pathname; files.push(p); return new Response("<svg/>", { headers: { "content-type": "image/svg+xml" } }); } };
  const s = own[0];
  mock.timers.setTime(Date.parse(`${s.from}T05:00:00Z`));
  let svg = await (await call(env, "/api/sponsors.svg")).text();
  assert.match(svg, new RegExp(`>${s.name}<`));
  assert.ok(files.includes(s.logo), "its logo is inlined");
  edge.clear();
  mock.timers.setTime(Date.parse(`${own.map((x) => x.to).sort().at(-1)}T05:00:00Z`) + 2 * DAY);
  svg = await (await call(env, "/api/sponsors.svg")).text();
  for (const x of own) assert.doesNotMatch(svg, new RegExp(`>${x.name}<`), `${x.name} is gone once its card ends`);
});

test("sponsor routes: 503 without the database, 404 for unknown paths", async () => {
  assert.equal((await call(fresh({ DB: undefined }), "/api/sponsors")).status, 503);
  assert.equal((await call(fresh(), "/api/sponsor/nothing")).status, 404);
});

// ---------- Đặt vẽ riêng: hand-drawn sets (worker/commission.js) ----------

// The settings object the Worker reads (same module), opened and closed by each test.
const commission = (await import(new URL("web/src/content/commission.json", root))).default;
const { commissionRoutes } = await import(new URL("worker/commission.js", root));
const PKG = commission.packages[0];

async function ccall(env, path, init = {}) {
  const later = [];
  const req = new Request(SITE + path, init);
  const res = await commissionRoutes(req, env, { waitUntil: (p) => later.push(p) }, new URL(req.url));
  await Promise.all(later);
  return res;
}
const brief = (fields = {}) => ({
  package: PKG.id, lang: "vi", agree: true, name: "Chủ quán", email: "buyer@example.com",
  brief: "Quán bún chả Hàng Mành: bún, chả, nước chấm, rổ rau, quạt nan, biển quán.",
  refs: "https://example.com/quan.jpg\nhttps://maps.example.com/x", ...fields,
});
const commissionOrder = async (env, fields) => {
  const res = await ccall(env, "/api/commission/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify(brief(fields)) });
  return { res, order: await res.json() };
};
/** Runs `fn` with the settings changed, and puts them back. */
async function withSettings(change, fn) {
  const before = structuredClone(commission);
  Object.assign(commission, change);
  try { await fn(); } finally { for (const k of Object.keys(commission)) delete commission[k]; Object.assign(commission, before); }
}
const opened = (fn) => withSettings({ open: true }, fn);

test("commission: while `open` is false, nothing can be ordered", () => withSettings({ open: false }, async () => {
  const env = fresh();
  assert.deepEqual(await (await ccall(env, "/api/commission/open")).json(), { open: false, left: 0, perMonth: commission.perMonth, next: null });
  const { res, order } = await commissionOrder(env);
  assert.equal(res.status, 403);
  assert.equal(order.error, "closed");
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM orders").get().n, 0);
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM commissions").get().n, 0);
}));

test("commission: an order keeps the brief, with its own code, price and VietQR", () => opened(async () => {
  const env = fresh();
  const { res, order } = await commissionOrder(env);
  assert.equal(res.status, 200);
  assert.match(order.code, new RegExp(`^${commission.prefix}\\d{6}$`));
  assert.notEqual(commission.prefix, offer.prefix, "told apart from sponsor cards in the bank app");
  assert.match(order.token, /^[0-9a-f]{32}$/);
  assert.equal(order.amount, PKG.vnd);
  assert.equal(order.package, PKG.id);
  assert.equal(order.status, "pending");
  const qr = new URL(order.qr);
  assert.equal(qr.searchParams.get("addInfo"), order.code);
  assert.equal(qr.searchParams.get("amount"), String(PKG.vnd));
  const o = row(env, "orders", order.code);
  assert.equal(o.kind, "commission");
  assert.deepEqual([o.name, o.email], ["Chủ quán", "buyer@example.com"]);
  assert.equal(o.days, PKG.days);
  const c = row(env, "commissions", order.code);
  assert.deepEqual([c.package, c.email, c.refs], [PKG.id, "buyer@example.com", "https://example.com/quan.jpg\nhttps://maps.example.com/x"]);
  assert.match(c.brief, /^Quán bún chả/);
  assert.equal(env.visits[0][1], order.code, "minkview ties the order to the visit");
  assert.equal(env.mails.length, 1, "the owner gets the brief at once");
  const m = env.mails[0];
  assert.deepEqual([m.to, m.replyTo], ["owner@example.com", "buyer@example.com"]);
  assert.match(m.subject, new RegExp(`đơn mới ${order.code}`));
  assert.match(m.text, /Quán bún chả/);
  assert.match(m.text, /https:\/\/example\.com\/quan\.jpg/);

  const st = await ccall(env, `/api/commission/status?code=${order.code}&t=${order.token}`);
  assert.equal(st.status, 200);
  const body = await st.json();
  assert.equal(body.status, "pending");
  assert.equal(body.token, undefined, "the token is never sent back");
  assert.equal(body.email, undefined, "nor the brief");
  assert.equal((await ccall(env, `/api/commission/status?code=${order.code}&t=${"0".repeat(32)}`)).status, 404);
  assert.equal((await call(env, `/api/sponsor/status?code=${order.code}&t=${order.token}`)).status, 404, "not a sponsor order");
  for (const p of commission.packages) assert.equal((await commissionOrder(env, { package: p.id })).order.amount, p.vnd);
}));

test("commission: bad input is refused and nothing is stored", () => opened(async () => {
  const env = fresh();
  const refused = async (fields, error) => {
    const { res, order } = await commissionOrder(env, fields);
    assert.equal(res.status, 400, JSON.stringify(fields));
    assert.equal(order.error, error, JSON.stringify(fields));
  };
  await refused({ package: "logo" }, "package");
  await refused({ package: undefined }, "package");
  await refused({ brief: "  quán  " }, "brief");
  await refused({ refs: "javascript:alert(1)" }, "refs");
  await refused({ refs: "ftp://example.com/a" }, "refs");
  await refused({ refs: "not a link" }, "refs");
  await refused({ refs: Array.from({ length: 6 }, (_, i) => `https://example.com/${i}`).join("\n") }, "refs");
  await refused({ name: "" }, "name");
  await refused({ email: "not-an-email" }, "email");
  await refused({ email: "" }, "email");
  await refused({ agree: undefined }, "agree");
  await refused({ agree: "true" }, "agree");
  const notJson = await ccall(env, "/api/commission/order", { method: "POST", headers: { origin: SITE }, body: "package=seal" });
  assert.equal(notJson.status, 400);
  assert.equal((await ccall(env, "/api/commission/order")).status, 405);
  assert.equal((await ccall(env, "/api/commission/order", { method: "POST", headers: { origin: "https://evil.example" }, body: JSON.stringify(brief()) })).status, 403);
  assert.equal((await ccall(fresh({ ORDER_LIMIT: { limit: async () => ({ success: false }) } }), "/api/commission/order", { method: "POST", headers: { origin: SITE }, body: JSON.stringify(brief()) })).status, 429);
  assert.equal((await ccall(fresh({ DB: undefined }), "/api/commission/open")).status, 503);
  assert.equal((await ccall(env, "/api/commission/nothing")).status, 404);
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM orders").get().n, 0);
  assert.equal((await commissionOrder(env, { refs: "" })).res.status, 200, "links are optional");
}));

test("commission: long and odd text is trimmed, lines kept, links deduplicated", () => opened(async () => {
  const env = fresh();
  const { order } = await commissionOrder(env, {
    brief: `Dòng một\u0000\r\nDòng hai\n\n\n\n\nDòng ba ${"x".repeat(2000)}`,
    refs: ["https://example.com/a", "https://example.com/a"],
    email: ` ${"b".repeat(64)}@${"d".repeat(40)}.example.com `,
  });
  const c = row(env, "commissions", order.code);
  assert.equal(c.brief.length, 1200);
  assert.ok(c.brief.startsWith("Dòng một \nDòng hai\n\nDòng ba"));
  assert.equal(c.refs, "https://example.com/a");
  assert.equal(c.email, `${"b".repeat(64)}@${"d".repeat(40)}.example.com`, "trimmed, and whole");
}));

test("commission: the owner's button marks it paid; the buyer's page says so", () => opened(async () => {
  const env = fresh();
  const { order } = await commissionOrder(env, { lang: "en" });
  assert.deepEqual(after(await pay(env, order)), ["ok"]);
  const o = row(env, "orders", order.code);
  assert.deepEqual([o.status, o.paid], ["paid", PKG.vnd]);
  assert.ok(o.paid_at);
  assert.equal(env.mails.filter((m) => m.to === "buyer@example.com").length, 0, "no receipt while buyerMail is off");
  assert.deepEqual(env.revenue.map((r) => [r.customer, r.amount, r.meta.product]), [[order.code, PKG.vnd, "commission"]]);
  assert.equal((await (await ccall(env, `/api/commission/status?code=${order.code}&t=${order.token}`)).json()).status, "paid");
  assert.deepEqual(after(await pay(env, order)), ["gone"]);
  assert.equal((await running(env)).taken, 0, "a paid commission holds no sponsor slot");
}));

test("commission: with buyerMail on, the buyer gets a receipt in their language", () => withSettings({ open: true, buyerMail: true }, async () => {
  const env = fresh();
  const { order } = await commissionOrder(env, { lang: "en" });
  await pay(env, order);
  const receipt = env.mails.find((m) => m.to === "buyer@example.com");
  assert.ok(receipt);
  assert.match(receipt.subject, /payment received/);
  assert.equal(receipt.replyTo, "owner@example.com");
  assert.match(receipt.text, new RegExp(`vnlogos.com/order/\\?code=${order.code}`));
}));

test("commission: full once the month's paid orders reach the cap, open again next month", () => withSettings({ open: true, perMonth: 2 }, async () => {
  const env = fresh();
  const open = [];
  for (let i = 0; i < 3; i++) open.push((await commissionOrder(env)).order); // unpaid orders hold nothing
  assert.equal((await (await ccall(env, "/api/commission/open")).json()).left, 2);
  const notes = [];
  for (const o of open) notes.push(after(await pay(env, o)));
  assert.deepEqual(notes, [["ok"], ["ok"], ["ok", "over"]], "the third payment is flagged to refund or move");
  const av = await (await ccall(env, "/api/commission/open")).json();
  assert.deepEqual(av, { open: true, left: 0, perMonth: 2, next: "2030-04-01" });
  const { res, order } = await commissionOrder(env);
  assert.equal(res.status, 409);
  assert.deepEqual(order, { error: "full", next: "2030-04-01" });
  // 1 April, 00:30 in Vietnam: a new month.
  mock.timers.setTime(Date.parse("2030-03-31T17:30:00Z"));
  assert.equal((await (await ccall(env, "/api/commission/open")).json()).left, 2);
  assert.equal((await commissionOrder(env)).res.status, 200);
}));

test("commission: sponsor cards behave as before beside it", () => opened(async () => {
  const env = fresh();
  const { order: drawing } = await commissionOrder(env);
  await pay(env, drawing);
  const { order: card } = await newOrder(env);
  assert.match(card.code, new RegExp(`^${offer.prefix}\\d{6}$`));
  assert.equal(row(env, "orders", card.code).kind, "sponsor");
  assert.equal((await ccall(env, `/api/commission/status?code=${card.code}&t=${card.token}`)).status, 404, "not a commission");
  await pay(env, card);
  assert.equal(row(env, "orders", card.code).status, "paid");
  assert.equal((await submit(env, card)).status, 200);
  assert.equal((await running(env)).taken, 1, "only the sponsor card holds a slot");
  assert.equal((await post(env, "/api/sponsor/submit", (() => { const f = new FormData(); f.set("code", drawing.code); f.set("t", drawing.token); return f; })())).status, 404, "a paid drawing can't become a card");
}));

test("commission: the migration adds `kind` to an old orders table, every old order a sponsor card", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE orders (code TEXT PRIMARY KEY, token TEXT NOT NULL, amount INTEGER NOT NULL, days INTEGER NOT NULL, promo TEXT, lang TEXT NOT NULL DEFAULT 'vi', status TEXT NOT NULL DEFAULT 'pending', paid INTEGER NOT NULL DEFAULT 0, created TEXT NOT NULL, paid_at TEXT)");
  db.exec("INSERT INTO orders (code, token, amount, days, created) VALUES ('VNL826491', 't', 259000, 180, '2026-12-03')");
  for (const m of ["commission", "buyer", "accounts"]) db.exec(readFileSync(new URL(`worker/migrations/2026-12-${m}.sql`, root), "utf8"));
  db.exec(schema); // and schema.sql after the migrations still runs, adding the commissions table
  assert.equal(db.prepare("SELECT kind FROM orders WHERE code = 'VNL826491'").get().kind, "sponsor");
  assert.ok(db.prepare("SELECT name FROM sqlite_master WHERE name = 'commissions'").get());
});

test("orders: the buyer migration adds name and email to an old orders table, then schema.sql still runs", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE orders (code TEXT PRIMARY KEY, token TEXT NOT NULL, amount INTEGER NOT NULL, days INTEGER NOT NULL, promo TEXT, lang TEXT NOT NULL DEFAULT 'vi', status TEXT NOT NULL DEFAULT 'pending', paid INTEGER NOT NULL DEFAULT 0, created TEXT NOT NULL, paid_at TEXT, kind TEXT NOT NULL DEFAULT 'sponsor', renews TEXT)");
  db.exec("INSERT INTO orders (code, token, amount, days, created) VALUES ('VNL826491', 't', 259000, 180, '2026-12-03')");
  for (const m of ["buyer", "accounts"]) db.exec(readFileSync(new URL(`worker/migrations/2026-12-${m}.sql`, root), "utf8"));
  db.exec(schema);
  assert.deepEqual({ ...db.prepare("SELECT name, email FROM orders WHERE code = 'VNL826491'").get() }, { name: "", email: "" });
});

test("orders: the cart and accounts migrations give old Di sản orders their line and every order a user_id", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE orders (code TEXT PRIMARY KEY, token TEXT NOT NULL, amount INTEGER NOT NULL, days INTEGER NOT NULL, promo TEXT, lang TEXT NOT NULL DEFAULT 'vi', status TEXT NOT NULL DEFAULT 'pending', paid INTEGER NOT NULL DEFAULT 0, created TEXT NOT NULL, paid_at TEXT, kind TEXT NOT NULL DEFAULT 'sponsor', renews TEXT, name TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '')");
  db.exec("CREATE TABLE heritage_orders (code TEXT PRIMARY KEY REFERENCES orders(code), tier TEXT NOT NULL, edition TEXT, downloads INTEGER NOT NULL DEFAULT 0)");
  db.exec("INSERT INTO orders (code, token, amount, days, created, kind) VALUES ('VNH111111', 't', 69000, 0, '2026-12-13', 'heritage'), ('VNH222222', 't', 349000, 0, '2026-12-13', 'heritage')");
  db.exec("INSERT INTO heritage_orders (code, tier, edition) VALUES ('VNH111111', 'personal', 'hue'), ('VNH222222', 'commercial', NULL)");
  for (const m of ["heritage-items", "heritage-items", "accounts"]) db.exec(readFileSync(new URL(`worker/migrations/2026-12-${m}.sql`, root), "utf8"));
  db.exec(schema);
  assert.deepEqual(db.prepare("SELECT code, tier, edition, price FROM heritage_items ORDER BY code").all().map((r) => ({ ...r })), [
    { code: "VNH111111", tier: "personal", edition: "hue", price: 69000 },
    { code: "VNH222222", tier: "commercial", edition: null, price: 349000 },
  ], "one line each, even when the migration runs twice");
  assert.equal(db.prepare("SELECT user_id FROM orders WHERE code = 'VNH111111'").get().user_id, null);
});

// ---------- /stats/orders/: the owner's list (worker/orders-admin.js) ----------

test("/stats/orders/: behind the sign-in; every kind of order with its buyer as JSON, the static page, CSV, bulk confirm", () => opened(async () => {
  const w = (e, path, init) => worker.fetch(new Request(SITE + path, init), e, { waitUntil() {} });
  const json = (codes, headers = { origin: SITE, "content-type": "application/json" }) => ({ method: "POST", headers, body: JSON.stringify({ action: "paid", codes }) });

  const locked = fresh({ STATS_USER: "rin", STATS_PASSWORD: "pw" });
  const { order: o0 } = await newOrder(locked);
  const away = await w(locked, "/stats/orders/");
  assert.equal(away.status, 303);
  assert.equal(away.headers.get("location"), `${SITE}/stats/login/`);
  assert.equal((await w(locked, "/stats/orders/api")).status, 401, "the page's own calls get 401, not a redirect");
  assert.equal((await w(locked, "/stats/orders/api", json([o0.code]))).status, 401);
  assert.equal((await w(locked, "/stats/orders/?format=csv")).status, 303);
  assert.equal(row(locked, "orders", o0.code).status, "pending", "nothing is paid without signing in");

  const env = fresh({ STATS_DEV: "1" });
  const { order: card } = await newOrder(env, { name: "<b>Mua</b> & co", email: "card@example.com" });
  const { order: drawing } = await commissionOrder(env, { name: "Chủ quán", email: "ve@example.com" });
  const h = await (await w(env, "/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ tier: "commercial", lang: "en", name: "Heritage Buyer", email: "ds@example.com" }) })).json();
  assert.match(h.code, /^VNH\d{6}$/);

  const shell = await w(env, "/stats/orders/");
  assert.equal(shell.status, 200);
  assert.equal(await shell.text(), "file", "the prerendered page from the assets");
  assert.match(shell.headers.get("cache-control"), /no-store/);

  const api = await w(env, "/stats/orders/api");
  assert.match(api.headers.get("cache-control"), /no-store/);
  const data = await api.json();
  assert.equal(data.bank.account, offer.bank.account);
  const by = new Map(data.orders.map((o) => [o.code, o]));
  assert.deepEqual([...by.keys()].sort(), [card.code, drawing.code, h.code].sort());
  assert.deepEqual([by.get(card.code).name, by.get(card.code).email, by.get(card.code).kind, by.get(card.code).status], ["<b>Mua</b> & co", "card@example.com", "sponsor", "pending"], "raw text: React escapes it");
  assert.match(by.get(drawing.code).brief, /Quán bún chả/);
  assert.equal(by.get(drawing.code).kind, "commission");
  assert.equal(by.get(h.code).link, `/order/?code=${h.code}&t=${h.token}`, "a link to the buyer's order page");
  assert.equal(by.get(card.code).token, undefined, "the token only inside the link");

  const since = async (stamp) => (await w(env, `/stats/orders/api?since=${encodeURIComponent(stamp)}`)).json();
  assert.deepEqual(await since(data.stamp), { same: true }, "nothing new: no list");
  assert.equal((await since("0.0.")).orders.length, 3);

  const bulk = await (await w(env, "/stats/orders/api", json([h.code, drawing.code.toLowerCase(), h.code]))).json();
  assert.deepEqual(bulk.results.map((r) => [r.code, r.ok]), [[h.code, true], [drawing.code, true]], "codes deduplicated, case ignored");
  assert.equal((await since(data.stamp)).orders.filter((o) => o.status === "paid").length, 2, "a payment moves the stamp");
  assert.equal((await (await w(env, `/api/heritage/status?code=${h.code}&t=${h.token}`)).json()).status, "paid", "the Di sản page shows its downloads");
  assert.deepEqual((await (await w(env, "/stats/orders/api", json([h.code]))).json()).results, [{ code: h.code, ok: false, notes: [] }]);

  const csv = await w(env, "/stats/orders/?format=csv");
  assert.match(csv.headers.get("content-type"), /text\/csv/);
  const lines = (await csv.text()).replace(/^﻿/, "").trim().split("\r\n");
  assert.equal(lines[0].split(",")[0], "code");
  assert.equal(lines.length, 4);
  assert.ok(lines.some((l) => l.startsWith(card.code) && l.includes("<b>Mua</b> & co,card@example.com")));

  assert.equal((await w(env, "/stats/orders/api", json([card.code], { origin: "https://evil.example", "content-type": "application/json" }))).status, 403);
  assert.equal((await w(env, "/stats/orders/api", json([card.code], { origin: "null", "sec-fetch-site": "cross-site", "content-type": "application/json" }))).status, 403);
  assert.equal((await w(env, "/stats/orders/api", json([card.code], { origin: SITE, "content-type": "application/x-www-form-urlencoded" }))).status, 415, "JSON only");
  assert.equal(row(env, "orders", card.code).status, "pending");
  for (const body of [{ action: "refund", codes: [card.code] }, { action: "delete", codes: [] }, { action: "paid", codes: [] }, { action: "paid", codes: ["DROP TABLE"] }, { action: "paid", codes: Array.from({ length: 51 }, (_, i) => `VNL${String(i).padStart(6, "0")}`) }]) {
    assert.equal((await w(env, "/stats/orders/api", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify(body) })).status, 400, JSON.stringify(body).slice(0, 60));
  }
  assert.equal((await w(env, "/stats/orders/api", json([card.code], { origin: "null", "sec-fetch-site": "same-origin", "content-type": "application/json" }))).status, 200, "the page's own call, under no-referrer");
  assert.equal(row(env, "orders", card.code).status, "paid");
}));

test("/stats/orders/: what each order holds; an unpaid order can be removed, a paid one never", () => opened(async () => {
  const env = fresh({ STATS_DEV: "1" });
  const send = async (action, codes, headers = {}) => {
    const res = await worker.fetch(new Request(`${SITE}/stats/orders/api`, { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...headers }, body: JSON.stringify({ action, codes }) }), env, { waitUntil() {} });
    return { status: res.status, results: (await res.json()).results };
  };
  const all = async () => new Map((await (await hit(env, "/stats/orders/api")).json()).orders.map((o) => [o.code, o]));
  const left = (table, code) => env.DB.raw.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE code = ?`).get(code).n;

  const { order: card } = await newOrder(env);
  const { order: drawing } = await commissionOrder(env);
  const packs = async () => (await hit(env, "/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ items: [{ tier: "personal", edition: "hue" }, { tier: "personal", edition: "ha-noi" }], lang: "vi", ...BUYER }) })).json();
  const kept = await packs(), gone = await packs();

  const seen = await all();
  assert.deepEqual([seen.get(card.code).days, seen.get(card.code).promo, seen.get(card.code).account, seen.get(card.code).checkout], [offer.card.days, null, false, null]);
  assert.equal(seen.get(gone.code).items.length, 2, "one line per province");
  assert.equal(seen.get(gone.code).items.reduce((n, i) => n + i.price, 0), gone.amount);
  assert.ok(seen.get(gone.code).items.every((i) => i.name && !/^[a-z-]+$/.test(i.name)), "names, not ids");

  assert.equal((await send("delete", [gone.code], { origin: "https://evil.example" })).status, 403);
  assert.equal(left("orders", gone.code), 1);

  await send("paid", [kept.code]);
  const r = await send("delete", [gone.code, drawing.code, kept.code, "VNL000000"]);
  assert.deepEqual(r.results.map((x) => [x.code, x.ok]), [[gone.code, true], [drawing.code, true], [kept.code, false], ["VNL000000", false]]);
  for (const t of ["orders", "heritage_orders", "heritage_items"]) assert.equal(left(t, gone.code), 0, t);
  for (const t of ["orders", "commissions"]) assert.equal(left(t, drawing.code), 0, t);
  assert.deepEqual([left("orders", kept.code), left("heritage_orders", kept.code), left("heritage_items", kept.code)], [1, 1, 2], "a paid order keeps every part");
  assert.deepEqual([...(await all()).keys()].sort(), [card.code, kept.code].sort());
}));

// ---------- /api/order: the order page, for every kind (worker/receipt.js) ----------

test("/api/order: one view of any order for its token holder, from checkout to receipt", () => opened(async () => {
  const env = fresh();
  const w = (path, init) => worker.fetch(new Request(SITE + path, init), env, { waitUntil() {} });
  const get = async (o, t = o.token, code = o.code) => {
    const r = await w(`/api/order?code=${code}&t=${t}`);
    return { status: r.status, headers: r.headers, body: await r.json() };
  };
  const { order: card } = await newOrder(env);
  const { order: drawing } = await commissionOrder(env);
  const h = await (await w("/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ tier: "commercial", lang: "en", ...BUYER }) })).json();

  const c = await get(card);
  assert.equal(c.status, 200);
  assert.match(c.headers.get("cache-control"), /no-store/);
  assert.deepEqual([c.body.kind, c.body.status, c.body.amount, c.body.paid, c.body.content, c.body.bank.account, c.body.paidAt],
    ["sponsor", "pending", offer.card.vnd, 0, card.code, offer.bank.account, null]);
  assert.match(c.body.qr, new RegExp(`addInfo=${card.code}`));
  assert.deepEqual(c.body.buyer, { name: BUYER.name, email: "m••@example.com" }, "the email half hidden");
  assert.ok(!JSON.stringify(c.body).includes(BUYER.email));
  assert.equal(c.body.token, undefined);
  assert.deepEqual(c.body.sponsor, { days: offer.card.days, promo: null, lapsed: false, ended: false, promoUntil: null, renews: null, card: null });

  const d = (await get(drawing)).body;
  assert.equal(d.kind, "commission");
  assert.equal(d.commission.package, PKG.id);
  assert.match(d.commission.brief, /Quán bún chả/);
  assert.deepEqual(d.commission.refs, ["https://example.com/quan.jpg", "https://maps.example.com/x"]);

  const hv = (await get(h)).body;
  assert.deepEqual([hv.kind, hv.lang, hv.heritage.tier, hv.heritage.edition, hv.heritage.downloads], ["heritage", "en", "commercial", null, 0]);

  assert.equal((await get(card, card.token, card.code.toLowerCase())).status, 200, "the code in any case");
  assert.equal((await get(card, "0".repeat(32))).status, 404, "wrong token");
  assert.equal((await get(card, drawing.token)).status, 404, "another order's token");
  assert.equal((await get(card, card.token, "ABC123456")).status, 404, "not an order code");
  assert.equal((await get(card, "nope")).status, 404);
  assert.equal((await w(`/api/order?code=${card.code}&t=${card.token}`, { method: "POST", headers: { origin: SITE } })).status, 405);

  await pay(env, card);
  const paid = (await get(card)).body;
  assert.deepEqual([paid.status, paid.paid], ["paid", offer.card.vnd]);
  assert.equal(typeof paid.paidAt, "string");
}));

test("/api/order: a launch offer shows until when it holds, then the plain card once it lapses", async () => {
  const env = fresh();
  mock.timers.setTime(Date.parse(`${offer.promo.from}T05:00:00Z`));
  const { order } = await newOrder(env, { promo: offer.promo.code });
  const get = async () => (await worker.fetch(new Request(`${SITE}/api/order?code=${order.code}&t=${order.token}`), env, { waitUntil() {} })).json();
  const on = (await get()).sponsor;
  assert.deepEqual([on.promo, on.days, on.lapsed], [offer.promo.code, offer.promo.days, false]);
  assert.equal(on.promoUntil, new Date(Date.now() + 72 * 3600e3).toISOString());
  mock.timers.setTime(Date.now() + 73 * 3600e3);
  const off = (await get()).sponsor;
  assert.deepEqual([off.promo, off.days, off.lapsed, off.promoUntil], [null, offer.card.days, true, null]);
});

// ---------- Polar: the same orders paid by card (worker/polar.js) ----------

const POLAR = { POLAR_TOKEN: "polar-test", POLAR_PRODUCT_HERITAGE: "prod-heritage", POLAR_WEBHOOK_SECRET: `whsec_${Buffer.from("a webhook key").toString("base64")}` };
const CHECKOUT = "11111111-2222-3333-4444-555555555555";

/** Runs `fn` with fetch answered by a stand-in for Polar: `calls` is what it was asked, `checkouts` what it knows by id. */
async function withPolar(fn) {
  const real = globalThis.fetch, calls = [], checkouts = {};
  globalThis.fetch = async (u, init = {}) => {
    const url = new URL(u);
    calls.push({ url, init, body: init.body ? JSON.parse(init.body) : null });
    assert.equal(url.origin, "https://api.polar.sh");
    if (init.method === "POST") return Response.json({ id: CHECKOUT, url: "https://polar.sh/checkout/x", status: "open" }, { status: 201 });
    const c = checkouts[url.pathname.split("/").pop()];
    return c ? Response.json(c) : Response.json({}, { status: 404 });
  };
  try { return await fn({ calls, checkouts }); } finally { globalThis.fetch = real; }
}
/** One request to the whole Worker, waiting for what it left for after the reply. */
async function full(env, path, init) {
  const later = [];
  const res = await worker.fetch(new Request(SITE + path, init), env, { waitUntil: (p) => later.push(p) });
  await Promise.all(later);
  return res;
}
const jsonPost = (body, origin = SITE) => ({ method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify(body) });
const packOrder = async (env, body = { tier: "commercial" }) => (await full(env, "/api/heritage/order", jsonPost({ lang: "vi", ...BUYER, ...body }))).json();
function hook(env, data, { type = "order.paid", at = Math.floor(Date.now() / 1000), key = "a webhook key" } = {}) {
  const body = JSON.stringify({ type, data });
  const mac = createHmac("sha256", key).update(`evt_1.${at}.${body}`).digest("base64");
  return full(env, "/hooks/polar", { method: "POST", headers: { "webhook-id": "evt_1", "webhook-timestamp": String(at), "webhook-signature": `v1,${mac}` }, body });
}
const paidOnPolar = (order, over = {}) => ({ checkout_id: CHECKOUT, product_id: "prod-heritage", currency: "vnd", total_amount: order.amount, metadata: { code: order.code }, ...over });
const viewOf = async (env, o, more = "") => (await full(env, `/api/order?code=${o.code}&t=${o.token}${more}`)).json();

test("polar: a gift is charged at its own price in both currencies, and not at all once it has ended", () => withPolar(async ({ calls }) => {
  const env = fresh({ ...POLAR, POLAR_PRODUCT_SPONSOR: "prod-sponsor" });
  const g = dated[0];
  mock.timers.setTime(noon(g.from));
  const { order } = await newOrder(env, { promo: g.code });
  const go = () => full(env, "/api/order/polar", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ code: order.code, t: order.token }) });
  assert.equal((await go()).status, 200);
  assert.deepEqual(calls.at(-1).body.prices["prod-sponsor"].map((p) => [p.price_currency, p.price_amount]), [["vnd", g.vnd], ["usd", Math.round(g.usd * 100)]]);
  mock.timers.setTime(Date.now() + 73 * 3600e3);
  const late = await go();
  assert.deepEqual([late.status, (await late.json()).error], [409, "ended"]);
}));

test("heritage: an event lowers its tiers on its days, and an order keeps its price in both currencies", () => withPolar(async ({ calls }) => {
  const env = fresh(POLAR);
  const { sales, usd } = JSON.parse(readFileSync(new URL("web/src/content/heritage-pay.json", root), "utf8"));
  const full$ = (tier) => [pro.tiers.find((t) => t.id === tier).price, usd[tier] * 100];
  const buy = async (tier) => {
    const o = await packOrder(env, tier === "personal" ? { items: pro.editions.slice(0, 2).map((e) => ({ tier, edition: e.id })) } : { tier });
    return { o, asked: () => asks(o) };
  };
  const asks = async (o) => {
    assert.equal((await full(env, "/api/order/polar", jsonPost({ code: o.code, t: o.token }))).status, 200);
    return calls.at(-1).body.prices["prod-heritage"].map((p) => p.price_amount);
  };
  for (const s of sales) {
    // The first minute of the first day and the last of the last, in Vietnam.
    const start = Date.parse(`${s.from}T00:00:00+07:00`), end = Date.parse(`${s.to}T23:59:00+07:00`);
    for (const [tier, p] of Object.entries(s.prices)) {
      assert.ok(p.vnd < full$(tier)[0] && p.usd * 100 < full$(tier)[1]);
      for (const at of [start - 60e3, end + 60e3]) {
        mock.timers.setTime(at);
        assert.deepEqual(await (await buy(tier)).asked(), full$(tier), "the full price outside the event");
      }
      for (const at of [start, end]) {
        mock.timers.setTime(at);
        const { o, asked } = await buy(tier);
        assert.equal(o.amount, p.vnd);
        assert.deepEqual(await asked(), [p.vnd, p.usd * 100]);
        mock.timers.setTime(end + 5 * DAY);
        assert.deepEqual(await asked(), [p.vnd, p.usd * 100], "paid after the event, at the price it was made at");
      }
    }
    mock.timers.setTime(start);
    if (!s.prices.personal) assert.deepEqual(await (await buy("personal")).asked(), full$("personal").map((n) => n * 2), "a tier that is not in the event");
  }
  // Paid in dollars at the event's price: enough. At a cent less: not.
  const [s] = sales, [tier, p] = Object.entries(s.prices)[0];
  mock.timers.setTime(Date.parse(`${s.from}T12:00:00+07:00`));
  const { o } = await buy(tier);
  await hook(env, paidOnPolar(o, { currency: "usd", total_amount: p.usd * 100 - 1 }));
  assert.equal(row(env, "orders", o.code).status, "pending");
  await hook(env, paidOnPolar(o, { currency: "usd", total_amount: p.usd * 100 }));
  assert.equal(row(env, "orders", o.code).status, "paid");
}));

test("polar: closed until its token and the kind's product are set", async () => {
  const off = fresh();
  assert.deepEqual((await (await full(off, "/api/order/methods")).json()).polar, { heritage: false, sponsor: false });
  const env = fresh(POLAR);
  assert.deepEqual((await (await full(env, "/api/order/methods")).json()).polar, { heritage: true, sponsor: false });
  const { order } = await newOrder(env);
  assert.equal((await viewOf(env, order)).polar, false);
  await withPolar(async ({ calls }) => {
    const res = await full(env, "/api/order/polar", jsonPost({ code: order.code, t: order.token }));
    assert.deepEqual([res.status, (await res.json()).error], [409, "unavailable"]);
    assert.equal(calls.length, 0, "Polar is never asked to sell a sponsor card");
  });
});

test("polar: a checkout priced by the server, for the holder of the order's token", () => withPolar(async ({ calls }) => {
  const env = fresh(POLAR);
  const [a, b] = pro.editions.map((e) => e.id);
  const o = await packOrder(env, { items: [{ tier: "personal", edition: a }, { tier: "personal", edition: b }] });
  const res = await full(env, "/api/order/polar", jsonPost({ code: o.code, t: o.token, amount: 1 }));
  assert.deepEqual([res.status, await res.json()], [200, { url: "https://polar.sh/checkout/x" }]);
  const { body, init } = calls[0];
  assert.equal(init.headers.authorization, "Bearer polar-test");
  assert.equal(init.headers["polar-version"], "2026-10");
  assert.deepEqual(body.prices["prod-heritage"].map((p) => [p.price_currency, p.price_amount]), [["vnd", o.amount], ["usd", 600]]);
  assert.deepEqual(body.metadata, { code: o.code });
  assert.equal(body.allow_discount_codes, false);
  assert.ok(body.success_url.startsWith(`${SITE}/vi/order/?code=${o.code}&t=${o.token}`) && body.success_url.endsWith("checkout_id={CHECKOUT_ID}"));

  assert.equal((await full(env, "/api/order/polar", jsonPost({ code: o.code, t: "0".repeat(32) }))).status, 404);
  assert.equal((await full(env, "/api/order/polar", jsonPost({ code: o.code, t: o.token }, "https://evil.example"))).status, 403);
  await pay(env, o);
  assert.equal((await full(env, "/api/order/polar", jsonPost({ code: o.code, t: o.token }))).status, 409, "paid already");
  assert.equal(calls.length, 1);
}));

test("polar: the webhook pays the order once; a second payment is mailed to the owner", async () => {
  const env = fresh({ ...POLAR, STATS_DEV: "1" });
  const o = await packOrder(env);
  assert.equal((await hook(env, paidOnPolar(o))).status, 200);
  assert.deepEqual([row(env, "orders", o.code).status, row(env, "orders", o.code).polar], ["paid", CHECKOUT]);
  assert.equal((await viewOf(env, o)).via, "polar");
  assert.equal((await (await full(env, "/stats/orders/api")).json()).orders[0].via, "polar");
  assert.deepEqual(env.revenue.map((r) => [r.provider, r.eventId]), [["polar", `polar-${o.code}`]]);
  const mails = env.mails.length;
  assert.equal((await hook(env, paidOnPolar(o))).status, 200, "Polar tells it again");
  assert.equal(env.mails.length, mails);
  await hook(env, paidOnPolar(o, { checkout_id: "another" }));
  assert.match(env.mails.at(-1).subject, /trả hai lần/);
  assert.equal(env.revenue.length, 1);
});

test("polar: a webhook that is forged, old, short or for something else pays nothing", async () => {
  const env = fresh(POLAR);
  const o = await packOrder(env);
  const pending = () => assert.equal(row(env, "orders", o.code).status, "pending");
  assert.equal((await hook(env, paidOnPolar(o), { key: "wrong" })).status, 403);
  assert.equal((await hook(env, paidOnPolar(o), { at: Math.floor(Date.now() / 1000) - 600 })).status, 403);
  assert.equal((await hook(env, paidOnPolar(o), { type: "order.created" })).status, 200);
  pending();
  for (const bad of [{ total_amount: o.amount - 1 }, { total_amount: undefined }, { currency: "eur" }, { product_id: "other" }]) {
    assert.equal((await hook(env, paidOnPolar(o, bad))).status, 200);
    pending();
    assert.match(env.mails.at(-1).subject, /thu sai/);
  }
  const mails = env.mails.length;
  await hook(env, paidOnPolar(o, { metadata: {} }));
  assert.equal(env.mails.length, mails, "an old checkout link, not an order from here");
  assert.equal((await hook(env, paidOnPolar(o, { currency: "usd", total_amount: 1540 }))).status, 200);
  assert.equal(row(env, "orders", o.code).status, "paid", "in dollars, with tax on top");
});

test("polar: back on the order page, a succeeded checkout pays its own order only", () => withPolar(async ({ checkouts }) => {
  const env = fresh(POLAR);
  const o = await packOrder(env), other = await packOrder(env);
  const back = (order) => viewOf(env, order, `&checkout=${CHECKOUT}`);
  assert.equal((await back(o)).checkout, "missing");
  checkouts[CHECKOUT] = { id: CHECKOUT, status: "confirmed", ...paidOnPolar(o) };
  assert.deepEqual([(await back(o)).status, (await back(o)).checkout], ["pending", "confirmed"]);
  checkouts[CHECKOUT].status = "succeeded";
  assert.deepEqual([(await back(other)).status, (await back(other)).checkout], ["pending", "missing"], "someone else's checkout");
  assert.deepEqual([(await back(o)).status, (await back(o)).via], ["paid", "polar"]);
  const mails = env.mails.length;
  await hook(env, paidOnPolar(o));
  assert.equal(env.mails.length, mails, "the webhook that follows changes nothing");
}));

// ---------- worker/index.js: the counter and the stats sign-in ----------

const hit = (env, path, init) => worker.fetch(new Request(SITE + path, init), env, { waitUntil() {} });

test("/e: counts a known action from the site, and nothing else", async () => {
  const env = fresh();
  const send = (body, origin = SITE) => hit(env, "/e", { method: "POST", headers: { origin }, body: JSON.stringify(body) });
  assert.equal((await send({ a: "copy-svg", id: "vcb", p: "/logo/vcb/", r: "github.com" })).status, 204);
  assert.deepEqual(env.points[0].blobs.slice(0, 4), ["copy-svg", "vcb", "/logo/vcb/", "github.com"]);
  await send({ a: "view", p: "/" }, "https://evil.example");
  await send({ a: "delete-everything", p: "/" });
  await send({ a: "view", id: "<script>", p: "/" });
  await send({ a: "view", p: "/", r: "x".repeat(700) });
  await send({ a: "view", id: "dish:pho-bo", p: "/" });
  await send({ a: "view", id: "tech:<b>", p: "/" });
  await hit(env, "/e");
  assert.equal(env.points.length, 1);
  // Line icons and the Công nghệ set count under their prefix.
  await send({ a: "copy-svg", id: "line:trang-an", p: "/icons/trang-an/" });
  await send({ a: "download", id: "tech:react", p: "/tech/react/" });
  assert.deepEqual(env.points.slice(1).map((x) => x.blobs[1]), ["line:trang-an", "tech:react"]);
});

test("/api/match: the brand and logo for statement lines, open to every site", async () => {
  const env = fresh();
  const one = await hit(env, "/api/match?q=POS%20GS25%20HCM");
  assert.equal(one.status, 200);
  assert.equal(one.headers.get("access-control-allow-origin"), "*");
  const r = await one.json();
  assert.equal(r.q, "POS GS25 HCM");
  assert.equal(r.brand.id, "gs25");
  assert.equal(r.brand.logo, "https://vnlogos.com/logos/brands/gs25.png");
  assert.equal(r.brand.page, "https://vnlogos.com/logo/gs25/");
  const many = await (await hit(env, "/api/match?q=GRAB*%20A-8KZ2QW3%20SINGAPORE%20SG&q=random%20shop")).json();
  assert.deepEqual(many.results.map((x) => x.brand?.id ?? null), ["grab", null]);
  assert.equal((await hit(env, "/api/match")).status, 400);
  assert.equal((await hit(env, `/api/match?${"q=a&".repeat(51)}`)).status, 400);
  assert.equal((await hit(env, "/api/match?q=gs25", { method: "PUT" })).status, 405);
  assert.match(one.headers.get("cache-control"), /^public/, "a GET without a key is cached");
  assert.equal(one.headers.get("vary"), "authorization");
});

// ---------- /api/match: keys, batches, limits, usage and misses ----------

const { newKey, scrub, hashKey, MAX_PUBLIC, MAX_KEYED } = await import(new URL("worker/match.js", root));
const { tokens } = await import(new URL("dist/index.js", root));

/** A request to the Worker that waits for what it left for after the reply (usage, misses). */
async function api(env, path, init = {}) {
  const later = [];
  const res = await worker.fetch(new Request(SITE + path, init), env, { waitUntil: (p) => later.push(p) });
  await Promise.all(later);
  return res;
}
const batch = (env, lines, key, headers = {}) =>
  api(env, "/api/match", { method: "POST", headers: { "content-type": "application/json", ...(key ? { authorization: `Bearer ${key}` } : {}), ...headers }, body: typeof lines === "string" ? lines : JSON.stringify(lines) });

/** Makes a key the way scripts/match-keys.mjs does, straight into the test database. */
async function keyFor(env, name = "Công ty Thử") {
  const k = await newKey();
  env.DB.raw.prepare("INSERT INTO api_keys (id, hash, name, created) VALUES (?, ?, ?, ?)").run(k.id, k.hash, name, new Date().toISOString());
  return k;
}
/** Rate limiters that remember which key they were asked about, and say no once `max` is reached. */
function limiter(max = Infinity) {
  const seen = [];
  return { seen, limit: async ({ key }) => ({ success: seen.push(key) <= max }) };
}
const usage = (env) => env.DB.raw.prepare("SELECT key_id, day, calls, lines, matched FROM api_usage ORDER BY key_id").all();
const misses = (env) => env.DB.raw.prepare("SELECT text, n, first_day, last_day FROM match_misses ORDER BY text").all();

test("keys: made with a hash only, sent as a Bearer header", async () => {
  const env = fresh({ MATCH_LIMIT: limiter(), MATCH_KEY_LIMIT: limiter() });
  const k = await keyFor(env);
  assert.match(k.key, /^vnl_[a-z0-9]{8}_[A-Za-z0-9_-]{40}$/);
  assert.equal(k.hash, await hashKey(k.key));
  const stored = env.DB.raw.prepare("SELECT * FROM api_keys").get();
  assert.ok(!Object.values(stored).includes(k.key), "the key itself is never stored");

  const res = await api(env, "/api/match?q=POS%20GS25%20HCM", { headers: { authorization: `Bearer ${k.key}` } });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).brand.id, "gs25");
  assert.match(res.headers.get("cache-control"), /no-store/, "a keyed answer is never cached");
  assert.deepEqual(env.MATCH_KEY_LIMIT.seen, [k.id], "keyed calls count against the key");
  assert.deepEqual(env.MATCH_LIMIT.seen, [], "not against the address");

  const pre = await api(env, "/api/match", { method: "OPTIONS" });
  assert.equal(pre.status, 204);
  assert.match(pre.headers.get("access-control-allow-headers"), /authorization/);
  assert.match(pre.headers.get("access-control-allow-methods"), /POST/);
});

test("keys: a wrong, made-up or revoked key gets 401, never the public answer", async () => {
  const env = fresh();
  const k = await keyFor(env);
  const other = await newKey(); // well formed, never stored
  for (const auth of ["Bearer nope", `Bearer ${other.key}`, `Bearer ${k.key}x`, `Bearer ${k.key.slice(0, -1)}`, "Basic abc"]) {
    const res = await api(env, "/api/match?q=gs25", { headers: { authorization: auth } });
    assert.equal(res.status, 401, auth);
    assert.match(res.headers.get("www-authenticate"), /^Bearer/);
  }
  const ok = { headers: { authorization: `Bearer ${k.key}` } };
  assert.equal((await api(env, "/api/match?q=gs25", ok)).status, 200);
  env.DB.raw.prepare("UPDATE api_keys SET revoked = ? WHERE id = ?").run(new Date().toISOString(), k.id);
  assert.equal((await api(env, "/api/match?q=gs25", ok)).status, 200, "trusted for up to a minute after the lookup");
  mock.timers.setTime(Date.now() + 61e3);
  assert.equal((await api(env, "/api/match?q=gs25", ok)).status, 401, "then revoked");
});

test("limits: a modest one per address without a key, a higher one per key", async () => {
  const env = fresh({ MATCH_LIMIT: limiter(2), MATCH_KEY_LIMIT: limiter(3) });
  const from = (ip) => ({ headers: { "cf-connecting-ip": ip } });
  assert.equal((await api(env, "/api/match?q=gs25", from("203.0.113.9"))).status, 200);
  assert.equal((await api(env, "/api/match?q=gs25", from("203.0.113.9"))).status, 200);
  const over = await api(env, "/api/match?q=gs25", from("203.0.113.9"));
  assert.equal(over.status, 429);
  assert.equal(over.headers.get("retry-after"), "60");
  assert.equal(over.headers.get("access-control-allow-origin"), "*", "the browser can read the 429");
  assert.deepEqual(env.MATCH_LIMIT.seen, ["203.0.113.9", "203.0.113.9", "203.0.113.9"]);
  const k = await keyFor(env);
  for (let i = 0; i < 3; i++) assert.equal((await batch(env, ["gs25"], k.key, from("203.0.113.9"))).status, 200);
  assert.equal((await batch(env, ["gs25"], k.key)).status, 429);
  const wranglerLimits = readFileSync(new URL("wrangler.jsonc", root), "utf8");
  const per = (name) => +wranglerLimits.match(new RegExp(`"${name}".*?"limit": (\\d+)`))[1];
  assert.ok(per("MATCH_KEY_LIMIT") > per("MATCH_LIMIT"), "keyed calls get the higher limit in wrangler.jsonc");
});

test("batch: POST a JSON array, one result per line in the same order", async () => {
  const env = fresh();
  const k = await keyFor(env);
  const lines = ["POS GS25 HCM", "random shop", "GRAB* A-8KZ2QW3 SINGAPORE SG", "MINISTOP Q.3", ""];
  const res = await batch(env, lines, k.key);
  assert.equal(res.status, 200);
  const { results } = await res.json();
  assert.deepEqual(results.map((r) => r.q), lines);
  assert.deepEqual(results.map((r) => r.brand?.id ?? null), ["gs25", null, "grab", "ministop", null]);
  const gs = results[0].brand;
  assert.deepEqual(Object.keys(gs).sort(), ["background", "category", "foreground", "id", "logo", "name", "page"]);
  assert.equal(gs.logo, "https://vnlogos.com/logos/brands/gs25.png");
  assert.equal(gs.category, "Convenience");
  const single = await (await batch(env, ["gs25"], k.key)).json();
  assert.equal(single.results.length, 1, "a POST always answers with { results }");
});

test("batch: 1,000 lines with a key, 50 without, and only arrays of strings", async () => {
  const env = fresh();
  const k = await keyFor(env);
  assert.equal(MAX_KEYED, 1000);
  assert.equal(MAX_PUBLIC, 50);
  const many = Array.from({ length: MAX_KEYED }, (_, i) => (i % 2 ? "POS GS25 HCM" : `shop ${i}`));
  const big = await batch(env, many, k.key);
  assert.equal(big.status, 200);
  const { results } = await big.json();
  assert.equal(results.length, MAX_KEYED);
  assert.equal(results[999].brand.id, "gs25");
  assert.equal(results[998].q, "shop 998");
  assert.equal((await batch(env, [...many, "one more"], k.key)).status, 400);
  assert.equal((await batch(env, many.slice(0, MAX_PUBLIC))).status, 200, "50 without a key");
  const over = await batch(env, many.slice(0, MAX_PUBLIC + 1));
  assert.equal(over.status, 400);
  assert.match((await over.json()).error, /1000 with an API key/);
  for (const body of ["not json", '{"q":"gs25"}', "[]", '["ok", 3]', "null"]) assert.equal((await batch(env, body, k.key)).status, 400, body);
  const long = (await (await batch(env, ["x".repeat(500)], k.key)).json()).results[0];
  assert.equal(long.q.length, 200, "long lines are cut");
});

test("usage: lines and matches per key per day, calls without a key apart", async () => {
  const env = fresh();
  const a = await keyFor(env, "A"), b = await keyFor(env, "B");
  await batch(env, ["POS GS25 HCM", "random shop", "MINISTOP Q.3"], a.key);
  await batch(env, ["gs25"], a.key);
  await batch(env, ["nothing here"], b.key);
  await api(env, "/api/match?q=gs25&q=circle%20k&q=no%20brand");
  const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const rows = Object.fromEntries(usage(env).map((r) => [r.key_id, r]));
  assert.deepEqual({ ...rows[a.id] }, { key_id: a.id, day, calls: 2, lines: 4, matched: 3 });
  assert.deepEqual({ ...rows[b.id] }, { key_id: b.id, day, calls: 1, lines: 1, matched: 0 });
  assert.equal(rows[""].lines, 3);
  assert.equal(rows[""].matched, 2);
  mock.timers.setTime(Date.now() + DAY);
  await batch(env, ["gs25"], a.key);
  assert.equal(usage(env).filter((r) => r.key_id === a.id).length, 2, "a new row for a new day");
});

test("misses: lines that match nothing are kept scrubbed, counted, first and last day", async () => {
  const env = fresh();
  const k = await keyFor(env);
  const day1 = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  await batch(env, ["Quán Cơm Tấm Bà Ba Q7", "QUAN COM TAM BA BA Q7", "POS GS25 HCM", "POS 4111 1111 1111 1111 BANH XEO MUOI XIEM"], k.key);
  mock.timers.setTime(Date.now() + 3 * DAY);
  await api(env, "/api/match?q=quan%20com%20tam%20ba%20ba%20q7");
  const day2 = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  assert.deepEqual(misses(env).map((m) => ({ ...m })), [
    { text: "pos # banh xeo muoi xiem", n: 1, first_day: day1, last_day: day1 },
    { text: "quan com tam ba ba q7", n: 3, first_day: day1, last_day: day2 },
  ]);
  const cols = env.DB.raw.prepare("PRAGMA table_info(match_misses)").all().map((c) => c.name);
  assert.deepEqual(cols, ["text", "n", "first_day", "last_day"], "nothing about the caller: no key, address or time");
});

test("misses: no card, account or phone number survives, and transfers with names are not kept", async () => {
  const cases = {
    "POS 4111 1111 1111 1111 PHO THIN": "pos # pho thin",
    "TT VNPAY 970436******1234 CAFE MAI": "tt vnpay # cafe mai",
    "4111-1111-1111-1111 TIEM BANH": "# tiem banh",
    "SHOP MINH STK 19034567890123": "shop minh stk #",
    "Tiệm hoa Lan 090 123 4567": "tiem hoa lan #",
    "THE 411111XXXXXX1111 NHA SACH": "the #xxxxxx# nha sach",
    "FT24345123456 BACH HOA AN": "ft# bach hoa an",
    "QUAN 12 Q.7 CH 123": "quan 12 q 7 ch 123", // short numbers (store and district numbers) stay
    "Cafe 12/12/2026 ABC": "cafe # abc",
    "x1y2z3w4 Tiem": "x#y#z#w# tiem",
  };
  for (const [line, kept] of Object.entries(cases)) assert.equal(scrub(line, tokens), kept, line);
  for (const line of ["NGUYEN VAN A chuyen tien", "CK cho mẹ", "MBVCB.1234.TRAN THI B", "IBFT 0123 LE C", "lienhe a@b.com shop", "1234 5678", "# 12"])
    assert.equal(scrub(line, tokens), null, line);
  // Whatever digits come in, no four of them in a row are kept, and no run of number words adds up to four.
  let seed = 11;
  const rnd = (n) => ((seed = (seed * 16807) % 2147483647) % n);
  for (let i = 0; i < 500; i++) {
    const parts = Array.from({ length: 2 + rnd(6) }, () => (rnd(2) ? String(rnd(1e6)).padStart(1 + rnd(6), "0") : ["shop", "q", "x", "ab12", "cafe"][rnd(5)]));
    const out = scrub(`MERCHANT ${parts.join([" ", "-", "*", ".", ""][rnd(5)])}`, tokens);
    if (out == null) continue;
    assert.doesNotMatch(out, /\d{4}/, out);
    const digitRuns = out.split(" ").reduce((acc, w) => (/^\d+$/.test(w) ? (acc.at(-1).push(w), acc) : (acc.push([]), acc)), [[]]);
    assert.ok(digitRuns.every((r) => r.join("").length < 4), out);
  }
});

test("misses: stored through the API scrubbed the same way", async () => {
  const env = fresh();
  await batch(env, ["POS 4111 1111 1111 1111 BANH XEO MUOI XIEM", "NGUYEN VAN A chuyen tien 0912345678", "STK 19034567890123 SHOP MINH"]);
  const kept = misses(env).map((m) => m.text);
  assert.deepEqual(kept, ["pos # banh xeo muoi xiem", "stk # shop minh"]);
  const everything = JSON.stringify(env.DB.raw.prepare("SELECT text FROM match_misses").all());
  assert.doesNotMatch(everything, /\d{4}/);
  assert.doesNotMatch(everything, /nguyen/i);
});

test("/stats/match/: the owner's view, behind the /stats/ sign-in", async () => {
  const locked = fresh({ STATS_USER: "rin", STATS_PASSWORD: "pw" });
  const away = await api(locked, "/stats/match/");
  assert.equal(away.status, 303);
  assert.equal(away.headers.get("location"), `${SITE}/stats/login/`);
  assert.equal((await api(locked, "/stats/match/?format=json")).status, 303);
  assert.equal((await api(locked, "/stats/match/", { method: "POST", headers: { origin: SITE }, body: new URLSearchParams({ action: "clear-matched" }) })).status, 303);
  assert.equal((await api(locked, "/stats/match")).headers.get("location"), `${SITE}/stats/login/`);

  const env = fresh({ STATS_DEV: "1" });
  const k = await keyFor(env, "Công ty <b>A</b>");
  await batch(env, ["POS GS25 HCM", "tiem banh mi co ba", "tiem banh mi co ba", "lau de 404"], k.key);
  await api(env, "/api/match?q=random%20shop");
  env.DB.raw.prepare("INSERT INTO match_misses (text, n, first_day, last_day) VALUES (?, 1, '2030-03-01', '2030-03-01')").run("<script>alert(1)</script>");
  env.DB.raw.prepare("INSERT INTO match_misses (text, n, first_day, last_day) VALUES ('pos gs25 hcm', 1, '2030-03-01', '2030-03-01')").run(); // added before the alias existed

  const page = await api(env, "/stats/match/");
  assert.equal(page.status, 200);
  assert.match(page.headers.get("cache-control"), /no-store/);
  const text = await page.text();
  assert.match(text, /tiem banh mi co ba/);
  assert.doesNotMatch(text, /<script>alert/, "miss text is escaped");
  assert.doesNotMatch(text, /<b>A<\/b>/, "key names are escaped");
  const data = await (await api(env, "/stats/match/?format=json")).json();
  assert.equal(data.misses.top[0].text, "tiem banh mi co ba");
  assert.equal(data.misses.top[0].n, 2);
  assert.equal(data.misses.top.find((m) => m.text === "pos gs25 hcm").now, "gs25", "shows what a miss matches now");
  const mine = data.keys.find((x) => x.id === k.id);
  assert.equal(mine.today, 4);
  assert.equal(mine.month_matched, 1);
  assert.equal(data.keys.find((x) => x.id === "").today, 1, "calls without a key are shown too");

  const stamp = /<body data-stamp="([^"]+)">/.exec(text)[1];
  const again = () => api(env, `/stats/match/?since=${encodeURIComponent(stamp)}`);
  assert.equal((await again()).status, 204, "no call since: nothing to send");
  await api(env, "/api/match?q=quan%20moi%20mo");
  const moved = await again();
  assert.equal(moved.status, 200);
  assert.match(await moved.text(), /<tr data-k="quan moi mo">/);
  env.DB.raw.prepare("DELETE FROM match_misses WHERE text = 'quan moi mo'").run();
  new Function(/<script>([\s\S]*?)<\/script>/.exec(text)[1]); // the page's own script parses

  const form = (body, origin = SITE) => api(env, "/stats/match/", { method: "POST", headers: { origin }, body: new URLSearchParams(body) });
  assert.equal((await form({ action: "forget", text: "lau de 404" }, "https://evil.example")).status, 403);
  const posted = (fetchSite) => api(env, "/stats/match/", { method: "POST", headers: { origin: "null", "sec-fetch-site": fetchSite }, body: new URLSearchParams({ action: "forget", text: "nothing" }) });
  assert.equal((await posted("cross-site")).status, 403);
  assert.equal((await posted("same-origin")).status, 303, "the page's own form, sent with Origin: null under no-referrer");
  assert.equal((await form({ action: "forget", text: "lau de 404" })).status, 303);
  assert.equal((await form({ action: "clear-matched" })).status, 303);
  assert.deepEqual(misses(env).map((m) => m.text).sort(), ["<script>alert(1)</script>", "random shop", "tiem banh mi co ba"]);
  assert.equal((await form({ action: "drop table" })).status, 400);
});

test("/stats: locked until signed in with the right name and password", async () => {
  const env = fresh({ STATS_USER: "rin", STATS_PASSWORD: "correct horse" });
  const form = (username, password) => hit(env, "/stats/login", { method: "POST", body: new URLSearchParams({ username, password }) });

  const away = await hit(env, "/stats/");
  assert.equal(away.status, 303);
  assert.equal(away.headers.get("location"), `${SITE}/stats/login/`);
  assert.equal((await hit(env, "/stats/api")).status, 401);
  assert.equal((await hit(env, "/stats/api/live")).status, 401);
  assert.equal((await hit(env, "/stats/login/")).status, 200);

  const wrong = await form("rin", "wrong");
  assert.equal(wrong.headers.get("location"), `${SITE}/stats/login/?e=1`);
  assert.equal(wrong.headers.get("set-cookie"), null);

  const ok = await form("rin", "correct horse");
  assert.equal(ok.headers.get("location"), `${SITE}/stats/`);
  const cookie = ok.headers.get("set-cookie");
  assert.match(cookie, /HttpOnly; Secure; SameSite=Strict/);
  const session = cookie.split(";")[0];

  const page = await hit(env, "/stats/", { headers: { cookie: session } });
  assert.equal(page.status, 200);
  assert.match(page.headers.get("cache-control"), /no-store/);
  assert.equal((await hit(env, "/stats/", { headers: { cookie: session.replace(/.$/, (c) => (c === "A" ? "B" : "A")) } })).status, 303, "a changed signature");
  mock.timers.setTime(Date.now() + 31 * DAY);
  assert.equal((await hit(env, "/stats/", { headers: { cookie: session } })).status, 303, "expired after 30 days");
  env.STATS_PASSWORD = "new password";
  mock.timers.setTime(QUIET);
  assert.equal((await hit(env, "/stats/", { headers: { cookie: session } })).status, 303, "a new password signs everyone out");
});

test("/stats/api/live: the last hour by minute, its newest events and its tops", () => {
  const now = Date.parse("2026-12-25T07:30:10Z");
  const row = (t, a, x = {}) => ({ t: `2026-12-25 ${t}`, a, id: "", p: "/", r: "", c: "VN", n: 1, ...x });
  const live = liveShape([
    row("07:30:05", "view", { p: "/icons/", r: "github.com", n: "2" }),
    row("07:30:01", "download", { id: "momo", p: "/logo/momo/" }),
    row("07:29:59", "view", { c: "" }),
    row("06:31:00", "view", { p: "/icons/", c: "JP" }),
    row("06:30:59", "view", { p: "/docs/" }),
  ], [
    { d: "2026-12-23 00:00:00", a: "view", n: 9 }, { d: "2026-12-24 00:00:00", a: "view", n: "7" }, { d: "2026-12-25 00:00:00", a: "download", n: 1 },
  ], now);
  assert.equal(live.minutes.length, 60);
  assert.deepEqual([live.minutes[59], live.minutes[58], live.minutes[0]], [{ view: 2, act: 1 }, { view: 1, act: 0 }, { view: 1, act: 0 }], "sampled rows count for all they stand for; the 61st minute is out");
  assert.deepEqual(live.pages, [{ k: "/icons/", n: 3 }, { k: "/", n: 1 }], "views only");
  assert.deepEqual(live.refs, [{ k: "github.com", n: 2 }]);
  assert.deepEqual(live.countries.map((x) => x.k), ["VN", "?", "JP"]);
  assert.deepEqual(live.feed[1], { t: "2026-12-25T07:30:01.000Z", a: "download", id: "momo", p: "/logo/momo/", r: "", c: "VN" });
  assert.deepEqual(live.days, [{ d: "2026-12-24", a: "view", n: 7 }, { d: "2026-12-25", a: "download", n: 1 }], "48 hours back cuts the first day short, so it is dropped");

  const many = Array.from({ length: 40 }, (_, i) => row("07:29:00", "view", { p: `/p${i}/` }));
  assert.equal(liveShape(many, [], now).feed.length, 14);
  assert.equal(liveShape(many, [], now).pages.length, 10);
});

test("/stats/api/live: a failing source is a 502 with its reason", async () => {
  const env = fresh({ STATS_USER: "rin", STATS_PASSWORD: "pw", CF_ACCOUNT_ID: "acc", CF_API_TOKEN: "tok" });
  const signIn = await hit(env, "/stats/login", { method: "POST", body: new URLSearchParams({ username: "rin", password: "pw" }) });
  const headers = { cookie: signIn.headers.get("set-cookie").split(";")[0] };
  const real = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response("too many", { status: 429 });
    const bad = await hit(env, "/stats/api/live", { headers });
    assert.equal(bad.status, 502);
    assert.match((await bad.json()).error, /Analytics Engine 429/);
    globalThis.fetch = async () => Response.json({ data: [] });
    const quiet = await hit(env, "/stats/api/live", { headers });
    assert.equal(quiet.status, 200);
    assert.match(quiet.headers.get("cache-control"), /no-store/);
    assert.deepEqual((await quiet.json()).feed, []);
  } finally { globalThis.fetch = real; }
});

test("/stats: the rate limit and a Worker with no password set", async () => {
  const limited = fresh({ STATS_USER: "rin", STATS_PASSWORD: "pw", LOGIN_LIMIT: { limit: async () => ({ success: false }) } });
  const res = await hit(limited, "/stats/login", { method: "POST", body: new URLSearchParams({ username: "rin", password: "pw" }) });
  assert.equal(res.headers.get("location"), `${SITE}/stats/login/?e=rate`);
  assert.equal((await hit(fresh(), "/stats/")).status, 503);
});

// ---------- /strip.svg: the payment strip as one image ----------

/**
 * The site's own logo files, as the assets binding serves them; counts what it is asked for. The tech
 * logos are not among them but load from jsDelivr (worker/tech-files.js): here they are all in
 * /svg/tech/, as the ones changed since the release are, so no test goes out to the network.
 */
function logoFiles(env) {
  env.assetCalls = [];
  env.ASSETS = {
    fetch: async (req) => {
      const p = new URL(req.url).pathname;
      env.assetCalls.push(p);
      if (/^\/logos\/tech\//.test(p) || !/^\/(logos|svg\/tech)\/[a-z0-9/-]+\.(svg|png)$/.test(p)) return new Response("none", { status: 404 });
      try { return new Response(readFileSync(new URL(`.${p.replace(/^\/svg\/tech\//, "/logos/tech/")}`, root))); } catch { return new Response("none", { status: 404 }); }
    },
  };
  return env;
}
const strip = (env, query, init) => hit(env, `/strip.svg${query}`, init);

/** A small XML check: every tag closed in order, attributes quoted, no bare & or < in text. */
function wellFormed(xml) {
  const stack = [];
  const tag = /<(\/?)([A-Za-z][\w:-]*)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>/y;
  let i = 0;
  while (i < xml.length) {
    const lt = xml.indexOf("<", i);
    const text = xml.slice(i, lt === -1 ? xml.length : lt);
    if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(text)) return `bare & in "${text.slice(0, 40)}"`;
    if (lt === -1) break;
    tag.lastIndex = lt;
    const m = tag.exec(xml);
    if (!m) return `bad tag at ${lt}: ${xml.slice(lt, lt + 60)}`;
    if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(m[3])) return `bare & in an attribute of <${m[2]}>`;
    if (m[1]) { if (stack.pop() !== m[2]) return `</${m[2]}> closes the wrong tag`; }
    else if (!m[4]) stack.push(m[2]);
    i = tag.lastIndex;
  }
  return stack.length ? `<${stack.at(-1)}> never closed` : null;
}

test("/strip.svg: one self-contained SVG with every logo inside it, in order", async () => {
  const env = logoFiles(fresh());
  const res = await strip(env, "?l=vcb,momo,visa,mastercard&title=Ch%E1%BA%A5p+nh%E1%BA%ADn+thanh+to%C3%A1n");
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "image/svg+xml; charset=utf-8");
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.match(res.headers.get("content-security-policy"), /default-src 'none'/);
  assert.equal(res.headers.get("cross-origin-resource-policy"), "cross-origin", "other sites may show it");
  const svg = await res.text();
  assert.equal(wellFormed(svg), null);
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="\d+" height="\d+" viewBox="0 0 \d+ \d+" role="img" aria-label="Chấp nhận thanh toán: Vietcombank, MoMo, Visa, Mastercard">/);
  assert.match(svg, />Chấp nhận thanh toán<\/text>/);
  const hrefs = [...svg.matchAll(/<image href="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(hrefs.length, 4);
  assert.ok(hrefs.every((h) => /^data:image\/(svg\+xml|png);base64,[A-Za-z0-9+/=]+$/.test(h)), "only data URIs, nothing to load");
  assert.doesNotMatch(svg.replace('xmlns="http://www.w3.org/2000/svg"', ""), /https?:|href="\//, "no outside address at all");
  const meta = JSON.parse(readFileSync(new URL("dist/meta.json", root), "utf8"));
  const files = [`banks/${meta.banks.find((b) => b.id === "vcb").logos.color.file.split("/")[1]}`, meta.brands.find((b) => b.id === "momo").logo.file, "tech/visa.svg", "tech/mastercard.svg"];
  hrefs.forEach((h, i) => assert.deepEqual(Buffer.from(h.split(",")[1], "base64"), readFileSync(new URL(`logos/${files[i]}`, root)), `logo ${i + 1} is ${files[i]}`));
  assert.match(svg, /<rect [^>]*fill="#A50064"\/>/i, "the MoMo tile keeps its ground");
});

test("/strip.svg: the maker's look options, drawn the same way", async () => {
  const env = logoFiles(fresh());
  const dark = await (await strip(env, "?l=vcb,visa&s=plain&bg=dark")).text();
  assert.match(dark, /fill="#111114"/, "dark ground");
  assert.match(dark, /filter="url\(#vnl-white\)"/, "a one-colour bank wordmark turns white on dark");
  assert.ok(env.assetCalls.includes("/svg/tech/visa-dark.svg"), "card marks take their dark-ground file");
  const gray = await (await strip(env, "?l=momo,zalopay&t=gray&bg=none&h=56&g=24&r=3&a=start")).text();
  assert.equal(wellFormed(gray), null);
  assert.match(gray, /<g filter="url\(#vnl-gray\)" opacity="0\.8">/);
  assert.doesNotMatch(gray, /<rect width=/, "no ground");
  assert.match(gray, /height="56"/);
  const rows = await (await strip(env, "?l=momo,zalopay,vnpay,visa&r=3")).text();
  const ys = new Set([...rows.matchAll(/<image [^>]*y="([\d.]+)"/g)].map((m) => Math.round(Number(m[1]))));
  assert.equal(ys.size > 1, true, "four logos at three a row make two rows");
});

test("/strip.svg: the title is text, never markup", async () => {
  const env = logoFiles(fresh());
  const title = encodeURIComponent(`<script>alert("x")</script> & "co"`);
  const res = await strip(env, `?l=momo&title=${title}`);
  assert.equal(res.status, 200);
  const svg = await res.text();
  assert.equal(wellFormed(svg), null);
  assert.doesNotMatch(svg, /<script/i);
  assert.match(svg, />&lt;script&gt;alert\(&quot;x&quot;\)&lt;\/script&gt; &amp; &quot;co&quot;<\/text>/);
  assert.match(svg, /aria-label="&lt;script&gt;alert\(&quot;x&quot;\)&lt;\/script&gt; &amp; &quot;co&quot;: MoMo"/);
});

test("/strip.svg: anything but known ids and the maker's own values is a 400", async () => {
  const env = logoFiles(fresh());
  const bad = [
    ["", "no logos"],
    ["?l=", "empty list"],
    ["?l=vcb,", "an empty id"],
    ["?l=vcb,not-a-bank", "an unknown id"],
    ["?l=%3Cscript%3E", "an id that is not an id"],
    [`?l=${"a".repeat(41)}`, "a very long id"],
    ["?l=vcb,vcb", "the same logo twice"],
    [`?l=${Array.from({ length: 41 }, (_, i) => `x${i}`).join(",")}`, "more than 40"],
    ["?l=vcb&h=37", "a height not on the list"],
    ["?l=vcb&h=036", "a height written oddly"],
    ["?l=vcb&g=-6", "a gap not on the list"],
    ["?l=vcb&r=2", "a per-row not on the list"],
    ["?l=vcb&s=fancy", "a style not on the list"],
    ["?l=vcb&t=red", "a tone not on the list"],
    ["?l=vcb&bg=blue", "a ground not on the list"],
    ["?l=vcb&a=right", "an align not on the list"],
    ["?l=vcb&w=500", "a parameter the maker doesn't write"],
    ["?l=vcb&l=momo", "a parameter twice"],
    [`?l=vcb&title=${"x".repeat(61)}`, "a title over 60 characters"],
    ["?l=vcb&title=a%0Ab", "a line break in the title"],
    [`?l=vcb&title=${"%20".repeat(600)}`, "an address over 1,500 characters"],
  ];
  for (const [q, why] of bad) {
    const res = await strip(env, q);
    assert.equal(res.status, 400, why);
    assert.match(res.headers.get("content-type"), /^text\/plain/, why);
    assert.ok((await res.text()).length < 200, why);
  }
  assert.equal(edge.size, 0, "nothing bad is kept");
  assert.equal((await strip(env, `?l=vcb&title=${"ấ".repeat(60)}`)).status, 200, "60 Vietnamese letters fit");
  assert.equal((await strip(env, "?l=vcb", { method: "POST" })).status, 405);
});

test("/strip.svg: logos too heavy for one image, or a file missing", async () => {
  const env = fresh();
  env.ASSETS = { fetch: async () => new Response(new Uint8Array(1024 * 1024)) };
  const heavy = await strip(env, "?l=momo,zalopay,vnpay");
  assert.equal(heavy.status, 400);
  assert.match(await heavy.text(), /too heavy/);
  env.ASSETS = { fetch: async () => new Response("none", { status: 404 }) };
  assert.equal((await strip(env, "?l=momo")).status, 502);
  assert.equal(edge.size, 0);
});

test("/strip.svg: cached a day in browsers and a week at the edge, one copy per strip, with an ETag", async () => {
  const env = logoFiles(fresh());
  const first = await strip(env, "?l=momo,visa&h=44&title=We+accept");
  assert.equal(first.status, 200);
  assert.equal(first.headers.get("cache-control"), "public, max-age=86400, s-maxage=604800");
  const etag = first.headers.get("etag");
  assert.match(etag, /^"[0-9a-f]{24}"$/);
  const body = await first.text();
  const n = env.assetCalls.length;
  // The same strip written another way: keys in another order, a default spelled out.
  const again = await strip(env, "?title=We%20accept&s=badge&h=44&l=momo,visa");
  assert.equal(await again.text(), body);
  assert.equal(again.headers.get("etag"), etag);
  assert.equal(env.assetCalls.length, n, "served from the edge cache, no file read again");
  assert.equal(edge.size, 1);
  assert.ok([...edge.keys()][0].includes("&v="), "the key carries the package version, so a release redraws it");
  const same = await strip(env, "?l=momo,visa&h=44&title=We+accept", { headers: { "if-none-match": etag } });
  assert.equal(same.status, 304);
  assert.equal(await same.text(), "");
  const head = await strip(env, "?l=momo,visa&h=44&title=We+accept", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("etag"), etag);
  assert.equal(await head.text(), "");
  const other = await strip(env, "?l=visa,momo&h=44&title=We+accept");
  assert.notEqual(other.headers.get("etag"), etag, "another order is another strip");
});

// ---------- /api/open.json: the public /open/ page ----------

const DAY_KEYS = ["d", "views", "copies", "downloads", "ips", "cdn", "npm"];
/** The answers of every source /api/open.json asks, each one carrying things that must never come out
 *  (a page with a query string, a referrer, a country, an address, the private traffic fields). */
function sources({ fail = [] } = {}) {
  const day = (i) => new Date(Date.parse("2030-03-09T00:00:00Z") - i * DAY).toISOString().slice(0, 10);
  const days = Array.from({ length: 40 }, (_, i) => day(39 - i));
  const secret = { p: "/logo/vcb/?email=someone@example.com", r: "facebook.com", c: "VN", ip: "203.0.113.7" };
  const answers = [
    [/analytics_engine\/sql/, () => ({ data: days.flatMap((d) => [{ d: `${d} 00:00:00`, a: "view", n: 100, ...secret }, { d: `${d} 00:00:00`, a: "copy-svg", n: 5 }, { d: `${d} 00:00:00`, a: "copy-hex", n: 2 }, { d: `${d} 00:00:00`, a: "download", n: 3 }]) })],
    [/graphql/, () => ({ data: { viewer: { zones: [{ httpRequests1dGroups: days.map((d) => ({ dimensions: { date: d }, sum: { requests: 99999, pageViews: 777, bytes: 123456789 }, uniq: { uniques: 40 } })) }] } } })],
    [/downloads\/range/, () => ({ downloads: days.map((d) => ({ day: d, downloads: 9 })) })],
    [/point\/last-day/, () => ({ downloads: 9, end: day(1) })],
    [/point\/last-week/, () => ({ downloads: 63, end: day(1) })],
    [/point\/last-month/, () => ({ downloads: 270, end: day(1) })],
    [/data\.jsdelivr\.com/, () => ({ hits: { total: 600, dates: Object.fromEntries(days.slice(-32, -2).map((d) => [d, 20])) }, bandwidth: { total: 1 } })],
    [/pypistats\.org/, () => ({ data: { last_day: 2, last_week: 14, last_month: 60 }, package: "vnlogos" })],
    [/api\.github\.com/, () => ({ stargazers_count: 321, owner: { login: "RinNguyens", email: "private@example.com" } })],
  ];
  const calls = [];
  const fetch = async (input) => {
    const u = String(input instanceof Request ? input.url : input);
    calls.push(u);
    const a = answers.find(([re]) => re.test(u));
    if (!a) return new Response("not stubbed", { status: 599 });
    if (fail.some((re) => re.test(u))) return new Response("down", { status: 500 });
    return Response.json(a[1]());
  };
  return { fetch, calls };
}
async function withFetch(stub, run) {
  const real = globalThis.fetch;
  globalThis.fetch = stub.fetch;
  try { return await run(); } finally { globalThis.fetch = real; }
}
const live = (extra) => fresh({ CF_ACCOUNT_ID: "acc", CF_API_TOKEN: "token", CF_ZONE_ID: "zone", STATS_USER: "rin", STATS_PASSWORD: "pw", ...extra });

test("/api/open.json: 30 days of totals, downloads and stars, open to anyone, nothing per page or person", async () => {
  const env = live();
  const stub = sources();
  const res = await withFetch(stub, () => api(env, "/api/open.json"));
  assert.equal(res.status, 200, "no sign-in needed");
  assert.match(res.headers.get("content-type"), /^application\/json/);
  assert.equal(res.headers.get("cache-control"), "public, max-age=3600");
  assert.equal(res.headers.get("access-control-allow-origin"), "*");
  assert.equal(res.headers.get("set-cookie"), null);
  const text = await res.text();
  const j = JSON.parse(text);
  assert.deepEqual(Object.keys(j).sort(), ["about", "daily", "from", "generated", "github", "jsdelivr", "launch", "npm", "pypi", "to"]);
  assert.equal(j.sample, undefined);
  // The last 30 full days: yesterday last, today (still counting) left out.
  assert.equal(j.daily.length, 30);
  assert.equal(j.from, "2030-02-08");
  assert.equal(j.to, "2030-03-09");
  for (const row of j.daily) assert.deepEqual(Object.keys(row), DAY_KEYS);
  assert.deepEqual(j.daily.at(-3), { d: "2030-03-07", views: 100, copies: 7, downloads: 3, ips: 40, cdn: 20, npm: 9 });
  // jsDelivr has counted through 7 March and npm through the 8th: the days after are null, not 0.
  assert.deepEqual(j.daily.slice(-2).map((r) => [r.cdn, r.npm]), [[null, 9], [null, null]]);
  assert.deepEqual([j.daily.at(-1).views, j.daily.at(-1).ips], [100, 40]);
  assert.deepEqual(j.npm, { week: 63, month: 270, through: "2030-03-08" });
  assert.deepEqual(j.jsdelivr, { week: 140, month: 600, through: "2030-03-07" });
  assert.deepEqual(j.pypi, { day: 2, week: 14, month: 60 });
  assert.deepEqual(j.github, { stars: 321 });
  for (const leak of ["facebook", "/logo/", "email", "203.0.113", "\"VN\"", "99999", "123456789", "777", "RinNguyens", "token"])
    assert.ok(!text.includes(leak), `must not carry ${leak}`);
  // Only the daily totals are asked of Analytics Engine: no pages, logos, referrers or countries.
  assert.ok(stub.calls.some((u) => /analytics_engine/.test(u)));
});

test("/api/countries: shades since launch, never a count, and D1 keeps what Analytics Engine forgets", async () => {
  const { storeCountries } = await import("../worker/index.js");
  const env = live();
  const ae = (rows) => { const asked = []; return { asked, fetch: async (u, init) => { asked.push(init.body); return Response.json({ data: rows }); } }; };
  // Nothing stored yet: read from Analytics Engine.
  const direct = await withFetch(ae([{ c: "VN", n: 13643 }, { c: "US", n: 4132 }, { c: "XX", n: 50 }, { c: "T1", n: 5 }, { c: "", n: 7 }, { c: "PE", n: 1 }]), () => api(env, "/api/countries"));
  const text = await direct.text();
  assert.deepEqual(JSON.parse(text).countries, [{ k: "VN", s: 10 }, { k: "US", s: 9 }, { k: "PE", s: 1 }]);
  for (const leak of ["13643", "4132"]) assert.ok(!text.includes(leak));
  // The first run asks for every day, the next ones for three; a day half forgotten never shrinks.
  const all = ae([{ d: "2026-11-29 00:00:00", c: "VN", n: 900 }, { d: "2026-11-29 00:00:00", c: "LA", n: 30 }]);
  assert.equal(await withFetch(all, () => storeCountries(env)), 2);
  assert.match(all.asked[0], /INTERVAL '2160' HOUR/);
  const later = ae([{ d: "2026-11-29 00:00:00", c: "VN", n: 4 }]);
  await withFetch(later, () => storeCountries(env));
  assert.match(later.asked[0], /INTERVAL '72' HOUR/);
  assert.deepEqual((await env.DB.prepare("SELECT country, n FROM view_country ORDER BY n DESC").all()).results.map((r) => [r.country, r.n]), [["VN", 900], ["LA", 30]]);
  const env2 = live({ DB: env.DB });
  const stored = await withFetch({ fetch: async () => { throw new Error("must read D1"); } }, () => api(env2, "/api/countries"));
  assert.deepEqual((await stored.json()).countries.map((c) => c.k), ["VN", "LA"]);
});

test("/api/open.json: built once, then served from the edge cache", async () => {
  const env = live();
  const stub = sources();
  const first = await withFetch(stub, () => api(env, "/api/open.json"));
  const n = stub.calls.length;
  const again = await withFetch(stub, () => api(env, "/api/open.json"));
  assert.equal(stub.calls.length, n, "no source asked again");
  assert.equal(await again.text(), await first.text());
  const head = await withFetch(stub, () => api(env, "/api/open.json", { method: "HEAD" }));
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal((await api(env, "/api/open.json", { method: "POST", body: "{}" })).status, 405);
});

test("/api/open.json: a source that fails is null and the answer is kept 5 minutes, not an hour", async () => {
  const env = live();
  const res = await withFetch(sources({ fail: [/graphql/, /pypistats/, /api\.github\.com/] }), () => api(env, "/api/open.json"));
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("cache-control"), "public, max-age=300");
  const j = await res.json();
  assert.ok(j.daily.every((r) => r.ips === null), "no unique IPs at all, not zeros");
  assert.equal(j.daily.at(-2).views, 100, "the other sources still there");
  assert.equal(j.pypi, null);
  assert.equal(j.github, null);
});

test("/api/open.json: made-up numbers under wrangler dev, marked as a sample", async () => {
  const env = fresh({ STATS_DEV: "1" });
  const stub = sources();
  const res = await withFetch(stub, () => api(env, "/api/open.json"));
  const j = await res.json();
  assert.equal(j.sample, true);
  assert.equal(j.daily.length, 30);
  assert.equal(res.headers.get("cache-control"), "public, max-age=300");
  assert.equal(stub.calls.length, 0, "nothing asked of the real sources");
});

// ---------- /api/address: provinces and wards for shops that can't npm install ----------

const book = await import(new URL("dist/address.js", root));
const { MAX_Q, MAX_LIMIT } = await import(new URL("worker/address.js", root));
const get = (env, path, init) => api(env, path, init);
const json = async (env, path, init) => { const res = await get(env, path, init); return { res, body: await res.json() }; };
const bearer = (k) => ({ headers: { authorization: `Bearer ${k.key}` } });

test("/api/address: wards by name without accents, in one province or all, best first", async () => {
  const env = fresh();
  const { res, body } = await json(env, "/api/address?q=ben%20thanh&province=79&limit=10");
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("access-control-allow-origin"), "*");
  assert.match(res.headers.get("content-type"), /^application\/json/);
  assert.deepEqual(body.asOf, book.asOf);
  assert.equal(body.q, "ben thanh");
  assert.equal(body.province, "79");
  assert.equal(body.wards[0].code, "26743");
  assert.deepEqual(body.wards[0], { code: "26743", name: "Bến Thành", fullName: "Phường Bến Thành", type: "phường", provinceCode: "79", provinceName: "Hồ Chí Minh" });
  assert.equal(body.count, body.wards.length);
  // The same as the package's search(), accents typed or not.
  const same = await json(env, "/api/address?q=B%E1%BA%BFn%20Th%C3%A0nh&province=79");
  assert.deepEqual(same.body.wards.map((w) => w.code), book.search("Bến Thành", { province: "79", limit: 10 }).map((w) => w.code));
  const all = await json(env, "/api/address?q=ba%20dinh&limit=3");
  assert.equal(all.body.province, null);
  assert.equal(all.body.wards[0].code, "00004");
  assert.ok(all.body.wards.length <= 3);
  const byCode = await json(env, "/api/address?q=26743");
  assert.equal(byCode.body.wards[0].name, "Bến Thành", "a ward's code finds it too");
  assert.equal((await json(env, "/api/address?q=ba%20dinh")).body.wards.length <= 10, true, "ten by default");
  const none = await json(env, "/api/address?q=zzzz%20qqqq");
  assert.equal(none.res.status, 200);
  assert.deepEqual(none.body.wards, []);
  const nowhere = await json(env, "/api/address?q=ben%20thanh&province=99");
  assert.equal(nowhere.res.status, 404);
  assert.match(nowhere.body.error, /No province with code 99/);
  assert.deepEqual(nowhere.body.asOf, book.asOf);
});

test("/api/address/provinces: the 34, a search that knows the old names, one province and its wards", async () => {
  const env = fresh();
  const list = await json(env, "/api/address/provinces");
  assert.equal(list.res.status, 200);
  assert.equal(list.body.count, 34);
  assert.deepEqual(list.body.provinces.map((p) => p.code), book.provinces().map((p) => p.code));
  assert.deepEqual(list.body.asOf, book.asOf);
  const old = await json(env, "/api/address/provinces?q=binh%20duong");
  assert.equal(old.body.provinces[0].code, "79", "Bình Dương is in Hồ Chí Minh now");
  const one = await json(env, "/api/address/provinces/79");
  assert.equal(one.body.province.name, "Hồ Chí Minh");
  assert.equal(one.body.wardCount, book.wards("79").length);
  const wards = await json(env, "/api/address/provinces/79/wards");
  assert.equal(wards.res.status, 200);
  assert.equal(wards.body.province.code, "79");
  assert.equal(wards.body.count, book.wards("79").length);
  assert.deepEqual(wards.body.wards.map((w) => w.code), book.wards("79").map((w) => w.code));
  assert.ok(wards.body.wards.every((w) => w.provinceCode === "79" && w.provinceName === "Hồ Chí Minh"));
  assert.equal((await get(env, "/api/address/provinces/99")).status, 404);
  assert.equal((await get(env, "/api/address/provinces/99/wards")).status, 404);
  assert.equal((await get(env, "/api/address/provinces/79/")).status, 200, "a trailing slash is the same address");
});

test("/api/address/wards/<code>: one ward with its province, 404 for a code that isn't one", async () => {
  const env = fresh();
  const { res, body } = await json(env, "/api/address/wards/26743");
  assert.equal(res.status, 200);
  assert.equal(body.ward.fullName, "Phường Bến Thành");
  assert.equal(body.province.code, "79");
  assert.deepEqual(body.asOf, book.asOf);
  assert.equal((await json(env, "/api/address/wards/00004")).body.province.name, "Hà Nội");
  const gone = await json(env, "/api/address/wards/99999");
  assert.equal(gone.res.status, 404);
  assert.match(gone.body.error, /No ward with code 99999/);
  assert.deepEqual(gone.body.asOf, book.asOf);
});

test("/api/address/check: ok for a ward in its province, else the reason", async () => {
  const env = fresh();
  const ok = await json(env, "/api/address/check?province=79&ward=26743");
  assert.equal(ok.res.status, 200);
  assert.equal(ok.body.ok, true);
  assert.equal(ok.body.province.code, "79");
  assert.equal(ok.body.ward.code, "26743");
  assert.deepEqual(ok.body.asOf, book.asOf);

  const elsewhere = await json(env, "/api/address/check?province=01&ward=26743");
  assert.equal(elsewhere.res.status, 200, "a wrong pair is an answer, not a bad request");
  assert.equal(elsewhere.body.ok, false);
  assert.equal(elsewhere.body.reason, "ward-not-in-province");
  assert.equal(elsewhere.body.province, "01");
  assert.equal(elsewhere.body.ward, "26743");
  assert.equal(elsewhere.body.wardProvince.code, "79");
  assert.match(elsewhere.body.message, /Phường Bến Thành \(26743\) is in Thành phố Hồ Chí Minh \(79\), not Thành phố Hà Nội \(01\)/);
  assert.match(elsewhere.body.messageVi, /thuộc Thành phố Hồ Chí Minh/);
  assert.deepEqual(elsewhere.body.asOf, book.asOf);

  const noWard = await json(env, "/api/address/check?province=79&ward=99999");
  assert.deepEqual([noWard.body.ok, noWard.body.reason], [false, "unknown-ward"]);
  const noProvince = await json(env, "/api/address/check?province=99&ward=26743");
  assert.deepEqual([noProvince.body.ok, noProvince.body.reason], [false, "unknown-province"]);
});

test("/api/address: strict input, 400 with a reason; 404 off the map; GET only", async () => {
  const env = fresh();
  const bad = {
    "/api/address": /Give q/,
    "/api/address?q=": /Give q|letter or a digit/,
    "/api/address?q=%20%2C%2C%20": /letter or a digit/,
    [`/api/address?q=${"a".repeat(MAX_Q + 1)}`]: new RegExp(`at most ${MAX_Q}`),
    "/api/address?q=ba&limit=0": /limit/,
    [`/api/address?q=ba&limit=${MAX_LIMIT + 1}`]: /limit/,
    "/api/address?q=ba&limit=ten": /limit/,
    "/api/address?q=ba&limit=2.5": /limit/,
    "/api/address?q=ba&province=7": /two digits/,
    "/api/address?q=ba&province=079": /two digits/,
    "/api/address?q=ba&province=hcm": /two digits/,
    "/api/address?q=ba&city=79": /Unknown parameter "city"/,
    "/api/address?q=ba&q=bo": /Give q once/,
    "/api/address/provinces/7": /two digits/,
    "/api/address/provinces/ho-chi-minh/wards": /two digits/,
    "/api/address/provinces/79?q=x": /takes none/,
    "/api/address/wards/2674": /five digits/,
    "/api/address/wards/267430": /five digits/,
    "/api/address/wards/%3Cb%3E": /five digits/,
    "/api/address/check?province=79": /Give both/,
    "/api/address/check?ward=26743": /Give both/,
    "/api/address/check?province=79&ward=abc": /five digits/,
  };
  for (const [path, why] of Object.entries(bad)) {
    const { res, body } = await json(env, path);
    assert.equal(res.status, 400, path);
    assert.match(body.error, why, path);
    assert.deepEqual(body.asOf, book.asOf, `${path}: every answer carries asOf`);
    assert.match(res.headers.get("cache-control"), /no-store/, `${path}: a refusal is not cached`);
    assert.equal(res.headers.get("access-control-allow-origin"), "*", `${path}: the browser can read why`);
  }
  assert.equal((await get(env, `/api/address?q=${"a".repeat(MAX_Q)}`)).status, 200, `${MAX_Q} characters are fine`);
  assert.equal((await get(env, "/api/address?q=ba&_=1734000000000")).status, 200, "jQuery's cache buster is ignored");
  assert.equal((await get(env, "/api/address/districts")).status, 404);
  assert.equal((await get(env, "/api/address/provinces/79/wards/26743")).status, 404);
  for (const method of ["POST", "PUT", "DELETE", "PATCH"]) {
    const res = await get(env, "/api/address?q=ba", { method });
    assert.equal(res.status, 405, method);
    assert.match(res.headers.get("allow"), /GET/);
    assert.deepEqual((await res.json()).asOf, book.asOf);
  }
  const head = await get(env, "/api/address/provinces", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
});

test("/api/address: CORS for any site, the Authorization header allowed", async () => {
  const env = fresh();
  const pre = await get(env, "/api/address/check", { method: "OPTIONS", headers: { origin: "https://shop.example", "access-control-request-headers": "authorization" } });
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get("access-control-allow-origin"), "*");
  assert.match(pre.headers.get("access-control-allow-headers"), /authorization/);
  assert.match(pre.headers.get("access-control-allow-methods"), /GET/);
  const res = await get(env, "/api/address/provinces", { headers: { origin: "https://shop.example" } });
  assert.equal(res.headers.get("access-control-allow-origin"), "*");
});

/** Like limiter(), but `max` for each key on its own, as Cloudflare's rate limiter counts. */
function perKey(max) {
  const seen = [];
  return { seen, limit: async ({ key }) => (seen.push(key), { success: seen.filter((k) => k === key).length <= max }) };
}

test("/api/address: a limit per address without a key, a higher one per key, the /api/match keys", async () => {
  const env = fresh({ ADDRESS_LIMIT: perKey(2), ADDRESS_KEY_LIMIT: perKey(3), MATCH_LIMIT: limiter(), MATCH_KEY_LIMIT: limiter() });
  const from = (ip, extra = {}) => ({ headers: { "cf-connecting-ip": ip, ...extra } });
  assert.equal((await get(env, "/api/address/provinces", from("203.0.113.9"))).status, 200);
  assert.equal((await get(env, "/api/address?q=ba", from("203.0.113.9"))).status, 200);
  const over = await get(env, "/api/address/wards/26743", from("203.0.113.9"));
  assert.equal(over.status, 429);
  assert.equal(over.headers.get("retry-after"), "60");
  assert.equal(over.headers.get("access-control-allow-origin"), "*");
  assert.match((await over.json()).error, /ask for an API key/);
  assert.equal((await get(env, "/api/address/provinces", from("198.51.100.7"))).status, 200, "another address has its own");
  assert.deepEqual(env.ADDRESS_LIMIT.seen, ["203.0.113.9", "203.0.113.9", "203.0.113.9", "198.51.100.7"]);

  const k = await keyFor(env);
  for (let i = 0; i < 3; i++) assert.equal((await get(env, "/api/address/provinces", from("203.0.113.9", { authorization: `Bearer ${k.key}` }))).status, 200);
  assert.equal((await get(env, "/api/address/provinces", bearer(k))).status, 429);
  assert.deepEqual(env.ADDRESS_KEY_LIMIT.seen, [k.id, k.id, k.id, k.id]);
  assert.deepEqual(env.MATCH_LIMIT.seen, [], "apart from /api/match's limits");
  assert.deepEqual(env.MATCH_KEY_LIMIT.seen, []);

  for (const auth of ["Bearer nope", `Bearer ${(await newKey()).key}`]) {
    const res = await get(env, "/api/address/provinces", { headers: { authorization: auth } });
    assert.equal(res.status, 401, auth);
    assert.match(res.headers.get("cache-control"), /no-store/);
  }
  const wranglerLimits = readFileSync(new URL("wrangler.jsonc", root), "utf8");
  const per = (name) => +wranglerLimits.match(new RegExp(`"${name}".*?"limit": (\\d+)`))[1];
  assert.ok(per("ADDRESS_LIMIT") > 0);
  assert.ok(per("ADDRESS_KEY_LIMIT") > per("ADDRESS_LIMIT"), "keyed calls get the higher limit in wrangler.jsonc");
});

test("/api/address: use counted per key and day in api_usage, apart from /api/match, edge hits too", async () => {
  const env = fresh();
  const a = await keyFor(env, "Shop A"), b = await keyFor(env, "Shop B");
  await get(env, "/api/address?q=ben%20thanh&province=79", bearer(a));     // 1 ward
  await get(env, "/api/address?q=ben%20thanh&province=79", bearer(a));     // the same, from the edge
  await get(env, "/api/address/check?province=01&ward=26743", bearer(a));  // not ok
  await get(env, "/api/address/provinces/79/wards", bearer(b));
  await get(env, "/api/address/provinces");                                // no key: not counted
  await get(env, "/api/address?q=ba&limit=0", bearer(a));                  // refused: not counted
  await get(env, "/api/address/provinces", { ...bearer(a), method: "HEAD" }); // HEAD: not counted
  await batch(env, ["POS GS25 HCM"], a.key);                                // /api/match, its own row
  const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const rows = Object.fromEntries(usage(env).map((r) => [r.key_id, { ...r }]));
  assert.deepEqual(rows[`address:${a.id}`], { key_id: `address:${a.id}`, day, calls: 3, lines: 2, matched: 2 });
  assert.deepEqual(rows[`address:${b.id}`], { key_id: `address:${b.id}`, day, calls: 1, lines: book.wards("79").length, matched: 1 });
  assert.equal(rows["address:"], undefined, "calls without a key are not written");
  assert.deepEqual(rows[a.id], { key_id: a.id, day, calls: 1, lines: 1, matched: 1 }, "/api/match's numbers stay its own");
  mock.timers.setTime(Date.now() + DAY);
  await get(env, "/api/address/provinces", bearer(a));
  assert.equal(usage(env).filter((r) => r.key_id === `address:${a.id}`).length, 2, "a new row for a new day");

  // The owner's view keeps them apart: /api/match's tables untouched, address calls in their own list.
  const admin = { ...env, STATS_DEV: "1" };
  const data = await (await api(admin, "/stats/match/?format=json")).json();
  assert.ok(data.daily.every((d) => !d.key_id.startsWith("address:")));
  assert.equal(data.keys.find((x) => x.id === a.id).month, 1, "match lines only");
  const mine = data.address.find((r) => r.key_id === a.id);
  assert.equal(mine.month, 4);
  assert.match(await (await api(admin, "/stats/match/")).text(), /api\/address/);
});

test("/api/address: public and cached at the edge, one copy per normalised query and list date", async () => {
  const env = fresh();
  const first = await get(env, "/api/address?q=B%E1%BA%BFn%20Th%C3%A0nh&province=79");
  assert.equal(first.status, 200);
  const cc = first.headers.get("cache-control");
  assert.match(cc, /^public/);
  assert.match(cc, /s-maxage=\d+/);
  assert.match(cc, /max-age=\d+/);
  assert.equal(first.headers.get("x-usage"), null, "the edge's bookkeeping never reaches the caller");
  const keys = [...edge.keys()];
  assert.equal(keys.length, 1);
  assert.ok(keys[0].includes(book.asOf.wards) && keys[0].includes(book.asOf.provinces), "the lists' date is in the cache key");
  // Typed another way, the same query: no new copy.
  await get(env, "/api/address?province=79&q=ben%20%20THANH&limit=10");
  await get(env, "/api/address?q=ben%20thanh&province=79", bearer(await keyFor(env)));
  assert.equal(edge.size, 1, "accents, case, spaces, order and the default limit don't make new copies");
  // The second answer really is the edge's: change the cached copy and see it come back.
  const [k] = edge.keys();
  const cached = edge.get(k);
  edge.set(k, new Response('{"from":"edge"}', { status: 200, headers: cached.headers }));
  const again = await get(env, "/api/address?q=ben%20thanh&province=79");
  assert.deepEqual(await again.json(), { from: "edge" });
  assert.equal(again.headers.get("x-usage"), null);
  assert.match(again.headers.get("cache-control"), /^public/);
  await get(env, "/api/address?q=ben%20thanh&province=01");
  assert.equal(edge.size, 2, "another province, another copy");
  const missing = await get(env, "/api/address/wards/99999");
  assert.match(missing.headers.get("cache-control"), /^public/, "a code that is no ward stays no ward until the list changes");
});

// ---------- Official brand pages: claims by DNS (worker/claim.js) ----------

// The settings object the Worker reads (same module), opened and closed by each test.
const claim = (await import(new URL("web/src/content/claim.json", root))).default;
const CLAIM_SECRET = "test-claim-secret";
const GS25 = "gs25.com.vn"; // from https://gs25.com.vn/vi in data/brands.json
const RECORD = `${claim.record}.${GS25}`;

/** What the Worker should hand out: the first 32 hex digits of HMAC-SHA256(secret, brand|domain|YYYY-MM). */
const claimTok = (brand, domain, ym, secret = CLAIM_SECRET) => createHmac("sha256", secret).update(`${brand}|${domain}|${ym}`).digest("hex").slice(0, 32);
/** The month in Vietnam (UTC+7) of the mocked clock, `back` months ago. */
const vnMonth = (back = 0) => { const vn = new Date(Date.now() + 7 * 3600e3); return new Date(Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth() - back, 1)).toISOString().slice(0, 7); };

async function withClaim(change, fn) {
  const before = structuredClone(claim);
  Object.assign(claim, change);
  try { await fn(); } finally { for (const k of Object.keys(claim)) delete claim[k]; Object.assign(claim, before); }
}
const claimOpen = (fn) => withClaim({ open: true }, fn);
const claimEnv = (extra = {}) => fresh({ CLAIM_SECRET, CLAIM_LIMIT: { limit: async () => ({ success: true }) }, ...extra });

/** DNS over HTTPS as Cloudflare's JSON API answers it: `zone` maps a name to its TXT strings, a Status, or an HTTP error. */
function doh(zone = {}) {
  const calls = [];
  const fetch = async (input, init = {}) => {
    const u = new URL(String(input instanceof Request ? input.url : input));
    calls.push({ url: u, accept: new Headers(init.headers).get("accept") });
    if (u.origin + u.pathname !== "https://cloudflare-dns.com/dns-query") return new Response("not stubbed", { status: 599 });
    const name = u.searchParams.get("name"), z = zone[name];
    if (z === 500) return new Response("down", { status: 500 });
    if (z === undefined) return Response.json({ Status: 3, Question: [{ name, type: 16 }] });
    if (typeof z === "number") return Response.json({ Status: z });
    return Response.json({ Status: 0, Answer: z.map((data) => ({ name, type: 16, TTL: 300, data: data.startsWith('"') ? data : `"${data}"` })) });
  };
  return { fetch, calls };
}

async function claimCall(env, path, body, { origin = SITE, method = "POST", ip = "203.0.113.7" } = {}) {
  const later = [];
  const init = { method, headers: { origin, "content-type": "application/json", "cf-connecting-ip": ip } };
  if (method === "POST") init.body = typeof body === "string" ? body : JSON.stringify(body ?? {});
  const res = await worker.fetch(new Request(SITE + path, init), env, { waitUntil: (p) => later.push(p) });
  await Promise.all(later);
  return { res, data: await res.json() };
}
const claimForm = (fields = {}) => ({
  brand: "gs25", domain: GS25, name: "Nguyễn Thị Lan", email: "lan.nguyen@gs25.com.vn", lang: "vi", agree: true,
  files: `https://gs25.com.vn/press/gs25-logo.svg\nhttps://cdn.gs25.com.vn/brand/tile.PNG`, presskit: "https://gs25.com.vn/press/",
  colours: "#0a8fd1, 00A0E9", note: "Logo mới từ tháng 6/2026.\n\n\n\nMàu xanh đậm hơn.", ...fields,
});
const tableRows = (env) => env.DB.raw.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all()
  .reduce((n, t) => n + env.DB.raw.prepare(`SELECT COUNT(*) AS n FROM "${t.name}"`).get().n, 0);

test("claim: while `open` is false, every claim route is refused and DNS is never asked", () => withClaim({ open: false }, async () => {
  const env = claimEnv(), dns = doh({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth())] });
  await withFetch(dns, async () => {
    for (const p of ["token", "check", "submit"]) {
      const { res, data } = await claimCall(env, `/api/claim/${p}`, claimForm());
      assert.equal(res.status, 403, p);
      assert.equal(data.error, "closed");
    }
  });
  assert.equal(dns.calls.length, 0);
  assert.equal(env.mails.length, 0);
}));

test("claim: without CLAIM_SECRET it is not set up (503); POST only, from the site only; unknown paths 404", () => claimOpen(async () => {
  const noSecret = claimEnv({ CLAIM_SECRET: undefined });
  const { res, data } = await claimCall(noSecret, "/api/claim/token", { brand: "gs25" });
  assert.equal(res.status, 503);
  assert.match(data.error, /not set up/);
  const env = claimEnv();
  assert.equal((await claimCall(env, "/api/claim/token", null, { method: "GET" })).res.status, 405);
  assert.equal((await claimCall(env, "/api/claim/token", { brand: "gs25" }, { origin: "https://evil.example" })).res.status, 403);
  assert.equal((await claimCall(env, "/api/claim/nothing", { brand: "gs25" })).res.status, 404);
  assert.equal((await claimCall(env, "/api/claim/token", "brand=gs25")).res.status, 400, "JSON only");
  assert.equal((await claimCall(env, "/api/claim/token", "[]")).res.status, 400);
}));

test("claim token: an HMAC of brand, domain and month, as a TXT record on the brand's own domain", () => claimOpen(async () => {
  const env = claimEnv();
  const { res, data } = await claimCall(env, "/api/claim/token", { brand: "gs25" });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("cache-control"), "no-store");
  const tok = claimTok("gs25", GS25, vnMonth());
  assert.deepEqual(data, { brand: "gs25", name: "GS25", domain: GS25, domains: [GS25], record: { type: "TXT", name: `_vnlogos-claim.${GS25}`, value: `vnlogos-claim=${tok}` } });
  assert.match(tok, /^[0-9a-f]{32}$/);
  // The same brand and domain give the same token all month; anything else, another one.
  assert.equal((await claimCall(env, "/api/claim/token", { brand: "gs25", domain: `https://www.${GS25.toUpperCase()}/` })).data.record.value, data.record.value, "www., case and a URL are read as the domain");
  assert.notEqual(claimTok("gs25", GS25, vnMonth(1)), tok);
  assert.notEqual(claimTok("gs25", GS25, vnMonth(), "another-secret"), tok);
  const other = await claimCall(claimEnv({ CLAIM_SECRET: "another-secret" }), "/api/claim/token", { brand: "gs25" });
  assert.notEqual(other.data.record.value, data.record.value, "a new secret voids old tokens");
  // Banks claim with their homepage.
  const vcb = await claimCall(env, "/api/claim/token", { brand: "vcb" });
  assert.equal(vcb.res.status, 200);
  assert.equal(vcb.data.domain, "vietcombank.com.vn");
  assert.equal(vcb.data.record.value, `vnlogos-claim=${claimTok("vcb", "vietcombank.com.vn", vnMonth())}`);
  // Refused: another domain, a brand with no website, an id that isn't a brand or bank (dishes can't be claimed).
  const wrong = await claimCall(env, "/api/claim/token", { brand: "gs25", domain: "gs25-fake.com" });
  assert.equal(wrong.res.status, 400);
  assert.deepEqual(wrong.data, { error: "domain", domains: [GS25] });
  assert.equal((await claimCall(env, "/api/claim/token", { brand: "gs25", domain: "evil.gs25.com.vn" })).data.error, "domain", "not even a subdomain");
  assert.equal((await claimCall(env, "/api/claim/token", { brand: "mixue" })).data.error, "no-domain");
  assert.equal((await claimCall(env, "/api/claim/token", { brand: "pho-bo" })).res.status, 404);
  assert.equal((await claimCall(env, "/api/claim/token", { brand: "nope" })).data.error, "brand");
}));

test("claim check: reads _vnlogos-claim.<domain> over DoH: match, wrong token, last month's, none, wrong domain", () => claimOpen(async () => {
  const env = claimEnv();
  const ask = (zone, body = { brand: "gs25", domain: GS25 }) => { const dns = doh(zone); return withFetch(dns, async () => ({ ...(await claimCall(env, "/api/claim/check", body)), dns })); };

  const ok = await ask({ [RECORD]: ["v=spf1 -all", claim.prefix + claimTok("gs25", GS25, vnMonth())] });
  assert.equal(ok.res.status, 200);
  assert.deepEqual(ok.data, { ok: true, brand: "gs25", domain: GS25 });
  assert.equal(ok.dns.calls.length, 1);
  assert.equal(ok.dns.calls[0].url.searchParams.get("name"), RECORD);
  assert.equal(ok.dns.calls[0].url.searchParams.get("type"), "TXT");
  assert.equal(ok.dns.calls[0].accept, "application/dns-json");

  const wrong = await ask({ [RECORD]: [claim.prefix + claimTok("circle-k", GS25, vnMonth())] });
  assert.equal(wrong.res.status, 409);
  assert.deepEqual(wrong.data, { error: "dns-wrong", record: RECORD });
  assert.equal((await ask({ [RECORD]: [claim.prefix + "0".repeat(32)] })).data.error, "dns-wrong");

  const last = await ask({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth(1))] });
  assert.equal(last.res.status, 200, "last month's token still counts");
  assert.equal((await ask({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth(2))] })).data.error, "dns-wrong", "not the month before");

  // A long record split in two quoted strings, in upper case: still the token.
  const t = claimTok("gs25", GS25, vnMonth()).toUpperCase();
  assert.equal((await ask({ [RECORD]: [`"${claim.prefix}${t.slice(0, 10)}" "${t.slice(10)}"`] })).res.status, 200);

  const none = await ask({});
  assert.equal(none.res.status, 409);
  assert.equal(none.data.error, "dns-missing");
  assert.equal((await ask({ [RECORD]: ["google-site-verification=abc"] })).data.error, "dns-missing");

  // The right record on a domain that isn't the brand's proves nothing: refused before DNS is asked.
  const elsewhere = await ask({ ["_vnlogos-claim.gs25-fake.com"]: [claim.prefix + claimTok("gs25", "gs25-fake.com", vnMonth())] }, { brand: "gs25", domain: "gs25-fake.com" });
  assert.equal(elsewhere.res.status, 400);
  assert.equal(elsewhere.data.error, "domain");
  assert.equal(elsewhere.dns.calls.length, 0);

  assert.equal((await ask({ [RECORD]: 500 })).res.status, 502, "DNS down");
  assert.equal((await ask({ [RECORD]: 2 })).data.error, "dns-lookup", "SERVFAIL");
}));

test("claim check: a record added on the last day of the month still works on the first of the next (Vietnam time)", () => claimOpen(async () => {
  const env = claimEnv();
  const added = claimTok("gs25", GS25, "2030-03");
  mock.timers.setTime(Date.parse("2030-03-31T18:30:00Z")); // 01:30 on 1 April in Vietnam
  assert.equal(vnMonth(), "2030-04");
  const { res } = await withFetch(doh({ [RECORD]: [claim.prefix + added] }), () => claimCall(env, "/api/claim/check", { brand: "gs25", domain: GS25 }));
  assert.equal(res.status, 200);
}));

test("claim submit: checks DNS again, mails Rin everything with a reply-to, answers a reference, stores nothing", () => claimOpen(async () => {
  const env = claimEnv();
  const dns = doh({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth())] });
  const { res, data } = await withFetch(dns, () => claimCall(env, "/api/claim/submit", claimForm()));
  assert.equal(res.status, 200);
  assert.match(data.ref, /^CLM\d{6}$/);
  assert.equal(data.brand, "gs25");
  assert.equal(data.domain, GS25);
  assert.equal(data.message, claim.copy.received.vi.replace("{ref}", data.ref).replace("{days}", String(claim.reviewDays)));
  assert.equal(dns.calls.length, 1, "the record is read again at submit");
  assert.equal(tableRows(env), 0, "nothing in D1");

  assert.equal(env.mails.length, 1);
  const [m] = env.mails;
  assert.equal(m.to, "owner@example.com");
  assert.equal(m.replyTo, "lan.nguyen@gs25.com.vn");
  assert.match(m.subject, /GS25/);
  assert.ok(m.subject.includes(GS25) && m.subject.includes(data.ref));
  for (const s of ["https://vnlogos.com/vi/logo/gs25/", RECORD, "Nguyễn Thị Lan", "https://gs25.com.vn/press/gs25-logo.svg", "https://cdn.gs25.com.vn/brand/tile.PNG",
    "https://gs25.com.vn/press/", "#0A8FD1, #00A0E9", "nền #FFFFFF, chữ #0A8FD1", "Logo mới từ tháng 6/2026.\n\nMàu xanh đậm hơn.", "data/brands.json"])
    assert.ok(m.text.includes(s), `the mail has ${s}`);
  assert.ok(m.text.includes(`"verified": {\n  "domain": "${GS25}",\n  "date": "2030-03-10",\n  "guidelines": "https://gs25.com.vn/press/"\n}`), "ready to paste");

  // English, a bank, a press kit off the brand's site, and no file links: fine, flagged in the mail.
  const vcb = doh({ "_vnlogos-claim.vietcombank.com.vn": [claim.prefix + claimTok("vcb", "vietcombank.com.vn", vnMonth())] });
  const en = await withFetch(vcb, () => claimCall(env, "/api/claim/submit", claimForm({ brand: "vcb", domain: "vietcombank.com.vn", email: "brand@vietcombank.com.vn", files: [], presskit: "https://drive.example.com/kit", colours: "", lang: "en" })));
  assert.equal(en.res.status, 200);
  assert.ok(en.data.message.startsWith("Received, reference"));
  assert.ok(env.mails[1].text.includes("ngoài tên miền"));
  assert.ok(env.mails[1].text.includes("data/banks.json"));
  assert.ok(!env.mails[1].text.includes("guidelines"), "a press kit off the brand's site is not offered as its guidelines");
}));

test("claim submit: bad details are refused with the field, and nothing is mailed", () => claimOpen(async () => {
  const env = claimEnv();
  const dns = doh({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth())] });
  await withFetch(dns, async () => {
    for (const [fields, error] of [
      [{ name: "L" }, "name"],
      [{ email: "lan" }, "email"],
      [{ email: "lan@gmail.com" }, "email-domain"],
      [{ email: "lan@gs25-fake.com.vn" }, "email-domain"],
      [{ email: "lan@com.vn" }, "email-domain"],
      [{ email: "attacker@evil.com,.gs25.com.vn" }, "email"],
      [{ email: "Lan <lan@gs25.com.vn>" }, "email"],
      [{ files: "https://evil.example/gs25.svg" }, "files"],
      [{ files: "http://gs25.com.vn/logo.svg" }, "files"],
      [{ files: "https://gs25.com.vn/logo.jpg" }, "files"],
      [{ files: "https://gs25.com.vn/logo.svg?x=1 not-a-link" }, "files"],
      [{ files: Array.from({ length: claim.maxFiles + 1 }, (_, i) => `https://gs25.com.vn/${i}.png`) }, "files"],
      [{ files: "", presskit: "" }, "files"],
      [{ presskit: "javascript:alert(1)" }, "presskit"],
      [{ colours: "#0A8FD1, blue" }, "colours"],
      [{ colours: "#0A8FD" }, "colours"],
      [{ colours: Array.from({ length: claim.maxColours + 1 }, (_, i) => `#00000${i}`) }, "colours"],
      [{ agree: "yes" }, "agree"],
      [{ domain: "gs25-fake.com" }, "domain"],
    ]) {
      const { res, data } = await claimCall(env, "/api/claim/submit", claimForm(fields));
      assert.equal(res.status, 400, JSON.stringify(fields));
      assert.equal(data.error, error, JSON.stringify(fields));
    }
  });
  assert.equal(env.mails.length, 0);
  // Accepted: a mailbox on a subdomain, colours without # in any case, a note cut to noteMax.
  const ok = await withFetch(dns, () => claimCall(env, "/api/claim/submit", claimForm({ email: "Brand@Marketing.GS25.com.vn", colours: ["0a8fd1"], note: "x".repeat(claim.noteMax + 50) })));
  assert.equal(ok.res.status, 200);
  assert.equal(env.mails[0].replyTo, "brand@marketing.gs25.com.vn");
  assert.ok(env.mails[0].text.includes("#0A8FD1"));
  assert.ok(env.mails[0].text.includes("x".repeat(claim.noteMax)) && !env.mails[0].text.includes("x".repeat(claim.noteMax + 1)));
  // shop.tiktok.com is claimed with a @tiktok.com address.
  const tiktok = doh({ "_vnlogos-claim.shop.tiktok.com": [claim.prefix + claimTok("tiktok-shop", "shop.tiktok.com", vnMonth())] });
  const tk = await withFetch(tiktok, () => claimCall(env, "/api/claim/submit", claimForm({ brand: "tiktok-shop", domain: "shop.tiktok.com", email: "brand@tiktok.com", files: "https://sf.tiktok.com/logo.svg" })));
  assert.equal(tk.res.status, 200);
}));

test("claim submit: without the record, or when the mail can't go, nothing is claimed", () => claimOpen(async () => {
  const env = claimEnv();
  const gone = await withFetch(doh({}), () => claimCall(env, "/api/claim/submit", claimForm()));
  assert.equal(gone.res.status, 409);
  assert.equal(gone.data.error, "dns-missing");
  const wrong = await withFetch(doh({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth(3))] }), () => claimCall(env, "/api/claim/submit", claimForm()));
  assert.equal(wrong.data.error, "dns-wrong");
  assert.equal(env.mails.length, 0);
  // The mail is the only record: if it fails, the claimant is told, not handed a reference.
  const broken = claimEnv({ EMAIL: { send: async () => { throw new Error("not verified"); } } });
  const res = await withFetch(doh({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth())] }), () => claimCall(broken, "/api/claim/submit", claimForm()));
  assert.equal(res.res.status, 502);
  assert.equal(res.data.error, "mail");
  assert.equal(res.data.ref, undefined);
  const noMail = await withFetch(doh({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth())] }), () => claimCall(claimEnv({ NOTIFY_EMAIL: undefined }), "/api/claim/submit", claimForm()));
  assert.equal(noMail.res.status, 503);
}));

test("claim: the rate limit answers 429 per address before any work, on every route", () => claimOpen(async () => {
  const keys = [];
  const env = claimEnv({ CLAIM_LIMIT: { limit: async ({ key }) => (keys.push(key), { success: false }) } });
  const dns = doh({ [RECORD]: [claim.prefix + claimTok("gs25", GS25, vnMonth())] });
  await withFetch(dns, async () => {
    for (const p of ["token", "check", "submit"]) {
      const { res } = await claimCall(env, `/api/claim/${p}`, claimForm(), { ip: "198.51.100.9" });
      assert.equal(res.status, 429, p);
    }
  });
  assert.deepEqual(keys, ["198.51.100.9", "198.51.100.9", "198.51.100.9"]);
  assert.equal(dns.calls.length, 0);
  assert.equal(env.mails.length, 0);
}));

// ---------- Di sản packs, confirmed the same way ----------

test("heritage: an order asks the buyer, and opens its downloads once the owner confirms it", async () => {
  const env = fresh();
  const make = (body) => hit(env, "/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ tier: "commercial", lang: "vi", ...body }) });
  assert.equal((await (await make({})).json()).error, "name");
  assert.equal((await (await make({ name: "Người mua" })).json()).error, "email");
  const res = await make(BUYER);
  assert.equal(res.status, 200);
  const order = await res.json();
  assert.match(env.mails.at(-1).subject, new RegExp(`đơn mới ${order.code}`));
  assert.equal((await hit(env, `/api/heritage/zip?code=${order.code}&t=${order.token}&e=x`)).status, 402);
  await Promise.all([pay(env, order), pay(env, order)]);
  const o = row(env, "orders", order.code);
  assert.deepEqual([o.status, o.paid, o.name, o.email], ["paid", order.amount, BUYER.name, BUYER.email]);
  assert.equal(env.revenue.filter((r) => r.customer === order.code).length, 1);
  const st = await (await hit(env, `/api/heritage/status?code=${order.code}&t=${order.token}`)).json();
  assert.ok(st.packs.length > 0);
});

test("heritage: a cart of several provinces is one order, one code, and opens just those zips", async () => {
  const env = fresh({ STATS_DEV: "1" });
  const make = (items) => hit(env, "/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ items, lang: "vi", ...BUYER }) });
  const [a, b, c] = pro.editions.map((e) => e.id);
  const personal = pro.tiers.find((t) => t.id === "personal").price;
  const commercial = pro.tiers.find((t) => t.id === "commercial").price;

  assert.equal((await (await make([])).json()).error, "items");
  assert.equal((await (await make([{ tier: "personal", edition: "nowhere" }])).json()).error, "edition");
  assert.equal((await (await make([{ tier: "commercial" }, { tier: "personal", edition: a }])).json()).error, "mix", "every province already has the one picked");
  assert.equal((await (await make([{ tier: "commercial" }, { tier: "extended" }])).json()).error, "mix");

  const res = await make([{ tier: "personal", edition: a }, { tier: "personal", edition: b }, { tier: "personal", edition: a }, { tier: "personal", edition: c }]);
  assert.equal(res.status, 200);
  const order = await res.json();
  assert.equal(order.amount, 3 * personal, "the server prices it, a twice-picked province once");
  assert.deepEqual(order.items.map((i) => i.edition), [a, b, c]);
  assert.match(order.qr, new RegExp(`amount=${3 * personal}`));
  assert.deepEqual([row(env, "heritage_orders", order.code).tier, row(env, "heritage_orders", order.code).edition], ["personal", null]);
  assert.match(env.mails.at(-1).text, new RegExp(pro.editions[1].name));

  const view = await (await hit(env, `/api/order?code=${order.code}&t=${order.token}`)).json();
  assert.deepEqual(view.heritage.items.map((i) => [i.edition, i.editionName, i.price]), pro.editions.slice(0, 3).map((e) => [e.id, e.name, personal]));
  const admin = (await (await hit(env, "/stats/orders/api")).json()).orders.find((o) => o.code === order.code);
  assert.match(admin.what, new RegExp(`${pro.editions[0].name}, ${pro.editions[1].name}, ${pro.editions[2].name}`));

  await pay(env, order);
  const st = await (await hit(env, `/api/heritage/status?code=${order.code}&t=${order.token}`)).json();
  assert.deepEqual(st.packs.map((p) => p.id), [a, b, c]);
  assert.equal((await hit(env, `/api/heritage/zip?code=${order.code}&t=${order.token}&e=${b}`)).status, 200);
  assert.equal((await hit(env, `/api/heritage/zip?code=${order.code}&t=${order.token}&e=${pro.editions[3].id}`)).status, 403, "not in the cart");

  const all = await (await make([{ tier: "commercial" }])).json();
  assert.equal(all.amount, commercial);
  assert.deepEqual(all.items, [{ tier: "commercial", edition: null, price: commercial }]);

  // An order made before carts (no heritage_items row) still opens its one pack.
  const old = await (await make([{ tier: "personal", edition: c }])).json();
  env.DB.raw.prepare("DELETE FROM heritage_items WHERE code = ?").run(old.code);
  await pay(env, old);
  assert.deepEqual((await (await hit(env, `/api/heritage/status?code=${old.code}&t=${old.token}`)).json()).packs.map((p) => p.id), [c]);
});

// ---------- Accounts (worker/auth.js) ----------

const AUTH = { AUTH_SECRET: "test-auth-secret", GOOGLE_CLIENT_ID: "gid.apps", GOOGLE_CLIENT_SECRET: "gsec", GITHUB_CLIENT_ID: "hid", GITHUB_CLIENT_SECRET: "hsec" };
const jar = (res) => Object.fromEntries(res.headers.getSetCookie().map((c) => { const [kv] = c.split(";"); const i = kv.indexOf("="); return [kv.slice(0, i), kv.slice(i + 1)]; }));
const rawCookie = (res, name) => res.headers.getSetCookie().find((c) => c.startsWith(`${name}=`));
const idToken = (claims) => `h.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.s`;
const GOOGLE_PERSON = (nonce, extra = {}) => ({
  iss: "https://accounts.google.com", aud: AUTH.GOOGLE_CLIENT_ID, sub: "g-123", nonce, exp: Math.floor(Date.now() / 1000) + 600,
  email: "Linh@Example.com", email_verified: true, name: "Trần Linh", ...extra,
});
const GITHUB_PERSON = { user: { id: 4242, login: "linhtran", name: "Linh T" }, emails: [{ email: "old@example.com", primary: false, verified: true }, { email: "linh@example.com", primary: true, verified: true }] };

/** Google and GitHub as the Worker sees them: the token endpoints and GitHub's API. */
function providerStub({ google, github = GITHUB_PERSON, scope = "read:user,user:email", star = 204 } = {}) {
  const seen = [];
  const fetch = async (input, init = {}) => {
    const u = String(input);
    const body = new URLSearchParams(init.body ? String(init.body) : "");
    seen.push({ u, body, headers: init.headers });
    if (u === "https://oauth2.googleapis.com/token") return body.get("code") === "good" ? Response.json({ id_token: idToken(google) }) : Response.json({ error: "invalid_grant" }, { status: 400 });
    if (u === "https://github.com/login/oauth/access_token") return body.get("code") === "good" ? Response.json({ access_token: "gho_test", scope }) : Response.json({ error: "bad_verification_code" });
    if (u === "https://api.github.com/user/starred/RinNguyens/vnlogos" && init.method === "PUT") return new Response(null, { status: star });
    if (u === "https://api.github.com/user") return Response.json(github.user);
    if (u === "https://api.github.com/user/emails") return Response.json(github.emails);
    return new Response("not stubbed", { status: 599 });
  };
  return { fetch, seen };
}

/** The whole round trip: /auth/<provider>, the provider's page (skipped), the callback. */
async function signIn(env, provider, { back = "/vi/heritage/", person, code = "good", tamper, star, grant } = {}) {
  const start = await hit(env, `/auth/${provider}?back=${encodeURIComponent(back)}${star ? "&star=1" : ""}`);
  const to = new URL(start.headers.get("location"));
  let oauth = jar(start).vn_oauth;
  if (tamper) oauth = tamper(oauth);
  const state = to.searchParams.get("state");
  const stub = providerStub({ google: person ? person(to.searchParams.get("nonce")) : GOOGLE_PERSON(to.searchParams.get("nonce")), github: provider === "github" && person ? person() : undefined, ...grant });
  const cb = await withFetch(stub, () => hit(env, `/auth/callback/${provider}?code=${code}&state=${state}`, { headers: { cookie: `vn_oauth=${oauth}` } }));
  return { start, to, cb, stub, sid: jar(cb).vn_sid, back: cb.headers.get("location") };
}
const meOf = async (env, sid) => (await hit(env, "/api/me", { headers: sid ? { cookie: `vn_sid=${sid}` } : {} })).json();

test("auth: nothing is offered until the secrets are set", async () => {
  const env = fresh();
  assert.deepEqual(await meOf(env), { user: null, providers: [] });
  const r = await hit(env, "/auth/google?back=/vi/heritage/");
  assert.equal(r.status, 302);
  assert.equal(r.headers.get("location"), "/vi/heritage/?signin=off");
  assert.deepEqual((await meOf(fresh({ ...AUTH, GITHUB_CLIENT_SECRET: "" }))).providers, ["google"]);
  assert.deepEqual((await meOf(fresh({ ...AUTH, AUTH_SECRET: "" }))).providers, [], "no AUTH_SECRET, nothing can be signed");
});

test("auth: Google sign-in checks state, PKCE and the id token, and keeps only a hash of the session", async () => {
  const env = fresh(AUTH);
  const { start, to, cb, stub, sid, back } = await signIn(env, "google");
  assert.equal(to.origin + to.pathname, "https://accounts.google.com/o/oauth2/v2/auth");
  assert.equal(to.searchParams.get("client_id"), AUTH.GOOGLE_CLIENT_ID);
  assert.equal(to.searchParams.get("redirect_uri"), "https://vnlogos.com/auth/callback/google");
  assert.equal(to.searchParams.get("scope"), "openid email profile");
  assert.equal(to.searchParams.get("code_challenge_method"), "S256");
  assert.match(rawCookie(start, "vn_oauth"), /; Path=\/auth\/; Max-Age=600; HttpOnly; Secure; SameSite=Lax$/);
  assert.match(start.headers.get("cache-control"), /no-store/);

  const verifier = stub.seen[0].body.get("code_verifier");
  assert.equal(createHash("sha256").update(verifier).digest("base64url"), to.searchParams.get("code_challenge"), "the verifier matches the challenge");
  assert.equal(stub.seen[0].body.get("client_secret"), AUTH.GOOGLE_CLIENT_SECRET);

  assert.equal(cb.status, 302);
  assert.equal(back, "/vi/heritage/?signin=ok");
  assert.match(sid, /^[0-9a-f]{64}$/);
  assert.match(rawCookie(cb, "vn_sid"), /; Path=\/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax$/);
  assert.match(rawCookie(cb, "vn_oauth"), /Max-Age=0/, "the one-time cookie goes");

  const me = await meOf(env, sid);
  assert.deepEqual(me.user, { name: "Trần Linh", email: "linh@example.com", identities: [{ provider: "google", email: "linh@example.com", login: "" }], avatar: null });
  const rows = env.DB.raw.prepare("SELECT hash FROM sessions").all();
  assert.equal(rows.length, 1);
  assert.notEqual(rows[0].hash, sid, "only the hash is stored");
  assert.equal(rows[0].hash, createHash("sha256").update(sid).digest("hex"));

  // Signing in again is the same user, a second session.
  const again = await signIn(env, "google");
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM users").get().n, 1);
  assert.equal((await meOf(env, again.sid)).user.name, "Trần Linh");
});

test("auth: a callback that doesn't match its start signs nobody in", async () => {
  const env = fresh(AUTH);
  const forged = await signIn(env, "google", { tamper: (c) => c.replace(/\.(.)/, (m, x) => `.${x === "A" ? "B" : "A"}`) });
  assert.equal(forged.back, "/?signin=fail", "a forged cookie: not even its back is trusted");
  assert.equal(forged.sid, undefined);
  const cases = [
    await signIn(env, "google", { person: (n) => GOOGLE_PERSON(n, { aud: "someone-else" }) }),
    await signIn(env, "google", { person: (n) => GOOGLE_PERSON(`${n}x`) }),
    await signIn(env, "google", { person: (n) => GOOGLE_PERSON(n, { iss: "https://evil.example" }) }),
    await signIn(env, "google", { person: (n) => GOOGLE_PERSON(n, { exp: Math.floor(Date.now() / 1000) - 5 }) }),
    await signIn(env, "google", { code: "bad" }),
    await signIn(env, "github", { code: "bad" }),
  ];
  for (const c of cases) {
    assert.equal(c.back, "/vi/heritage/?signin=fail");
    assert.equal(c.sid, undefined);
  }
  // No cookie at all, a state from another start, a provider that differs from the start, too late.
  const s = await hit(env, "/auth/google?back=/x/");
  const state = new URL(s.headers.get("location")).searchParams.get("state");
  const oauth = jar(s).vn_oauth;
  assert.equal((await hit(env, `/auth/callback/google?code=good&state=${state}`)).headers.get("location"), "/?signin=fail");
  assert.equal((await hit(env, `/auth/callback/google?code=good&state=other`, { headers: { cookie: `vn_oauth=${oauth}` } })).headers.get("location"), "/x/?signin=fail");
  assert.equal((await hit(env, `/auth/callback/github?code=good&state=${state}`, { headers: { cookie: `vn_oauth=${oauth}` } })).headers.get("location"), "/x/?signin=fail");
  mock.timers.tick(11 * 60e3);
  assert.equal((await hit(env, `/auth/callback/google?code=good&state=${state}`, { headers: { cookie: `vn_oauth=${oauth}` } })).headers.get("location"), "/x/?signin=fail");
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM users").get().n, 0);

  // Cancelled on the provider's page.
  const s2 = await hit(env, "/auth/github?back=/vi/");
  const st2 = new URL(s2.headers.get("location")).searchParams.get("state");
  assert.equal((await hit(env, `/auth/callback/github?error=access_denied&state=${st2}`, { headers: { cookie: `vn_oauth=${jar(s2).vn_oauth}` } })).headers.get("location"), "/vi/?signin=cancel");
});

test("auth: GitHub stars the repo only when the box was ticked, and only with public_repo granted", async () => {
  const env = fresh(AUTH);
  const starCalls = (h) => h.stub.seen.filter((x) => x.u.startsWith("https://api.github.com/user/starred/"));

  const plain = await signIn(env, "github");
  assert.equal(plain.to.searchParams.get("scope"), "read:user user:email", "no tick, no extra scope");
  assert.equal(starCalls(plain).length, 0);
  assert.equal(plain.back, "/vi/heritage/?signin=ok");

  const g = await signIn(env, "google", { star: true });
  assert.equal(g.to.searchParams.get("scope"), "openid email profile", "star is GitHub only");
  assert.equal(g.back, "/vi/heritage/?signin=ok");

  const ticked = await signIn(env, "github", { star: true, grant: { scope: "public_repo,read:user,user:email" } });
  assert.equal(ticked.to.searchParams.get("scope"), "read:user user:email public_repo");
  const [put] = starCalls(ticked);
  assert.equal(put.u, "https://api.github.com/user/starred/RinNguyens/vnlogos");
  assert.equal(put.headers.authorization, "Bearer gho_test");
  assert.equal(ticked.back, "/vi/heritage/?signin=ok&star=ok");
  assert.match(ticked.sid, /^[0-9a-f]{64}$/);

  // public_repo unticked on GitHub's page: signed in, nothing starred.
  const narrowed = await signIn(env, "github", { star: true, grant: { scope: "read:user,user:email" } });
  assert.equal(starCalls(narrowed).length, 0);
  assert.equal(narrowed.back, "/vi/heritage/?signin=ok&star=fail");
  // GitHub refuses the star: still signed in.
  const refused = await signIn(env, "github", { star: true, grant: { scope: "public_repo", star: 403 } });
  assert.equal(refused.back, "/vi/heritage/?signin=ok&star=fail");
  assert.match(refused.sid, /^[0-9a-f]{64}$/);
});

test("auth: back only goes to a path of this site", async () => {
  const env = fresh(AUTH);
  for (const evil of ["https://evil.example/", "//evil.example/", "/\\evil.example", "javascript:alert(1)", `/${"a".repeat(400)}`]) {
    assert.equal((await signIn(env, "google", { back: evil })).back, "/?signin=ok", evil);
  }
  assert.equal((await signIn(env, "google", { back: "/vi/heritage/pay/?x=1#gio" })).back, "/vi/heritage/pay/?x=1&signin=ok#gio");
});

test("auth: GitHub with the same verified email is the same user; an unverified one is not", async () => {
  const env = fresh(AUTH);
  const g = await signIn(env, "google");
  const h = await signIn(env, "github");
  assert.equal(h.back, "/vi/heritage/?signin=ok");
  const [, user] = h.stub.seen.filter((x) => x.u === "https://api.github.com/user");
  assert.equal(user, undefined, "one /user call");
  const gh = h.stub.seen.find((x) => x.u === "https://api.github.com/user");
  assert.equal(gh.headers.authorization, "Bearer gho_test");
  assert.equal(gh.headers["user-agent"], "vnlogos.com");
  assert.equal(h.stub.seen[0].body.get("code_verifier").length > 40, true);
  const me = await meOf(env, h.sid);
  assert.deepEqual(me.user.identities.map((i) => [i.provider, i.email, i.login]), [["google", "linh@example.com", ""], ["github", "linh@example.com", "linhtran"]]);
  assert.equal((await meOf(env, g.sid)).user.identities.length, 2);

  const other = await signIn(env, "github", { person: () => ({ user: { id: 99, login: "anon" }, emails: [{ email: "linh@example.com", primary: true, verified: false }] }) });
  const anon = await meOf(env, other.sid);
  assert.deepEqual([anon.user.name, anon.user.email], ["anon", ""], "an unverified email links nothing and is not kept");
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM users").get().n, 2);
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM identities").get().n, 3);
  assert.equal(JSON.stringify(env.DB.raw.prepare("SELECT * FROM identities").all()).includes("gho_test"), false, "no provider token is kept");
});

test("auth: sessions renew while used, end on sign-out, and expire", async () => {
  const env = fresh(AUTH);
  const { sid } = await signIn(env, "google");
  assert.equal((await hit(env, "/api/me", { headers: { cookie: `vn_sid=${sid}` } })).headers.getSetCookie().length, 0, "fresh: not renewed yet");
  mock.timers.tick(2 * DAY);
  const renewed = await hit(env, "/api/me", { headers: { cookie: `vn_sid=${sid}` } });
  assert.match(rawCookie(renewed, "vn_sid"), /Max-Age=2592000/);
  mock.timers.tick(29 * DAY);
  assert.equal((await meOf(env, sid)).user.name, "Trần Linh", "31 days on, still in: it was renewed on day 2");

  assert.equal((await hit(env, "/auth/logout", { method: "POST", headers: { cookie: `vn_sid=${sid}` } })).status, 403, "no origin, no sign-out from another site");
  const out = await hit(env, "/auth/logout", { method: "POST", headers: { origin: SITE, cookie: `vn_sid=${sid}` } });
  assert.equal(out.status, 200);
  assert.match(rawCookie(out, "vn_sid"), /Max-Age=0/);
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM sessions").get().n, 0);
  const gone = await hit(env, "/api/me", { headers: { cookie: `vn_sid=${sid}` } });
  assert.equal((await gone.json()).user, null);
  assert.match(rawCookie(gone, "vn_sid"), /Max-Age=0/, "a dead cookie is cleared");

  const later = await signIn(env, "google");
  mock.timers.tick(31 * DAY);
  assert.equal((await meOf(env, later.sid)).user, null, "unused for 30 days, it ends");
  assert.equal((await meOf(env, "zz")).user, null);
});

test("auth: starts on the callback's host, and is rate limited", async () => {
  const env = fresh(AUTH);
  const www = await worker.fetch(new Request("https://www.vnlogos.com/auth/google?back=/vi/"), env, { waitUntil() {} });
  assert.equal(www.headers.get("location"), "https://vnlogos.com/auth/google?back=/vi/");
  const dev = fresh({ ...AUTH, AUTH_ORIGIN: "http://localhost:3000" });
  const local = await worker.fetch(new Request("http://localhost:3000/auth/github?back=/"), dev, { waitUntil() {} });
  assert.equal(new URL(local.headers.get("location")).searchParams.get("redirect_uri"), "http://localhost:3000/auth/callback/github");
  const busy = fresh({ ...AUTH, AUTH_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal((await hit(busy, "/auth/google")).status, 429);
  assert.equal((await hit(env, "/auth/nowhere")).status, 404);
  assert.equal((await hit(env, "/api/me", { method: "POST" })).status, 405);
});

// ---------- The account's library (worker/account.js) ----------

test("account: orders made signed in are kept in the account; owned provinces can't be bought again; zips by session", async () => {
  const env = fresh({ ...AUTH, STATS_DEV: "1" });
  const { sid } = await signIn(env, "google");
  const as = (s) => ({ cookie: `vn_sid=${s}` });
  const make = (items, s = sid) => hit(env, "/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...(s ? as(s) : {}) }, body: JSON.stringify({ items, lang: "vi", ...BUYER }) });
  const [a, b, c, d] = pro.editions.map((e) => e.id);

  assert.equal((await hit(env, "/api/account/library")).status, 401);
  const first = await (await make([{ tier: "personal", edition: a }, { tier: "personal", edition: b }])).json();
  assert.equal(row(env, "orders", first.code).user_id, env.DB.raw.prepare("SELECT id FROM users").get().id);
  const guest = await (await make([{ tier: "personal", edition: c }], null)).json();
  assert.equal(row(env, "orders", guest.code).user_id, null, "a guest order is nobody's");

  // Unpaid: owns nothing yet, so the same provinces can still be ordered.
  let lib = await (await hit(env, "/api/account/library", { headers: as(sid) })).json();
  assert.deepEqual(lib.packs, []);
  assert.deepEqual(lib.orders.map((o) => [o.code, o.status, o.items.map((i) => i.edition)]), [[first.code, "pending", [a, b]]]);
  assert.equal(lib.orders[0].link, `/order/?code=${first.code}&t=${first.token}`);

  await pay(env, first);
  lib = await (await hit(env, "/api/account/library", { headers: as(sid) })).json();
  assert.deepEqual(lib.packs.map((p) => [p.id, p.tier, p.code]), [[a, "personal", first.code], [b, "personal", first.code]]);

  const again = await make([{ tier: "personal", edition: b }, { tier: "personal", edition: d }]);
  assert.equal(again.status, 409);
  assert.deepEqual(await again.json(), { error: "owned", editions: [b] });
  assert.equal((await make([{ tier: "personal", edition: d }])).status, 200, "a new province is fine");
  assert.equal((await make([{ tier: "commercial" }])).status, 200, "and so is every province, above what is owned");

  // Zips by session: only what the account owns, and nobody else's session.
  const zip = await hit(env, `/api/heritage/zip?e=${a}`, { headers: as(sid) });
  assert.equal(zip.status, 200);
  assert.equal(await zip.text(), `zip:${`premium/heritage/release/vnlogos-pro-${a}-${pro.editions[0].version}.zip`}`);
  for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r)); // the count is written after the reply
  assert.equal(row(env, "heritage_orders", first.code).downloads, 1, "counted on the order it came in");
  assert.equal((await hit(env, `/api/heritage/zip?e=${d}`, { headers: as(sid) })).status, 403);
  assert.equal((await hit(env, `/api/heritage/zip?e=${a}`)).status, 401);
  const other = await signIn(env, "github", { person: () => ({ user: { id: 7, login: "someone" }, emails: [{ email: "someone@example.com", primary: true, verified: true }] }) });
  assert.equal((await hit(env, `/api/heritage/zip?e=${a}`, { headers: as(other.sid) })).status, 403);

  // Every province bought: Personal provinces can't be added, every pack is in the library at that tier.
  const all = await (await make([{ tier: "commercial" }])).json();
  await pay(env, all);
  assert.deepEqual(await (await make([{ tier: "personal", edition: d }])).json(), { error: "owned", editions: [d] });
  assert.deepEqual(await (await make([{ tier: "commercial" }])).json(), { error: "owned", editions: ["*"] });
  assert.equal((await make([{ tier: "extended" }])).status, 200, "Extended allows more than Commercial");
  lib = await (await hit(env, "/api/account/library", { headers: as(sid) })).json();
  assert.equal(lib.all, "commercial");
  assert.equal(lib.packs.length, pro.editions.length);
  assert.ok(lib.packs.every((p) => p.tier === "commercial"));
  assert.equal((await hit(env, `/api/heritage/zip?e=${d}`, { headers: as(sid) })).status, 200);
});

test("account: the picture is a Winkfold avatar or a photo only its owner gets, and goes with the account", async () => {
  const env = fresh({ ...AUTH });
  const { sid } = await signIn(env, "google");
  const other = await signIn(env, "github", { person: () => ({ user: { id: 7, login: "someone" }, emails: [{ email: "someone@example.com", primary: true, verified: true }] }) });
  const put = (body, type = "application/json", headers = {}) => hit(env, "/api/account/avatar", { method: "PUT", headers: { origin: SITE, cookie: `vn_sid=${sid}`, "content-type": type, ...headers }, body: type === "application/json" ? JSON.stringify(body) : body });
  const get = (s) => hit(env, "/api/account/avatar", { headers: s ? { cookie: `vn_sid=${s}` } : {} });
  const mine = async () => (await meOf(env, sid)).user.avatar;
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
  assert.equal(await mine(), null, "initials until something is chosen");

  assert.deepEqual(await (await put({ winkfold: "doodles/side-eye" })).json(), { avatar: { kind: "winkfold", id: "doodles/side-eye" } });
  assert.deepEqual(await mine(), { kind: "winkfold", id: "doodles/side-eye" });
  for (const bad of ["nope/side-eye", "doodles/", "doodles/../x", "doodles/<svg>", `doodles/${"a".repeat(80)}`, 7, null]) assert.equal((await put({ winkfold: bad })).status, 400, String(bad));

  assert.equal((await put("<svg/>", "image/jpeg")).status, 415, "the bytes decide, not the type it claims");
  assert.equal((await put(new Uint8Array(300_001).fill(0xff), "image/jpeg")).status, 413);
  assert.equal((await put(jpeg, "image/jpeg", { origin: "https://evil.example" })).status, 403);
  assert.equal((await put(jpeg, "image/jpeg", { cookie: "" })).status, 401);
  assert.equal(env.files.size, 0);
  assert.equal((await mine()).kind, "winkfold", "a refused photo changes nothing");

  assert.equal((await put(jpeg, "image/jpeg")).status, 200);
  const a = await mine();
  assert.equal(a.kind, "photo");
  assert.match(a.src, /^\/api\/account\/avatar\?v=[0-9a-z]+$/);
  const got = await get(sid);
  assert.equal(got.headers.get("content-type"), "image/jpeg");
  assert.match(got.headers.get("cache-control"), /^private/);
  assert.deepEqual(new Uint8Array(await got.arrayBuffer()), jpeg);
  assert.equal((await get(other.sid)).status, 404, "nobody else's session opens it");
  assert.equal((await get()).status, 401);

  assert.deepEqual(await (await put({ winkfold: "" })).json(), { avatar: null });
  assert.equal(env.files.size, 0, "a photo no longer shown is not kept");
  await put(jpeg, "image/jpeg");
  assert.equal(env.files.size, 1);
  const limited = { ...env, AUTH_LIMIT: { limit: async () => ({ success: false }) } };
  assert.equal((await hit(limited, "/api/account/avatar", { method: "PUT", headers: { origin: SITE, cookie: `vn_sid=${sid}` }, body: "{}" })).status, 429);
  assert.equal((await hit(env, "/api/account", { method: "DELETE", headers: { origin: SITE, "content-type": "application/json", cookie: `vn_sid=${sid}` }, body: JSON.stringify({ confirm: true }) })).status, 200);
  assert.equal(env.files.size, 0, "deleting the account deletes the photo");
});

test("account: before the avatar migration has run, signing in works and shows the initials; after it, a picture is kept", async () => {
  const env = fresh({ ...AUTH });
  env.DB.raw.exec("ALTER TABLE users DROP COLUMN avatar");
  const { sid } = await signIn(env, "google");
  assert.equal((await meOf(env, sid)).user.avatar, null);
  env.DB.raw.exec(readFileSync(new URL("worker/migrations/2026-12-avatar.sql", root), "utf8"));
  assert.equal((await hit(env, "/api/account/avatar", { method: "PUT", headers: { origin: SITE, "content-type": "application/json", cookie: `vn_sid=${sid}` }, body: JSON.stringify({ winkfold: "pixels/beret" }) })).status, 200);
  assert.deepEqual((await meOf(env, sid)).user.avatar, { kind: "winkfold", id: "pixels/beret" });
});

test("account: an order made before signing in is claimed by its link, or by the verified email when asked", async () => {
  const env = fresh({ ...AUTH, STATS_DEV: "1" });
  const make = (email) => hit(env, "/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ items: [{ tier: "personal", edition: pro.editions[0].id }], lang: "vi", name: "Linh", email }) });
  const one = await (await make("mua@example.com")).json();
  const two = await (await make("LINH@example.com")).json();
  const three = await (await make("linh@example.com")).json();
  const unpaid = await (await make("linh@example.com")).json();
  for (const o of [one, two, three]) await pay(env, o);

  const { sid } = await signIn(env, "google");
  const as = { cookie: `vn_sid=${sid}` };
  const claim = (body, headers = { origin: SITE }) => hit(env, "/api/account/claim", { method: "POST", headers: { "content-type": "application/json", ...as, ...headers }, body: JSON.stringify(body) });

  // The order page tells a signed-in visitor whose order it is.
  const view = async (o, h = as) => (await (await hit(env, `/api/order?code=${o.code}&t=${o.token}`, { headers: h })).json()).account;
  assert.equal(await view(one, {}), null);
  assert.equal(await view(one), "none");

  let lib = await (await hit(env, "/api/account/library", { headers: as })).json();
  assert.equal(lib.unclaimed, 2, "two paid orders with this verified email, case ignored; the unpaid one waits");
  assert.equal(lib.packs.length, 0, "nothing joins by email until asked");

  assert.equal((await claim({ code: one.code, token: one.token }, {})).status, 403, "same origin only");
  assert.equal((await claim({ code: one.code, token: "0".repeat(32) })).status, 404);
  assert.deepEqual(await (await claim({ code: one.code, token: one.token })).json(), { claimed: 1 }, "by its link, whatever email it was made with");
  assert.equal(await view(one), "mine");
  assert.deepEqual(await (await claim({ code: one.code, token: one.token })).json(), { claimed: 0 });
  assert.deepEqual(await (await claim({ email: true })).json(), { claimed: 2 });
  assert.equal(row(env, "orders", unpaid.code).user_id, null);
  lib = await (await hit(env, "/api/account/library", { headers: as })).json();
  assert.equal(lib.unclaimed, 0);
  assert.equal(lib.orders.length, 3);

  const other = await signIn(env, "github", { person: () => ({ user: { id: 8, login: "x" }, emails: [] }) });
  const theirs = { cookie: `vn_sid=${other.sid}` };
  assert.equal(await view(one, theirs), "other");
  assert.equal((await hit(env, "/api/account/claim", { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...theirs }, body: JSON.stringify({ code: one.code, token: one.token }) })).status, 409, "someone else's order stays theirs");
  assert.equal((await hit(env, "/api/account/claim", { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...theirs }, body: JSON.stringify({ email: true }) })).status, 400, "no verified email, nothing to claim by");
});

test("account: sponsor cards, their renewals and hand-drawn sets made signed in are in the account too", () => opened(async () => {
  const env = fresh({ ...AUTH, STATS_DEV: "1" });
  const { sid } = await signIn(env, "google");
  const as = { cookie: `vn_sid=${sid}` };
  const uid = env.DB.raw.prepare("SELECT id FROM users").get().id;

  const card = await (await post(env, "/api/sponsor/order", JSON.stringify({ lang: "vi", ...BUYER }), as)).json();
  assert.equal(row(env, "orders", card.code).user_id, uid);
  await pay(env, card);
  await submit(env, card);
  const renewal = await (await postJson(env, "/api/sponsor/renew", { code: card.code, t: card.token })).json();
  assert.equal(row(env, "orders", renewal.code).user_id, uid, "a renewal, even made signed out, goes with the card's account");

  const res = await ccall(env, "/api/commission/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...as }, body: JSON.stringify(brief()) });
  const drawing = await res.json();
  assert.equal(row(env, "orders", drawing.code).user_id, uid);
  const guest = (await newOrder(env)).order;
  assert.equal(row(env, "orders", guest.code).user_id, null);

  const lib = await (await hit(env, "/api/account/library", { headers: as })).json();
  assert.deepEqual(lib.orders.map((o) => o.kind).sort(), ["commission", "sponsor", "sponsor"]);
  assert.deepEqual(lib.packs, [], "a sponsor card's picked packs stay on its manage page");
}));

test("account: deleting it removes the user, its providers and sessions; the orders stay, in no account", async () => {
  const env = fresh({ ...AUTH, STATS_DEV: "1" });
  const { sid } = await signIn(env, "google");
  await signIn(env, "github");
  const as = { cookie: `vn_sid=${sid}` };
  const o = await (await hit(env, "/api/heritage/order", { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...as }, body: JSON.stringify({ items: [{ tier: "personal", edition: pro.editions[0].id }], lang: "vi", ...BUYER }) })).json();
  await pay(env, o);
  const del = (body, headers = { origin: SITE }) => hit(env, "/api/account", { method: "DELETE", headers: { "content-type": "application/json", ...as, ...headers }, body: JSON.stringify(body) });

  assert.equal((await del({})).status, 400, "asks to be sure");
  assert.equal((await del({ confirm: true }, {})).status, 403, "same origin only");
  const gone = await del({ confirm: true });
  assert.equal(gone.status, 200);
  assert.match(rawCookie(gone, "vn_sid"), /Max-Age=0/);
  for (const t of ["users", "identities", "sessions"]) assert.equal(env.DB.raw.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get().n, 0, t);
  assert.equal(row(env, "orders", o.code).user_id, null);
  assert.equal(row(env, "orders", o.code).status, "paid", "the order itself stays");
  assert.equal((await hit(env, `/api/heritage/status?code=${o.code}&t=${o.token}`)).status, 200, "and still opens by its link");
  assert.equal((await meOf(env, sid)).user, null);
  assert.equal((await hit(env, "/api/account", { method: "DELETE", headers: { origin: SITE, ...as }, body: "{}" })).status, 401);

  const back = await signIn(env, "google");
  const lib = await (await hit(env, "/api/account/library", { headers: { cookie: `vn_sid=${back.sid}` } })).json();
  assert.deepEqual([lib.packs.length, lib.orders.length], [0, 0], "signing in again is a new, empty account");
  const again = await hit(env, "/api/account/claim", { method: "POST", headers: { origin: SITE, "content-type": "application/json", cookie: `vn_sid=${back.sid}` }, body: JSON.stringify({ code: o.code, token: o.token }) });
  assert.deepEqual(await again.json(), { claimed: 1 }, "the old order can be kept in it again by its link");
});

test("pages that moved to English paths send old links on, with the rest of the path and the query", async () => {
  const env = fresh();
  const at = async (path) => { const r = await hit(env, path); return [r.status, r.headers.get("location")]; };
  assert.deepEqual(await at("/di-san/"), [301, `${SITE}/heritage/`]);
  assert.deepEqual(await at("/di-san"), [301, `${SITE}/heritage/`]);
  assert.deepEqual(await at("/vi/di-san/ha-noi/"), [301, `${SITE}/vi/heritage/ha-noi/`]);
  assert.deepEqual(await at("/vi/di-san/pay/?code=VNH123456&t=abc"), [301, `${SITE}/vi/heritage/pay/?code=VNH123456&t=abc`]);
  assert.deepEqual(await at("/dat-ve/pay/?code=VNV1&t=x"), [301, `${SITE}/commission/pay/?code=VNV1&t=x`]);
  assert.deepEqual(await at("/vi/li-xi/"), [301, `${SITE}/vi/lucky-money/`]);
  assert.deepEqual(await at("/tai-khoan/"), [301, `${SITE}/account/`]);
  assert.deepEqual(await at("/global/"), [301, `${SITE}/logos/global/`], "international brands are a tab of /logos/");
  assert.deepEqual(await at("/vi/global/"), [301, `${SITE}/vi/logos/global/`]);
  assert.equal(movedPage(new URL(`${SITE}/di-sanx/`)), null, "only whole path segments");
  assert.equal(movedPage(new URL(`${SITE}/logo/di-san/`)), null);
  assert.equal(movedPage(new URL(`${SITE}/logos/global/`)), null, "the new address stays");
});

test("the trailing-slash hop of the static assets is a 301", () => {
  const hop = (path, status, location) => slashRedirect(new Response(null, { status, headers: { location } }), new URL(`${SITE}${path}`));
  let res = hop("/logo/vcb", 307, "/logo/vcb/");
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "/logo/vcb/");
  res = hop("/vi/tech/react", 307, `${SITE}/vi/tech/react/`);
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "/vi/tech/react/");
  assert.equal(hop("/qr", 307, "/qr/").headers.get("location"), "/qr/");
  assert.equal(slashRedirect(new Response(null, { status: 307, headers: { location: "/qr/" } }), new URL(`${SITE}/qr?bank=vcb`)).headers.get("location"), "/qr/?bank=vcb", "the query stays");
  assert.equal(hop("/logo/vcb", 307, "/logo/tcb/").status, 307, "only the same path with a slash");
  assert.equal(hop("/logo/vcb", 307, "https://example.com/logo/vcb/").status, 307, "only this site");
  const page = new Response("ok");
  assert.equal(slashRedirect(page, new URL(`${SITE}/logo/vcb/`)), page, "pages pass through");
});

// ---------- /stats/sites/: who uses vnlogos (worker/usedby.js) ----------

const usedby = await import(new URL("worker/usedby.js", root));

test("usedby: which Referer is which site, and which are never kept", () => {
  const { siteKey, cleanPath } = usedby;
  assert.equal(siteKey("www.Example.com"), "example.com");
  assert.equal(siteKey("shop.example.vn:8443"), "shop.example.vn");
  for (const h of ["", "vnlogos.com", "www.vnlogos.com", "localhost", "app.localhost", "printer.local", "10.0.0.1", "[::1]", "intranet"]) assert.equal(siteKey(h), null, h || "(empty)");
  assert.equal(siteKey("github.com", "/Someone/Repo/blob/main/README.md"), "github:someone/repo");
  assert.equal(siteKey("github.com", "/orgs/x/repositories"), null);
  assert.equal(siteKey("deploy-preview-12--my-site.netlify.app"), "my-site.netlify.app");
  assert.equal(siteKey("abc123.my-proj.pages.dev"), "my-proj.pages.dev");
  assert.equal(cleanPath("/pay/?token=abc#x"), "/pay/");
});

test("usedby: a dependency file counts only when it names the package; forks and the owner's own repos are left out", () => {
  const s = { file: "package.json", dep: /"vnlogos"\s*:\s*"([^"]*)"/ };
  const item = (full, frag, extra = {}) => ({ path: "package.json", repository: { full_name: full, owner: { login: full.split("/")[0] }, ...extra }, text_matches: [{ fragment: frag }] });
  const got = usedby.reposFromSearch([
    item("Someone/App", '"dependencies": { "vnlogos": "^0.5.0" }'),
    item("other/notes", "we looked at vnlogos once"),
    item("RinNguyens/vnlogos-demo", '"vnlogos": "*"'),
    item("fork/app", '"vnlogos": "1"', { fork: true }),
  ], s);
  assert.deepEqual(got, [{ key: "github:someone/app", version: "^0.5.0", files: ["package.json"] }]);
});

test("usedby: a home page's title, icon, language and the vnlogos files it loads", () => {
  const p = usedby.readPage(`<!doctype html><html lang="vi"><head><title> Bánh &amp; mì </title><meta name="description" content="Đặt bánh"><link rel="shortcut icon" href="/i.png"></head>
    <body><img src="https://cdn.jsdelivr.net/npm/vnlogos@0.5.0/logos/brands/momo.png"><img src="https://vnlogos.com/logos/banks/vcb.png"></body></html>`, "https://banh.example/");
  assert.equal(p.title, "Bánh & mì");
  assert.equal(p.description, "Đặt bánh");
  assert.equal(p.icon, "https://banh.example/i.png");
  assert.equal(p.lang, "vi");
  assert.deepEqual(p.how, ["jsdelivr", "vnlogos.com"]);
  assert.deepEqual(p.files, ["/logos/brands/momo.png", "/logos/banks/vcb.png"]);
  assert.deepEqual(usedby.readPage("<html><title>x</title></html>", "https://a.example/").how, []);
});

test("/stats/sites/: behind the sign-in; the cron reads the /_ref/ counts, GitHub and each home page; hide and note", async () => {
  const w = (e, path, init) => worker.fetch(new Request(SITE + path, init), e, { waitUntil() {} });
  const locked = fresh({ STATS_USER: "rin", STATS_PASSWORD: "pw" });
  assert.equal((await w(locked, "/stats/sites/")).status, 303);
  assert.equal((await w(locked, "/stats/sites/api")).status, 401);
  assert.equal((await w(locked, "/stats/sites/api/live")).status, 401);

  const row = (host, page, file, cc, n) => ({ host, page, file, cc, n: String(n) });
  const pages = {
    "https://example.com/": `<html lang="vi"><head><title>Example shop</title></head><body><script src="https://cdn.jsdelivr.net/npm/vnlogos/logos/brands/grab.png"></script></body></html>`,
    "https://app.example.org/": `<html><head><title>App</title></head><body>nothing here</body></html>`,
  };
  const seen = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    const u = String(input instanceof Request ? input.url : input);
    seen.push({ u, headers: init.headers || {} });
    if (u.endsWith("/analytics_engine/sql")) {
      assert.match(String(init.body), /FROM vnlogos_refs/);
      if (/index1 AS k/.test(init.body)) return Response.json({ data: [{ k: "example.com", file: "/logos/brands/momo.png", n: "12", t: 1899349200 }, { k: "example.com", file: "/logos/banks/vcb.png", n: "3", t: "1899349260" }, { k: "new.example", file: "/logos/brands/grab.png", n: 1, t: 1899349300 }] });
      return Response.json({ data: [row("example.com", "/pay/", "/logos/brands/momo.png", "VN", 6), row("www.example.com", "/", "/logos/brands/momo.png", "VN", 3),
        row("www.example.com", "/", "/logos/brands/momo.png", "SG", 1), row("localhost", "/", "/logos/brands/momo.png", "VN", 50), row("vnlogos.com", "/", "/logos/brands/momo.png", "VN", 80),
        row("10.0.0.1", "/", "/logos/brands/momo.png", "VN", 3), row("github.com", "/someone/readme-repo/blob/main/README.md", "/logos/banks/vcb.png", "VN", 2)] });
    }
    if (u.includes("api.github.com/search/code")) {
      const q = decodeURIComponent(new URL(u).searchParams.get("q"));
      return Response.json({ items: q.includes("package.json") ? [{ path: "web/package.json", repository: { full_name: "someone/app", owner: { login: "someone" } }, text_matches: [{ fragment: '"vnlogos": "^0.5.0"' }] }] : [] });
    }
    if (u.includes("api.github.com/repos/")) return Response.json({ full_name: u.split("/repos/")[1], description: "An app", homepage: u.endsWith("/someone/app") ? "https://app.example.org" : "", stargazers_count: 4, language: "TypeScript", pushed_at: "2030-03-01T00:00:00Z", owner: { type: "User", avatar_url: "https://avatars.example/1" } });
    if (pages[u]) return new Response(pages[u], { headers: { "content-type": "text/html; charset=utf-8" } });
    return new Response("nope", { status: 404, headers: { "content-type": "text/plain" } });
  };
  try {
    const env = fresh({ STATS_DEV: "1", CF_API_TOKEN: "token", CF_ACCOUNT_ID: "acct", GITHUB_TOKEN: "gh" });
    const ran = await (await w(env, "/stats/sites/api", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ action: "run" }) })).json();
    assert.equal(ran.ok, true, JSON.stringify(ran));
    assert.ok(!ran.log.some((l) => /:.*(error|Set the)/i.test(l)), ran.log.join("; "));
    const reads = seen.filter((s) => s.u.endsWith("/analytics_engine/sql")).length;
    assert.ok(reads >= 1 && reads <= 4, "today, then at most three older days a run");
    assert.ok(seen.filter((s) => pages[s.u]).every((s) => /vnlogos-usedby/.test(s.headers["user-agent"])), "sites are opened with a user agent that says who asks");

    const res = await w(env, "/stats/sites/api");
    assert.match(res.headers.get("cache-control"), /no-store/);
    const body = await res.text();
    assert.doesNotMatch(body, /token=abc|localhost|10\.0\.0\.1/, "no query strings, no local machines");
    const r = JSON.parse(body);
    const by = Object.fromEntries(r.sites.map((s) => [s.key, s]));
    assert.deepEqual(Object.keys(by).sort(), ["app.example.org", "example.com", "github:someone/app", "github:someone/readme-repo"]);
    const ex = by["example.com"];
    assert.deepEqual(ex.sources, ["embed"]);
    assert.equal(ex.total, 10 * reads, "www folded in, 10 a day");
    assert.deepEqual(ex.files, [{ k: "/logos/brands/momo.png", n: 10 * reads }]);
    assert.deepEqual(ex.pages.map((p) => p.k).sort(), ["example.com/pay/", "www.example.com/"]);
    assert.deepEqual(ex.countries, [{ k: "VN", n: 9 * reads }, { k: "SG", n: reads }]);
    assert.equal(ex.title, "Example shop");
    assert.deepEqual(ex.found, ["jsdelivr"]);
    assert.equal(ex.check_status, 200);
    const app = by["github:someone/app"];
    assert.deepEqual(app.sources.sort(), ["github", "npm"]);
    assert.equal(app.version, "^0.5.0");
    assert.equal(app.where, "web/package.json");
    assert.equal(app.stars, 4);
    assert.equal(by["app.example.org"].repo, "github:someone/app", "a repository's homepage becomes a site, linked back");
    assert.deepEqual(by["github:someone/readme-repo"].sources, ["embed"], "a README on github.com that shows a logo");

    const live = await (await w(env, "/stats/sites/api/live")).json();
    assert.deepEqual(live.sites, [
      { key: "new.example", n: 1, t: 1899349300, files: ["/logos/brands/grab.png"] },
      { key: "example.com", n: 15, t: 1899349260, files: ["/logos/brands/momo.png", "/logos/banks/vcb.png"] },
    ], "a site's files added up, the newest fetch first");
    assert.ok(r.stamp && live.stamp === r.stamp, "the same cron run");

    const act = (body) => w(env, "/stats/sites/api", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify(body) });
    assert.equal((await (await act({ action: "hide", key: "example.com" })).json()).site.hidden, true);
    assert.equal((await (await act({ action: "note", key: "example.com", note: "đã email" })).json()).site.note, "đã email");
    assert.equal((await act({ action: "hide", key: "nope.example" })).status, 404);
    assert.equal((await w(env, "/stats/sites/api", { method: "POST", headers: { origin: "https://evil.example", "content-type": "application/json" }, body: "{}" })).status, 403);
  } finally { globalThis.fetch = real; }
});

test("/_ref/<file>: counts a file fetched from another site, then serves it as usual", async () => {
  const env = fresh({ REFS: { writeDataPoint: (p) => void env.points.push(p) } });
  const get = (path, referer) => worker.fetch(new Request(SITE + path, { headers: referer ? { referer } : {} }), env, { waitUntil() {} });

  const res = await get(`/_ref${LOGO}?v=2`, "https://www.shop.example/pay/?order=123&email=a@b.c#top");
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "file", "the same file as without /_ref/");
  assert.equal(env.points.length, 1);
  assert.deepEqual(env.points[0].blobs, ["www.shop.example", "/pay/", LOGO, ""]);
  assert.deepEqual(env.points[0].indexes, ["shop.example"]);
  assert.doesNotMatch(JSON.stringify(env.points), /order|email|123/, "no query, no fragment");

  for (const referer of ["https://vnlogos.com/logo/vcb/", "http://localhost:5173/", "http://192.168.1.4/", "", "not a url"]) await get(`/_ref${LOGO}`, referer);
  assert.equal(env.points.length, 1, "our own pages, local machines and no Referer are not counted");
  assert.equal((await get("/_ref/stats/", "https://shop.example/")).status, 404, "only the logo folders");
  assert.equal(env.points.length, 1);
});

test("/r/<name>.json: a registry item from its shard, the same bytes as the file it replaced", async () => {
  const item = (name) => ({ $schema: "https://ui.shadcn.com/schema/registry-item.json", name, type: "registry:component", title: name.toUpperCase(), description: "Logo của " + name, files: [{ path: `logos/${name}.tsx`, type: "registry:component", content: `export const ${name} = () => <svg>"\\n"</svg>;\n` }] });
  const names = ["vcb", "momo", "highlands-coffee", "react"];
  const shards = {};
  for (const n of names) (shards[`${SHARD_DIR}${shardKey(n)}.json`] ??= {})[n] = item(n);
  const fetched = [];
  const files = { "/r/registry.json": '{"name":"vnlogos"}' };
  const env = fresh({
    ASSETS: {
      fetch: async (req) => {
        const p = new URL(req.url).pathname;
        fetched.push(p);
        const body = shards[p] ? JSON.stringify(shards[p]) : files[p];
        return body
          ? new Response(body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=0, must-revalidate", etag: '"shard"', "x-content-type-options": "nosniff" } })
          : new Response("404 page", { status: 404, headers: { "content-type": "text/html" } });
      },
    },
  });
  const get = (path, method = "GET") => worker.fetch(new Request(SITE + path, { method }), env, { waitUntil() {} });

  assert.match(shardKey("vcb"), /^[0-9a-f]{2}$/);
  assert.equal(shardKey("vcb"), shardKey("vcb"), "the same name, the same shard");
  for (const n of names) {
    fetched.length = 0;
    const res = await get(`/r/${n}.json`);
    assert.equal(res.status, 200);
    assert.equal(await res.text(), JSON.stringify(item(n)), "byte for byte the old file");
    assert.equal(res.headers.get("content-type"), "application/json");
    assert.equal(res.headers.get("cache-control"), "public, max-age=0, must-revalidate", "the cache the static file had");
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("etag"), null, "the shard's ETag is not the item's");
    assert.deepEqual(fetched, [`${SHARD_DIR}${shardKey(n)}.json`], "one fetch, of its shard");
  }
  const head = await get("/r/vcb.json", "HEAD");
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");

  const missing = await get("/r/no-such-logo.json");
  assert.equal(missing.status, 404, "an unknown name is the 404 page, as before");
  assert.equal(await missing.text(), "404 page");
  assert.equal((await get("/r/constructor.json")).status, 404, "only the shard's own names");

  assert.equal(await (await get("/r/registry.json")).text(), '{"name":"vnlogos"}', "registry.json is the static file");
  fetched.length = 0;
  assert.equal((await get("/r/a/b.json")).status, 404);
  assert.deepEqual(fetched, ["/r/a/b.json"], "two segments are not an item");
  fetched.length = 0;
  assert.equal((await get("/r/vcb.json", "POST")).status, 404);
  assert.deepEqual(fetched, ["/r/vcb.json"], "only GET and HEAD read a shard");
});

test("/logos/tech/<file>.svg: older links go on to where the file is now", async () => {
  const { TECH_CDN, TECH_GONE } = await import(new URL("worker/tech-files.js", root));
  const pkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
  assert.equal(TECH_CDN, `https://cdn.jsdelivr.net/npm/vnlogos@${pkg.version}/logos/tech/`);
  const local = new Set(["/svg/tech/new-logo.svg"]);
  let lists = 0;
  const env = fresh({
    ASSETS: {
      fetch: async (req) => {
        const p = new URL(req.url).pathname;
        if (p === TECH_GONE) { lists++; return new Response('["old-logo.svg","old-logo-dark.svg"]'); }
        if (p === "/logos/tech/youtube.svg") return new Response(null, { status: 301, headers: { location: "/logos/brands/youtube.png" } });
        return local.has(p) ? new Response("<svg/>") : new Response("404 page", { status: 404 });
      },
    },
  });
  const get = (path, method = "GET") => worker.fetch(new Request(SITE + path, { method }), env, { waitUntil() {} });

  const react = await get("/logos/tech/react.svg");
  assert.equal(react.status, 302, "not 301: the next release moves it");
  assert.equal(react.headers.get("location"), `${TECH_CDN}react.svg`);
  assert.equal((await get("/logos/tech/react-dark.svg", "HEAD")).headers.get("location"), `${TECH_CDN}react-dark.svg`);
  const fresh_ = await get("/logos/tech/new-logo.svg");
  assert.equal(fresh_.headers.get("location"), `${SITE}/svg/tech/new-logo.svg`, "one changed since the release is on the site");
  const moved = await get("/logos/tech/youtube.svg");
  assert.equal(moved.status, 301, "the assets' own redirects come first");
  assert.equal(moved.headers.get("location"), "/logos/brands/youtube.png");
  assert.equal((await get("/logos/tech/a/b.svg")).status, 404, "one file name only");

  const gone = await get("/logos/tech/old-logo.svg");
  assert.equal(gone.status, 404, "one removed since the release is not sent to jsDelivr, which still has it");
  assert.equal(gone.headers.get("location"), null);
  assert.equal(await gone.text(), "404 page", "the site's own 404 page");
  assert.equal((await get("/logos/tech/old-logo-dark.svg", "HEAD")).status, 404);
  assert.equal((await get("/_ref/logos/tech/old-logo.svg")).status, 404, "nor for a page on another site");
  assert.equal(lists, 1, "the list is read once");
  for (const [what, res] of Object.entries({ react, fresh_, moved, gone })) assert.equal(res.headers.get("access-control-allow-origin"), "*", `${what}: a fetch from another site may follow it`);

  const bare = fresh({ ASSETS: { fetch: async () => new Response("404 page", { status: 404 }) } });
  const without = await worker.fetch(new Request(`${SITE}/logos/tech/old-logo.svg`), bare, { waitUntil() {} });
  assert.equal(without.headers.get("location"), `${TECH_CDN}old-logo.svg`, "a site built without the list still answers");
});

test("the list of removed tech logos is written where the Worker reads it", async () => {
  const { TECH_GONE } = await import(new URL("worker/tech-files.js", root));
  assert.ok(readFileSync(new URL("scripts/web-assets.mjs", root), "utf8").includes(`join(pub, "${TECH_GONE.slice(1)}")`));
});

test("techAsset: a tech logo removed since the release is a 404, not jsDelivr's copy", async () => {
  const { techAsset, TECH_CDN, TECH_GONE } = await import(new URL("worker/tech-files.js", root));
  const env = { ASSETS: { fetch: async (req) => (new URL(req.url).pathname === TECH_GONE ? new Response('["old-logo.svg"]') : new Response("none", { status: 404 })) } };
  const asked = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (u) => { asked.push(String(u)); return new Response("<svg/>"); };
  try {
    assert.equal((await techAsset(env, SITE, "old-logo.svg")).status, 404);
    assert.deepEqual(asked, []);
    assert.equal((await techAsset(env, SITE, "react.svg")).status, 200);
    assert.deepEqual(asked, [`${TECH_CDN}react.svg`]);
  } finally { globalThis.fetch = real; }
});

test("/strip.svg: a tech logo that is not in /svg/tech/ is read from jsDelivr", async () => {
  const { TECH_CDN } = await import(new URL("worker/tech-files.js", root));
  const env = logoFiles(fresh());
  const asked = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (u) => { asked.push(String(u)); return new Response(readFileSync(new URL("logos/tech/visa.svg", root))); };
  const files = env.ASSETS.fetch;
  env.ASSETS = { fetch: async (req) => (new URL(req.url).pathname.startsWith("/svg/tech/") ? new Response("none", { status: 404 }) : files(req)) };
  try {
    const res = await strip(env, "?l=vcb,visa");
    assert.equal(res.status, 200);
    assert.deepEqual(asked, [`${TECH_CDN}visa.svg`]);
  } finally { globalThis.fetch = real; }
});

test("/strip.svg and sponsor logos: a tile the assets send on to jsDelivr is read there, and no other host is", async () => {
  const { siteAsset } = await import(new URL("worker/tech-files.js", root));
  const pkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
  const cdn = `https://cdn.jsdelivr.net/npm/vnlogos@${pkg.version}`;
  const moved = { "/logos/brands/momo.png": `${cdn}/logos/brands/momo.png`, "/logos/banks/old.png": "/logos/banks/vcb.svg", "/logos/brands/evil.png": "https://evil.example/x.png", "/logos/banks/loop.png": "/logos/banks/loop.png" };
  const env = logoFiles(fresh());
  const files = env.ASSETS.fetch;
  env.ASSETS = {
    fetch: async (req) => {
      const to = moved[new URL(req.url).pathname];
      // Followed on the binding itself, the jsDelivr address would be looked up among the site's files.
      if (to) return req.redirect === "manual" ? new Response(null, { status: 302, headers: { location: to } }) : new Response("none", { status: 404 });
      return files(req);
    },
  };
  const asked = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (u) => { asked.push(String(u)); return new Response(readFileSync(new URL("logos/brands/momo.png", root))); };
  try {
    const res = await strip(env, "?l=vcb,momo");
    assert.equal(res.status, 200);
    assert.deepEqual(asked, [`${cdn}/logos/brands/momo.png`]);
    assert.ok((await siteAsset(env, `${SITE}/logos/banks/old.png`)).ok, "a redirect within the site is followed");
    assert.equal((await siteAsset(env, `${SITE}/logos/brands/evil.png`)).status, 404);
    assert.equal((await siteAsset(env, `${SITE}/logos/banks/loop.png`)).status, 404);
    assert.equal(asked.length, 1);
  } finally { globalThis.fetch = real; }
});

test("/og/<kind>/<id>.png: a share card from its pack, the same bytes as the file it replaced", async () => {
  // 600 cards in at most 64 packs, so most packs hold more than one; ids with dots and digits too.
  const cards = Array.from({ length: 600 }, (_, i) => [`${["bank", "dish", "icon", "tech"][i % 4]}/logo-${i}`, new Uint8Array(20 + (i % 37)).fill(i % 251)]);
  cards.push(["tech/0x-protocol", new Uint8Array([1, 2, 3])], ["tech/node.js", new Uint8Array([4, 5])]);
  const packs = packCards(cards);
  assert.ok(packs.size <= 64);
  const asked = [];
  const env = {
    ASSETS: {
      fetch: async (req) => {
        const path = new URL(req.url).pathname;
        asked.push(path);
        const pack = path.startsWith(PACK_DIR) && packs.get(path.slice(PACK_DIR.length, -4));
        return pack
          ? new Response(pack, { headers: { "content-type": "application/octet-stream", "content-length": String(pack.length), etag: '"pack"', "cache-control": "public, max-age=3600" } })
          : new Response("none", { status: 404 });
      },
    },
  };
  const get = (path, init) => worker.fetch(new Request(SITE + path, init), env, { waitUntil() {} });
  for (const [name, png] of cards) {
    const res = await get(`/og/${name}.png`);
    assert.equal(res.status, 200, name);
    assert.deepEqual(new Uint8Array(await res.arrayBuffer()), png, name);
    assert.equal(res.headers.get("content-type"), "image/png");
    assert.equal(res.headers.get("content-length"), String(png.length));
    assert.equal(res.headers.get("cache-control"), "public, max-age=3600");
    assert.equal(res.headers.get("etag"), null, "the pack's etag is not the card's");
  }
  const head = await get("/og/tech/node.js.png", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  for (const path of ["/og/tech/nope.png", "/og/tech/constructor.png", "/og/tech/", "/og/x"]) assert.equal((await get(path)).status, 404, path);
  assert.equal(asked.at(-1), "/og/x", "a path that is no card goes to the assets as it is");
});

test("/fr/…: a page from its pack, as the static file it replaced was served", async () => {
  const { gzipSync } = await import("node:zlib");
  const html = (lang, name) => `<!DOCTYPE html><html lang="${lang}"><title>${name} · 로고 ロゴ</title>${"<p>é</p>".repeat(300)}</html>`;
  const names = ["", "logo/vcb/", "logo/7-eleven/", "icons/", "icons/province/ha-noi/", ...Array.from({ length: 300 }, (_, i) => `logo/brand-${i}/`)];
  const files = new Map();
  for (const lang of PACKED_LANGS) for (const [file, bytes] of packPages(lang, names.map((n) => [n, gzipSync(html(lang, n)), `"tag-${lang}-${n}"`]))) files.set(PAGE_DIR + file, bytes);
  assert.ok(files.size <= 64 * PACKED_LANGS.length);
  const asked = [];
  const env = fresh({
    ASSETS: {
      fetch: async (req) => {
        const path = new URL(req.url).pathname;
        asked.push(path);
        if (files.has(path)) return new Response(files.get(path), { headers: { "content-type": "application/octet-stream", "content-length": String(files.get(path).length), etag: '"pack"', "cache-control": "public, max-age=0, must-revalidate", "x-content-type-options": "nosniff" } });
        if (path === "/logo/vcb/") return new Response("English page");
        return new Response(path.startsWith("/fr/") ? "French 404" : "404", { status: 404 });
      },
    },
  });
  env.MINKVIEW = { crawl: async (zone, hit) => void env.visits.push(hit) };
  const waits = [];
  const get = (path, init) => worker.fetch(new Request(SITE + path, init), env, { waitUntil: (p) => void waits.push(p) });

  for (const lang of PACKED_LANGS) for (const name of names) {
    asked.length = 0;
    const res = await get(`/${lang}/${name}`);
    assert.equal(res.status, 200, `/${lang}/${name}`);
    assert.equal(await res.text(), html(lang, name));
    assert.equal(asked.length, 1, "one fetch from the assets");
  }
  const page = await get("/fr/logo/vcb/?ref=x");
  assert.equal(page.headers.get("content-type"), "text/html; charset=utf-8");
  assert.equal(page.headers.get("cache-control"), "public, max-age=0, must-revalidate");
  assert.equal(page.headers.get("x-content-type-options"), "nosniff");
  assert.equal(page.headers.get("content-length"), null, "the pack's length is not the page's");
  assert.equal(page.headers.get("content-encoding"), null, "sent unzipped");
  const tag = page.headers.get("etag");
  assert.equal(tag, '"tag-fr-logo/vcb/"', "its own ETag, not the pack's");

  for (const header of [tag, `W/${tag}`, `"other", W/${tag}`]) {
    const res = await get("/fr/logo/vcb/", { headers: { "if-none-match": header } });
    assert.equal(res.status, 304, header);
    assert.equal(await res.text(), "");
    assert.equal(res.headers.get("etag"), tag);
  }
  assert.equal((await get("/fr/logo/vcb/", { headers: { "if-none-match": '"old"' } })).status, 200);
  const head = await get("/fr/logo/vcb/", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");

  for (const [from, to] of [["/fr", "/fr/"], ["/fr/logo/vcb", "/fr/logo/vcb/"], ["/fr/logo/vcb?a=1", "/fr/logo/vcb/?a=1"], ["/fr/logo/vcb/index.html", "/fr/logo/vcb/"], ["/fr/index.html", "/fr/"]]) {
    const res = await get(from);
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get("location"), to, from);
  }
  for (const path of ["/fr/logo/nope/", "/fr/constructor", "/fr/logo/"]) {
    const res = await get(path);
    assert.equal(res.status, 404, path);
    assert.equal(await res.text(), "French 404", "the language's own 404 page");
    assert.equal(asked.at(-1), path);
  }
  asked.length = 0;
  assert.equal(await (await get("/logo/vcb/")).text(), "English page");
  assert.deepEqual(asked, ["/logo/vcb/"], "an English page never looks in a pack");
  await get("/french/");
  assert.equal(asked.at(-1), "/french/", "only the language's own folder");

  await get("/ko/logo/vcb/", { headers: { "user-agent": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" } });
  await Promise.all(waits);
  assert.equal(env.visits.at(-1)?.path, "/ko/logo/vcb/", "an AI crawler is counted as on any page");
  assert.equal(env.visits.at(-1)?.status, 200);
});

test("/svg/{banks,brands}/<id>.svg: from its pack, for the site and for other sites", async () => {
  const svg = (id) => new TextEncoder().encode(`<svg xmlns="http://www.w3.org/2000/svg"><title>${id} ở Việt Nam</title></svg>`);
  const files = [...Array.from({ length: 200 }, (_, i) => `brands/logo-${i}`), "brands/7-eleven", "brands/honda-wordmark", "banks/vcb", "banks/vcb-mono"].map((n) => [n, svg(n)]);
  const packs = packSvgs(files);
  assert.ok(packs.size <= 32);
  const { TECH_CDN } = await import(new URL("worker/tech-files.js", root));
  const env = fresh({
    REFS: { writeDataPoint: (p) => void env.points.push(p) },
    ASSETS: {
      fetch: async (req) => {
        const path = new URL(req.url).pathname;
        const pack = path.startsWith(SVG_DIR) && packs.get(path.slice(SVG_DIR.length, -4));
        if (pack) return new Response(pack, { headers: { "content-type": "application/octet-stream", etag: '"pack"', "access-control-allow-origin": "*", "content-security-policy": "sandbox" } });
        return path === "/svg/tech/new-logo.svg" ? new Response("tech") : new Response("none", { status: 404 });
      },
    },
  });
  const get = (path, init) => worker.fetch(new Request(SITE + path, init), env, { waitUntil() {} });
  const away = { headers: { referer: "https://shop.example/" } };
  for (const [name, bytes] of files) {
    for (const res of [await get(`/svg/${name}.svg`), await get(`/_ref/svg/${name}.svg`, away)]) {
      assert.equal(res.status, 200, name);
      assert.deepEqual(new Uint8Array(await res.arrayBuffer()), bytes, name);
      assert.equal(res.headers.get("content-type"), "image/svg+xml");
      assert.equal(res.headers.get("content-length"), String(bytes.length));
      assert.equal(res.headers.get("access-control-allow-origin"), "*", "the Figma and Framer plugins fetch them");
      assert.equal(res.headers.get("content-security-policy"), "sandbox", "the policy of an SVG opened on its own");
      assert.equal(res.headers.get("etag"), null, "the pack's etag is not the file's");
    }
  }
  assert.equal(env.points.length, files.length, "a file fetched from another site is still counted");
  assert.equal(await (await get("/svg/banks/vcb.svg", { method: "HEAD" })).text(), "");
  assert.equal(await (await get("/svg/tech/new-logo.svg")).text(), "tech", "the tech logos are plain files");
  for (const path of ["/svg/brands/nope.svg", "/svg/brands/constructor.svg", "/svg/x"]) assert.equal((await get(path)).status, 404, path);
  const tech = await get("/_ref/logos/tech/react.svg", away);
  assert.equal(tech.headers.get("location"), `${TECH_CDN}react.svg`, "an older tech link on another site goes on to jsDelivr too");
});

// ---------- worker/searches.js: searches that found no logo ----------

const search = (env, text, headers = {}) => hit(env, "/e/search", { method: "POST", headers: { origin: SITE, "cf-connecting-ip": "203.0.113.9", ...headers }, body: text });
const kept = (env) => env.DB.raw.prepare("SELECT text, day, n FROM search_misses ORDER BY text, day").all().map((r) => [r.text, r.day, r.n]);

test("cleanSearch: one line for one name, and nothing personal", () => {
  for (const [raw, want] of [
    ["  Phở   Thìn ", "pho thin"], ["Đà Nẵng", "da nang"], ["ZIPLINE.", "zipline"], ["C++", "c++"], ["node.js", "node.js"], ["1688", "1688"], ["Phở 24", "pho 24"],
    ["https://www.zipline.fast/favicon.svg?token=abc", "zipline.fast"], ["카카오", "카카오"], ["ガスト", "ガスト"], ["<b>acb</b>", "b acb /b"],
    ["mua@example.com", null], ["0912345678", null], ["Nguyen Van A 0912 345 678", null], ["4111-1111-1111-1111", null], ["01/02/1990", null], ["０９１２３４５６７８", null],
    ["a", null], ["  ", null], ["!!!", null], ["x".repeat(41), null], ["one two three four five six seven", null],
  ]) {
    assert.equal(cleanSearch(raw), want, String(raw));
    if (want) assert.equal(cleanSearch(want), want, `cleaning ${want} again changes nothing`);
  }
});

test("/e/search: counts a text per Vietnam day, only from the site, and writes nothing else", async () => {
  const env = fresh({ SEARCH_LIMIT: limiter() });
  assert.equal((await search(env, "Zipline")).status, 204);
  await search(env, "zipline");
  await search(env, "Phở Thìn");
  await search(env, "mua@example.com");
  await search(env, "0912 345 678");
  await search(env, "zipline ".repeat(100));
  assert.equal((await search(env, "evil", { origin: "https://evil.example" })).status, 204);
  assert.equal((await hit(env, "/e/search")).status, 204);
  assert.deepEqual(kept(env), [["pho thin", "2030-03-10", 1], ["zipline", "2030-03-10", 2]]);
  assert.deepEqual(env.DB.raw.prepare("PRAGMA table_info(search_misses)").all().map((c) => c.name), ["text", "day", "n"]);
  assert.equal(env.points.length, 0);
  // 18:00 UTC is already the next day in Vietnam.
  mock.timers.setTime(Date.parse("2030-03-10T18:00:00Z"));
  await search(env, "zipline");
  assert.deepEqual(kept(env).at(-1), ["zipline", "2030-03-11", 1]);
});

test("/e/search: a limit per address, a cap on new texts a day, and no database", async () => {
  const env = fresh({ SEARCH_LIMIT: limiter(2) });
  for (const q of ["aa", "bb", "cc"]) assert.equal((await search(env, q)).status, 204);
  assert.deepEqual(kept(env).map((r) => r[0]), ["aa", "bb"]);
  assert.deepEqual(env.SEARCH_LIMIT.seen, Array(3).fill("203.0.113.9"));

  const full = fresh();
  const add = full.DB.raw.prepare("INSERT INTO search_misses (text, day, n) VALUES (?, '2030-03-10', 1)");
  for (let i = 0; i < 2000; i++) add.run(`t${i}`);
  await search(full, "one more");
  await search(full, "t7");
  assert.equal(full.DB.raw.prepare("SELECT COUNT(*) AS n FROM search_misses").get().n, 2000, "no new text past the cap");
  assert.equal(full.DB.raw.prepare("SELECT n FROM search_misses WHERE text = 't7'").get().n, 2, "a known one still counts");

  assert.equal((await search(fresh({ DB: undefined }), "zipline")).status, 204);
});

test("search_misses: made by the Worker when missing; the cron deletes days past 180", async () => {
  const env = fresh();
  env.DB.raw.exec("DROP TABLE search_misses");
  await search(env, "zipline");
  assert.deepEqual(kept(env), [["zipline", "2030-03-10", 1]]);
  const add = env.DB.raw.prepare("INSERT INTO search_misses (text, day, n) VALUES (?, ?, 1)");
  add.run("old", "2029-09-10");
  add.run("edge", "2029-09-11"); // 180 days before
  await searchesCron(env);
  assert.deepEqual(kept(env).map((r) => r[0]), ["edge", "zipline"]);
  env.DB.raw.exec("DROP TABLE search_misses");
  await searchesCron(env);
  assert.deepEqual(kept(env), []);
});

test("/stats/searches/: behind the sign-in; most wanted first; nothing new is { same }; forget", async () => {
  const locked = fresh({ STATS_USER: "rin", STATS_PASSWORD: "pw" });
  assert.equal((await hit(locked, "/stats/searches/")).status, 303);
  assert.equal((await hit(locked, "/stats/searches/api")).status, 401);
  assert.equal((await hit(locked, "/stats/searches/api", { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: JSON.stringify({ action: "forget", texts: ["a"] }) })).status, 401);

  const env = fresh({ STATS_DEV: "1" });
  assert.equal((await hit(env, "/stats/searches/")).status, 200);
  const add = env.DB.raw.prepare("INSERT INTO search_misses (text, day, n) VALUES (?, ?, ?)");
  for (const r of [["zipline", "2030-03-10", 2], ["zipline", "2030-03-04", 3], ["pho thin", "2030-02-09", 4], ["old", "2030-02-08", 9]]) add.run(...r);
  const res = await hit(env, "/stats/searches/api");
  assert.match(res.headers.get("cache-control"), /no-store/);
  const data = await res.json();
  assert.equal(data.kinds, 3);
  assert.deepEqual(data.rows.map((r) => [r.text, r.today, r.week, r.month, r.total]), [["zipline", 2, 5, 5, 5], ["pho thin", 0, 0, 4, 4], ["old", 0, 0, 0, 9]]);
  assert.deepEqual([data.rows[0].first, data.rows[0].last], ["2030-03-04", "2030-03-10"]);
  const since = `/stats/searches/api?since=${encodeURIComponent(data.stamp)}`;
  assert.deepEqual(await (await hit(env, since)).json(), { same: true });
  await search(env, "zipline");
  assert.equal((await (await hit(env, since)).json()).rows[0].today, 3);

  const forget = (body, headers = {}) => hit(env, "/stats/searches/api", { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...headers }, body: JSON.stringify(body) });
  assert.equal((await forget({ action: "forget", texts: ["old"] }, { origin: "https://evil.example" })).status, 403);
  assert.equal((await forget({ action: "forget", texts: ["old"] }, { origin: "null" })).status, 403);
  assert.equal((await forget({ action: "forget", texts: ["old"] }, { "content-type": "text/plain" })).status, 415);
  assert.equal((await forget({ action: "forget", texts: [] })).status, 400);
  assert.equal((await forget({ action: "forget", texts: ["old", "zipline"] }, { origin: "null", "sec-fetch-site": "same-origin" })).status, 200);
  assert.deepEqual(kept(env).map((r) => r[0]), ["pho thin"]);
});
