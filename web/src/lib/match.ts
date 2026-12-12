// The merchant matcher: "POS GS25 HCM" → GS25. Same rules as matchBrand() in the package
// (src/core.js): a name or alias must appear as whole words; the earliest match wins, then the
// longest; one- and two-letter aliases match only the whole text; a brand's `notWith` words rule it
// out. No imports, so Node runs it as it is in the tests (scripts/test-wrapped.mjs).

type Matchable = { name: string; aliases: string[]; notWith?: string[] }

/** "Phở Thìn Lò Đúc" → ["pho", "thin", "lo", "duc"]; "Co.opmart" → ["co", "opmart"]. */
export const tokens = (t: string) =>
  String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d").split(/[^\p{L}\p{N}]+/u).filter(Boolean)

function firstIndex(needle: string[], words: string[]) {
  for (let s = 0; s + needle.length <= words.length; s++) if (needle.every((w, i) => words[s + i] === w)) return s
  return -1
}

/** A matcher over a list of brands, with the index built once. */
export function brandMatcher<TBrand extends Matchable>(brands: TBrand[]): (text: string) => TBrand | null {
  const index = brands.map((brand) => {
    const seen = new Set<string>()
    const aliases = [brand.name, ...brand.aliases].map(tokens).filter((t) => t.length && !seen.has(t.join(" ")) && seen.add(t.join(" ")))
    return { brand, aliases, notWith: (brand.notWith ?? []).map(tokens) }
  })
  return (text) => {
    const words = tokens(text)
    if (!words.length) return null
    const compact = words.join("")
    let best: { brand: TBrand; start: number; len: number } | null = null
    for (const { brand, aliases, notWith } of index) {
      if (notWith.some((w) => firstIndex(w, words) >= 0)) continue
      for (const a of aliases) {
        const j = a.join("")
        let start = -1
        if (j.length <= 2) start = words.length === a.length && a.every((w, i) => w === words[i]) ? 0 : -1
        else if (compact === j) start = 0
        else start = firstIndex(a, words)
        if (start < 0) continue
        if (best && (start > best.start || (start === best.start && j.length <= best.len))) continue
        best = { brand, start, len: j.length }
      }
    }
    return best && best.brand
  }
}
