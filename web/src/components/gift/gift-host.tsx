// Opens the running gift for sponsors by itself (./gift.tsx, its own chunk, loaded only then): once per
// event in a browser, when a page opens and never in the middle of something. On a computer that is any
// page; on a phone only the home page, since Google marks down pages found through search that open
// under a dialog there. A link to a part of a page (#…) goes there undisturbed.
import { Suspense, lazy, useEffect, useState } from "react"
import { giftPreview, giftUp, rememberGift, type Gift } from "@/lib/gifts"

// One a page load: going back to the home page does not open it again.
let shown = false

const GiftDialog = lazy(() => import("./gift"))

/** `path` is the page's, without its language. */
export function GiftHost({ path }: { path: string }) {
  const [gift, setGift] = useState<Gift | null>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const look = giftPreview()
    if (look) { setGift(look); setOpen(true); return }
    if (location.hash || matchMedia("(max-height: 479px)").matches) return
    if (path !== "/" && !matchMedia("(min-width: 900px) and (hover: hover)").matches) return
    let on = true
    giftUp().then((g) => {
      if (!on || shown || !g || document.querySelector("[role=dialog]")) return
      shown = true
      rememberGift(g.code)
      setGift(g)
      setOpen(true)
    })
    return () => { on = false }
    // On arrival only: a page opened from another one is in the middle of something, except the home page on a phone.
  }, [path === "/"])
  if (!gift) return null
  return <Suspense fallback={null}><GiftDialog gift={gift} open={open} onClose={() => setOpen(false)} /></Suspense>
}
