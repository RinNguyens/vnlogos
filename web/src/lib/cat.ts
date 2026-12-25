// Whether the cat follows the mouse (components/site/cat-cursor.tsx). On from the first visit where
// there is a mouse and the device does not ask for reduced motion; a click on its button in the footer
// is remembered under "vn-cat" ("on" or "off"). Touch screens never get it: they have no pointer.
import { useSyncExternalStore } from "react"

const KEY = "vn-cat"
const MOUSE = "(hover: hover) and (pointer: fine)", CALM = "(prefers-reduced-motion: reduce)"
/** null on the server and on touch screens: no cat and no button. */
type Cat = boolean | null

const subs = new Set<() => void>()
/** The pick made on this page, for a browser that keeps nothing. */
let picked: boolean | null = null

function read(): Cat {
  if (!matchMedia(MOUSE).matches) return null
  if (picked !== null) return picked
  try {
    const v = localStorage.getItem(KEY)
    if (v === "on" || v === "off") return v === "on"
  } catch { /* storage blocked */ }
  return !matchMedia(CALM).matches
}
function sub(f: () => void) {
  const queries = [matchMedia(MOUSE), matchMedia(CALM)]
  subs.add(f)
  queries.forEach((q) => q.addEventListener("change", f))
  return () => { subs.delete(f); queries.forEach((q) => q.removeEventListener("change", f)) }
}
export const useCat = (): Cat => useSyncExternalStore(sub, read, () => null)

export function setCat(on: boolean) {
  picked = on
  try { localStorage.setItem(KEY, on ? "on" : "off") } catch { /* private mode */ }
  subs.forEach((f) => f())
}
