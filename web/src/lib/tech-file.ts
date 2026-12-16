// The shape of a tech logo and where its files are, without the 1,008 logos themselves: for code
// that only draws one it was handed (the logo card, a route's head, the home page before the list
// loads). The list is in @/lib/tech; its count is techCount in @/lib/data.

export type Tech = { id: string; name: string; aliases: string[]; categories: string[]; hex: string | null; website: string | null; guidelines: string | null; mono: boolean; dark: boolean }
export type TechVariant = "icon" | "mono" | "dark"
/** The chip in the Logos browser that holds them all. */
export const TECH = "Tech"
export const techFile = (l: Pick<Tech, "id">, v: TechVariant = "icon") => `/logos/tech/${l.id}${v === "icon" ? "" : `-${v}`}.svg`
/** A tech group's own page, /tech/category/<slug>/: same slugs as the groups in data/tech.json. */
export const techCatHref = (slug: string) => `tech/category/${slug}/`
