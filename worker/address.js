// Provinces and wards over plain HTTP, for shops on Haravan, Sapo or WordPress that can't npm install:
// the package's own vnlogos/address (dist/address.js, which scripts/build.mjs makes from src/address.js
// and data/provinces.json, data/wards.json), loaded on the first call so other pages never wait for it.
//
//   GET /api/address?q=ben thanh&province=79&limit=10   wards by name or code, accents and case ignored
//   GET /api/address/provinces?q=binh duong             the 34 provinces, or those matching q (old names too)
//   GET /api/address/provinces/79                       one province
//   GET /api/address/provinces/79/wards                 its wards
//   GET /api/address/wards/26743                        one ward, with its province
//   GET /api/address/check?province=79&ward=26743       is this ward in this province? ok, or the reason
//
// Every answer is JSON with `asOf`, the day each list was checked. Codes are the official ones (two
// digits for a province, five for a ward), strictly: anything else, an unknown parameter or a q
// longer than MAX_Q gets 400 with a line saying why.
//
// Keys are the /api/match keys (match.js, scripts/match-keys.mjs). Without one: ADDRESS_LIMIT calls a
// minute per address; with one, ADDRESS_KEY_LIMIT per key (wrangler.jsonc). Each answered call with a
// key adds to api_usage under key_id "address:<key id>", so no new table: calls, lines
// (wards or provinces in the answer) and matched (calls that found something). Nothing about the query
// or the caller is written. Calls without a key are not written at all: a checkout picker calls as
// the buyer types, and a D1 write per keystroke would cost more than the number is worth.
//
// Answers are the same for everyone and change only when the lists do, so they are public: browsers
// keep them an hour, the edge a day, under a key made of the route, the normalised query, the lists'
// asOf and API below. A keyed call answered from the edge still counts.

import { keyOf, vnDay } from "./match.js";

/** Bump when the shape of an answer changes, so the edge stops handing out the old one. */
const API = "1";
export const MAX_Q = 64;
export const MAX_LIMIT = 50;
export const DEFAULT_LIMIT = 10;
export const PREFIX = "address:";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, HEAD, OPTIONS",
  "access-control-allow-headers": "authorization",
};
const PUBLIC = "public, max-age=3600, s-maxage=86400";
const DOCS = "https://vnlogos.com/docs/#address-api";

let book;
const load = async () => (book ??= await import("../dist/address.js"));

// ---------- Routes and their parameters ----------

const ROUTES = [
  { name: "search", path: /^\/api\/address$/, params: ["q", "province", "limit"] },
  { name: "provinces", path: /^\/api\/address\/provinces$/, params: ["q", "limit"] },
  { name: "province", path: /^\/api\/address\/provinces\/([^/]+)$/, params: [] },
  { name: "provinceWards", path: /^\/api\/address\/provinces\/([^/]+)\/wards$/, params: [] },
  { name: "ward", path: /^\/api\/address\/wards\/([^/]+)$/, params: [] },
  { name: "check", path: /^\/api\/address\/check$/, params: ["province", "ward"] },
];
const ROUTE_LIST = "/api/address?q=, /api/address/provinces, /api/address/provinces/<code>, /api/address/provinces/<code>/wards, /api/address/wards/<code>, /api/address/check?province=&ward=";

class Bad extends Error {
  constructor(message, status = 400) { super(message); this.status = status; }
}

const PROVINCE = /^\d{2}$/, WARD = /^\d{5}$/;
const provinceCode = (v, what = "province") => {
  if (!PROVINCE.test(v)) throw new Bad(`${what} must be a province code: two digits, such as 79 (the list: /api/address/provinces)`);
  return v;
};
const wardCode = (v, what = "ward") => {
  if (!WARD.test(v)) throw new Bad(`${what} must be a ward code: five digits, such as 26743`);
  return v;
};

/** The route and its checked, normalised input, or throws Bad. */
function parse(url, fold) {
  const path = url.pathname.replace(/\/+$/, "");
  const route = ROUTES.find((r) => r.path.test(path));
  if (!route) throw new Bad(`No such address. Try ${ROUTE_LIST}`, 404);
  const seg = path.match(route.path)[1] ?? ""; // codes are digits, so nothing needs decoding
  const p = {};
  for (const [k, v] of url.searchParams) {
    if (k === "_") continue; // jQuery's cache buster (cache: false)
    if (!route.params.includes(k)) {
      throw new Bad(route.params.length ? `Unknown parameter "${k}". This address takes ${route.params.join(", ")}` : `Unknown parameter "${k}". This address takes none`);
    }
    if (k in p) throw new Bad(`Give ${k} once`);
    p[k] = v.trim();
  }
  const input = {};
  if ("q" in p) {
    if (p.q.length > MAX_Q) throw new Bad(`q is at most ${MAX_Q} characters`);
    input.q = fold(p.q);
    if (!input.q) throw new Bad("q needs a letter or a digit");
  } else if (route.name === "search") {
    throw new Bad("Give q, part of a ward's name or its code: /api/address?q=ben%20thanh&province=79");
  }
  if ("limit" in p) {
    if (!/^\d{1,3}$/.test(p.limit) || +p.limit < 1 || +p.limit > MAX_LIMIT) throw new Bad(`limit is a whole number from 1 to ${MAX_LIMIT}`);
    input.limit = +p.limit;
  }
  if (route.name === "search") {
    input.limit ??= DEFAULT_LIMIT;
    if (p.province) input.province = provinceCode(p.province);
  }
  if (route.name === "provinces") input.limit ??= 34;
  if (route.name === "province" || route.name === "provinceWards") input.province = provinceCode(seg, "The code in the path");
  if (route.name === "ward") input.ward = wardCode(seg, "The code in the path");
  if (route.name === "check") {
    if (!p.province || !p.ward) throw new Bad("Give both: /api/address/check?province=79&ward=26743");
    input.province = provinceCode(p.province);
    input.ward = wardCode(p.ward);
  }
  return { route: route.name, input };
}

// ---------- Answers ----------

const wardOut = (w, p) => ({ code: w.code, name: w.name, fullName: w.fullName, type: w.type, provinceCode: w.provinceCode, provinceName: p.name });

/** { status, body, lines, matched } for a checked request. */
function answer(a, route, input) {
  const asOf = a.asOf;
  const prov = (code) => a.province(code);
  const noProvince = (code) => new Bad(`No province with code ${code} (the list: /api/address/provinces)`, 404);
  switch (route) {
    case "search": {
      const p = input.province ? prov(input.province) : null;
      if (input.province && !p) throw noProvince(input.province);
      const found = a.search(input.q, { province: p?.code, limit: input.limit });
      const wards = found.map((w) => wardOut(w, prov(w.provinceCode)));
      return { body: { asOf, q: input.q, province: p?.code ?? null, count: wards.length, wards }, lines: wards.length, matched: +(wards.length > 0) };
    }
    case "provinces": {
      const list = input.q ? a.searchProvinces(input.q, { limit: input.limit }) : a.provinces().slice(0, input.limit);
      return { body: { asOf, ...(input.q ? { q: input.q } : {}), count: list.length, provinces: list }, lines: list.length, matched: +(list.length > 0) };
    }
    case "province": {
      const p = prov(input.province);
      if (!p) throw noProvince(input.province);
      return { body: { asOf, province: p, wardCount: a.wards(p.code).length }, lines: 1, matched: 1 };
    }
    case "provinceWards": {
      const p = prov(input.province);
      if (!p) throw noProvince(input.province);
      const wards = a.wards(p.code).map((w) => wardOut(w, p));
      return { body: { asOf, province: p, count: wards.length, wards }, lines: wards.length, matched: 1 };
    }
    case "ward": {
      const w = a.ward(input.ward);
      if (!w) throw new Bad(`No ward with code ${input.ward}`, 404);
      const p = prov(w.provinceCode);
      return { body: { asOf, ward: wardOut(w, p), province: p }, lines: 1, matched: 1 };
    }
    case "check": {
      const p = prov(input.province), w = a.ward(input.ward);
      let no = null;
      if (!p) no = { reason: "unknown-province", message: `No province with code ${input.province}`, messageVi: `Không có tỉnh, thành phố mã ${input.province}` };
      else if (!w) no = { reason: "unknown-ward", message: `No ward with code ${input.ward}`, messageVi: `Không có phường, xã mã ${input.ward}` };
      else if (w.provinceCode !== p.code) {
        const home = prov(w.provinceCode);
        no = {
          reason: "ward-not-in-province",
          message: `${w.fullName} (${w.code}) is in ${home.fullName} (${home.code}), not ${p.fullName} (${p.code})`,
          messageVi: `${w.fullName} (${w.code}) thuộc ${home.fullName} (${home.code}), không thuộc ${p.fullName} (${p.code})`,
          wardProvince: { code: home.code, name: home.name, fullName: home.fullName },
        };
      }
      // Not ok: province and ward are the codes as given, with the reason (and where the ward really is).
      if (no) return { body: { asOf, ok: false, province: input.province, ward: input.ward, ...no }, lines: 0, matched: 0 };
      return { body: { asOf, ok: true, province: p, ward: wardOut(w, p) }, lines: 1, matched: 1 };
    }
  }
}

/** The edge cache's key: the route, the normalised input, the lists' dates and the API version. */
function cacheKey(url, a, route, input) {
  const q = new URLSearchParams(Object.entries(input).sort(([x], [y]) => x.localeCompare(y)).map(([k, v]) => [k, String(v)]));
  return new Request(`${url.origin}/api/address/~cache/${API}/${a.asOf.provinces}/${a.asOf.wards}/${route}?${q}`);
}

// ---------- The handler ----------

export async function addressRoutes(req, env, ctx, url) {
  const head = req.method === "HEAD";
  let asOf = null;
  const reply = (data, status, headers = {}) => new Response(head ? null : JSON.stringify(asOf && data && !data.asOf ? { asOf, ...data } : data), {
    status, headers: { ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...CORS, "access-control-max-age": "86400" } });
  const a = await load();
  asOf = a.asOf;
  if (req.method !== "GET" && !head) return reply({ error: "GET only", docs: DOCS }, 405, { allow: "GET, HEAD, OPTIONS" });
  if (!a.hasWards) return reply({ error: "The ward list is not loaded in this build" }, 503);

  const id = await keyOf(req, env);
  if (id === false) return reply({ error: "Unknown or revoked API key" }, 401, { "www-authenticate": 'Bearer realm="vnlogos"' });
  const limiter = id ? env.ADDRESS_KEY_LIMIT : env.ADDRESS_LIMIT;
  const who = id || req.headers.get("cf-connecting-ip") || "local";
  if (limiter && !(await limiter.limit({ key: who })).success) {
    return reply({ error: id ? "Too many calls for this key. Try again in a minute." : "Too many calls from this address. Try again in a minute, or ask for an API key." }, 429, { "retry-after": "60" });
  }

  let route, input;
  try { ({ route, input } = parse(url, a.fold)); }
  catch (e) { if (e instanceof Bad) return reply({ error: e.message, docs: DOCS }, e.status); throw e; }

  const count = (lines, matched) => {
    if (env.DB && !head && id) ctx.waitUntil(record(env, PREFIX + (id || ""), lines, matched).catch((e) => console.error("address record", e)));
  };
  const cache = globalThis.caches?.default, key = cacheKey(url, a, route, input);
  const hit = cache && (await cache.match(key));
  if (hit) {
    const [lines, matched] = (hit.headers.get("x-usage") || "0,0").split(",").map(Number);
    count(lines, matched);
    const headers = new Headers(hit.headers);
    headers.delete("x-usage");
    return new Response(head ? null : hit.body, { status: hit.status, headers });
  }

  let out;
  try { out = answer(a, route, input); }
  catch (e) {
    if (!(e instanceof Bad)) throw e;
    out = { status: e.status, body: { asOf, error: e.message }, lines: 0, matched: 0 };
  }
  const status = out.status || 200;
  const headers = { ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": PUBLIC };
  const text = JSON.stringify(out.body);
  if (cache) ctx.waitUntil(cache.put(key, new Response(text, { status, headers: { ...headers, "x-usage": `${out.lines},${out.matched}` } })).catch((e) => console.error("address cache", e)));
  count(out.lines, out.matched);
  return new Response(head ? null : text, { status, headers });
}

async function record(env, keyId, lines, matched) {
  await env.DB.prepare(`INSERT INTO api_usage (key_id, day, calls, lines, matched) VALUES (?, ?, 1, ?, ?)
    ON CONFLICT (key_id, day) DO UPDATE SET calls = calls + 1, lines = lines + excluded.lines, matched = matched + excluded.matched`)
    .bind(keyId, vnDay(), lines, matched).run();
}
