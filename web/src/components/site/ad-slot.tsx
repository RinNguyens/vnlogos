// A banner slot. In order: a direct banner sold on the site (src/content/ads.json `direct`), else an
// AdSense unit when `adsense.client` and this placement's slot id are set, else a card that sells the
// slot. AdSense is loaded only then, only in the browser, and only once a slot is on screen, so with
// the settings empty nothing from Google is ever requested. Hidden when printing.
import { useEffect, useRef, useState } from "react"
import ads from "@/content/ads.json"
import { useAdConsent } from "@/components/site/ad-consent"
import { SiteLink } from "@/components/site/site-link"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Place = "logo" | "home"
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
  const lang = useLang()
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

  const wrap = cn("print:hidden mx-auto w-full max-w-[970px] px-4 py-3", className)
  if (direct) {
    return (
      <aside className={wrap} aria-label={t("Advertisement", "Quảng cáo")}>
        <a href={direct.url} target="_blank" rel="sponsored noopener" className="block overflow-hidden rounded-lg border">
          <img src={direct.image} alt={direct.alt ?? direct.name} loading="lazy" className="h-auto w-full" />
        </a>
        <p className="mt-1 text-right font-mono text-[10px] text-muted-foreground">{t("Ad", "Quảng cáo")}</p>
      </aside>
    )
  }
  if (useAdsense) {
    return (
      <aside className={wrap} aria-label={t("Advertisement", "Quảng cáo")} ref={box}>
        <ins className="adsbygoogle block" style={{ display: "block", minHeight: 90 }} data-ad-client={client} data-ad-slot={unit} data-ad-format="auto" data-full-width-responsive="true" />
        <p className="mt-1 text-right font-mono text-[10px] text-muted-foreground">{t("Ad", "Quảng cáo")}</p>
      </aside>
    )
  }
  return (
    <aside className={wrap} aria-label={t("Advertisement", "Quảng cáo")}>
      <SiteLink to="sponsor/#card" className="grid h-[90px] place-items-center rounded-lg border border-dashed border-input text-center text-[13px] text-muted-foreground transition-colors hover:border-gold hover:text-foreground">
        <span>{lang === "vi" ? "Banner của bạn ở đây, hiện trên mọi trang logo" : "Your banner here, shown on every logo page"}</span>
      </SiteLink>
    </aside>
  )
}
