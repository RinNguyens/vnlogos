-- Đặt vẽ riêng (/dat-ve/): orders get a `kind`, so sponsor cards and hand-drawn sets share the
-- orders table and the SePay webhook. Run ONCE on a database made before this change, before the
-- Worker that reads `kind` is deployed:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-commission.sql
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql   (adds `commissions`)
-- (--local for `wrangler dev`). A second run stops at "duplicate column name: kind", which is
-- harmless: the column is there. Every existing order is a sponsor card, which the default says.
-- A new database needs only schema.sql, which already has the column.
ALTER TABLE orders ADD COLUMN kind TEXT NOT NULL DEFAULT 'sponsor';

-- Clearing a delivered brief by hand (the order and its payments stay, for the accounts):
--   UPDATE commissions SET brief = '', refs = '', email = '' WHERE code = 'VNV123456';
