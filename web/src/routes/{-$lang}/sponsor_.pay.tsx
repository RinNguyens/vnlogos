// /sponsor/pay/: pay for a sponsor card by VietQR, or on Polar where the Worker has it
// switched on (worker/polar.js). Asks the buyer's name and email, makes an order (a
// payment code and its QR), then sends the buyer to the order page (/order/), which shows the QR, checks
// every few seconds until the owner confirms the transfer on /stats/orders/, and leads on to
// /sponsor/done/ to set the card up. An order this browser made before opens its order page, or its
// card once paid. Prerendered empty; everything happens in the browser. Server: worker/sponsor.js.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowRightIcon, GiftIcon, LoaderIcon, SparklesIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { CARD, PAGE, PILL_INK, PageTop, TRAY } from "@/components/site/page-kit"
import { ALERT, BackPill, Steps } from "@/components/site/sponsor-steps"
import { BuyerFields, NO_BUYER, buyerProblem, useBuyerMessage, type Buyer } from "@/components/site/buyer-fields"
import { PayMethodNote, PayMethodPicker, usePayMethod, usePolar, type PayMethod } from "@/components/site/pay-method"
import { usePromo } from "@/components/site/sponsor-card"
import { useGifts } from "@/lib/gifts"
import { Input } from "@/components/ui/input"
import { SPONSOR, priceIn, promoDate } from "@/content/sponsor"
import { vnd } from "@/content/heritage"
import { REPO } from "@/lib/data"
import { href, useLang, useT } from "@/lib/i18n"
import { goToPolar } from "@/lib/order-api"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"
import { ApiError, createOrder, forgetOrder, orderStatus, saveOrder, savedOrder } from "@/lib/sponsor-api"

export const Route = createFileRoute("/{-$lang}/sponsor_/pay")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "sponsor/pay/", noindex: true,
      title: vi ? "Thanh toán thẻ tài trợ · vnlogos" : "Pay for a sponsor card · vnlogos",
      description: vi ? "Chọn cách thanh toán thẻ tài trợ vnlogos." : "Choose how to pay for a vnlogos sponsor card.",
    })
  },
  component: Pay,
})

function Pay() {
  const t = useT()
  const lang = useLang()
  const navigate = useNavigate()
  const promo = usePromo()
  const gifts = useGifts()
  const { card } = SPONSOR
  const [code, setCode] = useState("")
  const [who, setWho] = useState<Buyer>(NO_BUYER)
  const [badField, setBadField] = useState<"name" | "email" | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const buyerMessage = useBuyerMessage()
  const polar = usePolar("sponsor")
  const [method, setMethod] = usePayMethod(polar)

  const done = (o: { code: string; token: string }) =>
    navigate({ to: href(lang, "sponsor/done/") as never, search: { code: o.code, t: o.token } as never })
  // The QR, the bank details and the wait for Rin's confirmation live on the order page.
  const toOrder = (o: { code: string; token: string }, pay?: PayMethod) =>
    navigate({ to: href(lang, "order/") as never, search: { code: o.code, t: o.token, ...(pay ? { pay } : {}) } as never, replace: true })

  // Pick up an order from an earlier visit, and the code from ?promo= or the running offer. A link with
  // another code than that order's (a gift just opened) starts a new one instead.
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("promo")
    if (q) setCode(q.toUpperCase())
    else if (promo) setCode(promo.code)
    const s = savedOrder()
    if (!s) return
    orderStatus(s.code, s.token).then(
      (st) => { if (!q || q.toUpperCase() === st.promo) (st.status === "paid" ? done : toOrder)(s) },
      () => forgetOrder(),
    )
    // Once, on arrival: later changes to the promo code must not restart it.
  }, [])

  // The running gift's code goes in by itself, unless another one is there.
  useEffect(() => { if (gifts.length) setCode((c) => c || gifts[0].code) }, [gifts])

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
      // Without a checkout to go to, the order page has the button to try again, and the QR.
      if (method === "polar") await goToPolar(o.code, o.token).catch(() => toOrder(o, method))
      else toOrder(o, method)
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
  const gift = gifts.find((g) => g.code === code.trim().toUpperCase())
  const length = withCode && promo ? t(`${promo.months} months`, `${promo.months} tháng`) : t(`${gift?.days ?? card.days} days`, `${gift?.days ?? card.days} ngày`)

  return (
    <main id="main" className={cn(PAGE, "min-h-[70vh]")}>
      <BackPill to="sponsor/#card">{t("Sponsor card", "Thẻ tài trợ")}</BackPill>
      <PageTop className="pt-5" title={t("Pay for a sponsor card", "Thanh toán thẻ tài trợ")} />
      <Steps at={1} />

      <form onSubmit={start} className={cn(TRAY, "mt-[26px] grid gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]")}>
        <div className={cn(CARD, "grid content-start gap-6 p-6 sm:p-7")}>
          <div>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-[40px] leading-none font-bold tracking-tight">{priceIn(lang, gift ?? card)}</span>
              {gift && <s className="text-sm text-muted-foreground">{priceIn(lang, card)}</s>}
              <span className="text-sm text-muted-foreground">/ {length}</span>
            </div>
            {/* A Vietnamese bank app sends đồng, whatever the language. */}
            {lang !== "vi" && method === "qr" && <p className="mt-2 text-[13px] text-muted-foreground">{t(`${vnd((gift ?? card).vnd)} by bank QR`, `${vnd((gift ?? card).vnd)} khi quét mã QR`)}</p>}
          </div>
          <label className="grid gap-1.5">
            <span className="text-[13.5px] font-semibold">{t("Offer code (optional)", "Mã ưu đãi (nếu có)")}</span>
            <Input value={code} placeholder={t("Type it here if you have one", "Nhập mã nếu bạn có")} onChange={(e) => setCode(e.target.value.toUpperCase())} autoCapitalize="characters" spellCheck={false} className="h-11 font-mono tracking-wider" />
            {withCode && promo && (
              <span className="mt-1 inline-flex items-start gap-1.5 text-[13.5px] leading-5">
                <SparklesIcon className="mt-[3px] size-3.5 shrink-0" aria-hidden="true" />
                {t(`Launch offer: ${promo.months} months for one payment, until ${promoDate(promo.to, false)}.`, `Ưu đãi ra mắt: trả một lần, thẻ ở ${promo.months} tháng, đến hết ${promoDate(promo.to, true)}.`)}
              </span>
            )}
            {gift && (
              <span className="mt-1 inline-flex items-start gap-1.5 text-[13.5px] leading-5">
                <GiftIcon className="mt-[3px] size-3.5 shrink-0" aria-hidden="true" />
                {t(`Your gift: ${gift.off}% off, ${gift.days} days, until ${promoDate(gift.to, false)}.`, `Quà của bạn: giảm ${gift.off}%, thẻ hiện ${gift.days} ngày, đến hết ${promoDate(gift.to, true)}.`)}
              </span>
            )}
          </label>
        </div>
        <div className={cn(CARD, "grid content-start gap-5 p-6 sm:p-7")}>
          <BuyerFields id="sp" value={who} onChange={(b) => { setWho(b); setBadField(null); setError("") }} invalid={badField} />
          <PayMethodPicker value={method} onChange={(m) => { setMethod(m); setError("") }} polar={polar} />
          <PayMethodNote method={method} />
          {error && <p id="sp-err" role="alert" className={ALERT}>{error}{error.includes("GitHub") && <> <a className="underline" href={`${REPO}/issues/new?title=${encodeURIComponent("Sponsor card waitlist")}`}>GitHub</a></>}</p>}
          <button disabled={busy} className={PILL_INK}>
            {busy ? <LoaderIcon className="size-4 animate-spin" aria-hidden="true" /> : null}
            {method === "polar" ? t("Continue to Polar", "Tiếp tục với Polar") : t("Show the QR code", "Hiện mã QR")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </main>
  )
}
