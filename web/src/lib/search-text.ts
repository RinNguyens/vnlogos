// What is kept of a search that found no logo. Pure and without imports: the browser cleans the text
// before it sends it (lib/missed-search.ts) and the Worker cleans it again before it writes it
// (worker/searches.js), so an email address or a phone number never leaves the page.

const MAX = 40 // characters: longer is pasted text, not the name of a logo
const MAX_WORDS = 6

/** An address: only its host says which brand was meant. "https://zipline.fast/a?b=c" → "zipline.fast". */
const ADDRESS = /^(?:https?:\/\/)?(?:www\.)?((?:[\p{L}\p{N}-]+\.)+\p{L}{2,})(?::\d+)?(?:[/?#].*)?$/iu
/** Six digits or more, also when written apart: a phone, card or account number, a date of birth. */
const LONG_NUMBER = /\d(?:[\s.,()/+-]*\d){5}/

/**
 * The text kept for a search, or null when none of it is. Lower case and without Vietnamese accents,
 * as the search itself reads it, so "Phở Thìn" and "pho thin" are one line. Cleaning a clean text
 * changes nothing.
 */
export function cleanSearch(raw: string): string | null {
  let s = raw.trim()
  if (s.length > 300) return null
  s = s.replace(ADDRESS, "$1")
  if (s.length > MAX || s.includes("@") || LONG_NUMBER.test(s.normalize("NFKC"))) return null
  // Marks are taken off Latin letters only; NFC puts Korean and Japanese letters back together.
  s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").toLowerCase().replace(/đ/g, "d")
  s = s.replace(/[^\p{L}\p{M}\p{N}.&+#'/-]+/gu, " ").replace(/[.&'/\s-]+$/u, "").trim()
  if (s.split(" ").length > MAX_WORDS) return null
  return (s.match(/[\p{L}\p{N}+#]/gu) ?? []).length >= 2 ? s : null
}
