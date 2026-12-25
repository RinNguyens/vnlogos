// /commission/pay/?code=VNV…&t=…: where an order for a hand-drawn set used to be paid. The order page
// (/order/, web/src/routes/{-$lang}/order.tsx) does that now, for every kind of order; this page sends
// links saved before it there, and with no link, this browser's last order. Prerendered empty and noindex.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowLeftIcon, LoaderIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { CARD_SM, PAGE, PILL, PageTop, TRAY_SM } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { savedCommission } from "@/lib/commission-api"
import { href, useLang, useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/commission_/pay")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "commission/pay/", noindex: true,
      title: vi ? "Thanh toán đơn đặt vẽ · vnlogos" : "Pay for a commissioned set · vnlogos",
      description: vi ? "Quét VietQR để thanh toán đơn đặt vẽ riêng." : "Scan the VietQR code to pay for a commissioned set.",
    })
  },
  component: Pay,
})

function Pay() {
  const t = useT()
  const lang = useLang()
  const navigate = useNavigate()
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const k = q.get("code") && q.get("t") ? { code: q.get("code")!, token: q.get("t")! } : savedCommission()
    if (!k) return setMissing(true)
    navigate({ to: href(lang, "order/") as never, search: { code: k.code, t: k.token } as never, replace: true })
  }, [])

  return (
    <main id="main" className={PAGE}>
      <PageTop title={t("Your order", "Đơn của bạn")} actions={
        <SiteLink to="commission/" className={PILL}><ArrowLeftIcon aria-hidden="true" /> {t("Commission a drawing", "Đặt vẽ riêng")}</SiteLink>
      } />
      <div className={cn(TRAY_SM, "mt-9")}>
      {missing ? (
        <p className={cn(CARD_SM, "p-6 text-[15px] leading-6 text-muted-foreground")}>
          {t(<>No order here. Open the link you saved, or <SiteLink to="commission/#order" className="text-foreground underline underline-offset-3">send a brief</SiteLink>.</>,
            <>Không có đơn nào ở đây. Mở link bạn đã lưu, hoặc <SiteLink to="commission/#order" className="text-foreground underline underline-offset-3">gửi brief mới</SiteLink>.</>)}
        </p>
      ) : (
        <p className={cn(CARD_SM, "flex items-center gap-2 p-6 text-[15px] leading-6 text-muted-foreground")}><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Opening your order…", "Đang mở đơn…")}</p>
      )}
      </div>
    </main>
  )
}
