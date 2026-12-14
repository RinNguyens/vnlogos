-- The buyer's name and email on every order (asked before the VietQR since SePay was dropped, 14/12/2026).
-- Run ONCE on a database made before this change, before deploying it:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-buyer.sql
-- then worker/schema.sql again (it adds the index). Older orders keep '' and /stats/orders/ shows the
-- email their card or brief has. The `payments` table SePay filled is no longer written; it is left as
-- it is, for the accounts.
ALTER TABLE orders ADD COLUMN name TEXT NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN email TEXT NOT NULL DEFAULT '';
