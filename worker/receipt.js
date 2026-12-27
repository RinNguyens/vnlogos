// The order page (/order/?code=…&t=…, web/src/routes/{-$lang}/order.tsx): one page for every order sold
// by VietQR, whatever it is for. While unpaid it is the checkout (what is bought, the price, the QR and
// the bank details); once the owner confirms the transfer on /stats/orders/, it is the receipt, with
// the way on to what was bought (the card form, the downloads, Rin's reply to the brief).
//
//   GET /api/order?code=…&t=…   the order, for the holder of its token, polled while it is unpaid
//       &checkout=<id>          back from Polar: asks Polar whether that checkout went through (worker/polar.js)
//
// The token is the only key, as on each kind's own page (worker/sponsor.js, commission.js,
// heritage.js). A renewal shares its card's token, so it opens the same way. The buyer's email comes
// back half hidden: the link may be passed around, the address need not be. To a signed-in visitor,
// `account` says whether the order is in their account ("mine"), in nobody's ("none", so the page offers
// to keep it there: POST /api/account/claim) or in someone else's ("other").

import commission from "../web/src/content/commission.json";
import offer from "../web/src/content/sponsor-offer.json";
import heritagePay from "../web/src/content/heritage-pay.json";
import { currentUser } from "./auth.js";
import { EDITIONS, linesOf } from "./heritage.js";
import { polarOn, settle } from "./polar.js";
import { BANK, fail, json, qrUrl, same } from "./orders.js";
import { sponsorTerms } from "./sponsor.js";

const CODE = new RegExp(`^(${[offer.prefix, commission.prefix, heritagePay.prefix].join("|")})\\d{6}$`);
const TOKEN = /^[0-9a-f]{32}$/;

export async function receiptRoutes(req, env, ctx, url) {
  if (!env.DB) return fail(503, "Orders are not set up on this server yet.");
  if (req.method !== "GET" && req.method !== "HEAD") return fail(405, "GET only");
  try {
    const key = [url.searchParams.get("code"), url.searchParams.get("t")];
    let o = await byToken(env, ...key);
    if (!o) return fail(404, "No such order");
    let checkout = null;
    if (o.status === "pending" && url.searchParams.has("checkout")) {
      checkout = await settle(req, env, ctx, o.code, url.searchParams.get("checkout"));
      if (checkout === "succeeded") o = await byToken(env, ...key);
    }
    const out = view(o, o.kind === "heritage" ? await linesOf(env, o) : []);
    out.checkout = checkout;
    out.polar = polarOn(env, out.kind);
    const u = await currentUser(req, env);
    out.account = !u ? null : o.user_id === u.id ? "mine" : o.user_id ? "other" : "none";
    return json(out);
  } catch (e) {
    console.error("receipt", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
}

async function byToken(env, code, token) {
  code = String(code || "").trim().toUpperCase();
  if (!CODE.test(code) || !TOKEN.test(token || "")) return null;
  const o = await env.DB.prepare(`SELECT o.*, c.package, c.brief, c.refs, h.tier, h.edition, h.downloads,
      sp.name AS card, sp.status AS card_status, sp.from_day, sp.to_day
    FROM orders o
    LEFT JOIN commissions c ON c.code = o.code
    LEFT JOIN heritage_orders h ON h.code = o.code
    LEFT JOIN sponsors sp ON sp.code = COALESCE(o.renews, o.code)
    WHERE o.code = ?`).bind(code).first();
  return o && (await same(o.token, token)) ? o : null;
}

/** "mua@example.com" → "m••@example.com": enough for the buyer to know it is theirs. */
export function maskEmail(email) {
  const [local, host] = String(email || "").split("@");
  if (!local || !host) return "";
  return `${local.slice(0, local.length > 3 ? 2 : 1)}${"•".repeat(Math.min(6, Math.max(2, local.length - 2)))}@${host}`;
}

function view(o, lines) {
  const kind = o.kind || "sponsor";
  const out = {
    code: o.code, kind, status: o.status, amount: o.amount, paid: o.paid, lang: o.lang,
    created: o.created, paidAt: o.paid_at || null,
    // How it was paid, once it is.
    via: o.status !== "paid" ? null : o.polar ? "polar" : "vietqr",
    buyer: { name: o.name || "", email: maskEmail(o.email) },
    // The transfer: what the QR fills in. Kept on the receipt too, as where the money went.
    qr: qrUrl(o.code, o.amount), bank: BANK, content: o.code,
  };
  if (kind === "sponsor") {
    const { days, promo, lapsed, ended, promoUntil } = sponsorTerms(o);
    out.sponsor = {
      days, promo, lapsed, ended, promoUntil, renews: o.renews || null,
      card: o.card ? { name: o.card, status: o.card_status, from: o.from_day || null, to: o.to_day || null } : null,
    };
  } else if (kind === "commission") {
    out.commission = { package: o.package, days: o.days, brief: o.brief || "", refs: String(o.refs || "").split("\n").filter(Boolean) };
  } else if (kind === "heritage") {
    const name = (e) => (e ? EDITIONS.get(e)?.name || e : null);
    out.heritage = {
      tier: o.tier, edition: o.edition || null, editionName: name(o.edition), downloads: o.downloads || 0,
      items: lines.map((l) => ({ tier: l.tier, edition: l.edition ?? null, editionName: name(l.edition), price: l.price })),
    };
  }
  return out;
}
