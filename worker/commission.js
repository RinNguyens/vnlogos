// Đặt vẽ riêng: a hand-drawn line-icon set or seal from Rin, ordered on /dat-ve/ and paid by VietQR.
//
//   GET  /api/commission/open     whether orders are taken now: open, places left this month, next opening
//   POST /api/commission/order    a new order: the brief, then a payment code, amount and VietQR (page: /dat-ve/pay/)
//   GET  /api/commission/status   an order, for the holder of its token (polled while paying)
//
// Payment comes in through the SePay webhook in worker/sponsor.js, which adds the transfer up and calls
// commissionPaid() here for orders of kind 'commission'. Packages, prices, the monthly cap and `open`:
// web/src/content/commission.json, read by the page too. While `open` is false every order is refused.
//
// What is kept (D1, worker/schema.sql): the order (code, token, amount, language, payment) and its brief
// (package, what to draw, up to five links, an email). No name, no address, no files: references are links.

import settings from "../web/src/content/commission.json";
import { BANK, EMAIL, SITE, clean, fail, json, mail, newCode, newToken, now, qrUrl, same, sameSite, visitorMeta, vnd } from "./orders.js";

export const COMMISSION_CODE = { prefix: settings.prefix, re: new RegExp(`${settings.prefix}\\s?(\\d{6})`, "i") };
const MAX_REFS = 5;
const BRIEF = { min: 10, max: 1200 };

export async function commissionRoutes(req, env, ctx, url) {
  const p = url.pathname;
  if (!env.DB) return fail(503, "Orders are not set up on this server yet.");
  try {
    if (p === "/api/commission/open") return json(await availability(env));
    if (p === "/api/commission/status") return await status(env, url);
    if (p === "/api/commission/order") {
      if (req.method !== "POST") return fail(405, "POST only");
      if (!sameSite(req, env, url)) return fail(403, "Wrong origin");
      return await order(req, env, ctx);
    }
  } catch (e) {
    console.error("commission", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
  return fail(404, "Not found");
}

// ---------- The monthly cap ----------

/** The first moment of this month and of the next, in Vietnam (UTC+7): [start as UTC ISO, next as YYYY-MM-DD]. */
function month() {
  const vn = new Date(Date.now() + 7 * 3600e3);
  const y = vn.getUTCFullYear(), m = vn.getUTCMonth();
  const start = new Date(Date.UTC(y, m, 1) - 7 * 3600e3).toISOString();
  const next = new Date(Date.UTC(y, m + 1, 1)).toISOString().slice(0, 10);
  return { start, next };
}

/** Orders paid since the 1st of this month (Vietnam time). Unpaid orders hold nothing. */
async function paidThisMonth(env) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM orders WHERE kind = 'commission' AND status = 'paid' AND paid_at >= ?")
    .bind(month().start).first();
  return r?.n ?? 0;
}

async function availability(env) {
  if (!settings.open) return { open: false, left: 0, perMonth: settings.perMonth, next: null };
  const left = Math.max(0, settings.perMonth - (await paidThisMonth(env)));
  return { open: true, left, perMonth: settings.perMonth, next: left ? null : month().next };
}

// ---------- Orders ----------

const publicOrder = (o, pkg) => ({
  code: o.code, amount: o.amount, days: o.days, package: pkg, status: o.status, paid: o.paid,
  qr: qrUrl(o.code, o.amount), bank: BANK, content: o.code,
});

/** Text with its lines kept: control characters other than newlines become spaces, three or more blank lines become one. */
const cleanText = (v, max) =>
  String(v ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, max);

/** Up to five http(s) links, one per line (or an array). null when any of them is not a link. */
function links(v) {
  const list = (Array.isArray(v) ? v : String(v ?? "").split(/\s+/)).map((x) => clean(x, 300)).filter(Boolean);
  if (list.length > MAX_REFS) return null;
  for (const l of list) {
    let u;
    try { u = new URL(l); } catch { return null; }
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  }
  return [...new Set(list)];
}

async function order(req, env, ctx) {
  if (!settings.open) return fail(403, "closed");
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ORDER_LIMIT && !(await env.ORDER_LIMIT.limit({ key: ip })).success) return fail(429, "Too many orders at once. Try again in a minute.");
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "Expected JSON");

  const pkg = settings.packages.find((x) => x.id === body.package);
  if (!pkg) return fail(400, "package");
  const brief = cleanText(body.brief, BRIEF.max);
  if (brief.length < BRIEF.min) return fail(400, "brief");
  const refs = links(body.refs);
  if (!refs) return fail(400, "refs");
  const email = clean(body.email, 120);
  if (!EMAIL.test(email)) return fail(400, "email");
  // The buyer says the name and pictures are theirs to use, and that this is not someone else's logo.
  if (body.agree !== true) return fail(400, "agree");

  const { left, next } = await availability(env);
  if (!left) return fail(409, "full", { next });

  const lang = body.lang === "en" ? "en" : "vi";
  const token = newToken();
  for (let i = 0; i < 6; i++) {
    const code = newCode(settings.prefix);
    const r = await env.DB.prepare("INSERT OR IGNORE INTO orders (code, token, amount, days, promo, lang, created, kind) VALUES (?, ?, ?, ?, NULL, ?, ?, 'commission')")
      .bind(code, token, pkg.vnd, pkg.days, lang, now()).run();
    if (!r.meta.changes) continue;
    await env.DB.prepare("INSERT INTO commissions (code, package, brief, refs, email, created) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(code, pkg.id, brief, refs.join("\n"), email, now()).run();
    // minkview: tie the order to the visit it came from (source, landing page), not to a person
    if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.identify("vnlogos.com", code, visitorMeta(req)).catch((e) => console.error("minkview", e)));
    return json({ ...publicOrder({ code, amount: pkg.vnd, days: pkg.days, status: "pending", paid: 0 }, pkg.id), token });
  }
  return fail(500, "Could not make a payment code. Try again.");
}

async function byToken(env, code, token) {
  if (!COMMISSION_CODE.re.test(code || "") || !/^[0-9a-f]{32}$/.test(token || "")) return null;
  const o = await env.DB.prepare("SELECT o.*, c.package FROM orders o JOIN commissions c ON c.code = o.code WHERE o.code = ? AND o.kind = 'commission'")
    .bind(code.toUpperCase()).first();
  return o && (await same(o.token, token)) ? o : null;
}

async function status(env, url) {
  const o = await byToken(env, url.searchParams.get("code"), url.searchParams.get("t"));
  if (!o) return fail(404, "No such order");
  return json(publicOrder(o, o.package));
}

// ---------- Paid (called by the SePay webhook in sponsor.js) ----------

const pkgName = (id) => settings.packages.find((x) => x.id === id)?.name.vi || id || "?";

/**
 * `o` is the order after this transfer was added to it, with its status from before (so "pending" and
 * paid in full means this transfer paid it); `id` is SePay's id for the transfer.
 */
export async function commissionPaid(req, env, ctx, o, id, amount) {
  const c = await env.DB.prepare("SELECT * FROM commissions WHERE code = ?").bind(o.code).first();
  if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.payment({
    site: "vnlogos.com", eventId: `sepay-${id}`, provider: "sepay", customer: o.code, amount, currency: "VND",
    meta: { product: "commission", package: c?.package || null },
  }).catch((e) => console.error("minkview", e)));
  if (o.status !== "pending") return;
  const link = `${SITE}${o.lang === "en" ? "" : "/vi"}/dat-ve/pay/?code=${o.code}&t=${o.token}`;

  if (o.paid < o.amount) {
    ctx.waitUntil(mail(env, {
      to: env.NOTIFY_EMAIL,
      subject: `vnlogos: đặt vẽ ${o.code} mới nhận ${vnd(o.paid)} / ${vnd(o.amount)}`,
      text: `Đơn đặt vẽ ${o.code} nhận thiếu: ${vnd(o.paid)} trên ${vnd(o.amount)}. Chuyển thêm phần còn lại với cùng nội dung ${o.code} là đủ.`,
    }));
    return;
  }

  // The webhook has already marked the order paid, in the same transaction that added this transfer.
  // Two buyers can pay for the last place of the month at once: the owner is told, to refund or move one.
  const over = (await paidThisMonth(env)) > settings.perMonth;
  const brief = c ? `${c.brief}\n\nLink tham khảo:\n${c.refs || "(không có)"}\n\nEmail: ${c.email}` : "(không tìm thấy brief)";
  ctx.waitUntil(mail(env, {
    to: env.NOTIFY_EMAIL,
    replyTo: c?.email,
    subject: `vnlogos: đặt vẽ ${o.code} đã thanh toán ${vnd(o.paid)}, ${pkgName(c?.package)}${over ? " (QUÁ SỐ SUẤT THÁNG)" : ""}`,
    text: `Đơn đặt vẽ ${o.code}: ${pkgName(c?.package)}, đã nhận ${vnd(o.paid)}. Hẹn giao trong ${o.days} ngày làm việc sau khi chốt brief.\n` +
      `Trả lời email này là tới người mua (${o.lang === "en" ? "tiếng Anh" : "tiếng Việt"}). Cần xác nhận brief trong ${settings.reviewDays} ngày làm việc, hoặc hoàn tiền nếu không nhận.\n\n` +
      `${brief}\n\nTrang đơn của người mua: ${link}` +
      (over ? `\n\nLưu ý: đơn này trả tiền khi ${settings.perMonth} suất của tháng đã đủ (hai người cùng mở mã QR). Hoàn tiền hoặc hẹn người mua sang tháng sau.` : ""),
  }));
  if (settings.buyerMail && c?.email) {
    const en = o.lang === "en";
    ctx.waitUntil(mail(env, {
      to: c.email,
      replyTo: env.NOTIFY_EMAIL,
      subject: en ? `vnlogos: payment received for ${o.code}` : `vnlogos: đã nhận thanh toán đơn ${o.code}`,
      text: en
        ? `Thanks. ${vnd(o.paid)} for ${o.code} has arrived.\n\nRin reads your brief and replies to this address within ${settings.reviewDays} working days, to confirm it or ask a question. If it can't be taken on, you get the whole amount back.\n\nYour order: ${link}`
        : `Cảm ơn bạn. Đơn ${o.code} đã nhận ${vnd(o.paid)}.\n\nRin đọc brief và trả lời qua địa chỉ này trong ${settings.reviewDays} ngày làm việc, để chốt hoặc hỏi thêm. Nếu không nhận vẽ được, bạn được hoàn lại toàn bộ.\n\nĐơn của bạn: ${link}`,
    }));
  }
}
