// Signing in with Google or GitHub, so that what a buyer pays for stays in one place (/account/).
// Written by hand on the Web Crypto API, no library:
//   GET  /auth/google, /auth/github   ?back=/vi/heritage/ (a path of this site): off to the provider, with a
//                                     state, a nonce and a PKCE challenge kept in a signed cookie (vn_oauth,
//                                     10 minutes, only sent to /auth/). GitHub with &star=1, a box the person
//                                     ticked themself: it also asks for public_repo and stars this repo, once,
//                                     back with &star=ok (or =fail); never without the tick
//   GET  /auth/callback/<provider>    back from it: checks the state, trades the code (with the PKCE
//                                     verifier) for who the person is, finds or makes their user, starts a
//                                     session and goes back to `back` with ?signin=ok (or =fail, =cancel)
//   POST /auth/logout                 ends this browser's session
//   GET  /api/me                      who is signed in ({ user: null } when nobody), with the picture they
//                                     chose on /account/ (worker/account.js), and which providers
//                                     are set up, so the site only offers those
// A session is a random id in the vn_sid cookie (HttpOnly, Secure, SameSite=Lax, 30 days, renewed while it
// is used); D1 keeps only its SHA-256 (worker/schema.sql: users, identities, sessions). Two providers that
// give the same verified email are the same user. Nothing from the provider is kept but its id for the
// person, the verified email, the display name and the GitHub login: no token, no picture.
// Set up: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET and AUTH_SECRET
// (any long random string, it signs vn_oauth) as Worker secrets; a provider with no id or secret is not
// offered. Callback URLs: https://vnlogos.com/auth/callback/google and …/github (AUTH_ORIGIN in dev).

import { SITE, clean, enc, fail, hex, json, now, sameSite } from "./orders.js";

const DAY = 864e5;
const SESSION_DAYS = 30;
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" };

const PROVIDERS = {
  google: {
    id: (env) => env.GOOGLE_CLIENT_ID, secret: (env) => env.GOOGLE_CLIENT_SECRET,
    authorize: "https://accounts.google.com/o/oauth2/v2/auth",
    token: "https://oauth2.googleapis.com/token",
    scope: "openid email profile",
  },
  github: {
    id: (env) => env.GITHUB_CLIENT_ID, secret: (env) => env.GITHUB_CLIENT_SECRET,
    authorize: "https://github.com/login/oauth/authorize",
    token: "https://github.com/login/oauth/access_token",
    scope: "read:user user:email",
  },
};

/** The providers this Worker can sign in with: both their id and secret are set, and AUTH_SECRET. */
export const providersOn = (env) => (env.AUTH_SECRET ? Object.keys(PROVIDERS).filter((p) => PROVIDERS[p].id(env) && PROVIDERS[p].secret(env)) : []);

const origin = (env) => env.AUTH_ORIGIN || SITE;
/** The repo a ticked "Star vnlogos on GitHub" stars; public_repo is the narrowest scope that can. */
const STAR_REPO = "RinNguyens/vnlogos";
const STAR_SCOPE = "public_repo";

export async function authRoutes(req, env, ctx, url) {
  const p = url.pathname;
  if (p === "/api/me") return req.method === "GET" ? me(req, env) : fail(405, "method");
  if (p === "/auth/logout") return logout(req, env, url);
  const go = p.match(/^\/auth\/(google|github)$/);
  const back = p.match(/^\/auth\/callback\/(google|github)$/);
  if (!go && !back) return fail(404, "Not found");
  if (req.method !== "GET") return fail(405, "method");
  const ip = req.headers.get("cf-connecting-ip") || "";
  if (env.AUTH_LIMIT && !(await env.AUTH_LIMIT.limit({ key: ip })).success) return new Response("Too many tries. Try again in a minute.", { status: 429, headers: PRIVATE });
  return go ? start(env, url, go[1]) : callback(req, env, url, back[1]);
}

// ---------- Going to the provider and coming back ----------

/** A path of this site to come back to; anything else (another host, //evil, a backslash) is "/". */
export function safeBack(v) {
  const s = String(v || "");
  return s.length <= 300 && /^\/(?![/\\])[\w\-./~%?=&#+,:]*$/.test(s) ? s : "/";
}
const withSignin = (back, v, star) => {
  const u = new URL(back, SITE);
  u.searchParams.set("signin", v);
  if (star) u.searchParams.set("star", star);
  return u.pathname + u.search + u.hash;
};
const go = (to, cookies = []) => {
  const h = new Headers({ ...PRIVATE, location: to });
  for (const c of cookies) h.append("set-cookie", c);
  return new Response(null, { status: 302, headers: h });
};

async function start(env, url, name) {
  const back = safeBack(url.searchParams.get("back"));
  if (!providersOn(env).includes(name)) return go(withSignin(back, "off"));
  // The callback is registered on vnlogos.com: start there, so the cookie below is on the host that reads it.
  if (url.hostname === "www.vnlogos.com") return go(`${SITE}${url.pathname}${url.search}`);
  const pr = PROVIDERS[name];
  const star = name === "github" && url.searchParams.get("star") === "1";
  const state = b64(rand(16)), nonce = b64(rand(16)), verifier = b64(rand(32));
  const challenge = b64(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(verifier))));
  const q = new URLSearchParams({
    client_id: pr.id(env), redirect_uri: `${origin(env)}/auth/callback/${name}`, response_type: "code",
    scope: star ? `${pr.scope} ${STAR_SCOPE}` : pr.scope, state, code_challenge: challenge, code_challenge_method: "S256",
  });
  if (name === "google") { q.set("nonce", nonce); q.set("prompt", "select_account"); }
  if (name === "github") q.set("allow_signup", "true");
  const seal = await sign(env, { p: name, s: state, n: nonce, v: verifier, b: back, e: Date.now() + 600e3, ...(star && { st: 1 }) });
  return go(`${pr.authorize}?${q}`, [`vn_oauth=${seal}; Path=/auth/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`]);
}

async function callback(req, env, url, name) {
  const st = await unsign(env, cookies(req).vn_oauth);
  const clear = "vn_oauth=; Path=/auth/; Max-Age=0; HttpOnly; Secure; SameSite=Lax";
  const back = st?.b ? safeBack(st.b) : "/";
  const state = url.searchParams.get("state") || "";
  if (!st || st.p !== name || st.e < Date.now() || !state || state !== st.s) return go(withSignin(back, "fail"), [clear]);
  if (url.searchParams.get("error")) return go(withSignin(back, "cancel"), [clear]);
  if (!providersOn(env).includes(name)) return go(withSignin(back, "off"), [clear]);
  try {
    const who = await (name === "google" ? google : github)(env, url.searchParams.get("code") || "", st);
    const user = await findOrMake(env, name, who);
    const sid = await newSession(env, user);
    return go(withSignin(back, "ok", st.st ? (who.starred ? "ok" : "fail") : ""), [clear, sidCookie(sid)]);
  } catch (e) {
    console.error("auth", name, e?.message || e);
    return go(withSignin(back, "fail"), [clear]);
  }
}

async function tokenFor(env, name, code, st) {
  const pr = PROVIDERS[name];
  if (!code) throw new Error("no code");
  const res = await fetch(pr.token, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
    body: new URLSearchParams({
      code, client_id: pr.id(env), client_secret: pr.secret(env), redirect_uri: `${origin(env)}/auth/callback/${name}`,
      grant_type: "authorization_code", code_verifier: st.v,
    }),
  });
  const t = await res.json().catch(() => ({}));
  if (!res.ok || t.error) throw new Error(`token ${res.status} ${t.error || ""}`);
  return t;
}

// Google: the id token comes straight from Google's token endpoint over TLS, for this client and this
// request (OpenID Connect Core 3.1.3.7), so its claims are checked rather than its signature.
async function google(env, code, st) {
  const t = await tokenFor(env, "google", code, st);
  const c = JSON.parse(new TextDecoder().decode(unb64(String(t.id_token || "").split(".")[1] || "")));
  if (!["https://accounts.google.com", "accounts.google.com"].includes(c.iss)) throw new Error("iss");
  if (c.aud !== env.GOOGLE_CLIENT_ID || !(c.exp * 1000 > Date.now()) || c.nonce !== st.n || !c.sub) throw new Error("claims");
  const verified = c.email_verified === true || c.email_verified === "true";
  return { subject: String(c.sub), email: verified ? mailOf(c.email) : "", name: clean(c.name || c.given_name || "", 80), login: "" };
}

async function github(env, code, st) {
  const t = await tokenFor(env, "github", code, st);
  if (!t.access_token) throw new Error("no access token");
  const h = { authorization: `Bearer ${t.access_token}`, accept: "application/vnd.github+json", "user-agent": "vnlogos.com", "x-github-api-version": "2022-11-28" };
  const [u, m, starred] = await Promise.all([
    ...["user", "user/emails"].map((p) => fetch(`https://api.github.com/${p}`, { headers: h })),
    st.st ? starRepo(h, t.scope) : false,
  ]);
  if (!u.ok) throw new Error(`user ${u.status}`);
  const user = await u.json();
  const emails = m.ok ? await m.json() : [];
  const e = Array.isArray(emails) ? emails.find((x) => x.primary && x.verified) || emails.find((x) => x.verified) : null;
  if (!user.id) throw new Error("no id");
  return { subject: String(user.id), email: mailOf(e?.email), name: clean(user.name || user.login || "", 80), login: clean(user.login, 40), starred };
}

/** Stars this repo for the person who ticked the box, if GitHub granted public_repo. A failure never stops the sign-in. */
async function starRepo(h, scope) {
  if (!String(scope || "").split(/[\s,]+/).includes(STAR_SCOPE)) return false;
  try {
    const r = await fetch(`https://api.github.com/user/starred/${STAR_REPO}`, { method: "PUT", headers: { ...h, "content-length": "0" } });
    return r.status === 204;
  } catch {
    return false;
  }
}

const mailOf = (v) => {
  const s = String(v || "").trim().toLowerCase();
  return s.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : "";
};

// ---------- Users ----------

/** The user behind this provider account: the one it signed in as before, else the one with its verified email, else a new one. */
async function findOrMake(env, provider, who) {
  const at = now();
  const known = await env.DB.prepare("SELECT user_id FROM identities WHERE provider = ? AND subject = ?").bind(provider, who.subject).first();
  if (known) {
    await env.DB.batch([
      env.DB.prepare("UPDATE identities SET email = ?, login = ? WHERE provider = ? AND subject = ?").bind(who.email, who.login, provider, who.subject),
      env.DB.prepare("UPDATE users SET seen = ?, name = CASE WHEN name = '' THEN ? ELSE name END WHERE id = ?").bind(at, who.name, known.user_id),
      // A verified email it lacked, unless another user already has it.
      env.DB.prepare("UPDATE users SET email = ? WHERE id = ? AND email = '' AND ? <> '' AND NOT EXISTS (SELECT 1 FROM users WHERE email = ?)").bind(who.email, known.user_id, who.email, who.email),
    ]);
    return known.user_id;
  }
  const same = who.email ? await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(who.email).first() : null;
  const id = same?.id ?? `u${hex(rand(10))}`;
  await env.DB.batch([
    ...(same ? [env.DB.prepare("UPDATE users SET seen = ? WHERE id = ?").bind(at, id)]
      : [env.DB.prepare("INSERT INTO users (id, email, name, created, seen) VALUES (?, ?, ?, ?, ?)").bind(id, who.email, who.name, at, at)]),
    env.DB.prepare("INSERT INTO identities (provider, subject, user_id, email, login, created) VALUES (?, ?, ?, ?, ?, ?)").bind(provider, who.subject, id, who.email, who.login, at),
  ]);
  return id;
}

// ---------- Sessions ----------

const sidCookie = (sid, days = SESSION_DAYS) => `vn_sid=${sid}; Path=/; Max-Age=${days * 86400}; HttpOnly; Secure; SameSite=Lax`;
const sha = async (s) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s))));

async function newSession(env, userId) {
  const sid = hex(rand(32));
  const t = Date.now();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sessions WHERE expires < ?").bind(new Date(t).toISOString()),
    env.DB.prepare("INSERT INTO sessions (hash, user_id, created, expires) VALUES (?, ?, ?, ?)").bind(await sha(sid), userId, new Date(t).toISOString(), new Date(t + SESSION_DAYS * DAY).toISOString()),
  ]);
  return sid;
}

/** Who this request is signed in as, or null: `{ id, email, name, hash, expires, sid }`. */
export async function currentUser(req, env) {
  const sid = cookies(req).vn_sid || "";
  if (!/^[0-9a-f]{64}$/.test(sid)) return null;
  const hash = await sha(sid);
  const u = await env.DB.prepare(
    "SELECT u.id, u.email, u.name, s.hash, s.expires FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.hash = ? AND s.expires > ?",
  ).bind(hash, now()).first();
  return u ? { ...u, sid } : null;
}

/**
 * The account's picture, as the site reads it: { kind: "winkfold", id } or { kind: "photo", src }, or null
 * for the initials. A read that fails (the avatar column is not there yet) is null too: a picture never
 * keeps anyone from being signed in.
 */
async function avatarOf(env, userId) {
  const v = await env.DB.prepare("SELECT avatar FROM users WHERE id = ?").bind(userId).first().then((r) => r?.avatar || "", (e) => { console.error("avatar", e?.message || e); return ""; });
  return avatarJson(v);
}
export function avatarJson(v) {
  if (v.startsWith("winkfold:")) return { kind: "winkfold", id: v.slice(9) };
  if (v.startsWith("photo:")) return { kind: "photo", src: `/api/account/avatar?v=${v.slice(6)}` };
  return null;
}

async function me(req, env) {
  const providers = providersOn(env);
  const u = await currentUser(req, env);
  const headers = new Headers({ ...PRIVATE, "content-type": "application/json" });
  if (!u) {
    if (cookies(req).vn_sid) headers.append("set-cookie", sidCookie("", 0));
    return new Response(JSON.stringify({ user: null, providers }), { headers });
  }
  // Renewed at most once a day: 30 days from the last day it was used.
  if (Date.parse(u.expires) - Date.now() < (SESSION_DAYS - 1) * DAY) {
    await env.DB.prepare("UPDATE sessions SET expires = ? WHERE hash = ?").bind(new Date(Date.now() + SESSION_DAYS * DAY).toISOString(), u.hash).run();
    headers.append("set-cookie", sidCookie(u.sid));
  }
  const [{ results }, avatar] = await Promise.all([
    env.DB.prepare("SELECT provider, email, login FROM identities WHERE user_id = ? ORDER BY created").bind(u.id).all(),
    avatarOf(env, u.id),
  ]);
  return new Response(JSON.stringify({ user: { name: u.name, email: u.email, identities: results, avatar }, providers }), { headers });
}

async function logout(req, env, url) {
  if (req.method !== "POST") return fail(405, "method");
  if (!sameSite(req, env, url)) return fail(403, "origin");
  const u = await currentUser(req, env);
  if (u) await env.DB.prepare("DELETE FROM sessions WHERE hash = ?").bind(u.hash).run();
  return json({ ok: true }, 200, { "set-cookie": sidCookie("", 0) });
}

// ---------- Small helpers ----------

const rand = (n) => crypto.getRandomValues(new Uint8Array(n));
const b64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));

export function cookies(req) {
  const out = {};
  for (const part of (req.headers.get("cookie") || "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  }
  return out;
}

const key = (env) => crypto.subtle.importKey("raw", enc.encode(env.AUTH_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
async function sign(env, data) {
  const body = b64(enc.encode(JSON.stringify(data)));
  return `${body}.${b64(new Uint8Array(await crypto.subtle.sign("HMAC", await key(env), enc.encode(body))))}`;
}
async function unsign(env, v) {
  const [body, mac] = String(v || "").split(".");
  if (!body || !mac || !env.AUTH_SECRET) return null;
  try {
    if (!(await crypto.subtle.verify("HMAC", await key(env), unb64(mac), enc.encode(body)))) return null;
    return JSON.parse(new TextDecoder().decode(unb64(body)));
  } catch {
    return null;
  }
}
