// The transfer step of everything sold by VietQR (sponsor cards, hand-drawn sets, Di sản packs): the QR
// image, the waiting line, the bank details with copy buttons, a few notes, and the order's keep link.
import { CheckIcon, CopyIcon, LoaderIcon } from "lucide-react"
import type { ReactNode } from "react"
import { Ripples } from "@/components/site/heritage-motion"
import { vnd } from "@/content/heritage"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"

export type Transfer = {
  qr: string; amount: number; paid: number; content: string
  bank: { name: string; account: string; holder: string }
}

/** `notes` are the ticked lines under the bank details; `children` go last (the keep link, a start-over button). */
export function VietQrBox({ o, notes, children }: { o: Transfer; notes: ReactNode[]; children?: ReactNode }) {
  const t = useT()
  const rows: [string, string, string?][] = [
    [t("Bank", "Ngân hàng"), o.bank.name],
    [t("Account", "Số tài khoản"), o.bank.account, o.bank.account],
    [t("Name", "Chủ tài khoản"), o.bank.holder],
    [t("Amount", "Số tiền"), vnd(o.amount), String(o.amount)],
    [t("Transfer note", "Nội dung"), o.content, o.content],
  ]
  return (
    <div className="mt-8 grid items-start gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
      <figure className="relative isolate w-[260px] max-w-full">
        {/* While it waits, rings spread from the code, and a line reads it like a bank app would. */}
        <Ripples right="50%" top="130px" />
        <span aria-hidden="true" className="ds-scan" />
        <img src={o.qr} width={260} height={260} alt={t(`VietQR code to pay ${vnd(o.amount)}, note ${o.content}`, `Mã VietQR chuyển ${vnd(o.amount)}, nội dung ${o.content}`)} className="w-full rounded-2xl border bg-white" />
        <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">VietQR · Napas 247</figcaption>
      </figure>
      <div className="grid max-w-[30em] min-w-0 gap-5">
        <p className="flex items-center gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-3.5 py-3 text-[14px]" aria-live="polite">
          <LoaderIcon className="size-4 shrink-0 animate-spin text-gold" aria-hidden="true" />
          {t("Waiting for Rin to confirm your transfer, usually within a few hours (8am–10pm). This page moves on by itself.",
            "Đang chờ Rin xác nhận khoản chuyển, thường trong vài giờ (8h–22h). Trang tự chuyển tiếp khi xong.")}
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
          <li className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{t(`Keep the note exactly “${o.content}” and the full amount in one transfer: it is how Rin matches the payment to your order.`, `Giữ đúng nội dung “${o.content}” và chuyển đủ số tiền một lần: đó là cách Rin nhận ra đơn của bạn.`)}</li>
          {notes.map((n, i) => <li key={i} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{n}</li>)}
        </ul>
        {children}
      </div>
    </div>
  )
}
