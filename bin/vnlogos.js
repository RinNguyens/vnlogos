#!/usr/bin/env node
// vnlogos command line. Run `npx vnlogos help`.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { componentName, componentSource } from "./component.js";

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const logosDir = join(pkgDir, "logos");
const meta = JSON.parse(readFileSync(join(pkgDir, "dist/meta.json"), "utf8"));
const entries = [
  ...meta.banks.map((e) => ({ kind: "bank", e })),
  ...meta.brands.map((e) => ({ kind: "brand", e })),
  ...meta.dishes.map((e) => ({ kind: "dish", e })),
];
const byId = new Map(entries.map((x) => [x.e.id, x]));

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const dim = paint(2), bold = paint(1), green = paint(32), red = paint(31), cyan = paint(36);
const fold = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");

const [command = "help", ...rest] = process.argv.slice(2);
const flags = new Map();
const args = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a.startsWith("--")) {
    const [k, v] = a.slice(2).split("=");
    if (v !== undefined) flags.set(k, v);
    else if (["dir", "public"].includes(k)) flags.set(k, rest[++i]);
    else flags.set(k, true);
  } else args.push(a);
}

function fail(message) {
  console.error(red("✗ ") + message);
  process.exit(1);
}

function suggest(id) {
  const q = fold(id);
  const near = entries.filter(({ e }) => e.id.includes(q) || fold(e.name).includes(q)).slice(0, 5).map(({ e }) => e.id);
  return near.length ? ` Did you mean ${near.map(cyan).join(", ")}?` : " Run `npx vnlogos list` to see every id.";
}

const commands = {
  help() {
    console.log(`${bold("vnlogos")} ${dim(meta.version)} · ${meta.banks.length} banks, ${meta.brands.length} brands, ${meta.dishes.length} dishes and ${(meta.lines || []).length} line icons from Vietnam

${bold("Usage")}
  npx vnlogos add <id...>       Write React logo components into your project
  npx vnlogos list [query]      List ids (--banks, --brands or --dishes to narrow)
  npx vnlogos info <id>         Colours, MCCs, files and aliases
  npx vnlogos copy <dir>        Copy every logo file (PNG/SVG) into a folder (--banks, --brands, --dishes, --lines)

${bold("add options")}
  --dir <path>      Where components go (default: src/components/logos or components/logos)
  --js              Write .jsx instead of .tsx (default when there is no tsconfig.json)
  --overwrite       Replace files that already exist

${bold("Examples")}
  npx vnlogos add vcb tcb highlands
  npx vnlogos add pho-bo bun-bo-hue com-tam
  npx vnlogos list coffee
  npx vnlogos list --dishes hue
  npx vnlogos copy public/logos --banks
  npx vnlogos copy public/logos --lines`);
  },

  add() {
    if (!args.length) fail("Name at least one logo: npx vnlogos add vcb highlands");
    const ts = flags.has("js") ? false : flags.has("ts") || existsSync("tsconfig.json");
    const dir = resolve(flags.get("dir") || (existsSync("src") ? "src/components/logos" : "components/logos"));
    mkdirSync(dir, { recursive: true });
    let written = 0;
    for (const id of args) {
      const hit = byId.get(id.toLowerCase());
      if (!hit) { console.error(red("✗ ") + `No logo "${id}".` + suggest(id)); process.exitCode = 1; continue; }
      const source = componentSource(hit.e, hit.kind, logosDir, { ts });
      if (!source) { console.error(red("✗ ") + `${hit.e.name} has no logo file yet.`); process.exitCode = 1; continue; }
      const file = join(dir, `${hit.e.id}.${ts ? "tsx" : "jsx"}`);
      const rel = relative(process.cwd(), file);
      if (existsSync(file) && !flags.has("overwrite")) { console.log(dim(`• ${rel} exists, kept (use --overwrite)`)); continue; }
      writeFileSync(file, source);
      written++;
      console.log(`${green("✓")} ${rel}  ${dim(`<${componentName(hit.e.id)} />`)}`);
    }
    if (written) {
      const first = byId.get(args.find((a) => byId.has(a.toLowerCase()))?.toLowerCase());
      const imp = relative(process.cwd(), dir).replace(/^src\//, "@/");
      if (first) console.log(dim(`\nimport { ${componentName(first.e.id)} } from "${imp.startsWith("@/") ? imp : "./" + imp}/${first.e.id}";`));
    }
  },

  list() {
    const q = fold(args.join(" "));
    const only = flags.has("banks") ? "bank" : flags.has("brands") ? "brand" : flags.has("dishes") ? "dish" : null;
    const rows = entries.filter(({ kind, e }) =>
      (!only || kind === only) &&
      (!q || fold([e.id, e.name, ...(e.aliases || []), e.category || "", ...(e.mccs || []), e.english || "", e.place || ""].join(" ")).includes(q)));
    if (!rows.length) fail(`Nothing matches "${args.join(" ")}".`);
    const width = Math.max(...rows.map(({ e }) => e.id.length));
    for (const { kind, e } of rows) {
      const note = kind === "bank" ? "bank" : kind === "dish" ? `dish · ${e.place}` : `${e.category} · MCC ${e.mccs.join(", ")}`;
      console.log(`${cyan(e.id.padEnd(width))}  ${e.name}  ${dim(note)}`);
    }
    console.log(dim(`\n${rows.length} logos`));
  },

  info() {
    const hit = byId.get((args[0] || "").toLowerCase());
    if (!hit) fail(`No logo "${args[0] || ""}".` + suggest(args[0] || ""));
    const { e, kind } = hit;
    const line = (k, v) => console.log(`${dim(k.padEnd(11))} ${v}`);
    console.log(bold(e.name) + dim(`  ${e.id} · ${kind}`));
    if (kind === "brand") {
      line("Category", e.category);
      line("MCC", e.mccs.join(", "));
      line("Colours", `${e.background} tile, ${e.foreground} mark "${e.mark}"`);
      if (e.aliases.length) line("Statements", e.aliases.join(", "));
      line("File", e.logo ? `logos/${e.logo.file} (${e.logo.width}×${e.logo.height})` : "none yet");
    } else if (kind === "dish") {
      line("English", e.english);
      line("From", `${e.place} · ${{ bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" }[e.region]}`);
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
    console.log(dim(`\nnpx vnlogos add ${e.id}`));
  },

  copy() {
    const target = args[0];
    if (!target) fail("Name a folder: npx vnlogos copy public/logos");
    const kinds = ["brands", "banks", "dishes", "lines"];
    const only = kinds.filter((k) => flags.has(k));
    for (const kind of only.length ? only : kinds) {
      const dest = resolve(target, kind);
      cpSync(join(logosDir, kind), dest, { recursive: true });
      console.log(`${green("✓")} ${readdirSync(join(logosDir, kind)).length} ${kind === "lines" ? "line icons" : `${kind} logos`} → ${relative(process.cwd(), dest) || "."}`);
    }
  },
};

commands["--help"] = commands["-h"] = commands.help;
(commands[command] || (() => fail(`Unknown command "${command}". Run npx vnlogos help.`)))();
