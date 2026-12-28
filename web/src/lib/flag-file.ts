// The shape of a flag, its files and its words, without the flags themselves: for code that only draws
// one it was handed (the logo card, the logo dialog, a route's head). The list is in @/lib/flags; its
// count is flagCount in @/lib/data.
import { tFor, type DictLang, type Lang } from "@/lib/i18n"

export type FlagGroup = "asia" | "europe" | "africa" | "north-america" | "south-america" | "oceania" | "antarctica" | "regions" | "organizations"
/** `id` is "flag-vn", `code` "vn" (its page, its files, the package's <FlagIcon>); `name` is English. */
export type Flag = {
  id: string; code: string; name: string; names: Record<"vi" | DictLang, string>; group: FlagGroup
  alpha3: string | null; numeric: string | null; emoji: string | null; capital: string | null; parent?: string; colors: string[]; aliases: string[]
}
/** 4:3, 1:1 and a circle. */
export type FlagVariant = "icon" | "square" | "round"
/** The group the flags stand under in a list of search results. */
export const FLAGS = "Country flags"

/** The file's path in the package, /logos/flags/<code>.svg; the site has it at the same path. */
export const flagFile = (f: Pick<Flag, "code">, v: FlagVariant = "icon") => `/logos/flags/${f.code}${v === "icon" ? "" : `-${v}`}.svg`
export const flagHref = (f: Pick<Flag, "code">) => `flags/${f.code}/`
export const flagName = (lang: Lang, f: Pick<Flag, "name" | "names">) => (lang === "en" ? f.name : f.names[lang])
/** The group's name, as the flags page lists it. */
export function flagGroupName(lang: Lang, g: string) {
  const t = tFor(lang)
  const names: Record<FlagGroup, string> = {
    asia: t("Asia", "Châu Á"), europe: t("Europe", "Châu Âu"), africa: t("Africa", "Châu Phi"), "north-america": t("North America", "Bắc Mỹ"),
    "south-america": t("South America", "Nam Mỹ"), oceania: t("Oceania", "Châu Đại Dương"), antarctica: t("Antarctica", "Châu Nam Cực"),
    regions: t("Regions", "Vùng"), organizations: t("Organizations", "Tổ chức"),
  }
  return (names as Partial<Record<string, string>>)[g] ?? g
}
/** A hair round a flag, so one with a white edge (Japan, Finland) keeps its shape on a white ground. */
export const FLAG_EDGE = "shadow-[0_0_0_1px_rgb(0_0_0/.1)] dark:shadow-[0_0_0_1px_rgb(255_255_255/.14)]"
