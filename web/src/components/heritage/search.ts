// The search of the Di sản explorer (./explorer.tsx). A province is found by its own names, or by one
// drawing that has every word of the query ("chợ nổi" finds Cần Thơ). Words match from the start of a
// word; typed with tones they match those tones ("phở" is not "phố"), typed without they match any.
import { EDITIONS } from "@/content/heritage"
import { detailById, type EditionDetail } from "@/content/heritage-detail"
import { fold } from "@/lib/data"

/** Every province with its drawings' places and facts, in the order of the shop. */
export const PROVINCES: EditionDetail[] = EDITIONS.map((e) => detailById.get(e.id)!)

/** A province in the list: `at` is the drawing that matched, -1 when its own name did or nothing was typed. */
export type Found = { e: EditionDetail; at: number; named: boolean }

type Hay = { plain: string; toned: string }
// Anything that is not a letter or a digit ends a word, so "(Hà Nam)" and "Đông Sơn-" start one too.
const wordsOf = (s: string) => s.normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
const hayOf = (s: string): Hay => {
  const w = wordsOf(s)
  return { toned: ` ${w.join(" ")}`, plain: ` ${w.map(fold).join(" ")}` }
}
const hit = (h: Hay, w: string) => (fold(w) === w ? h.plain : h.toned).includes(` ${w}`)

const names = new Map(PROVINCES.map((e) => [e.id, hayOf([e.name, e.short, e.id, ...e.seals.map((s) => s.name)].join(" "))]))
const drawings = new Map(PROVINCES.map((e) => [e.id, e.icons.map((i) => hayOf(`${i.name} ${i.oldProvince} ${i.place}`))]))
const EVERY: Found[] = PROVINCES.map((e) => ({ e, at: -1, named: false }))

/** The provinces a query finds, in shop order. */
export function findProvinces(q: string): Found[] {
  const words = wordsOf(q)
  if (!words.length) return EVERY
  return PROVINCES.flatMap<Found>((e) => {
    if (words.every((w) => hit(names.get(e.id)!, w))) return [{ e, at: -1, named: true }]
    const at = drawings.get(e.id)!.findIndex((h) => words.every((w) => hit(h, w)))
    return at < 0 ? [] : [{ e, at, named: false }]
  })
}
