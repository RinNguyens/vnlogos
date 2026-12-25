// /stats/orders/: the owner's list of every order sold by VietQR (sponsor cards, hand-drawn sets, Di sản
// packs) with the buyer's name and email, behind the /stats/ sign-in (worker/index.js checks it before
// handing the request here). The page is a prerendered React shell (web/src/routes/stats_.orders.tsx,
// SenUI's Smart Table) filled from the JSON below. Nothing watches the bank account: when a transfer
// with an order's code shows up in the bank app, the owner presses "Đã nhận tiền" (one order, or the
// ones selected), and confirmPaid() in sponsor.js does what a payment does for that kind of order. The
// buyer's page, asking every few seconds, moves on. Orders paid on Polar are marked paid by themselves
// (worker/polar.js).
//
//   GET  /stats/orders/api              every order (up to 2,000, newest first), the bank account and a stamp
//   GET  /stats/orders/api?since=…      {"same":true} while the stamp has not moved: the page asks every
//                                       five seconds, and this reads the orders table alone, no joins
//   POST /stats/orders/api              {"action":"paid","codes":[…]}: mark up to 50 orders paid in full
//   GET  /stats/orders/?format=csv      the same list as a CSV file, to keep the customers elsewhere

import commission from "../web/src/content/commission.json";
import offer from "../web/src/content/sponsor-offer.json";
import { EDITIONS, tierName } from "./heritage.js";
import { confirmPaid } from "./sponsor.js";

const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" };
const CODE = /^[A-Z]{2,5}\d{6}$/;
const MAX_CODES = 50;

export async function ordersAdmin(req, env, ctx, url) {
  if (!env.DB) return out({ error: "No database (binding DB)" }, 503);
  if (url.pathname === "/stats/orders/") {
    if (url.searchParams.get("format") !== "csv") return out({ error: "Not found" }, 404);
    return new Response(csv(await list(env)), { headers: { ...PRIVATE, "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="vnlogos-orders.csv"' } });
  }
  if (req.method === "POST") return post(req, env, ctx, url);
  if (req.method !== "GET" && req.method !== "HEAD") return out({ error: "Method not allowed" }, 405);
  // Read before the list: an order made in between moves the next stamp, so it is never missed.
  const n = await env.DB.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(status = 'paid'), 0) AS paid, MAX(created) AS last FROM orders").first();
  const stamp = `${n.n}.${n.paid}.${n.last || ""}`;
  if (url.searchParams.get("since") === stamp) return out({ same: true });
  const rows = await list(env);
  return out({ stamp, bank: offer.bank, orders: rows.map(publicRow) });
}

const out = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...PRIVATE, "content-type": "application/json" } });

/** One order as the page shows it. */
const publicRow = (o) => ({
  code: o.code, kind: o.kind || "sponsor", what: what(o), amount: o.amount, status: o.status, lang: o.lang,
  name: o.name || "", email: o.email || "", created: o.created, paid_at: o.paid_at || null, via: o.status !== "paid" ? null : o.polar ? "polar" : "vietqr",
  card: o.card ? { name: o.card, url: o.card_url, status: o.card_status } : null,
  brief: o.brief || null, refs: o.refs || null, downloads: o.kind === "heritage" ? o.downloads || 0 : null,
  link: buyerLink(o),
});

async function post(req, env, ctx, url) {
  // Only the page itself. It is sent with no-referrer, so browsers may post with Origin: null;
  // Sec-Fetch-Site, which a page cannot set, says it came from the same origin. JSON only, so a form
  // on another site cannot send it without a preflight.
  const same = req.headers.get("origin") === url.origin || req.headers.get("sec-fetch-site") === "same-origin";
  if (!same) return out({ error: "Forbidden" }, 403);
  if (!/^application\/json\b/i.test(req.headers.get("content-type") || "")) return out({ error: "JSON only" }, 415);
  const body = await req.json().catch(() => null);
  const codes = Array.isArray(body?.codes) ? [...new Set(body.codes.map((c) => String(c).trim().toUpperCase()))] : [];
  if (body?.action !== "paid" || !codes.length || codes.length > MAX_CODES || !codes.every((c) => CODE.test(c))) return out({ error: "Unknown action" }, 400);
  const results = [];
  // One after another: each one reads the slots and this month's places the one before it left.
  for (const code of codes) {
    const done = await confirmPaid(req, env, ctx, code);
    results.push(done ? { code, ok: true, notes: done.notes } : { code, ok: false, notes: [] });
  }
  return out({ results });
}

/** The orders, newest first, with what was bought and the buyer. Orders from before the name and email were asked fall back to the email the card or brief has. */
async function list(env) {
  const { results } = await env.DB.prepare(`SELECT o.code, o.kind, o.amount, o.days, o.promo, o.lang, o.status, o.paid, o.created, o.paid_at, o.polar, o.renews, o.token,
      o.name, COALESCE(NULLIF(o.email, ''), c.email, sp.email, '') AS email,
      c.package, c.brief, c.refs, h.tier, h.edition, h.downloads,
      (SELECT GROUP_CONCAT(i.edition) FROM heritage_items i WHERE i.code = o.code) AS editions, sp.name AS card, sp.url AS card_url, sp.status AS card_status
    FROM orders o
    LEFT JOIN commissions c ON c.code = o.code
    LEFT JOIN heritage_orders h ON h.code = o.code
    LEFT JOIN sponsors sp ON sp.code = COALESCE(o.renews, o.code)
    ORDER BY o.created DESC LIMIT 2000`).all();
  return results;
}

/** What the order is for, in a few words. */
function what(o) {
  const kind = o.kind || "sponsor";
  if (kind === "commission") return commission.packages.find((p) => p.id === o.package)?.name.vi || o.package || "?";
  if (kind === "heritage") {
    const ids = o.editions ? String(o.editions).split(",") : o.edition ? [o.edition] : [];
    return `${tierName(o.tier)}${o.tier === "personal" && ids.length ? ` · ${ids.map((e) => EDITIONS.get(e)?.name || e).join(", ")}` : ""}`;
  }
  return `${o.renews ? `Gia hạn ${o.renews}` : "Thẻ"} · ${o.days} ngày${o.promo ? ` · ${o.promo}` : ""}`;
}

/** The buyer's order page (/order/), the same for every kind of order, renewals included. */
const buyerLink = (o) => `/${o.lang === "en" ? "" : "vi/"}order/?code=${o.code}&t=${o.token}`;

function csv(rows) {
  const cell = (v) => {
    const s = String(v ?? "");
    // A leading = + - @ would run as a formula in a spreadsheet.
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  const head = ["code", "kind", "what", "amount", "status", "name", "email", "lang", "created", "paid_at", "via", "card", "card_url", "brief", "refs"];
  const lines = rows.map((o) => [o.code, o.kind, what(o), o.amount, o.status, o.name, o.email, o.lang, o.created, o.paid_at, o.status !== "paid" ? "" : o.polar ? "polar" : "vietqr", o.card, o.card_url, o.brief, o.refs].map(cell).join(","));
  return `\ufeff${[head.join(","), ...lines].join("\r\n")}\r\n`;
}
