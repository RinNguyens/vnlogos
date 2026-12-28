// The flags of countries, territories and a few regions (data/flags.json): 263 entries with their names in
// seven languages, kept out of lib/data.ts so only the flag pages and the palette load them.
// src/generated/flags.json is written by scripts/web-assets.mjs; the files are in public/logos/flags/.
import flagsJson from "@/generated/flags.json"
import { fold, type Item } from "@/lib/data"
import { FLAGS, flagFile, flagGroupName, flagHref, flagName, type Flag, type FlagGroup } from "@/lib/flag-file"
import type { Lang } from "@/lib/i18n"

export const flags = flagsJson as unknown as Flag[]
export const flagByCode = new Map(flags.map((f) => [f.code, f]))
export const flagById = new Map(flags.map((f) => [f.id, f]))
export const FLAG_GROUPS: FlagGroup[] = ["asia", "europe", "africa", "north-america", "south-america", "oceania", "antarctica", "regions", "organizations"]
export const flagGroupCount = new Map(FLAG_GROUPS.map((g) => [g, flags.filter((f) => f.group === g).length]))

/** What a search matches: every name, the codes, the capital, the group. */
export const flagHay = (f: Flag) => fold([f.id, f.code, f.name, ...Object.values(f.names), ...f.aliases, f.alpha3 ?? "", f.capital ?? "",
  flagGroupName("en", f.group), flagGroupName("vi", f.group), "flag country quoc ky la co"].join(" "))

/** As search items, under the name the page's language uses. */
export const flagItems = (lang: Lang): Item[] => flags.map((f) => ({
  kind: "flag", id: f.id, key: `flag:${f.code}`, name: flagName(lang, f), group: FLAGS, img: flagFile(f), meta: "", hay: flagHay(f), url: flagHref(f),
}))
