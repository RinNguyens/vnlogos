// What changed in each release: logos added, redrawn, renamed or removed, from the git history
// of logos/ and data/*.json between the v* tags. Writes data/changes.json, which is committed:
// CI and the release job check out one commit without tags, so the history is read here, once per
// release, and the file carries it from then on.
//   node scripts/changes.mjs           after bumping package.json for a release (HEAD counts as
//                                      that version until its tag exists), and commit the result
//   node scripts/changes.mjs --check   fail if data/changes.json is stale (needs the tags)
// Read by scripts/build.mjs (dist/changes.json, for `npx vnlogos check`) and scripts/web-assets.mjs
// (the /changes/ page and its Atom feed).
//
// data/changes.json:
//   releases  newest first: { version, date, added, redrawn, renamed, removed }. added and redrawn
//             list ids by kind; renamed is { from, to, name } with "kind:id" and the old name (a
//             logo can change kind, like youtube from tech to brand); removed is { kind, id, name }.
//   past      every file a release replaced, by content: the first 12 hex digits of its git blob
//             hash → "kind:id@version", where id is the logo's id today (renames followed) and
//             version the release that replaced it. Line icons are also keyed by their drawing
//             (what `add` inlines): drawingKey() in bin/component.js.
//   same      files a release re-encoded without changing the picture (data/reencoded.json, written
//             by scripts/svg/svg.mjs and png.mjs): old hash → the hash shipped now. Such a logo is not counted
//             as redrawn, and check calls the old file up to date. Should the new file be redrawn
//             later, the old one goes into past with it.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { drawingKey } from "../bin/component.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "data/changes.json");
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] });
const KINDS = { banks: "bank", brands: "brand", dishes: "dish", lines: "line", tech: "tech", flags: "flag" };
const SUFFIX = { brand: ["-wordmark"], bank: ["-mono", "-round"], dish: ["-seal"], tech: ["-mono", "-dark", "-round"] };
const { _note, ...REENCODED } = (() => { try { return JSON.parse(readFileSync(join(root, "data/reencoded.json"), "utf8")); } catch { return {}; } })();
/** Where a file ends up after every re-encoding, by its 12-digit hash. */
const follow = (h, seen = new Set()) => { while (REENCODED[h] && !seen.has(h)) { seen.add(h); h = REENCODED[h]; } return h; };

const semver = (v) => v.replace(/^v/, "").split(".").map(Number);
const newer = (a, b) => { const x = semver(a), y = semver(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };

export function readHistory() {
  const version = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
  const tags = git("tag", "-l", "v*").split("\n").filter((t) => /^v\d+\.\d+\.\d+$/.test(t)).sort(newer);
  if (!tags.length) throw new Error("No v* tags here: run `git fetch --tags` (a shallow clone has none).");
  const refs = tags.map((t) => ({ version: t.slice(1), ref: t }));
  // The release being prepared: package.json is bumped, the tag comes after the merge.
  if (!tags.includes(`v${version}`) && newer(version, tags.at(-1)) > 0) refs.push({ version, ref: "HEAD" });

  // A release keeps the date it was first written with, so the file stays the same once its tag
  // lands on the merge commit.
  let written = new Map();
  try { written = new Map(JSON.parse(readFileSync(out, "utf8")).releases.map((r) => [r.version, r.date])); } catch {}
  const snapshots = refs.map(({ version, ref }) => {
    const date = written.get(version) || git("log", "-1", "--format=%cs", ref).trim();
    const blobs = new Map();
    for (const row of git("ls-tree", "-r", ref, "--", "logos/").split("\n").filter(Boolean)) {
      const [info, path] = row.split("\t");
      blobs.set(path.slice("logos/".length), info.split(" ")[2]);
    }
    const data = {};
    for (const [dir, kind] of Object.entries(KINDS)) {
      let json;
      try { json = JSON.parse(git("show", `${ref}:data/${dir}.json`)); } catch { json = []; }
      const list = Array.isArray(json) ? json : json.logos || [];
      data[kind] = new Map(list.map((e) => [e.id, e]));
    }
    // Files grouped by the logo they belong to: "bank:vcb" → { "banks/vcb.svg": blob, … }.
    const entries = new Map();
    for (const [file, blob] of blobs) {
      const [dir, name] = file.split("/");
      const kind = KINDS[dir];
      if (!kind || !/\.(svg|png)$/.test(name)) continue;
      const id = idOf(kind, name.replace(/\.(svg|png)$/, ""), data[kind], file);
      const key = `${kind}:${id}`;
      if (!entries.has(key)) entries.set(key, { kind, id, name: data[kind].get(id)?.name ?? id, files: new Map() });
      entries.get(key).files.set(file, blob);
    }
    return { version, ref, date, entries };
  });
  return snapshots;
}

function idOf(kind, base, ids, file) {
  // A flag's files are named by its code, its id has "flag-" in front.
  if (kind === "flag") return `flag-${base.replace(/-(?:square|round)$/, "")}`;
  if (kind === "tech") for (const e of ids.values()) if (Object.values(e.files || {}).includes(file)) return e.id;
  if (ids.has(base)) return base;
  for (const s of SUFFIX[kind] || []) if (base.endsWith(s) && ids.has(base.slice(0, -s.length))) return base.slice(0, -s.length);
  return base;
}

// A round icon added beside a bank or tech logo, or a wordmark beside a brand tile, is not a new drawing of the logo.
const same = (a, b) => [...b.keys()].every((f) => a.has(f) || /^(?:(?:banks|tech)\/.+-round|brands\/.+-wordmark)\.svg$/.test(f)) && [...a].every(([f, h]) => b.get(f) === h || (b.has(f) && follow(h.slice(0, 12)) === b.get(f).slice(0, 12)));
const byKind = (list) => {
  const o = {};
  for (const { kind, id } of list.sort((a, b) => a.kind.localeCompare(b.kind) || a.id.localeCompare(b.id))) (o[kind] ||= []).push(id);
  return o;
};

export function buildChanges(snapshots = readHistory()) {
  const releases = [];
  const past = new Map(); // blob → { key, until }
  const recoded = new Set(); // 12-digit hashes of shipped files that were only re-encoded
  const renamedTo = new Map(); // old key → new key
  for (let i = 0; i < snapshots.length; i++) {
    const cur = snapshots[i], prev = snapshots[i - 1];
    const added = [], removed = [], redrawn = [], renamed = [];
    if (prev) {
      for (const [key, e] of cur.entries) {
        const before = prev.entries.get(key);
        if (!before) added.push(e);
        else if (!same(before.files, e.files)) redrawn.push(e);
      }
      for (const [key, e] of prev.entries) if (!cur.entries.has(key)) removed.push(e);
      // A logo that left under one id and came back under another with the same file was renamed;
      // one that left one kind for another under the same id moved.
      for (const gone of [...removed]) {
        const blobs = new Set(gone.files.values());
        const twin = added.find((a) => a.kind === gone.kind && [...a.files.values()].some((h) => blobs.has(h))) || added.find((a) => a.id === gone.id);
        if (!twin) continue;
        renamed.push({ from: `${gone.kind}:${gone.id}`, to: `${twin.kind}:${twin.id}`, name: gone.name });
        renamedTo.set(`${gone.kind}:${gone.id}`, `${twin.kind}:${twin.id}`);
        removed.splice(removed.indexOf(gone), 1);
        added.splice(added.indexOf(twin), 1);
      }
      // Every file of the previous release that this one no longer ships, by content.
      const now = new Set([...cur.entries.values()].flatMap((e) => [...e.files.values()]));
      for (const [key, e] of prev.entries) for (const h of e.files.values()) {
        if (now.has(h) || past.has(h)) continue;
        if (follow(h.slice(0, 12)) !== h.slice(0, 12)) { recoded.add(h.slice(0, 12)); continue; }
        past.set(h, { key, until: cur.version, line: e.kind === "line" });
      }
    } else {
      added.push(...cur.entries.values());
    }
    releases.push({
      version: cur.version, date: cur.date,
      added: byKind(added), redrawn: byKind(redrawn),
      renamed: renamed.sort((a, b) => a.from.localeCompare(b.from)),
      removed: removed.map(({ kind, id, name }) => ({ kind, id, name })).sort((a, b) => a.id.localeCompare(b.id)),
    });
  }
  const latest = (key) => { while (renamedTo.has(key)) key = renamedTo.get(key); return key; };
  const shipped = new Set([...snapshots.at(-1).entries.values()].flatMap((e) => [...e.files.values()]));
  const map = {};
  const lines = [...past].filter(([h, p]) => p.line && !shipped.has(h)).map(([h]) => h);
  const bodies = lines.length ? catBlobs(lines) : new Map();
  for (const [h, p] of [...past].sort(([a], [b]) => a.localeCompare(b))) {
    if (shipped.has(h)) continue; // came back in a later release
    const value = `${latest(p.key)}@${p.until}`;
    map[h.slice(0, 12)] = value;
    if (bodies.has(h)) map[drawingKey(bodies.get(h))] = value;
  }
  // A re-encoded file is as current as the file it became: shipped now, or replaced since.
  const shippedShort = new Set([...shipped].map((h) => h.slice(0, 12)));
  const kept = {};
  for (const h of recoded) {
    const to = follow(h);
    if (shippedShort.has(to)) kept[h] = to;
    else if (map[to]) map[h] = map[to];
  }
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
  return { releases: releases.reverse(), past: sorted(map), same: sorted(kept) };
}

/** Contents of many blobs in one git call. */
function catBlobs(hashes) {
  const buf = execFileSync("git", ["cat-file", "--batch"], { cwd: root, input: hashes.join("\n") + "\n", maxBuffer: 1 << 28 });
  const result = new Map();
  let at = 0;
  for (const h of hashes) {
    const nl = buf.indexOf(10, at);
    const [, , size] = buf.subarray(at, nl).toString().split(" ");
    result.set(h, buf.subarray(nl + 1, nl + 1 + Number(size)).toString("utf8"));
    at = nl + 1 + Number(size) + 1;
  }
  return result;
}

export const render = (changes) => JSON.stringify({
  _note: "Written by scripts/changes.mjs from the git history between v* tags. Run it when preparing a release; do not edit by hand.",
  ...changes,
}, null, 1).replace(/\[\n\s+((?:"[^"\n]*",?\n\s*)+)\]/g, (_, items) => `[${items.replace(/\n\s*/g, " ").trim()}]`) + "\n";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const text = render(buildChanges());
  if (process.argv.includes("--check")) {
    let committed = "";
    try { committed = readFileSync(out, "utf8"); } catch {}
    if (committed !== text) { console.error("data/changes.json is out of date: run node scripts/changes.mjs and commit it."); process.exit(1); }
    console.log("data/changes.json is up to date.");
  } else {
    writeFileSync(out, text);
    const { releases, past } = JSON.parse(text);
    const n = (o) => Object.values(o).reduce((s, l) => s + l.length, 0);
    for (const r of releases) console.log(`${r.version.padEnd(7)} ${r.date}  +${n(r.added)} added, ${n(r.redrawn)} redrawn, ${r.renamed.length} renamed, ${r.removed.length} removed`);
    console.log(`data/changes.json: ${releases.length} releases, ${Object.keys(past).length} replaced files`);
  }
}
