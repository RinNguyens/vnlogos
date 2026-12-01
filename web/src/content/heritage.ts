// The Di sản packs as the site sells them: tiers, prices and one Polar checkout per province for the
// Personal tier. Data: extra/pro/pro.json (written by premium/heritage/tools/publish_pro.py; edit
// tiers and checkout links there). Previews are served from the private R2 bucket at /art/pro/.
import pro from "../../../extra/pro/pro.json"
import type { Lang } from "@/lib/i18n"

export type Tier = { id: string; name: string; price: number; checkout: string | Record<string, string> }
export type HeritageIcon = { id: string; no: number; name: string; oldProvince: string; place: string; fact: string }
export type HeritageSeal = { id: string; name: string; top: string; bottom: string }
export type Edition = {
  id: string; order: number; batch: string; name: string; short: string; area: string; version: string
  lead: string; icons: HeritageIcon[]; seals: HeritageSeal[]
}

export const TIERS = pro.tiers as Tier[]
export const EDITIONS = (pro.editions as Edition[]).slice().sort((a, b) => a.order - b.order)
export const editionById = new Map(EDITIONS.map((e) => [e.id, e]))
export const ICON_COUNT = EDITIONS.reduce((n, e) => n + e.icons.length, 0)
export const SEAL_COUNT = EDITIONS.reduce((n, e) => n + e.seals.length, 0)

export const USD: Partial<Record<string, number>> = { personal: 4, commercial: 14, extended: 35 }
export const TIER_EN: Partial<Record<string, [name: string, use: string]>> = {
  personal: ["Personal", "One province. Blogs, portfolios, school work, projects that sell nothing."],
  commercial: ["Commercial", "Every province, and those still to come. Apps, websites, ads, hotels, travel. The whole team."],
  extended: ["Extended", "All of Commercial, plus printing on goods for sale: shirts, mugs, packaging, souvenirs."],
}
export const TIER_VI: Partial<Record<string, string>> = {
  personal: "Một vùng tự chọn. Blog, portfolio, đồ án, dự án không bán hàng.",
  commercial: "Mọi vùng, kể cả vùng ra sau. App, website, quảng cáo, khách sạn, du lịch. Cả nhóm dùng chung.",
  extended: "Mọi quyền của gói Thương mại, thêm quyền in lên hàng hoá để bán: áo, cốc, bao bì, quà lưu niệm.",
}
export const tierName = (lang: Lang, t: Tier) => (lang === "vi" ? t.name : (TIER_EN[t.id]?.[0] ?? t.name))
export const tierUse = (lang: Lang, t: Tier) => (lang === "vi" ? TIER_VI[t.id] : TIER_EN[t.id]?.[1]) ?? ""

/** Areas in the order of the map, north to south. */
export const AREAS = ["Miền Bắc", "Miền Trung", "Miền Nam"] as const
export const AREA_EN: Partial<Record<string, string>> = { "Miền Bắc": "North", "Miền Trung": "Centre", "Miền Nam": "South" }
export const areaName = (lang: Lang, area: string) => (lang === "vi" ? area : (AREA_EN[area] ?? area))

/** "Đợt 20" → "Pack 20" in English. */
export const batchName = (lang: Lang, e: Edition) => (lang === "vi" ? e.batch : e.batch.replace(/^Đợt/, "Pack"))

export const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
export const fromPrice = Math.min(...TIERS.map((x) => x.price))

/** The tier sold one province at a time, and its checkout for a province ("" = not on sale yet). */
export const personalTier = TIERS.find((x) => typeof x.checkout === "object")
export const regionCheckout = (id: string) =>
  personalTier && typeof personalTier.checkout === "object" ? (personalTier.checkout[id] ?? "") : ""
/** A tier with one checkout for everything (Commercial, Extended), or null. */
export const directCheckout = (t: Tier) => (typeof t.checkout === "string" && t.checkout ? t.checkout : null)

export const ART = "/art/pro"
export const iconSrc = (e: Edition, id: string) => `${ART}/${e.id}/${id}.png`
export const sealSrc = (e: Edition, id: string) => `${ART}/${e.id}/seal-${id}.png`
export const coverSrc = (e: Edition) => `${ART}/${e.id}/cover.webp`
