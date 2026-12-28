// The guides at /guides/ (English and Vietnamese only, src/i18n/duo-only.json). list.json has each one's id, date,
// title and description, read by scripts/web-assets.mjs too (the page list, the sitemap, llms.txt); the text
// is in guides/<id>.ts. To add one: an entry in list.json, its text file, and a line in TEXTS.
import list from "@/content/guides/list.json"
import * as dark from "@/content/guides/bank-logos-dark-mode"
import * as wards from "@/content/guides/duplicate-ward-names-vietnam"
import * as official from "@/content/guides/find-official-logo-vietnam"
import * as checkout from "@/content/guides/payment-logos-checkout-layout"
import * as stand from "@/content/guides/print-qr-stand-small-shop"
import * as formats from "@/content/guides/svg-or-png-app-logos"
import * as industries from "@/content/guides/vietnam-brand-colours-by-industry"
import * as colours from "@/content/guides/vietnamese-bank-logo-colours"
import type { Duo } from "@/lib/i18n"

/** `body` is HTML for parse() (components/text/parse.ts), with <!--fig:name--> where a figure goes (components/guides/figures.tsx). */
export type GuideText = { intro: string; body: string; sources: [name: string, url: string][] }
export type GuideEntry = { id: string; date: string; title: Record<Duo, string>; description: Record<Duo, string>; art: string[] }

export const GUIDES: GuideEntry[] = list
export const guideById = new Map(GUIDES.map((g) => [g.id, g]))

const TEXTS: Record<string, Record<Duo, GuideText>> = {
  "vietnamese-bank-logo-colours": colours,
  "bank-logos-dark-mode": dark,
  "duplicate-ward-names-vietnam": wards,
  "find-official-logo-vietnam": official,
  "vietnam-brand-colours-by-industry": industries,
  "payment-logos-checkout-layout": checkout,
  "print-qr-stand-small-shop": stand,
  "svg-or-png-app-logos": formats,
}
export const guideText = (id: string, lang: Duo) => TEXTS[id][lang]

/** Who writes the guides, as the byline and the structured data name them. */
export const AUTHOR = "Rin"
