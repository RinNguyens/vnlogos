# vnlogos.com Worker

`index.js` serves `web/dist/client/` (the prerendered site) as static files and handles three paths itself:

| Path | What it does |
|---|---|
| `POST /e` | Counts a page view, Copy or Download sent by the site (`web/src/lib/actions.ts`) into Workers Analytics Engine (dataset `vnlogos_events`). Only from vnlogos.com; no cookie, no IP. The privacy page lists every field. |
| `/stats/` | The private stats page: the prerendered `web/dist/client/stats/` (source `web/src/routes/stats.tsx`, Chart.js and shadcn/ui), handed out only after the Access check. |
| `/stats/api?days=1\|7\|30\|90` | The numbers it shows: site events, Cloudflare visitors, jsDelivr, npm, GitHub traffic. |

`/stats/` opens only behind **Cloudflare Access**. The Worker also checks the Access signature
itself, so the page stays shut on `*.workers.dev` or if Access is ever turned off. Until
`ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` are set it shows a "locked" notice and no data.

## One-time setup

1. **Access application** (Cloudflare dashboard → Zero Trust; the free plan covers it):
   - Settings → Authentication: keep **One-time PIN** (a code sent to your email).
   - Access → Applications → Add → *Self-hosted*. Domain `vnlogos.com`, path `stats`.
     Add a second public hostname `www.vnlogos.com`, path `stats`.
   - Policy: *Allow*, Include → *Emails* → your email only.
   - Save, open the application and copy its **Application Audience (AUD) Tag**.
   - Your team domain is under Settings → Custom Pages, e.g. `yourteam.cloudflareaccess.com`.
2. **API token** (My Profile → API Tokens → Create Custom Token), read-only:
   - Account → *Account Analytics* → Read
   - Zone → *Analytics* → Read, and Zone → *Zone* → Read, for zone `vnlogos.com`
3. **Secrets**, from the repository folder (each command asks for the value):

   ```bash
   npx wrangler@4 secret put ACCESS_TEAM_DOMAIN
   npx wrangler@4 secret put ACCESS_AUD
   npx wrangler@4 secret put CF_ACCOUNT_ID
   npx wrangler@4 secret put CF_API_TOKEN
   ```

   Optional, for GitHub repository traffic: a fine-grained token for this repository with
   *Administration: Read*, as `GITHUB_TOKEN`.
4. Deploy (the Website workflow does it on push to `main`), then open https://vnlogos.com/stats/.

## Local preview

```bash
pnpm --dir web install
npm run site
printf 'STATS_DEV=1\n' > .dev.vars
npx wrangler@4 dev
```

With `STATS_DEV=1` and no `CF_API_TOKEN`, `/stats/` skips Access and shows made-up sample numbers.
`.dev.vars` is git-ignored and never deployed.
