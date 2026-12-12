// meta.json on disk in the extension's global storage, refreshed from jsDelivr at most once a
// day. A daily check asks jsDelivr which version vnlogos@0 is and only downloads the catalogue
// when that changed. Offline, the cached copy is used as long as it is there.

import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { DATA_URL, isMeta, RESOLVE_URL, type Meta } from "./catalog";

export const DAY = 24 * 60 * 60 * 1000;

type State = { version: string; checkedAt: number };
export type Loaded = { meta: Meta; source: "cache" | "network" | "stale" };

export type StoreDeps = {
  dir: string;
  fetch: typeof fetch;
  now?: () => number;
};

async function readJson(path: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return undefined;
  }
}

/** Write through a temp file, so a crash halfway never leaves half a catalogue. */
async function writeJson(dir: string, name: string, value: unknown) {
  await mkdir(dir, { recursive: true });
  const tmp = join(dir, `${name}.${process.pid}.tmp`);
  await writeFile(tmp, JSON.stringify(value));
  await rename(tmp, join(dir, name));
}

async function getJson(f: typeof fetch, url: string): Promise<unknown> {
  const res = await f(url, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

export async function readCache(dir: string): Promise<Meta | undefined> {
  const meta = await readJson(join(dir, "meta.json"));
  return isMeta(meta) ? meta : undefined;
}

/** The catalogue: from the cache when it was checked within a day (unless force), else from jsDelivr. */
export async function loadMeta(deps: StoreDeps, opts: { force?: boolean } = {}): Promise<Loaded> {
  const now = (deps.now || Date.now)();
  const cached = await readCache(deps.dir);
  const state = (await readJson(join(deps.dir, "state.json"))) as State | undefined;
  if (cached && state && !opts.force && now - state.checkedAt < DAY && now >= state.checkedAt) {
    return { meta: cached, source: "cache" };
  }
  try {
    let latest: string | undefined;
    try {
      const r = (await getJson(deps.fetch, RESOLVE_URL)) as { version?: unknown };
      if (typeof r?.version === "string") latest = r.version;
    } catch {
      // The resolve API is a nicety; fall back to downloading vnlogos@0 directly.
    }
    if (cached && latest === cached.version) {
      await writeJson(deps.dir, "state.json", { version: cached.version, checkedAt: now } satisfies State);
      return { meta: cached, source: "cache" };
    }
    const url = latest ? `https://cdn.jsdelivr.net/npm/vnlogos@${latest}/dist/meta.json` : DATA_URL;
    const meta = await getJson(deps.fetch, url);
    if (!isMeta(meta)) throw new Error(`${url}: not a vnlogos catalogue`);
    await writeJson(deps.dir, "meta.json", meta);
    await writeJson(deps.dir, "state.json", { version: meta.version, checkedAt: now } satisfies State);
    return { meta, source: "network" };
  } catch (err) {
    if (cached) return { meta: cached, source: "stale" };
    throw err;
  }
}
