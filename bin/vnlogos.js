#!/usr/bin/env node
// vnlogos command line. Run `npx vnlogos help`.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { homedir } from "node:os";
import {
  UsageError, addComponents, all, byId, detectFramework, files, find as lookup, flagGroups, fold, hasFile, lineById, lineEntries, logosDir, meta, near,
  pkgDir, posix, projectRoot, record, regions, search, techGroups,
} from "./catalog.js";
import { componentFile, drawingKey, fileKey, sfcFile } from "./component.js";

const kindFlags = { banks: "bank", brands: "brand", dishes: "dish", lines: "line", tech: "tech", flags: "flag" };

const colour = (stream) => Boolean(stream.isTTY) && !process.env.NO_COLOR;
const paint = (on) => (code) => (s) => (on ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const out = paint(colour(process.stdout));
const err = paint(colour(process.stderr));
const dim = out(2), bold = out(1), green = out(32), cyan = out(36);
const red = err(31), errCyan = err(36);

function fail(message) {
  console.error(red("✗ ") + message);
  process.exit(1);
}

// ---------- Arguments ----------

const known = {
  add: { dir: "value", js: true, ts: true, overwrite: true, lines: true, react: true, vue: true, svelte: true },
  list: { banks: true, brands: true, dishes: true, lines: true, tech: true, flags: true, json: true },
  info: { lines: true, json: true },
  skill: { dir: "value", global: true, overwrite: true },
  copy: { banks: true, brands: true, dishes: true, lines: true, tech: true, flags: true, overwrite: true },
  check: { json: true },
  mcp: {},
};
const [rawCommand = "help", ...rest] = process.argv.slice(2);
const command = rawCommand === "-h" || rawCommand === "--help" ? "help" : rawCommand;
if (command !== "help" && !Object.hasOwn(known, command)) fail(`Unknown command "${rawCommand}". Run npx vnlogos help.`);
const flags = new Map();
const args = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a === "-h" || a === "--help") { flags.set("help", true); continue; }
  if (!a.startsWith("-") || a === "-") { args.push(a); continue; }
  const eq = a.indexOf("=");
  const key = a.slice(a.startsWith("--") ? 2 : 1, eq === -1 ? undefined : eq);
  const spec = known[command]?.[key];
  if (!spec) fail(`Unknown option "${a}" for ${command}. Run npx vnlogos help.`);
  if (spec === "value") {
    const value = eq === -1 ? rest[++i] : a.slice(eq + 1);
    if (!value || value.startsWith("-")) fail(`--${key} needs a value, e.g. --${key} src/components/logos`);
    flags.set(key, value);
  } else {
    if (eq !== -1) fail(`--${key} takes no value.`);
    flags.set(key, true);
  }
}

// A logo id wins over a line icon with the same id (bun-bo-hue, mi-quang); --lines prefers the icon.
const find = (id) => lookup(id, flags.has("lines"));

function suggest(id) {
  const ids = near(id);
  return ids.length ? ` Did you mean ${ids.map(errCyan).join(", ")}?` : " Run `npx vnlogos list` to see every id.";
}

/** info prints indented JSON; list prints one entry per line, which keeps the whole catalogue short. */
const json = (value, oneLine) =>
  console.log(oneLine ? (value.length ? `[\n${value.map((v) => JSON.stringify(v)).join(",\n")}\n]` : "[]") : JSON.stringify(value, null, 2));

function ensureDir(dir) {
  if (existsSync(dir) && !statSync(dir).isDirectory()) fail(`${relative(process.cwd(), dir) || dir} is a file, not a folder.`);
  try {
    mkdirSync(dir, { recursive: true });
  } catch (e) {
    fail(`Cannot create ${dir}: ${e.code || e.message}`);
  }
}

// ---------- Commands ----------

const commands = {
  help() {
    console.log(`${bold("vnlogos")} ${dim(meta.version)} · ${meta.banks.length} banks, ${meta.brands.length} brands, ${meta.dishes.length} dishes and ${lineEntries.length} line icons from Vietnam, ${(meta.tech || []).length} tech logos and ${(meta.flags || []).length} country flags

${bold("Usage")}
  npx vnlogos add <id...>       Write React, Vue or Svelte components (logos and line icons) into your project
  npx vnlogos list [query]      List ids (--banks, --brands, --dishes, --lines, --tech or --flags to narrow)
  npx vnlogos info <id...>      Colours, provinces, groups, files and aliases
  npx vnlogos copy <dir>        Copy the logo files (PNG/SVG) into a folder (--banks, --brands, --dishes, --lines, --tech, --flags)
  npx vnlogos skill             Teach your coding agent vnlogos: writes .claude/skills/vnlogos/SKILL.md
  npx vnlogos check [dir]       Find logos added or copied with vnlogos that a newer release changed (exit 1 in CI)
  npx vnlogos mcp               Run the MCP server (stdio) so Claude Code, Cursor or Copilot can search and add logos

${bold("add options")}
  --react, --vue, --svelte
                    The kind of component (default: what package.json depends on, else React)
  --dir <path>      Where components go (default: src/components/logos or components/logos,
                    src/lib/components/logos in SvelteKit)
  --js              Write JavaScript (default when the project has no tsconfig.json)
  --ts              Write TypeScript even without a tsconfig.json
  --overwrite       Replace files that already exist (also for copy)
  --lines           Take the line icon when an id is also a dish (bun-bo-hue, mi-quang)

${bold("list, info and check")}
  --json            Print JSON for scripts and agents (info adds files with jsDelivr URLs)

${bold("skill options")}
  --global          Install for every project, in ~/.claude/skills
  --dir <path>      Another skills folder, e.g. .agents/skills or .cursor/skills
  --overwrite       Replace a skill installed earlier

${bold("Examples")}
  npx vnlogos add vcb tcb highlands
  npx vnlogos add pho-bo bun-bo-hue com-tam
  npx vnlogos add khue-van-cac cho-noi-cai-rang
  npx vnlogos add python react golang
  npx vnlogos add flag-vn flag-jp
  npx vnlogos add vcb pho-bo --vue
  npx vnlogos list coffee
  npx vnlogos list --dishes hue
  npx vnlogos list --lines "ha noi"
  npx vnlogos list --tech database
  npx vnlogos list --flags asia
  npx vnlogos copy public/logos --banks
  npx vnlogos copy public/logos --lines
  npx vnlogos copy public/logos --tech
  npx vnlogos copy public/logos --flags
  npx vnlogos info vcb --json
  npx vnlogos skill
  npx vnlogos@latest check
  claude mcp add vnlogos -- npx -y vnlogos mcp`);
  },

  add() {
    if (!args.length) fail("Name at least one logo or icon: npx vnlogos add vcb highlands khue-van-cac");
    if (flags.has("js") && flags.has("ts")) fail("Pick one of --js and --ts.");
    const picked = ["react", "vue", "svelte"].filter((f) => flags.has(f));
    if (picked.length > 1) fail(`Pick one of ${picked.map((f) => `--${f}`).join(", ")}.`);
    let done;
    try {
      done = addComponents(args, {
        framework: picked[0],
        dir: flags.get("dir"),
        ts: flags.has("js") ? false : flags.has("ts") || undefined,
        overwrite: flags.has("overwrite"),
        lines: flags.has("lines"),
      });
    } catch (e) {
      if (e instanceof UsageError) fail(e.message);
      throw e;
    }
    for (const p of done.problems) {
      console.error(red("✗ ") + p.message + (p.reason === "unknown" ? suggest(p.id) : ""));
      process.exitCode = 1;
    }
    for (const r of done.results) {
      const rel = relative(process.cwd(), r.file);
      if (r.status === "kept") { console.log(dim(`• ${rel} exists, kept (use --overwrite)`)); continue; }
      const also = r.alsoLineIcon ? dim(`  (also a line icon: add --lines)`) : "";
      console.log(`${green("✓")} ${rel}  ${dim(`<${r.component} />`)}${also}`);
    }
    if (done.importLine) console.log(dim(`\n${done.importLine}`));
  },

  list() {
    const only = Object.keys(kindFlags).filter((k) => flags.has(k)).map((k) => kindFlags[k]);
    const rows = search(args.join(" "), only);
    if (flags.has("json")) return json(rows.map((row) => record(row, false)), true);
    if (!rows.length) fail(`Nothing matches "${args.join(" ")}".`);
    const width = Math.max(...rows.map(({ e }) => e.id.length));
    for (const row of rows) {
      const { kind, e } = row;
      const note = kind === "bank" ? "bank" : kind === "dish" ? `dish · ${e.place}`
        : kind === "tech" ? `tech · ${e.categories.map((c) => techGroups.get(c) || c).join(", ")}`
        : kind === "flag" ? `flag · ${[flagGroups[e.group], e.names.vi !== e.name && e.names.vi].filter(Boolean).join(", ")}`
        : kind === "line" ? `line icon · ${[e.place, e.provinceName].filter(Boolean).join(", ")}`
        : e.category;
      console.log(`${cyan(e.id.padEnd(width))}  ${e.name}  ${dim(note + (hasFile(row) ? "" : " · no file yet"))}`);
    }
    const icons = rows.filter((r) => r.kind === "line").length;
    const logos = rows.length - icons;
    console.log(dim(`\n${[logos && `${logos} logos`, icons && `${icons} line icons`].filter(Boolean).join(", ")}`));
  },

  info() {
    if (!args.length) fail("Name an id: npx vnlogos info vcb");
    if (flags.has("json")) {
      const found = [];
      for (const id of args) {
        const hit = find(id);
        if (hit) found.push(record(hit, true));
        else { console.error(red("✗ ") + `No logo or line icon "${id}".` + suggest(id)); process.exitCode = 1; }
      }
      return json(found);
    }
    args.forEach((id, i) => {
      const hit = find(id);
      if (!hit) { console.error(red("✗ ") + `No logo or line icon "${id}".` + suggest(id)); process.exitCode = 1; return; }
      if (i > 0) console.log("");
      const { e, kind } = hit;
      const line = (k, v) => console.log(`${dim(k.padEnd(11))} ${v}`);
      console.log(bold(e.name) + dim(`  ${e.id} · ${kind === "line" ? "line icon" : kind}`));
      if (kind === "line") {
        line("Province", e.provinceName + (e.oldProvince && fold(e.oldProvince) !== fold(e.provinceName) ? dim(` (before 1 Jul 2025: ${e.oldProvince})`) : ""));
        if (e.place) line("Place", e.place);
        line("Region", regions[e.region] || e.region);
        line("File", `logos/${e.logo.file} (24×24, stroke currentColor)`);
        line("React", `<LineIcon icon="${e.id}" />  ${dim('from "vnlogos/react"')}`);
      } else if (kind === "tech") {
        line("Group", e.categories.map((c) => techGroups.get(c) || c).join(", "));
        if (e.hex) line("Colour", e.hex);
        if (e.aliases.length) line("Also", e.aliases.join(", "));
        for (const [v, f] of Object.entries(e.logos)) line(v === "icon" ? "Colour" : v === "mono" ? "Mono" : "Dark", `logos/${f.file}`);
        if (e.website) line("Website", e.website);
        if (e.guidelines) line("Guidelines", e.guidelines);
        line("React", `<TechLogo tech="${e.id}" />  ${dim('from "vnlogos/react"')}`);
      } else if (kind === "flag") {
        line("Vietnamese", e.names.vi);
        line("Group", flagGroups[e.group]);
        line("Codes", [e.code, e.alpha3, e.numeric].filter(Boolean).join(", "));
        line("Colours", e.colors.join(", "));
        for (const [v, f] of Object.entries(e.logos)) line(v === "icon" ? "4:3" : v === "square" ? "Square" : "Round", `logos/${f.file}`);
        line("React", `<FlagIcon flag="${e.code}" />  ${dim('from "vnlogos/react"')}`);
      } else if (kind === "brand") {
        line("Category", e.category);
        line("Colours", `${e.background} tile, ${e.foreground} mark "${e.mark}"`);
        if (e.aliases.length) line("Statements", e.aliases.join(", "));
        line("File", e.logo ? `logos/${e.logo.file} (${e.logo.width}×${e.logo.height})` : "none yet");
        if (e.wordmark) line("Wordmark", `logos/${e.wordmark.file} (${e.wordmark.width}×${e.wordmark.height})`);
      } else if (kind === "dish") {
        line("English", e.english);
        line("From", `${e.place} · ${regions[e.region]}`);
        line("Colours", `${e.background} tile, ${e.color} seal ring`);
        line("Icon", `logos/${e.logos.icon.file}`);
        line("Seal", `logos/${e.logos.seal.file}`);
        console.log(dim(`\n${e.description}`));
      } else {
        line("Colours", `${e.color} primary, ${e.accent} accent`);
        for (const [v, f] of Object.entries(e.logos)) line(v === "color" ? "Colour" : "Mono", `logos/${f.file}`);
        if (!e.logos.color) line("File", "none yet");
        line("Cards", e.cardsUrl);
      }
      const clash = kind === "line" ? byId.has(e.id) : lineById.has(e.id);
      if (clash) console.log(dim(`\nAlso a ${kind === "line" ? byId.get(e.id).kind : "line icon"}: ${kind === "line" ? "drop" : "add"} --lines to see it.`));
      if (hasFile(hit)) console.log(dim(`\nnpx vnlogos add ${e.id}${kind === "line" && clash ? " --lines" : ""}`));
      else console.log(dim(`\nNo file yet, so there is nothing to add.`));
    });
  },

  copy() {
    const target = args[0];
    if (!target) fail("Name a folder: npx vnlogos copy public/logos");
    if (args.length > 1) fail(`copy takes one folder; got ${args.join(", ")}.`);
    const counts = { brands: meta.brands.length, banks: meta.banks.length, dishes: meta.dishes.length, lines: lineEntries.length, tech: (meta.tech || []).length, flags: (meta.flags || []).length };
    const nouns = { brands: "brand logos", banks: "bank logos", dishes: "dishes", lines: "line icons", tech: "tech logos", flags: "flags" };
    const kinds = Object.keys(kindFlags);
    const only = kinds.filter((k) => flags.has(k));
    ensureDir(resolve(target));
    for (const kind of only.length ? only : kinds) {
      const dest = resolve(target, kind);
      ensureDir(dest);
      const names = readdirSync(join(logosDir, kind));
      let kept = 0;
      for (const name of names) {
        const to = join(dest, name);
        if (existsSync(to) && !flags.has("overwrite")) { kept++; continue; }
        cpSync(join(logosDir, kind, name), to);
      }
      const files = names.length !== counts[kind] ? ` (${names.length} files)` : "";
      const note = kept ? dim(`, ${kept} existing files kept (use --overwrite)`) : "";
      console.log(`${green("✓")} ${counts[kind]} ${nouns[kind]}${files} → ${relative(process.cwd(), dest) || "."}${note}`);
    }
  },

  async mcp() {
    if (args.length) fail(`mcp takes no arguments; got ${args.join(", ")}.`);
    const { serve } = await import("./mcp.js");
    serve();
  },

  skill() {
    if (args.length) fail(`skill takes no ids; got ${args.join(", ")}. Use --dir <path> to choose the folder.`);
    if (flags.has("global") && flags.has("dir")) fail("Pick one of --global and --dir.");
    const source = join(pkgDir, "skills/vnlogos");
    const parent = flags.has("dir") ? resolve(flags.get("dir"))
      : flags.has("global") ? join(homedir(), ".claude/skills")
      : join(projectRoot(), ".claude/skills");
    const dest = join(parent, "vnlogos");
    const shown = flags.has("global") ? posix(join("~", relative(homedir(), dest))) : relative(process.cwd(), dest) || ".";
    if (existsSync(join(dest, "SKILL.md")) && !flags.has("overwrite")) {
      console.log(dim(`• ${shown}/SKILL.md exists, kept (use --overwrite to update it to ${meta.version})`));
      return;
    }
    ensureDir(dest);
    cpSync(source, dest, { recursive: true });
    console.log(`${green("✓")} ${shown}/SKILL.md  ${dim(`vnlogos ${meta.version}`)}`);
    console.log(dim(`\nYour agent now finds logos with npx vnlogos list --json. Other agents: npx skills add RinNguyens/vnlogos`));
  },

  check() {
    if (args.length > 1) fail(`check takes one folder; got ${args.join(", ")}.`);
    const start = args[0] ? resolve(args[0]) : projectRoot();
    if (!existsSync(start) || !statSync(start).isDirectory()) fail(`${args[0]} is not a folder.`);
    const report = scan(start);
    const commands = updates(report);
    const stale = report.filter((r) => r.state === "outdated" || r.state === "removed");
    if (flags.has("json")) {
      json({ version: meta.version, files: report, upToDate: report.filter((r) => r.state === "ok").length, outOfDate: stale.length, update: commands });
    } else if (!report.length) {
      console.log(dim(`No logos from vnlogos in ${relative(process.cwd(), start) || "."}: nothing to check.`));
    } else {
      for (const r of report) {
        if (r.state === "outdated") console.log(`${red("✗")} ${r.file}  ${r.name}, ${dim(`from before ${r.changed}`)}${r.note ? dim(` · ${r.note}`) : ""}`);
        else if (r.state === "removed") console.log(`${red("✗")} ${r.file}  ${r.name}, ${dim(`removed from vnlogos in ${r.changed}: delete this file`)}`);
        else if (r.state === "edited") console.log(dim(`• ${r.file}  changed by hand, not checked`));
      }
      const ok = report.filter((r) => r.state === "ok").length;
      if (ok) console.log(`${green("✓")} ${ok} ${ok === 1 ? "file" : "files"} up to date with vnlogos ${meta.version}`);
      if (stale.length) {
        console.log(`\n${bold(`${stale.length} out of date.`)}${commands.length ? " Update with:" : ""}`);
        for (const c of commands) console.log(`  ${cyan(c)}`);
        const gone = stale.filter((r) => r.delete).length;
        if (gone) console.log(`${commands.length ? "Then delete" : "Delete"} the ${gone === 1 ? "file" : `${gone} files`} marked “delete” above.`);
      }
    }
    if (stale.length) process.exitCode = 1;
  },
};

// ---------- check ----------
// Files are known by content. A component embeds its logo files as data URIs (a line icon inlines
// its drawing), and copy writes the files themselves, so each is hashed and looked up among the
// files this version ships and the ones earlier releases shipped (dist/changes.json).

const SKIP_DIRS = new Set(["node_modules", "dist", "build", "out", "coverage", "vendor", "target", "Pods", "DerivedData"]);
const CREDIT = "from vnlogos (https://github.com/RinNguyens/vnlogos)";
const MAX_BYTES = 8 << 20;

function shipped() {
  const now = new Map();
  for (const hit of all) {
    for (const f of files(hit)) {
      const bytes = readFileSync(join(pkgDir, f.path));
      now.set(fileKey(bytes), { hit, file: f.path.slice("logos/".length) });
      if (hit.kind === "line") now.set(drawingKey(bytes.toString("utf8")), { hit, file: f.path.slice("logos/".length) });
    }
  }
  let past = {}, same = {};
  try { ({ past, same = {} } = JSON.parse(readFileSync(join(pkgDir, "dist/changes.json"), "utf8"))); } catch {}
  return { now, past, same };
}

/** Every vnlogos component or file under `start`: its state, and what `add` or `copy` would need. */
function scan(start) {
  const { now, past, same } = shipped();
  const kinds = { bank: "banks", brand: "brands", dish: "dishes", line: "lines", tech: "tech", flag: "flags" };
  const report = [];
  const look = (key) => {
    if (now.has(key)) return { state: "ok", ...now.get(key) };
    // re-encoded since (smaller, same picture): still up to date
    if (same[key] && now.has(same[key])) return { state: "ok", ...now.get(same[key]) };
    const was = past[key];
    if (!was) return null;
    const [, kind, id, changed] = was.match(/^(\w+):(.+)@(.+)$/);
    const hit = kind === "line" ? lineById.get(id) : byId.get(id);
    return hit && hit.kind === kind ? { state: "outdated", hit, changed } : { state: "removed", kind, id, changed };
  };
  const walk = (dir) => {
    let names;
    try { names = readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const d of names.sort((a, b) => a.name.localeCompare(b.name))) {
      const path = join(dir, d.name);
      if (d.isDirectory()) { if (!d.name.startsWith(".") && !SKIP_DIRS.has(d.name)) walk(path); continue; }
      if (!d.isFile()) continue;
      const ext = d.name.slice(d.name.lastIndexOf(".") + 1);
      if (!["png", "svg", "jsx", "tsx", "vue", "svelte"].includes(ext)) continue;
      let bytes;
      try { if (statSync(path).size > MAX_BYTES) continue; bytes = readFileSync(path); } catch { continue; }
      const file = posix(relative(process.cwd(), path));
      if (ext === "png" || ext === "svg") {
        // An SVG checked out with CRLF line ends (git on Windows) is the same file as the LF one shipped.
        const lf = ext === "svg" && bytes.includes(13) ? Buffer.from(bytes.toString("utf8").replace(/\r\n/g, "\n")) : null;
        const found = look(fileKey(bytes)) ?? (lf && look(fileKey(lf)));
        if (found) report.push(row(file, found, { copied: path }));
        continue;
      }
      const text = bytes.toString("utf8");
      if (!text.includes(CREDIT)) continue;
      const keys = [...text.matchAll(/data:image\/(?:svg\+xml|png);base64,([A-Za-z0-9+/=]+)/g)].map((m) => fileKey(Buffer.from(m[1], "base64")));
      const title = text.indexOf("</title>"), end = text.lastIndexOf("</svg>");
      if (!keys.length && title !== -1 && end > title) keys.push(drawingKey(text.slice(title, end + 6)));
      const found = keys.map(look);
      const pick = found.find((f) => f && f.state !== "ok") || (found.length && found.every(Boolean) ? found[0] : null);
      const fw = ext === "vue" ? "vue" : ext === "svelte" ? "svelte" : "react";
      const ts = ext === "tsx" || /<script[^>]*lang="ts"/.test(text);
      report.push(pick ? row(file, pick, { component: path, fw, ts, ext }) : { file, state: "edited" });
    }
  };
  walk(start);
  return report;

  function row(file, found, where) {
    if (found.state === "removed") {
      const name = found.id;
      return { file, state: "removed", kind: found.kind, id: found.id, name, changed: found.changed, delete: true };
    }
    const { hit } = found;
    const r = { file, state: found.state, kind: hit.kind, id: hit.e.id, name: hit.e.name, ...(found.changed ? { changed: found.changed } : {}) };
    if (found.state !== "outdated") return r;
    if (where.component) {
      const base = where.fw === "react" ? componentFile(hit.e.id, hit.kind) : sfcFile(hit.e.id, hit.kind);
      const expected = `${base}.${where.ext}`;
      Object.assign(r, { via: "add", dir: posix(relative(process.cwd(), dirname(where.component))) || ".", framework: where.fw, ts: where.ts });
      if (basenameOf(where.component) !== expected) r.note = `add writes ${expected}: move your changes over and delete this file`;
    } else {
      const parent = dirname(where.copied);
      const current = files(hit).map((f) => f.path.slice("logos/".length));
      const stem = (f) => basenameOf(f).replace(/\.(svg|png)$/, "");
      const same = current.find((f) => basenameOf(f) === basenameOf(where.copied));
      // A PNG that became an SVG keeps its name but not its extension: bidv.png → bidv.svg.
      const next = same || current.find((f) => stem(f) === stem(where.copied)) || current[0];
      if (!same && existsSync(join(parent, basenameOf(next)))) {
        // The new file is already beside it (copy --overwrite ran): only the old one is left to go.
        Object.assign(r, { delete: true, note: `replaced by ${basenameOf(next)}: delete this file` });
        return r;
      }
      if (basenameOf(parent) === kinds[hit.kind]) Object.assign(r, { via: "copy", dir: posix(relative(process.cwd(), dirname(parent))) || ".", group: kinds[hit.kind] });
      else r.url = `https://cdn.jsdelivr.net/npm/vnlogos@${meta.version}/logos/${next}`;
      if (!same) Object.assign(r, { delete: true, note: `now ${next}${r.via ? "" : ` (${r.url})`}: delete this file once you have the new one` });
      else if (r.url) r.note = `download ${r.url}`;
    }
    return r;
  }
}

const basenameOf = (p) => p.slice(Math.max(p.lastIndexOf("/"), p.lastIndexOf(sep)) + 1);
const shellArg = (s) => (/^[\w@%+=:,./-]+$/.test(s) ? s : `'${s.replace(/'/g, `'\\''`)}'`);

/** The add and copy commands that bring every out-of-date file up to this version. */
function updates(report) {
  const root = projectRoot();
  const defaultFw = detectFramework(root);
  const defaultTs = existsSync(join(root, "tsconfig.json"));
  const groups = new Map();
  for (const r of report) {
    if (r.state !== "outdated" || !r.via) continue;
    let cmd;
    if (r.via === "add") {
      const lines = r.kind === "line" && byId.has(r.id) ? " --lines" : "";
      const fw = r.framework !== defaultFw ? ` --${r.framework}` : "";
      const lang = r.ts !== defaultTs ? (r.ts ? " --ts" : " --js") : "";
      cmd = [`add`, `--dir ${shellArg(r.dir)} --overwrite${fw}${lang}${lines}`];
    } else {
      cmd = [`copy ${shellArg(r.dir)}`, `--${r.group} --overwrite`];
    }
    const key = cmd.join("|");
    if (!groups.has(key)) groups.set(key, { cmd, ids: new Set() });
    groups.get(key).ids.add(r.id);
  }
  return [...groups.values()].map(({ cmd: [head, tail], ids }) =>
    `npx vnlogos@${meta.version} ${head}${head === "add" ? ` ${[...ids].join(" ")}` : ""} ${tail}`);
}

if (flags.has("help") || command === "help") commands.help();
else if (Object.hasOwn(commands, command)) commands[command]();
else fail(`Unknown command "${rawCommand}". Run npx vnlogos help.`);
