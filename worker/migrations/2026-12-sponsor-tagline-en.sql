-- The sponsor card's line in English, beside the Vietnamese one in `tagline` (form: /sponsor/done/).
-- Run ONCE on a database made before this change. The old Worker keeps working with the column there,
-- so run it before the Worker that writes it is deployed:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-sponsor-tagline-en.sql
-- (--local for `wrangler dev`). A second run stops at "duplicate column name: tagline_en", which is
-- harmless. A new database needs only schema.sql, which already has it.
ALTER TABLE sponsors ADD COLUMN tagline_en TEXT NOT NULL DEFAULT '';
