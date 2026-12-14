-- Accounts: sign in with Google or GitHub, and orders kept in the account (worker/auth.js).
-- Run ONCE on the live database, before deploying the Worker that reads it:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-accounts.sql
-- then worker/schema.sql again: it makes the users, identities and sessions tables and the indexes.
ALTER TABLE orders ADD COLUMN user_id TEXT;
