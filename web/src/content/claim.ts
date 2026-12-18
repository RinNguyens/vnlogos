// Settings for official brand pages (/claim/, web/src/routes/{-$lang}/claim.tsx): a brand claims its
// vnlogos page, proves it owns its domain by a DNS TXT record, sends its official files and colours, and
// gets a verified mark once Rin has read the claim and added `verified` to data/brands.json (or banks.json).
// The values live in claim.json, which the Worker (worker/claim.js) reads too.
//
// With `open: false` (now):
//   - /claim/ is noindex, out of the sitemap (scripts/web-assets.mjs) and not linked from the site:
//     no "Is this your brand?" on logo pages, nothing in the footer, nothing on /privacy/;
//   - the page explains the steps and shows "Opening soon" instead of the claim form;
//   - the Worker refuses every claim.
// The verified mark itself is not behind `open`: it shows on any brand whose data has `verified`.
// `open: true` turns the rest on at the next build and deploy (with CLAIM_SECRET set on the Worker).

import settings from "./claim.json"
import { type Lang, tr } from "@/lib/i18n"

type Copy = { en: string; vi: string }
type Settings = {
  open: boolean
  /** The TXT record's name is `${record}.${domain}`. */
  record: string
  /** Its value is `${prefix}${token}`. */
  prefix: string
  reviewDays: number
  maxFiles: number
  maxColours: number
  noteMax: number
  copy: { kept: Copy; received: Copy }
}

export const CLAIM = settings as Settings

/** A line of `copy` in the page's language, with {days} filled in. */
export const claimCopy = (key: keyof Settings["copy"], lang: Lang) =>
  (lang === "vi" ? CLAIM.copy[key].vi : tr(lang, CLAIM.copy[key].en)).replace("{days}", String(CLAIM.reviewDays))

/**
 * The domains that may claim an entry: its website's host (and a bank's credit-card page's), without
 * "www.". The same rule as claimDomains() in worker/claim-domains.js, which the Worker and the build use.
 */
export function claimDomains(e: { website?: string; cardsUrl?: string }): string[] {
  const out = new Set<string>()
  for (const url of [e.website, e.cardsUrl]) {
    if (!url) continue
    try { out.add(new URL(url).hostname.toLowerCase().replace(/\.$/, "").replace(/^www\./, "")) } catch { /* not a URL */ }
  }
  return [...out]
}
