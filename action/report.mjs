// The words of the vnlogos check action: the job summary, the pull request comment, and the one
// sticky comment it keeps up to date through the GitHub REST API. No dependencies, so the action
// runs with the Node on the runner. run.mjs calls these; test/report.test.mjs checks them.

export const CHANGES = "https://vnlogos.com/changes/";
export const HOME = "https://github.com/RinNguyens/vnlogos/tree/main/action";
/** Most rows a table shows; a comment must stay under GitHub's 65,536 characters. */
export const MAX_ROWS = 50;

const KIND = { bank: "bank", brand: "brand", dish: "dish", line: "line icon", tech: "tech logo" };

/** The hidden line that finds this action's comment again. One per folder, so two checks in a job keep two comments. */
export const marker = (path = ".") => `<!-- vnlogos-check${path && path !== "." && path !== "./" ? `:${path.replace(/--+/g, "-")}` : ""} -->`;

/** The rows `vnlogos check --json` reports as out of date: a changed logo, or one vnlogos removed. */
export const stale = (report) => (report.files || []).filter((f) => f.state === "outdated" || f.state === "removed");

// File and folder names come from the pull request, so they are text: no table breaks, no HTML.
const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/[\r\n]+/g, " ").replace(/</g, "&lt;");
const code = (s) => (String(s).includes("`") ? cell(s) : `\`${cell(s)}\``);
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const changesLink = (v) => (v ? `[${v}](${CHANGES}#v${encodeURIComponent(v)})` : "");

/** Lines in a code block whose fence is longer than any run of backticks in them, so none can close it early. */
function fence(lines, lang = "") {
  const one = lines.map((l) => String(l).replace(/[\r\n]+/g, " "));
  const longest = Math.max(2, ...one.map((l) => Math.max(0, ...(l.match(/`+/g) || []).map((m) => m.length))));
  const f = "`".repeat(longest + 1);
  return [f + lang, ...one, f];
}

function todo(f) {
  if (f.state === "removed") return "removed from vnlogos: delete this file";
  if (f.note) return f.note;
  if (f.via) return `run the \`${f.via}\` command below`;
  if (f.url) return `download ${f.url}`;
  return "update it";
}

/** The table of out-of-date files, at most MAX_ROWS rows. */
export function table(rows) {
  const lines = ["| File | Logo | Changed in | What to do |", "| --- | --- | --- | --- |"];
  for (const f of rows.slice(0, MAX_ROWS)) {
    const logo = `${cell(f.name || f.id)} <sub>${cell(KIND[f.kind] || f.kind)} ${code(f.id)}</sub>`;
    lines.push(`| ${code(f.file)} | ${logo} | ${changesLink(f.changed)} | ${cell(todo(f))} |`);
  }
  if (rows.length > MAX_ROWS) lines.push(`\n…and ${rows.length - MAX_ROWS} more. Run \`npx vnlogos@latest check\` to see them all.`);
  return lines.join("\n");
}

/**
 * Markdown for a report. `for: "comment"` starts with the marker and leaves out what a reviewer
 * does not need; `for: "summary"` is the job summary. `path` is the folder that was checked.
 */
export function render(report, { path = ".", for: where = "summary" } = {}) {
  const rows = stale(report);
  const version = report.version;
  const edited = (report.files || []).filter((f) => f.state === "edited");
  const ok = report.upToDate ?? (report.files || []).filter((f) => f.state === "ok").length;
  const out = [];
  if (where === "comment") out.push(marker(path));
  const folder = path && path !== "." ? ` in ${code(path)}` : "";

  if (!rows.length) {
    out.push(`### vnlogos: logos up to date`, "");
    if (!(report.files || []).length) out.push(`No logos from vnlogos${folder}: nothing to check.`);
    else out.push(`${plural(ok, "file")}${folder} ${ok === 1 ? "is" : "are"} up to date with vnlogos ${version}.`);
  } else {
    out.push(`### vnlogos: ${plural(rows.length, "logo")} out of date`, "");
    out.push(`${rows.length === 1 ? "This file uses a logo" : "These files use logos"} that a newer vnlogos release changed or removed. ` +
      `vnlogos ${version} has the current ${rows.length === 1 ? "one" : "ones"}.`, "");
    out.push(table(rows));
    if (report.update?.length) out.push("", "Update with:", "", ...fence(report.update, "sh"));
    const gone = rows.filter((f) => f.delete).length;
    if (gone) out.push("", `${report.update?.length ? "Then delete" : "Delete"} the ${gone === 1 ? "file" : `${gone} files`} marked “delete” above.`);
  }

  if (edited.length) {
    out.push("", `<details><summary>${plural(edited.length, "file")} changed by hand, not checked</summary>`, "");
    for (const f of edited.slice(0, MAX_ROWS)) out.push(`- ${code(f.file)}`);
    if (edited.length > MAX_ROWS) out.push(`- …and ${edited.length - MAX_ROWS} more`);
    out.push("", "</details>");
  }
  const tail = [rows.length && ok ? `${plural(ok, "file")} up to date` : "", `checked with vnlogos ${version}`, `[what changed](${CHANGES})`];
  if (where === "comment") tail.push(`[vnlogos check](${HOME})`);
  out.push("", `<sub>${tail.filter(Boolean).join(" · ")}</sub>`);
  return out.join("\n") + "\n";
}

/** What the sticky comment says once every logo it flagged is current. */
export function resolved(report, { path = "." } = {}) {
  const folder = path && path !== "." ? ` in ${code(path)}` : "";
  return `${marker(path)}\n### vnlogos: logos up to date\n\nEvery logo${folder} is current with vnlogos ${report.version} now. Thanks for updating.\n\n` +
    `<sub>[what changed](${CHANGES}) · [vnlogos check](${HOME})</sub>\n`;
}

/**
 * Where a comment can go, from the workflow's environment and event payload: { issue } for a pull
 * request in this repository, else { skip } saying why there is only the summary.
 */
export function commentTarget(env, event) {
  const name = env.GITHUB_EVENT_NAME || "";
  const pr = event?.pull_request;
  if (!pr?.number) return { skip: `${name || "this event"} is not a pull request: job summary only` };
  // A fork's pull_request run gets a read-only token; pull_request_target runs with the base repository's.
  const head = pr.head?.repo?.full_name;
  if (name === "pull_request" && head && env.GITHUB_REPOSITORY && head !== env.GITHUB_REPOSITORY) {
    return { skip: `pull request from the fork ${head}: its token cannot comment, job summary only` };
  }
  return { issue: pr.number };
}

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** A small client for the few issue-comment calls the action makes. */
export function github({ token, repo, api = "https://api.github.com", fetch = globalThis.fetch }) {
  const call = async (method, path, body) => {
    const res = await fetch(`${api.replace(/\/$/, "")}${path}`, {
      method,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "vnlogos-check-action",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
      let detail = "";
      try { detail = (await res.json()).message || ""; } catch {}
      throw new ApiError(res.status, `GitHub API ${method} ${path}: ${res.status}${detail ? ` ${detail}` : ""}`);
    }
    return res.status === 204 ? null : res.json();
  };
  return {
    async list(issue) {
      const all = [];
      for (let page = 1; ; page++) {
        const batch = await call("GET", `/repos/${repo}/issues/${issue}/comments?per_page=100&page=${page}`);
        all.push(...batch);
        if (batch.length < 100) return all;
      }
    },
    create: (issue, body) => call("POST", `/repos/${repo}/issues/${issue}/comments`, { body }),
    update: (id, body) => call("PATCH", `/repos/${repo}/issues/comments/${id}`, { body }),
  };
}

/**
 * Who may have written this action's comment: a bot (the workflow's own token posts as
 * github-actions[bot], an app token as its app) or someone with write access (a personal token).
 * Anyone else could paste the marker into a comment of their own to stop the real one updating.
 */
const trusted = (c) => c.user?.type === "Bot" || ["OWNER", "MEMBER", "COLLABORATOR"].includes(c.author_association);

/** The earlier comment this action left for `path`, if any (the newest, should there be more). */
export async function findComment(client, issue, path) {
  const tag = marker(path);
  const mine = (await client.list(issue)).filter((c) => typeof c.body === "string" && c.body.includes(tag) && trusted(c));
  return mine.at(-1) || null;
}

/**
 * Keeps one comment per pull request and folder: posts it when a logo is out of date, edits it on
 * later runs, and marks it resolved once everything is current. Never posts just to say all is well.
 * Returns { action: "created" | "updated" | "resolved" | "unchanged" | "none", url? }.
 */
export async function syncComment(client, { issue, path, report }) {
  const existing = await findComment(client, issue, path);
  const outdated = stale(report).length > 0;
  if (!outdated && !existing) return { action: "none" };
  const body = outdated ? render(report, { path, for: "comment" }) : resolved(report, { path });
  const same = (a) => a.replace(/\r\n/g, "\n").trim() === body.trim();
  if (existing && same(existing.body)) return { action: "unchanged", url: existing.html_url };
  if (existing) {
    const c = await client.update(existing.id, body);
    return { action: outdated ? "updated" : "resolved", url: c?.html_url || existing.html_url };
  }
  const c = await client.create(issue, body);
  return { action: "created", url: c?.html_url };
}

/** A workflow command (::warning file=…::message) with its values escaped as the runner expects. */
export function annotation(level, message, props = {}) {
  const data = (s) => String(s).replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
  const prop = (s) => data(s).replace(/:/g, "%3A").replace(/,/g, "%2C");
  const p = Object.entries(props).map(([k, v]) => `${k}=${prop(v)}`).join(",");
  return `::${level}${p ? ` ${p}` : ""}::${data(message)}`;
}
