// The Di sản packs as the site sells them: tiers and prices, paid by VietQR or on Polar on /heritage/pay/
// (worker/heritage.js). Data: extra/pro/pro.json (written by premium/heritage/tools/publish_pro.py;
// edit tiers there; its Polar checkout links are no longer used: worker/polar.js makes a checkout per order). Previews are served from the
// private R2 bucket at /art/pro/.
// The header's cart puts this module on every page, so it reads src/generated/heritage.json, which
// scripts/web-assets.mjs writes from pro.json without each drawing's place and fact. The pages
// that show those take them from @/content/heritage-detail.
import pro from "@/generated/heritage.json"
import settings from "./heritage-pay.json"
import type { Price } from "./sponsor"
import { type Lang, msg, tr } from "@/lib/i18n"

export type Tier = { id: string; name: string; price: number }
export type HeritageIcon = { id: string; no: number; name: string }
export type HeritageSeal = { id: string; name: string }
export type Edition = {
  id: string; order: number; batch: string; name: string; short: string; area: string; version: string
  lead: string; icons: HeritageIcon[]; seals: HeritageSeal[]
}

export const TIERS = pro.tiers as Tier[]
export const EDITIONS = (pro.editions as Edition[]).slice().sort((a, b) => a.order - b.order)
export const editionById = new Map(EDITIONS.map((e) => [e.id, e]))
export const ICON_COUNT = EDITIONS.reduce((n, e) => n + e.icons.length, 0)
export const SEAL_COUNT = EDITIONS.reduce((n, e) => n + e.seals.length, 0)

export const USD: Partial<Record<string, number>> = settings.usd

/** An event where some tiers cost less for a few days (`sales` in heritage-pay.json; worker/heritage.js charges the same). */
export type Sale = { id: string; from: string; to: string; prices: Partial<Record<string, Price>> }
export const SALES = settings.sales as Sale[]
/** The event running on `day` (YYYY-MM-DD, Vietnam time), or null. */
export const saleOn = (day: string) => SALES.find((s) => s.from <= day && day <= s.to) ?? null
/** What a tier costs outside any event, in both currencies. */
export const fullPrice = (tier: Tier): Price => ({ vnd: tier.price, usd: USD[tier.id] ?? 0 })
export const priceNow = (tier: Tier, sale: Sale | null): Price => sale?.prices[tier.id] ?? fullPrice(tier)
/** Percent off a tier in an event, 0 for one that is not in it. */
export const offOf = (tier: Tier, sale: Sale | null) => Math.round((1 - priceNow(tier, sale).vnd / tier.price) * 100)
/** The dollar price of an order's line from the đồng price it was made at, an event's included (usdOf in worker/heritage.js). */
export const usdPaid = (tier: string, vnd: number) => SALES.find((s) => s.prices[tier]?.vnd === vnd)?.prices[tier]?.usd ?? USD[tier]

export const TIER_EN: Partial<Record<string, [name: string, use: string]>> = {
  personal: [msg("Personal"), msg("One province. Blogs, portfolios, school work, projects that sell nothing.")],
  commercial: [msg("Commercial"), msg("Every province, and those still to come. Apps, websites, ads, hotels, travel. The whole team.")],
  extended: [msg("Extended"), msg("All of Commercial, plus printing on goods for sale: shirts, mugs, packaging, souvenirs.")],
}
export const TIER_VI: Partial<Record<string, string>> = {
  personal: "Một vùng tự chọn. Blog, portfolio, đồ án, dự án không bán hàng.",
  commercial: "Mọi vùng, kể cả vùng ra sau. App, website, quảng cáo, khách sạn, du lịch. Cả nhóm dùng chung.",
  extended: "Mọi quyền của gói Thương mại, thêm quyền in lên hàng hoá để bán: áo, cốc, bao bì, quà lưu niệm.",
}
export const tierName = (lang: Lang, t: Tier) => (lang === "vi" ? t.name : tr(lang, TIER_EN[t.id]?.[0] ?? t.name))
export const tierUse = (lang: Lang, t: Tier) => (lang === "vi" ? TIER_VI[t.id] : tr(lang, TIER_EN[t.id]?.[1] ?? "")) ?? ""

/** Areas in the order of the map, north to south. */
export const AREAS = ["Miền Bắc", "Miền Trung", "Miền Nam"] as const
export const AREA_EN: Partial<Record<string, string>> = { "Miền Bắc": msg("North"), "Miền Trung": msg("Centre"), "Miền Nam": msg("South") }
export const areaName = (lang: Lang, area: string) => (lang === "vi" ? area : tr(lang, AREA_EN[area] ?? area))

/** "Đợt 20" → "Pack 20" in English. */
const PACK = msg("Pack {0}")
export const batchName = (lang: Lang, e: Edition) => (lang === "vi" ? e.batch : tr(lang, e.batch.replace(/^Đợt (.*)$/, (_, n) => PACK.replace("{0}", n))))

export const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
export const fromPrice = Math.min(...TIERS.map((x) => x.price))

/** The tier sold one province at a time (Personal); every other tier is every province. */
export const personalTier = TIERS.find((x) => x.id === "personal")
/** The tiers that open every province (Commercial, Extended). */
export const allTiers = TIERS.filter((x) => x !== personalTier && x.price > 0)
/** The VietQR page for a tier, with the province for Personal, as a SiteLink path. */
export const payPath = (tier: Tier, edition?: string) =>
  `heritage/pay/?tier=${tier.id}${tier === personalTier && edition ? `&e=${edition}` : ""}`

export const ART = "/art/pro"
export const iconSrc = (e: Edition, id: string) => `${ART}/${e.id}/${id}.png`
export const sealSrc = (e: Edition, id: string) => `${ART}/${e.id}/seal-${id}.png`
export const coverSrc = (e: Edition) => `${ART}/${e.id}/cover.webp`
