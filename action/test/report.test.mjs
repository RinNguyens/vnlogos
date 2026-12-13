// The vnlogos check action: summary and comment text, the sticky comment against a fake GitHub
// API, and run.mjs end to end on fixture/ (one copied line icon from before 0.7.0, one current).
// node --test action/test/report.test.mjs (npm test runs it after the build).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { annotation, commentTarget, findComment, github, marker, render, resolved, syncComment, table, MAX_ROWS } from "../report.mjs";
import { main } from "../run.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../..");

const report = {
  version: "0.8.0",
  files: [
    { file: "src/components/logos/vcb.tsx", state: "outdated", kind: "bank", id: "vcb", name: "Vietcombank", changed: "0.6.0", via: "add", dir: "src/components/logos", framework: "react", ts: true },
    { file: "public/logos/banks/bidv.png", state: "outdated", kind: "bank", id: "bidv", name: "BIDV", changed: "0.7.0", via: "copy", dir: "public/logos", group: "banks", delete: true, note: "now banks/bidv.svg: delete this file once you have the new one" },
    { file: "src/old|logo.png", state: "removed", kind: "brand", id: "no-such-shop", name: "no-such-shop", changed: "0.5.0", delete: true },
    { file: "src/components/logos/tcb.tsx", state: "ok", kind: "bank", id: "tcb", name: "Techcombank" },
    { file: "src/components/logos/gs25.tsx", state: "edited" },
  ],
  upToDate: 1,
  outOfDate: 3,
  update: ["npx vnlogos@0.8.0 add vcb --dir src/components/logos --overwrite", "npx vnlogos@0.8.0 copy public/logos --banks --overwrite"],
};
const clean = { version: "0.8.0", files: [report.files[3]], upToDate: 1, outOfDate: 0, update: [] };

test("the comment lists each out-of-date file with a link to what changed", () => {
  const md = render(report, { for: "comment" });
  assert.ok(md.startsWith("<!-- vnlogos-check -->\n"), "starts with the marker");
  assert.match(md, /### vnlogos: 3 logos out of date/);
  assert.match(md, /\| `src\/components\/logos\/vcb\.tsx` \| Vietcombank <sub>bank `vcb`<\/sub> \| \[0\.6\.0\]\(https:\/\/vnlogos\.com\/changes\/#v0\.6\.0\) \| run the `add` command below \|/);
  assert.match(md, /now banks\/bidv\.svg: delete this file/);
  assert.match(md, /`src\/old\\\|logo\.png` .* removed from vnlogos: delete this file/, "a | in a file name does not break the table");
  assert.ok(md.includes("```sh\nnpx vnlogos@0.8.0 add vcb --dir src/components/logos --overwrite\nnpx vnlogos@0.8.0 copy public/logos --banks --overwrite\n```"));
  assert.match(md, /Then delete the 2 files marked “delete” above\./);
  assert.match(md, /<summary>1 file changed by hand, not checked<\/summary>/);
  assert.ok(!md.includes("tcb.tsx"), "up-to-date files stay out of the comment");
  assert.match(md, /1 file up to date · checked with vnlogos 0\.8\.0/);
});

test("the summary has no marker, and says when all is well", () => {
  assert.ok(!render(report).includes("<!--"));
  const ok = render(clean, { path: "web" });
  assert.match(ok, /### vnlogos: logos up to date/);
  assert.match(ok, /1 file in `web` is up to date with vnlogos 0\.8\.0\./);
  assert.match(render({ version: "0.8.0", files: [], upToDate: 0, outOfDate: 0, update: [] }), /No logos from vnlogos: nothing to check\./);
});

test("a long list stops at MAX_ROWS rows", () => {
  const rows = Array.from({ length: MAX_ROWS + 7 }, (_, i) => ({ file: `l/${i}.svg`, state: "outdated", kind: "line", id: `x${i}`, name: `X${i}`, changed: "0.7.0" }));
  const md = table(rows);
  assert.equal(md.split("\n").filter((l) => l.startsWith("| `l/")).length, MAX_ROWS);
  assert.match(md, /…and 7 more\./);
});

test("one marker per folder", () => {
  assert.equal(marker("."), "<!-- vnlogos-check -->");
  assert.equal(marker(), "<!-- vnlogos-check -->");
  assert.equal(marker("apps/web"), "<!-- vnlogos-check:apps/web -->");
  assert.ok(!marker("a-->b").includes("-->b"), "a path cannot close the comment early");
  assert.match(resolved(clean, { path: "apps/web" }), /^<!-- vnlogos-check:apps\/web -->\n### vnlogos: logos up to date/);
});

test("comments only on a pull request from this repository", () => {
  const env = { GITHUB_EVENT_NAME: "pull_request", GITHUB_REPOSITORY: "me/app" };
  const pr = (head) => ({ pull_request: { number: 7, head: { repo: { full_name: head } } } });
  assert.deepEqual(commentTarget(env, pr("me/app")), { issue: 7 });
  assert.match(commentTarget(env, pr("someone/app")).skip, /fork someone\/app/);
  assert.deepEqual(commentTarget({ ...env, GITHUB_EVENT_NAME: "pull_request_target" }, pr("someone/app")), { issue: 7 }, "pull_request_target has a write token");
  assert.match(commentTarget({ ...env, GITHUB_EVENT_NAME: "push" }, { ref: "refs/heads/main" }).skip, /push is not a pull request/);
  assert.match(commentTarget({}, null).skip, /not a pull request/);
});

test("annotations escape what the runner would read as syntax", () => {
  assert.equal(annotation("warning", "50% done\nnext", { file: "a,b:c.svg" }), "::warning file=a%2Cb%3Ac.svg::50%25 done%0Anext");
  assert.equal(annotation("error", "x"), "::error::x");
});

/** A fake GitHub issue-comments API, enough for github(): list (paged), create, update. */
function fakeGitHub({ comments = [], status } = {}) {
  let next = 1000;
  const calls = [];
  const fetch = async (url, init) => {
    const u = new URL(url);
    calls.push({ method: init.method, path: u.pathname + u.search, body: init.body && JSON.parse(init.body), auth: init.headers.Authorization });
    const reply = (code, data) => ({ ok: code < 300, status: code, json: async () => data });
    if (status) return reply(status, { message: "Resource not accessible by integration" });
    let m;
    if (init.method === "GET" && (m = u.pathname.match(/^\/repos\/me\/app\/issues\/(\d+)\/comments$/))) {
      const page = Number(u.searchParams.get("page")), per = Number(u.searchParams.get("per_page"));
      return reply(200, comments.slice((page - 1) * per, page * per));
    }
    if (init.method === "POST" && /^\/repos\/me\/app\/issues\/\d+\/comments$/.test(u.pathname)) {
      const c = { id: next++, body: JSON.parse(init.body).body, html_url: `https://github.com/me/app/pull/7#issuecomment-${next}`, user: { login: "github-actions[bot]", type: "Bot" }, author_association: "NONE" };
      comments.push(c);
      return reply(201, c);
    }
    if (init.method === "PATCH" && (m = u.pathname.match(/^\/repos\/me\/app\/issues\/comments\/(\d+)$/))) {
      const c = comments.find((x) => x.id === Number(m[1]));
      c.body = JSON.parse(init.body).body;
      return reply(200, c);
    }
    return reply(404, { message: "Not Found" });
  };
  return { fetch, calls, comments };
}

test("finds its comment past the first page of 100", async () => {
  const comments = Array.from({ length: 130 }, (_, i) => ({ id: i + 1, body: `chatter ${i}` }));
  comments[120].body = `${marker(".")}\nold`;
  comments[120].user = { login: "github-actions[bot]", type: "Bot" };
  // Someone without write access pastes the marker later on: it is not taken for the action's comment.
  comments[125] = { id: 126, body: `${marker(".")}\nmine now`, user: { login: "someone", type: "User" }, author_association: "CONTRIBUTOR" };
  const gh = fakeGitHub({ comments });
  const client = github({ token: "t", repo: "me/app", fetch: gh.fetch });
  assert.equal((await findComment(client, 7, ".")).id, 121);
  assert.deepEqual(gh.calls.map((c) => c.path), ["/repos/me/app/issues/7/comments?per_page=100&page=1", "/repos/me/app/issues/7/comments?per_page=100&page=2"]);
  assert.equal(gh.calls[0].auth, "Bearer t");
  assert.equal(await findComment(client, 7, "apps/web"), null, "another folder's marker is another comment");
});

test("file names from the pull request cannot break the table or the code block", () => {
  const evil = { version: "0.8.0", upToDate: 0, update: ["npx vnlogos add vcb --dir 'a\n```\n<img src=x onerror=alert(1)>'"],
    files: [{ file: "src/a|b\n<script>.tsx", state: "outdated", kind: "bank", id: "vcb", name: "Vietcombank", changed: "0.8.0" }] };
  const md = render(evil, { for: "comment" });
  const [rows, block] = md.split("Update with:");
  assert.ok(!rows.includes("<script>"), "no raw HTML from names in the table");
  assert.match(rows, /src\/a\\\|b &lt;script>\.tsx/);
  // In a code block HTML is only text; what matters is that the block cannot be closed early.
  assert.match(block, /\n````sh\nnpx vnlogos add vcb --dir 'a ``` <img src=x onerror=alert\(1\)>'\n````\n/, "one line, in a fence longer than the backticks inside");
});

test("one sticky comment: posted, edited, left alone, resolved", async () => {
  const gh = fakeGitHub({ comments: [{ id: 1, body: "LGTM" }] });
  const client = github({ token: "t", repo: "me/app", api: "https://api.github.com/", fetch: gh.fetch });
  assert.deepEqual(await syncComment(client, { issue: 7, path: ".", report: clean }), { action: "none" }, "no comment just to say all is well");

  const first = await syncComment(client, { issue: 7, path: ".", report });
  assert.equal(first.action, "created");
  assert.equal(gh.comments.length, 2);
  assert.ok(gh.comments[1].body.startsWith(marker(".")));

  const fewer = { ...report, files: report.files.filter((f) => f.id !== "vcb"), outOfDate: 2 };
  assert.equal((await syncComment(client, { issue: 7, path: ".", report: fewer })).action, "updated");
  assert.equal(gh.comments.length, 2, "edits the comment, does not add one");
  assert.ok(!gh.comments[1].body.includes("vcb.tsx"));

  gh.comments[1].body = gh.comments[1].body.replace(/\n/g, "\r\n"); // as GitHub may send it back
  assert.equal((await syncComment(client, { issue: 7, path: ".", report: fewer })).action, "unchanged");
  assert.equal(gh.calls.filter((c) => c.method === "PATCH").length, 1, "no edit when nothing changed");

  assert.equal((await syncComment(client, { issue: 7, path: ".", report: clean })).action, "resolved");
  assert.match(gh.comments[1].body, /logos up to date[\s\S]*current with vnlogos 0\.8\.0 now/);
  assert.equal((await syncComment(client, { issue: 7, path: ".", report: clean })).action, "unchanged");
  assert.equal(gh.comments[0].body, "LGTM", "other comments are never touched");
});

test("a read-only token gives a warning and the summary, not a crash", async (t) => {
  if (!existsSync(join(root, "dist/meta.json"))) return t.skip("run npm run build first");
  const tmp = mkdtempSync(join(tmpdir(), "vnlogos-action-"));
  const event = join(tmp, "event.json");
  writeFileSync(event, JSON.stringify({ pull_request: { number: 7, head: { repo: { full_name: "me/app" } } } }));
  const lines = [];
  const gh = fakeGitHub({ status: 403 });
  const r = await main({
    VNLOGOS_CLI: join(root, "bin/vnlogos.js"), VNLOGOS_PATH: "action/test/fixture", VNLOGOS_TOKEN: "t",
    GITHUB_REPOSITORY: "me/app", GITHUB_EVENT_NAME: "pull_request", GITHUB_EVENT_PATH: event,
    GITHUB_STEP_SUMMARY: join(tmp, "summary.md"), GITHUB_OUTPUT: join(tmp, "output"),
  }, { fetch: gh.fetch, log: (l) => lines.push(l), cwd: root });
  assert.equal(r.comment.action, "skipped");
  assert.match(lines.join("\n"), /::warning::vnlogos check could not comment: GitHub API GET .*403 Resource not accessible/);
  assert.equal(r.exitCode, 1);
  rmSync(tmp, { recursive: true, force: true });
});

test("run.mjs on the fixture: summary, outputs, warning, exit code", async (t) => {
  if (!existsSync(join(root, "dist/meta.json"))) return t.skip("run npm run build first");
  const tmp = mkdtempSync(join(tmpdir(), "vnlogos-action-"));
  const lines = [];
  const env = {
    VNLOGOS_CLI: join(root, "bin/vnlogos.js"), VNLOGOS_PATH: "action/test/fixture",
    GITHUB_STEP_SUMMARY: join(tmp, "summary.md"), GITHUB_OUTPUT: join(tmp, "output"),
  };
  const r = await main(env, { log: (l) => lines.push(l), fetch: () => assert.fail("no token, no API calls"), cwd: root });
  const summary = readFileSync(env.GITHUB_STEP_SUMMARY, "utf8");
  assert.match(summary, /### vnlogos: 1 logo out of date/);
  assert.match(summary, /\| `action\/test\/fixture\/public\/logos\/lines\/ga-dong-tao\.svg` \| Gà Đông Tảo <sub>line icon `ga-dong-tao`<\/sub> \| \[0\.7\.0\]\(https:\/\/vnlogos\.com\/changes\/#v0\.7\.0\)/);
  assert.match(summary, /copy action\/test\/fixture\/public\/logos --lines --overwrite/);
  assert.ok(!summary.includes("khue-van-cac"), "the current icon is only counted");
  const output = readFileSync(env.GITHUB_OUTPUT, "utf8");
  assert.match(output, /^outdated=1$/m);
  assert.deepEqual(JSON.parse(output.match(/^outdated-files=(.*)$/m)[1]).map((f) => [f.id, f.state, f.changed]), [["ga-dong-tao", "outdated", "0.7.0"]]);
  assert.ok(lines.some((l) => l.startsWith("::warning file=action/test/fixture/public/logos/lines/ga-dong-tao.svg,title=Logo out of date::")));
  assert.ok(lines.includes("Comment: no github-token: job summary only"));
  assert.equal(r.exitCode, 1, "fails by default");
  assert.equal((await main({ ...env, VNLOGOS_FAIL: "false", VNLOGOS_COMMENT: "false" }, { log: () => {}, cwd: root })).exitCode, 0);
  await assert.rejects(main({ ...env, VNLOGOS_VERSION: "1; rm -rf /" }, { log: () => {}, cwd: root }), /not an npm version/);
  rmSync(tmp, { recursive: true, force: true });
});
