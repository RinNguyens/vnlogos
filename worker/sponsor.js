// Sponsor cards bought by VietQR bank transfer, confirmed by the owner by hand, then set up by the buyer.
//
//   POST /api/sponsor/order       a new order: payment code, amount, the VietQR image (pages: /sponsor/pay/)
//   GET  /api/sponsor/status      an order and its card, for the holder of its token (polled while paying)
//   POST /api/sponsor/submit      the card's details and logo, after payment (page: /sponsor/done/)
//   POST /api/sponsor/renew       another 30 days for a card, as a new order with its own code and QR
//   POST /api/sponsor/off         the buyer takes their own card down
//   POST /api/sponsor/pick        one of the Di sản packs that come with a card (PACKS per card, final)
//   GET  /api/sponsor/pack        the zip of a picked pack, from the private R2 bucket
//   POST /api/sponsor/seen        the pages count cards on screen and clicks (sendBeacon, no cookies)
//   GET  /api/sponsors            the cards running today, read by every page with a sponsor slot
//   GET  /api/sponsors.svg        the same cards as one image, logos inside it, for the README
//   GET|POST /hooks/sponsor-off   the link in the owner's email that takes a card down
//
// Price, launch offer and gifts: web/src/content/sponsor-offer.json (the gifts: worker/gifts.js). Storage: D1 (binding DB, worker/schema.sql);
// uploaded logos go to the private R2 bucket under sponsor-uploads/, never served. Mail goes out
// through Email Sending (binding EMAIL) to NOTIFY_EMAIL only (the plan sends only to verified
// addresses, so the buyer gets no receipt: the page tells them to keep its link); without the binding the
// rest still works. Orders can also be paid on Polar where it is switched on (worker/polar.js), sponsor
// cards included since 26/12/2026.
//
// Everything after payment hangs on the order's code and token, the manage link /sponsor/done/ keeps:
// the card, its counts, renewals (orders with `renews` set to the first code, sharing its token, which
// add days to the same card and never hold a slot of their own) and the packs.
//
// Nothing watches the bank account. Every order page asks the buyer's name and email, the owner is
// mailed the new order, sees the transfer arrive in the bank app, and presses "Đã nhận tiền" on
// /stats/orders/ (worker/orders-admin.js). That calls confirmPaid() here, for every kind of order:
// sponsor cards, hand-drawn sets from /commission/ (kind 'commission', handed to worker/commission.js) and
// Di sản packs from /heritage/pay/ (kind 'heritage', worker/heritage.js). The pages ask every few
// seconds and move on once it is paid. Helpers they share: worker/orders.js.

import offer from "../web/src/content/sponsor-offer.json";
import own from "../web/src/content/sponsors.json";
import { currentUser } from "./auth.js";
import { commissionPaid } from "./commission.js";
import { EDITIONS, packKey } from "./heritage.js";
import { GIFTS, giftOf, runningGifts } from "./gifts.js";
import { siteAsset } from "./tech-files.js";
import { EMAIL, NO_STORE, SITE, addDays, buyer, clean, enc, esc, fail, hex, json, mail, newCode, newOrderMail, newToken, now, qrUrl, same, sameSite, today, visitorMeta } from "./orders.js";

export { visitorMeta }; // index.js counts pages with it

const CODE = new RegExp(`${offer.prefix}\\s?(\\d{6})`, "i");
const MAX_UPLOAD = 5 * 1024 * 1024;
const UPLOAD_TYPES = { "image/svg+xml": "svg", "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "application/pdf": "pdf" };

/** Di sản packs a card comes with, picked by the sponsor on the manage page (Personal licence). */
export const PACKS = offer.card.packs ?? 3;
/** At most this far ahead a card can be paid for, so a slot is not held for years. */
const AHEAD_DAYS = 366;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|node-fetch/i;

const promoOn = (code, day) =>
  offer.promo && code && code.trim().toUpperCase() === offer.promo.code && offer.promo.from <= day && day <= offer.promo.to;

export async function sponsorRoutes(req, env, ctx, url) {
  const p = url.pathname;
  if (!env.DB) return fail(503, "Sponsor cards are not set up on this server yet.");
  try {
    if (p === "/hooks/sponsor-off") return await turnOff(req, env, url);
    if (p === "/api/sponsors") return await running(env, ctx, url);
    if (p === "/api/sponsors.svg") return await runningSvg(env, ctx, url);
    if (p === "/api/sponsor/status") return await status(env, url);
    if (p === "/api/sponsor/pack") return await packZip(req, env, ctx, url);
    const posts = { order, submit, renew, off: buyerOff, pick, seen };
    const name = p.startsWith("/api/sponsor/") ? p.slice(13) : "";
    if (Object.hasOwn(posts, name)) {
      if (req.method !== "POST") return fail(405, "POST only");
      if (!sameSite(req, env, url)) return fail(403, "Wrong origin");
      return await posts[name](req, env, ctx, url);
    }
  } catch (e) {
    console.error("sponsor", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
  return fail(404, "Not found");
}

// ---------- Orders ----------

/**
 * Slots that are held: cards live and not ended yet, cards waiting for their logo, and orders that
 * are paid but whose buyer has not filled in the card yet (no row in sponsors).
 */
async function slotsTaken(env) {
  const r = await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM sponsors WHERE status = 'waiting' OR (status = 'live' AND to_day >= ?)) +
      (SELECT COUNT(*) FROM orders o WHERE o.kind = 'sponsor' AND o.status = 'paid' AND o.renews IS NULL AND NOT EXISTS (SELECT 1 FROM sponsors s WHERE s.code = o.code)) AS n`).bind(today()).first();
  return r?.n ?? 0;
}

// A launch-offer order keeps its extra days only if it is paid within this long of being made: else a
// code taken on the offer's last day could be paid months later, offer and all. Paid later, it is a
// plain card of card.days (same price), and the owner is told.
// A gift order has a lower price, which cannot quietly change under a QR already saved: after the same
// hours it ends instead. The page stops offering to pay it and leads to a new order, and a transfer sent
// in time still gets what was ordered whenever the owner confirms it.
const PROMO_HOLD_MS = 72 * 3600e3;
const promoCutoff = () => new Date(Date.now() - PROMO_HOLD_MS).toISOString();
const heldTooLong = (o) => Boolean(o.promo) && o.status === "pending" && o.created < promoCutoff();
const promoLapsed = (o) => heldTooLong(o) && !giftOf(o.promo);
export const giftEnded = (o) => heldTooLong(o) && Boolean(giftOf(o.promo));

/**
 * What a sponsor order buys as it stands now, for the order page (worker/receipt.js): its days and
 * offer code (both back to a plain card once an unpaid offer has lapsed), and while it is unpaid with
 * the offer still on, until when it must be paid to keep it. `ended` is a gift order left unpaid too long.
 */
export function sponsorTerms(o) {
  const lapsed = promoLapsed(o);
  const promo = lapsed ? null : o.promo || null;
  return {
    days: lapsed ? offer.card.days : o.days, promo, lapsed, ended: giftEnded(o),
    promoUntil: promo && o.status === "pending" ? new Date(Date.parse(o.created) + PROMO_HOLD_MS).toISOString() : null,
  };
}

const publicOrder = (o) => {
  const lapsed = promoLapsed(o);
  return {
    code: o.code, amount: o.amount, days: lapsed ? offer.card.days : o.days, promo: lapsed ? null : o.promo, status: o.status, paid: o.paid, renews: o.renews || null,
    qr: qrUrl(o.code, o.amount), bank: offer.bank, content: o.code,
  };
};

async function order(req, env, ctx) {
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ORDER_LIMIT && !(await env.ORDER_LIMIT.limit({ key: ip })).success) return fail(429, "Too many orders at once. Try again in a minute.");
  const body = await req.json().catch(() => ({}));
  const who = buyer(body);
  if (who.error) return fail(400, who.error);
  if ((await slotsTaken(env)) >= offer.card.slots) return fail(409, "full");
  const day = today();
  const typed = String(body.promo || "").trim().toUpperCase();
  const gift = typed ? (await runningGifts(env, day)).find((g) => g.code === typed) : null;
  const promo = gift ? gift.code : promoOn(typed, day) ? offer.promo.code : null;
  if (body.promo && !promo) return fail(400, "promo");
  const { vnd: amount, days } = gift ?? { vnd: offer.card.vnd, days: promo ? offer.promo.days : offer.card.days };
  const lang = body.lang === "en" ? "en" : "vi";
  const token = newToken();
  for (let i = 0; i < 6; i++) {
    const code = newCode(offer.prefix);
    // Signed in (worker/auth.js): the order is kept in the buyer's account.
    const user = await currentUser(req, env);
    const r = await env.DB.prepare("INSERT OR IGNORE INTO orders (code, token, amount, days, promo, lang, created, name, email, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(code, token, amount, days, promo, lang, now(), who.name, who.email, user?.id ?? null).run();
    if (r.meta.changes) {
      // minkview: tie the order to the visit it came from (source, landing page), not to a person
      if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.identify("vnlogos.com", code, visitorMeta(req)).catch((e) => console.error("minkview", e)));
      ctx.waitUntil(newOrderMail(env, { code, amount, ...who }, `Thẻ tài trợ, ${days} ngày${promo ? `, mã ${promo}` : ""}`));
      return json({ ...publicOrder({ code, amount, days, promo, status: "pending", paid: 0 }), token });
    }
  }
  return fail(500, "Could not make a payment code. Try again.");
}

/** The order (and its card) for whoever holds the token. */
async function byToken(env, code, token) {
  if (!CODE.test(code || "") || !/^[0-9a-f]{32}$/.test(token || "")) return null;
  const o = await env.DB.prepare("SELECT * FROM orders WHERE code = ?").bind(code.toUpperCase()).first();
  return o && (o.kind ?? "sponsor") === "sponsor" && (await same(o.token, token)) ? o : null;
}

/** The card's first order (never a renewal), paid, for whoever holds the token; or null. */
async function firstOrder(env, code, token) {
  const o = await byToken(env, String(code || ""), String(token || ""));
  return o && !o.renews && o.status === "paid" ? o : null;
}

async function status(env, url) {
  const o = await byToken(env, url.searchParams.get("code"), url.searchParams.get("t"));
  if (!o) return fail(404, "No such order");
  if (o.renews) return json({ ...publicOrder(o), sponsor: null });
  const s = await env.DB.prepare("SELECT * FROM sponsors WHERE code = ?").bind(o.code).first();
  const out = { ...publicOrder(o), sponsor: s ? { ...publicCard(s), email: s.email, status: s.status, upload: Boolean(s.upload) } : null };
  if (o.status !== "paid") return json(out);
  const [picked, renewal] = await Promise.all([
    env.DB.prepare("SELECT edition, picked, downloads FROM sponsor_packs WHERE code = ? ORDER BY picked, rowid").bind(o.code).all(),
    env.DB.prepare("SELECT * FROM orders WHERE renews = ? AND status = 'pending' ORDER BY created DESC LIMIT 1").bind(o.code).first(),
  ]);
  out.packs = { limit: PACKS, picked: picked.results.map((r) => ({ id: r.edition, name: EDITIONS.get(r.edition)?.name || r.edition, downloads: r.downloads })) };
  out.renewal = renewal ? publicOrder(renewal) : null;
  out.renewed = (await env.DB.prepare("SELECT COUNT(*) AS n FROM orders WHERE renews = ? AND status = 'paid'").bind(o.code).first())?.n ?? 0;
  if (s) out.stats = await stats(env, s.id);
  return json(out);
}

/** The card's views and clicks: each of the last 30 days (oldest first, zeros filled in) and all time. */
async function stats(env, id) {
  const day = today(), first = addDays(day, -29);
  const [daily, all] = await Promise.all([
    env.DB.prepare("SELECT day, views, clicks FROM sponsor_stats WHERE id = ? AND day >= ?").bind(id, first).all(),
    env.DB.prepare("SELECT COALESCE(SUM(views), 0) AS views, COALESCE(SUM(clicks), 0) AS clicks FROM sponsor_stats WHERE id = ?").bind(id).first(),
  ]);
  const by = new Map(daily.results.map((r) => [r.day, r]));
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = addDays(first, i), r = by.get(d);
    return { d, views: r?.views ?? 0, clicks: r?.clicks ?? 0 };
  });
  return { days, views: all?.views ?? 0, clicks: all?.clicks ?? 0 };
}

// ---------- Paid (pressed by the owner on /stats/orders/) ----------

/**
 * The owner saw the transfer for `code` arrive and marks the order paid in full: once, whatever its
 * kind. A launch offer paid more than PROMO_HOLD_MS after the order was made becomes a plain card (same
 * price); a gift is always confirmed as it was ordered. Returns null when there is no such order or it was paid already; else the order and `notes`,
 * the things the owner must act on (orders-admin.js words them): "lapsed" (the offer's days were
 * dropped), "over" (paid when every slot or this month's places were taken), "renew-dead" (a renewal
 * for a card that no longer runs). `polar` is the id of the Polar checkout that paid it, when one did
 * (worker/polar.js) and nobody pressed anything.
 */
export async function confirmPaid(req, env, ctx, code, polar = null) {
  const before = await env.DB.prepare("SELECT * FROM orders WHERE code = ?").bind(code).first();
  if (!before || before.status !== "pending") return null;
  const at = now(), cutoff = promoCutoff();
  const kept = GIFTS.length ? ` AND promo NOT IN (${GIFTS.map(() => "?").join(", ")})` : "";
  const codes = GIFTS.map((g) => g.code);
  // One statement, so two presses at once pay it once: only the one that finds it pending gets a row.
  const o = await env.DB.prepare(`UPDATE orders SET status = 'paid', paid = amount, paid_at = ?, polar = ?,
      days = CASE WHEN promo IS NOT NULL AND created < ?${kept} THEN ? ELSE days END, promo = CASE WHEN created < ?${kept} THEN NULL ELSE promo END
    WHERE code = ? AND status = 'pending' RETURNING *`).bind(at, polar, cutoff, ...codes, offer.card.days, cutoff, ...codes, code).first();
  if (!o) return null;
  const notes = [];
  if (before.promo && !o.promo) notes.push("lapsed");
  const kind = o.kind || "sponsor";
  // minkview: revenue by source, once per order, in VND, for the order's code.
  if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.payment({
    site: "vnlogos.com", eventId: `${polar ? "polar" : "vietqr"}-${o.code}`, provider: polar ? "polar" : "vietqr", customer: o.code, amount: o.amount, currency: "VND",
    meta: kind === "sponsor" ? { months: Math.round(o.days / 30) || 1, promo: o.promo || null } : { product: kind },
  }).catch((e) => console.error("minkview", e)));
  // A Di sản order needs nothing more: the buyer's page, asking every few seconds, shows the downloads.
  if (kind === "commission") {
    if (await commissionPaid(req, env, ctx, o)) notes.push("over");
  } else if (kind === "sponsor" && o.renews) {
    notes.push(...(await renewed(req, env, o)));
  } else if (kind === "sponsor") {
    // The paid order holds a slot from now on, so the count pages show must be read again.
    ctx.waitUntil(dropCache(new URL(req.url).origin));
    // Two buyers can have a QR open for the last slot and both pay: the owner refunds or queues one.
    if ((await slotsTaken(env)) > offer.card.slots) notes.push("over");
  }
  return { order: o, notes };
}

// ---------- The card ----------

const publicCard = (s) => ({
  id: s.id, name: s.name, kind: "paid", url: s.url, logo: s.logo || "",
  // tagline is the Vietnamese line, tagline_en the English one; either stands in for the other.
  tagline: { en: s.tagline_en || s.tagline, vi: s.tagline || s.tagline_en || "" }, from: s.from_day || "", to: s.to_day || "",
});

/** A logo or icon from the library, as a path the site serves. Checked against the built site. */
const LIB = /^\/(logos|thumbs)\/[a-z0-9][a-z0-9/_.-]{0,120}\.(svg|png|webp)$/;

async function submit(req, env, ctx, url) {
  const form = await req.formData().catch(() => null);
  if (!form) return fail(400, "Expected a form");
  const o = await byToken(env, String(form.get("code") || ""), String(form.get("t") || ""));
  if (!o || o.renews) return fail(404, "No such order");
  if (o.status !== "paid") return fail(402, "unpaid");

  const name = clean(form.get("name"), 60);
  const site = clean(form.get("url"), 200);
  const tagline = clean(form.get("tagline"), 90);
  const taglineEn = clean(form.get("tagline_en"), 90);
  const email = clean(form.get("email"), 120);
  if (!name) return fail(400, "name");
  if (!/^https?:\/\/[^\s/$.?#][^\s]*$/i.test(site)) return fail(400, "url");
  if (!EMAIL.test(email)) return fail(400, "email");

  const old = await env.DB.prepare("SELECT * FROM sponsors WHERE code = ?").bind(o.code).first();
  if (old?.status === "off") return fail(403, "off");

  let logo = String(form.get("logo") || "");
  const file = form.get("file");
  let upload = old?.upload || null;
  let attachment = null;
  if (logo) {
    if (!LIB.test(logo) || logo.includes("..")) return fail(400, "logo");
    const r = await siteAsset(env, new URL(logo, url.origin));
    if (!r.ok) return fail(400, "logo");
  } else if (file && typeof file === "object" && file.size) {
    const ext = UPLOAD_TYPES[file.type];
    if (!ext) return fail(400, "filetype");
    if (file.size > MAX_UPLOAD) return fail(400, "filesize");
    if (!env.ART) return fail(503, "Uploads are not set up");
    const bytes = await file.arrayBuffer();
    upload = `sponsor-uploads/${o.code}/${Date.now()}.${ext}`;
    await env.ART.put(upload, bytes, { httpMetadata: { contentType: file.type }, customMetadata: { name: String(file.name || "").slice(0, 120) } });
    attachment = { content: bytes, filename: `${o.code}-${slug(name)}.${ext}`, type: file.type, disposition: "attachment" };
    // A card already up keeps its logo and dates while the new one is redrawn.
    logo = old?.status === "live" && old.logo ? old.logo : "";
  } else if (old?.logo) {
    logo = old.logo;
  } else if (upload) {
    // Waiting for the redraw of the file sent before: only the card's lines change, and it keeps waiting.
    logo = "";
  } else {
    return fail(400, "nologo");
  }

  // A library logo puts the card up now, for the order's days; an upload waits for the redraw.
  const day = today();
  const live = Boolean(logo);
  const from = live ? (old?.status === "live" ? old.from_day : day) : null;
  const to = live ? (old?.status === "live" ? old.to_day : addDays(day, o.days - 1)) : null;
  const id = old?.id || o.code.toLowerCase();
  await env.DB.prepare(`INSERT INTO sponsors (id, code, name, url, tagline, tagline_en, email, logo, upload, status, from_day, to_day, created, updated)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(code) DO UPDATE SET name = excluded.name, url = excluded.url, tagline = excluded.tagline, tagline_en = excluded.tagline_en, email = excluded.email,
        logo = excluded.logo, upload = excluded.upload, status = excluded.status, from_day = excluded.from_day, to_day = excluded.to_day, updated = excluded.updated`)
    .bind(id, o.code, name, site, tagline, taglineEn, email, logo || null, upload, live ? "live" : "waiting", from, to, old?.created || now(), now()).run();
  ctx.waitUntil(dropCache(url.origin));

  const manage = `${SITE}${o.lang === "en" ? "" : "/vi"}/sponsor/done/?code=${o.code}&t=${o.token}`;
  const sig = await sign(env, `off:${id}`);
  const off = sig ? `${SITE}/hooks/sponsor-off?id=${id}&sig=${sig}` : "(đặt ORDER_SECRET để có link tắt thẻ)";
  const what = live && attachment ? `Thẻ vẫn chạy với logo cũ (${from} → ${to}); người mua gửi logo mới, file đính kèm. Vẽ xong, thêm vào thư viện rồi báo họ mở link quản lý để chọn.`
    : live ? `Thẻ đã lên: ${from} → ${to}, logo ${SITE}${logo}`
    : !attachment ? `Người mua sửa thông tin thẻ; logo vẫn chờ vẽ lại từ file đã gửi trước (R2: ${upload}).`
    : "Chờ vẽ lại logo: file đính kèm. Vẽ xong, thêm vào thư viện rồi báo người mua mở lại link quản lý để chọn logo.";
  ctx.waitUntil(mail(env, {
    to: env.NOTIFY_EMAIL,
    replyTo: email,
    subject: `vnlogos: thẻ tài trợ ${name} (${o.code}) ${live ? "đã lên" : "chờ vẽ logo"}`,
    text: `${name}\n${site}\n${tagline}${taglineEn ? `\n${taglineEn}` : ""}\n${email}\n\n${what}\n\nTắt thẻ: ${off}\nLink quản lý của người mua: ${manage}`,
    attachments: attachment ? [attachment] : undefined,
  }));
  return json({ ok: true, status: live ? "live" : "waiting", card: publicCard({ id, name, url: site, logo, tagline, tagline_en: taglineEn, from_day: from, to_day: to }) });
}

/**
 * Cards running today, and the gifts running for the next sponsor (worker/gifts.js), cached at the edge for a minute. A card going up or off clears that cache,
 * and browsers are told to ask again each time, so a new card shows on the next page load.
 */
async function running(env, ctx, url) {
  const key = new Request(`${url.origin}/api/sponsors`);
  const fresh = (r) => { r = new Response(r.body, r); r.headers.set("cache-control", "no-cache"); return r; };
  const hit = await caches.default.match(key);
  if (hit) return fresh(hit);
  const day = today();
  const { results } = await env.DB.prepare("SELECT * FROM sponsors WHERE status = 'live' AND from_day <= ? AND to_day >= ? ORDER BY from_day")
    .bind(day, day).all();
  const res = new Response(JSON.stringify({ sponsors: results.map(publicCard), slots: offer.card.slots, taken: await slotsTaken(env), gifts: (await runningGifts(env, day)).map(({ id, from, to }) => ({ id, from, to })) }), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=60" },
  });
  ctx.waitUntil(caches.default.put(key, res.clone()));
  return fresh(res);
}

// The link in the owner's email. GET only shows a button, so mail scanners that open links
// can't take a card down; the POST does it.
async function turnOff(req, env, url) {
  const id = url.searchParams.get("id") || "", sig = url.searchParams.get("sig") || "";
  const good = await sign(env, `off:${id}`);
  if (!good) return page("ORDER_SECRET chưa đặt.", 503);
  if (!/^[a-z0-9]{3,20}$/.test(id) || !(await same(sig, good))) return page("Link không đúng.", 403);
  const s = await env.DB.prepare("SELECT name, status FROM sponsors WHERE id = ?").bind(id).first();
  if (!s) return page("Không có thẻ này.", 404);
  if (req.method === "POST") {
    await env.DB.prepare("UPDATE sponsors SET status = 'off', updated = ? WHERE id = ?").bind(now(), id).run();
    await dropCache(url.origin);
    return page(`Đã tắt thẻ của ${esc(s.name)}. Nó biến khỏi site trong vòng một phút.`);
  }
  if (s.status === "off") return page(`Thẻ của ${esc(s.name)} đã tắt.`);
  return page(`<p>Tắt thẻ tài trợ của <b>${esc(s.name)}</b>?</p><form method="post"><button>Tắt thẻ</button></form>`);
}

const page = (body, status = 200) =>
  new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>vnlogos</title><body style="font:16px system-ui;max-width:32em;margin:15vh auto;padding:0 1em">${body}`,
    { status, headers: { ...NO_STORE, "content-type": "text/html; charset=utf-8", "referrer-policy": "no-referrer" } });

// ---------- After payment: renewals, taking the card down, packs, counts ----------

/**
 * Another `card.days` for a card that is up (or has ended and can come back while a slot is free).
 * One unpaid renewal at a time: asking again hands back the same code and QR. It shares the first
 * order's token, so the manage page polls it the way /sponsor/pay/ polls a new order.
 */
async function renew(req, env, ctx) {
  const body = await req.json().catch(() => ({}));
  const o = await firstOrder(env, body.code, body.t);
  if (!o) return fail(404, "No such order");
  const s = await env.DB.prepare("SELECT * FROM sponsors WHERE code = ?").bind(o.code).first();
  if (!s) return fail(409, "nocard");
  if (s.status === "off") return fail(403, "off");
  if (s.status !== "live") return fail(409, "waiting");
  const day = today();
  if (s.to_day > addDays(day, AHEAD_DAYS - offer.card.days)) return fail(409, "ahead");
  const open = await env.DB.prepare("SELECT * FROM orders WHERE renews = ? AND status = 'pending' ORDER BY created DESC LIMIT 1").bind(o.code).first();
  if (open) return json(publicOrder(open));
  if (s.to_day < day && (await slotsTaken(env)) >= offer.card.slots) return fail(409, "full");
  for (let i = 0; i < 6; i++) {
    const code = newCode(offer.prefix);
    // A renewal goes in the account of the card's first order, else in the one signed in now.
    const owner = o.user_id ?? (await currentUser(req, env))?.id ?? null;
    const r = await env.DB.prepare("INSERT OR IGNORE INTO orders (code, token, amount, days, promo, lang, created, renews, name, email, user_id) VALUES (?, ?, ?, ?, NULL, ?, ?, ?, ?, ?, ?)")
      .bind(code, o.token, offer.card.vnd, offer.card.days, o.lang, now(), o.code, o.name || s.name, o.email || s.email, owner).run();
    if (!r.meta.changes) continue;
    ctx.waitUntil(newOrderMail(env, { code, amount: offer.card.vnd, name: o.name || s.name, email: o.email || s.email }, `Gia hạn thẻ tài trợ ${s.name} (${o.code}), ${offer.card.days} ngày`));
    return json(publicOrder({ code, amount: offer.card.vnd, days: offer.card.days, promo: null, status: "pending", paid: 0, renews: o.code }));
  }
  return fail(500, "Could not make a payment code. Try again.");
}

/**
 * A renewal was paid: its days go on the end of the card, or start today if the card had ended.
 * Returns the notes for the owner (see confirmPaid).
 */
async function renewed(req, env, o) {
  const s = await env.DB.prepare("SELECT * FROM sponsors WHERE code = ?").bind(o.renews).first();
  if (!s || s.status !== "live") return ["renew-dead"];
  const day = today(), running = s.to_day >= day;
  const from = running ? s.from_day : day;
  const to = addDays(running ? s.to_day : addDays(day, -1), o.days);
  await env.DB.prepare("UPDATE sponsors SET from_day = ?, to_day = ?, updated = ? WHERE code = ?").bind(from, to, now(), o.renews).run();
  await dropCache(new URL(req.url).origin);
  return !running && (await slotsTaken(env)) > offer.card.slots ? ["over"] : [];
}

/** The buyer takes their card down. Final, as the owner's link is: the slot frees at once. */
async function buyerOff(req, env, ctx, url) {
  const body = await req.json().catch(() => ({}));
  const o = await firstOrder(env, body.code, body.t);
  if (!o) return fail(404, "No such order");
  const s = await env.DB.prepare("SELECT * FROM sponsors WHERE code = ?").bind(o.code).first();
  if (!s) return fail(409, "nocard");
  if (s.status !== "off") {
    await env.DB.prepare("UPDATE sponsors SET status = 'off', updated = ? WHERE code = ?").bind(now(), o.code).run();
    await dropCache(url.origin);
    ctx.waitUntil(mail(env, { to: env.NOTIFY_EMAIL, subject: `vnlogos: ${s.name} tự gỡ thẻ (${o.code})`,
      text: `${s.name} đã tự gỡ thẻ tài trợ trên trang quản lý. Thẻ chạy ${s.from_day || "?"} → ${s.to_day || "?"}.` }));
  }
  return json({ ok: true, status: "off" });
}

/** One Di sản pack for the card, while it has fewer than PACKS. A pick is final. */
async function pick(req, env) {
  const body = await req.json().catch(() => ({}));
  const o = await firstOrder(env, body.code, body.t);
  if (!o) return fail(404, "No such order");
  const id = String(body.edition || "");
  if (!EDITIONS.has(id)) return fail(400, "edition");
  const s = await env.DB.prepare("SELECT status FROM sponsors WHERE code = ?").bind(o.code).first();
  if (s?.status === "off") return fail(403, "off");
  // One statement, so two picks at once cannot both squeeze past the limit.
  const r = await env.DB.prepare(`INSERT INTO sponsor_packs (code, edition, picked)
      SELECT ?, ?, ? WHERE (SELECT COUNT(*) FROM sponsor_packs WHERE code = ?) < ? ON CONFLICT(code, edition) DO NOTHING`)
    .bind(o.code, id, now(), o.code, PACKS).run();
  const { results } = await env.DB.prepare("SELECT edition FROM sponsor_packs WHERE code = ? ORDER BY picked, rowid").bind(o.code).all();
  const picked = results.map((x) => x.edition);
  if (!r.meta.changes && !picked.includes(id)) return fail(409, "packs-full", { picked });
  return json({ ok: true, picked });
}

/** The zip of a picked pack, straight from R2 (never cached: it is paid for). */
async function packZip(req, env, ctx, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return fail(405, "GET only");
  const o = await firstOrder(env, url.searchParams.get("code"), url.searchParams.get("t"));
  if (!o) return fail(404, "No such order");
  const id = url.searchParams.get("e") || "";
  if (!EDITIONS.has(id)) return fail(404, "Not found");
  const row = await env.DB.prepare("SELECT 1 FROM sponsor_packs WHERE code = ? AND edition = ?").bind(o.code, id).first();
  if (!row) return fail(403, "notpicked");
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ART_LIMIT && !(await env.ART_LIMIT.limit({ key: ip })).success) return fail(429, "Too many downloads at once. Try again in a minute.");
  const key = packKey(id);
  const obj = env.ART && (await env.ART.get(key));
  if (!obj) return fail(404, "missing");
  if (req.method === "GET") ctx.waitUntil(env.DB.prepare("UPDATE sponsor_packs SET downloads = downloads + 1 WHERE code = ? AND edition = ?").bind(o.code, id).run());
  return new Response(req.method === "HEAD" ? null : obj.body, {
    headers: { ...NO_STORE, "content-type": "application/zip", "content-disposition": `attachment; filename="${key.split("/").pop()}"`, ...(obj.size ? { "content-length": String(obj.size) } : {}) },
  });
}

/**
 * The pages report cards on screen (`v`, ids) and a click (`c`, one id), once per page view, by
 * sendBeacon. Only live cards bought here count; scripts and crawlers are left out. Nothing about
 * the visitor is stored. Always 204, so a page never waits on it.
 */
async function seen(req, env) {
  const done = new Response(null, { status: 204, headers: NO_STORE });
  if (BOT.test(req.headers.get("user-agent") || "")) return done;
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.SEEN_LIMIT && !(await env.SEEN_LIMIT.limit({ key: ip })).success) return done;
  let body = null;
  try { body = JSON.parse((await req.text()).slice(0, 2000)); } catch { return done; }
  const ok = (x) => typeof x === "string" && /^[a-z0-9]{3,20}$/.test(x);
  const views = [...new Set(Array.isArray(body?.v) ? body.v.filter(ok) : [])].slice(0, offer.card.slots);
  const click = ok(body?.c) ? body.c : null;
  const day = today();
  const add = (id, v, c) => env.DB.prepare(`INSERT INTO sponsor_stats (id, day, views, clicks)
      SELECT id, ?, ?, ? FROM sponsors WHERE id = ? AND status = 'live' AND from_day <= ? AND to_day >= ?
      ON CONFLICT(id, day) DO UPDATE SET views = views + excluded.views, clicks = clicks + excluded.clicks`).bind(day, v, c, id, day, day);
  const list = [...views.map((id) => add(id, 1, 0)), ...(click ? [add(click, 0, 1)] : [])];
  if (list.length) await env.DB.batch(list);
  return done;
}

/**
 * The running cards as one SVG, for the README on GitHub (which shows a picture, never a script):
 * each logo inlined as data, so the image needs nothing else. An empty slot invites the next one.
 * Cached at the edge for an hour; a card going up or off clears it.
 */
async function runningSvg(env, ctx, url) {
  const key = svgKey(url.origin);
  const hit = await caches.default.match(key);
  if (hit) return svgFresh(hit);
  const day = today();
  const { results } = await env.DB.prepare("SELECT * FROM sponsors WHERE status = 'live' AND from_day <= ? AND to_day >= ? ORDER BY from_day")
    .bind(day, day).all();
  const W = 132, H = 132, GAP = 12, PER = 5;
  // The same cards the site shows (web/src/components/site/sponsor-card.tsx): the ones set up by hand,
  // then the ones bought here, newest first.
  const hand = own.filter((s) => s.from <= day && day <= s.to);
  const cards = [...hand, ...results.filter((r) => !hand.some((h) => h.id === r.id)).map(publicCard)].sort((a, b) => b.from.localeCompare(a.from));
  const tiles = await Promise.all(cards.map(async (s) => ({ s, logo: s.logo ? await inline(env, url, s.logo) : "" })));
  const cells = [...tiles, ...(tiles.length < offer.card.slots ? [null] : [])];
  const cols = Math.min(PER, cells.length), rows = Math.ceil(cells.length / PER);
  const width = cols * W + (cols - 1) * GAP, height = rows * H + (rows - 1) * GAP;
  const font = `font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif"`;
  const body = cells.map((c, i) => {
    const x = (i % PER) * (W + GAP), y = Math.floor(i / PER) * (H + GAP);
    if (!c) return `<g transform="translate(${x} ${y})"><rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="#c9b27a" stroke-dasharray="5 4"/><text x="${W / 2}" y="${H / 2 - 4}" text-anchor="middle" ${font} font-size="13" fill="#8a7440">Your logo here</text><text x="${W / 2}" y="${H / 2 + 16}" text-anchor="middle" ${font} font-size="11" fill="#a08a55">vnlogos.com/sponsor</text></g>`;
    const name = c.s.name.length > 18 ? `${c.s.name.slice(0, 17)}…` : c.s.name;
    const img = c.logo ? `<image href="${c.logo}" x="${W / 2 - 32}" y="22" width="64" height="64" preserveAspectRatio="xMidYMid meet"/>` : "";
    return `<g transform="translate(${x} ${y})"><rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="#fffdf7" stroke="#d9c38c"/>${img}<text x="${W / 2}" y="${H - 20}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="#2b2418">${esc(name)}</text></g>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><title>vnlogos sponsors</title>${body}</svg>`;
  const res = new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=3600", "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:", "x-content-type-options": "nosniff" } });
  ctx.waitUntil(caches.default.put(key, res.clone()));
  return svgFresh(res);
}

// The picture sits in the edge cache for an hour under a key that changes with the hand-kept cards
// (sponsors.json), so a deploy that changes them shows at once. What leaves the Worker says ten
// minutes, written on a new Response: GitHub's image proxy follows it, and the cached copy's own
// header (which the zone's browser TTL stretches to hours) never reaches it.
const OWN_KEY = [...JSON.stringify(own)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7).toString(36);
const svgKey = (origin) => new Request(`${origin}/api/sponsors.svg?own=${OWN_KEY}`);
const svgFresh = (r) => { r = new Response(r.body, r); r.headers.set("cache-control", "public, max-age=600"); return r; };

/** A hand-kept sponsor's own logo file, under web/public/sponsor/logos/. */
const OWN_LOGO = /^\/sponsor\/logos\/[a-z0-9][a-z0-9_.-]{0,80}\.(svg|png|webp)$/;

/** A library logo, or a hand-kept sponsor's file, as a data: URL, or "" if the site does not have it. */
async function inline(env, url, path) {
  if (!(LIB.test(path) || OWN_LOGO.test(path)) || path.includes("..")) return "";
  const r = await siteAsset(env, new URL(path, url.origin)).catch(() => null);
  if (!r?.ok) return "";
  const bytes = new Uint8Array(await r.arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const type = { svg: "image/svg+xml", png: "image/png", webp: "image/webp" }[path.split(".").pop()];
  return `data:${type};base64,${btoa(bin)}`;
}

/** The cached card list and its picture, read again after any card changes. */
const dropCache = (origin) => Promise.all([caches.default.delete(new Request(`${origin}/api/sponsors`)), caches.default.delete(svgKey(origin))]);

// ---------- Helpers ----------

/** Signs the owner's take-down link with the secret ORDER_SECRET; null while it is not set. */
async function sign(env, text) {
  if (!env.ORDER_SECRET) return null;
  const k = await crypto.subtle.importKey("raw", enc.encode(`sponsor\n${env.ORDER_SECRET}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(text)))).slice(0, 32);
}

const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "logo";
