// /dat-ve/pay/?code=VNV…&t=…: pay for a hand-drawn set by VietQR, after the brief is sent from
// /dat-ve/. Checks every few seconds until the owner confirms the transfer on /stats/orders/, then
// says what happens next.
// The link itself is the way back to the order. Prerendered empty and noindex; everything happens in
// the browser. Server: worker/commission.js.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowLeftIcon, CheckCircle2Icon, LoaderIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { VietQrBox } from "@/components/site/vietqr-box"
import { COMMISSION } from "@/content/commission"
import { vnd } from "@/content/heritage"
import { commissionStatus, forgetCommission, savedCommission, type CommissionStatus } from "@/lib/commission-api"
import { useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/dat-ve_/pay")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "dat-ve/pay/", noindex: true,
      title: vi ? "Thanh toán đơn đặt vẽ · vnlogos" : "Pay for a commissioned set · vnlogos",
      description: vi ? "Quét VietQR để thanh toán đơn đặt vẽ riêng." : "Scan the VietQR code to pay for a commissioned set.",
    })
  },
  component: Pay,
})

function Steps({ at }: { at: 1 | 2 | 3 }) {
  const t = useT()
  const steps = [t("Brief", "Brief"), t("Transfer", "Chuyển khoản"), t("Rin replies", "Rin trả lời")]
  return (
    <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
      {steps.map((s, i) => (
        <li key={s} className={i + 1 === at ? "font-semibold text-foreground" : i + 1 < at ? "text-muted-foreground" : "text-muted-foreground/60"}>
          <span className="mr-1.5 font-mono">{i + 1 < at ? "✓" : i + 1}</span>{s}
        </li>
      ))}
    </ol>
  )
}

function Pay() {
  const t = useT()
  const [key, setKey] = useState<{ code: string; token: string } | null>(null)
  const [st, setSt] = useState<CommissionStatus | null>(null)
  const [state, setState] = useState<"loading" | "missing" | "ready">("loading")

  // The order from the link, else from this browser.
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const k = q.get("code") && q.get("t") ? { code: q.get("code")!, token: q.get("t")! } : savedCommission()
    if (!k) return setState("missing")
    commissionStatus(k.code, k.token).then(
      (s) => { setKey(k); setSt(s); setState("ready") },
      () => { forgetCommission(); setState("missing") },
    )
  }, [])

  // While unpaid, ask every 4 seconds whether the money came in.
  useEffect(() => {
    if (!key || !st || st.status === "paid") return
    const id = setInterval(async () => {
      const s = await commissionStatus(key.code, key.token).catch(() => null)
      if (s && (s.status !== st.status || s.paid !== st.paid)) setSt(s)
    }, 4000)
    return () => clearInterval(id)
  }, [key, st])

  const pkg = st && COMMISSION.packages.find((p) => p.id === st.package)
  const paid = st?.status === "paid"

  return (
    <main id="main" className="mx-auto max-w-[1180px] border-x px-5 py-12 sm:px-8 lg:px-12">
      <SiteLink to="dat-ve/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeftIcon className="size-4" aria-hidden="true" /> {t("Commission a drawing", "Đặt vẽ riêng")}
      </SiteLink>
      <h1 className="mt-4 text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">
        {paid ? t("Payment received", "Đã nhận thanh toán") : t("Pay for your set", "Thanh toán đơn đặt vẽ")}
      </h1>
      <Steps at={paid ? 3 : 2} />

      {state === "loading" && <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Loading your order…", "Đang tải đơn…")}</p>}
      {state === "missing" && (
        <p className="mt-8 max-w-[34em] text-[14.5px] leading-relaxed text-muted-foreground">
          {t(<>No order here. Open the link you saved, or <SiteLink to="dat-ve/#dat" className="text-foreground underline underline-offset-3">send a brief</SiteLink>.</>,
            <>Không có đơn nào ở đây. Mở link bạn đã lưu, hoặc <SiteLink to="dat-ve/#dat" className="text-foreground underline underline-offset-3">gửi brief mới</SiteLink>.</>)}
        </p>
      )}
      {state === "ready" && st && key && (paid ? (
        <div className="mt-8 grid max-w-[36em] gap-5">
          <p className="flex items-start gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-4 py-3.5 text-[14.5px] leading-relaxed">
            <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
            <span>
              {t(`${vnd(st.paid)} arrived for ${st.code}${pkg ? ` (${pkg.name.en.replace(/^A /, "a ")})` : ""}. Rin reads your brief and replies to your email within ${COMMISSION.reviewDays} working days, to confirm it or ask a question. If it can't be taken on, you get all of it back.`,
                `Đơn ${st.code}${pkg ? ` (${pkg.name.vi.toLowerCase()})` : ""} đã nhận ${vnd(st.paid)}. Rin đọc brief và trả lời qua email của bạn trong ${COMMISSION.reviewDays} ngày làm việc, để chốt hoặc hỏi thêm. Nếu không nhận được, bạn được hoàn lại toàn bộ.`)}
            </span>
          </p>
          {pkg && <p className="text-[13.5px] text-muted-foreground">{t(`The files follow within ${pkg.days} working days of the confirmed brief.`, `File được gửi trong ${pkg.days} ngày làm việc kể từ khi chốt brief.`)}</p>}
          <KeepLink code={key.code} token={key.token} path="dat-ve/pay/"
            note={t("Your order's link, in case you need its code later.", "Link của đơn, phòng khi cần mã đơn về sau.")} />
        </div>
      ) : (
        <VietQrBox o={st} notes={[t("If Rin can't take the brief on, the whole amount is sent back.", "Nếu Rin không nhận brief, toàn bộ số tiền được chuyển trả lại.")]}>
          <KeepLink code={key.code} token={key.token} path="dat-ve/pay/"
            note={t(`Save this link: it brings you back to this order, on this or any other device, if you close the page. ${COMMISSION.buyerMail ? "It also comes in the receipt mailed to you once you've paid." : "No email is sent with it."}`,
              `Lưu link này lại: lỡ đóng trang, nó đưa bạn về đúng đơn này, trên máy này hay máy khác. ${COMMISSION.buyerMail ? "Link cũng có trong email xác nhận gửi bạn khi tiền về." : "Không có email nào gửi kèm link này."}`)} />
        </VietQrBox>
      ))}
    </main>
  )
}
