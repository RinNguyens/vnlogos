// What a signed-in buyer has (worker/auth.js signs them in), for /account/:
//   GET  /api/account/library   the Di sản packs they own, each with the tier it was bought at (download:
//                               /api/heritage/zip?e=<id>, by session), every order in the account, and how
//                               many paid orders made with their verified email are not in it yet
//   POST /api/account/claim     puts orders made before signing in into the account: { code, token } for
//                               one (the order page's "Keep it in my account"), or { email: true } for every
//                               order made with the account's verified email that is in no account yet
//   PUT  /api/account/avatar    the account's picture: a JPEG (the page crops and shrinks it first), or
//                               { winkfold: "<pack>/<name>" } for one of https://winkfold.dev's, or
//                               { winkfold: "" } for the initials again. Answers { avatar }, as /api/me gives it
//   GET  /api/account/avatar    the photo, to the person it belongs to and nobody else
//   DELETE /api/account         deletes the account: the user, its photo, the providers it signs in with and every
//                               session. Its orders stay (the owner keeps the books) but belong to no
//                               account any more, and still open by their links. Asks { confirm: true }.
// Orders stay guest orders until claimed: nothing joins them by email without the person asking.

import { avatarJson, currentUser } from "./auth.js";
import { EDITIONS, linesOf, ownedBy } from "./heritage.js";
import { fail, json, now, same, sameSite } from "./orders.js";

export async function accountRoutes(req, env, ctx, url) {
  if (!env.DB) return fail(503, "Accounts are not set up on this server yet.");
  const p = url.pathname;
  const user = await currentUser(req, env);
  if (!user) return fail(401, "signin");
  try {
    if (p === "/api/account/library" && req.method === "GET") return await library(env, user);
    if (p === "/api/account/avatar" && req.method === "GET") return await photo(env, user);
    if (req.method !== "GET" && !sameSite(req, env, url)) return fail(403, "origin");
    if (p === "/api/account/avatar" && req.method === "PUT") return await setAvatar(req, env, user);
    if (p === "/api/account/claim" && req.method === "POST") return await claim(req, env, user);
    if (p === "/api/account" && req.method === "DELETE") return await remove(req, env, user);
  } catch (e) {
    console.error("account", e?.stack || e);
    return fail(500, "Something went wrong on our side. Try again in a minute.");
  }
  return fail(404, "Not found");
}

async function library(env, user) {
  const own = await ownedBy(env, user.id);
  const ids = own.all ? [...EDITIONS.keys()] : [...own.editions.keys()];
  const packs = ids.map((id) => {
    const e = EDITIONS.get(id);
    return { id, name: e.name, version: e.version, tier: own.all?.tier ?? own.editions.get(id).tier, code: own.editions.get(id)?.code ?? own.all.code };
  }).sort((a, b) => (EDITIONS.get(a.id).order ?? 0) - (EDITIONS.get(b.id).order ?? 0));

  const { results } = await env.DB.prepare(
    `SELECT o.code, o.token, o.kind, o.amount, o.paid, o.status, o.created, o.paid_at, h.tier, h.edition
     FROM orders o LEFT JOIN heritage_orders h ON h.code = o.code WHERE o.user_id = ? ORDER BY o.created DESC LIMIT 200`,
  ).bind(user.id).all();
  const orders = [];
  for (const o of results) {
    const items = o.kind === "heritage" ? (await linesOf(env, o)).map((l) => ({ tier: l.tier, edition: l.edition ?? null, name: l.edition ? EDITIONS.get(l.edition)?.name ?? l.edition : null })) : undefined;
    orders.push({ code: o.code, kind: o.kind, amount: o.amount, paid: o.paid, status: o.status, created: o.created, paidAt: o.paid_at, items, link: `/order/?code=${o.code}&t=${o.token}` });
  }
  const waiting = user.email
    ? (await env.DB.prepare("SELECT COUNT(*) AS n FROM orders WHERE user_id IS NULL AND lower(email) = ? AND status = 'paid'").bind(user.email).first()).n
    : 0;
  return json({ all: own.all?.tier ?? null, packs, orders, unclaimed: waiting });
}

async function claim(req, env, user) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "Expected JSON");
  if (body.email === true) {
    if (!user.email) return fail(400, "noemail");
    const r = await env.DB.prepare("UPDATE orders SET user_id = ? WHERE user_id IS NULL AND lower(email) = ? AND status = 'paid'").bind(user.id, user.email).run();
    return json({ claimed: r.meta.changes });
  }
  const code = String(body.code || "").trim().toUpperCase();
  const token = String(body.token || "");
  if (!/^[A-Z]{3}\d{6}$/.test(code) || !/^[0-9a-f]{32}$/.test(token)) return fail(400, "code");
  const o = await env.DB.prepare("SELECT code, token, user_id FROM orders WHERE code = ?").bind(code).first();
  if (!o || !(await same(o.token, token))) return fail(404, "No such order");
  if (o.user_id === user.id) return json({ claimed: 0 });
  if (o.user_id) return fail(409, "other");
  const r = await env.DB.prepare("UPDATE orders SET user_id = ? WHERE code = ? AND user_id IS NULL").bind(user.id, code).run();
  await env.DB.prepare("UPDATE users SET seen = ? WHERE id = ?").bind(now(), user.id).run();
  return json({ claimed: r.meta.changes });
}

// ---------- The account's picture ----------

const PHOTO_MAX = 300_000; // the page sends 384 × 384 JPEGs, about 40 KB
// The packs the site loads (web/src/components/site/avatar.tsx). A name that is not in its pack shows as the initials.
const WINKFOLD = /^(?:doodles|blocks|profiles|bloom|stamps|pixels|blots|bauhaus)\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const photoKey = (user) => `avatars/${user.id}.jpg`;

async function setAvatar(req, env, user) {
  if (env.AUTH_LIMIT && !(await env.AUTH_LIMIT.limit({ key: `avatar:${user.id}` })).success) return fail(429, "Too many tries. Try again in a minute.");
  const save = (v) => env.DB.prepare("UPDATE users SET avatar = ? WHERE id = ?").bind(v, user.id).run();
  let value;
  if ((req.headers.get("content-type") || "").startsWith("image/")) {
    if (!env.ART) return fail(503, "Uploads are not set up");
    if (Number(req.headers.get("content-length")) > PHOTO_MAX) return fail(413, "filesize");
    const bytes = new Uint8Array(await req.arrayBuffer());
    if (bytes.length > PHOTO_MAX) return fail(413, "filesize");
    if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return fail(415, "filetype");
    await env.ART.put(photoKey(user), bytes, { httpMetadata: { contentType: "image/jpeg" } });
    value = `photo:${Date.now().toString(36)}`;
    await save(value);
  } else {
    const id = (await req.json().catch(() => null))?.winkfold;
    if (typeof id !== "string" || id.length > 60 || (id && !WINKFOLD.test(id))) return fail(400, "avatar");
    value = id && `winkfold:${id}`;
    await save(value);
    await env.ART?.delete(photoKey(user)); // a photo no longer shown is not kept
  }
  return json({ avatar: avatarJson(value) });
}

async function photo(env, user) {
  const obj = await env.ART?.get(photoKey(user));
  if (!obj) return fail(404, "Not found");
  // Its address changes with each upload (?v=), so this browser may keep it; no shared cache may.
  return new Response(obj.body, { headers: { "content-type": "image/jpeg", "cache-control": "private, max-age=86400", vary: "cookie", "x-content-type-options": "nosniff", "x-robots-tag": "noindex", "cross-origin-resource-policy": "same-origin" } });
}

async function remove(req, env, user) {
  const body = await req.json().catch(() => null);
  if (body?.confirm !== true) return fail(400, "confirm");
  await env.ART?.delete(photoKey(user)); // first: if it fails, the account is still there to try again
  await env.DB.batch([
    env.DB.prepare("UPDATE orders SET user_id = NULL WHERE user_id = ?").bind(user.id),
    env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id),
    env.DB.prepare("DELETE FROM identities WHERE user_id = ?").bind(user.id),
    env.DB.prepare("DELETE FROM users WHERE id = ?").bind(user.id),
  ]);
  return json({ ok: true }, 200, { "set-cookie": "vn_sid=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" });
}
