// Di sản packs bought by VietQR bank transfer, confirmed by the owner by hand, then downloaded from R2.
//
//   POST /api/heritage/order    a new order: the cart's lines (`items: [{tier, edition}]`, or one `tier` and
//                               `edition` as before), one payment code and VietQR for all of them
//   GET  /api/heritage/status   an order, for the holder of its token; once paid, the packs it can download
//   GET  /api/heritage/zip      the zip of one of those packs, from the private R2 bucket: by the order's
//                               code and token, or with no code for a signed-in buyer who owns it
//
// Page: /heritage/pay/ (web/src/routes/{-$lang}/heritage/pay.tsx). The owner is mailed the new order, sees
// the transfer arrive, and marks it paid on /stats/orders/ (confirmPaid in worker/sponsor.js); the
// page, asking every few seconds, then shows the downloads. Tiers and prices: extra/pro/pro.json (the page shows the same ones); the code prefix:
// web/src/content/heritage-pay.json. Personal is one province; Commercial and Extended are every
// province on sale, those added later included, so the list is read when the buyer asks, not stored.
//
// What is kept (D1, worker/schema.sql): the order (code, token, amount, language, payment, the buyer's
// name and email), in heritage_orders its tier, its province when it has one, and how often it was
// downloaded, and in heritage_items each line of the cart with what it cost. The link with the token is
// the only key to the files, and the page tells them to keep it.
//
// A cart is either Personal provinces, one line each, or one tier that opens every province; never both,
// since every province already holds the ones picked one by one.
//
// Signed in (worker/auth.js), the order is made in the buyer's account (orders.user_id), and a cart that
// asks for what the account already has is refused ("owned", with the provinces): /account/ lists it.

import pro from "../extra/pro/pro.json";
import settings from "../web/src/content/heritage-pay.json";
import { currentUser } from "./auth.js";
import { BANK, NO_STORE, buyer, fail, json, newCode, newOrderMail, newToken, now, qrUrl, same, sameSite, today, visitorMeta } from "./orders.js";

export const HERITAGE_CODE = { prefix: settings.prefix, re: new RegExp(`${settings.prefix}\\s?(\\d{6})`, "i") };

/** The packs on sale, by id: the zip pushed to R2 by scripts/art-push.mjs (premium/heritage/release/). */
export const EDITIONS = new Map(pro.editions.map((e) => [e.id, { name: e.name, short: e.short, version: e.version, order: e.order }]));
export const packKey = (id) => `premium/heritage/release/vnlogos-pro-${id}-${EDITIONS.get(id).version}.zip`;
const TIERS = new Map(pro.tiers.filter((t) => t.price > 0).map((t) => [t.id, t]));
/** Personal is sold one province at a time; every other tier is every province. */
const ONE = "personal";
/** What a tier costs on `day`: the running event's price (`sales` in heritage-pay.json), or its own. */
const priceOn = (tier, day) =>
  settings.sales.find((s) => s.from <= day && day <= s.to && s.prices[tier.id])?.prices[tier.id].vnd ?? tier.price;
/**
 * The dollar price of an order's line, from the đồng price it was made at: an event's when it is that
 * one. So an order made during an event and paid after it is charged what it said, in either currency.
 */
export const usdOf = (line) =>
  settings.sales.find((s) => s.prices[line.tier]?.vnd === line.price)?.prices[line.tier].usd ?? settings.usd[line.tier] ?? NaN;
/** Which tier allows more: an every-province tier above Personal, Extended above Commercial. */
const RANK = { personal: 1, commercial: 2, extended: 3 };

/**
 * What a user already has from paid Di sản orders: `all`, the best tier that opens every province
 * ({ tier, code }, or null), and `editions`, each province bought on its own, with the order it came in.
 */
export async function ownedBy(env, userId) {
  const { results } = await env.DB.prepare(
    `SELECT o.code, h.tier AS htier, h.edition AS hedition, i.tier, i.edition
     FROM orders o JOIN heritage_orders h ON h.code = o.code LEFT JOIN heritage_items i ON i.code = o.code
     WHERE o.user_id = ? AND o.kind = 'heritage' AND o.status = 'paid' ORDER BY o.created, i.rowid`,
  ).bind(userId).all();
  let all = null;
  const editions = new Map();
  for (const r of results) {
    const tier = r.tier ?? r.htier, edition = r.tier ? r.edition : r.hedition;
    if (tier !== ONE) { if (!all || (RANK[tier] || 0) > (RANK[all.tier] || 0)) all = { tier, code: r.code }; }
    else if (EDITIONS.has(edition) && !editions.has(edition)) editions.set(edition, { tier, code: r.code });
  }
  return { all, editions };
}

/** The part of a cart the user already has: provinces, or the every-province tier itself. */
function alreadyOwned(owned, lines) {
  if (lines.some((l) => l.tier !== ONE)) return owned.all && RANK[owned.all.tier] >= RANK[lines[0].tier] ? ["*"] : [];
  return lines.filter((l) => owned.all || owned.editions.has(l.edition)).map((l) => l.edition);
}

export async function heritageRoutes(req, env, ctx, url) {
  const p = url.pathname;
  if (!env.DB) return fail(503, "Orders are not set up on this server yet.");
  try {
    if (p === "/api/heritage/status") return await status(env, url);
    if (p === "/api/heritage/zip") return await zip(req, env, ctx, url);
    if (p === "/api/heritage/order") {
      if (req.method !== "POST") return fail(405, "POST only");
      if (!sameSite(req, env, url)) return fail(403, "Wrong origin");
      return await order(req, env, ctx);
    }
  } catch (e) {
    console.error("heritage", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
  return fail(404, "Not found");
}

// ---------- Orders ----------

/** The lines of an order, oldest first. An order from before carts has its one line from heritage_orders. */
export async function linesOf(env, o) {
  const { results } = await env.DB.prepare("SELECT tier, edition, price FROM heritage_items WHERE code = ? ORDER BY rowid").bind(o.code).all();
  return results.length ? results : o.tier ? [{ tier: o.tier, edition: o.edition ?? null, price: o.amount }] : [];
}

/** The packs an order's lines open: their provinces for Personal, every province on sale for the others. */
export const packsOf = (lines) =>
  lines.some((l) => l.tier !== ONE) ? [...EDITIONS.keys()] : [...new Set(lines.map((l) => l.edition))].filter((e) => EDITIONS.has(e));

/** The cart a buyer sent, checked against what is on sale: `{ lines, tier, edition, amount }` or `{ error }`. */
export function cartOf(body, day = today()) {
  const raw = Array.isArray(body.items) ? body.items : [{ tier: body.tier, edition: body.edition }];
  if (!raw.length || raw.length > EDITIONS.size) return { error: "items" };
  const lines = [];
  for (const it of raw) {
    const tier = TIERS.get(String(it?.tier || ""));
    if (!tier) return { error: "tier" };
    if (tier.id !== ONE) { lines.push({ tier: tier.id, edition: null, price: priceOn(tier, day) }); continue; }
    const edition = String(it.edition || "");
    if (!EDITIONS.has(edition)) return { error: "edition" };
    if (!lines.some((l) => l.edition === edition)) lines.push({ tier: ONE, edition, price: priceOn(tier, day) });
  }
  if (lines.some((l) => l.tier !== ONE) && lines.length > 1) return { error: "mix" };
  return { lines, tier: lines[0].tier, edition: lines.length === 1 ? lines[0].edition : null, amount: lines.reduce((n, l) => n + l.price, 0) };
}

/** The cart in a few words, for the owner's mail and /stats/orders/. */
export const linesText = (lines) => {
  if (lines.some((l) => l.tier !== ONE)) return tierName(lines[0].tier);
  return `${tierName(ONE)} · ${lines.map((l) => EDITIONS.get(l.edition)?.name || l.edition).join(", ")}`;
};

const publicOrder = (o, lines) => ({
  code: o.code, amount: o.amount, tier: o.tier, edition: o.edition || null, status: o.status, paid: o.paid,
  items: lines.map((l) => ({ tier: l.tier, edition: l.edition ?? null, price: l.price })),
  qr: qrUrl(o.code, o.amount), bank: BANK, content: o.code,
});

async function order(req, env, ctx) {
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ORDER_LIMIT && !(await env.ORDER_LIMIT.limit({ key: ip })).success) return fail(429, "Too many orders at once. Try again in a minute.");
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "Expected JSON");
  const cart = cartOf(body);
  if (cart.error) return fail(400, cart.error);
  const { lines, tier, edition, amount } = cart;
  const who = buyer(body);
  if (who.error) return fail(400, who.error);
  const user = await currentUser(req, env);
  if (user) {
    const owned = alreadyOwned(await ownedBy(env, user.id), lines);
    if (owned.length) return fail(409, "owned", { editions: owned });
  }

  const lang = body.lang === "en" ? "en" : "vi";
  const token = newToken();
  for (let i = 0; i < 6; i++) {
    const code = newCode(settings.prefix);
    const r = await env.DB.prepare("INSERT OR IGNORE INTO orders (code, token, amount, days, promo, lang, created, kind, name, email, user_id) VALUES (?, ?, ?, 0, NULL, ?, ?, 'heritage', ?, ?, ?)")
      .bind(code, token, amount, lang, now(), who.name, who.email, user?.id ?? null).run();
    if (!r.meta.changes) continue;
    await env.DB.batch([
      env.DB.prepare("INSERT INTO heritage_orders (code, tier, edition) VALUES (?, ?, ?)").bind(code, tier, edition),
      ...lines.map((l) => env.DB.prepare("INSERT INTO heritage_items (code, tier, edition, price) VALUES (?, ?, ?, ?)").bind(code, l.tier, l.edition, l.price)),
    ]);
    // minkview: tie the order to the visit it came from (source, landing page), not to a person
    if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.identify("vnlogos.com", code, visitorMeta(req)).catch((e) => console.error("minkview", e)));
    ctx.waitUntil(newOrderMail(env, { code, amount, ...who }, `Di sản: ${linesText(lines)}`));
    return json({ ...publicOrder({ code, amount, tier, edition, status: "pending", paid: 0 }, lines), token });
  }
  return fail(500, "Could not make a payment code. Try again.");
}

async function byToken(env, code, token) {
  if (!HERITAGE_CODE.re.test(code || "") || !/^[0-9a-f]{32}$/.test(token || "")) return null;
  const o = await env.DB.prepare("SELECT o.*, h.tier, h.edition, h.downloads FROM orders o JOIN heritage_orders h ON h.code = o.code WHERE o.code = ? AND o.kind = 'heritage'")
    .bind(code.toUpperCase()).first();
  return o && (await same(o.token, token)) ? o : null;
}

async function status(env, url) {
  const o = await byToken(env, url.searchParams.get("code"), url.searchParams.get("t"));
  if (!o) return fail(404, "No such order");
  const lines = await linesOf(env, o);
  const out = publicOrder(o, lines);
  // The packs (names and versions) only once it is paid; the page builds each download link from them.
  if (o.status === "paid") out.packs = packsOf(lines).map((id) => ({ id, name: EDITIONS.get(id).name, version: EDITIONS.get(id).version }));
  return json(out);
}

/** The zip of one pack the order opens, straight from R2 (never cached: it is paid for). */
async function zip(req, env, ctx, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return fail(405, "GET only");
  const id = url.searchParams.get("e") || "";
  let code;
  if (url.searchParams.has("code")) {
    const o = await byToken(env, url.searchParams.get("code"), url.searchParams.get("t"));
    if (!o) return fail(404, "No such order");
    if (o.status !== "paid") return fail(402, "unpaid");
    if (!packsOf(await linesOf(env, o)).includes(id)) return fail(403, "notincluded");
    code = o.code;
  } else {
    // From the account's library: any paid order of this user that opens the pack.
    const user = await currentUser(req, env);
    if (!user) return fail(401, "signin");
    const own = await ownedBy(env, user.id);
    const from = own.editions.get(id) ?? (own.all && EDITIONS.has(id) ? own.all : null);
    if (!from) return fail(403, "notincluded");
    code = from.code;
  }
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ART_LIMIT && !(await env.ART_LIMIT.limit({ key: ip })).success) return fail(429, "Too many downloads at once. Try again in a minute.");
  const key = packKey(id);
  const obj = env.ART && (await env.ART.get(key));
  if (!obj) return fail(404, "missing");
  if (req.method === "GET") ctx.waitUntil(env.DB.prepare("UPDATE heritage_orders SET downloads = downloads + 1 WHERE code = ?").bind(code).run());
  return new Response(req.method === "HEAD" ? null : obj.body, {
    headers: { ...NO_STORE, "content-type": "application/zip", "content-disposition": `attachment; filename="${key.split("/").pop()}"`, ...(obj.size ? { "content-length": String(obj.size) } : {}) },
  });
}

/** A tier's name as pro.json gives it, for the owner's mail and /stats/orders/. */
export const tierName = (id) => TIERS.get(id)?.name || id || "?";
