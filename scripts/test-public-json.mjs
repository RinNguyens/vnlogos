// Tests for worker/public-json.js: how the stats pages read npm, jsDelivr and PyPI when those APIs
// rate-limit the Worker (npm answers "error code: 1015" with a 429), fail, or send something not JSON.
// Run: npm test, or node --test scripts/test-public-json.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { publicJson, PublicError } from "../worker/public-json.js";

const URL_ = "https://api.npmjs.org/downloads/range/2026-11-29:2026-12-20/vnlogos";
const ok = (body) => new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
const limited = (retryAfter) => new Response("error code: 1015\n", { status: 429, headers: retryAfter ? { "retry-after": String(retryAfter) } : {} });

/** A fetch that answers from a list in order, and remembers what it was asked. */
function fakeFetch(...answers) {
  const calls = [];
  const f = async (u, init) => { calls.push({ u, init }); const a = answers.shift(); if (!a) throw new Error("no more answers"); return a(); };
  f.calls = calls;
  return f;
}
/** The Cache API, in memory. */
function fakeCache() {
  const m = new Map();
  return { m, put: async (req, res) => { m.set(req.url, await res.text()); }, match: async (req) => (m.has(req.url) ? new Response(m.get(req.url)) : undefined) };
}
const noSleep = { sleep: async () => {} };

test("a good answer is returned and kept, and only 2xx is cached at the edge", async () => {
  const f = fakeFetch(() => ok({ downloads: [{ day: "2026-12-19", downloads: 7 }] })), cache = fakeCache();
  const j = await publicJson(URL_, { fetch: f, cache, ...noSleep });
  assert.equal(j.downloads[0].downloads, 7);
  assert.equal(j.stale, undefined);
  assert.equal(cache.m.size, 1);
  assert.deepEqual(f.calls[0].init.cf.cacheTtlByStatus, { "200-299": 600, "300-599": 0 });
  assert.equal(f.calls[0].init.cf.cacheTtl, undefined, "a flat cacheTtl would cache errors too");
});

test("a rate limit is tried once more, waiting as Retry-After says (at most 2 s)", async () => {
  const waits = [];
  const f = fakeFetch(() => limited(30), () => ok({ downloads: 3 }));
  const j = await publicJson(URL_, { fetch: f, cache: null, sleep: async (ms) => waits.push(ms) });
  assert.equal(j.downloads, 3);
  assert.equal(f.calls.length, 2);
  assert.deepEqual(waits, [2000]);
});

test("still limited after the retry: the last good copy, marked stale", async () => {
  const cache = fakeCache();
  await publicJson(URL_, { fetch: fakeFetch(() => ok({ total: 5 })), cache, ...noSleep, now: () => Date.parse("2026-12-20T15:00:00Z") });
  const j = await publicJson(URL_, { fetch: fakeFetch(() => limited(), () => limited()), cache, ...noSleep });
  assert.deepEqual(j, { total: 5, stale: "2026-12-20T15:00:00.000Z" });
});

test("still limited and nothing kept: an error that names the rate limit, not a JSON parse error", async () => {
  await assert.rejects(
    publicJson(URL_, { fetch: fakeFetch(() => limited(), () => limited()), cache: fakeCache(), ...noSleep }),
    (e) => e instanceof PublicError && /api\.npmjs\.org is rate limiting us \(429, Cloudflare 1015\)/.test(e.message),
  );
});

test("a 404 is not retried; text that is not JSON says what came back", async () => {
  const f = fakeFetch(() => new Response("nope", { status: 404 }));
  await assert.rejects(publicJson(URL_, { fetch: f, cache: null, ...noSleep }), /api\.npmjs\.org 404/);
  assert.equal(f.calls.length, 1);
  await assert.rejects(publicJson(URL_, { fetch: fakeFetch(() => new Response("<html>", { status: 200 })), cache: null, ...noSleep }), /sent "<html>", not JSON/);
});

test("an array answer (jsDelivr versions) comes back as an array, also when stale", async () => {
  const cache = fakeCache();
  await publicJson(URL_, { fetch: fakeFetch(() => ok([{ version: "0.10.0" }])), cache, ...noSleep });
  const j = await publicJson(URL_, { fetch: fakeFetch(() => new Response("", { status: 503 }), () => new Response("", { status: 503 })), cache, ...noSleep });
  assert.deepEqual(j, [{ version: "0.10.0" }]);
});
