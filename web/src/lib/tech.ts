// Công nghệ (tech): logos of programming languages, frameworks, cloud, AI and dev tools, shown in
// the home Logos browser under the "Tech" chip, each with its own page at /tech/<id>/. SVG only, no MCC.
// src/generated/tech.json is written by scripts/web-assets.mjs from data/tech.json; the files are in
// public/logos/tech/.
import techJson from "@/generated/tech.json"
import { fold, type Item } from "@/lib/data"
import type { Lang } from "@/lib/i18n"

export type Tech = { id: string; name: string; aliases: string[]; categories: string[]; hex: string | null; website: string | null; guidelines: string | null; mono: boolean; dark: boolean }
export type TechCat = { slug: string; name: string }
const data = techJson as { categories: TechCat[]; logos: Tech[] }

export const techs = data.logos
export const techById = new Map(techs.map((l) => [l.id, l]))
/** The chip in the Logos browser that holds them all. */
export const TECH = "Tech"

const CAT_VI: Record<string, string> = {
  ai: "AI", frameworks: "Framework", libraries: "Thư viện", ui: "UI & CSS", languages: "Ngôn ngữ lập trình", runtimes: "Runtime",
  databases: "Cơ sở dữ liệu", cloud: "Cloud & hosting", devops: "DevOps", devtools: "Công cụ lập trình", learning: "Học lập trình",
  editors: "Trình soạn thảo & IDE", testing: "Kiểm thử", build: "Công cụ build", design: "Thiết kế", payments: "Thanh toán",
  auth: "Xác thực & bảo mật", monitoring: "Giám sát", analytics: "Phân tích", communication: "Liên lạc", productivity: "Năng suất",
  cms: "CMS & thương mại điện tử", platforms: "Hệ điều hành & phần cứng", browsers: "Trình duyệt", social: "Mạng xã hội",
  gaming: "Game", media: "Media & âm nhạc", web3: "Web3", commerce: "Thương mại",
}
/** Languages first: the set people look for most. */
export const techCats = [...data.categories].sort((a, b) => Number(b.slug === "languages") - Number(a.slug === "languages"))
export const techCatName = (lang: Lang, slug: string) => (lang === "vi" ? CAT_VI[slug] : null) || data.categories.find((c) => c.slug === slug)?.name || slug
export const techCatCount = new Map(techCats.map((c) => [c.slug, techs.filter((l) => l.categories.includes(c.slug)).length]))

export type TechVariant = "icon" | "mono" | "dark"
export const techFile = (l: Tech, v: TechVariant = "icon") => `/logos/tech/${l.id}${v === "icon" ? "" : `-${v}`}.svg`

/** As search items, keyed tech:<id> (ids can match a brand's: "go" is also GO! the supermarket). */
export const techItems: Item[] = techs.map((l) => ({
  kind: "tech", id: l.id, key: `tech:${l.id}`, name: l.name, group: TECH, img: techFile(l), meta: "", url: "",
  hay: fold([l.id, l.name, ...l.aliases, ...l.categories, ...l.categories.map((c) => CAT_VI[c] || ""), "tech cong nghe"].join(" ")),
}))
