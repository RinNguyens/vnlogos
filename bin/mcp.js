// `npx vnlogos mcp`: a Model Context Protocol server over stdio, so Claude Code, Cursor, Copilot and
// other AI tools can search vnlogos and add logos on their own. JSON-RPC 2.0, one message per line,
// written by hand to keep the package free of dependencies. The tools wrap what the CLI does
// (bin/catalog.js) and the package's matchBrand(); nothing here calls the network.
import { existsSync, statSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { UsageError, addComponents, byId, files, find, kinds, lineEntries, meta, near, pkgDir, posix, record, search } from "./catalog.js";

const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_IDS = 100;
const MAX_STATEMENTS = 50;
const lineCount = lineEntries.length;

const instructions = `vnlogos: logos of ${meta.banks.length} Vietnamese banks and ${meta.brands.length} merchant brands, icons of ${meta.dishes.length} Vietnamese dishes, ${lineCount} line icons of places, landmarks and crafts in every province, ${(meta.tech || []).length} tech logos (languages, frameworks, databases, cloud, dev tools) and ${(meta.flags || []).length} country flags.
Never guess an id: call search first (it ignores accents and case and matches substrings, so read the results before picking one). info gives colours, aliases and file URLs; add writes standalone React, Vue or Svelte components into the app; match turns card-statement lines such as "POS GS25 HCM" into the brand and its logo.
bun-bo-hue and mi-quang are both a dish and a line icon: the dish wins unless lines is true. The Go language is golang (go is GO! the supermarket). A flag is flag-<ISO code>: flag-vn, flag-gb-eng.
hasFile false means the brand is in the data with no logo file yet: say so and point to https://vnlogos.com/request/ instead of drawing one. Bank, brand and tech logos stay the trademarks of their owners: use the files as shipped, at a modest size, to identify that company; never redraw, restyle or combine them.`;

const idsSchema = (what) => ({
  type: "array",
  items: { type: "string" },
  minItems: 1,
  maxItems: MAX_IDS,
  description: `${what} Ids are lower case without accents (phuc-long, bun-bo-hue); banks use their short code (vcb, tcb, mbb). Get them from search.`,
});

const tools = [
  {
    name: "search",
    title: "Search vnlogos",
    description: "Find Vietnamese bank logos, merchant brand logos, dish icons, line icons of provinces and heritage, tech logos and country flags by name, alias, category, tech group or province. Same matching as `npx vnlogos list <query>`: accents and case are ignored and the query matches substrings, so \"hue\" also finds ho-khue-architects. Each result has kind, id, name, its category or province, hasFile and the command that adds it.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to look for: a name (Vietcombank, phở bò, Highlands), a province (Hà Nội, hue), a category (coffee) or a tech group (database). Empty lists everything of the chosen kinds." },
        kinds: { type: "array", items: { type: "string", enum: kinds }, description: "Only these kinds: bank, brand (shops, cafés, chains, schools), dish, line (line icons of places and culture), tech or flag (countries and territories). Default: all." },
        limit: { type: "integer", minimum: 1, maximum: 200, default: 25, description: "Most results to return. total says how many matched." },
      },
      additionalProperties: false,
    },
    annotations: { title: "Search vnlogos", readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "info",
    title: "Logo details",
    description: "Everything about one or more ids, like `npx vnlogos info <id> --json`: brand colours, aliases and statement spellings, province, tech groups, website, description, and files, each with its path in the package and a jsDelivr URL pinned to this version (use it in plain HTML, email or docs). Unknown ids come back in notFound with close ids.",
    inputSchema: {
      type: "object",
      properties: {
        ids: idsSchema("Ids to look up."),
        lines: { type: "boolean", default: false, description: "Take the line icon when an id is also a dish (bun-bo-hue, mi-quang)." },
      },
      required: ["ids"],
      additionalProperties: false,
    },
    annotations: { title: "Logo details", readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "add",
    title: "Add logo components",
    description: "Write one standalone React, Vue or Svelte component per id into the user's project, like `npx vnlogos add <id...>`. The logo is embedded, so nothing needs installing or copying. It picks React, Vue or Svelte from package.json and TypeScript when there is a tsconfig.json, and writes to src/components/logos/ (src/lib/components/logos/ in SvelteKit). Components are named VcbLogo, PhoBoLogo, PythonLogo; line icons KhueVanCacIcon; flags FlagVn. Existing files are kept unless overwrite. Returns the files and the import line to use.",
    inputSchema: {
      type: "object",
      properties: {
        ids: idsSchema("Logos, dishes, line icons, tech logos or flags to add."),
        project: { type: "string", description: "Absolute path of the app's folder (where its package.json is)." },
        framework: { type: "string", enum: ["react", "vue", "svelte"], description: "Default: what package.json depends on, else React." },
        language: { type: "string", enum: ["ts", "js"], description: "Default: ts when the project has a tsconfig.json, else js." },
        dir: { type: "string", description: "Folder for the components, relative to project and inside it. Default as described above." },
        overwrite: { type: "boolean", default: false, description: "Replace component files that already exist." },
        lines: { type: "boolean", default: false, description: "Take the line icon when an id is also a dish (bun-bo-hue, mi-quang)." },
      },
      required: ["ids", "project"],
      additionalProperties: false,
    },
    // Destructive only with overwrite (it replaces component files it wrote before), but the hint is per tool.
    annotations: { title: "Add logo components", readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "match",
    title: "Match statement lines",
    description: "Turn card-statement lines or merchant names (\"POS GS25 HCM\", \"MINISTOP Q.3\", \"Bách hoá xanh Q7\") into the brand behind each and its logo, with the package's matchBrand(): a brand name or alias must appear as whole words, accents and case ignored. brand is null when no brand matches.",
    inputSchema: {
      type: "object",
      properties: {
        statements: { type: "array", items: { type: "string" }, minItems: 1, maxItems: MAX_STATEMENTS, description: "Statement lines or merchant names, one per item." },
      },
      required: ["statements"],
      additionalProperties: false,
    },
    annotations: { title: "Match statement lines", readOnlyHint: true, openWorldHint: false },
  },
];

/** A mistake in the arguments: shown to the model as a tool error it can fix, not a protocol error. */
class ArgError extends Error {}

function strings(value, name, max) {
  const list = typeof value === "string" ? [value] : value;
  if (!Array.isArray(list) || !list.length || !list.every((v) => typeof v === "string" && v.trim())) throw new ArgError(`${name} must be a list of one or more non-empty strings.`);
  if (list.length > max) throw new ArgError(`At most ${max} ${name} at once; got ${list.length}.`);
  return list;
}

function optional(args, name, type) {
  const v = args[name];
  if (v === undefined || v === null) return undefined;
  if (typeof v !== type) throw new ArgError(`${name} must be a ${type}.`);
  return v;
}

let core;
const run = {
  search(args) {
    const query = optional(args, "query", "string") ?? "";
    const only = args.kinds === undefined ? [] : strings(args.kinds, "kinds", kinds.length);
    const bad = only.filter((k) => !kinds.includes(k));
    if (bad.length) throw new ArgError(`Unknown kind ${bad.join(", ")}: use ${kinds.join(", ")}.`);
    const limit = optional(args, "limit", "number") ?? 25;
    if (!Number.isInteger(limit) || limit < 1 || limit > 200) throw new ArgError("limit must be a whole number from 1 to 200.");
    const rows = search(query, only);
    return {
      query, total: rows.length,
      results: rows.slice(0, limit).map((row) => record(row, false)),
      ...(rows.length > limit ? { more: `${rows.length - limit} more: narrow the query or kinds, or raise limit.` } : {}),
      ...(rows.length ? {} : { note: "Nothing matches. Try fewer words or another spelling; a missing logo can be requested at https://vnlogos.com/request/." }),
    };
  },

  info(args) {
    const ids = strings(args.ids, "ids", MAX_IDS);
    const lines = optional(args, "lines", "boolean") ?? false;
    const items = [], notFound = [];
    for (const id of ids) {
      const hit = find(id, lines);
      if (hit) items.push(record(hit, true));
      else notFound.push({ id, didYouMean: near(id) });
    }
    return { items, ...(notFound.length ? { notFound } : {}) };
  },

  add(args) {
    const ids = strings(args.ids, "ids", MAX_IDS);
    const project = optional(args, "project", "string");
    if (!project || !isAbsolute(project)) throw new ArgError("project must be the absolute path of the app's folder.");
    if (!existsSync(project) || !statSync(project).isDirectory()) throw new ArgError(`${project} is not a folder.`);
    const framework = optional(args, "framework", "string");
    if (framework && !["react", "vue", "svelte"].includes(framework)) throw new ArgError("framework must be react, vue or svelte.");
    const language = optional(args, "language", "string");
    if (language && !["ts", "js"].includes(language)) throw new ArgError("language must be ts or js.");
    // Files go inside the project the client named, never next to it or above it.
    const dir = optional(args, "dir", "string");
    if (dir !== undefined && (isAbsolute(dir) || !inside(project, resolve(project, dir)))) {
      throw new ArgError("dir must be a folder inside project, relative to it.");
    }
    let done;
    try {
      done = addComponents(ids, {
        cwd: project,
        root: project,
        framework,
        dir,
        ts: language ? language === "ts" : undefined,
        overwrite: optional(args, "overwrite", "boolean") ?? false,
        lines: optional(args, "lines", "boolean") ?? false,
      });
    } catch (e) {
      if (e instanceof UsageError) throw new ArgError(e.message);
      throw e;
    }
    const rel = (p) => posix(relative(project, p)) || ".";
    return {
      project, framework: done.framework, typescript: done.typescript, dir: rel(done.dir),
      written: done.results.filter((r) => r.status === "written").map(({ status, file, ...r }) => ({ ...r, file: rel(file) })),
      ...(done.results.some((r) => r.status === "kept") ? {
        kept: done.results.filter((r) => r.status === "kept").map(({ status, file, ...r }) => ({ ...r, file: rel(file) })),
        keptNote: "These files were already there and were left as they are; pass overwrite to replace them.",
      } : {}),
      ...(done.problems.length ? { problems: done.problems.map(({ id, reason, message, didYouMean }) => ({ id, reason, message, ...(didYouMean.length ? { didYouMean } : {}) })) } : {}),
      import: done.importLine,
    };
  },

  async match(args) {
    const statements = strings(args.statements, "statements", MAX_STATEMENTS);
    core ??= await import(pathToFileURL(join(pkgDir, "dist/index.js")).href);
    return {
      results: statements.map((q) => {
        const b = core.matchBrand(q.slice(0, 200));
        if (!b) return { q, brand: null };
        const hit = byId.get(b.id);
        return {
          q,
          brand: {
            id: b.id, name: b.name, category: b.category, background: b.background, foreground: b.foreground,
            logo: hit ? files(hit)[0]?.url ?? null : null,
            page: `https://vnlogos.com/logo/${b.id}/`,
          },
        };
      }),
    };
  },
};

const reply = (id, result) => ({ jsonrpc: "2.0", id, result });
const failure = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });

/** Answers one JSON-RPC message; null for notifications, which get no answer. */
export async function handle(msg) {
  if (!msg || typeof msg !== "object" || Array.isArray(msg) || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return failure(msg && typeof msg === "object" && "id" in msg ? msg.id : null, -32600, "Invalid request");
  }
  const notification = !("id" in msg);
  const { id, method } = msg;
  const params = msg.params && typeof msg.params === "object" ? msg.params : {};
  if (notification) return null; // notifications/initialized, notifications/cancelled and the like
  switch (method) {
    case "initialize": {
      const asked = params.protocolVersion;
      return reply(id, {
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "vnlogos", title: "vnlogos", version: meta.version, websiteUrl: "https://vnlogos.com" },
        instructions,
      });
    }
    case "ping":
      return reply(id, {});
    case "tools/list":
      return reply(id, { tools });
    case "tools/call": {
      const name = params.name;
      if (typeof name !== "string" || !Object.hasOwn(run, name)) return failure(id, -32602, `Unknown tool: ${name}`);
      const args = params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments) ? params.arguments : {};
      try {
        const result = await run[name](args);
        return reply(id, { content: [{ type: "text", text: JSON.stringify(result) }], structuredContent: result });
      } catch (e) {
        if (!(e instanceof ArgError)) process.stderr.write(`vnlogos mcp: ${name} failed: ${e.stack || e}\n`);
        return reply(id, { content: [{ type: "text", text: e instanceof ArgError ? e.message : `${name} failed: ${e.message}` }], isError: true });
      }
    }
    // Not offered, but some clients ask anyway: an empty list reads better in their logs than an error.
    case "resources/list":
      return reply(id, { resources: [] });
    case "resources/templates/list":
      return reply(id, { resourceTemplates: [] });
    case "prompts/list":
      return reply(id, { prompts: [] });
    default:
      return failure(id, -32601, `Method not found: ${method}`);
  }
}

/** `path` is `root` or a folder or file under it. */
const inside = (root, path) => { const r = relative(root, path); return r === "" || (!r.startsWith("..") && !isAbsolute(r)); };

/** The longest line read before it is answered as a parse error: no request comes near it. */
const MAX_LINE = 4 << 20;

/** Reads newline-delimited JSON-RPC from `input` and writes the answers to `output`, in order. */
export function serve({ input = process.stdin, output = process.stdout } = {}) {
  let buffer = "";
  let queue = Promise.resolve();
  const send = (msg) => { if (msg) output.write(JSON.stringify(msg) + "\n"); };
  // One request that fails in a way handle() did not catch must not stop the ones after it.
  const next = (line) => {
    queue = queue.then(() => take(line)).catch((e) => {
      process.stderr.write(`vnlogos mcp: ${e?.stack || e}\n`);
      send(failure(null, -32603, "Internal error"));
    });
  };
  const take = async (line) => {
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      return send(failure(null, -32700, "Parse error"));
    }
    if (Array.isArray(msg)) {
      const answers = (await Promise.all(msg.map(handle))).filter(Boolean);
      return send(msg.length ? (answers.length ? answers : null) : failure(null, -32600, "Invalid request"));
    }
    send(await handle(msg));
  };
  input.setEncoding("utf8");
  input.on("data", (chunk) => {
    buffer += chunk;
    let nl;
    while ((nl = buffer.indexOf("\n")) !== -1) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (line) next(line);
    }
    if (buffer.length > MAX_LINE) {
      buffer = "";
      queue = queue.then(() => send(failure(null, -32700, "Parse error: line too long")));
    }
  });
  input.on("end", () => {
    const line = buffer.trim();
    if (line) next(line);
    queue.then(() => { if (output !== process.stdout) output.end?.(); });
  });
  process.stderr.write(`vnlogos ${meta.version} MCP server on stdio · tools: ${tools.map((t) => t.name).join(", ")}\n`);
}
