// The library, as the pages see it. src/generated/ is written by scripts/web-assets.mjs from
// dist/meta.json (npm run build), so it always matches the package.
import metaJson from "@/generated/meta.json"
import siteJson from "@/generated/site.json"
import { type Lang, tFor, tr } from "@/lib/i18n"
import { brandMatcher } from "@/lib/match"
import { siteFile, techUrl, type Tech } from "@/lib/tech-file"

export type LogoFile = { file: string; format: string; width: number; height: number; bytes: number }
/** An official brand page: the brand proved `domain` by DNS and Rin reviewed its claim on `date` (/claim/). */
export type Verified = { domain: string; date: string; guidelines?: string }
export type Brand = {
  id: string; name: string; mark?: string; background: string; foreground: string
  aliases: string[]; notWith?: string[]; category: string; logo: LogoFile; website?: string; verified?: Verified
  /** Width and height of the full logo with the name, when there is one: wordmarkOf(). */
  wordmark?: [number, number]
  /** An international brand sold in Vietnam (Nike, BMW, OPPO…), listed on /logos/global/. */
  global?: true
}
export type Bank = {
  id: string; name: string; fullName: string; aliases: string[]; type?: "wallet" | "finance"; bin: string
  color: string; accent: string; cardsUrl: string; website?: string; verified?: Verified
  logos: { color?: LogoFile; mono?: LogoFile; round?: LogoFile }; oneColour?: boolean
}
export type Dish = {
  id: string; name: string; english: string; region: Region; place: string; description?: string
  background: string; color: string; seal: string[]; logos: { icon: LogoFile; seal: LogoFile }
}
export type Line = {
  id: string; name: string; province: string; provinceName: string; region: LineRegion
  oldProvince: string; place?: string; logo: LogoFile
}
/**
 * An ecosystem (data/groups.json): a parent company and the companies and brands under it, in sections.
 * A member is a brand or bank id, or tech:<id> for a tech logo. The parent is the brand or bank whose id
 * is the group's id, or `parent` (tech:google) for a tech company's group. A Vietnamese group lives at
 * /group/<id>/; a tech company's ("tech": true: Google, Microsoft…) at /tech/group/<id>/, English and
 * Vietnamese only like the rest of Tech. A blockchain's ("network": true as well: Monad) holds the
 * independent apps that run on it, not companies it owns, so the pages word it apart.
 */
export type Group = {
  id: string; parent?: string; tech?: true; network?: true; name: string; description: string; english: string; asOf: string; sources: string[]
  sections: { name: string; english: string; members: string[] }[]
}
export type Region = "bac" | "trung" | "nam"
/** Line icons also come in nationwide sets ("ca-nuoc", e.g. Tết), whose "province" is the set. */
export type LineRegion = Region | "ca-nuoc"
export type Kind = "brand" | "bank" | "dish" | "line"

const meta = metaJson as unknown as { version: string; brands: Brand[]; banks: Bank[]; dishes: Dish[]; groups: Group[]; groupTech: Tech[] }
export const { brands, banks, dishes, groups } = meta
export const site = siteJson as { version: string; stars: number | null; svg: Record<string, string>; monograms: string[]; lineCount: number; provinceCount: number; techCount: number; flagCount: number; web3Count: number; sponsors: unknown[] }
/** Brands whose tile is their initials on their colour, until their logo is found (extra/traced.json, `monograms`). */
export const monograms = new Set(site.monograms)
/** Line icons are in lib/lines.ts and tech logos in lib/tech.ts, loaded where they are shown; their counts are here for every page. */
export const { lineCount, provinceCount, techCount, flagCount, web3Count } = site

export const SITE = "https://vnlogos.com/"
export const REPO = "https://github.com/RinNguyens/vnlogos"
/** The shadcn GitHub registry: `npx shadcn add ${SHADCN}/<name>` reads registry.json at the repo root. */
export const SHADCN = "RinNguyens/vnlogos"
export const NPM = "https://www.npmjs.com/package/vnlogos"
export const CDN = `https://cdn.jsdelivr.net/npm/vnlogos@${site.version}`
export const VERSION = site.version

export const brandById = new Map(brands.map((b) => [b.id, b]))
export const bankById = new Map(banks.map((b) => [b.id, b]))
export const dishById = new Map(dishes.map((d) => [d.id, d]))
export const categories = [...new Set(brands.map((b) => b.category))]
export const groupById = new Map(groups.map((g) => [g.id, g]))
/** The Vietnamese groups and banks, then the tech companies (Google, Microsoft…). */
export const viGroups = groups.filter((g) => !g.tech)
export const techGroups = groups.filter((g) => g.tech)
/** The tech logos the groups hold, so their pages draw them without loading the whole Tech list (@/lib/tech). */
const groupTechById = new Map(meta.groupTech.map((l) => [l.id, l]))
/** The parent's reference: its brand or bank id, or tech:<id>. */
export const parentRef = (g: Group) => g.parent ?? g.id
/** Every reference a group holds, the parent first. */
export const groupIds = (g: Group) => [parentRef(g), ...g.sections.flatMap((s) => s.members)]
/** The groups a logo (a brand or bank id, or tech:<id>) is the parent or a member of, the one it heads first. */
export const groupsOf = (ref: string) => [...groups.filter((g) => parentRef(g) === ref), ...groups.filter((g) => parentRef(g) !== ref && groupIds(g).includes(ref))]
export const groupHref = (g: Group) => (g.tech ? `tech/group/${g.id}/` : `group/${g.id}/`)
/** The companies and brands under the parent, without it. */
export const memberCount = (g: Group) => groupIds(g).length - 1
export type Member = { kind: "brand"; e: Brand } | { kind: "bank"; e: Bank } | { kind: "tech"; e: Tech }
/** A member as it is drawn: a brand tile, a bank's wordmark, or a tech logo on a white square. */
export const memberOf = (ref: string): Member => {
  if (ref.startsWith("tech:")) return { kind: "tech", e: groupTechById.get(ref.slice(5))! }
  const brand = brandById.get(ref)
  return brand ? { kind: "brand", e: brand } : { kind: "bank", e: bankById.get(ref)! }
}
/** A member's own page: /logo/<id>/, or /tech/<id>/ for a tech logo. */
export const memberHref = (ref: string) => (ref.startsWith("tech:") ? `tech/${ref.slice(5)}/` : `logo/${ref}/`)
/** A member's own colour: its tile's background (its ink when the tile is white), a bank's colour, a tech logo's hex. */
export const memberHex = (m: Member) =>
  m.kind === "bank" ? m.e.color : m.kind === "tech" ? m.e.hex ?? "#71717a" : m.e.background.toLowerCase() === "#ffffff" ? m.e.foreground : m.e.background
/**
 * A group's parent company, a brand (Masan), a bank (MB) or a tech logo (Google), as its pages show it:
 * its name and site, a small picture (the brand's tile, the bank's wordmark, the tech logo) and the colour
 * that tints the page.
 */
export const parentOf = (g: Group) => {
  const ref = parentRef(g), m = memberOf(ref), href = memberHref(ref)
  if (m.kind === "brand")
    return { ...m, href, name: m.e.name, website: m.e.website, thumb: `/thumbs/brands/${m.e.id}.png`, tile: true, accent: memberHex(m), ink: m.e.foreground }
  if (m.kind === "tech")
    return { ...m, href, name: m.e.name, website: m.e.website ?? undefined, thumb: techUrl(m.e), tile: false, accent: memberHex(m), ink: memberHex(m) }
  return { ...m, href, name: m.e.name, website: m.e.website, thumb: m.e.logos.color ? `/logos/${m.e.logos.color.file}` : "", tile: false, accent: m.e.color, ink: m.e.color }
}
/** International brands (Nike, BMW, OPPO…), on /logos/global/; the category pages list them after the Vietnamese ones. */
export const globalBrands = brands.filter((b) => b.global)
export const bankFiles = banks.reduce((n, b) => n + Object.keys(b.logos).length, 0)
export const TOTAL_FILES = brands.length + bankFiles + dishes.length * 2
export const COUNT = brands.length + banks.length
export const ALL = COUNT + dishes.length + lineCount
/** Nationwide sets have their own page: Tết → /tet/. */
export const setPage = (province: string) => (province.startsWith("tet-") ? "tet/" : `icons/#${province}`)
/** A province's line icons, /icons/province/<id>/ (the nationwide sets have none: setPage). */
export const provinceHref = (province: string) => `icons/province/${province}/`

// ---- Words
// i18n keys
const CAT_VI: Record<string, string> = {
  Banks: "Ngân hàng", Dishes: "Món ăn", "Line icons": "Line icon", "Country flags": "Quốc kỳ",
  Convenience: "Cửa hàng tiện lợi", Supermarkets: "Siêu thị", "Coffee & fast food": "Cà phê & đồ ăn nhanh", "Coffee & tea": "Cà phê & trà",
  "Fast food": "Đồ ăn nhanh", Restaurants: "Nhà hàng", "Hotpot & BBQ": "Lẩu & nướng", Bakeries: "Tiệm bánh", "Bars & karaoke": "Bar & karaoke",
  "Ride-hailing": "Gọi xe", "E-commerce": "Thương mại điện tử", "Electronics & retail": "Điện máy & bán lẻ", "Pharmacy & beauty": "Nhà thuốc & làm đẹp",
  Entertainment: "Giải trí", "Fuel & travel": "Xăng dầu & đi lại", Construction: "Xây dựng", "Building materials": "Vật liệu xây dựng",
  Architecture: "Kiến trúc", Furniture: "Nội thất", "Electronics & appliances": "Điện tử & gia dụng", Computers: "Máy tính",
  "Electronics chains": "Chuỗi điện máy", Telecom: "Viễn thông", "E-wallets": "Ví điện tử",
  "Cars & motorbikes": "Ô tô & xe máy", "Social & ads": "Mạng xã hội & quảng cáo", "Delivery & logistics": "Giao hàng & vận chuyển",
  "Finance & investing": "Tài chính & đầu tư", Insurance: "Bảo hiểm", Securities: "Chứng khoán", "Software & apps": "Phần mềm & ứng dụng", Tech: "Công nghệ",
  Universities: "Đại học", Fashion: "Thời trang", Malls: "Trung tâm thương mại", Jewelry: "Vàng bạc & trang sức",
  Eyewear: "Mắt kính", "Mom & baby": "Mẹ & bé", Pets: "Thú cưng",
  Conglomerates: "Tập đoàn", "Real estate": "Bất động sản", "Energy & industry": "Năng lượng & công nghiệp",
  "Food & drinks": "Thực phẩm & đồ uống", "Consumer goods": "Hàng tiêu dùng", Health: "Y tế & dược", Media: "Báo chí", Education: "Giáo dục", Government: "Cơ quan nhà nước",
}
/** Brand categories are English in the data and stay the filter keys; they show translated. */
export const catName = (lang: Lang, c: string) => (lang === "vi" ? CAT_VI[c] || c : tr(lang, c))
export const REGION = (lang: Lang): Record<LineRegion, string> => {
  const t = tFor(lang)
  return t({ bac: "North", trung: "Central", nam: "South", "ca-nuoc": "Tết, instruments" }, { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam", "ca-nuoc": "Tết, nhạc cụ" })
}
export const REGION_LONG = (lang: Lang): Record<LineRegion, string> => {
  const t = tFor(lang)
  return t({ bac: "northern Vietnam", trung: "central Vietnam", nam: "southern Vietnam", "ca-nuoc": "all of Vietnam" }, { bac: "miền Bắc", trung: "miền Trung", nam: "miền Nam", "ca-nuoc": "cả nước" })
}
export const shortProvince = (l: Line) => l.provinceName.replace(/ mới$/, "")

// ---- Helpers
/** A to Z by a name as the page's language shows and orders it (in Vietnamese, đ after d), for lists of categories. */
export const byLabel = <T,>(lang: Lang, list: T[], label: (x: T) => string) => {
  const { compare } = new Intl.Collator(lang)
  return [...list].sort((a, b) => compare(label(a), label(b)))
}
export const fold = (s: string) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d")
export const kb = (n: number) => (n < 1024 ? `${n} B` : `${Math.round(n / 1024)} KB`)
export const starText = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}k` : String(n))
/** CSS for an element that draws a file in its text colour (class "mask-art"), from its address or its path in the package. */
export const maskVar = (url: string) => ({ "--m": `url("${siteFile(url)}")` }) as React.CSSProperties

// ---- Same company
/** Brands of one company whose names don't show it, as groups of ids. Add a group to list them first under "Related logos". */
const SAME_COMPANY: string[][] = [
  ["facebook", "instagram", "threads"], // Meta
  ["zalo", "zalopay", "vng-games"], // VNG
  ["bo-cong-thuong", "da-thong-bao-bo-cong-thuong", "da-dang-ky-bo-cong-thuong"], // Bộ Công Thương
]
const nameWords = (s: string) => fold(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
/**
 * Two brands of one company: one's whole name begins the other's ("TikTok" / "TikTok Shop",
 * "Viettel" / "Viettel Post", but not "Phở 24" / "Phở Thìn"), or both are in one SAME_COMPANY group.
 */
export function sameCompany(a: Brand, b: Brand) {
  if (a.id === b.id) return false
  if (SAME_COMPANY.some((group) => group.includes(a.id) && group.includes(b.id))) return true
  const [short, long] = [nameWords(a.name), nameWords(b.name)].sort((p, q) => p.length - q.length)
  return short.length < long.length && short.every((w, i) => long[i] === w)
}

/** Confirmation badges: a site may show one only after its own filing is confirmed, so their pages say so. */
export const BADGES = new Set(["da-thong-bao-bo-cong-thuong", "da-dang-ky-bo-cong-thuong"])

/** "7-eleven" → "Logo7Eleven"; "highlands" → "HighlandsLogo"; line "khue-van-cac" → "KhueVanCacIcon"; flag "flag-vn" → "FlagVn". Same as bin/component.js. */
export function componentName(id: string, kind?: Kind | "flag") {
  const pascal = id.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase())
  if (kind === "flag") return pascal
  const suffix = kind === "line" ? "Icon" : "Logo"
  return /^\d/.test(pascal) ? `${suffix}${pascal}` : `${pascal}${suffix}`
}
export const componentFile = (id: string, kind?: Kind) => (kind === "line" ? `${id}-icon` : id)
export const camel = (id: string) => id.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase())

/** Where "Copy SVG" reads a logo from, or null when there is no SVG of it (site-relative, no leading slash). */
export function svgSrc(kind: "brand" | "bank", e: Brand | Bank, variant: "color" | "mono" = "color"): string | null {
  if (kind === "brand") return site.svg[`brands/${e.id}`] ?? null
  const b = e as Bank
  const own = variant === "mono" ? b.logos.mono : b.logos.color
  if (own?.format === "svg") return `logos/${own.file}`
  return site.svg[`banks/${variant === "mono" ? `${b.id}-mono` : b.id}`] ?? null
}

/**
 * A brand's wordmark: its file in the package, and where the site reads it (site-relative, no leading
 * slash; the Worker answers it from a pack, worker/svg-packs.js). Null when the brand has none.
 */
export const wordmarkOf = (e: Brand) => e.wordmark
  ? { file: `brands/${e.id}-wordmark.svg`, src: `svg/brands/${e.id}-wordmark.svg`, width: e.wordmark[0], height: e.wordmark[1] }
  : null

// ---- Search (⌘K palette, home grid, request form). Line icons add theirs: lineItems in lib/lines.ts.
export type Item = {
  kind: Kind | "tech" | "flag"; id: string; key: string; name: string; group: string
  img?: string; line?: string; bg?: string; meta: string; hay: string; url: string
}
export const items: Item[] = [
  ...banks.map((b): Item => ({ kind: "bank", id: b.id, key: b.id, name: b.name, group: "Banks", img: b.logos.color && `/logos/${b.logos.color.file}`, meta: "", hay: fold([b.id, b.name, b.fullName, ...b.aliases, b.type === "wallet" ? "vi dien tu e-wallet" : "bank ngan hang", "logo tron round icon"].join(" ")), url: `logo/${b.id}/` })),
  ...brands.map((b): Item => ({ kind: "brand", id: b.id, key: b.id, name: b.name, group: b.category, img: `/thumbs/brands/${b.id}.png`, bg: b.background, meta: "",
    hay: fold([b.id, b.name, ...b.aliases, b.category, CAT_VI[b.category] || ""].join(" ")), url: `logo/${b.id}/` })),
  ...dishes.map((d): Item => ({ kind: "dish", id: d.id, key: d.id, name: d.name, group: "Dishes", img: `/logos/${d.logos.icon.file}`, bg: d.background, meta: d.place,
    hay: fold([d.id, d.name, d.english, d.place, "dish mon an food", d.region].join(" ")), url: `logo/${d.id}/` })),
]

export function search(query: string, list: Item[] = items): Item[] {
  const q = fold(query).trim()
  if (!q) return list
  const words = q.split(/\s+/)
  return list
    .filter((it) => words.every((w) => it.hay.includes(w)))
    .map((it) => {
      const n = fold(it.name)
      const s = n === q || it.id === q ? 4 : n.startsWith(q) || it.id.startsWith(q) ? 3 : n.split(/\W+/).some((w) => w.startsWith(words[0])) ? 2 : 1
      return [s, it] as const
    })
    .sort((a, b) => b[0] - a[0])
    .map((x) => x[1])
}

// Same rules as matchBrand() in the package (lib/match.ts).
export const matchBrand = brandMatcher(brands)

// ---- Category pages (/category/<slug>/): banks, dishes and every brand category.
/** "Coffee & tea" → "coffee-tea". Same as catSlug() in scripts/web-assets.mjs, which lists the pages. */
export const catSlug = (c: string) => fold(c).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
export const catPages = ["Banks", "Dishes", ...categories]
export const catBySlug = new Map(catPages.map((c) => [catSlug(c), c]))
export const catHref = (c: string) => `category/${catSlug(c)}/`
