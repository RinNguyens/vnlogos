-- New table only, so running worker/schema.sql again does the same. Run it before the end of February
-- 2027, while Analytics Engine still has the first days after launch:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-view-country.sql
-- The hourly cron then fills it, every day still known on its first run. Until then /api/countries
-- reads Analytics Engine directly.

-- Page views of vnlogos.com per UTC day and country, for the home page's map (worker/index.js,
-- storeCountries). Analytics Engine forgets after about three months; these totals do not.
CREATE TABLE IF NOT EXISTS view_country (
  day     TEXT NOT NULL,
  country TEXT NOT NULL,
  n       INTEGER NOT NULL,
  PRIMARY KEY (day, country)
);
