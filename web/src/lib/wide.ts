// Which pages exist in Korean, Japanese, Chinese, French and Hindi too (see i18n.ts): every page but the
// ones under the paths in src/i18n/duo-only.json, which are English and Vietnamese only. Those are
// the guides (written in those two), Tech (kept out to stay under the Cloudflare free plan's 20,000 files) and the private
// pages (orders, accounts, payment steps), which search engines don't index anyway.
// src/i18n/duo-only.json is also read by vite.config.ts (the prerender) and scripts/web-assets.mjs
// (the sitemap).
import duoOnly from "@/i18n/duo-only.json"

/** Whether the page at "logo/vcb/" (no leading slash) is in every language. */
export const isWide = (path: string) => !duoOnly.some((p) => path.startsWith(p))
