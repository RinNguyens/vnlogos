# vnlogos check action

A GitHub Action that runs [`npx vnlogos check`](../README.md#cli) on every pull request. When the project ships a bank, brand, dish, line icon or tech logo that a newer vnlogos release redrew or removed, it says so in the job summary, puts a warning on the file, and keeps one comment on the pull request with the command that updates it. When everything is current again, it edits that comment to say so.

It finds the components `vnlogos add` wrote and the files `vnlogos copy` wrote by their content, so renamed files are found too. Files changed by hand are listed but not checked.

## Use it

`.github/workflows/logos.yml`:

```yaml
name: Logos
on:
  pull_request:

permissions:
  contents: read
  pull-requests: write # for the comment

jobs:
  vnlogos:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: RinNguyens/vnlogos/action@main
```

That is all: it uses the Node on the runner (setting up Node 22 only if there is none, or it is older than 18) and runs `npx --yes vnlogos@latest check . --json`. The job fails while a logo is out of date; set `fail-on-outdated: "false"` to only comment.

The `check` command came after vnlogos 0.7.0. Until the release after it is on npm, the action stops with a message saying so.

A monorepo can check each app on its own; each folder keeps its own comment:

```yaml
      - uses: RinNguyens/vnlogos/action@main
        with:
          path: apps/web
      - uses: RinNguyens/vnlogos/action@main
        with:
          path: apps/admin
          fail-on-outdated: "false"
```

To pin the vnlogos version your project uses, set `version` (`"0.8.0"`, or a range such as `"0"`); `latest` checks against the newest logos.

## The comment

For example, on a project with an old Vietcombank component and a copied Highlands Coffee file:

> ### vnlogos: 2 logos out of date
>
> These files use logos that a newer vnlogos release changed or removed. vnlogos 0.8.0 has the current ones.
>
> | File | Logo | Changed in | What to do |
> | --- | --- | --- | --- |
> | `src/components/logos/vcb.tsx` | Vietcombank <sub>bank `vcb`</sub> | [0.6.0](https://vnlogos.com/changes/#v0.6.0) | run the `add` command below |
> | `public/logos/brands/highlands.png` | Highlands Coffee <sub>brand `highlands`</sub> | [0.7.0](https://vnlogos.com/changes/#v0.7.0) | run the `copy` command below |
>
> Update with:
>
> ```sh
> npx vnlogos@0.8.0 add vcb --dir src/components/logos --overwrite
> npx vnlogos@0.8.0 copy public/logos --brands --overwrite
> ```
>
> <sub>2 files up to date · checked with vnlogos 0.8.0 · [what changed](https://vnlogos.com/changes/) · [vnlogos check](https://github.com/RinNguyens/vnlogos/tree/main/action)</sub>

"Changed in" links to that release on [vnlogos.com/changes](https://vnlogos.com/changes/). A logo vnlogos removed says "delete this file", and files changed by hand are listed in a closed "not checked" section. The job summary has the same table on every run, pull request or not.

The comment starts with a hidden `<!-- vnlogos-check -->` line (`<!-- vnlogos-check:apps/web -->` for another folder). Each run finds it, through every page of comments, and edits it rather than posting again. Nothing is posted while all logos are current.

## Forks and other events

- A pull request from a fork gets a read-only token, so there is no comment: the job summary and the file warnings still show, and the job still fails if `fail-on-outdated` is on.
- On `push`, `schedule` or `workflow_dispatch` there is no pull request: summary and warnings only.
- If the token cannot write (no `pull-requests: write`), the action warns and goes on with the summary.
- `comment: "false"` turns the comment off everywhere.

## Inputs

| Input | Default | |
| --- | --- | --- |
| `path` | `.` | The folder to check, relative to the repository root. |
| `version` | `latest` | The vnlogos version to check against: an npm version, range or tag. |
| `comment` | `true` | Keep one comment on the pull request. |
| `fail-on-outdated` | `true` | Fail the job when a logo is out of date or removed. |
| `github-token` | `${{ github.token }}` | Writes the comment; needs `pull-requests: write`. |

## Outputs

| Output | |
| --- | --- |
| `outdated` | How many files have an out-of-date or removed logo, e.g. `2`. |
| `outdated-files` | Those files as JSON: `[{"file":"src/components/logos/vcb.tsx","state":"outdated","kind":"bank","id":"vcb","name":"Vietcombank","changed":"0.6.0"}]`. `state` is `outdated` or `removed`; `changed` is the release that changed it. |

```yaml
      - id: logos
        uses: RinNguyens/vnlogos/action@main
        with:
          fail-on-outdated: "false"
      - if: steps.logos.outputs.outdated != '0'
        run: echo "${{ steps.logos.outputs.outdated }} logos to update"
```

## How it works

[`action.yml`](action.yml) is a composite action: it runs [`run.mjs`](run.mjs), which runs the CLI, writes the summary and outputs, and calls the GitHub REST API with `fetch` for the comment. The words and the comment logic are in [`report.mjs`](report.mjs), with no dependencies. Tests: `node --test action/test/report.test.mjs` (after `npm run build`); `npm test` runs them too. [PUBLISHING.md](PUBLISHING.md) is how it gets to the GitHub Marketplace.
