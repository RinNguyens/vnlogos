// The transfer step of everything sold by VietQR (sponsor cards, hand-drawn sets, Di sản packs): the QR
// image, the waiting line, the bank details with copy buttons, a few notes, and the order's keep link.
import { CheckIcon, CopyIcon, LoaderIcon } from "lucide-react"
import type { ReactNode } from "react"
import { Ripples } from "@/components/site/heritage-motion"
import { FOCUS } from "@/components/site/page-kit"
import { NOTICE } from "@/components/site/sponsor-steps"
import { vnd } from "@/content/heritage"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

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
    <div className="mt-6 grid items-start gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-7">
      <figure className="relative isolate w-[260px] max-w-full max-md:mx-auto">
        {/* While it waits, rings spread from the code, and a line reads it like a bank app would. */}
        <Ripples right="50%" top="130px" />
        <div className="relative rounded-[24px] bg-well p-3">
          <span aria-hidden="true" className="ds-scan" />
          <img src={o.qr} width={260} height={260} alt={t(`VietQR code to pay ${vnd(o.amount)}, note ${o.content}`, `Mã VietQR chuyển ${vnd(o.amount)}, nội dung ${o.content}`)} className="w-full rounded-[14px] bg-white" />
        </div>
        <figcaption className="mt-2.5 text-center text-[12.5px] text-muted-foreground">VietQR · Napas 247</figcaption>
      </figure>
      <div className="grid min-w-0 gap-5">
        <p className={NOTICE} aria-live="polite">
          <LoaderIcon className="mt-1 size-4 shrink-0 animate-spin" aria-hidden="true" />
          {t("Waiting for Rin to confirm your transfer, usually within a few hours (8am–10pm). This page moves on by itself.",
            "Đang chờ Rin xác nhận khoản chuyển, thường trong vài giờ (8h–22h). Trang tự chuyển tiếp khi xong.")}
        </p>
        <dl className="grid rounded-[19px] bg-well px-4 py-1.5">
          {rows.map(([k, v, copy]) => (
            <div key={k} className="flex items-center min-h-11 justify-between gap-3 py-1">
              <dt className="shrink-0 text-[13px] text-muted-foreground">{k}</dt>
              <dd className="flex min-w-0 items-center gap-2 text-right text-[14.5px] font-semibold tabular-nums">
                {v}
                {copy && (
                  <button type="button" onClick={() => copyText(copy, t("Copied", "Đã chép"), t("Couldn't copy", "Không chép được"))} aria-label={t(`Copy ${k}`, `Chép ${k}`)} className={cn("-mr-2 grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground", FOCUS)}>
                    <CopyIcon className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="grid gap-2 text-[13.5px] text-muted-foreground">
          <li className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />{t(`Keep the note exactly “${o.content}” and the full amount in one transfer: it is how Rin matches the payment to your order.`, `Giữ đúng nội dung “${o.content}” và chuyển đủ số tiền một lần: đó là cách Rin nhận ra đơn của bạn.`)}</li>
          {notes.map((n, i) => <li key={i} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />{n}</li>)}
        </ul>
        {children}
      </div>
    </div>
  )
}
