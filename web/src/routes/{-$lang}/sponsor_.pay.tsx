// /sponsor/pay/: pay for a sponsor card by VietQR. Makes an order (a payment code and its QR), then
// checks every few seconds until SePay reports the transfer, and moves on to /sponsor/done/ to set
// the card up. Prerendered empty; everything happens in the browser. Server: worker/sponsor.js.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, CopyIcon, LoaderIcon, SparklesIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { Steps } from "@/components/site/sponsor-steps"
import { usePromo } from "@/components/site/sponsor-card"
import { Input } from "@/components/ui/input"
import { SPONSOR, promoDate } from "@/content/sponsor"
import { vnd } from "@/content/heritage"
import { copyText } from "@/lib/actions"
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
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order])

  async function start(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError("")
    try {
      const o = await createOrder(code.trim(), lang)
      saveOrder(o.code, o.token)
      setOrder(o)
    } catch (err) {
      const c = err instanceof ApiError ? err.code : "server"
      setError(
        c === "full" ? t(`All ${card.slots} slots are taken right now. Ask on GitHub to be next.`, `${card.slots} chỗ đều đã có người. Hỏi trên GitHub để được báo khi có chỗ.`)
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
          <p className="text-[13.5px] leading-relaxed text-muted-foreground">
            {t("You get a VietQR code with the amount and a payment code filled in. Scan it with any Vietnamese bank app; this page moves on by itself once the money arrives, usually within a minute.",
              "Bạn nhận một mã VietQR đã điền sẵn số tiền và mã thanh toán. Quét bằng app ngân hàng nào cũng được; trang tự chuyển tiếp khi tiền về, thường trong vòng một phút.")}
          </p>
          {error && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{error}{error.includes("GitHub") && <> <a className="underline" href={`${REPO}/issues/new?title=${encodeURIComponent("Sponsor card waitlist")}`}>GitHub</a></>}</p>}
          <button disabled={busy} className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
            {busy ? <LoaderIcon className="size-4 animate-spin" aria-hidden="true" /> : null}
            {t("Get the payment code", "Lấy mã thanh toán")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
        </form>
      ) : (
        <QrBox order={order} onCancel={() => { forgetOrder(); setOrder(null) }} />
      )}
    </main>
  )
}

function QrBox({ order, onCancel }: { order: Order; onCancel: () => void }) {
  const t = useT()
  const rows: [string, string, string?][] = [
    [t("Bank", "Ngân hàng"), order.bank.name],
    [t("Account", "Số tài khoản"), order.bank.account, order.bank.account],
    [t("Name", "Chủ tài khoản"), order.bank.holder],
    [t("Amount", "Số tiền"), vnd(order.amount), String(order.amount)],
    [t("Transfer note", "Nội dung"), order.content, order.content],
  ]
  return (
    <div className="mt-8 grid items-start gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
      <figure className="w-[260px] max-w-full">
        <img src={order.qr} width={260} height={260} alt={t(`VietQR code to pay ${vnd(order.amount)}, note ${order.content}`, `Mã VietQR chuyển ${vnd(order.amount)}, nội dung ${order.content}`)} className="w-full rounded-2xl border bg-white" />
        <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">VietQR · Napas 247 · SePay</figcaption>
      </figure>
      <div className="grid max-w-[30em] gap-5">
        <p className="flex items-center gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-3.5 py-3 text-[14px]" aria-live="polite">
          <LoaderIcon className="size-4 shrink-0 animate-spin text-gold" aria-hidden="true" />
          {order.paid > 0
            ? t(`Received ${vnd(order.paid)} of ${vnd(order.amount)}. Send the rest with the same note.`, `Đã nhận ${vnd(order.paid)} trên ${vnd(order.amount)}. Chuyển phần còn lại với cùng nội dung.`)
            : t("Waiting for your transfer. Keep this page open.", "Đang chờ tiền về. Cứ để trang này mở.")}
        </p>
        <dl className="grid gap-px overflow-hidden rounded-xl border bg-border">
          {rows.map(([k, v, copy]) => (
            <div key={k} className="flex items-center justify-between gap-3 bg-card px-4 py-2.5">
              <dt className="text-[13px] text-muted-foreground">{k}</dt>
              <dd className="flex items-center gap-2 font-mono text-[14px] font-semibold">
                {v}
                {copy && (
                  <button type="button" onClick={() => copyText(copy, t("Copied", "Đã chép"), t("Couldn't copy", "Không chép được"))} aria-label={t(`Copy ${k}`, `Chép ${k}`)} className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                    <CopyIcon className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="grid gap-2 text-[13.5px] text-muted-foreground">
          <li className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{t(`Keep the note exactly “${order.content}”: it is how the payment finds your order.`, `Giữ đúng nội dung “${order.content}”: đó là cách hệ thống nhận ra đơn của bạn.`)}</li>
          <li className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{t(`Your card runs ${order.days} days from the day it goes up.`, `Thẻ chạy ${order.days} ngày, tính từ ngày lên.`)}</li>
        </ul>
        <KeepLink code={order.code} token={order.token}
          note={t("Save this link: once the transfer is in, it opens your card, from this or any other device. It's also the way back if you close this page. No email is sent with it.",
            "Lưu link này lại: khi tiền về, nó mở trang thẻ của bạn, trên máy này hay máy khác. Lỡ đóng trang này thì đây cũng là đường quay lại. Không có email nào gửi kèm link này.")} />
        <button type="button" onClick={onCancel} className="justify-self-start text-[13px] text-muted-foreground underline underline-offset-2 hover:text-foreground">
          {t("Start over with a new code", "Làm lại với mã mới")}
        </button>
      </div>
    </div>
  )
}

