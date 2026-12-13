// Di sản packs bought by VietQR bank transfer and confirmed by SePay, then downloaded from R2.
//
//   POST /api/heritage/order    a new order: tier, and the province for Personal; a payment code, amount, VietQR
//   GET  /api/heritage/status   an order, for the holder of its token; once paid, the packs it can download
//   GET  /api/heritage/zip      the zip of one of those packs, from the private R2 bucket
//
// Page: /di-san/pay/ (web/src/routes/{-$lang}/di-san/pay.tsx). Payment comes in through the SePay
// webhook in worker/sponsor.js, which adds the transfer up and calls heritagePaid() here for orders of
// kind 'heritage'. Tiers and prices: extra/pro/pro.json (the page shows the same ones); the code prefix:
// web/src/content/heritage-pay.json. Personal is one province; Commercial and Extended are every
// province on sale, those added later included, so the list is read when the buyer asks, not stored.
//
// What is kept (D1, worker/schema.sql): the order (code, token, amount, language, payment) and in
// heritage_orders its tier, its province and how often it was downloaded. Nothing about the buyer:
// the link with the token is the only key, and the page tells them to keep it.

import pro from "../extra/pro/pro.json";
import settings from "../web/src/content/heritage-pay.json";
import { BANK, NO_STORE, SITE, fail, json, mail, newCode, newToken, now, qrUrl, same, sameSite, visitorMeta, vnd } from "./orders.js";

export const HERITAGE_CODE = { prefix: settings.prefix, re: new RegExp(`${settings.prefix}\\s?(\\d{6})`, "i") };

/** The packs on sale, by id: the zip pushed to R2 by scripts/art-push.mjs (premium/heritage/release/). */
export const EDITIONS = new Map(pro.editions.map((e) => [e.id, { name: e.name, short: e.short, version: e.version, order: e.order }]));
export const packKey = (id) => `premium/heritage/release/vnlogos-pro-${id}-${EDITIONS.get(id).version}.zip`;
const TIERS = new Map(pro.tiers.filter((t) => t.price > 0).map((t) => [t.id, t]));
/** Personal is sold one province at a time; every other tier is every province. */
const ONE = "personal";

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

/** The packs an order opens: its province for Personal, every province on sale for the others. */
const packsOf = (o) => (o.tier === ONE ? (EDITIONS.has(o.edition) ? [o.edition] : []) : [...EDITIONS.keys()]);

const publicOrder = (o) => ({
  code: o.code, amount: o.amount, tier: o.tier, edition: o.edition || null, status: o.status, paid: o.paid,
  qr: qrUrl(o.code, o.amount), bank: BANK, content: o.code,
});

async function order(req, env, ctx) {
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ORDER_LIMIT && !(await env.ORDER_LIMIT.limit({ key: ip })).success) return fail(429, "Too many orders at once. Try again in a minute.");
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "Expected JSON");
  const tier = TIERS.get(String(body.tier || ""));
  if (!tier) return fail(400, "tier");
  const edition = tier.id === ONE ? String(body.edition || "") : null;
  if (tier.id === ONE && !EDITIONS.has(edition)) return fail(400, "edition");

  const lang = body.lang === "en" ? "en" : "vi";
  const token = newToken();
  for (let i = 0; i < 6; i++) {
    const code = newCode(settings.prefix);
    const r = await env.DB.prepare("INSERT OR IGNORE INTO orders (code, token, amount, days, promo, lang, created, kind) VALUES (?, ?, ?, 0, NULL, ?, ?, 'heritage')")
      .bind(code, token, tier.price, lang, now()).run();
    if (!r.meta.changes) continue;
    await env.DB.prepare("INSERT INTO heritage_orders (code, tier, edition) VALUES (?, ?, ?)").bind(code, tier.id, edition).run();
    // minkview: tie the order to the visit it came from (source, landing page), not to a person
    if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.identify("vnlogos.com", code, visitorMeta(req)).catch((e) => console.error("minkview", e)));
    return json({ ...publicOrder({ code, amount: tier.price, tier: tier.id, edition, status: "pending", paid: 0 }), token });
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
  const out = publicOrder(o);
  // The packs (names and versions) only once it is paid; the page builds each download link from them.
  if (o.status === "paid") out.packs = packsOf(o).map((id) => ({ id, name: EDITIONS.get(id).name, version: EDITIONS.get(id).version }));
  return json(out);
}

/** The zip of one pack the order opens, straight from R2 (never cached: it is paid for). */
async function zip(req, env, ctx, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return fail(405, "GET only");
  const o = await byToken(env, url.searchParams.get("code"), url.searchParams.get("t"));
  if (!o) return fail(404, "No such order");
  if (o.status !== "paid") return fail(402, "unpaid");
  const id = url.searchParams.get("e") || "";
  if (!packsOf(o).includes(id)) return fail(403, "notincluded");
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ART_LIMIT && !(await env.ART_LIMIT.limit({ key: ip })).success) return fail(429, "Too many downloads at once. Try again in a minute.");
  const key = packKey(id);
  const obj = env.ART && (await env.ART.get(key));
  if (!obj) return fail(404, "missing");
  if (req.method === "GET") ctx.waitUntil(env.DB.prepare("UPDATE heritage_orders SET downloads = downloads + 1 WHERE code = ?").bind(o.code).run());
  return new Response(req.method === "HEAD" ? null : obj.body, {
    headers: { ...NO_STORE, "content-type": "application/zip", "content-disposition": `attachment; filename="${key.split("/").pop()}"`, ...(obj.size ? { "content-length": String(obj.size) } : {}) },
  });
}

// ---------- Paid (called by the SePay webhook in sponsor.js) ----------

const tierName = (id) => TIERS.get(id)?.name || id || "?";

/**
 * `o` is the order after this transfer was added to it, with its status from before (so "pending" and
 * paid in full means this transfer paid it); `id` is SePay's id for the transfer.
 */
export async function heritagePaid(req, env, ctx, o, id, amount) {
  const h = await env.DB.prepare("SELECT tier, edition FROM heritage_orders WHERE code = ?").bind(o.code).first();
  const what = h ? `${tierName(h.tier)}${h.edition ? ` · ${EDITIONS.get(h.edition)?.name || h.edition}` : ""}` : "?";
  if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.payment({
    site: "vnlogos.com", eventId: `sepay-${id}`, provider: "sepay", customer: o.code, amount, currency: "VND",
    meta: { product: "heritage", tier: h?.tier || null, edition: h?.edition || null },
  }).catch((e) => console.error("minkview", e)));
  if (o.status !== "pending") return;
  const link = `${SITE}${o.lang === "en" ? "" : "/vi"}/di-san/pay/?code=${o.code}&t=${o.token}`;

  if (o.paid < o.amount) {
    ctx.waitUntil(mail(env, {
      to: env.NOTIFY_EMAIL,
      subject: `vnlogos: Di sản ${o.code} mới nhận ${vnd(o.paid)} / ${vnd(o.amount)}`,
      text: `Đơn Di sản ${o.code} (${what}) nhận thiếu: ${vnd(o.paid)} trên ${vnd(o.amount)}. Chuyển thêm phần còn lại với cùng nội dung ${o.code} là đủ.`,
    }));
    return;
  }

  // The webhook has already marked the order paid, in the same transaction that added this transfer.
  ctx.waitUntil(mail(env, {
    to: env.NOTIFY_EMAIL,
    subject: `vnlogos: Di sản ${o.code} đã thanh toán ${vnd(o.paid)}, ${what}`,
    text: `Đơn Di sản ${o.code}: ${what}, đã nhận ${vnd(o.paid)} (${o.lang === "en" ? "tiếng Anh" : "tiếng Việt"}).\nNgười mua tải file ngay trên trang đơn: ${link}`,
  }));
}
