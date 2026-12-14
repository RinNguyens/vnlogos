// What the things sold by VietQR share: sponsor cards (worker/sponsor.js), hand-drawn sets
// (worker/commission.js) and Di sản packs (worker/heritage.js). Replies, the origin check, the
// Vietnamese day, mail, and the small crypto and text helpers. Every kind of order lives in the same
// `orders` table, told apart by `kind`, with the buyer's name and email. Nothing watches the bank: the
// owner sees the transfer come in and marks the order paid on /stats/orders/ (worker/orders-admin.js),
// which calls confirmPaid() in sponsor.js.

import offer from "../web/src/content/sponsor-offer.json";

const ORIGINS = new Set(["https://vnlogos.com", "https://www.vnlogos.com"]);
export const SITE = "https://vnlogos.com";
export const enc = new TextEncoder();

export const NO_STORE = { "cache-control": "no-store", "x-robots-tag": "noindex" };
export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { ...NO_STORE, "content-type": "application/json", ...headers } });
export const fail = (status, error, extra = {}) => json({ error, ...extra }, status);

/** The day in Vietnam (UTC+7) as YYYY-MM-DD: cards start and end on Vietnamese dates. */
export const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
export const addDays = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const now = () => new Date().toISOString();

export function sameSite(req, env, url) {
  const o = req.headers.get("origin") || "";
  if (o === url.origin || ORIGINS.has(o)) return true;
  return env.SPONSOR_DEV === "1" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}

/**
 * The VietQR image for a transfer of `amount` with the order's code as its note, to the account in
 * sponsor-offer.json: VietQR's own Quick Link (img.vietqr.io), which any Vietnamese bank app scans.
 */
export const qrUrl = (code, amount) => {
  const q = new URLSearchParams({ amount: String(amount), addInfo: code, accountName: offer.bank.holder });
  return `https://img.vietqr.io/image/${offer.bank.bin}-${offer.bank.account}-compact.png?${q}`;
};
export const BANK = offer.bank;

/** What minkview needs to tell visits apart and place them; it hashes ip and ua and drops them. */
export function visitorMeta(req) {
  return {
    ip: req.headers.get("cf-connecting-ip") || "",
    ua: req.headers.get("user-agent") || "",
    cc: req.cf?.country || "", region: req.cf?.region || "", city: req.cf?.city || "",
    lat: req.cf?.latitude || "", lng: req.cf?.longitude || "", // city level, rounded by minkview, for its map
  };
}

/**
 * The buyer's name and email, asked before the QR on every order page, so the owner knows whose
 * transfer it is. `{ error }` names the field that is wrong.
 */
export function buyer(body) {
  const name = clean(body?.name, 80), email = clean(body?.email, 120);
  if (name.length < 2) return { error: "name" };
  if (!EMAIL.test(email)) return { error: "email" };
  return { name, email };
}

/** Tells the owner an order was made: whose, for what, and where to mark it paid once the money is in. */
export function newOrderMail(env, o, what) {
  return mail(env, {
    to: env.NOTIFY_EMAIL,
    replyTo: o.email || undefined,
    subject: `vnlogos: đơn mới ${o.code} · ${vnd(o.amount)} · ${o.name}`,
    text: `${what}\n${vnd(o.amount)}, nội dung chuyển khoản ${o.code}\n\n${o.name}\n${o.email}\n\n` +
      `Khi tiền về tài khoản với nội dung ${o.code}, bấm "Đã nhận tiền" ở ${SITE}/stats/orders/?q=${o.code}`,
  });
}

export const newToken = () => hex(crypto.getRandomValues(new Uint8Array(16)));
export const newCode = (prefix) => prefix + String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");

export async function mail(env, { to, ...msg }) {
  if (!env.EMAIL || !to) return;
  try {
    await env.EMAIL.send({ from: { email: "sponsor@vnlogos.com", name: "vnlogos" }, to, ...msg });
  } catch (e) {
    console.error("mail", e?.message || e);
  }
}

export async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map((v) => crypto.subtle.digest("SHA-256", enc.encode(String(v)))));
  const p = new Uint8Array(x), q = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < p.length; i++) d |= p[i] ^ q[i];
  return d === 0;
}

export const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
export const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
export const vnd = (n) => `${Number(n).toLocaleString("vi-VN")} ₫`;
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/**
 * One address: no spaces, commas, semicolons, angle brackets or quotes (which would make a list or a
 * display name of it in a Reply-To), and a host of letters, digits and hyphens. "a@evil.com,.gs25.com.vn"
 * is two addresses, so it is not one.
 */
export const EMAIL = /^[^\s@,;:<>()[\]\\"]{1,64}@(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/i;
