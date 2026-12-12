#!/usr/bin/env node
// vnlogos command line. Run `npx vnlogos help`.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { componentFile, componentName, componentSource, drawingKey, fileKey, sfcFile, svelteSource, vueSource } from "./component.js";

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const logosDir = join(pkgDir, "logos");
const meta = JSON.parse(readFileSync(join(pkgDir, "dist/meta.json"), "utf8"));
const entries = [
  ...meta.banks.map((e) => ({ kind: "bank", e })),
  ...meta.brands.map((e) => ({ kind: "brand", e })),
  ...meta.dishes.map((e) => ({ kind: "dish", e })),
  ...(meta.tech || []).map((e) => ({ kind: "tech", e })),
];
const techGroups = new Map((meta.techCategories || []).map((c) => [c.slug, c.name]));
const lineEntries = (meta.lines || []).map((e) => ({ kind: "line", e }));
const byId = new Map(entries.map((x) => [x.e.id, x]));
const lineById = new Map(lineEntries.map((x) => [x.e.id, x]));
const all = [...entries, ...lineEntries];
const regions = { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" };
const kindFlags = { banks: "bank", brands: "brand", dishes: "dish", lines: "line", tech: "tech" };

const colour = (stream) => Boolean(stream.isTTY) && !process.env.NO_COLOR;
const paint = (on) => (code) => (s) => (on ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const out = paint(colour(process.stdout));
const err = paint(colour(process.stderr));
const dim = out(2), bold = out(1), green = out(32), cyan = out(36);
const red = err(31), errCyan = err(36);
const fold = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");
/** " Phở-Bò " → "pho-bo": ids are written without accents, in lower case. */
const normalize = (id) => fold(String(id ?? "").trim()).replace(/\s+/g, "-");
const posix = (p) => p.split(sep).join("/");

function fail(message) {
  console.error(red("✗ ") + message);
  process.exit(1);
}

// ---------- Arguments ----------

const known = {
  add: { dir: "value", js: true, ts: true, overwrite: true, lines: true, react: true, vue: true, svelte: true },
  list: { banks: true, brands: true, dishes: true, lines: true, tech: true, json: true },
  info: { lines: true, json: true },
  skill: { dir: "value", global: true, overwrite: true },
  copy: { banks: true, brands: true, dishes: true, lines: true, tech: true, overwrite: true },
  check: { json: true },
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
function find(id) {
  const key = normalize(id);
  return flags.has("lines") ? lineById.get(key) || byId.get(key) : byId.get(key) || lineById.get(key);
}

function suggest(id) {
  const q = normalize(id);
  if (!q) return " Run `npx vnlogos list` to see every id.";
  const words = q.split("-");
  const near = all
    .filter(({ e }) => e.id.includes(q) || words.every((w) => e.id.includes(w) || fold(e.name).includes(w)))
    .slice(0, 5)
    .map(({ e }) => e.id);
  return near.length ? ` Did you mean ${near.map(errCyan).join(", ")}?` : " Run `npx vnlogos list` to see every id.";
}

function hasFile({ kind, e }) {
  if (kind === "brand" || kind === "line") return Boolean(e.logo);
  return Boolean(e.logos && (e.logos.color || e.logos.icon));
}

/** Every file of an entry: its path in the package and a jsDelivr URL pinned to this version. */
function files({ kind, e }) {
  const list = kind === "brand" || kind === "line" ? (e.logo ? [["logo", e.logo]] : []) : Object.entries(e.logos || {});
  return list.map(([variant, f]) => ({
    variant,
    path: `logos/${f.file}`,
    url: `https://cdn.jsdelivr.net/npm/vnlogos@${meta.version}/logos/${f.file}`,
    format: f.format,
    width: f.width,
    height: f.height,
  }));
}

/** One entry as plain data for --json: what `info` shows, without colour codes. */
function record(hit, full) {
  const { kind, e } = hit;
  const { logo, logos, ...fields } = e;
  const clash = kind === "line" ? byId.has(e.id) : lineById.has(e.id);
  const base = full ? { kind, ...fields } : {
    kind, id: e.id, name: e.name,
    ...Object.fromEntries(["category", "categories", "aliases", "english", "place", "province", "provinceName", "region", "hex", "website"]
      .filter((k) => e[k] !== undefined).map((k) => [k, e[k]])),
  };
  return {
    ...base,
    hasFile: hasFile(hit),
    ...(full ? { files: files(hit) } : {}),
    add: hasFile(hit) ? `npx vnlogos add ${e.id}${kind === "line" && clash ? " --lines" : ""}` : null,
    // The same id is also a line icon (bun-bo-hue, mi-quang): how to get that one instead.
    ...(clash && kind !== "line" ? { addLineIcon: `npx vnlogos add ${e.id} --lines` } : {}),
  };
}

/** info prints indented JSON; list prints one entry per line, which keeps the whole catalogue short. */
const json = (value, oneLine) =>
  console.log(oneLine ? (value.length ? `[\n${value.map((v) => JSON.stringify(v)).join(",\n")}\n]` : "[]") : JSON.stringify(value, null, 2));

/** Folder holding the nearest package.json (or the current one), where tsconfig.json and src/ live. */
function projectRoot() {
  for (let dir = process.cwd(); ; dir = dirname(dir)) {
    if (existsSync(join(dir, "package.json"))) return dir;
    if (dirname(dir) === dir) return process.cwd();
  }
}

/** compilerOptions from tsconfig.json or jsconfig.json, comments and trailing commas allowed. */
function compilerOptions(root) {
  for (const name of ["tsconfig.json", "jsconfig.json"]) {
    const file = join(root, name);
    if (!existsSync(file)) continue;
    try {
      const text = readFileSync(file, "utf8")
        .replace(/("(?:[^"\\]|\\.)*")|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, (m, str) => str || "")
        .replace(/,(\s*[}\]])/g, "$1");
      return JSON.parse(text).compilerOptions || {};
    } catch {
      return {};
    }
  }
  return null;
}

/** How to import a component written into `dir`: through the project's "@/*" alias when it has one. */
function importPath(root, dir, base) {
  const options = compilerOptions(root);
  const target = options?.paths?.["@/*"]?.[0];
  if (target && target.endsWith("/*")) {
    const aliasRoot = resolve(root, options.baseUrl || ".", target.slice(0, -2));
    const inside = relative(aliasRoot, dir);
    if (!inside.startsWith("..") && !isAbsolute(inside)) return posix(join("@", inside, base));
  }
  const rel = posix(relative(root, join(dir, base)));
  return rel.startsWith(".") ? rel : `./${rel}`;
}

/** react, vue or svelte: the flag if one is given, else what the project's package.json depends on. */
function framework(root) {
  const picked = ["react", "vue", "svelte"].filter((f) => flags.has(f));
  if (picked.length > 1) fail(`Pick one of ${picked.map((f) => `--${f}`).join(", ")}.`);
  if (picked.length) return picked[0];
  return projectFramework(root);
}

function projectFramework(root) {
  let pkg = {};
  try {
    pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  } catch {}
  const deps = { ...pkg.peerDependencies, ...pkg.devDependencies, ...pkg.dependencies };
  if (deps.react || deps.next || deps["react-dom"]) return "react";
  if (deps.svelte || deps["@sveltejs/kit"]) return "svelte";
  if (deps.vue || deps.nuxt) return "vue";
  return "react";
}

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
    console.log(`${bold("vnlogos")} ${dim(meta.version)} · ${meta.banks.length} banks, ${meta.brands.length} brands, ${meta.dishes.length} dishes and ${lineEntries.length} line icons from Vietnam, and ${(meta.tech || []).length} tech logos

${bold("Usage")}
  npx vnlogos add <id...>       Write React, Vue or Svelte components (logos and line icons) into your project
  npx vnlogos list [query]      List ids (--banks, --brands, --dishes, --lines or --tech to narrow)
  npx vnlogos info <id...>      Colours, provinces, groups, files and aliases
  npx vnlogos copy <dir>        Copy the logo files (PNG/SVG) into a folder (--banks, --brands, --dishes, --lines, --tech)
  npx vnlogos skill             Teach your coding agent vnlogos: writes .claude/skills/vnlogos/SKILL.md
  npx vnlogos check [dir]       Find logos added or copied with vnlogos that a newer release changed (exit 1 in CI)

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
  npx vnlogos add vcb pho-bo --vue
  npx vnlogos list coffee
  npx vnlogos list --dishes hue
  npx vnlogos list --lines "ha noi"
  npx vnlogos list --tech database
  npx vnlogos copy public/logos --banks
  npx vnlogos copy public/logos --lines
  npx vnlogos copy public/logos --tech
  npx vnlogos info vcb --json
  npx vnlogos skill
  npx vnlogos@latest check`);
  },

  add() {
    if (!args.length) fail("Name at least one logo or icon: npx vnlogos add vcb highlands khue-van-cac");
    if (flags.has("js") && flags.has("ts")) fail("Pick one of --js and --ts.");
    const root = projectRoot();
    const fw = framework(root);
    // SvelteKit and Nuxt keep a generated tsconfig in .svelte-kit/ or .nuxt/ that the root one extends.
    const ts = flags.has("js") ? false : flags.has("ts") || existsSync(join(root, "tsconfig.json"));
    const kit = fw === "svelte" && existsSync(join(root, "src/lib"));
    const dir = flags.has("dir")
      ? resolve(flags.get("dir"))
      : resolve(root, kit ? "src/lib/components/logos" : existsSync(join(root, "src")) ? "src/components/logos" : "components/logos");
    const write = { react: componentSource, vue: vueSource, svelte: svelteSource }[fw];
    const ext = fw === "react" ? (ts ? "tsx" : "jsx") : fw;

    const jobs = [];
    const seen = new Set();
    for (const id of args) {
      const hit = find(id);
      if (!hit) { console.error(red("✗ ") + `No logo or line icon "${id}".` + suggest(id)); process.exitCode = 1; continue; }
      const key = `${hit.kind}:${hit.e.id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const source = write(hit.e, hit.kind, logosDir, { ts });
      if (!source) { console.error(red("✗ ") + `${hit.e.name} has no logo file yet.`); process.exitCode = 1; continue; }
      jobs.push({ hit, source });
    }
    if (!jobs.length) return;

    ensureDir(dir);
    let first = null;
    for (const { hit, source } of jobs) {
      const base = fw === "react" ? componentFile(hit.e.id, hit.kind) : sfcFile(hit.e.id, hit.kind);
      const file = join(dir, `${base}.${ext}`);
      const rel = relative(process.cwd(), file);
      if (existsSync(file) && !flags.has("overwrite")) { console.log(dim(`• ${rel} exists, kept (use --overwrite)`)); continue; }
      writeFileSync(file, source);
      first ||= { name: componentName(hit.e.id, hit.kind), base };
      const also = hit.kind !== "line" && lineById.has(hit.e.id) ? dim(`  (also a line icon: add --lines)`) : "";
      console.log(`${green("✓")} ${rel}  ${dim(`<${componentName(hit.e.id, hit.kind)} />`)}${also}`);
    }
    if (!first) return;
    if (fw === "react") console.log(dim(`\nimport { ${first.name} } from "${importPath(root, dir, first.base)}";`));
    else {
      const inside = relative(join(root, "src/lib"), dir);
      const from = kit && !inside.startsWith("..") && !isAbsolute(inside) ? posix(join("$lib", inside, first.base)) : importPath(root, dir, first.base);
      console.log(dim(`\nimport ${first.name} from "${from}.${ext}";`));
    }
  },

  list() {
    const q = fold(args.join(" "));
    const only = Object.keys(kindFlags).filter((k) => flags.has(k)).map((k) => kindFlags[k]);
    const rows = all.filter(({ kind, e }) =>
      (!only.length || only.includes(kind)) &&
      (!q || fold([e.id, e.name, ...(e.aliases || []), e.category || "", ...(e.categories || []).flatMap((c) => [c, techGroups.get(c) || ""]), e.english || "", e.place || "",
        e.province || "", e.provinceName || "", e.oldProvince || ""].join(" ")).includes(q)));
    if (flags.has("json")) return json(rows.map((row) => record(row, false)), true);
    if (!rows.length) fail(`Nothing matches "${args.join(" ")}".`);
    const width = Math.max(...rows.map(({ e }) => e.id.length));
    for (const row of rows) {
      const { kind, e } = row;
      const note = kind === "bank" ? "bank" : kind === "dish" ? `dish · ${e.place}`
        : kind === "tech" ? `tech · ${e.categories.map((c) => techGroups.get(c) || c).join(", ")}`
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
      } else if (kind === "brand") {
        line("Category", e.category);
        line("Colours", `${e.background} tile, ${e.foreground} mark "${e.mark}"`);
        if (e.aliases.length) line("Statements", e.aliases.join(", "));
        line("File", e.logo ? `logos/${e.logo.file} (${e.logo.width}×${e.logo.height})` : "none yet");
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
    const counts = { brands: meta.brands.length, banks: meta.banks.length, dishes: meta.dishes.length, lines: lineEntries.length, tech: (meta.tech || []).length };
    const nouns = { brands: "brand logos", banks: "bank logos", dishes: "dishes", lines: "line icons", tech: "tech logos" };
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
  let past = {};
  try { past = JSON.parse(readFileSync(join(pkgDir, "dist/changes.json"), "utf8")).past; } catch {}
  return { now, past };
}

/** Every vnlogos component or file under `start`: its state, and what `add` or `copy` would need. */
function scan(start) {
  const { now, past } = shipped();
  const kinds = { bank: "banks", brand: "brands", dish: "dishes", line: "lines", tech: "tech" };
  const report = [];
  const look = (key) => {
    if (now.has(key)) return { state: "ok", ...now.get(key) };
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
        const found = look(fileKey(bytes));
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
  const defaultFw = projectFramework(root);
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
