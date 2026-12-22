// /commission/pay/?code=VNV…&t=…: where an order for a hand-drawn set used to be paid. The order page
// (/order/, web/src/routes/{-$lang}/order.tsx) does that now, for every kind of order; this page sends
// links saved before it there, and with no link, this browser's last order. Prerendered empty and noindex.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowLeftIcon, LoaderIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { savedCommission } from "@/lib/commission-api"
import { href, useLang, useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"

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
    <main id="main" className="frame mx-auto max-w-frame border-x px-5 py-12 sm:px-8 lg:px-12">
      <SiteLink to="commission/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeftIcon className="size-4" aria-hidden="true" /> {t("Commission a drawing", "Đặt vẽ riêng")}
      </SiteLink>
      <h1 className="mt-10 text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">{t("Your order", "Đơn của bạn")}</h1>
      {missing ? (
        <p className="mt-3 max-w-[34em] text-[14.5px] leading-relaxed text-muted-foreground">
          {t(<>No order here. Open the link you saved, or <SiteLink to="commission/#order" className="text-foreground underline underline-offset-3">send a brief</SiteLink>.</>,
            <>Không có đơn nào ở đây. Mở link bạn đã lưu, hoặc <SiteLink to="commission/#order" className="text-foreground underline underline-offset-3">gửi brief mới</SiteLink>.</>)}
        </p>
      ) : (
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Opening your order…", "Đang mở đơn…")}</p>
      )}
    </main>
  )
}
