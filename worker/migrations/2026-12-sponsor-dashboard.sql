-- The sponsor's manage page (/sponsor/done/): renewals, view and click counts, and the Di sản packs
-- that come with a card. Run ONCE on a database made before this change, before the Worker that
-- reads `renews` is deployed:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-sponsor-dashboard.sql
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/schema.sql   (adds sponsor_stats, sponsor_packs)
-- (--local for `wrangler dev`). A second run stops at "duplicate column name: renews", which is
-- harmless: the column is there. A new database needs only schema.sql, which already has it.
ALTER TABLE orders ADD COLUMN renews TEXT;
