// Sponsor cards bought by VietQR bank transfer and confirmed by SePay, then set up by the buyer.
//
//   POST /api/sponsor/order       a new order: payment code, amount, the VietQR image (pages: /sponsor/pay/)
//   GET  /api/sponsor/status      an order and its card, for the holder of its token (polled while paying)
//   POST /api/sponsor/submit      the card's details and logo, after payment (page: /sponsor/done/)
//   GET  /api/sponsors            the cards running today, read by every page with a sponsor slot
//   POST /hooks/sepay-payment     SePay: a transfer came in (signed with SEPAY_API_KEY, HMAC-SHA256 or API Key)
//   GET|POST /hooks/sponsor-off   the link in the owner's email that takes a card down
//
// Price and launch offer: web/src/content/sponsor-offer.json. Storage: D1 (binding DB, worker/schema.sql);
// uploaded logos go to the private R2 bucket under sponsor-uploads/, never served. Mail goes out
// through Email Sending (binding EMAIL) to NOTIFY_EMAIL only (the plan sends only to verified
// addresses, so the buyer gets no receipt: the page tells them to keep its link); without the binding the
// rest still works. Polar is not used: its policy forbids selling sponsorship.

import offer from "../web/src/content/sponsor-offer.json";

const ORIGINS = new Set(["https://vnlogos.com", "https://www.vnlogos.com"]);
const SITE = "https://vnlogos.com";
const CODE = new RegExp(`${offer.prefix}\\s?(\\d{6})`, "i");
const MAX_UPLOAD = 5 * 1024 * 1024;
const UPLOAD_TYPES = { "image/svg+xml": "svg", "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "application/pdf": "pdf" };
const enc = new TextEncoder();

const NO_STORE = { "cache-control": "no-store", "x-robots-tag": "noindex" };
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { ...NO_STORE, "content-type": "application/json", ...headers } });
const fail = (status, error, extra = {}) => json({ error, ...extra }, status);

/** The day in Vietnam (UTC+7) as YYYY-MM-DD: cards start and end on Vietnamese dates. */
const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const addDays = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const now = () => new Date().toISOString();
const promoOn = (code, day) =>
  offer.promo && code && code.trim().toUpperCase() === offer.promo.code && offer.promo.from <= day && day <= offer.promo.to;

export async function sponsorRoutes(req, env, ctx, url) {
  const p = url.pathname;
  if (!env.DB) return fail(503, "Sponsor cards are not set up on this server yet.");
  try {
    if (p === "/hooks/sepay-payment") return await sepay(req, env, ctx);
    if (p === "/hooks/sponsor-off") return await turnOff(req, env, url);
    if (p === "/api/sponsors") return await running(env, ctx, url);
    if (p === "/api/sponsor/status") return await status(env, url);
    if (p === "/api/sponsor/order" || p === "/api/sponsor/submit") {
      if (req.method !== "POST") return fail(405, "POST only");
      if (!sameSite(req, env, url)) return fail(403, "Wrong origin");
      return p === "/api/sponsor/order" ? await order(req, env, ctx) : await submit(req, env, ctx, url);
    }
  } catch (e) {
    console.error("sponsor", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
  return fail(404, "Not found");
}

function sameSite(req, env, url) {
  const o = req.headers.get("origin") || "";
  if (o === url.origin || ORIGINS.has(o)) return true;
  return env.SPONSOR_DEV === "1" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}

/** What minkview needs to tell visits apart and place them; it hashes ip and ua and drops them. */
export function visitorMeta(req) {
  return {
    ip: req.headers.get("cf-connecting-ip") || "",
    ua: req.headers.get("user-agent") || "",
    cc: req.cf?.country || "", region: req.cf?.region || "", city: req.cf?.city || "",
    lat: req.cf?.latitude || "", lng: req.cf?.longitude || "", // city level, rounded by minkview, for its map
  };
}

// ---------- Orders ----------

/**
 * Slots that are held: cards live and not ended yet, cards waiting for their logo, and orders that
 * are paid but whose buyer has not filled in the card yet (no row in sponsors).
 */
async function slotsTaken(env) {
  const r = await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM sponsors WHERE status = 'waiting' OR (status = 'live' AND to_day >= ?)) +
      (SELECT COUNT(*) FROM orders o WHERE o.status = 'paid' AND NOT EXISTS (SELECT 1 FROM sponsors s WHERE s.code = o.code)) AS n`).bind(today()).first();
  return r?.n ?? 0;
}

const qrUrl = (code, amount) => {
  const q = new URLSearchParams({ acc: offer.bank.account, bank: offer.bank.bin, amount: String(amount), des: code, template: "compact" });
  return `https://qr.sepay.vn/img?${q}`;
};

const publicOrder = (o) => ({
  code: o.code, amount: o.amount, days: o.days, promo: o.promo, status: o.status, paid: o.paid,
  qr: qrUrl(o.code, o.amount), bank: offer.bank, content: o.code,
});

async function order(req, env, ctx) {
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.ORDER_LIMIT && !(await env.ORDER_LIMIT.limit({ key: ip })).success) return fail(429, "Too many orders at once. Try again in a minute.");
  const body = await req.json().catch(() => ({}));
  if ((await slotsTaken(env)) >= offer.card.slots) return fail(409, "full");
  const day = today();
  const promo = promoOn(String(body.promo || ""), day) ? offer.promo.code : null;
  if (body.promo && !promo) return fail(400, "promo");
  const days = promo ? offer.promo.days : offer.card.days;
  const lang = body.lang === "en" ? "en" : "vi";
  const token = hex(crypto.getRandomValues(new Uint8Array(16)));
  for (let i = 0; i < 6; i++) {
    const code = offer.prefix + String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
    const r = await env.DB.prepare("INSERT OR IGNORE INTO orders (code, token, amount, days, promo, lang, created) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(code, token, offer.card.vnd, days, promo, lang, now()).run();
    if (r.meta.changes) {
      // minkview: tie the order to the visit it came from (source, landing page), not to a person
      if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.identify("vnlogos.com", code, visitorMeta(req)).catch((e) => console.error("minkview", e)));
      return json({ ...publicOrder({ code, amount: offer.card.vnd, days, promo, status: "pending", paid: 0 }), token });
    }
  }
  return fail(500, "Could not make a payment code. Try again.");
}

/** The order (and its card) for whoever holds the token. */
async function byToken(env, code, token) {
  if (!CODE.test(code || "") || !/^[0-9a-f]{32}$/.test(token || "")) return null;
  const o = await env.DB.prepare("SELECT * FROM orders WHERE code = ?").bind(code.toUpperCase()).first();
  return o && (await same(o.token, token)) ? o : null;
}

async function status(env, url) {
  const o = await byToken(env, url.searchParams.get("code"), url.searchParams.get("t"));
  if (!o) return fail(404, "No such order");
  const s = await env.DB.prepare("SELECT * FROM sponsors WHERE code = ?").bind(o.code).first();
  return json({ ...publicOrder(o), sponsor: s ? { ...publicCard(s), email: s.email, status: s.status, upload: Boolean(s.upload) } : null });
}

// ---------- SePay ----------
// SePay posts every incoming transfer on the watched account. A transfer counts toward an order when
// its content carries the order's code; transfers add up, and the order is paid once they reach its
// amount. The reply must be 200 with {"success": true}, or SePay logs a failure.

// The webhook proves it is SePay in one of two ways, whichever the webhook is set to; the secret is
// SEPAY_API_KEY either way.
//   HMAC-SHA256: X-SePay-Signature = "sha256=" + hex(HMAC(secret, `${X-SePay-Timestamp}.${raw body}`)),
//                with the timestamp at most 5 minutes off.
//   API Key:     Authorization: Apikey <secret>
async function sepayAuthentic(req, env, raw) {
  const sig = req.headers.get("x-sepay-signature");
  if (sig) {
    const ts = Number(req.headers.get("x-sepay-timestamp"));
    if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) return false;
    const key = await crypto.subtle.importKey("raw", enc.encode(env.SEPAY_API_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const mac = hex(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`${ts}.${raw}`))));
    return same(sig.trim().toLowerCase(), `sha256=${mac}`);
  }
  const auth = req.headers.get("authorization") || "";
  return /^Apikey\s+/i.test(auth) && same(auth.replace(/^Apikey\s+/i, ""), env.SEPAY_API_KEY);
}

async function sepay(req, env, ctx) {
  if (req.method !== "POST") return fail(405, "POST only");
  if (!env.SEPAY_API_KEY) return fail(503, "SEPAY_API_KEY is not set");
  const raw = await req.text();
  if (!(await sepayAuthentic(req, env, raw))) return json({ success: false, message: "Unauthorized" }, 401);

  let t = null;
  try { t = JSON.parse(raw); } catch { /* not JSON */ }
  if (!t || typeof t.id !== "number") return fail(400, "Expected SePay's JSON");
  if (t.transferType !== "in") return json({ success: true });
  const amount = Math.round(Number(t.transferAmount) || 0);
  const m = String(t.code || "").match(CODE) || String(t.content || "").match(CODE) || String(t.description || "").match(CODE);
  const code = m ? `${offer.prefix}${m[1]}` : null;

  const fresh = await env.DB.prepare("INSERT OR IGNORE INTO payments (id, code, amount, content, at) VALUES (?, ?, ?, ?, ?)")
    .bind(t.id, code, amount, String(t.content || "").slice(0, 300), now()).run();
  if (!fresh.meta.changes || !code) return json({ success: true }); // seen before, or not ours

  const o = await env.DB.prepare("UPDATE orders SET paid = paid + ? WHERE code = ? RETURNING *").bind(amount, code).first();
  if (!o) return json({ success: true });
  // minkview: revenue by source. Each transfer once (SePay's id), in VND, for the order's code.
  if (env.MINKVIEW) ctx.waitUntil(env.MINKVIEW.payment({
    site: "vnlogos.com", eventId: `sepay-${t.id}`, provider: "sepay", customer: code, amount, currency: "VND",
    meta: { months: Math.round(o.days / 30) || 1, promo: o.promo || null },
  }).catch((e) => console.error("minkview", e)));
  if (o.status === "pending" && o.paid >= o.amount) {
    await env.DB.prepare("UPDATE orders SET status = 'paid', paid_at = ? WHERE code = ?").bind(now(), code).run();
    // The paid order holds a slot from now on, so the count pages show must be read again.
    ctx.waitUntil(caches.default.delete(new Request(`${new URL(req.url).origin}/api/sponsors`)));
    // Two buyers can have a QR open for the last slot and both pay: the owner is told, to refund or queue one.
    const over = (await slotsTaken(env)) > offer.card.slots;
    ctx.waitUntil(mail(env, {
      to: env.NOTIFY_EMAIL,
      subject: `vnlogos: ${code} đã thanh toán ${vnd(o.paid)}${over ? " (QUÁ SỐ CHỖ)" : ""}`,
      text: `Đơn thẻ tài trợ ${code} đã nhận ${vnd(o.paid)} (${o.days} ngày${o.promo ? `, mã ${o.promo}` : ""}).\nNgười mua đang được chuyển sang trang điền thông tin.${over ? `\n\nLưu ý: đơn này trả tiền khi ${offer.card.slots} chỗ đều đã có người (hai người cùng mở mã QR). Cần hoàn tiền hoặc hẹn người mua chờ chỗ kế tiếp.` : ""}`,
    }));
  } else if (o.status === "pending") {
    ctx.waitUntil(mail(env, {
      to: env.NOTIFY_EMAIL,
      subject: `vnlogos: ${code} mới nhận ${vnd(o.paid)} / ${vnd(o.amount)}`,
      text: `Đơn ${code} nhận thiếu: ${vnd(o.paid)} trên ${vnd(o.amount)}. Thẻ chưa mở; chuyển thêm phần còn lại với cùng nội dung ${code} là đủ.`,
    }));
  }
  return json({ success: true });
}

// ---------- The card ----------

const publicCard = (s) => ({
  id: s.id, name: s.name, kind: "paid", url: s.url, logo: s.logo || "",
  tagline: { en: s.tagline, vi: s.tagline }, from: s.from_day || "", to: s.to_day || "",
});

/** A logo or icon from the library, as a path the site serves. Checked against the built site. */
const LIB = /^\/(logos|thumbs)\/[a-z0-9][a-z0-9/_.-]{0,120}\.(svg|png|webp)$/;

async function submit(req, env, ctx, url) {
  const form = await req.formData().catch(() => null);
  if (!form) return fail(400, "Expected a form");
  const o = await byToken(env, String(form.get("code") || ""), String(form.get("t") || ""));
  if (!o) return fail(404, "No such order");
  if (o.status !== "paid") return fail(402, "unpaid");

  const name = clean(form.get("name"), 60);
  const site = clean(form.get("url"), 200);
  const tagline = clean(form.get("tagline"), 90);
  const email = clean(form.get("email"), 120);
  if (!name) return fail(400, "name");
  if (!/^https?:\/\/[^\s/$.?#][^\s]*$/i.test(site)) return fail(400, "url");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, "email");

  const old = await env.DB.prepare("SELECT * FROM sponsors WHERE code = ?").bind(o.code).first();
  if (old?.status === "off") return fail(403, "off");

  let logo = String(form.get("logo") || "");
  const file = form.get("file");
  let upload = old?.upload || null;
  let attachment = null;
  if (logo) {
    if (!LIB.test(logo) || logo.includes("..")) return fail(400, "logo");
    const r = await env.ASSETS.fetch(new Request(new URL(logo, url.origin)));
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
    logo = "";
  } else if (old?.logo) {
    logo = old.logo;
  } else {
    return fail(400, "nologo");
  }

  // A library logo puts the card up now, for the order's days; an upload waits for the redraw.
  const day = today();
  const live = Boolean(logo);
  const from = live ? (old?.status === "live" ? old.from_day : day) : null;
  const to = live ? (old?.status === "live" ? old.to_day : addDays(day, o.days - 1)) : null;
  const id = old?.id || o.code.toLowerCase();
  await env.DB.prepare(`INSERT INTO sponsors (id, code, name, url, tagline, email, logo, upload, status, from_day, to_day, created, updated)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(code) DO UPDATE SET name = excluded.name, url = excluded.url, tagline = excluded.tagline, email = excluded.email,
        logo = excluded.logo, upload = excluded.upload, status = excluded.status, from_day = excluded.from_day, to_day = excluded.to_day, updated = excluded.updated`)
    .bind(id, o.code, name, site, tagline, email, logo || null, upload, live ? "live" : "waiting", from, to, old?.created || now(), now()).run();
  ctx.waitUntil(caches.default.delete(new Request(`${url.origin}/api/sponsors`)));

  const manage = `${SITE}${o.lang === "en" ? "" : "/vi"}/sponsor/done/?code=${o.code}&t=${o.token}`;
  const off = `${SITE}/hooks/sponsor-off?id=${id}&sig=${await sign(env, `off:${id}`)}`;
  const what = live ? `Thẻ đã lên: ${from} → ${to}, logo ${SITE}${logo}` : "Chờ vẽ lại logo: file đính kèm. Vẽ xong, thêm vào thư viện rồi báo người mua mở lại link quản lý để chọn logo.";
  ctx.waitUntil(mail(env, {
    to: env.NOTIFY_EMAIL,
    replyTo: email,
    subject: `vnlogos: thẻ tài trợ ${name} (${o.code}) ${live ? "đã lên" : "chờ vẽ logo"}`,
    text: `${name}\n${site}\n${tagline}\n${email}\n\n${what}\n\nTắt thẻ: ${off}\nLink quản lý của người mua: ${manage}`,
    attachments: attachment ? [attachment] : undefined,
  }));
  return json({ ok: true, status: live ? "live" : "waiting", card: publicCard({ id, name, url: site, logo, tagline, from_day: from, to_day: to }) });
}

/**
 * Cards running today, cached at the edge for a minute. A card going up or off clears that cache,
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
  const res = new Response(JSON.stringify({ sponsors: results.map(publicCard), slots: offer.card.slots, taken: await slotsTaken(env) }), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=60" },
  });
  ctx.waitUntil(caches.default.put(key, res.clone()));
  return fresh(res);
}

// The link in the owner's email. GET only shows a button, so mail scanners that open links
// can't take a card down; the POST does it.
async function turnOff(req, env, url) {
  const id = url.searchParams.get("id") || "", sig = url.searchParams.get("sig") || "";
  if (!/^[a-z0-9]{3,20}$/.test(id) || !(await same(sig, await sign(env, `off:${id}`)))) return page("Link không đúng.", 403);
  const s = await env.DB.prepare("SELECT name, status FROM sponsors WHERE id = ?").bind(id).first();
  if (!s) return page("Không có thẻ này.", 404);
  if (req.method === "POST") {
    await env.DB.prepare("UPDATE sponsors SET status = 'off', updated = ? WHERE id = ?").bind(now(), id).run();
    await caches.default.delete(new Request(`${url.origin}/api/sponsors`));
    return page(`Đã tắt thẻ của ${esc(s.name)}. Nó biến khỏi site trong vòng một phút.`);
  }
  if (s.status === "off") return page(`Thẻ của ${esc(s.name)} đã tắt.`);
  return page(`<p>Tắt thẻ tài trợ của <b>${esc(s.name)}</b>?</p><form method="post"><button>Tắt thẻ</button></form>`);
}

const page = (body, status = 200) =>
  new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>vnlogos</title><body style="font:16px system-ui;max-width:32em;margin:15vh auto;padding:0 1em">${body}`,
    { status, headers: { ...NO_STORE, "content-type": "text/html; charset=utf-8", "referrer-policy": "no-referrer" } });

// ---------- Helpers ----------

async function mail(env, { to, ...msg }) {
  if (!env.EMAIL || !to) return;
  try {
    await env.EMAIL.send({ from: { email: "sponsor@vnlogos.com", name: "vnlogos" }, to, ...msg });
  } catch (e) {
    console.error("mail", e?.message || e);
  }
}

async function sign(env, text) {
  const k = await crypto.subtle.importKey("raw", enc.encode(`sponsor\n${env.SEPAY_API_KEY || ""}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(text)))).slice(0, 32);
}

async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map((v) => crypto.subtle.digest("SHA-256", enc.encode(String(v)))));
  const p = new Uint8Array(x), q = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < p.length; i++) d |= p[i] ^ q[i];
  return d === 0;
}

const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "logo";
const vnd = (n) => `${Number(n).toLocaleString("vi-VN")} ₫`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
