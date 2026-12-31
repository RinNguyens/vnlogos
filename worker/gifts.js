// The gifts for sponsors: five events in web/src/content/sponsor-offer.json (`gifts`) where a sponsor
// card costs less and runs longer. The site shows the running one as a gift that opens
// (web/src/components/gift/), told by /api/sponsors; its code sets the price of the order here, so what
// the page says and what is paid always agree.
//
// Three have dates. The other two start when something happens, the 500th star or 1.0 on npm: the
// hourly cron looks until it sees it, and keeps that day in D1 (gift_days), so the gift runs its days
// from then on even if a star is taken back.

import offer from "../web/src/content/sponsor-offer.json";
import { addDays, today } from "./orders.js";

export const GIFTS = offer.gifts ?? [];
/** The gift an order was made with, or undefined. */
export const giftOf = (code) => GIFTS.find((g) => g.code === code);

// Made by the cron itself, so going live needs no migration.
const TABLE = "CREATE TABLE IF NOT EXISTS gift_days (id TEXT PRIMARY KEY, day TEXT NOT NULL)";

async function seenDays(env) {
  try {
    const { results } = await env.DB.prepare("SELECT id, day FROM gift_days").all();
    return new Map(results.map((r) => [r.id, r.day]));
  } catch {
    return new Map(); // no table before the first cron run
  }
}

/** The gifts running on `day`, each with its first and last day, the lowest price first. */
export async function runningGifts(env, day = today()) {
  const seen = GIFTS.some((g) => g.since) ? await seenDays(env) : new Map();
  return GIFTS.map((g) => {
    if (!g.since) return g;
    const from = seen.get(g.id);
    return from ? { ...g, from, to: addDays(from, g.run - 1) } : null;
  }).filter((g) => g && g.from <= day && day <= g.to).sort((a, b) => a.vnd - b.vnd);
}

/** Hourly: has the 500th star, or 1.0, come? `stars` reads the repo's star count. */
export async function giftsCron(env, stars) {
  if (!env.DB) return [];
  await env.DB.prepare(TABLE).run();
  const seen = await seenDays(env);
  const found = [];
  for (const g of GIFTS) {
    if (!g.since || seen.has(g.id)) continue;
    const here = g.since.stars ? (await stars()) >= g.since.stars : await onNpm(g.since.npm);
    if (!here) continue;
    await env.DB.prepare("INSERT OR IGNORE INTO gift_days (id, day) VALUES (?, ?)").bind(g.id, today()).run();
    found.push(g.id);
  }
  return found;
}

async function onNpm(version) {
  const r = await fetch(`https://registry.npmjs.org/vnlogos/${version}`, { signal: AbortSignal.timeout(10_000) });
  if (r.status === 404) return false;
  if (!r.ok) throw new Error(`npm ${r.status}`);
  return (await r.json()).version === version;
}
