-- Orders paid on Polar (worker/polar.js): the id of the checkout that paid, NULL for a bank transfer.
-- Run ONCE on a database made before this change, before deploying it:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-polar.sql
ALTER TABLE orders ADD COLUMN polar TEXT;
