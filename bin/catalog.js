// The catalogue behind the CLI and the MCP server: lookups, search, JSON records and writing
// components. Nothing here prints or exits; bin/vnlogos.js and bin/mcp.js decide how to show it.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { componentFile, componentName, componentSource, sfcFile, svelteSource, vueSource } from "./component.js";

export const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const logosDir = join(pkgDir, "logos");
export const meta = JSON.parse(readFileSync(join(pkgDir, "dist/meta.json"), "utf8"));
export const entries = [
  ...meta.banks.map((e) => ({ kind: "bank", e })),
  ...meta.brands.map((e) => ({ kind: "brand", e })),
  ...meta.dishes.map((e) => ({ kind: "dish", e })),
  ...(meta.tech || []).map((e) => ({ kind: "tech", e })),
  ...(meta.flags || []).map((e) => ({ kind: "flag", e })),
];
export const techGroups = new Map((meta.techCategories || []).map((c) => [c.slug, c.name]));
export const lineEntries = (meta.lines || []).map((e) => ({ kind: "line", e }));
export const byId = new Map(entries.map((x) => [x.e.id, x]));
export const lineById = new Map(lineEntries.map((x) => [x.e.id, x]));
export const all = [...entries, ...lineEntries];
export const regions = { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" };
export const kinds = ["bank", "brand", "dish", "line", "tech", "flag"];
export const flagGroups = {
  asia: "Asia", europe: "Europe", africa: "Africa", "north-america": "North America", "south-america": "South America",
  oceania: "Oceania", antarctica: "Antarctica", regions: "Regions", organizations: "Organizations",
};

export const fold = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");
/** " Phở-Bò " → "pho-bo": ids are written without accents, in lower case. */
export const normalize = (id) => fold(String(id ?? "").trim()).replace(/\s+/g, "-");
export const posix = (p) => p.split(sep).join("/");

/** A mistake in what was asked (a bad folder, two options that clash), as opposed to a bug. */
export class UsageError extends Error {}

// A logo id wins over a line icon with the same id (bun-bo-hue, mi-quang); `lines` prefers the icon.
export function find(id, lines = false) {
  const key = normalize(id);
  return lines ? lineById.get(key) || byId.get(key) : byId.get(key) || lineById.get(key);
}

/** Up to five ids close to one that was not found. */
export function near(id) {
  const q = normalize(id);
  if (!q) return [];
  const words = q.split("-");
  return all
    .filter(({ e }) => e.id.includes(q) || words.every((w) => e.id.includes(w) || fold(e.name).includes(w)))
    .slice(0, 5)
    .map(({ e }) => e.id);
}

/** Entries whose names, aliases, groups or provinces contain `query` (accents and case ignored). */
export function search(query = "", only = []) {
  const q = fold(query);
  return all.filter(({ kind, e }) =>
    (!only.length || only.includes(kind)) &&
    (!q || fold([e.id, e.name, ...(e.aliases || []), e.category || "", ...(e.categories || []).flatMap((c) => [c, techGroups.get(c) || ""]), e.english || "", e.place || "",
      e.province || "", e.provinceName || "", e.oldProvince || "",
      ...(kind === "flag" ? [...Object.values(e.names), e.code, e.alpha3 || "", e.capital || "", flagGroups[e.group]] : [])].join(" ")).includes(q)));
}

export function hasFile({ kind, e }) {
  if (kind === "brand" || kind === "line") return Boolean(e.logo);
  return Boolean(e.logos && (e.logos.color || e.logos.icon));
}

/** Every file of an entry: its path in the package and a jsDelivr URL pinned to this version. */
export function files({ kind, e }) {
  const list = kind === "brand" || kind === "line" ? [...(e.logo ? [["logo", e.logo]] : []), ...(e.wordmark ? [["wordmark", e.wordmark]] : [])] : Object.entries(e.logos || {});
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
export function record(hit, full) {
  const { kind, e } = hit;
  const { logo, logos, wordmark, ...fields } = e;
  const clash = kind === "line" ? byId.has(e.id) : lineById.has(e.id);
  const base = full ? { kind, ...fields } : {
    kind, id: e.id, name: e.name,
    ...Object.fromEntries(["code", "alpha3", "names", "group", "category", "categories", "aliases", "english", "place", "province", "provinceName", "region", "hex", "website"]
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

/** Folder holding the nearest package.json (or `cwd` itself), where tsconfig.json and src/ live. */
export function projectRoot(cwd = process.cwd()) {
  for (let dir = cwd; ; dir = dirname(dir)) {
    if (existsSync(join(dir, "package.json"))) return dir;
    if (dirname(dir) === dir) return cwd;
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

/** react, vue or svelte, from what the project's package.json depends on; React when it says nothing. */
export function detectFramework(root) {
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

function ensureDir(dir, cwd) {
  if (existsSync(dir) && !statSync(dir).isDirectory()) throw new UsageError(`${relative(cwd, dir) || dir} is a file, not a folder.`);
  try {
    mkdirSync(dir, { recursive: true });
  } catch (e) {
    throw new UsageError(`Cannot create ${dir}: ${e.code || e.message}`);
  }
}

/**
 * What `npx vnlogos add` does: one standalone component per id, written into the project.
 * `cwd` is where the command runs (the project is the nearest package.json above it); `dir` is
 * resolved from `cwd`. Ids that are unknown or have no file come back in `problems`, in order;
 * every other id is in `results`, "written" or "kept" (the file was there and `overwrite` is off).
 */
export function addComponents(ids, { cwd = process.cwd(), root: given, framework, dir, ts, overwrite = false, lines = false } = {}) {
  // The CLI looks up from cwd for the nearest package.json; the MCP server names the project itself.
  const root = given ?? projectRoot(cwd);
  const fw = framework || detectFramework(root);
  if (!["react", "vue", "svelte"].includes(fw)) throw new UsageError(`Unknown framework "${fw}": pick react, vue or svelte.`);
  // SvelteKit and Nuxt keep a generated tsconfig in .svelte-kit/ or .nuxt/ that the root one extends.
  const useTs = ts ?? existsSync(join(root, "tsconfig.json"));
  const kit = fw === "svelte" && existsSync(join(root, "src/lib"));
  const target = dir
    ? resolve(cwd, dir)
    : resolve(root, kit ? "src/lib/components/logos" : existsSync(join(root, "src")) ? "src/components/logos" : "components/logos");
  const write = { react: componentSource, vue: vueSource, svelte: svelteSource }[fw];
  const ext = fw === "react" ? (useTs ? "tsx" : "jsx") : fw;

  const problems = [];
  const jobs = [];
  const seen = new Set();
  for (const id of ids) {
    const hit = find(id, lines);
    if (!hit) { problems.push({ id, reason: "unknown", message: `No logo or line icon "${id}".`, didYouMean: near(id) }); continue; }
    const key = `${hit.kind}:${hit.e.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const source = write(hit.e, hit.kind, logosDir, { ts: useTs });
    if (!source) { problems.push({ id, reason: "no-file", message: `${hit.e.name} has no logo file yet.`, didYouMean: [] }); continue; }
    jobs.push({ hit, source });
  }
  const results = [];
  let first = null;
  if (jobs.length) {
    ensureDir(target, cwd);
    for (const { hit, source } of jobs) {
      const base = fw === "react" ? componentFile(hit.e.id, hit.kind) : sfcFile(hit.e.id, hit.kind);
      const file = join(target, `${base}.${ext}`);
      const component = componentName(hit.e.id, hit.kind);
      const alsoLineIcon = hit.kind !== "line" && lineById.has(hit.e.id);
      if (existsSync(file) && !overwrite) { results.push({ id: hit.e.id, kind: hit.kind, component, file, status: "kept", alsoLineIcon }); continue; }
      writeFileSync(file, source);
      first ||= { name: component, base };
      results.push({ id: hit.e.id, kind: hit.kind, component, file, status: "written", alsoLineIcon });
    }
  }
  let importLine = null;
  if (first) {
    if (fw === "react") importLine = `import { ${first.name} } from "${importPath(root, target, first.base)}";`;
    else {
      const inside = relative(join(root, "src/lib"), target);
      const from = kit && !inside.startsWith("..") && !isAbsolute(inside) ? posix(join("$lib", inside, first.base)) : importPath(root, target, first.base);
      importLine = `import ${first.name} from "${from}.${ext}";`;
    }
  }
  return { root, framework: fw, typescript: useTs, dir: target, results, problems, importLine };
}
