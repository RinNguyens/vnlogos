// The Country flags tab of the library, at /flags/: the flags as catalogue cards, by continent, then the
// regions and the organizations. Only that route imports this, so the other tabs don't carry the list.
// "By group" keeps the continents in this order and the names A to Z in English.
import { flagGroupName } from "@/lib/flag-file"
import { FLAG_GROUPS, flagGroupCount, flagHay, flags } from "@/lib/flags"
import type { Card, TabData } from "./catalog"

const sorted = [...flags].sort((a, b) => FLAG_GROUPS.indexOf(a.group) - FLAG_GROUPS.indexOf(b.group) || a.name.localeCompare(b.name, "en"))
const cards: Card[] = sorted.map((f, order) => ({ entry: { kind: "flag", e: f }, cats: [f.group], order, hay: flagHay(f) }))

export const FLAGS_TAB: TabData = { cards, cats: FLAG_GROUPS.map((slug) => ({ slug, n: flagGroupCount.get(slug)! })), label: flagGroupName }
