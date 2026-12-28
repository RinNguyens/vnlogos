// The ecosystems in the order the sidebar and /groups/ list them, in four sets: Vietnamese groups and
// banks, tech companies, blockchains, international groups. data/groups.json marks the tech companies
// ("tech") and the blockchains ("network"); an
// international group is told by its brands (brands.json "global"), so nothing is kept here by hand.
import { brandById, groups, parentRef, type Brand, type Group } from "@/lib/data"
import type { T } from "@/lib/i18n"

export type GroupKind = "vn" | "tech" | "network" | "global"

/** Its parent is an international brand (Lotte, Disney…), or every brand under it is (Sony, Toyota). */
function isGlobal(g: Group) {
  if (brandById.get(parentRef(g))?.global) return true
  const own = g.sections.flatMap((s) => s.members).map((id) => brandById.get(id)).filter((b): b is Brand => !!b)
  return own.length > 0 && own.every((b) => b.global)
}

const KIND = new Map<string, GroupKind>(groups.map((g) => [g.id, g.network ? "network" : g.tech ? "tech" : isGlobal(g) ? "global" : "vn"]))
export const groupKind = (g: Group): GroupKind => KIND.get(g.id) ?? "vn"

/** The sets that hold a group, in the order they are shown. */
export const groupSets = (["vn", "tech", "network", "global"] as const)
  .map((kind) => ({ kind, groups: groups.filter((g) => groupKind(g) === kind) }))
  .filter((s) => s.groups.length > 0)

export const kindName = (t: T, kind: GroupKind) =>
  kind === "tech" ? t("Tech companies", "Hãng công nghệ") : kind === "network" ? t("Blockchains", "Mạng blockchain") : kind === "global" ? t("International groups", "Tập đoàn quốc tế") : t("Vietnamese groups", "Tập đoàn Việt Nam")

/** Where /groups/ lists a set. */
export const kindHref = (kind: GroupKind) => (kind === "vn" ? "groups/" : `groups/#${kind}`)

/** "Thế Giới Di Động (MWG)" → "Thế Giới Di Động", "Central Retail Việt Nam" → "Central Retail": the name where room is short. */
export const shortName = (g: Group) => g.name.replace(/ \(.*\)| Việt Nam$/g, "")

/** The ecosystems before and after one, walking the sidebar from top to bottom and round again. */
export function neighbours(g: Group) {
  const all = groupSets.flatMap((s) => s.groups), at = all.findIndex((x) => x.id === g.id)
  return { prev: all[(at - 1 + all.length) % all.length], next: all[(at + 1) % all.length] }
}
