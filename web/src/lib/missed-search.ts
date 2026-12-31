// Searches that found no logo, sent to the Worker (/e/search) so the logo can be added: the text alone,
// cleaned first (lib/search-text.ts). vnlogos.com only, see /privacy/. The list is on /stats/searches/.
import { useEffect, useRef } from "react"
import { counting } from "@/lib/actions"
import { search } from "@/lib/data"
import { cleanSearch } from "@/lib/search-text"
import type * as Library from "@/lib/library"

/** How long "nothing found" stands before it counts: long enough to finish typing the word. */
const WAIT = 2000
/** What this visit has sent: once each, and not the shorter text left while deleting it. */
const sent: string[] = []

/**
 * The whole library, loaded on the first miss. A page searches its own part (one category, the line
 * icons), and what it lacks may well be elsewhere on the site: that is no missing logo.
 */
let whole: typeof Library | undefined
const load = () => import("@/lib/library").then((m) => { whole = m }, () => { /* offline: nothing to send either */ })

function report(raw: string) {
  const q = cleanSearch(raw)
  if (!counting() || !q || sent.some((s) => s.startsWith(q))) return
  if (whole) send(raw, q, whole)
  else void load().then(() => whole && send(raw, q, whole))
}

function send(raw: string, q: string, { library }: typeof Library) {
  if (sent.includes(q) || search(raw, library).length) return
  sent.push(q)
  try { navigator.sendBeacon(`${location.origin}/e/search`, q) } catch { /* no beacon */ }
}

/**
 * `missed`: the search `q` shows no result right now. Counted once it has stood for two seconds, or at
 * once when the visitor gives up: closes the search (`open` turns false) or leaves the page (a page
 * left before the library has loaded sends nothing).
 */
export function useMissedSearch(q: string, missed: boolean, open = true) {
  const waiting = useRef("")
  useEffect(() => {
    waiting.current = missed ? q : ""
    if (!missed) return
    const go = () => { report(waiting.current); waiting.current = "" }
    const timer = setTimeout(go, WAIT)
    addEventListener("pagehide", go)
    return () => { clearTimeout(timer); removeEventListener("pagehide", go) }
  }, [q, missed])
  // Runs before the effect above empties `waiting`: React cleans up every effect first.
  useEffect(() => {
    if (!open) return
    return () => { if (waiting.current) report(waiting.current); waiting.current = "" }
  }, [open])
}
