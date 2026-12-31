-- Account pictures: a Winkfold avatar or an uploaded photo, chosen on /account/ (worker/account.js).
-- Run ONCE on the live database. Until it has run, everyone keeps their initials and choosing a picture
-- answers an error; signing in is not affected.
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-avatar.sql
ALTER TABLE users ADD COLUMN avatar TEXT NOT NULL DEFAULT '';
