# vnlogos.com Worker

`index.js` serves `web/dist/client/` (the prerendered site) as static files and handles these paths itself:

| Path | What it does |
|---|---|
| `POST /e` | Counts a page view, Copy or Download sent by the site (`web/src/lib/actions.ts`) into Workers Analytics Engine (dataset `vnlogos_events`). Only from vnlogos.com; no cookie, no IP. The privacy page lists every field. |
| `/stats/login/` | The sign-in page (`web/src/routes/stats_.login.tsx`). Posting it checks the name and password and sets a session cookie. |
| `POST /stats/logout` | Signs out. |
| `/stats/` | The private stats page (`web/src/routes/stats.tsx`, Chart.js and shadcn/ui), handed out only to a signed-in visitor; anyone else is sent to the sign-in page. |
| `/stats/api?days=1\|7\|30\|90` | The numbers it shows: site events, Cloudflare visitors, jsDelivr, npm, GitHub traffic. 401 without a session. |
| `/art/<path>` | One drawing from the private R2 bucket `vnlogos-art`. `?dl=1` sends it as a download. |

## Drawings kept off GitHub and npm

The line icons and dishes are MIT and stay in `logos/`. Drawings that are not free to take as a
set (the paid Di sản collection, and any new collection drawn for the site only) never go into the
repository or the npm package. They live in two git-ignored folders on the drawing machine and in
the private R2 bucket `vnlogos-art` (binding `ART`):

| Folder here | Key in R2 | Served |
|---|---|---|
| `art/` | `art/…` | At `/art/…`, one file per request, 120 files a minute per address (`ART_LIMIT`). |
| `premium/` | `premium/…` | Never. It is the backup of the paid originals and release zips. |

Push what changed with `node scripts/art-push.mjs` (`--dry` to look first, `--only art|premium`,
`--local` for the bucket `wrangler dev` uses). Only paths of lower-case kebab-case names ending in
`.svg`, `.png`, `.webp` or `.jpg` are served, with `nosniff`, a no-script CSP for SVG, and a day of
browser cache. A file deleted locally stays in the bucket until removed with
`npx wrangler@4 r2 object delete vnlogos-art/<key> --remote`.

This only slows down taking the whole set: anything a page shows can still be saved one file at a
time.

## Signing in

The name and password are Worker secrets, `STATS_USER` and `STATS_PASSWORD`, never in the
repository. A right pair gets a session cookie for 30 days (HttpOnly, Secure, SameSite=Strict,
scoped to `/stats/`), signed with the name and password, so changing the password signs every
session out. A wrong pair waits a second, and each address gets five tries a minute
(`LOGIN_LIMIT` in `wrangler.jsonc`). Until both secrets are set, `/stats/` shows a "locked" notice.

Cloudflare Access still works as well: if `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` are set, a
request that Access signed counts as signed in (the Worker checks the signature itself).

## One-time setup

From the repository folder; each command asks for the value and the Worker picks it up at once.

1. **Name and password** for the stats page:

   ```bash
   npx wrangler@4 secret put STATS_USER
   npx wrangler@4 secret put STATS_PASSWORD
   ```

   Pick a long password: the page is on the open internet.
2. **The numbers.** A read-only API token (Cloudflare → My Profile → API Tokens → Create token) with
   Account → *Account Analytics* → Read, and Zone → *Analytics* → Read and Zone → *Zone* → Read for
   `vnlogos.com`. Then:

   ```bash
   npx wrangler@4 secret put CF_ACCOUNT_ID
   npx wrangler@4 secret put CF_API_TOKEN
   ```

   Optional, for GitHub repository traffic: a fine-grained token for this repository with
   *Administration: Read*, as `GITHUB_TOKEN`.
3. Open https://vnlogos.com/stats/ and sign in.
4. **The drawings bucket**, before the first deploy that has `r2_buckets` in `wrangler.jsonc`
   (a deploy fails while the bucket is missing):

   ```bash
   npx wrangler@4 r2 bucket create vnlogos-art
   node scripts/art-push.mjs
   ```

## Local preview

```bash
pnpm --dir web install
npm run site
printf 'STATS_DEV=1\n' > .dev.vars
npx wrangler@4 dev
```

With `STATS_DEV=1` there is no sign-in, and without `CF_API_TOKEN` `/stats/` shows made-up sample
numbers. To try the sign-in instead, leave `STATS_DEV` out and pass test values:
`npx wrangler@4 dev --var STATS_USER:demo --var STATS_PASSWORD:demo-pass`. `.dev.vars` is
git-ignored and never deployed.
