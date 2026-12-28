// ⌘K: search every logo and icon from any page. Accents and đ are folded, so "pho" finds Phở.
// The dialog (cmdk, the list) is its own chunk, fetched on the first open: most visits never press ⌘K.
// The logo dialog lives here too (components/logos/logo-modal.tsx): this is mounted once for the
// whole site, so a tile on any page and a pick in the palette open the same one.
import { Suspense, lazy, useEffect, useState, useSyncExternalStore } from "react"
import { closeLogo, loadModal, openedLogo, useOpened } from "@/components/logos/modal-store"
import { maskVar, type Item } from "@/lib/data"

const PaletteDialog = lazy(() => import("@/components/site/palette-dialog"))
const LogoModal = lazy(loadModal)

let open = false
let initial = ""
/** What had focus when the palette opened: where focus goes back to, also after a logo dialog opened from it. */
let back: HTMLElement | null = null
const subs = new Set<() => void>()
const store = { get: () => open, sub: (f: () => void) => { subs.add(f); return () => subs.delete(f) } }
export function openPalette(q = "") {
  if (!open && typeof document !== "undefined") {
    // Over a logo dialog, the palette takes its place, and focus later returns to the tile behind both.
    const logo = openedLogo()
    back = logo ? logo.from ?? null : document.activeElement as HTMLElement | null
    closeLogo()
  }
  initial = q; open = true; subs.forEach((f) => f())
}
function setOpen(v: boolean) { open = v; subs.forEach((f) => f()) }
export const paletteBack = () => back

export function ItemIcon({ it, size = 32 }: { it: Item; size?: number }) {
  const box = { width: size, height: size }
  if (it.kind === "line") return <span className="grid shrink-0 place-items-center rounded-md bg-muted" style={box}><span className="mask-art size-[60%] text-foreground" style={maskVar(it.line!)} /></span>
  if (it.kind === "bank")
    return <span className="grid shrink-0 place-items-center rounded-md bg-white px-1" style={{ ...box, width: size * 1.6 }}>{it.img ? <img src={it.img} alt="" className="max-h-[55%] w-auto max-w-full" /> : <b className="text-[9px] text-[#111]">{it.id.toUpperCase()}</b>}</span>
  if (it.kind === "tech") return <span className="grid shrink-0 place-items-center rounded-md bg-white" style={box}><img src={it.img} alt="" className="size-[72%] object-contain" /></span>
  if (it.kind === "flag") return <span className="grid shrink-0 place-items-center" style={box}><img src={it.img} alt="" className="aspect-[4/3] w-full rounded-[3px]" /></span>
  return <img src={it.img} alt="" className="shrink-0 rounded-md" style={{ ...box, background: it.bg }} />
}

export function Palette() {
  const isOpen = useSyncExternalStore(store.sub, store.get, () => false)
  // Mounted from the first open on, so closing keeps the dialog's own closing animation.
  const [used, setUsed] = useState(false)
  useEffect(() => { if (isOpen) setUsed(true) }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement as HTMLElement | null)?.tagName || "")
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open ? setOpen(false) : openPalette() }
      else if (e.key === "/" && !typing && !open) {
        e.preventDefault()
        const field = document.getElementById("q")
        field ? field.focus() : openPalette()
      }
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [])

  // The logo dialog, likewise mounted from its first open on.
  const logo = useOpened()
  const [shown, setShown] = useState(false)
  useEffect(() => { if (logo) setShown(true) }, [logo])

  // Each waits for its own chunk, so one loading never hides the other.
  return (
    <>
      {(used || isOpen) && <Suspense fallback={null}><PaletteDialog isOpen={isOpen} initial={initial} setOpen={setOpen} /></Suspense>}
      {(shown || logo) && <Suspense fallback={null}><LogoModal /></Suspense>}
    </>
  )
}
