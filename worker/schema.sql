-- D1 database vnlogos-sponsors (binding DB): orders paid by VietQR (sponsor cards, hand-drawn sets,
-- Di sản packs) with their buyers, and the sponsor cards themselves; and for /api/match, the API keys, use per day and lines that matched
-- nothing. Apply with:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql
-- (--local for `wrangler dev`). Every statement is safe to run again.

-- One order per "Pay" click: a payment code (VNL + 6 digits) the buyer writes in the transfer, and
-- a secret token that opens the after-payment form. `name` and `email` are the buyer's, asked before
-- the QR. The owner marks it paid on /stats/orders/ once the transfer is in (`paid` = `amount` then).
-- `kind` is what was bought: 'sponsor' (a card; `days` it runs), 'commission' (a hand-drawn set
-- from /commission/, code VNV + 6 digits; `days` is the turnaround in working days) or 'heritage' (a Di
-- sản pack from /heritage/pay/, code VNH + 6 digits; `days` is 0). A database made
-- before December 2026 gets the column from worker/migrations/2026-12-commission.sql, run once, and
-- `name` and `email` from worker/migrations/2026-12-buyer.sql, run once, and `user_id` from
-- worker/migrations/2026-12-accounts.sql, and `polar` from worker/migrations/2026-12-polar.sql.
CREATE TABLE IF NOT EXISTS orders (
  code     TEXT PRIMARY KEY,
  token    TEXT NOT NULL,
  amount   INTEGER NOT NULL,
  days     INTEGER NOT NULL,
  promo    TEXT,
  lang     TEXT NOT NULL DEFAULT 'vi',
  status   TEXT NOT NULL DEFAULT 'pending', -- pending, paid
  paid     INTEGER NOT NULL DEFAULT 0,
  created  TEXT NOT NULL,
  paid_at  TEXT,
  kind     TEXT NOT NULL DEFAULT 'sponsor',
  renews   TEXT, -- a renewal: the code of the card's first order, whose card it adds `days` to
  name     TEXT NOT NULL DEFAULT '',
  email    TEXT NOT NULL DEFAULT '',
  user_id  TEXT, -- the account it was made from or claimed into (worker/auth.js), NULL for a guest order
  polar    TEXT -- the Polar checkout that paid it (worker/polar.js), NULL for a bank transfer
);
CREATE INDEX IF NOT EXISTS orders_by_status ON orders (status, created);
CREATE INDEX IF NOT EXISTS orders_user ON orders (user_id);

-- The cards. live: on the site from from_day to to_day. waiting: paid, logo being redrawn.
-- off: turned off by the owner of vnlogos. tagline is the line in Vietnamese, tagline_en in English;
-- each page falls back to the other when one is empty. A database made before this gets tagline_en
-- from worker/migrations/2026-12-sponsor-tagline-en.sql, run once.
CREATE TABLE IF NOT EXISTS sponsors (
  id       TEXT PRIMARY KEY,
  code     TEXT NOT NULL UNIQUE REFERENCES orders(code),
  name     TEXT NOT NULL,
  url      TEXT NOT NULL,
  tagline  TEXT NOT NULL DEFAULT '',
  tagline_en TEXT NOT NULL DEFAULT '',
  email    TEXT NOT NULL,
  logo     TEXT,
  upload   TEXT,
  status   TEXT NOT NULL,
  from_day TEXT,
  to_day   TEXT,
  created  TEXT NOT NULL,
  updated  TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sponsors_running ON sponsors (status, from_day, to_day);

-- How often each bought card was on screen and clicked, per Vietnamese day. Counted by the pages
-- (POST /api/sponsor/seen), only for cards that are live; nothing about who saw it.
CREATE TABLE IF NOT EXISTS sponsor_stats (
  id       TEXT NOT NULL,
  day      TEXT NOT NULL,
  views    INTEGER NOT NULL DEFAULT 0,
  clicks   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (id, day)
);

-- The Di sản packs a sponsor picked (up to PACKS per card, worker/sponsor.js), keyed by the card's
-- first order. A pick is final; the zip stays downloadable from the manage link.
CREATE TABLE IF NOT EXISTS sponsor_packs (
  code      TEXT NOT NULL REFERENCES orders(code),
  edition   TEXT NOT NULL,
  picked    TEXT NOT NULL,
  downloads INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (code, edition)
);

-- The brief of a hand-drawn set (/commission/, worker/commission.js), one per commission order: the
-- package, what to draw, up to five reference links, and the email the files go to. Nothing else
-- about the buyer. Cleared by hand once the files are delivered (see the migration file).
CREATE TABLE IF NOT EXISTS commissions (
  code     TEXT PRIMARY KEY REFERENCES orders(code),
  package  TEXT NOT NULL,
  brief    TEXT NOT NULL,
  refs     TEXT NOT NULL DEFAULT '',
  email    TEXT NOT NULL,
  created  TEXT NOT NULL
);

-- A Di sản pack bought by VietQR (/heritage/pay/, worker/heritage.js), one per order of kind 'heritage'
-- (code VNH + 6 digits): the tier from extra/pro/pro.json, the province for Personal (NULL for the
-- tiers that open every province), and how many zips were downloaded. Nothing about the buyer.
CREATE TABLE IF NOT EXISTS heritage_orders (
  code      TEXT PRIMARY KEY REFERENCES orders(code),
  tier      TEXT NOT NULL,
  edition   TEXT,
  downloads INTEGER NOT NULL DEFAULT 0
);

-- What a Di sản order buys, one row per line of the cart (since 12/2026: several provinces in one order,
-- one VietQR code). Personal is one row per province; Commercial and Extended are one row with edition
-- NULL, every province. `price` is what the line cost when it was bought, from extra/pro/pro.json.
-- heritage_orders keeps the order's tier (and its province when there is only one) and the download count.
CREATE TABLE IF NOT EXISTS heritage_items (
  code      TEXT NOT NULL REFERENCES orders(code),
  tier      TEXT NOT NULL,
  edition   TEXT,
  price     INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS heritage_items_code ON heritage_items (code);

-- ---------- Accounts (worker/auth.js) ----------
-- Signing in with Google or GitHub, to keep what was bought in one place (/account/). A person is a
-- user; each provider account they signed in with is an identity of that user. Two providers with the
-- same verified email are the same user. `email` is only ever a verified one ('' when no provider gave
-- one). No password, no picture, no token from the provider is kept. `avatar` is the picture the person
-- chose for their account themself (worker/account.js): '' for their initials, 'winkfold:<pack>/<name>',
-- or 'photo:<version>' for the file at avatars/<id>.jpg in R2.
CREATE TABLE IF NOT EXISTS users (
  id       TEXT PRIMARY KEY,
  email    TEXT NOT NULL DEFAULT '',
  name     TEXT NOT NULL DEFAULT '',
  created  TEXT NOT NULL,
  seen     TEXT NOT NULL,
  avatar   TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS users_email ON users (email);
-- provider 'google' (subject: the id token's sub) or 'github' (subject: the numeric user id).
CREATE TABLE IF NOT EXISTS identities (
  provider TEXT NOT NULL,
  subject  TEXT NOT NULL,
  user_id  TEXT NOT NULL REFERENCES users(id),
  email    TEXT NOT NULL DEFAULT '',
  login    TEXT NOT NULL DEFAULT '',
  created  TEXT NOT NULL,
  PRIMARY KEY (provider, subject)
);
CREATE INDEX IF NOT EXISTS identities_user ON identities (user_id);
-- A signed-in browser: the SHA-256 of its vn_sid cookie, never the cookie itself. 30 days, renewed
-- while it is used; signing out deletes the row.
CREATE TABLE IF NOT EXISTS sessions (
  hash     TEXT PRIMARY KEY,
  user_id  TEXT NOT NULL REFERENCES users(id),
  created  TEXT NOT NULL,
  expires  TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id);

-- ---------- Statement matching (/api/match, worker/match.js) ----------

-- API keys, made and revoked by the owner with scripts/match-keys.mjs. Only the SHA-256 of a key is
-- kept; the key itself is shown once, when it is made. `id` is the part of the key after "vnl_" and
-- before the second "_", so a key can be named without showing it.
CREATE TABLE IF NOT EXISTS api_keys (
  id       TEXT PRIMARY KEY,
  hash     TEXT NOT NULL UNIQUE,
  name     TEXT NOT NULL,
  note     TEXT NOT NULL DEFAULT '',
  created  TEXT NOT NULL,
  revoked  TEXT
);

-- Lines sent and lines matched, per key and per day (Vietnam time). key_id '' is calls without a key.
-- /api/address (worker/address.js) counts in the same table under key_id 'address:<id>' ('address:'
-- without a key): calls, lines = wards or provinces answered, matched = calls that found something.
CREATE TABLE IF NOT EXISTS api_usage (
  key_id   TEXT NOT NULL,
  day      TEXT NOT NULL,
  calls    INTEGER NOT NULL DEFAULT 0,
  lines    INTEGER NOT NULL DEFAULT 0,
  matched  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (key_id, day)
);

-- Lines that matched no brand, for the owner to add aliases. Only the normalised text (lower case, no
-- accents, digit runs that could be card or account numbers replaced by #), how often, and the first
-- and last day it came. Nothing about who sent it.
CREATE TABLE IF NOT EXISTS match_misses (
  text     TEXT PRIMARY KEY,
  n        INTEGER NOT NULL DEFAULT 0,
  first_day TEXT NOT NULL,
  last_day  TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS match_misses_top ON match_misses (n DESC);

-- Searches on the site that found no logo (worker/searches.js, /stats/searches/): the cleaned text, how
-- often it came per Vietnam day, nothing about who searched. Texts with an email address or a long number
-- are never written; the hourly cron deletes a day after 180 days. The Worker makes this table itself.
CREATE TABLE IF NOT EXISTS search_misses (
  text TEXT NOT NULL,
  day  TEXT NOT NULL,
  n    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (text, day)
);

-- Who uses vnlogos (worker/usedby.js, /stats/sites/). A site is a host (example.com) or a GitHub
-- repository (github:owner/name). Only what a site or repository says about itself in public, and
-- counts: no visitor's IP, browser string or anything else that tells one person from another.
CREATE TABLE IF NOT EXISTS usedby_sites (
  key          TEXT PRIMARY KEY,
  kind         TEXT NOT NULL,             -- site | repo
  sources      TEXT NOT NULL DEFAULT '',  -- embed, github, npm, pypi (comma separated)
  first_seen   TEXT NOT NULL,
  last_seen    TEXT NOT NULL,
  link         TEXT NOT NULL DEFAULT '',
  title        TEXT NOT NULL DEFAULT '',
  description  TEXT NOT NULL DEFAULT '',
  icon         TEXT NOT NULL DEFAULT '',
  lang         TEXT NOT NULL DEFAULT '',
  generator    TEXT NOT NULL DEFAULT '',
  final_url    TEXT NOT NULL DEFAULT '',  -- where its home page ended up after redirects
  found        TEXT NOT NULL DEFAULT '',  -- how the home page loads vnlogos: jsdelivr, unpkg, vnlogos.com, name
  found_files  TEXT NOT NULL DEFAULT '',  -- vnlogos files the home page names
  homepage     TEXT NOT NULL DEFAULT '',  -- a repository's homepage
  repo         TEXT NOT NULL DEFAULT '',  -- a site's repository, when one names it as homepage
  version      TEXT NOT NULL DEFAULT '',  -- the vnlogos version a dependency file asks for
  files        TEXT NOT NULL DEFAULT '',  -- where a repository names vnlogos
  stars        INTEGER,
  language     TEXT NOT NULL DEFAULT '',
  pushed_at    TEXT,
  owner_type   TEXT NOT NULL DEFAULT '',
  archived     INTEGER NOT NULL DEFAULT 0,
  checked_at   TEXT,
  check_status INTEGER,                   -- HTTP status of the last look (0 failed, -1 timed out)
  hidden       INTEGER NOT NULL DEFAULT 0,
  note         TEXT NOT NULL DEFAULT ''
);
-- Files fetched from vnlogos.com with a site's page as Referer, per UTC day (Cloudflare's logs).
CREATE TABLE IF NOT EXISTS usedby_daily (
  key  TEXT NOT NULL,
  day  TEXT NOT NULL,
  file TEXT NOT NULL,
  n    INTEGER NOT NULL,
  PRIMARY KEY (key, day, file)
);
-- The site's pages those fetches came from (host and path, no query), the top 50 a day.
CREATE TABLE IF NOT EXISTS usedby_page_day (
  key  TEXT NOT NULL,
  day  TEXT NOT NULL,
  page TEXT NOT NULL,
  n    INTEGER NOT NULL,
  PRIMARY KEY (key, day, page)
);
-- The same fetches by the visitor's country.
CREATE TABLE IF NOT EXISTS usedby_country (
  key     TEXT NOT NULL,
  day     TEXT NOT NULL,
  country TEXT NOT NULL,
  n       INTEGER NOT NULL,
  PRIMARY KEY (key, day, country)
);
-- When each part of the cron last ran: cf:<day> per Cloudflare day read, github, error:<part>.
CREATE TABLE IF NOT EXISTS usedby_runs (
  job  TEXT PRIMARY KEY,
  at   TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS usedby_daily_day ON usedby_daily (day);
-- Page views of vnlogos.com per UTC day and country, for the home page's map (worker/index.js,
-- storeCountries). Analytics Engine forgets after about three months; these totals do not.
CREATE TABLE IF NOT EXISTS view_country (
  day     TEXT NOT NULL,
  country TEXT NOT NULL,
  n       INTEGER NOT NULL,
  PRIMARY KEY (day, country)
);

-- The day a gift for sponsors began that starts with something happening (500 stars, 1.0 on npm).
-- The hourly cron makes this table itself (worker/gifts.js).
CREATE TABLE IF NOT EXISTS gift_days (
  id  TEXT PRIMARY KEY,
  day TEXT NOT NULL
);
