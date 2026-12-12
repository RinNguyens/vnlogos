#!/usr/bin/env node
// The vnlogos check action (action.yml runs this): `vnlogos check <path> --json`, then the job
// summary, the outputs, a warning on each out-of-date file and, on a pull request, one sticky comment.
//
// Settings come from the environment action.yml sets: VNLOGOS_PATH, VNLOGOS_VERSION,
// VNLOGOS_COMMENT, VNLOGOS_FAIL, VNLOGOS_TOKEN. VNLOGOS_CLI, a path to bin/vnlogos.js, runs that
// file instead of npx (for this repository's own tests).
import { spawnSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { annotation, commentTarget, github, render, stale, syncComment } from "./report.mjs";

const yes = (v) => /^(true|yes|1|on)$/i.test(String(v ?? "").trim());

/** Runs the CLI and returns its JSON report. Exits 1 means "something is out of date", not an error. */
export function check({ path, version, cli, cwd }) {
  if (!/^[\w.^~*-]+$/.test(version)) throw new Error(`version "${version}" is not an npm version or tag`);
  const [cmd, args] = cli
    ? [process.execPath, [cli, "check", path, "--json"]]
    : ["npx", ["--yes", `vnlogos@${version}`, "check", path, "--json"]];
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", maxBuffer: 64 << 20, shell: process.platform === "win32" && !cli });
  if (r.error) throw new Error(`could not run ${cmd}: ${r.error.message}`);
  let report;
  try { report = JSON.parse(r.stdout); } catch {}
  if (/Unknown command "check"/.test(r.stderr || "")) {
    throw new Error(`vnlogos@${version} has no check command: it came after 0.7.0. Set version to a newer release.`);
  }
  if (!report || (r.status !== 0 && r.status !== 1) || !Array.isArray(report.files)) {
    throw new Error(`vnlogos check failed (exit ${r.status}).\n${(r.stderr || r.stdout || "").trim()}`);
  }
  return report;
}

export async function main(env = process.env, { fetch = globalThis.fetch, log = console.log, cwd = process.cwd() } = {}) {
  const path = env.VNLOGOS_PATH || ".";
  const version = env.VNLOGOS_VERSION || "latest";
  const report = check({ path, version, cli: env.VNLOGOS_CLI, cwd });
  const rows = stale(report);

  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, render(report, { path }));
  else log(render(report, { path }));
  if (env.GITHUB_OUTPUT) {
    const list = rows.map(({ file, state, kind, id, name, changed }) => ({ file, state, kind, id, name, changed }));
    appendFileSync(env.GITHUB_OUTPUT, `outdated=${rows.length}\noutdated-files=${JSON.stringify(list)}\n`);
  }
  for (const f of rows) {
    const what = f.state === "removed" ? `${f.id} was removed from vnlogos in ${f.changed}: delete this file` : `${f.name}: vnlogos ${f.changed} changed this logo`;
    log(annotation("warning", what, { file: f.file, title: "Logo out of date" }));
  }

  let comment = { action: "off" };
  if (yes(env.VNLOGOS_COMMENT ?? "true")) {
    let event = null;
    try { if (env.GITHUB_EVENT_PATH) event = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH, "utf8")); } catch {}
    const target = commentTarget(env, event);
    if (!env.VNLOGOS_TOKEN) comment = { action: "skipped", why: "no github-token: job summary only" };
    else if (!env.GITHUB_REPOSITORY) comment = { action: "skipped", why: "not running in GitHub Actions: job summary only" };
    else if (target.skip) comment = { action: "skipped", why: target.skip };
    else {
      const client = github({ token: env.VNLOGOS_TOKEN, repo: env.GITHUB_REPOSITORY, api: env.GITHUB_API_URL, fetch });
      try {
        comment = await syncComment(client, { issue: target.issue, path, report });
      } catch (e) {
        // A token without pull-requests: write (or a fork's) gets 403/404: say so and keep the check's result.
        if (e.status !== 403 && e.status !== 404) throw e;
        comment = { action: "skipped", why: `${e.message}. Give the job permissions: pull-requests: write to get a comment` };
        log(annotation("warning", `vnlogos check could not comment: ${comment.why}`));
      }
    }
    log(comment.why ? `Comment: ${comment.why}` : `Comment: ${comment.action}${comment.url ? ` ${comment.url}` : ""}`);
  }

  const failed = rows.length > 0 && yes(env.VNLOGOS_FAIL ?? "true");
  if (failed) log(annotation("error", `${rows.length} ${rows.length === 1 ? "logo is" : "logos are"} out of date with vnlogos ${report.version}. ${report.update?.length ? `Update with: ${report.update.join(" ; ")}` : "See the job summary."}`));
  else if (!rows.length) log(`vnlogos ${report.version}: ${report.upToDate} up to date, nothing out of date.`);
  return { report, rows, comment, exitCode: failed ? 1 : 0 };
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  main().then(
    (r) => { process.exitCode = r.exitCode; },
    (e) => { console.log(annotation("error", e.message)); process.exitCode = 2; },
  );
}
