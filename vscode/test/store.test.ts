import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { DATA_URL, RESOLVE_URL } from "../src/catalog";
import { DAY, loadMeta } from "../src/store";
import { META } from "./fixture";

/** A fetch that answers from a table and records what was asked. */
function fakeFetch(routes: Record<string, unknown>, calls: string[]): typeof fetch {
  return (async (url: string) => {
    calls.push(String(url));
    if (!(url in routes)) throw new Error("offline");
    return new Response(JSON.stringify(routes[url]), { status: 200 });
  }) as typeof fetch;
}
const pinned = (v: string) => `https://cdn.jsdelivr.net/npm/vnlogos@${v}/dist/meta.json`;

test("first run downloads the resolved version, then the cache serves for a day", async () => {
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-vscode-"));
  const calls: string[] = [];
  const f = fakeFetch({ [RESOLVE_URL]: { version: "0.7.0" }, [pinned("0.7.0")]: META }, calls);
  const a = await loadMeta({ dir, fetch: f, now: () => 1000 });
  assert.equal(a.source, "network");
  assert.equal(a.meta.version, "0.7.0");
  assert.deepEqual(calls, [RESOLVE_URL, pinned("0.7.0")]);
  assert.equal(JSON.parse(readFileSync(join(dir, "meta.json"), "utf8")).version, "0.7.0");

  calls.length = 0;
  const b = await loadMeta({ dir, fetch: f, now: () => 1000 + DAY - 1 });
  assert.equal(b.source, "cache");
  assert.deepEqual(calls, [], "no network within a day");

  // A day later, same version: only the tiny resolve call.
  const c = await loadMeta({ dir, fetch: f, now: () => 1000 + DAY + 1 });
  assert.equal(c.source, "cache");
  assert.deepEqual(calls, [RESOLVE_URL]);
});

test("a new release is downloaded; offline keeps the cache; force skips the day", async () => {
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-vscode-"));
  const calls: string[] = [];
  await loadMeta({ dir, fetch: fakeFetch({ [RESOLVE_URL]: { version: "0.7.0" }, [pinned("0.7.0")]: META }, calls), now: () => 0 });

  const newer = { ...META, version: "0.8.0" };
  const f2 = fakeFetch({ [RESOLVE_URL]: { version: "0.8.0" }, [pinned("0.8.0")]: newer }, calls);
  assert.equal((await loadMeta({ dir, fetch: f2, now: () => 10 }, { force: true })).meta.version, "0.8.0");

  const offline = fakeFetch({}, calls);
  const s = await loadMeta({ dir, fetch: offline, now: () => 10 + 2 * DAY });
  assert.equal(s.source, "stale");
  assert.equal(s.meta.version, "0.8.0");
});

test("resolve API down: falls back to vnlogos@0; nothing cached and offline throws; a broken cache is ignored", async () => {
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-vscode-"));
  const calls: string[] = [];
  const r = await loadMeta({ dir, fetch: fakeFetch({ [DATA_URL]: META }, calls), now: () => 0 });
  assert.equal(r.source, "network");
  assert.deepEqual(calls, [RESOLVE_URL, DATA_URL]);

  const empty = mkdtempSync(join(tmpdir(), "vnlogos-vscode-"));
  writeFileSync(join(empty, "meta.json"), "{ not json");
  await assert.rejects(loadMeta({ dir: empty, fetch: fakeFetch({}, []), now: () => 0 }));
  await assert.rejects(loadMeta({ dir: empty, fetch: fakeFetch({ [DATA_URL]: { hello: 1 } }, []), now: () => 0 }), /not a vnlogos catalogue/);
});
