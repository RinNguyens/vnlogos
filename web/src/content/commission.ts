// Settings for Đặt vẽ riêng (/commission/, web/src/routes/{-$lang}/commission.tsx): a hand-drawn line-icon
// set or seal, ordered from Rin and paid by VietQR. The numbers live in commission.json, which the
// Worker (worker/commission.js) reads too, so the page and the payment always agree.
//
// PROPOSED VALUES: Rin has not set prices, turnaround or the monthly cap yet. Change them in
// commission.json. With `open: false` (now):
//   - /commission/ is noindex, out of the sitemap (scripts/web-assets.mjs) and not linked from the site;
//   - the page shows "Sắp mở / Opening soon" with a link to /request/ instead of the order form,
//     and prices are marked as planned;
//   - the Worker refuses every order, and /privacy/ says nothing about it.
// `open: true` turns all of that on at the next build and deploy.

import settings from "./commission.json"

export type Package = {
  id: string
  name: { en: string; vi: string }
  /** Line icons in the set; 0 for a seal on its own. */
  icons: number
  seal: boolean
  vnd: number
  /** Shown as a guide in English only; the VietQR always asks for `vnd`. */
  usd: number
  /** Working days from the confirmed brief to the files. */
  days: number
}

type Settings = {
  open: boolean
  /** The transfer note: prefix + 6 digits, told apart from the sponsor prefix on /stats/orders/. */
  prefix: string
  /** Paid orders per calendar month (Vietnam time). */
  perMonth: number
  /** Working days for Rin to confirm the brief, or refund it. */
  reviewDays: number
  /** Rounds of changes included. */
  revisions: number
  /** Mail the buyer a receipt (only once Email Sending reaches any address). */
  buyerMail: boolean
  /** exclusive: the drawings are drawn for this buyer only and never sold or given to anyone else. portfolio: Rin may show them as his work. */
  rights: { exclusive: boolean; portfolio: boolean }
  packages: Package[]
}

export const COMMISSION = settings as Settings

/** Free line icons shown as samples of the style: public files under logos/lines/ only. */
export const SAMPLE_ICONS = ["pho-ha-noi", "ca-phe-phin-sai-gon", "gom-bat-trang", "den-long-hoi-an", "cho-ben-thanh", "ao-dai-hue"]
/** Free dish seals (logos/dishes/*-seal.svg, MIT) shown as samples of a seal. */
export const SAMPLE_SEALS = ["mi-quang", "bun-dau-mam-tom"]

/** "2027-01-01" → "01/01/2027" in Vietnamese, "1 January 2027" in English. */
export const openingDate = (day: string, vi: boolean) =>
  new Date(`${day}T00:00:00`).toLocaleDateString(vi ? "vi-VN" : "en-GB", vi ? { day: "2-digit", month: "2-digit", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" })
