// Asks before Google AdSense may load. Shown only when AdSense is set up (src/content/ads.json has a
// publisher id and at least one slot id) and the visitor has not chosen yet. The choice is kept in
// local storage under vnlogos:ads-consent ("yes" | "no"); without "yes", AdSlot loads nothing from AdSense.
// AdChoice, on the privacy page, shows the choice and changes it.
import { useEffect, useState } from "react"
import ads from "@/content/ads.json"
import { Button } from "@/components/ui/button"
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

/** The cookies AdSense sets on this domain. */
const AD_COOKIES = ["__gads", "__gpi", "__gpi_opt_out", "__eoi"]

function setConsent(v: "yes" | "no") {
  try { localStorage.setItem(KEY, v) } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT))
  if (v === "yes") return
  for (const name of AD_COOKIES)
    for (const domain of ["", `; domain=${location.hostname}`]) document.cookie = `${name}=; max-age=0; path=/${domain}`
  // A script that already ran keeps running until the page goes.
  if (document.querySelector('script[src*="/adsbygoogle.js"]')) location.reload()
}

/** The choice as it stands, and two buttons to change it. Shown whenever the site has a publisher id. */
export function AdChoice() {
  const t = useT()
  const { consent } = useAdConsent()
  if (!ads.adsense.client) return null
  return (
    <div id="ad-choice" role="group" aria-label={t("Ads and cookies", "Quảng cáo và cookie")} className="my-4 flex scroll-mt-24 flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm print:hidden">
      <span role="status" className="min-w-0 flex-1 basis-60">
        {consent === "yes" ? t("You have allowed Google AdSense banners in this browser.", "Bạn đã cho phép banner Google AdSense trên trình duyệt này.")
          : consent === "no" ? t("You have turned off Google AdSense banners in this browser.", "Bạn đã tắt banner Google AdSense trên trình duyệt này.")
          : t("You have not chosen yet, so no Google AdSense banners load.", "Bạn chưa chọn, nên chưa có banner Google AdSense nào được tải.")}
      </span>
      <span className="flex gap-2">
        <Button type="button" size="lg" variant={consent === "no" ? "default" : "outline"} aria-pressed={consent === "no"} onClick={() => setConsent("no")}>{t("Don't allow", "Không cho phép")}</Button>
        <Button type="button" size="lg" variant={consent === "yes" ? "default" : "outline"} aria-pressed={consent === "yes"} onClick={() => setConsent("yes")}>{t("Allow", "Cho phép")}</Button>
      </span>
    </div>
  )
}

export function AdConsent() {
  const t = useT()
  const { consent, ready } = useAdConsent()
  if (!adsenseOn || !ready || consent) return null
  return (
    <div role="dialog" aria-label={t("Ads and cookies", "Quảng cáo và cookie")} className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-[560px] rounded-xl border bg-background p-4 text-[13px] shadow-lg print:hidden">
      <p className="text-muted-foreground">
        {t("vnlogos is free, and ads help pay for it. Some come from Google AdSense, which may set cookies and use your IP address. Allow them? Without your yes, no Google ads load.",
          "vnlogos miễn phí, và quảng cáo giúp trả chi phí. Một số quảng cáo do Google AdSense phục vụ, có thể đặt cookie và dùng địa chỉ IP của bạn. Cho phép không? Nếu bạn không đồng ý, không có quảng cáo nào của Google được tải.")}{" "}
        <SiteLink to="privacy/#third-parties" className="text-foreground underline underline-offset-3">{t("Details", "Chi tiết")}</SiteLink>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => setConsent("no")} className="h-9 flex-1 rounded-md border px-3 hover:bg-muted">{t("No, thanks", "Không, cảm ơn")}</button>
        <button type="button" onClick={() => setConsent("yes")} className="h-9 flex-1 rounded-md bg-foreground px-3 text-background hover:opacity-90">{t("Allow", "Cho phép")}</button>
      </div>
    </div>
  )
}
