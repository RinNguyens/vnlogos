// Where the site loads the package's files from (siteFile), and the shape of a tech logo and its files,
// without the logos themselves: for code that only draws one it was handed (the logo card, a route's
// head, the home page before the list loads). The list is in @/lib/tech; its count is techCount in @/lib/data.

import site from "@/generated/site.json"

export type Tech = { id: string; name: string; aliases: string[]; categories: string[]; hex: string | null; website: string | null; guidelines: string | null; mono: boolean; dark: boolean }
export type TechVariant = "icon" | "mono" | "dark" | "round"
/** The chip in the Logos browser that holds them all. */
export const TECH = "Tech"
/** The file's path in the package, /logos/tech/<id>.svg: for CDN links and code shown on the pages. */
export const techFile = (l: Pick<Tech, "id">, v: TechVariant = "icon") => `/logos/tech/${l.id}${v === "icon" ? "" : `-${v}`}.svg`
/**
 * Where the site loads a file of the package from, given its path there (/logos/brands/momo.png). The
 * tech logos, brand tiles and line icons are not among the site's own files: they come from jsDelivr,
 * the npm package of this version, except the ones added or changed since that release
 * (scripts/web-assets.mjs): a tech logo is in /svg/tech/, a tile or an icon answers at its own path.
 * Any other path is the site's own. Pictures drawn on a canvas need crossOrigin = "anonymous".
 */
export function siteFile(path: string): string {
  const m = path.match(/^\/logos\/((tech|brands|lines)\/(.+))$/)
  if (!m || (m[2] === "brands" && path.endsWith("-wordmark.svg"))) return path
  if (m[2] === "tech") return TECH_LOCAL.has(m[3]) ? `/svg/tech/${m[3]}` : site.cdn + m[1]
  return LOGO_LOCAL.has(m[1]) ? path : site.cdn + m[1]
}
const TECH_LOCAL = new Set<string>(site.techLocal)
const LOGO_LOCAL = new Set<string>(site.logoLocal)
/** Where the site loads a logo from, given its file in the package ("brands/momo.png"). */
export const logoFile = (file: string) => siteFile(`/logos/${file}`)
/** Where the site loads a tech logo from (siteFile of techFile). */
export const techUrl = (l: Pick<Tech, "id">, v: TechVariant = "icon") => siteFile(techFile(l, v))
/** A tech group's own page, /tech/category/<slug>/: same slugs as the groups in data/tech.json. */
export const techCatHref = (slug: string) => `tech/category/${slug}/`
