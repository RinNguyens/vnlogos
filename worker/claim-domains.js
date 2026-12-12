// Official brand pages: which domains may claim a brand's page, and what the `verified` mark on a brand
// or bank in data/brands.json or data/banks.json may hold. Shared, as is, by the Worker (worker/claim.js),
// which only hands out and checks claim tokens for these domains, and by scripts/build.mjs, which refuses
// a `verified` mark for any other domain. No imports, so both can load it.

/** "https://www.gs25.com.vn/vi" → "gs25.com.vn"; null when it is not a URL. */
export function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase().replace(/\.$/, "").replace(/^www\./, "");
  } catch {
    return null;
  }
}

/**
 * The domains that can prove they speak for a brand or bank: the host of its official homepage (`website`)
 * and, for a bank, of its credit-card page (`cardsUrl`), without "www.". A brand with no website has none
 * and cannot be claimed here (it can still write in).
 */
export function claimDomains(entry) {
  const out = new Set();
  for (const url of [entry?.website, entry?.cardsUrl]) {
    const h = url ? hostOf(url) : null;
    if (h) out.add(h);
  }
  return [...out];
}

// Second-level labels that are a public suffix in Vietnam and in most other countries (com.vn, edu.vn, co.uk).
const SLD = new Set(["com", "net", "org", "edu", "gov", "ac", "co", "info", "biz", "name", "pro", "health", "int", "mil"]);

/**
 * The part of a host its owner registers: "shop.tiktok.com" → "tiktok.com", "dut.udn.vn" → "udn.vn",
 * "gs25.com.vn" → "gs25.com.vn". Not the full public-suffix list, only close enough to tell whether a work
 * email or a file link belongs to the brand that proved its domain; every claim is read by a person anyway.
 */
export function siteOf(host) {
  const labels = String(host || "").toLowerCase().replace(/\.$/, "").split(".").filter(Boolean);
  if (labels.length <= 2) return labels.join(".");
  const keep = SLD.has(labels[labels.length - 2]) ? 3 : 2;
  return labels.slice(-keep).join(".");
}

export const sameSite = (a, b) => Boolean(a && b) && siteOf(a) === siteOf(b);

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const realDay = (s) => {
  const m = DAY.exec(s || "");
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
};

/**
 * Problems with `entry.verified`, the mark Rin adds by hand once a claim is reviewed:
 *   { "domain": "gs25.com.vn", "date": "2026-12-12" }   and, if the brand sent one, "guidelines": "https://…"
 * `domain` must be one of claimDomains(entry), `date` a real YYYY-MM-DD day, `guidelines` an https link.
 * `where` names the entry in the messages ("brand gs25").
 */
export function checkVerified(where, entry) {
  const v = entry?.verified;
  if (v === undefined) return [];
  if (!v || typeof v !== "object" || Array.isArray(v)) return [`${where}: verified must be { domain, date }`];
  const errors = [];
  for (const k of Object.keys(v)) if (!["domain", "date", "guidelines"].includes(k)) errors.push(`${where}: verified.${k} is not a known field (domain, date, guidelines)`);
  const domains = claimDomains(entry);
  if (typeof v.domain !== "string" || !domains.includes(v.domain))
    errors.push(`${where}: verified.domain must be the brand's own domain (${domains.join(", ") || "it has no website"})`);
  if (!realDay(v.date)) errors.push(`${where}: verified.date must be a day as YYYY-MM-DD`);
  if (v.guidelines !== undefined) {
    let u = null;
    try { u = new URL(v.guidelines); } catch {}
    if (!u || u.protocol !== "https:") errors.push(`${where}: verified.guidelines must be an https URL`);
  }
  return errors;
}
