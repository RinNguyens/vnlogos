// /sponsor/pay/: pay for a sponsor card by VietQR. Asks the buyer's name and email, makes an order (a
// payment code and its QR), then checks every few seconds until the owner confirms the transfer on
// /stats/orders/, and moves on to /sponsor/done/ to set the card up. Prerendered empty; everything happens in the browser. Server: worker/sponsor.js.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowLeftIcon, ArrowRightIcon, LoaderIcon, SparklesIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { Steps } from "@/components/site/sponsor-steps"
import { BuyerFields, NO_BUYER, buyerProblem, useBuyerMessage, type Buyer } from "@/components/site/buyer-fields"
import { usePromo } from "@/components/site/sponsor-card"
import { VietQrBox } from "@/components/site/vietqr-box"
import { Input } from "@/components/ui/input"
import { SPONSOR, promoDate } from "@/content/sponsor"
import { vnd } from "@/content/heritage"
import { REPO } from "@/lib/data"
import { href, useLang, useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { ApiError, createOrder, forgetOrder, orderStatus, saveOrder, savedOrder, type Order } from "@/lib/sponsor-api"

export const Route = createFileRoute("/{-$lang}/sponsor_/pay")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "sponsor/pay/", noindex: true,
      title: vi ? "Thanh toán thẻ tài trợ · vnlogos" : "Pay for a sponsor card · vnlogos",
      description: vi ? "Quét VietQR để thanh toán thẻ tài trợ vnlogos." : "Scan the VietQR code to pay for a vnlogos sponsor card.",
    })
  },
  component: Pay,
})

function Pay() {
  const t = useT()
  const lang = useLang()
  const navigate = useNavigate()
  const promo = usePromo()
  const { card } = SPONSOR
  const [code, setCode] = useState("")
  const [order, setOrder] = useState<Order | null>(null)
  const [who, setWho] = useState<Buyer>(NO_BUYER)
  const [badField, setBadField] = useState<"name" | "email" | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const buyerMessage = useBuyerMessage()

  const done = (o: { code: string; token: string }) =>
    navigate({ to: href(lang, "sponsor/done/") as never, search: { code: o.code, t: o.token } as never })

  // Pick up an order from an earlier visit, and the code from ?promo= or the running offer.
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("promo")
    if (q) setCode(q.toUpperCase())
    else if (promo) setCode(promo.code)
    const s = savedOrder()
    if (!s) return
    orderStatus(s.code, s.token).then(
      (st) => (st.status === "paid" ? done(s) : setOrder({ ...st, token: s.token })),
      () => forgetOrder(),
    )
    // Once, on arrival: later changes to the promo code must not restart it.
  }, [])

  // While the QR is up, ask the server every 4 seconds whether the money came in.
  useEffect(() => {
    if (!order || order.status === "paid") return
    const id = setInterval(async () => {
      const st = await orderStatus(order.code, order.token).catch(() => null)
      if (!st) return
      if (st.status === "paid") return done(order)
      if (st.paid !== order.paid) setOrder({ ...order, paid: st.paid })
    }, 4000)
    return () => clearInterval(id)
  }, [order])

  async function start(e: React.FormEvent) {
    e.preventDefault()
    const bad = buyerProblem(who)
    setBadField(bad)
    if (bad) { setError(buyerMessage(bad)); document.getElementById(`sp-${bad}`)?.focus(); return }
    setBusy(true)
    setError("")
    try {
      const o = await createOrder(code.trim(), lang, who)
      saveOrder(o.code, o.token)
      setOrder(o)
    } catch (err) {
      const c = err instanceof ApiError ? err.code : "server"
      if (c === "name" || c === "email") setBadField(c)
      setError(
        c === "name" || c === "email" ? buyerMessage(c)
        : c === "full" ? t(`All ${card.slots} slots are taken right now. Ask on GitHub to be next.`, `${card.slots} chỗ đều đã có người. Hỏi trên GitHub để được báo khi có chỗ.`)
        : c === "promo" ? t("That code isn't valid (or the offer has ended).", "Mã này không đúng, hoặc ưu đãi đã hết.")
        : c === "network" ? t("Can't reach the server. Check your connection.", "Không kết nối được máy chủ. Kiểm tra mạng.")
        : t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."),
      )
    } finally {
      setBusy(false)
    }
  }

  const withCode = Boolean(promo && code.trim().toUpperCase() === promo.code)
  const length = withCode && promo ? t(`${promo.months} months`, `${promo.months} tháng`) : t(`${card.days} days`, `${card.days} ngày`)

  return (
    <main id="main" className="mx-auto max-w-[1180px] border-x px-5 py-12 sm:px-8 lg:px-12">
      <SiteLink to="sponsor/#the-tai-tro" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeftIcon className="size-4" aria-hidden="true" /> {t("Sponsor card", "Thẻ tài trợ")}
      </SiteLink>
      <h1 className="mt-4 text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">{t("Pay for a sponsor card", "Thanh toán thẻ tài trợ")}</h1>
      <Steps at={order ? 2 : 1} />

      {!order ? (
        <form onSubmit={start} className="mt-8 grid max-w-[34em] gap-5 rounded-2xl border bg-card p-6">
          <div className="flex items-baseline gap-2">
            <span className="text-[34px] leading-none font-bold tracking-tight">{vnd(card.vnd)}</span>
            <span className="text-sm text-muted-foreground">/ {length}</span>
          </div>
          <label className="grid gap-1.5">
            <span className="text-[13.5px] font-medium">{t("Offer code (optional)", "Mã ưu đãi (nếu có)")}</span>
            <Input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} autoCapitalize="characters" spellCheck={false} className="h-10 font-mono tracking-wider" />
            {withCode && promo && (
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-gold">
                <SparklesIcon className="size-3.5" aria-hidden="true" />
                {t(`Launch offer: ${promo.months} months for one payment, until ${promoDate(promo.to, false)}.`, `Ưu đãi ra mắt: trả một lần, thẻ ở ${promo.months} tháng, đến hết ${promoDate(promo.to, true)}.`)}
              </span>
            )}
          </label>
          <BuyerFields id="sp" value={who} onChange={(b) => { setWho(b); setBadField(null); setError("") }} invalid={badField} />
          <p className="text-[13.5px] leading-relaxed text-muted-foreground">
            {t("You get a VietQR code with the amount and a payment code filled in. Scan it with any Vietnamese bank app. Rin checks the account and confirms by hand, usually within a few hours (8am–10pm, Vietnam time); this page moves on by itself once it's confirmed.",
              "Bạn nhận một mã VietQR đã điền sẵn số tiền và mã thanh toán. Quét bằng app ngân hàng nào cũng được. Rin kiểm tra tài khoản và xác nhận bằng tay, thường trong vài giờ (8h–22h); trang tự chuyển tiếp khi xác nhận xong.")}
          </p>
          {error && <p id="sp-err" role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{error}{error.includes("GitHub") && <> <a className="underline" href={`${REPO}/issues/new?title=${encodeURIComponent("Sponsor card waitlist")}`}>GitHub</a></>}</p>}
          <button disabled={busy} className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
            {busy ? <LoaderIcon className="size-4 animate-spin" aria-hidden="true" /> : null}
            {t("Get the payment code", "Lấy mã thanh toán")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
        </form>
      ) : (
        <VietQrBox o={order} notes={[t(`Your card runs ${order.days} days from the day it goes up.`, `Thẻ chạy ${order.days} ngày, tính từ ngày lên.`)]}>
          <KeepLink code={order.code} token={order.token}
            note={t("Save this link: once the transfer is confirmed, it opens your card, from this or any other device. It's also the way back if you close this page. No email is sent with it.",
              "Lưu link này lại: khi tiền được xác nhận, nó mở trang thẻ của bạn, trên máy này hay máy khác. Lỡ đóng trang này thì đây cũng là đường quay lại. Không có email nào gửi kèm link này.")} />
          <button type="button" onClick={() => { forgetOrder(); setOrder(null) }} className="justify-self-start text-[13px] text-muted-foreground underline underline-offset-2 hover:text-foreground">
            {t("Start over with a new code", "Làm lại với mã mới")}
          </button>
        </VietQrBox>
      )}
    </main>
  )
}
