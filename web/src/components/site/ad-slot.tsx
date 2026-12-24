// A banner slot. In order: a direct banner sold on the site (src/content/ads.json `direct`), else an
// AdSense unit when `adsense.client` and this placement's slot id are set, else nothing:
// an empty slot takes no room. AdSense is loaded only then, only in the browser, and only once a slot is on screen, so with
// the settings empty nothing from Google is ever requested. Hidden when printing.
// Google's placement rules (support.google.com/adsense/answer/1346295): keep a slot away from download
// buttons and menus, and label it "Advertisements" (or "Sponsored links"), no other wording. The unit
// has a fixed height, so an ad that arrives late does not push a button under the visitor's finger.
import { useEffect, useRef, useState } from "react"
import ads from "@/content/ads.json"
import { useAdConsent } from "@/components/site/ad-consent"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Place = "logo" | "bottom" | "list" | "home"
type Direct = { id: string; name: string; url: string; image: string; alt?: string; from: string; to: string; places: Place[] }

const today = () => new Date().toLocaleDateString("sv-SE")
let loaded = false

function loadAdsense(client: string) {
  if (loaded || typeof document === "undefined") return
  loaded = true
  const s = document.createElement("script")
  s.async = true
  s.crossOrigin = "anonymous"
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`
  document.head.appendChild(s)
}

export function AdSlot({ place, className }: { place: Place; className?: string }) {
  const t = useT()
  const box = useRef<HTMLDivElement>(null)
  const [day, setDay] = useState<string | null>(null)
  const { client, slots } = ads.adsense
  const unit = (slots as Record<string, string>)[place]
  const { consent } = useAdConsent()
  const useAdsense = Boolean(client && unit && consent === "yes")
  useEffect(() => setDay(today()), [])
  const direct = day ? (ads.direct as Direct[]).find((b) => b.places.includes(place) && b.from <= day && day <= b.to) : undefined

  useEffect(() => {
    const el = box.current
    if (!el || direct || !useAdsense || !("IntersectionObserver" in window)) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      loadAdsense(client)
      try { ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ||= []).push({}) } catch { /* blocked */ }
    }, { rootMargin: "200px" })
    io.observe(el)
    return () => io.disconnect()
  }, [direct, useAdsense, client])

  const wrap = cn("print:hidden w-full", className)
  const frame = "rounded-2xl border bg-card px-3 pt-2 pb-3"
  const label = <p className="mb-2 text-center font-mono text-[10px] tracking-[.06em] text-muted-foreground">{t("Advertisements", "Quảng cáo")}</p>
  if (direct) {
    return (
      <aside className={wrap} aria-label={t("Advertisements", "Quảng cáo")}>
        <div className={frame}>
          {label}
          <a href={direct.url} target="_blank" rel="sponsored noopener" className="mx-auto block max-w-[970px] overflow-hidden rounded-lg">
            <img src={direct.image} alt={direct.alt ?? direct.name} loading="lazy" className="h-auto w-full" />
          </a>
        </div>
      </aside>
    )
  }
  if (useAdsense) {
    return (
      // Google marks a unit it has no ad for with data-ad-status="unfilled": give the room back.
      <aside className={cn(wrap, "has-[[data-ad-status=unfilled]]:hidden")} aria-label={t("Advertisements", "Quảng cáo")} ref={box}>
        <div className={frame}>
          {label}
          <div className="mx-auto max-w-[970px]">
            {/* colorScheme: a light ad frame on a dark page gets a white backing unless the two match. */}
            <ins className="adsbygoogle" style={{ display: "block", width: "100%", maxWidth: "100%", overflow: "hidden", height: 250, colorScheme: "light" }} data-ad-client={client} data-ad-slot={unit} />
          </div>
        </div>
      </aside>
    )
  }
  return null
}
