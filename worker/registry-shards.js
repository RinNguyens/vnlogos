// The hosted copies of the shadcn registry, vnlogos.com/r/<name>.json, kept so older
// `npx shadcn add https://vnlogos.com/r/<name>.json` commands keep working. One file per logo came to
// ~2,300 static files, too many for the Workers plan's file limit, so scripts/web-assets.mjs writes
// them into ~256 shards instead, r/_/<key>.json, each { "<name>": <item>, ... }, and the Worker answers
// /r/<name>.json from the shard: one fetch from the assets and one parse. The body is the item's
// JSON.stringify, the same bytes the single file had. /r/registry.json and the shards
// themselves stay plain static files (run_worker_first in wrangler.jsonc).

export const SHARD_DIR = "/r/_/";

// The shard of a name: FNV-1a (32-bit) over the name's UTF-16 code units, its low 8 bits as two hex
// digits, "00" to "ff"; fewer `bits` give fewer, larger shards (og-packs.js, svg-packs.js). Deterministic
// and the same in Node and in the Worker; changing it moves every item, so the scripts that write the
// shards and the Worker must always use this one function.
export function shardKey(name, bits = 8) {
  let h = 0x811c9dc5;
  for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 0x01000193);
  return (h & ((1 << bits) - 1)).toString(16).padStart(2, "0");
}

const ITEM = /^\/r\/([a-z0-9][a-z0-9-]*)\.json$/;

// GET or HEAD /r/<name>.json, one path segment: the item from its shard. Anything else, or a name no
// shard holds, goes to the assets as before (registry.json, or the 404 page). Returns null when the
// path is not one of these, so the caller carries on.
export async function registryItem(req, env, url) {
  const m = url.pathname.match(ITEM);
  if (!m || (req.method !== "GET" && req.method !== "HEAD")) return null;
  const name = m[1];
  const shard = await env.ASSETS.fetch(new Request(new URL(`${SHARD_DIR}${shardKey(name)}.json`, url)));
  if (shard.ok) {
    const items = await shard.json();
    if (Object.hasOwn(items, name)) {
      // The headers the shard got from the assets (cache-control, the site-wide ones from _headers),
      // less the ones that describe the shard's own bytes.
      const headers = new Headers(shard.headers);
      for (const h of ["content-length", "etag", "last-modified", "content-encoding"]) headers.delete(h);
      headers.set("content-type", "application/json");
      if (!headers.has("cache-control")) headers.set("cache-control", "public, max-age=0, must-revalidate");
      return new Response(req.method === "HEAD" ? null : JSON.stringify(items[name]), { headers });
    }
  }
  return env.ASSETS.fetch(req);
}
