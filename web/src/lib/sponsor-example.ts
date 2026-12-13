// A perk of the sponsor card: the "Getting started" example (Docs, and the "Add it as a component"
// card on the home page) adds the sponsors' own logos, `npx vnlogos add senui gamikey`, instead of
// a fixed pair. Which sponsors is SPONSOR.example in content/sponsor.ts: library ids, in order.
import { SPONSOR } from "@/content/sponsor"
import { bankById, brandById, componentFile, componentName, dishById, type Kind } from "@/lib/data"
import { lineById } from "@/lib/lines"

export type Example = {
  id: string; kind: Kind
  /** components/logos/<file>.tsx */
  file: string
  /** The component, e.g. SenuiLogo. */
  name: string
  /** The size prop that reads best in the example: banks are wordmarks, the rest square. */
  prop: string
  /** The sponsor's name, for the line under the example. */
  sponsor: string
}

/** A library id as `npx vnlogos add` finds it: a logo wins over a line icon of the same id. */
function lookup(id: string): Example | null {
  const hits: [Kind, { name: string } | undefined][] = [["brand", brandById.get(id)], ["bank", bankById.get(id)], ["dish", dishById.get(id)], ["line", lineById.get(id)]]
  for (const [kind, entry] of hits) {
    if (!entry) continue
    return {
      id, kind, sponsor: entry.name,
      file: componentFile(id, kind),
      name: componentName(id, kind),
      prop: kind === "bank" ? "height={24}" : kind === "line" ? "size={24}" : "size={40}",
    }
  }
  return null
}

const ALL = SPONSOR.example.map(lookup).filter((e): e is Example => e !== null)
if (!ALL.length || ALL.length !== SPONSOR.example.length) console.warn("SPONSOR.example needs at least one id, all of them in the library")

/** The sponsors' logos for the example: all of them (Docs, as /sponsor/ promises), or the first `max`. */
export const startExample = (max = ALL.length) => ALL.slice(0, max)

/** The ids after `npx vnlogos add`. */
export const addArgs = (ex: Example[]) => ex.map((e) => e.id).join(" ")
