// API keys for the HTTP APIs that take them (/api/address, address.js). A key is sent as
// `Authorization: Bearer vnl_<id>_<secret>`. Keys are made and revoked by the owner with
// scripts/api-keys.mjs; D1 keeps only their SHA-256 (table api_keys, worker/schema.sql).

const KEY_TTL = 60e3; // a key looked up in D1 is trusted this long, so a revoke takes up to a minute
const KEY = /^vnl_([a-z0-9]{8})_([A-Za-z0-9_-]{32,64})$/;

/** The day in Vietnam (UTC+7), "2026-12-12". */
export const vnDay = (ms = Date.now()) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
export const hashKey = async (key) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key)));

/** A new key: { id, key, hash }. Only the hash goes into D1; the key is shown to the owner once. */
export async function newKey() {
  const abc = "abcdefghijklmnopqrstuvwxyz0123456789";
  const id = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => abc[b % 36]).join("");
  const secret = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(30)))).replace(/\+/g, "-").replace(/\//g, "_");
  const key = `vnl_${id}_${secret}`;
  return { id, key, hash: await hashKey(key) };
}

const known = new Map(); // hash → { id, until }
/** The key's id, null for no key, or false for a key that is wrong, unknown or revoked. */
export async function keyOf(req, env) {
  const auth = req.headers.get("authorization");
  if (!auth) return null;
  const key = auth.replace(/^Bearer\s+/i, "").trim();
  if (!KEY.test(key) || !env.DB) return false;
  const hash = await hashKey(key);
  const hit = known.get(hash);
  if (hit && hit.until > Date.now()) return hit.id;
  const row = await env.DB.prepare("SELECT id FROM api_keys WHERE hash = ? AND revoked IS NULL").bind(hash).first();
  if (!row) { known.delete(hash); return false; }
  if (known.size > 1000) known.clear();
  known.set(hash, { id: row.id, until: Date.now() + KEY_TTL });
  return row.id;
}
