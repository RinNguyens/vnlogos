// What a signed-in buyer has (worker/auth.js signs them in), for /tai-khoan/:
//   GET  /api/account/library   the Di sản packs they own, each with the tier it was bought at (download:
//                               /api/heritage/zip?e=<id>, by session), every order in the account, and how
//                               many paid orders made with their verified email are not in it yet
//   POST /api/account/claim     puts orders made before signing in into the account: { code, token } for
//                               one (the order page's "Keep it in my account"), or { email: true } for every
//                               order made with the account's verified email that is in no account yet
//   DELETE /api/account         deletes the account: the user, the providers it signs in with and every
//                               session. Its orders stay (the owner keeps the books) but belong to no
//                               account any more, and still open by their links. Asks { confirm: true }.
// Orders stay guest orders until claimed: nothing joins them by email without the person asking.

import { currentUser } from "./auth.js";
import { EDITIONS, linesOf, ownedBy } from "./heritage.js";
import { fail, json, now, same, sameSite } from "./orders.js";

export async function accountRoutes(req, env, ctx, url) {
  if (!env.DB) return fail(503, "Accounts are not set up on this server yet.");
  const p = url.pathname;
  const user = await currentUser(req, env);
  if (!user) return fail(401, "signin");
  try {
    if (p === "/api/account/library" && req.method === "GET") return await library(env, user);
    if (req.method !== "GET" && !sameSite(req, env, url)) return fail(403, "origin");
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

async function remove(req, env, user) {
  const body = await req.json().catch(() => null);
  if (body?.confirm !== true) return fail(400, "confirm");
  await env.DB.batch([
    env.DB.prepare("UPDATE orders SET user_id = NULL WHERE user_id = ?").bind(user.id),
    env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id),
    env.DB.prepare("DELETE FROM identities WHERE user_id = ?").bind(user.id),
    env.DB.prepare("DELETE FROM users WHERE id = ?").bind(user.id),
  ]);
  return json({ ok: true }, 200, { "set-cookie": "vn_sid=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" });
}
