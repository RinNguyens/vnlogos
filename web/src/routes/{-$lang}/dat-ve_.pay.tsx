// /dat-ve/pay/?code=VNV…&t=…: pay for a hand-drawn set by VietQR, after the brief is sent from
// /dat-ve/. Checks every few seconds until SePay reports the transfer, then says what happens next.
// The link itself is the way back to the order. Prerendered empty and noindex; everything happens in
// the browser. Server: worker/commission.js.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowLeftIcon, CheckCircle2Icon, CheckIcon, CopyIcon, LoaderIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { COMMISSION } from "@/content/commission"
import { vnd } from "@/content/heritage"
import { copyText } from "@/lib/actions"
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
        <QrBox st={st} keyed={key} />
      ))}
    </main>
  )
}

function QrBox({ st, keyed }: { st: CommissionStatus; keyed: { code: string; token: string } }) {
  const t = useT()
  const rows: [string, string, string?][] = [
    [t("Bank", "Ngân hàng"), st.bank.name],
    [t("Account", "Số tài khoản"), st.bank.account, st.bank.account],
    [t("Name", "Chủ tài khoản"), st.bank.holder],
    [t("Amount", "Số tiền"), vnd(st.amount), String(st.amount)],
    [t("Transfer note", "Nội dung"), st.content, st.content],
  ]
  return (
    <div className="mt-8 grid items-start gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
      <figure className="w-[260px] max-w-full">
        <img src={st.qr} width={260} height={260} alt={t(`VietQR code to pay ${vnd(st.amount)}, note ${st.content}`, `Mã VietQR chuyển ${vnd(st.amount)}, nội dung ${st.content}`)} className="w-full rounded-2xl border bg-white" />
        <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">VietQR · Napas 247 · SePay</figcaption>
      </figure>
      <div className="grid max-w-[30em] min-w-0 gap-5">
        <p className="flex items-center gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-3.5 py-3 text-[14px]" aria-live="polite">
          <LoaderIcon className="size-4 shrink-0 animate-spin text-gold" aria-hidden="true" />
          {st.paid > 0
            ? t(`Received ${vnd(st.paid)} of ${vnd(st.amount)}. Send the rest with the same note.`, `Đã nhận ${vnd(st.paid)} trên ${vnd(st.amount)}. Chuyển phần còn lại với cùng nội dung.`)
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
          <li className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{t(`Keep the note exactly “${st.content}”: it is how the payment finds your order.`, `Giữ đúng nội dung “${st.content}”: đó là cách hệ thống nhận ra đơn của bạn.`)}</li>
          <li className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{t("If Rin can't take the brief on, the whole amount is sent back.", "Nếu Rin không nhận brief, toàn bộ số tiền được chuyển trả lại.")}</li>
        </ul>
        <KeepLink code={keyed.code} token={keyed.token} path="dat-ve/pay/"
          note={t(`Save this link: it brings you back to this order, on this or any other device, if you close the page. ${COMMISSION.buyerMail ? "It also comes in the receipt mailed to you once you've paid." : "No email is sent with it."}`,
            `Lưu link này lại: lỡ đóng trang, nó đưa bạn về đúng đơn này, trên máy này hay máy khác. ${COMMISSION.buyerMail ? "Link cũng có trong email xác nhận gửi bạn khi tiền về." : "Không có email nào gửi kèm link này."}`)} />
      </div>
    </div>
  )
}
