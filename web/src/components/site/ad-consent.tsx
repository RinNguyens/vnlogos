// Asks before Google AdSense may load. Shown only when AdSense is set up (src/content/ads.json has a
// publisher id and at least one slot id) and the visitor has not chosen yet. The choice is kept in
// local storage under vnlogos:ads-consent ("yes" | "no"); without "yes", AdSlot loads nothing from Google.
import { useEffect, useState } from "react"
import ads from "@/content/ads.json"
import { SiteLink } from "@/components/site/site-link"
import { useT } from "@/lib/i18n"

const KEY = "vnlogos:ads-consent"
const EVENT = "vnlogos:ads-consent"
export const adsenseOn = Boolean(ads.adsense.client && Object.values(ads.adsense.slots).some(Boolean))

export function readConsent(): "yes" | "no" | null {
  try { const v = localStorage.getItem(KEY); return v === "yes" || v === "no" ? v : null } catch { return null }
}

export function useAdConsent() {
  const [v, setV] = useState<"yes" | "no" | null>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setV(readConsent()); setReady(true)
    const on = () => setV(readConsent())
    window.addEventListener(EVENT, on)
    return () => window.removeEventListener(EVENT, on)
  }, [])
  return { consent: v, ready }
}

export function AdConsent() {
  const t = useT()
  const { consent, ready } = useAdConsent()
  if (!adsenseOn || !ready || consent) return null
  const choose = (v: "yes" | "no") => {
    try { localStorage.setItem(KEY, v) } catch { /* private mode */ }
    window.dispatchEvent(new Event(EVENT))
  }
  return (
    <div role="dialog" aria-label={t("Ads and cookies", "Quảng cáo và cookie")} className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-[560px] rounded-xl border bg-background p-4 text-[13px] shadow-lg print:hidden">
      <p className="text-muted-foreground">
        {t("Some banners come from Google AdSense, which may set cookies and use your IP address. Allow them? Without your yes, nothing loads from Google.",
          "Một số banner do Google AdSense phục vụ, có thể đặt cookie và dùng địa chỉ IP của bạn. Cho phép không? Nếu bạn không đồng ý, không có gì tải từ Google.")}{" "}
        <SiteLink to="privacy/#third-parties" className="text-foreground underline underline-offset-3">{t("Details", "Chi tiết")}</SiteLink>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose("no")} className="h-9 flex-1 rounded-md border px-3 hover:bg-muted">{t("No, thanks", "Không, cảm ơn")}</button>
        <button type="button" onClick={() => choose("yes")} className="h-9 flex-1 rounded-md bg-foreground px-3 text-background hover:opacity-90">{t("Allow", "Cho phép")}</button>
      </div>
    </div>
  )
}
