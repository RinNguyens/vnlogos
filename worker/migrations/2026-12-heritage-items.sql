-- Di sản carts: one order, several provinces (heritage_items, worker/schema.sql).
-- Run ONCE on the live database, before deploying the Worker that reads it:
--   npx wrangler@4 d1 execute vnlogos-sponsors --remote --file worker/migrations/2026-12-heritage-items.sql
-- It makes the table and gives every order made before it its one line, so old links keep opening.
CREATE TABLE IF NOT EXISTS heritage_items (
  code      TEXT NOT NULL REFERENCES orders(code),
  tier      TEXT NOT NULL,
  edition   TEXT,
  price     INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS heritage_items_code ON heritage_items (code);
INSERT INTO heritage_items (code, tier, edition, price)
  SELECT h.code, h.tier, h.edition, o.amount FROM heritage_orders h JOIN orders o ON o.code = h.code
  WHERE NOT EXISTS (SELECT 1 FROM heritage_items i WHERE i.code = h.code);
