-- D1 database vnlogos-sponsors (binding DB): sponsor-card orders, the bank transfers SePay reported,
-- and the cards themselves. Apply with:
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
