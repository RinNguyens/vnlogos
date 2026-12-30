# vnlogos.com Worker

`index.js` serves `web/dist/client/` (the prerendered site) as static files and handles these paths itself:

| Path | What it does |
|---|---|
| `/ko/…`, `/ja/…`, `/zh/…`, `/fr/…`, `/hi/…` | Every page in these five languages, read from its pack in `/_pages/` (`page-packs.js`; `scripts/page-packs.mjs` writes the packs as the last step of `npm run site`). Same headers, redirects and 304s as a static page; a page no pack has goes to the static files, so `_redirects` and the language's 404 still answer. |
| `POST /e` | Counts a page view, Copy or Download sent by the site (`web/src/lib/actions.ts`) into Workers Analytics Engine (dataset `vnlogos_events`). Only from vnlogos.com; no cookie, no IP. The privacy page lists every field. |
| `POST /e/search` | The text of a search that found no logo (`searches.js`), sent by the site's search boxes (`web/src/lib/missed-search.ts`). Only from vnlogos.com; cleaned in the browser and again here, dropped whole when it holds an email address or six digits or more. Always answers 204. |
| `/mv/s.js`, `POST /mv/e` | minkview's script and collector, first party. Both go to the `minkview` Worker on this account over the service binding `MINKVIEW` (entrypoint `Collector`), with the visitor's IP and browser string, which minkview hashes with a daily salt and does not store. Hits from `/stats/` are dropped. Orders (`identify`) and the payments confirmed on `/stats/orders/` (`payment`) are sent to it as well, so income shows per source. The minkview Worker must be deployed before this one. |
| `/stats/login/` | The sign-in page (`web/src/routes/stats_.login.tsx`). Posting it checks the name and password and sets a session cookie. |
| `POST /stats/logout` | Signs out. |
| `/stats/` | The private stats page (`web/src/routes/stats.tsx`, parts in `web/src/components/stats/`), handed out only to a signed-in visitor; anyone else is sent to the sign-in page. |
| `/stats/api?days=1\|7\|30\|90\|all` | The numbers it shows: site events, Cloudflare visitors, jsDelivr, npm, PyPI, GitHub traffic. The page asks for `all` (since launch) every minute while its tab is in view. 401 without a session. |
| `/stats/api/live` | The top of that page, asked for every 5 seconds while its tab is in view: the last 60 minutes of site events by minute, the newest 14 events, the hour's pages, referrers and countries, and the totals of yesterday and today (UTC). Two Analytics Engine queries a call. 401 without a session. |
| `/api/pulse` | Public, for the home page's "Open numbers" section: daily page views, visitors, copies, downloads, jsDelivr and npm since launch. Daily totals only (no pages, referrers, countries or logos); cached an hour at the edge, five minutes when a source failed. |
| `/api/countries` | Public, for the home page's map: the countries page views have come from since launch, each with a shade from 1 to 10 (log scale). No counts, shares or ranks. The hourly cron keeps the daily totals in D1 (`view_country`, `migrations/2026-12-view-country.sql`), since Analytics Engine forgets after about three months. Cached an hour at the edge; 503 when it has nothing to read (the section then hides). |
| `/api/open.json` | Public, for the `/open/` page ("Open numbers"): the last 30 full days (UTC) of page views, Cloudflare's unique IPs, copies, downloads, jsDelivr hits and npm downloads, plus npm and jsDelivr week and month, PyPI day, week and month (pypistats.org) and GitHub stars. Totals only (no pages, referrers, countries, logos or IPs) and no money figures yet. Cached an hour at the edge, five minutes when a source failed; a failed source is `null`. |
| `/api/match` | The brand behind card-statement lines (`match.js`): `GET ?q=` up to 50, or `POST` a JSON array, up to 1,000 lines with an API key. See below. |
| `/api/address`, `/api/address/*` | Provinces and wards (`address.js`) for shops that can't install the package: search, the province list, a province's wards, a ward by code, and a province–ward check. Same keys as `/api/match`. See below. |
| `/stats/searches/`, `/stats/searches/api` | The owner's list of those searches, most wanted first. Behind the same sign-in. See below. |
| `/stats/sites/`, `/stats/sites/api` | Who uses vnlogos (`usedby.js`): sites that fetch files from vnlogos.com, repositories that name the package, what each home page says. Behind the same sign-in. See below. |
| `/stats/sites/api/live` | Today's fetches per site, straight from Analytics Engine, and when the cron last finished. The page asks every 5 seconds while its tab is in view and takes the whole list again only after a cron run. |
| `/stats/match/` | The owner's view of `/api/match`: the most common lines that matched nothing, and lines per key per day; then `/api/address` calls per key. Behind the same sign-in as `/stats/`; `?format=json` for the numbers. The open page asks for itself every 5 seconds with `?since=<stamp>` and gets a 204 while no call has come in. |
| `/strip.svg` | A payment strip ("Chấp nhận thanh toán") as one self-contained SVG, for shops that paste HTML (`strip.js`). Same query as the `/payments/` maker; see below. |
| `/art/<path>` | One drawing from the private R2 bucket `vnlogos-art`. `?dl=1` sends it as a download. |
| `/api/sponsor/*`, `/api/sponsors`, `/hooks/*` | Sponsor cards paid by VietQR (`sponsor.js`); see below. |
| `/api/order/methods`, `POST /api/order/polar`, `POST /hooks/polar` | The same orders paid on Polar (`polar.js`); see below. |
| `/api/commission/*` | Hand-drawn sets ordered on `/commission/`, paid by VietQR through the same webhook (`commission.js`); see below. |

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

## Statement matching

`match.js` serves `/api/match` with the package's own `matchBrand()`. Without a key it is open to
every site, 30 calls a minute per address (`MATCH_LIMIT`), 50 lines a call. With an API key
(`Authorization: Bearer vnl_…`) it takes 1,000 lines a `POST` and 600 calls a minute per key
(`MATCH_KEY_LIMIT`). A wrong or revoked key gets 401.

D1 (binding `DB`, tables in `schema.sql`) keeps:

- `api_keys`: the SHA-256 of each key, a name and a note. Never the key.
- `api_usage`: calls, lines and matched lines per key and Vietnam day (`''` for no key).
- `match_misses`: lines that matched nothing, scrubbed by `scrub()` (lower case, no accents, runs of
  four digits or more turned into `#`; transfers between people and lines with an email skipped),
  with a count and the first and last day. Nothing about the caller.

`/stats/match/` lists the 200 most common misses with the brand each one matches now, so after
adding aliases to `data/brands.json` and deploying, the button "Xoá những dòng giờ đã khớp" clears them.

Keys are made by the owner; there is no sign-up:

```bash
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql   # once, adds the tables
node scripts/match-keys.mjs new "Công ty A" --note "who, how to reach them" --remote
node scripts/match-keys.mjs list --remote
node scripts/match-keys.mjs revoke <id> --remote
```

`new` prints the key once. A revoked key stops working within a minute. Use `--local` instead of
`--remote` for the database `wrangler dev` uses.

## Addresses

`address.js` serves `/api/address` with the package's own `vnlogos/address` (`dist/address.js`, which
`scripts/build.mjs` makes from `src/address.js` and `data/provinces.json`, `data/wards.json`), so the
HTTP answers and the npm package never disagree. wrangler bundles the lists into the Worker: about
330 KiB more, 1,341 KiB in all (169 KiB gzip), far under Cloudflare's limit.

| Path | Answers |
|---|---|
| `GET /api/address?q=ben thanh&province=79&limit=10` | Wards matching `q` (a name, accents optional, or a code), best first; `province` keeps to one; `limit` 1–50, default 10 |
| `GET /api/address/provinces` | The 34 provinces; `?q=` searches them, old pre-2025 names included (`binh duong` → 79) |
| `GET /api/address/provinces/79` | One province and its number of wards |
| `GET /api/address/provinces/79/wards` | Its wards |
| `GET /api/address/wards/26743` | One ward and its province |
| `GET /api/address/check?province=79&ward=26743` | `ok: true` with both, or `ok: false` with `reason` (`unknown-province`, `unknown-ward`, `ward-not-in-province`), a message in English and Vietnamese, and the ward's real province |

The scheme: the collection is `/api/address`, searched with `?q=` like `/api/match`; things with a
code are paths (`/provinces/<2 digits>`, `/provinces/<2 digits>/wards`, `/wards/<5 digits>`); the one
question that takes two codes, `check`, takes them as parameters. Every answer is JSON with `asOf`
(`{ provinces, wards }`, the day each list was checked), errors included.

Input is strict: codes must be two or five digits, `q` at most 64 characters, `limit` 1 to 50, no
unknown or repeated parameters (jQuery's `_` cache buster is ignored). Those get `400` with a reason,
a code that is no province or ward `404`, other methods `405`. CORS is open; `OPTIONS` answers the
preflight for `Authorization`.

Without a key: 60 calls a minute per address (`ADDRESS_LIMIT`). With an `/api/match` key
(`Authorization: Bearer vnl_…`): 1,200 a minute per key (`ADDRESS_KEY_LIMIT`). A wrong or revoked
key gets `401`. Each answered `GET` with a key adds to `api_usage` under `key_id` `address:<key id>`
(calls without a key are not written: a picker calls on every keystroke): `calls`, `lines` (wards or provinces in the answer) and `matched` (calls that found
something). That is the existing table, so **no migration**; `/stats/match/` and
`node scripts/match-keys.mjs list` show these calls apart from the statement lines. Nothing about the
query or the caller is kept.

Answers are `public, max-age=3600, s-maxage=86400` and kept in the edge cache under the route, the
normalised input (folded `q`, codes, limit), the lists' `asOf` and an API version, so `Bến Thành` and
`ben thanh` share one copy and a new list never meets an old answer. A keyed call answered from the
edge still counts. After changing the shape of an answer, bump `API` in `address.js`.

## Payment strip image

`strip.js` serves `GET /strip.svg?l=vcb,momo,visa&h=36&s=badge&t=color&bg=light&g=10&r=0&a=center&title=…`:
the strip the `/payments/` maker shows, as one image a shop on Haravan, Sapo, WordPress or Shopify can
paste in an HTML block. The maker's "Embed" box writes the snippet, an `<img>` inside
`<a href="https://vnlogos.com/payments/">` (links inside an SVG do nothing in `<img>`, so the
backlink is the wrapping link).

- **One renderer.** Layout and the SVG writer are `web/src/lib/strip-core.ts`, used by the page and
  here, with no DOM: the title's width is a guess (0.56 em a letter), and the page sizes the
  snippet's `width` and `height` with the same guess. The data is the package's (`dist/index.js`,
  loaded on the first call, like `match.js`).
- **Self-contained.** Every logo is read from the site's files through `ASSETS` and put in the SVG as
  a base64 `data:` URI; an SVG shown by `<img>` loads nothing from outside. Tech logos are measured
  from their viewBox, as on the page. At most 2 MB of logo files per image.
- **Strict.** Only `l h s t bg g r a title`, each once. `l`: 1 to 40 known ids (bank, brand or tech),
  each once. `h`, `g`, `r`, `s`, `t`, `bg`, `a`: only the maker's own values. `title`: up to 60
  characters, no control characters, escaped in the SVG. Anything else is `400` with a one-line
  reason (cached a minute, never at the edge).
- **Cached.** `public, max-age=86400, s-maxage=604800`, an `ETag` (SHA-256 of the SVG) and `304`s.
  The edge copy in `caches.default` is keyed by the canonical query (the maker's `writeQuery()`, so
  the same strip written another way is one copy) plus the package version, so a release redraws it.
- The SVG goes out with `nosniff`, a CSP that allows only `data:` images, CORS open and
  `Cross-Origin-Resource-Policy: cross-origin`, so any site may show it.

`pnpm dev` in `web/` proxies `/strip.svg` to `wrangler dev` like `/api`.

## Sponsor cards

`sponsor.js` sells the sponsor card on `/sponsor/` by VietQR or on Polar (see "Polar").

1. `/sponsor/pay/` asks the buyer's name and email and posts them to `POST /api/sponsor/order`: back
   come a payment code `VNL` + 6 digits, a secret token, and a VietQR image (VietQR's Quick Link,
   `img.vietqr.io`) with the amount and the code filled in. The owner is mailed the new order. The
   page polls `GET /api/sponsor/status` every 4 seconds.
2. Nothing watches the bank account. When the transfer shows up in the bank app, the owner presses
   "Đã nhận tiền" on `/stats/orders/` (see below) and the order is paid in full.
3. The page moves to `/sponsor/done/?code=…&t=…`: name, link, one line, email, and the logo. A logo
   already in the library puts the card up at once for the order's days (30, or 180 with the launch
   code). An upload goes to R2 under `sponsor-uploads/` and is mailed to the owner to redraw; the
   buyer comes back to the same link to pick the redrawn logo, and the days start then. The buyer
   gets no mail (Email Sending on this plan reaches only verified addresses), so the page asks
   them to keep the link; the owner's mail has it too.
4. `GET /api/sponsors` lists the running cards (cached a minute); every sponsor slot on the site
   reads it. The owner's email has a link to `/hooks/sponsor-off` that takes a card down.

Price, slots, launch code, gifts and bank account: `web/src/content/sponsor-offer.json`.

**Gifts** (`gifts` in that file, `worker/gifts.js`): five events with a lower price and extra days, each with
its own code. Three have dates; `STAR500` starts at the 500th star and `SHIP10` when `vnlogos@1.0.0` is on
npm, for seven days. The hourly cron sees those two and keeps the day in D1 (`gift_days`, a table it makes
itself, so there is nothing to run). `/api/sponsors` tells the site which one runs, and the site opens it
once per browser. Look at any of them with `?gift=new-year`, `stars`, `v1`, `black-friday` or `birthday` on a
page. A gift order is held for 72 hours, then ends: the buyer is asked to order again, and a transfer sent in
time is still confirmed as ordered.

Setup, once:

```bash
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql
npx wrangler@4 secret put ORDER_SECRET      # signs the owner's take-down links (any long random string)
npx wrangler@4 secret put NOTIFY_EMAIL      # where order mail goes
npx wrangler@4 email sending enable vnlogos.com   # done 03/12/2026; binding EMAIL in wrangler.jsonc
```

Take-down links mailed before 14/12/2026 were signed with the old `SEPAY_API_KEY`: set
`ORDER_SECRET` to that same value to keep them working, or to a new one to void them.

Locally, `.dev.vars` takes `ORDER_SECRET="…"`, `SPONSOR_DEV="1"` and `STATS_DEV="1"` (lets `localhost:3000` post),
and `npx wrangler@4 d1 execute vnlogos-sponsors --local --file worker/schema.sql` makes the tables.
`pnpm dev` in `web/` proxies `/api` and `/hooks` to `wrangler dev` on port 8788.

## Orders and payments: `/stats/orders/`

Every order sold by VietQR (sponsor cards `VNL…`, hand-drawn sets `VNV…`, Di sản packs `VNH…`) asks
the buyer's name and email before it shows the QR, keeps them on the order (`orders.name`,
`orders.email`) and mails the owner. A transfer has no payment provider and no webhook (orders paid on Polar do, below): the VietQR image
is VietQR's free Quick Link (`img.vietqr.io`), straight to the account in `sponsor-offer.json`.

`/stats/orders/`, behind the `/stats/` sign-in, is a prerendered page (`web/src/routes/stats_.orders.tsx`,
`web/src/components/stats/orders.tsx`) filled from `GET /stats/orders/api`
(`orders-admin.js`), asked every 5 seconds with `?since=<stamp>`, which answers `{"same":true}` while no
order is new or paid. The orders waiting for money come first, then the paid ones by day, and the chosen
order stands beside the list with what to look for in the bank app, its buyer, what was bought, its card
on the site and what happened when. It searches without accents, filters by state and kind, and exports
CSV (`?format=csv` for all, or the rows selected). When the bank app shows a transfer with an order's
code and the full amount, press "Đã nhận tiền" on the order, or select several and confirm them at once
(`POST /stats/orders/api`, `{"action":"paid","codes":[…]}`, up to 50, JSON only, same origin).
`confirmPaid()` in `sponsor.js` marks each one paid once (two presses at once pay it once) and does
what that kind needs (a sponsor slot and the card form, a renewal's days, a commission receipt, the
Di sản downloads). The page says when a payment needs a refund: past the last slot or the month's
places, a renewal for a card that is off, or a launch code paid after its 72 hours.

"Xoá đơn" (`{"action":"delete","codes":[…]}`, same limits) removes orders nobody has paid, with their
`heritage_*` and `commissions` rows, for good. The Worker leaves a paid order whole whatever the page asks.

Before deploying the Worker that has this, once:

```bash
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-buyer.sql   # adds orders.name, orders.email
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql
npx wrangler@4 secret put ORDER_SECRET
npx wrangler@4 secret delete SEPAY_API_KEY
```

and turn the webhook off in SePay (`/hooks/sepay-payment` now answers 404).

## Searches that found nothing: `/stats/searches/`

`searches.js` keeps each text per Vietnam day in D1 (`search_misses`: text, day, count) and nothing about
who searched. What is kept is decided by `cleanSearch()` in `web/src/lib/search-text.ts`, shared with the
browser. The Worker makes the table itself on the first search or cron run, so there is **no migration**.
The hourly cron deletes a day after 180 days. A flood is held by `SEARCH_LIMIT` (20 a minute per address)
and by 2,000 different texts a day.

The page searches every text again in today's library, so a logo added since moves to "Đã có" after the
deploy; "Bỏ" takes texts off the list. The privacy page describes all of this in every language: change it
there too.

## Who uses vnlogos: `/stats/sites/`

An hourly cron (`triggers` in `wrangler.jsonc`, `scheduled()` in `index.js`) runs `usedbyCron()` in
`usedby.js`, a little each time to stay under a Worker's subrequest limit:

- **Files fetched from other sites** (`/_ref/`, dataset `vnlogos_refs`, read with `CF_ACCOUNT_ID` and
  `CF_API_TOKEN`, Account › Analytics › Read, as `/stats/` does). Most files under `/logos/`,
  `/svg/`, `/thumbs/` and `/r/` skip the Worker, and the Free plan's analytics API has no Referer, so a Transform
  Rule on the zone sends the ones fetched from another site to `/_ref/<path>` (below). The Worker writes
  one data point (Referer host and path without the query, the file, the country) and serves the file.
  The cron sums today on every run, then yesterday and older days not read yet, three a run.
- **GitHub** (secret `GITHUB_TOKEN`; code search needs any valid token): once a day, public repositories
  whose `package.json`, `requirements.txt` or `pyproject.toml` names vnlogos, or whose code links
  `cdn.jsdelivr.net/npm/vnlogos`, `unpkg.com/vnlogos` or `vnlogos.com/logos`. Then eight repositories a
  run get their public details; a homepage becomes a site.
- **Home pages**: eight sites a run, each once a week, 256 KB at most, user agent `vnlogos-usedby`.

No visitor IP or browser string is read or kept. Hide, note and check again from the page.

The Transform Rule (Rules › Transform Rules › Rewrite URL, on vnlogos.com; the Free plan allows ten).
Name "vnlogos: count files fetched from other sites", custom filter expression:

```
(starts_with(http.request.uri.path, "/logos/") or starts_with(http.request.uri.path, "/svg/")
 or starts_with(http.request.uri.path, "/thumbs/") or starts_with(http.request.uri.path, "/r/"))
and http.referer ne ""
and not starts_with(http.referer, "https://vnlogos.com/")
and not starts_with(http.referer, "https://www.vnlogos.com/")
```

Path: rewrite to Dynamic `concat("/_ref", http.request.uri.path)`; query: preserve. Without the rule
nothing breaks, the embed count stays at zero.

Before the first deploy with it, add the tables:

```bash
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-usedby.sql
```

Then press "Chạy ngay" on `/stats/sites/` a few times (each press is one cron run) to fill the last days.
In `wrangler dev` with `STATS_DEV=1` and empty tables, the page shows made-up sites.

## Đặt vẽ riêng (hand-drawn sets)

`commission.js` takes orders for a line-icon set or a seal drawn by Rin, on `/commission/`. Packages,
prices, turnaround, the monthly cap and the switch `open` are in `web/src/content/commission.json`
(read by the page too). While `open` is `false`, `POST /api/commission/order` answers 403 `closed`
and the page shows "Sắp mở" with a link to `/request/`.

1. The form posts the brief to `POST /api/commission/order`: a package id, what to draw, up to five
   reference links, the buyer's name and email, and a tick that the buyer has the right to the name and pictures. It is
   refused with 409 `full` (and `next`, the 1st of next month) once `perMonth` orders were paid this
   month, Vietnam time. Unpaid orders hold nothing.
2. The order is a row in `orders` with `kind = 'commission'` and a code `VNV` + 6 digits; the brief is
   a row in `commissions`. `/commission/pay/?code=…&t=…` shows the VietQR and polls
   `GET /api/commission/status`.
3. The owner is mailed the brief when the order is made, reply-to the buyer. Pressing "Đã nhận tiền"
   on `/stats/orders/` calls `commissionPaid()`, which flags the order if two people paid for the
   month's last place. The buyer gets a receipt only with `buyerMail: true`.

Before opening, once:

```bash
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-commission.sql   # adds orders.kind
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql                          # adds commissions
```

Run both before deploying a Worker that has `commission.js`: the sponsor slot count reads
`orders.kind`.

## The sponsor's manage page

Once a card is filled in, its link `/sponsor/done/?code=…&t=…` opens the manage page
(`web/src/components/site/sponsor-dashboard.tsx`). Everything goes through the first order's code and
token:

- **Views and clicks.** Pages report a card half on screen (once per page) and a click with
  `navigator.sendBeacon` to `POST /api/sponsor/seen`; only live cards bought here count, crawlers and
  scripts are skipped (user agent), 120 beacons a minute per address (`SEEN_LIMIT`). Daily totals in
  `sponsor_stats`; nothing about the visitor. Card links carry `utm_source=vnlogos&utm_medium=sponsor`.
- **Renewing.** `POST /api/sponsor/renew` makes an order with `renews` = the first code, the same
  token, the card's price and days. Paid, its days go on the end of the card (or start today if it
  had ended). Renewals never hold a slot. Refused while the logo is being redrawn, once the card is
  off, or past a year ahead.
- **Di sản packs.** `card.packs` (3) per card, picked with `POST /api/sponsor/pick`, final, kept in
  `sponsor_packs`. `GET /api/sponsor/pack?code&t&e=<edition>` streams
  `premium/heritage/release/vnlogos-pro-<id>-<version>.zip` from R2 (versions from `extra/pro/pro.json`),
  so run `node scripts/art-push.mjs --only premium` after `release.py` builds a new zip.
- **Taking it down.** `POST /api/sponsor/off`, final, mails the owner.
- **Badge and README.** `/sponsor/badge.svg` and `/sponsor/badge-vi.svg` are static. `GET /api/sponsors.svg`
  draws the running cards with their logos inlined, for the README; cached an hour at the edge.

Before deploying, once:

```bash
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-sponsor-dashboard.sql   # adds orders.renews
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql                                 # adds sponsor_stats, sponsor_packs
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-sponsor-tagline-en.sql  # adds sponsors.tagline_en
```

The slot count reads `orders.renews`, so the column must be there before the Worker is.

## Accounts: signing in with Google or GitHub

`worker/auth.js`, written by hand on Web Crypto (no auth library). `/auth/google` and `/auth/github`
send the buyer to the provider with a state, a nonce and a PKCE challenge in a signed, 10-minute
cookie (`vn_oauth`, `Path=/auth/`). `/auth/callback/<provider>` checks them, trades the code, and finds
the user by provider id, else by the same verified email, else makes one. The session is a random id
in `vn_sid` (HttpOnly, Secure, SameSite=Lax, 30 days, renewed while it is used); D1 keeps only its
SHA-256 (`users`, `identities`, `sessions` in `schema.sql`). `GET /api/me` says who is signed in and
which providers are set up: the site offers only those, so nothing shows before the secrets are in.
Twenty tries a minute per address (`AUTH_LIMIT`).

What the account holds (`worker/account.js`, the page `/account/`): every order made while signed in
(`orders.user_id`: Di sản, sponsor cards and their renewals, hand-drawn sets), the Di sản packs those
paid for, zips by session (`/api/heritage/zip?e=<id>` with no code), and orders brought in later by
their link or, when the buyer asks, by the verified email. A cart that asks for what the account
already owns is refused (`409 owned`). `DELETE /api/account` removes the user, its photo, its providers and
sessions; the orders stay in the books, in no account, and still open from their links.

The account's picture is chosen under Settings there: one of [Winkfold](https://winkfold.dev/)'s avatars
(npm `@winkfold/avatars`, MIT, drawn in the browser; D1 keeps only its name) or a photo. The page crops a
photo to a 384 × 384 JPEG before it is sent, which also drops what the camera wrote in the file. It is
kept in R2 at `avatars/<user id>.jpg` and `GET /api/account/avatar` gives it only to its owner. Needs, once:

```bash
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-avatar.sql   # adds users.avatar
```

Setup, once:

1. Google Cloud console → APIs & Services → Credentials → OAuth client ID, type "Web application".
   Authorised redirect URI `https://vnlogos.com/auth/callback/google` (and
   `http://localhost:3000/auth/callback/google` for local tries). Consent screen: scopes
   `openid`, `email`, `profile` only.
2. GitHub → Settings → Developer settings → OAuth Apps → New. Homepage `https://vnlogos.com`,
   callback `https://vnlogos.com/auth/callback/github`. (A second app for localhost, since an OAuth
   App has one callback.)
3. The secrets, then the migration:

```bash
npx wrangler@4 secret put GOOGLE_CLIENT_ID
npx wrangler@4 secret put GOOGLE_CLIENT_SECRET
npx wrangler@4 secret put GITHUB_CLIENT_ID
npx wrangler@4 secret put GITHUB_CLIENT_SECRET
npx wrangler@4 secret put AUTH_SECRET      # any long random string: signs vn_oauth
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-accounts.sql
npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql
```

Locally, put the same five in `.dev.vars` and run `wrangler dev --var AUTH_ORIGIN:http://localhost:3000`,
so the callback comes back through Vite, which proxies `/auth` too.

## Polar

`/heritage/pay/`, `/sponsor/pay/` and the order page `/order/` let the buyer pick VietQR or Polar
(`web/src/components/site/pay-method.tsx`). With Polar, `polar.js` makes a checkout for the order, priced
from the order in VND and USD, and the buyer goes to it. The order is marked paid by itself, by the
webhook (`order.paid`) or by the order page the buyer comes back to, whichever is first. A payment that
does not add up (wrong amount, unknown order, paid twice) is mailed to the owner and confirms nothing.
Refunds are made on Polar by hand.

A Di sản event (`sales` in `web/src/content/heritage-pay.json`) lowers some tiers for a few days, on
Vietnam's clock, on the site and here alike. An order keeps the đồng price it was made at, and its
dollar price is found again from that one (`usdOf` in `heritage.js`), so keep an ended event in the
list and never give a tier two prices with the same đồng figure.

Each kind opens on its own, once `POLAR_TOKEN` and its product id are set; until then its Polar option
shows as "Chưa mở". Both are open since 26/12/2026. To close one, delete its product secret; the other
keeps working: `npx wrangler@4 secret delete POLAR_PRODUCT_SPONSOR`. Read Polar's
[acceptable use policy](https://polar.sh/legal/acceptable-use-policy) before selling another kind there.

The access token expires on 26/12/2027: put a new one in `POLAR_TOKEN` before then, or Polar stops for both.

Setup, once:

1. On the database, before deploying:
   `npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-polar.sql`
2. On Polar, make one product "vnlogos Di sản", one-time, private, priced in USD and VND, with **no
   benefits** (the zips come from the order page) and no checkout link. Its own price is never charged.
   For sponsor cards, one more made the same way: "vnlogos sponsorships".
3. Make an access token with `checkouts:write` and `checkouts:read`, and a webhook to
   `https://vnlogos.com/hooks/polar`, format Raw, API version 2026-10, event `order.paid`.
4. The secrets:

```bash
npx wrangler@4 secret put POLAR_TOKEN
npx wrangler@4 secret put POLAR_WEBHOOK_SECRET     # whsec_…
npx wrangler@4 secret put POLAR_PRODUCT_HERITAGE   # the product's id
npx wrangler@4 secret put POLAR_PRODUCT_SPONSOR    # the sponsor product's id
```

To try it on this machine with no Polar account, copy the values listed at the top of
`scripts/polar-dev.mjs` into `.dev.vars` and run `npm run polar:dev` next to `wrangler dev` and `pnpm dev`:
a stand-in for Polar with a page to pay, fail or walk away, and the signed webhook. Both kinds can be
opened there.

To try it on Polar's sandbox, put the sandbox's values in `.dev.vars` with
`POLAR_API=https://sandbox-api.polar.sh`, and run `wrangler dev --var AUTH_ORIGIN:http://localhost:3000`, so
Polar sends the buyer back to the dev server.

## Official brand pages (claims)

`claim.js` lets a brand claim its page on `/claim/` by proving it owns its domain. Settings and the
switch `open` are in `web/src/content/claim.json` (read by the page too). While `open` is `false`,
every `/api/claim/*` call answers 403 `closed`; without the secret `CLAIM_SECRET`, 503. No D1 table:
nothing about a claim is stored, and the owner's mail is the only record.

1. `POST /api/claim/token` with `{ brand }` (and `domain` for a brand with more than one) answers the
   record to add: `TXT _vnlogos-claim.<domain> "vnlogos-claim=<token>"`. The token is the first 32 hex
   digits of HMAC-SHA256(`CLAIM_SECRET`, `brand|domain|YYYY-MM`), the month in Vietnam time; this month's
   and last month's are accepted. The domain must be the host of the brand's `website` (a bank's
   `cardsUrl` too), without `www.` (`worker/claim-domains.js`); anything else is 400 `domain`.
2. `POST /api/claim/check` reads the record through Cloudflare's DNS over HTTPS
   (`https://cloudflare-dns.com/dns-query`, JSON): 200 `ok`, 409 `dns-missing` or `dns-wrong`, 502
   `dns-lookup` if DNS can't be asked.
3. `POST /api/claim/submit` checks the record again, then the contact name, a work email on the brand's
   site, up to six SVG/PNG links on the brand's site and/or a press-kit link, up to six colours, a note,
   and the tick. It mails the owner (reply-to the claimant) with everything and the `verified` lines to
   paste, and answers a reference `CLM` + 6 digits. A failed mail is a 502, never a silent success.

Review is by hand: add `"verified": { "domain": "…", "date": "YYYY-MM-DD" }` (and `guidelines`, a press-kit
link, if they sent one) to the brand in `data/brands.json` or `data/banks.json`, with any new files and
colours, in a PR. `scripts/build.mjs` refuses a `verified.domain` that is not the brand's own.

Before opening, once: `npx wrangler@4 secret put CLAIM_SECRET` (a long random string, e.g.
`openssl rand -hex 32`). Changing it later voids every token already handed out.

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
