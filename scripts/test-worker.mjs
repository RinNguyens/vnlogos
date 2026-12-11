// Tests for the Worker (worker/index.js, worker/sponsor.js): sponsor-card orders, SePay payments,
// the card form, slots, the owner's turn-off link, and the /stats sign-in and /e counter.
// Run: npm run test:worker (Node 22.15 or later: it uses node:sqlite and module.registerHooks).
//
// Nothing here talks to Cloudflare. The bindings are small stand-ins: D1 is an in-memory SQLite
// database loaded with worker/schema.sql, so every SQL statement in the Worker really runs; R2,
// the assets, mail, the rate limiter, minkview and the edge cache only record what they are given.
// The clock is fixed, so the launch offer's dates don't decide whether the tests pass.

import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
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
const { sponsorRoutes } = await import(new URL("worker/sponsor.js", root));
const worker = (await import(new URL("worker/index.js", root))).default;

const SITE = "https://vnlogos.com";
const SECRET = "test-sepay-secret";
const LOGO = "/logos/banks/vcb.png";
const DAY = 864e5;
// Noon in Vietnam on a day when no launch offer runs.
const QUIET = Date.parse("2030-03-10T05:00:00Z");

// ---------- Stand-ins for the bindings ----------

function d1() {
  const db = new DatabaseSync(":memory:");
  db.exec(schema);
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } }),
  });
  return { prepare: (sql) => stmt(sql), raw: db };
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
    SEPAY_API_KEY: SECRET,
    NOTIFY_EMAIL: "owner@example.com",
    mails: [], uploads: [], visits: [], revenue: [], points: [],
    EMAIL: { send: async (m) => void env.mails.push(m) },
    ART: { put: async (key, bytes, opts) => void env.uploads.push({ key, size: bytes.byteLength, opts }) },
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

async function newOrder(env, body = {}) {
  const res = await post(env, "/api/sponsor/order", JSON.stringify({ lang: "vi", ...body }));
  return { res, order: await res.json() };
}

let transfer = 1000;
/** SePay reporting one incoming transfer, signed with the API key unless `headers` says otherwise. */
function sepay(env, fields, headers = { authorization: `Apikey ${SECRET}` }) {
  const body = JSON.stringify({ id: ++transfer, transferType: "in", transferAmount: offer.card.vnd, content: "", ...fields });
  return call(env, "/hooks/sepay-payment", { method: "POST", headers: { "content-type": "application/json", ...(typeof headers === "function" ? headers(body) : headers) }, body });
}
const pay = (env, order, fields = {}) => sepay(env, { content: `CK ${order.code} tai tro`, ...fields });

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
  assert.equal(qr.searchParams.get("des"), order.code);
  assert.equal(qr.searchParams.get("amount"), String(offer.card.vnd));
  assert.equal(qr.searchParams.get("acc"), offer.bank.account);
  assert.equal(row(env, "orders", order.code).lang, "vi");
  assert.equal(env.visits[0][1], order.code, "minkview ties the order to the visit");
});

test("order: only POST, only from the site", async () => {
  const env = fresh();
  assert.equal((await call(env, "/api/sponsor/order")).status, 405);
  assert.equal((await post(env, "/api/sponsor/order", "{}", { origin: "https://evil.example" })).status, 403);
  assert.equal((await post(env, "/api/sponsor/order", "{}", { origin: "http://localhost:3000" })).status, 403, "localhost only with SPONSOR_DEV");
  assert.equal((await post(fresh({ SPONSOR_DEV: "1" }), "/api/sponsor/order", "{}", { origin: "http://localhost:3000" })).status, 200);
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

// ---------- SePay ----------

test("sepay: refuses a call it cannot prove is SePay's", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  assert.equal((await pay(env, order)).status, 200); // signed: the control
  for (const headers of [{}, { authorization: "Apikey wrong" }, { authorization: `Bearer ${SECRET}` }, { "x-sepay-signature": "sha256=00", "x-sepay-timestamp": String(Math.floor(Date.now() / 1000)) }]) {
    const { order: o } = await newOrder(env);
    assert.equal((await sepay(env, { content: o.code }, headers)).status, 401, JSON.stringify(headers));
    assert.equal(row(env, "orders", o.code).paid, 0);
  }
  assert.equal((await call(env, "/hooks/sepay-payment")).status, 405);
  assert.equal((await pay(fresh({ SEPAY_API_KEY: "" }), order)).status, 503);
});

test("sepay: HMAC signature, at most five minutes old", async () => {
  const env = fresh();
  const signed = (ts) => (body) => ({ "x-sepay-timestamp": String(ts), "x-sepay-signature": `sha256=${createHmac("sha256", SECRET).update(`${ts}.${body}`).digest("hex")}` });
  const now = Math.floor(Date.now() / 1000);
  const a = (await newOrder(env)).order;
  assert.equal((await sepay(env, { content: a.code }, signed(now - 60))).status, 200);
  assert.equal(row(env, "orders", a.code).status, "paid");
  const b = (await newOrder(env)).order;
  assert.equal((await sepay(env, { content: b.code }, signed(now - 301))).status, 401, "too old");
  assert.equal(row(env, "orders", b.code).status, "pending");
});

test("sepay: a full transfer pays the order and tells the owner", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  const res = await pay(env, order);
  assert.deepEqual(await res.json(), { success: true });
  const o = row(env, "orders", order.code);
  assert.equal(o.status, "paid");
  assert.equal(o.paid, offer.card.vnd);
  assert.ok(o.paid_at);
  assert.equal(env.mails.length, 1);
  assert.equal(env.mails[0].to, "owner@example.com");
  assert.match(env.mails[0].subject, new RegExp(`${order.code} đã thanh toán`));
  assert.doesNotMatch(env.mails[0].subject, /QUÁ SỐ CHỖ/);
  assert.equal(env.revenue[0].amount, offer.card.vnd);
  assert.equal(env.revenue[0].customer, order.code);
});

test("sepay: transfers add up, and the same transfer never counts twice", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  const half = Math.floor(offer.card.vnd / 2);
  await pay(env, order, { id: 501, transferAmount: half });
  assert.equal(row(env, "orders", order.code).status, "pending");
  assert.match(env.mails[0].subject, /mới nhận/);
  await pay(env, order, { id: 501, transferAmount: half }); // SePay sends it again
  assert.equal(row(env, "orders", order.code).paid, half);
  assert.equal(env.mails.length, 1);
  await pay(env, order, { id: 502, transferAmount: offer.card.vnd - half });
  const o = row(env, "orders", order.code);
  assert.equal(o.paid, offer.card.vnd);
  assert.equal(o.status, "paid");
  assert.equal(env.revenue.length, 2);
});

test("sepay: finds the code in any field, with a space, in any case", async () => {
  for (const where of ["code", "content", "description"]) {
    const env = fresh();
    const { order } = await newOrder(env);
    const digits = order.code.slice(offer.prefix.length);
    await sepay(env, { [where]: `MBVCB.123 ${offer.prefix.toLowerCase()} ${digits} GD 99` });
    assert.equal(row(env, "orders", order.code).status, "paid", where);
  }
});

test("sepay: money going out and transfers that are not ours change nothing", async () => {
  const env = fresh();
  const { order } = await newOrder(env);
  assert.equal((await pay(env, order, { transferType: "out" })).status, 200);
  assert.equal((await sepay(env, { id: 601, content: "tien an trua" })).status, 200);
  assert.equal((await sepay(env, { id: 602, content: `${offer.prefix}000001` })).status, 200, "a code no order has");
  assert.equal(row(env, "orders", order.code).paid, 0);
  assert.equal(env.mails.length, 0);
  assert.equal(env.DB.raw.prepare("SELECT code FROM payments WHERE id = 601").get().code, null, "kept, matched to nothing");
  const bad = await call(env, "/hooks/sepay-payment", { method: "POST", headers: { authorization: `Apikey ${SECRET}` }, body: "not json" });
  assert.equal(bad.status, 400);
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
  for (const o of open) await pay(env, o);
  const paid = env.mails.filter((m) => /đã thanh toán/.test(m.subject));
  assert.equal(paid.length, offer.card.slots + 1);
  assert.deepEqual(paid.map((m) => /QUÁ SỐ CHỖ/.test(m.subject)), [...Array(offer.card.slots).fill(false), true]);
  assert.match(paid.at(-1).text, /hoàn tiền/);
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

test("sponsor routes: 503 without the database, 404 for unknown paths", async () => {
  assert.equal((await call(fresh({ DB: undefined }), "/api/sponsors")).status, 503);
  assert.equal((await call(fresh(), "/api/sponsor/nothing")).status, 404);
});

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
  await hit(env, "/e");
  assert.equal(env.points.length, 1);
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
  assert.equal((await hit(env, "/api/match?q=gs25", { method: "POST" })).status, 405);
});

test("/stats: locked until signed in with the right name and password", async () => {
  const env = fresh({ STATS_USER: "rin", STATS_PASSWORD: "correct horse" });
  const form = (username, password) => hit(env, "/stats/login", { method: "POST", body: new URLSearchParams({ username, password }) });

  const away = await hit(env, "/stats/");
  assert.equal(away.status, 303);
  assert.equal(away.headers.get("location"), `${SITE}/stats/login/`);
  assert.equal((await hit(env, "/stats/api")).status, 401);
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

test("/stats: the rate limit and a Worker with no password set", async () => {
  const limited = fresh({ STATS_USER: "rin", STATS_PASSWORD: "pw", LOGIN_LIMIT: { limit: async () => ({ success: false }) } });
  const res = await hit(limited, "/stats/login", { method: "POST", body: new URLSearchParams({ username: "rin", password: "pw" }) });
  assert.equal(res.headers.get("location"), `${SITE}/stats/login/?e=rate`);
  assert.equal((await hit(fresh(), "/stats/")).status, 503);
});
