// Everything about one order on /stats/orders/: what to match in the bank app, who bought it, what they
// bought, how it went, and the two things the owner can do to an unpaid one.
import type { ReactNode } from "react"
import { CheckIcon, CopyIcon, ExternalLinkIcon, MailIcon, Trash2Icon } from "lucide-react"
import { cn } from "@/lib/utils"
import { FOCUS, PILL, PILL_INK, WELL } from "@/components/site/page-kit"
import { copyText } from "@/lib/actions"
import { buyerOf, CARD_STATUS, dmy, dayOf, full, VIA, vnd, whatOf, type Act, type Bank, type Order } from "@/components/stats/order"

export function Status({ o, className }: { o: Order; className?: string }) {
  return o.status === "pending"
    ? <span className={cn("inline-flex h-6 flex-none items-center rounded-full bg-primary px-2.5 text-[12px] font-semibold whitespace-nowrap text-primary-foreground", className)}>Chờ tiền</span>
    : <span className={cn("inline-flex h-6 flex-none items-center gap-1 rounded-full bg-well px-2.5 text-[12px] font-semibold whitespace-nowrap", className)}><CheckIcon className="size-3" />{o.via ? VIA[o.via] : "Đã trả"}</span>
}

const Copy = ({ text, label }: { text: string; label: string }) => (
  <button type="button" aria-label={`Copy ${label}`} title={`Copy ${label}`} onClick={() => copyText(text, `Đã copy ${label}`, "Không copy được, bạn bôi đen rồi copy nhé")}
    className={cn("-my-2 inline-flex size-10 flex-none items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [&_svg]:size-4", FOCUS)}><CopyIcon /></button>
)

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t pt-5"><h3 className="mb-2 text-[13.5px] font-semibold text-muted-foreground">{title}</h3>{children}</section>
)
const Line = ({ k, children }: { k: string; children: ReactNode }) => (
  <div className="flex items-start justify-between gap-5 py-1.5 text-[14.5px] leading-[21px]"><dt className="flex-none text-muted-foreground">{k}</dt><dd className="min-w-0 text-right font-semibold break-words tabular-nums">{children}</dd></div>
)

/** What happened to the order, oldest first; what has not happened yet is hollow. */
function steps(o: Order): { at: string; text: string; done: boolean }[] {
  const list = [{ at: full(o.created), text: "Khách tạo đơn", done: true }]
  if (o.status === "pending") {
    list.push({ at: "", text: "Chờ tiền về", done: false })
    if (o.promoUntil) list.push({ at: full(o.promoUntil), text: `${o.lapsed || o.ended ? "Đã hết" : "Hết"} hạn giữ ưu đãi ${o.promo}`, done: Boolean(o.lapsed || o.ended) })
  } else list.push({ at: o.paid_at ? full(o.paid_at) : "", text: o.via === "polar" ? "Polar thu tiền, đơn tự xác nhận" : "Bạn xác nhận đã nhận chuyển khoản", done: true })
  if (o.card?.from) list.push({ at: dmy(o.card.from), text: "Thẻ lên site", done: true })
  if (o.card?.to) list.push({ at: dmy(o.card.to), text: "Thẻ hết hạn", done: o.card.to < dayOf(Date.now()) })
  return list
}

export function OrderDetail({ o, bank, onAct }: { o: Order; bank: Bank; onAct: (a: Act, list: Order[]) => void }) {
  const pending = o.status === "pending"
  return (
    <article className="grid gap-5 p-5 sm:p-6" aria-label={`Đơn ${o.code}`}>
      <header>
        <div className="flex flex-wrap items-center gap-2 pr-10 lg:pr-0">
          <h2 className="font-mono text-[17px] font-bold">{o.code}</h2><Copy text={o.code} label="mã đơn" /><Status o={o} className="lg:ml-auto" />
        </div>
        <p className="mt-3 text-[38px] leading-none font-bold tracking-[-1.5px] tabular-nums">{vnd(o.amount)}</p>
        <p className="mt-2.5 text-[15px] leading-[22px] text-pretty text-muted-foreground">{whatOf(o)}</p>
      </header>

      {pending && (
        <>
          <div className={cn(WELL, "px-4 py-3")}>
            <h3 className="text-[14.5px] font-bold">Tìm trong app ngân hàng</h3>
            <dl className="mt-1">
              <Line k="Nội dung"><span className="inline-flex items-center gap-1 font-mono">{o.code}<Copy text={o.code} label="nội dung chuyển khoản" /></span></Line>
              <Line k="Số tiền"><span className="inline-flex items-center gap-1">{vnd(o.amount)}<Copy text={String(o.amount)} label="số tiền" /></span></Line>
              <Line k="Về tài khoản">{bank.name} {bank.account}</Line>
            </dl>
          </div>
          <div className="flex gap-2">
            <button type="button" className={cn(PILL_INK, "flex-1")} onClick={() => onAct("paid", [o])}><CheckIcon />Đã nhận tiền</button>
            <button type="button" className={PILL} onClick={() => onAct("delete", [o])}><Trash2Icon />Xoá đơn</button>
          </div>
        </>
      )}

      <Part title="Người mua">
        <dl>
          <Line k="Tên">{buyerOf(o)}</Line>
          <Line k="Email">{o.email ? <span className="inline-flex max-w-full items-center gap-1"><span className="min-w-0 break-all">{o.email}</span><Copy text={o.email} label="email" /></span> : "Không có"}</Line>
          <Line k="Tài khoản">{o.account ? "Mua khi đã đăng nhập" : "Khách vãng lai"}</Line>
          <Line k="Ngôn ngữ">{o.lang === "en" ? "Tiếng Anh" : "Tiếng Việt"}</Line>
        </dl>
      </Part>

      <Part title="Mua gì">
        <dl>
          {o.kind === "heritage" && (o.items.length ? o.items.map((i) => <Line key={i.name} k={i.name}>{vnd(i.price)}</Line>) : <Line k="Gói">{o.what}</Line>)}
          {o.kind === "heritage" && !pending && <Line k="Đã tải">{o.downloads ?? 0} lần</Line>}
          {o.kind === "commission" && <Line k="Gói">{o.what}</Line>}
          {o.kind === "sponsor" && <Line k={o.renews ? `Gia hạn ${o.renews}` : "Thời gian"}>{o.days} ngày</Line>}
          {o.promo && <Line k="Mã ưu đãi">{o.promo}</Line>}
          {o.lapsed && <Line k="Ưu đãi">Đã hết hạn giữ</Line>}
          {o.ended && <Line k="Quà">Quá 72 giờ, khách được mời đặt đơn mới. Tiền đã về thì cứ xác nhận: thẻ giữ đúng giá và số ngày này.</Line>}
        </dl>
        {o.brief && <div className={cn(WELL, "mt-2 px-4 py-3 text-[14px] leading-[21px]")}><p className="whitespace-pre-wrap">{o.brief}</p>{o.refs && <p className="mt-2 break-all whitespace-pre-wrap text-muted-foreground">{o.refs}</p>}</div>}
      </Part>

      {o.kind === "sponsor" && !pending && (
        <Part title="Thẻ trên site">
          {o.card ? (
            <dl>
              <Line k="Tên"><a href={o.card.url} target="_blank" rel="noreferrer" className={cn("inline-flex items-center gap-1.5 rounded underline underline-offset-3", FOCUS)}>{o.card.name}<ExternalLinkIcon className="size-3.5 flex-none" /></a></Line>
              <Line k="Trạng thái">{CARD_STATUS[o.card.status] ?? o.card.status}</Line>
              <Line k="Lượt hiện">{o.card.views.toLocaleString("vi-VN")}</Line>
              <Line k="Lượt bấm">{o.card.clicks.toLocaleString("vi-VN")}</Line>
            </dl>
          ) : <p className="text-[14.5px] leading-[21px] text-pretty">{o.renews ? `Đơn gia hạn: số ngày được cộng vào thẻ của đơn ${o.renews}.` : "Khách chưa điền thông tin thẻ. Cần nhắc thì gửi lại cho họ trang đơn hàng bên dưới."}</p>}
        </Part>
      )}

      <Part title="Diễn biến">
        <ol className="grid gap-3 pt-1">
          {steps(o).map((s) => (
            <li key={s.text} className="flex gap-3 text-[14.5px] leading-[21px]">
              <span aria-hidden className={cn("mt-[6px] size-2.5 flex-none rounded-full", s.done ? "bg-foreground" : "border-2 border-muted-foreground")} />
              <span className="min-w-0"><span className="block font-semibold">{s.text}</span>{s.at && <span className="block text-[13px] text-muted-foreground tabular-nums">{s.at}</span>}</span>
            </li>
          ))}
        </ol>
      </Part>

      <div className="flex flex-wrap gap-2 border-t pt-5">
        <a href={o.link} target="_blank" rel="noreferrer" className={PILL}><ExternalLinkIcon />Trang của khách</a>
        {o.email && <a href={`mailto:${o.email}?subject=${encodeURIComponent(`vnlogos: đơn ${o.code}`)}`} className={PILL}><MailIcon />Viết email</a>}
        {o.checkout && <a href={`https://polar.sh/dashboard/vnlogos/sales/checkouts/${o.checkout}`} target="_blank" rel="noreferrer" className={PILL}><ExternalLinkIcon />Xem trên Polar</a>}
      </div>
    </article>
  )
}
