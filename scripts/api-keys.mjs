// API keys for vnlogos.com/api/address, made and revoked by the owner. There is no sign-up page.
//   node scripts/api-keys.mjs new "Công ty A" --note "app chi tiêu, liên hệ qua Zalo" --remote
//   node scripts/api-keys.mjs list --remote
//   node scripts/api-keys.mjs revoke <id> --remote
// --remote writes to the production D1 (vnlogos-sponsors), --local to the one `wrangler dev` uses; one
// of the two must be given, so production is never touched by accident.
// `new` prints the key once. Only its SHA-256 is stored, so a lost key cannot be shown again: revoke
// it and make another. A revoked key stops working within a minute (worker/keys.js trusts a key it
// has looked up for that long). Uses the Cloudflare login of `npx wrangler@4 login`.
// Tables: worker/schema.sql (run it once with `d1 execute … --file worker/schema.sql`).
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { newKey } from "../worker/keys.js";

const DB = "vnlogos-sponsors";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const remote = args.includes("--remote"), local = args.includes("--local");
const note = flag("--note") ?? "";
const [cmd, arg] = args.filter((a) => !a.startsWith("--"));

const usage = () => {
  console.error('Usage: node scripts/api-keys.mjs new "<name>" [--note "<note>"] | list | revoke <id>   (--remote or --local)');
  process.exit(1);
};
if (!cmd || remote === local) usage();

/** A SQL string literal. Names come from the owner's own command line; quotes are doubled anyway. */
const lit = (s) => {
  if (/[\u0000-\u001f]/.test(s)) throw new Error("No control characters in names or notes");
  return `'${String(s).replace(/'/g, "''")}'`;
};
function sql(command) {
  const out = execFileSync("npx", ["--yes", "wrangler@4", "d1", "execute", DB, remote ? "--remote" : "--local", "--json", "--command", command], {
    cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"],
  });
  return JSON.parse(out).flatMap((r) => r.results || []);
}

if (cmd === "new") {
  if (!arg?.trim()) usage();
  const { id, key, hash } = await newKey();
  sql(`INSERT INTO api_keys (id, hash, name, note, created) VALUES (${lit(id)}, ${lit(hash)}, ${lit(arg.trim())}, ${lit(note.trim())}, ${lit(new Date().toISOString())})`);
  console.log(`\nKey for ${arg.trim()} (id ${id}), on ${remote ? "vnlogos.com" : "wrangler dev"}:\n\n  ${key}\n`);
  console.log("It is shown only now. Send it to them privately; they send it as `Authorization: Bearer <key>`.");
} else if (cmd === "list") {
  const since = new Date(Date.now() + 7 * 3600e3 - 29 * 864e5).toISOString().slice(0, 10);
  const rows = sql(`SELECT k.id, k.name, k.note, substr(k.created, 1, 10) AS created, substr(k.revoked, 1, 10) AS revoked,
    COALESCE(SUM(u.calls), 0) AS calls_30d, COALESCE(SUM(u.matched), 0) AS found_30d
    FROM api_keys k LEFT JOIN api_usage u ON u.key_id = 'address:' || k.id AND u.day >= ${lit(since)}
    GROUP BY k.id ORDER BY k.created`);
  if (rows.length) console.table(rows);
  else console.log("No keys yet.");
} else if (cmd === "revoke") {
  if (!/^[a-z0-9]{8}$/.test(arg || "")) usage();
  const rows = sql(`UPDATE api_keys SET revoked = ${lit(new Date().toISOString())} WHERE id = ${lit(arg)} AND revoked IS NULL RETURNING id, name`);
  console.log(rows.length ? `Revoked ${rows[0].id} (${rows[0].name}). It stops working within a minute.` : `No live key with id ${arg}.`);
} else usage();
