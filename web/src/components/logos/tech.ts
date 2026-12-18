// The Công nghệ tab of /logos/: the tech logos as catalogue cards. Only /logos/tech/ imports this, so
// the other two tabs don't carry the list. Each card sits under every group it belongs to, and "By
// group" lists the groups in the order of techCats (languages first), then names A–Z.
import { fold } from "@/lib/data"
import { techCatName, techCats, techs } from "@/lib/tech"
import { catsOf, type Card, type TabData } from "./catalog"

const rank = new Map(techCats.map((c, i) => [c.slug, i]))
const at = (cats: string[]) => Math.min(...cats.map((c) => rank.get(c) ?? 99))

const sorted = [...techs].sort((a, b) => at(a.categories) - at(b.categories) || a.name.localeCompare(b.name, "en"))
const cards: Card[] = sorted.map((l, order) => ({
  entry: { kind: "tech", e: l }, cats: [...l.categories].sort((a, b) => (rank.get(a) ?? 99) - (rank.get(b) ?? 99)), order,
  hay: fold([l.id, l.name, ...l.aliases, ...l.categories.flatMap((c) => [techCatName("en", c), techCatName("vi", c)]), "tech cong nghe"].join(" ")),
}))
// The side list follows techCats rather than the order the cards bring the groups in.
const cats = catsOf(cards).sort((a, b) => (rank.get(a.slug) ?? 99) - (rank.get(b.slug) ?? 99))

export const TECH_TAB: TabData = { cards, cats, label: techCatName }
