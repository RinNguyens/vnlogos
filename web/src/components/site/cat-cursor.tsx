// The cat cursor: a golden kitten that runs after the mouse on every page (cat-walk.ts, drawn by
// cat-draw.ts), and its button in the footer. The code is fetched on the first move of a mouse, so a
// phone, a crawler or a visitor who turned the cat off never loads it.
import { useEffect, useRef } from "react"
import { setCat, useCat } from "@/lib/cat"
import { useT } from "@/lib/i18n"
import { Button } from "@/components/ui/button"

export function CatCursor() {
  const on = useCat() === true
  const t = useT()
  const ref = useRef<HTMLCanvasElement>(null)
  // Read at the moment it meows, so changing the language never restarts the cat.
  const meow = useRef("")
  meow.current = t("meow~", "meo~")
  useEffect(() => {
    if (!on) return undefined
    let stop: (() => void) | undefined, gone = false
    const at = { x: 0, y: 0 }
    const track = (e: PointerEvent) => { if (e.pointerType === "mouse") { at.x = e.clientX; at.y = e.clientY } }
    const first = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      removeEventListener("pointermove", first)
      import("@/components/site/cat-walk").then((m) => {
        removeEventListener("pointermove", track)
        if (!gone && ref.current) stop = m.startCat(ref.current, at, () => meow.current)
      }).catch(() => {})
    }
    addEventListener("pointermove", track, { passive: true })
    addEventListener("pointermove", first, { passive: true })
    return () => { gone = true; removeEventListener("pointermove", first); removeEventListener("pointermove", track); stop?.() }
  }, [on])
  // Above the dialogs, and never in the way of a click.
  return on ? <canvas ref={ref} width={0} height={0} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[100] print:hidden" /> : null
}

/** Turns the cat on and off; nothing where there is no mouse. */
export function CatToggle() {
  const cat = useCat()
  const t = useT()
  if (cat === null) return null
  const label = t("The cat that follows the mouse", "Mèo chạy theo chuột")
  return (
    <Button variant="ghost" size="icon" aria-pressed={cat} aria-label={label} title={label} onClick={() => setCat(!cat)}
      className="rounded-full bg-muted hover:bg-accent aria-[pressed=false]:text-muted-foreground">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.6 12.4V4.8l4 2.7a9.5 9.5 0 0 1 6.8 0l4-2.7v7.6c0 4.3-3.3 7.4-7.4 7.4s-7.4-3.1-7.4-7.4Z" />
        <path d="M9 12.2v.6M15 12.2v.6M10.7 15.7c.8.6 1.8.6 2.6 0" />
        {!cat && <path d="M3 21 21 3" />}
      </svg>
    </Button>
  )
}
