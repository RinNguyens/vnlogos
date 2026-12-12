-- D1 database vnlogos-sponsors (binding DB): sponsor-card orders, the bank transfers SePay reported,
-- and the cards themselves; and for /api/match, the API keys, use per day and lines that matched
-- nothing. Apply with:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql
-- (--local for `wrangler dev`). Every statement is safe to run again.

-- One order per "Pay" click: a payment code (VNL + 6 digits) the buyer writes in the transfer, and
-- a secret token that opens the after-payment form. `paid` adds up every transfer with the code.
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
  paid_at  TEXT
);

-- Every incoming transfer SePay sent, once (its `id` is unique), matched to an order or not.
CREATE TABLE IF NOT EXISTS payments (
  id       INTEGER PRIMARY KEY,
  code     TEXT,
  amount   INTEGER NOT NULL,
  content  TEXT,
  at       TEXT NOT NULL
);

-- The cards. live: on the site from from_day to to_day. waiting: paid, logo being redrawn.
-- off: turned off by the owner of vnlogos.
CREATE TABLE IF NOT EXISTS sponsors (
  id       TEXT PRIMARY KEY,
  code     TEXT NOT NULL UNIQUE REFERENCES orders(code),
  name     TEXT NOT NULL,
  url      TEXT NOT NULL,
  tagline  TEXT NOT NULL DEFAULT '',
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
