-- Who uses vnlogos (worker/usedby.js, /stats/sites/). New tables only, so running worker/schema.sql
-- again does the same; this file is the short way:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-usedby.sql
-- Then, once deployed, the hourly cron fills them; "Chạy ngay" on /stats/sites/ does one run at once.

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
