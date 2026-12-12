// Official brand pages: a brand claims its vnlogos page from /claim/ by proving it owns its domain.
//
//   POST /api/claim/token    { brand, domain? }  the DNS TXT record to add: _vnlogos-claim.<domain> "vnlogos-claim=<token>"
//   POST /api/claim/check    { brand, domain }   whether that record is there now (asked while DNS spreads)
//   POST /api/claim/submit   { brand, domain, name, email, files, presskit, colours, note, agree, lang }
//                            checks the record again, then mails the claim to the owner; answers a reference
//
// Stateless: nothing is stored, not in D1 and not anywhere else. The token is
// HMAC-SHA256(CLAIM_SECRET, brand + "|" + domain + "|" + month), month being YYYY-MM in Vietnam (UTC+7),
// cut to its first 32 hex digits; this month's and last month's are accepted, so a record added on the
// 31st still works on the 1st. The record is read through Cloudflare's DNS over HTTPS (1.1.1.1's JSON API).
// The domain must be the brand's own: the host of its `website` (and a bank's `cardsUrl`), see
// worker/claim-domains.js. The owner's mail (NOTIFY_EMAIL) is the only record of a claim; Rin reviews it
// by hand and adds `verified: { domain, date }` to the brand in data/brands.json (or banks.json) by a PR.
//
// Settings and the words sent back: web/src/content/claim.json, read by the page too. While `open` is
// false every call is refused (403 closed); without the CLAIM_SECRET secret, 503.

import settings from "../web/src/content/claim.json";
import { claimDomains, hostOf, sameSite as sameDomain } from "./claim-domains.js";
import { EMAIL, SITE, clean, enc, fail, hex, json, newCode, same, sameSite } from "./orders.js";

export const DOH = "https://cloudflare-dns.com/dns-query";
const TOKEN_HEX = 32;
const FILE_TYPES = /\.(svg|png)$/i;

let core;
const library = async () => (core ??= await import("../dist/index.js"));

export async function claimRoutes(req, env, ctx, url) {
  const p = url.pathname;
  const route = { "/api/claim/token": token, "/api/claim/check": check, "/api/claim/submit": submit }[p];
  if (!route) return fail(404, "Not found");
  if (req.method !== "POST") return fail(405, "POST only");
  if (!sameSite(req, env, url)) return fail(403, "Wrong origin");
  if (!settings.open) return fail(403, "closed");
  if (!env.CLAIM_SECRET) return fail(503, "Claims are not set up on this server yet.");
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (env.CLAIM_LIMIT && !(await env.CLAIM_LIMIT.limit({ key: ip })).success) return fail(429, "Too many tries at once. Try again in a minute.");
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400, "Expected JSON");
  try {
    return await route(body, env, req);
  } catch (e) {
    console.error("claim", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
}

// ---------- The brand and its domain ----------

/** The brand or bank named by `body.brand`, and the domain it claims with: `body.domain` if it is one of its own, else its only one. */
async function brandAndDomain(body) {
  const { brands, banks } = await library();
  const id = clean(body.brand, 80);
  const brand = brands.find((b) => b.id === id);
  const e = brand || banks.find((b) => b.id === id);
  if (!e) return { error: fail(404, "brand") };
  const domains = claimDomains(e);
  if (!domains.length) return { error: fail(400, "no-domain") };
  const asked = body.domain ? hostOf(`https://${clean(body.domain, 253).replace(/^https?:\/\//i, "")}`) : null;
  const domain = asked ?? (domains.length === 1 ? domains[0] : null);
  if (!domain || !domains.includes(domain)) return { error: fail(400, "domain", { domains }) };
  return { e, kind: brand ? "brand" : "bank", domain, domains };
}

// ---------- Tokens ----------

/** YYYY-MM in Vietnam, `back` months ago. */
function month(back = 0) {
  const vn = new Date(Date.now() + 7 * 3600e3);
  const d = new Date(Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth() - back, 1));
  return d.toISOString().slice(0, 7);
}

export async function claimToken(secret, brand, domain, ym = month()) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, enc.encode(`${brand}|${domain}|${ym}`));
  return hex(new Uint8Array(mac)).slice(0, TOKEN_HEX);
}

const recordName = (domain) => `${settings.record}.${domain}`;

async function token(body, env) {
  const b = await brandAndDomain(body);
  if (b.error) return b.error;
  const value = settings.prefix + (await claimToken(env.CLAIM_SECRET, b.e.id, b.domain));
  return json({ brand: b.e.id, name: b.e.name, domain: b.domain, domains: b.domains, record: { type: "TXT", name: recordName(b.domain), value } });
}

// ---------- DNS ----------

/** The TXT strings at `name`, from DNS over HTTPS. [] when the name has none; throws when DNS can't be asked. */
async function txt(name) {
  const res = await fetch(`${DOH}?name=${encodeURIComponent(name)}&type=TXT`, { headers: { accept: "application/dns-json" } });
  if (!res.ok) throw new Error(`DoH ${res.status}`);
  const j = await res.json();
  if (j.Status === 3) return []; // NXDOMAIN: no such name yet
  if (j.Status !== 0) throw new Error(`DoH status ${j.Status}`);
  // A TXT answer is quoted, and a long one comes as several quoted strings: "abc" "def" is "abcdef".
  return (j.Answer || []).filter((a) => a.type === 16 && typeof a.data === "string")
    .map((a) => a.data.trim().replace(/^"|"$/g, "").replace(/"\s+"/g, ""));
}

/** "ok", "missing" (no vnlogos-claim record) or "wrong" (one, but not this brand's token for this month or last). */
async function proven(env, brand, domain) {
  const found = (await txt(recordName(domain))).filter((v) => v.startsWith(settings.prefix)).map((v) => v.slice(settings.prefix.length).trim());
  if (!found.length) return "missing";
  const want = await Promise.all([month(0), month(1)].map((ym) => claimToken(env.CLAIM_SECRET, brand, domain, ym)));
  for (const f of found) for (const w of want) if (await same(f.toLowerCase(), w)) return "ok";
  return "wrong";
}

/** The reply when the record isn't right, or null when it is. */
async function dnsGate(env, b) {
  let state;
  try {
    state = await proven(env, b.e.id, b.domain);
  } catch (e) {
    console.error("claim dns", e?.message || e);
    return fail(502, "dns-lookup");
  }
  if (state === "ok") return null;
  return fail(409, state === "missing" ? "dns-missing" : "dns-wrong", { record: recordName(b.domain) });
}

async function check(body, env) {
  const b = await brandAndDomain(body);
  if (b.error) return b.error;
  return (await dnsGate(env, b)) ?? json({ ok: true, brand: b.e.id, domain: b.domain });
}

// ---------- The claim ----------

/** Text with its lines kept: control characters other than newlines become spaces, three or more blank lines become one. */
const cleanText = (v, max) =>
  String(v ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, max);

const list = (v, split) => (Array.isArray(v) ? v : String(v ?? "").split(split)).map((x) => clean(x, 400)).filter(Boolean);

const httpsUrl = (s) => {
  try {
    const u = new URL(s);
    return u.protocol === "https:" && !u.username && !u.password ? u : null;
  } catch {
    return null;
  }
};

/** Up to maxFiles links to SVG or PNG files on the brand's own site. null when any is not. */
function fileLinks(v, domain) {
  const out = list(v, /\s+/);
  if (out.length > settings.maxFiles) return null;
  for (const l of out) {
    const u = httpsUrl(l);
    if (!u || !sameDomain(u.hostname, domain) || !FILE_TYPES.test(u.pathname)) return null;
  }
  return [...new Set(out)];
}

/** Up to maxColours colours as "#RRGGBB", from "#e30613, 0068B7" or an array. null when any is not one. */
function colourList(v) {
  const out = list(v, /[\s,;]+/);
  if (out.length > settings.maxColours) return null;
  const hexes = [];
  for (const c of out) {
    const m = /^#?([0-9a-f]{6})$/i.exec(c);
    if (!m) return null;
    hexes.push(`#${m[1].toUpperCase()}`);
  }
  return [...new Set(hexes)];
}

async function submit(body, env) {
  const b = await brandAndDomain(body);
  if (b.error) return b.error;

  const name = clean(body.name, 80);
  if (name.length < 2) return fail(400, "name");
  const email = clean(body.email, 120).toLowerCase();
  if (!EMAIL.test(email)) return fail(400, "email");
  // A work email on the brand's own site ("shop.tiktok.com" takes @tiktok.com): Rin replies there.
  if (!sameDomain(email.split("@").pop(), b.domain)) return fail(400, "email-domain");
  const files = fileLinks(body.files, b.domain);
  if (!files) return fail(400, "files");
  const presskit = clean(body.presskit, 400);
  if (presskit && !httpsUrl(presskit)) return fail(400, "presskit");
  if (!files.length && !presskit) return fail(400, "files");
  const colours = colourList(body.colours);
  if (!colours) return fail(400, "colours");
  const note = cleanText(body.note, settings.noteMax);
  // The sender may act for the brand, and knows a verified page is not a trademark licence.
  if (body.agree !== true) return fail(400, "agree");

  // Nothing was kept from /check: the record must still be there.
  const dns = await dnsGate(env, b);
  if (dns) return dns;

  if (!env.EMAIL || !env.NOTIFY_EMAIL) return fail(503, "Claims are not set up on this server yet.");
  const lang = body.lang === "en" ? "en" : "vi";
  const ref = newCode("CLM");
  const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const e = b.e;
  const page = `${SITE}/vi/logo/${e.id}/`;
  const now = b.kind === "brand" ? `nền ${e.background}, chữ ${e.foreground}` : `màu ${e.color}, màu phụ ${e.accent}`;
  const snippet = JSON.stringify({ verified: { domain: b.domain, date: day, ...(presskit && sameDomain(hostOf(presskit), b.domain) ? { guidelines: presskit } : {}) } }, null, 2).slice(2, -2).replace(/^ {2}/gm, "");
  const text = [
    `Yêu cầu nhận trang chính chủ ${ref}: ${e.name} (${b.kind === "brand" ? "thương hiệu" : "ngân hàng"} ${e.id}).`,
    `Trang: ${page}`,
    "",
    `Tên miền đã xác minh: ${b.domain} (bản ghi TXT ${recordName(b.domain)} đúng mã của tháng ${month()} hoặc tháng trước, kiểm tra lúc gửi qua ${DOH}).`,
    `Người gửi: ${name} <${email}> (trả lời email này là tới họ; họ viết bằng ${lang === "en" ? "tiếng Anh" : "tiếng Việt"}).`,
    "Email chưa được kiểm tra: một thư trả lời từ hộp thư đó là bằng chứng thứ hai.",
    "",
    "File chính thức:",
    ...(files.length ? files.map((f) => `  ${f}`) : ["  (không có link file)"]),
    `Bộ nhận diện / press kit: ${presskit || "(không có)"}${presskit && !sameDomain(hostOf(presskit), b.domain) ? " (ngoài tên miền của thương hiệu)" : ""}`,
    `Màu thương hiệu: ${colours.length ? colours.join(", ") : "(không gửi)"}. Hiện tại trên vnlogos: ${now}.`,
    "",
    "Ghi chú:",
    note || "(không có)",
    "",
    `Duyệt xong thì thêm vào ${e.id} trong data/${b.kind === "brand" ? "brands" : "banks"}.json (qua một PR), cùng file và màu mới nếu có:`,
    snippet,
    "",
    "vnlogos không lưu yêu cầu này ở đâu khác: email này là bản ghi duy nhất.",
  ].join("\n");
  try {
    await env.EMAIL.send({ from: { email: "sponsor@vnlogos.com", name: "vnlogos" }, to: env.NOTIFY_EMAIL, replyTo: email, subject: `vnlogos: ${e.name} nhận trang chính chủ (${b.domain}), ${ref}`, text });
  } catch (err) {
    // The mail is the only record: if it didn't go, the claim didn't either.
    console.error("claim mail", err?.message || err);
    return fail(502, "mail");
  }
  const message = settings.copy.received[lang].replace("{ref}", ref).replace("{days}", String(settings.reviewDays));
  return json({ ref, brand: e.id, domain: b.domain, message });
}
