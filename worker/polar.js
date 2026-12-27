// Paying an order on Polar (card, Apple Pay, Google Pay…) instead of by VietQR. The order is the same
// one either way, made by its own page (/heritage/pay/, /sponsor/pay/); only how it gets paid differs.
//
//   GET  /api/order/methods   which kinds of order Polar can be picked for, read by the pay pages
//   POST /api/order/polar     {code, t}: a Polar checkout for that unpaid order; the page goes to its `url`
//   POST /hooks/polar         Polar's webhook, event order.paid: the order is marked paid by itself
//
// The checkout carries the order's code as metadata, and its price is set here from the order (VND, and
// USD for buyers Polar charges in dollars), never by the browser. Two things confirm it, whichever
// comes first: the webhook, and the order page itself, which comes back from Polar with the checkout's
// id and has the Worker ask Polar about it (settle()). orders.polar keeps the id of the checkout that
// paid, so the same payment told twice counts once and a second payment is mailed to the owner.
//
// Secrets (worker/README.md, "Polar"): POLAR_TOKEN, POLAR_WEBHOOK_SECRET, and one product id per kind,
// POLAR_PRODUCT_HERITAGE and POLAR_PRODUCT_SPONSOR. A kind without its product stays VietQR only.
// Both are set since 26/12/2026; deleting one closes Polar for that kind alone. Commissions are human
// services, which Polar does not take, so they have no product.

import heritagePay from "../web/src/content/heritage-pay.json";
import offer from "../web/src/content/sponsor-offer.json";
import { giftOf } from "./gifts.js";
import { linesOf } from "./heritage.js";
import { SITE, enc, fail, json, mail, same, sameSite, vnd } from "./orders.js";
import { confirmPaid, giftEnded } from "./sponsor.js";

const API = "https://api.polar.sh";
/** The version this file was written against; the webhook on Polar is set to the same one. */
const VERSION = "2026-10";
const CODE = /^[A-Z]{2,5}\d{6}$/;
const TOKEN = /^[0-9a-f]{32}$/;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
/** A webhook signed longer ago than this is refused, so an old one can't be played back. */
const MAX_AGE_S = 5 * 60;

const productOf = (env, kind) => (kind === "heritage" ? env.POLAR_PRODUCT_HERITAGE : kind === "sponsor" ? env.POLAR_PRODUCT_SPONSOR : "") || "";
/** Whether an order of this kind can be paid on Polar on this server. */
export const polarOn = (env, kind) => Boolean(env.POLAR_TOKEN && productOf(env, kind));

export async function polarRoutes(req, env, ctx, url) {
  if (url.pathname === "/api/order/methods") return json({ polar: { heritage: polarOn(env, "heritage"), sponsor: polarOn(env, "sponsor") } });
  if (!env.DB) return fail(503, "Orders are not set up on this server yet.");
  if (req.method !== "POST") return fail(405, "POST only");
  try {
    if (url.pathname === "/hooks/polar") return await webhook(req, env, ctx);
    if (url.pathname === "/api/order/polar") {
      if (!sameSite(req, env, url)) return fail(403, "Wrong origin");
      return await checkout(req, env, url);
    }
  } catch (e) {
    console.error("polar", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
  return fail(404, "Not found");
}

const polar = (env, path, init = {}) =>
  fetch(`${env.POLAR_API || API}${path}`, {
    ...init, signal: AbortSignal.timeout(10_000),
    headers: { authorization: `Bearer ${env.POLAR_TOKEN}`, "polar-version": VERSION, "content-type": "application/json", accept: "application/json" },
  });

/** The order's price in both currencies, in each one's smallest unit (the đồng has none smaller). */
async function priceOf(env, o) {
  const usd = (o.kind || "sponsor") === "heritage"
    ? (await linesOf(env, o)).reduce((n, l) => n + (heritagePay.usd[l.tier] ?? NaN), 0)
    : (giftOf(o.promo) ?? offer.card).usd;
  return { vnd: o.amount, usd: Math.round(usd * 100) };
}

const orderBy = (env, code) =>
  env.DB.prepare("SELECT o.*, h.tier, h.edition FROM orders o LEFT JOIN heritage_orders h ON h.code = o.code WHERE o.code = ?").bind(code).first();

async function checkout(req, env, url) {
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ORDER_LIMIT && !(await env.ORDER_LIMIT.limit({ key: ip })).success) return fail(429, "Too many orders at once. Try again in a minute.");
  const body = await req.json().catch(() => null);
  const code = String(body?.code || "").toUpperCase(), token = String(body?.t || "");
  const o = CODE.test(code) && TOKEN.test(token) ? await orderBy(env, code) : null;
  if (!o || !(await same(o.token, token))) return fail(404, "No such order");
  if (o.status !== "pending") return fail(409, "paid");
  const kind = o.kind || "sponsor";
  if (!polarOn(env, kind)) return fail(409, "unavailable");
  if (kind === "sponsor" && giftEnded(o)) return fail(409, "ended");

  const product = productOf(env, kind);
  const price = await priceOf(env, o);
  // AUTH_ORIGIN is set only in `wrangler dev`, to the site's own dev server (worker/auth.js).
  const page = `${env.AUTH_ORIGIN || url.origin}${o.lang === "en" ? "" : "/vi"}/order/?code=${o.code}&t=${o.token}&pay=polar`;
  const res = await polar(env, "/v1/checkouts/", {
    method: "POST",
    body: JSON.stringify({
      products: [product],
      prices: { [product]: Object.entries(price).map(([price_currency, price_amount]) => ({ amount_type: "fixed", price_amount, price_currency })) },
      metadata: { code: o.code },
      customer_name: o.name || undefined, customer_email: o.email || undefined,
      allow_discount_codes: false,
      success_url: `${page}&checkout_id={CHECKOUT_ID}`,
      return_url: page,
    }),
  });
  const data = await res.json().catch(() => null);
  // The stand-in of scripts/polar-dev.mjs is plain http; POLAR_API is only ever set in development.
  const web = env.POLAR_API ? /^https?:\/\// : /^https:\/\//;
  if (!res.ok || !web.test(data?.url || "")) {
    console.error("polar checkout", res.status, JSON.stringify(data)?.slice(0, 500));
    return fail(502, "polar");
  }
  return json({ url: data.url });
}

/**
 * Marks the order a Polar payment names as paid. `p` is a paid Polar order or a succeeded checkout:
 * both carry metadata, product_id, currency and total_amount. Anything that doesn't add up is mailed to
 * the owner, who has the money and must decide, and the order stays unpaid. Only the webhook (`hook`)
 * sends that mail: it comes once, while the page asks every few seconds.
 */
async function take(req, env, ctx, p, checkoutId, hook = false) {
  const code = String(p.metadata?.code || "");
  if (!CODE.test(code) || !checkoutId) return; // one of the old checkout links, not an order made here
  const tell = (subject, text) => ctx.waitUntil(mail(env, {
    to: env.NOTIFY_EMAIL, subject: `vnlogos: ${subject}`,
    text: `${text}\n\nCheckout Polar: ${checkoutId}\n${SITE}/stats/orders/?q=${code}`,
  }));
  const o = await orderBy(env, code);
  if (!o) return hook && tell(`Polar thu tiền cho đơn lạ ${code}`, `Không có đơn ${code}. Xem lại và hoàn tiền trên Polar.`);
  if (o.polar === checkoutId) return;
  const currency = String(p.currency || "").toLowerCase();
  const due = (await priceOf(env, o))[currency];
  // Tax may be added on top of the price, so more than the price is fine and less is not.
  if (p.product_id !== productOf(env, o.kind || "sponsor") || !(p.total_amount >= due)) {
    return hook && tell(`Polar thu sai cho đơn ${code}`, `Đơn ${code} cần ${vnd(o.amount)}, Polar báo ${p.total_amount} ${currency} (đơn vị nhỏ nhất). Đơn chưa được xác nhận.`);
  }
  const done = await confirmPaid(req, env, ctx, code, checkoutId);
  if (!done) {
    // Paid already: by this same checkout a moment ago (webhook and page at once), or a second time.
    const again = await orderBy(env, code);
    if (hook && again?.polar !== checkoutId) tell(`đơn ${code} bị trả hai lần`, `Đơn ${code} đã được trả trước đó, giờ Polar thu thêm một lần. Hoàn tiền lần này trên Polar.`);
    return;
  }
  const words = {
    lapsed: "Ưu đãi đã hết hạn 72 giờ: thẻ chạy số ngày thường.",
    over: "Đã hết chỗ khi khoản này tới: hoàn tiền hoặc xếp chỗ kế tiếp.",
    "renew-dead": "Đơn gia hạn cho một thẻ không còn chạy: hoàn tiền hoặc liên hệ người mua.",
  };
  tell(`Polar đã thu đơn ${code} · ${vnd(o.amount)} · ${o.name}`, [`Đơn đã tự xác nhận.`, `${o.name}\n${o.email}`, ...done.notes.map((n) => words[n] || n)].join("\n\n"));
}

/** The order page is back from Polar with this checkout: take its payment if it went through. Returns the checkout's status, or null when Polar didn't say. */
export async function settle(req, env, ctx, code, checkoutId) {
  if (!env.POLAR_TOKEN || !UUID.test(checkoutId || "")) return null;
  const res = await polar(env, `/v1/checkouts/${checkoutId}`).catch(() => null);
  if (res?.status === 404) return "missing";
  const c = res?.ok ? await res.json().catch(() => null) : null;
  if (!c) return null;
  if (c.metadata?.code !== code) return "missing"; // another order's checkout
  if (c.status === "succeeded") await take(req, env, ctx, c, c.id);
  return c.status;
}

async function webhook(req, env, ctx) {
  if (!env.POLAR_WEBHOOK_SECRET) return fail(503, "Not set up");
  const raw = await req.text();
  if (!(await signed(req, env.POLAR_WEBHOOK_SECRET, raw))) return fail(403, "Bad signature");
  let event;
  try { event = JSON.parse(raw); } catch { return fail(400, "Expected JSON"); }
  // An error in here answers 500, and Polar sends the event again.
  if (event?.type === "order.paid" && event.data) await take(req, env, ctx, event.data, event.data.checkout_id, true);
  return json({ ok: true });
}

/** Standard Webhooks: HMAC-SHA256 of "id.timestamp.body", the key being the base64 after "whsec_". */
async function signed(req, secret, raw) {
  const id = req.headers.get("webhook-id"), at = req.headers.get("webhook-timestamp");
  if (!id || !/^\d+$/.test(at || "") || Math.abs(Date.now() / 1000 - Number(at)) > MAX_AGE_S) return false;
  const bytes = Uint8Array.from(atob(secret.replace(/^whsec_/, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("raw", bytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`${id}.${at}.${raw}`)))));
  for (const s of (req.headers.get("webhook-signature") || "").split(" ")) {
    if (s.startsWith("v1,") && (await same(s.slice(3), mac))) return true;
  }
  return false;
}
