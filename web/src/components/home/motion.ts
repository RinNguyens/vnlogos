// What the home page's loops share: a beat that only ticks while its block is on screen, the tab is
// in front and motion is allowed, and a watcher that says whether a block is on screen. Each loop
// moves by one CSS transition per beat, so nothing runs between beats.
import { useEffect, useRef, useState } from "react"
import { reducedMotion } from "./section"

/** One turn of every loop on the page: the hero's table steps, then one wheel, then the other. */
export const BEAT = 1800

/** Whether the element is on screen (or within `margin` of it). False until the browser has looked. */
export function useOnScreen<T extends Element>(margin = "80px 0px") {
  const ref = useRef<T>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!("IntersectionObserver" in window)) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [margin])
  return [ref, on] as const
}

/**
 * Calls `step` every `ms` while `on`, starting `delay` in, so loops that share a period take turns.
 * It skips a beat while the tab is hidden and never starts under reduced motion.
 */
export function useBeat(step: () => void, ms: number, on: boolean, delay = 0) {
  const fn = useRef(step)
  useEffect(() => { fn.current = step })
  useEffect(() => {
    if (!on || reducedMotion()) return
    const tick = () => { if (!document.hidden) fn.current() }
    let iv: number | undefined
    const first = window.setTimeout(() => { tick(); iv = window.setInterval(tick, ms) }, delay)
    return () => { window.clearTimeout(first); window.clearInterval(iv) }
  }, [on, ms, delay])
}

/**
 * A loop over `n` things drawn twice in a row: `p` counts steps from 0 to n, where the second copy
 * stands exactly where the first began. From there it jumps back to 0 with no transition (`go`
 * false for one frame) and takes the next step, so the loop has no seam.
 */
export function useLoop(n: number, on: boolean, delay: number) {
  const [at, setAt] = useState({ p: 0, go: true })
  const held = useRef(false)
  useBeat(() => { if (!held.current) setAt((s) => (s.p < n ? { p: s.p + 1, go: true } : { p: 0, go: false })) }, BEAT, on && n > 0, delay)
  useEffect(() => {
    if (at.go) return
    const id = window.setTimeout(() => setAt({ p: 1, go: true }), 50)
    return () => window.clearTimeout(id)
  }, [at.go])
  return { ...at, hold: (v: boolean) => { held.current = v } }
}
