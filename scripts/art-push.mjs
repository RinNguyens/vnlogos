// Pushes the drawings that never go to GitHub or npm into the private R2 bucket vnlogos-art.
//   node scripts/art-push.mjs            push what changed in art/ and premium/
//   node scripts/art-push.mjs --dry      only list what would be pushed
//   node scripts/art-push.mjs --only art|premium
//   node scripts/art-push.mjs --local    into wrangler dev's local bucket, to try /art/* before deploying
// Where each folder lands in the bucket:
//   art/<path>      → art/<path>      served one file at a time at vnlogos.com/art/<path> (worker/index.js)
//   premium/<path>  → premium/<path>  the paid Di sản originals and release zips: kept, never served
// Both folders are git-ignored. Only files whose content changed since the last push are sent
// (hashes in .art-push.json, also git-ignored); a file deleted here stays in the bucket.
// Uses the Cloudflare login of `npx wrangler@4 login`. One-time: npx wrangler@4 r2 bucket create vnlogos-art
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const BUCKET = "vnlogos-art";
// Never pushed: secrets (premium/heritage/.env holds the Polar token), git internals (the sources
// already live in the private vnlogos-heritage repository) and caches.
const SKIP = new Set([".DS_Store", "Thumbs.db", ".git", "__pycache__", "node_modules"]);
const SECRET = /^\.env(\..*)?$|\.(pem|key|p12)$/;
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dry = args.includes("--dry"), local = args.includes("--local");
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const folders = ["art", "premium"].filter((f) => !only || f === only);
if (only && !folders.length) throw new Error(`--only takes art or premium, not "${only}"`);

const statePath = join(root, local ? ".art-push.local.json" : ".art-push.json");
const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : {};

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name) || SECRET.test(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.isFile()) yield p;
  }
}

const todo = [];
let total = 0;
for (const folder of folders) {
  const dir = join(root, folder);
  if (!existsSync(dir)) { console.log(`${folder}/: not here, skipped`); continue; }
  for (const file of walk(dir)) {
    total++;
    const key = `${folder}/${relative(dir, file).split(sep).join("/")}`;
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex");
    if (state[key] !== hash) todo.push({ key, file, hash });
  }
}

console.log(`${todo.length} of ${total} files changed${local ? " (local bucket)" : ""}`);
if (dry) { for (const t of todo.slice(0, 40)) console.log(`  ${t.key}`); if (todo.length > 40) console.log(`  … and ${todo.length - 40} more`); }
if (dry || !todo.length) process.exit(0);

// wrangler stops at the first failed batch; push in chunks so a failure keeps what already went up.
const tmp = mkdtempSync(join(tmpdir(), "art-push-"));
try {
  for (let i = 0; i < todo.length; i += 500) {
    const chunk = todo.slice(i, i + 500);
    const list = join(tmp, "list.json");
    writeFileSync(list, JSON.stringify(chunk.map(({ key, file }) => ({ key, file }))));
    // The Cloudflare API answers 429 to too many uploads at once: go five at a time, and wait and
    // retry a failed chunk (files already up are simply written again).
    for (let tries = 1; ; tries++) {
      try {
        execFileSync("npx", ["--yes", "wrangler@4", "r2", "bulk", "put", BUCKET, "--filename", list, "--concurrency", "5", local ? "--local" : "--remote"], { cwd: root, stdio: "inherit" });
        break;
      } catch (err) {
        if (tries >= 5) throw err;
        const wait = 30 * tries;
        console.log(`chunk failed, retrying in ${wait} s (try ${tries + 1} of 5)`);
        execFileSync("sleep", [String(wait)]);
      }
    }
    for (const t of chunk) state[t.key] = t.hash;
    writeFileSync(statePath, JSON.stringify(state, null, 0));
    console.log(`pushed ${Math.min(i + 500, todo.length)} of ${todo.length}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
