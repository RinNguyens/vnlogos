// The shape of a tech logo and where its files are, without the 1,008 logos themselves: for code
// that only draws one it was handed (the logo card, a route's head, the home page before the list
// loads). The list is in @/lib/tech; its count is techCount in @/lib/data.

import site from "@/generated/site.json"

export type Tech = { id: string; name: string; aliases: string[]; categories: string[]; hex: string | null; website: string | null; guidelines: string | null; mono: boolean; dark: boolean }
export type TechVariant = "icon" | "mono" | "dark" | "round"
/** The chip in the Logos browser that holds them all. */
export const TECH = "Tech"
/** The file's path in the package, /logos/tech/<id>.svg: for CDN links and code shown on the pages. */
export const techFile = (l: Pick<Tech, "id">, v: TechVariant = "icon") => `/logos/tech/${l.id}${v === "icon" ? "" : `-${v}`}.svg`
/**
 * Where the site loads a file of the package from. The tech logos are not among the site's own
 * files: they come from jsDelivr, the npm package of this version, except the few added or changed
 * since that release, in /svg/tech/ (scripts/web-assets.mjs). Any other path is the site's own.
 */
export function siteFile(path: string): string {
  if (!path.startsWith("/logos/tech/")) return path
  const file = path.slice("/logos/tech/".length)
  return LOCAL.has(file) ? `/svg/tech/${file}` : site.techCdn + file
}
const LOCAL = new Set<string>(site.techLocal)
/** Where the site loads a tech logo from (siteFile of techFile). */
export const techUrl = (l: Pick<Tech, "id">, v: TechVariant = "icon") => siteFile(techFile(l, v))
/** A tech group's own page, /tech/category/<slug>/: same slugs as the groups in data/tech.json. */
export const techCatHref = (slug: string) => `tech/category/${slug}/`
