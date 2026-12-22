// /order/?code=…&t=…: the order page of everything sold by VietQR (sponsor card VNL, hand-drawn set VNV,
// Di sản pack VNH). While unpaid it is the checkout: what is bought and for how much, the buyer, the choice
// of VietQR or Polar (?pay=polar opens on Polar; ?checkout_id=… is a buyer coming back from it), the QR code and the bank details, the steps and what to do if something goes wrong; it asks every
// few seconds whether Rin has confirmed the transfer on /stats/orders/. Once paid it is the receipt
// (printable) with the way on to what was bought. Each kind's pay page sends the buyer here as soon as
// the order is made. The link is the only key; nothing is sent by email. Prerendered empty and noindex;
// everything happens in the browser. Server: worker/receipt.js.
import { createFileRoute } from "@tanstack/react-router"
import {
  AlertCircleIcon, ArrowLeftIcon, ArrowRightIcon, CheckCircle2Icon, CheckIcon, ChevronDownIcon, CircleIcon, ClockIcon, CopyIcon,
  LoaderIcon, PrinterIcon, RotateCcwIcon,
} from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { SiteLink } from "@/components/site/site-link"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { openSignIn } from "@/components/site/account"
import { claimOrder, useMe } from "@/lib/account"
import { PayMethodPicker, type PayMethod } from "@/components/site/pay-method"
import { VietQrBox } from "@/components/site/vietqr-box"
import { COMMISSION } from "@/content/commission"
import { TIERS, USD, coverSrc, editionById, tierName, tierUse, vnd } from "@/content/heritage"
import { SPONSOR } from "@/content/sponsor"
import { copyText } from "@/lib/actions"
import { REPO } from "@/lib/data"
import { href, useLang, useT, type Lang, type T, duo } from "@/lib/i18n"
import { forgetSaved, goToPolar, orderView, type OrderView } from "@/lib/order-api"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/order")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "order/", noindex: true,
      title: vi ? "Đơn hàng · vnlogos" : "Your order · vnlogos",
      description: vi ? "Chi tiết đơn hàng vnlogos: món đã mua, số tiền, mã VietQR để chuyển khoản và biên nhận khi đã thanh toán."
        : "Your vnlogos order: what you bought, the amount, the VietQR code to pay, and the receipt once it is paid.",
    })
  },
  component: OrderPage,
})

type Key = { code: string; token: string }

/** A moment as Vietnam sees it: orders are made and confirmed on Vietnamese time. */
const when = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleString(lang === "vi" ? "vi-VN" : "en-GB", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "medium", timeStyle: "short" })
const day = (d: string, lang: Lang) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB", { timeZone: "UTC", dateStyle: "medium" })

function OrderPage() {
  const t = useT()
  const [key, setKey] = useState<Key | null>(null)
  const [o, setO] = useState<OrderView | null>(null)
  const [state, setState] = useState<"loading" | "missing" | "error" | "ready">("loading")
  const [justPaid, setJustPaid] = useState(false)
  const [method, setMethod] = useState<PayMethod>("qr")
  // Back from Polar: its checkout, asked about until Polar says how it went; `failed` when it didn't go through.
  const [checkout, setCheckout] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  /** What Polar said about the checkout: money on its way or in keeps the page asking; anything else ends it. */
  function heard(v: OrderView) {
    if (!v.checkout || v.checkout === "confirmed" || v.checkout === "succeeded") return
    setCheckout(null)
    setFailed(true)
  }

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const code = q.get("code"), token = q.get("t")
    if (!code || !token) return setState("missing")
    const k = { code: code.toUpperCase(), token }
    const from = q.get("checkout_id")
    if (q.get("pay") === "polar" || from) setMethod("polar")
    setCheckout(from)
    orderView(k.code, k.token, from).then(
      (v) => { setKey(k); setO(v); heard(v); setState("ready") },
      (e) => setState(e?.status === 404 ? "missing" : "error"),
    )
  }, [])

  // While unpaid, ask every 4 seconds (and whenever the tab comes back) whether Rin confirmed the transfer, or Polar the payment.
  useEffect(() => {
    if (!key || !o || o.status === "paid") return
    const check = async () => {
      const v = await orderView(key.code, key.token, checkout).catch(() => null)
      if (!v) return
      if (v.status === "paid") setJustPaid(true)
      else heard(v)
      if (v.status !== o.status || v.paid !== o.paid || v.sponsor?.promo !== o.sponsor?.promo) setO(v)
    }
    const id = setInterval(check, 4000)
    const back = () => { if (document.visibilityState === "visible") check() }
    document.addEventListener("visibilitychange", back)
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", back) }
  }, [key, o, checkout])

  return (
    <main id="main" className="relative isolate frame mx-auto max-w-frame overflow-x-clip border-x px-5 py-12 sm:px-8 lg:px-12 print:max-w-none print:border-0 print:p-0">
      {state === "loading" && <p className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Loading your order…", "Đang tải đơn hàng…")}</p>}
      {state === "missing" && <Missing />}
      {state === "error" && (
        <div className="grid max-w-[34em] gap-3">
          <h1 className="text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">{t("Can't load this order", "Chưa tải được đơn")}</h1>
          <p className="text-[14.5px] leading-relaxed text-muted-foreground">{t("The server didn't answer. Check your connection and reload the page; the link still works.", "Máy chủ chưa trả lời. Kiểm tra mạng rồi tải lại trang; link vẫn dùng được.")}</p>
          <button type="button" onClick={() => location.reload()} className="justify-self-start rounded-lg border px-3.5 py-2 text-sm font-medium hover:border-gold">{t("Reload", "Tải lại")}</button>
        </div>
      )}
      {state === "ready" && o && key && <Order o={o} k={key} justPaid={justPaid} method={o.polar ? method : "qr"} setMethod={setMethod} settling={Boolean(checkout)} failed={failed} />}
    </main>
  )
}

function Missing() {
  const t = useT()
  return (
    <div className="grid max-w-[36em] gap-4">
      <h1 className="text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">{t("No order here", "Không có đơn nào ở đây")}</h1>
      <p className="text-[14.5px] leading-relaxed text-muted-foreground">
        {t("An order opens from the link you saved when you made it (it has ?code=… and &t=… at the end). Check that the whole link was copied.",
          "Đơn hàng mở từ link bạn lưu lúc đặt (cuối link có ?code=… và &t=…). Kiểm tra xem đã chép đủ cả link chưa.")}
      </p>
      <ul className="grid gap-1.5 text-[14px]">
        <li><SiteLink to="sponsor/" className="underline underline-offset-3">{t("Sponsor card", "Thẻ tài trợ")}</SiteLink></li>
        <li><SiteLink to="heritage/" className="underline underline-offset-3">{t("Heritage packs", "Bộ Di sản")}</SiteLink></li>
        {COMMISSION.open && <li><SiteLink to="commission/" className="underline underline-offset-3">{t("Commission a drawing", "Đặt vẽ riêng")}</SiteLink></li>}
      </ul>
    </div>
  )
}

// ---------- What was bought, in words ----------

type Item = {
  title: ReactNode; subtitle?: ReactNode; image?: string; back: [path: string, label: ReactNode]
  lines: [label: ReactNode, value: ReactNode][]
  usd?: number
  /** A price line under the item, such as an offer that adds days for nothing. */
  extra?: [label: ReactNode, value: ReactNode]
  /** Where the buyer goes once it is paid, and what the button says. Null when there is nothing to open. */
  next: { path: string; label: ReactNode; note: ReactNode } | null
  /** The last step on the progress line, and whether it is done. */
  last: [label: ReactNode, done: boolean, detail?: ReactNode]
  /** Where "start over" goes, after forgetting this browser's saved order. */
  again: string
  notes: ReactNode[]
  faq: [q: ReactNode, a: ReactNode][]
}

function describe(o: OrderView, k: Key, t: T, lang: Lang): Item {
  const q = `?code=${k.code}&t=${k.token}`
  if (o.kind === "commission" && o.commission) {
    const c = o.commission
    const pkg = COMMISSION.packages.find((p) => p.id === c.package)
    return {
      title: pkg ? pkg.name[duo(lang)] : t("A hand-drawn set", "Bộ vẽ riêng"),
      subtitle: t("Drawn by hand for you by Rin", "Rin vẽ tay riêng cho bạn"),
      back: ["commission/", t("Commission a drawing", "Đặt vẽ riêng")],
      usd: pkg?.usd,
      lines: [
        ...(pkg ? [[t("What", "Gồm"), pkg.seal && !pkg.icons ? t("One seal", "Một con dấu") : t(`${pkg.icons} line icons, SVG and PNG`, `${pkg.icons} line icon, SVG và PNG`)] as [ReactNode, ReactNode]] : []),
        [t("Turnaround", "Thời gian vẽ"), t(`${c.days} working days after the brief is confirmed`, `${c.days} ngày làm việc sau khi chốt brief`)],
        [t("Changes", "Chỉnh sửa"), t(`${COMMISSION.revisions} round included`, `${COMMISSION.revisions} lần sửa đã gồm trong giá`)],
        [t("Rights", "Quyền dùng"), COMMISSION.rights.exclusive ? t("Drawn for you only", "Chỉ vẽ cho riêng bạn") : t("Yours to use; Rin may show it in his work", "Bạn toàn quyền dùng; Rin có thể đưa vào portfolio")],
      ],
      next: null,
      last: [t("Rin replies", "Rin trả lời"), false, t(`within ${COMMISSION.reviewDays} working days`, `trong ${COMMISSION.reviewDays} ngày làm việc`)],
      again: "commission/#order",
      notes: [t("If Rin can't take the brief on, the whole amount is sent back.", "Nếu Rin không nhận brief, toàn bộ số tiền được chuyển trả lại.")],
      faq: [[t("What if Rin can't draw it?", "Nếu Rin không vẽ được thì sao?"),
        t(`Rin reads the brief within ${COMMISSION.reviewDays} working days of the payment and replies to your email, to confirm it or ask a question. If it can't be taken on, the whole amount goes back to the account it came from.`,
          `Rin đọc brief trong ${COMMISSION.reviewDays} ngày làm việc kể từ khi nhận tiền và trả lời qua email của bạn, để chốt hoặc hỏi thêm. Nếu không nhận được, toàn bộ số tiền được chuyển trả về tài khoản đã chuyển.`)]],
    }
  }
  if (o.kind === "heritage" && o.heritage) {
    const h = o.heritage
    const tier = TIERS.find((x) => x.id === h.tier)
    // A cart of several provinces lists them; an order from before carts has its one line.
    const items = h.items?.length ? h.items : [{ tier: h.tier, edition: h.edition, editionName: h.editionName, price: o.amount }]
    const provinces = items.map((i) => editionById.get(i.edition ?? "")).filter((e) => e !== undefined)
    const edition = items.length === 1 ? provinces[0] : undefined
    const tn = tier ? tierName(lang, tier) : h.tier
    const many = provinces.length > 1
    return {
      title: edition ? <span lang="vi">{edition.name}</span> : many ? t(`${provinces.length} provinces`, `${provinces.length} tỉnh, thành`) : t("Every province", "Mọi tỉnh, thành"),
      subtitle: t(`Heritage pack · ${tn}`, `Bộ Di sản · gói ${tn}`),
      image: provinces[0] ? coverSrc(provinces[0]) : undefined,
      back: [edition ? `heritage/${edition.id}/` : "heritage/#provinces", t("Heritage", "Di sản")],
      usd: (USD[h.tier] ?? 0) * Math.max(1, provinces.length) || undefined,
      lines: [
        ...(many ? [[t("Provinces", "Các tỉnh"), (
          <ul key="p" lang="vi" className="grid gap-1">
            {items.map((i) => <li key={i.edition} className="flex justify-between gap-3"><span>{i.editionName ?? i.edition}</span><span className="font-mono text-[12.5px] font-normal text-muted-foreground">{vnd(i.price)}</span></li>)}
          </ul>
        )] as [ReactNode, ReactNode]] : []),
        [t("Licence", "Giấy phép"), tier ? tierUse(lang, tier) || tn : tn],
        [t("Files", "Tệp"), edition
          ? t(`${edition.icons.length} icons, ${edition.seals.length} seals, PNG and React components`, `${edition.icons.length} icon, ${edition.seals.length} con dấu, PNG và component React`)
          : many ? t(`One zip per province, ${provinces.length} zips`, `Mỗi tỉnh một file zip, ${provinces.length} file`)
          : t("One zip per province, new provinces included as they come out", "Mỗi tỉnh một file zip, có cả các tỉnh ra sau")],
        ...(o.status === "paid" ? [[t("Downloads", "Lượt tải"), String(h.downloads)] as [ReactNode, ReactNode]] : []),
      ],
      next: { path: `heritage/pay/${q}`, label: t("Download the files", "Tải file"), note: t("The zips are ready. The licence is inside each one.", "File zip đã sẵn sàng. Giấy phép nằm trong mỗi file.") },
      last: [t("Download", "Tải về"), h.downloads > 0],
      again: `heritage/pay/?tier=${h.tier}${h.tier === "personal" && provinces.length ? `&e=${provinces.map((e) => e.id).join(",")}` : ""}`,
      notes: [t("Once Rin confirms the transfer, the download button shows up on this page.", "Rin xác nhận khoản chuyển là nút tải hiện ngay trên trang này.")],
      faq: [],
    }
  }
  const s = o.sponsor!
  const renewal = Boolean(s.renews)
  const manage = `sponsor/done/?code=${s.renews ?? k.code}&t=${k.token}`
  const live = s.card?.status === "live"
  return {
    title: renewal ? t(`Renewal: ${s.card?.name ?? s.renews}`, `Gia hạn thẻ ${s.card?.name ?? s.renews}`) : t("Sponsor card", "Thẻ tài trợ vnlogos"),
    subtitle: renewal ? t(`${s.days} more days for card ${s.renews}`, `Thêm ${s.days} ngày cho thẻ ${s.renews}`) : t("Your logo first in the logo grids", "Logo của bạn đứng đầu lưới logo và icon"),
    image: "/assets/favicon.svg",
    back: ["sponsor/", t("Sponsor card", "Thẻ tài trợ")],
    usd: SPONSOR.card.usd,
    lines: [
      [t("Runs", "Thời hạn"), t(`${s.days} days from the day it goes up`, `${s.days} ngày, tính từ ngày thẻ lên`)],
      ...(!renewal ? [[t("Comes with", "Kèm theo"), t(`${SPONSOR.card.packs} Heritage packs of your choice (Personal licence)`, `${SPONSOR.card.packs} bộ Di sản tuỳ chọn (giấy phép Cá nhân)`)] as [ReactNode, ReactNode]] : []),
      ...(s.card ? [[t("Card", "Thẻ"), (
        <span key="card">{s.card.name} · {s.card.status === "live" ? t("on the site", "đang chạy") : s.card.status === "waiting" ? t("logo being redrawn", "đang vẽ lại logo") : t("off", "đã tắt")}
          {s.card.from && s.card.to ? <span className="block text-[12.5px] font-normal text-muted-foreground">{day(s.card.from, lang)} – {day(s.card.to, lang)}</span> : null}</span>
      )] as [ReactNode, ReactNode]] : []),
    ],
    extra: s.promo ? [t(`Offer ${s.promo}: +${s.days - SPONSOR.card.days} days`, `Ưu đãi ${s.promo}: +${s.days - SPONSOR.card.days} ngày`), vnd(0)] : undefined,
    next: {
      path: manage,
      label: renewal || s.card ? t("Open your card", "Mở trang quản lý thẻ") : t("Set up your card", "Điền thông tin thẻ"),
      note: renewal ? t(`The ${s.days} days are added to the card.`, `${s.days} ngày đã được cộng vào thẻ.`)
        : s.card ? t("Edit the card, see its views and clicks, pick your Heritage packs.", "Sửa thẻ, xem lượt xem và lượt bấm, chọn bộ Di sản.")
        : t("Send the name, link and logo for your card. It goes up once it's checked.", "Gửi tên, link và logo cho thẻ. Thẻ lên trang khi được duyệt."),
    },
    last: [renewal ? t("Days added", "Cộng ngày") : t("Card goes up", "Thẻ lên trang"), renewal ? o.status === "paid" : live],
    again: "sponsor/pay/",
    notes: [t(`Your card runs ${s.days} days from the day it goes up.`, `Thẻ chạy ${s.days} ngày, tính từ ngày lên.`)],
    faq: renewal ? [] : [[t("What if every slot is taken by the time I pay?", "Lỡ hết chỗ khi mình vừa chuyển tiền?"),
      t(`There are ${SPONSOR.card.slots} slots. If two people pay for the last one, Rin writes to the later one to refund it or hold the next slot that frees up.`,
        `Có ${SPONSOR.card.slots} chỗ. Nếu hai người cùng trả cho chỗ cuối, Rin liên hệ người trả sau để hoàn tiền hoặc giữ chỗ trống kế tiếp.`)]],
  }
}

// ---------- The page ----------

function Order({ o, k, justPaid, method, setMethod, settling, failed }: {
  o: OrderView; k: Key; justPaid: boolean; method: PayMethod; setMethod: (m: PayMethod) => void; settling: boolean; failed: boolean
}) {
  const t = useT()
  const lang = useLang()
  const it = describe(o, k, t, lang)
  const paid = o.status === "paid"
  const left = Math.max(0, o.amount - o.paid)

  function startOver() {
    forgetSaved(o.kind)
    location.assign(href(lang, it.again))
  }

  return (
    <>
      <SiteLink to={it.back[0]} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground print:hidden">
        <ArrowLeftIcon className="size-4" aria-hidden="true" /> {it.back[1]}
      </SiteLink>

      <header className="mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-mono text-[12.5px] text-muted-foreground">
            <span className="hidden print:inline">vnlogos.com · </span>
            {paid ? t("Receipt", "Biên nhận") : t("Order", "Đơn hàng")} <CodeChip code={o.code} />
          </p>
          <h1 className="mt-2 text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">
            {paid ? t("Payment received", "Đã nhận thanh toán") : t("Waiting for your payment", "Chờ thanh toán")}
          </h1>
          <p className="mt-1.5 text-[13.5px] text-muted-foreground">
            {t("Placed", "Đặt lúc")} {when(o.created, lang)}
            {o.paidAt && <> · {t("paid", "xác nhận lúc")} {when(o.paidAt, lang)}</>}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <StatusBadge paid={paid} />
          {paid && (
            <button type="button" onClick={() => window.print()} className="flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[13px] font-medium transition-colors hover:border-gold print:hidden">
              <PrinterIcon className="size-4" aria-hidden="true" /> {t("Print or save as PDF", "In / lưu PDF")}
            </button>
          )}
        </div>
      </header>

      <Progress o={o} last={it.last} polar={(paid ? o.via : method) === "polar"} />

      <div className="mt-10 grid items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,380px)] print:block">
        <section aria-labelledby="pay-h" className="min-w-0 print:hidden">
          {paid ? (
            <div className="grid gap-5">
              <h2 id="pay-h" className="sr-only">{t("What's next", "Bước tiếp theo")}</h2>
              <p role={justPaid ? "status" : undefined} className="flex items-start gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-4 py-3.5 text-[14.5px] leading-relaxed">
                <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <span>{t(`${vnd(o.paid)} arrived for ${o.code}. Thank you.`, `Đơn ${o.code} đã nhận ${vnd(o.paid)}. Cảm ơn bạn.`)}{" "}{it.next ? it.next.note : it.last[2] ? t(`Rin reads your brief and replies to your email ${it.last[2]}.`, `Rin đọc brief và trả lời qua email của bạn ${it.last[2]}.`) : null}</span>
              </p>
              {it.next && (
                <SiteLink to={it.next.path} className="flex h-11 items-center justify-center gap-2 justify-self-start rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85">
                  {it.next.label} <ArrowRightIcon className="size-4" aria-hidden="true" />
                </SiteLink>
              )}
              <InAccount o={o} k={k} />
              <KeepLink code={k.code} token={k.token} path="order/" className="max-w-[40em]"
                note={t("This link opens this receipt and what you bought, on any device, now or later. No email is sent with it.",
                  "Link này mở biên nhận và món bạn đã mua, trên máy nào cũng được, bây giờ hay về sau. Không có email nào gửi kèm link này.")} />
            </div>
          ) : (
            <>
              <h2 id="pay-h" className="text-[19px] font-semibold tracking-tight">{t("Payment", "Thanh toán")}</h2>
              {o.kind !== "commission" && !settling && <PayMethodPicker value={method} onChange={setMethod} polar={o.polar} className="mt-4 max-w-[34em]" />}
              {method === "qr" && <ol className="mt-5 grid gap-1.5 text-[14px] text-muted-foreground">
                <li><span className="mr-2 font-mono text-foreground">1</span>{t("Open your bank app and scan the code (or type the details below).", "Mở app ngân hàng, quét mã (hoặc nhập tay thông tin bên dưới).")}</li>
                <li><span className="mr-2 font-mono text-foreground">2</span>{t(`Check the amount, ${vnd(o.amount)}, and the note, ${o.content}, then send.`, `Kiểm tra số tiền ${vnd(o.amount)} và nội dung ${o.content}, rồi chuyển.`)}</li>
                <li><span className="mr-2 font-mono text-foreground">3</span>{t("Keep this page open, or come back with the link below. It moves on by itself once Rin confirms.", "Để trang mở, hoặc quay lại bằng link bên dưới. Rin xác nhận xong là trang tự chuyển.")}</li>
              </ol>}
              {o.sponsor?.promoUntil && (
                <p className="mt-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[13.5px]">
                  <ClockIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  {t(`Pay by ${when(o.sponsor.promoUntil, lang)} to keep the ${o.sponsor.promo} offer. Paid later, it is a plain ${SPONSOR.card.days}-day card at the same price.`,
                    `Chuyển trước ${when(o.sponsor.promoUntil, lang)} để giữ ưu đãi ${o.sponsor.promo}. Chuyển sau mốc đó, thẻ thành thẻ ${SPONSOR.card.days} ngày, cùng giá.`)}
                </p>
              )}
              {o.sponsor?.lapsed && (
                <p className="mt-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[13.5px]">
                  <ClockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  {t(`The launch offer on this order lapsed after 72 hours unpaid: it is now a ${SPONSOR.card.days}-day card at the same price.`,
                    `Ưu đãi của đơn này đã hết sau 72 giờ chưa thanh toán: đơn giờ là thẻ ${SPONSOR.card.days} ngày, cùng giá.`)}
                </p>
              )}
              <PayBox o={o} k={k} notes={it.notes} method={method} settling={settling} failed={failed}>
                <InAccount o={o} k={k} />
                <KeepLink code={k.code} token={k.token} path="order/"
                  note={t("Save this link: it brings you back to this order, on this or any other device, if you close the page. No email is sent with it.",
                    "Lưu link này lại: lỡ đóng trang, nó đưa bạn về đúng đơn này, trên máy này hay máy khác. Không có email nào gửi kèm link này.")} />
                <button type="button" onClick={startOver} className="inline-flex items-center gap-1.5 justify-self-start text-[13px] text-muted-foreground underline underline-offset-2 hover:text-foreground">
                  <RotateCcwIcon className="size-3.5" aria-hidden="true" /> {t("Start over with a new code", "Làm lại với mã mới")}
                </button>
              </PayBox>
            </>
          )}
          {method === "qr" && o.via !== "polar" && <Faq o={o} extra={it.faq} />}
        </section>

        <Summary o={o} it={it} left={left} polar={(paid ? o.via : method) === "polar"} />
      </div>
    </>
  )
}

/** The picked method itself: the QR and bank details, or the way to Polar's checkout. `children` go last in both. */
function PayBox({ o, k, notes, method, settling, failed, children }: {
  o: OrderView; k: Key; notes: ReactNode[]; method: PayMethod; settling: boolean; failed: boolean; children: ReactNode
}) {
  const t = useT()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  // The browser's Back button from Polar can bring this page back as it was left, still busy.
  useEffect(() => {
    const back = (e: PageTransitionEvent) => { if (e.persisted) setBusy(false) }
    window.addEventListener("pageshow", back)
    return () => window.removeEventListener("pageshow", back)
  }, [])
  if (method === "qr") return <VietQrBox o={o} notes={notes}>{children}</VietQrBox>

  async function go() {
    setBusy(true)
    setError(false)
    // On success the browser is on its way to Polar: the button stays busy.
    await goToPolar(k.code, k.token).catch(() => { setBusy(false); setError(true) })
  }
  return (
    <div className="ds-fade mt-6 grid max-w-[34em] gap-5">
      {settling ? (
        <p role="status" className="flex items-start gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-4 py-3.5 text-[14.5px] leading-relaxed">
          <LoaderIcon className="mt-0.5 size-5 shrink-0 animate-spin text-gold" aria-hidden="true" />
          {t("Polar is confirming your payment. This page moves on by itself; don't pay again.", "Polar đang xác nhận khoản thanh toán. Trang tự chuyển tiếp khi xong, bạn đừng trả lại lần nữa.")}
        </p>
      ) : (
        <div className="grid gap-4 rounded-2xl border bg-card p-5">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            {t(`Pay ${vnd(o.amount)}, or the same in your currency, on Polar's payment page. Tax may be added there, depending on your country. You come back here once it's done, and the order is confirmed right away.`,
              `Trả ${vnd(o.amount)}, hoặc số tiền tương đương theo tiền của bạn, trên trang thanh toán của Polar. Tuỳ quốc gia, Polar có thể cộng thêm thuế. Trả xong bạn được đưa về trang này và đơn được xác nhận ngay.`)}
          </p>
          {(error || failed) && (
            <p role="alert" className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">
              <AlertCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {error ? t("Couldn't open Polar. Try again in a minute, or pay by QR.", "Chưa mở được Polar. Thử lại sau một phút, hoặc trả bằng mã QR.")
                : t("The payment on Polar wasn't completed. Try again, or pay by QR.", "Thanh toán trên Polar chưa hoàn tất. Thử lại, hoặc trả bằng mã QR.")}
            </p>
          )}
          <button type="button" onClick={go} disabled={busy}
            className="ds-press flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/85 disabled:opacity-60">
            {busy && <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />}
            {t("Pay on Polar", "Thanh toán trên Polar")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
      {children}
    </div>
  )
}

/** Keep the order in the signed-in account, or a word that it is there; a sign-in link when nobody is. */
function InAccount({ o, k }: { o: OrderView; k: Key }) {
  const t = useT()
  const me = useMe()
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle")
  if (!me) return null
  if (o.account === "mine" || state === "done") {
    return (
      <p className="ds-fade flex max-w-[40em] items-center gap-2 text-[13.5px] text-muted-foreground print:hidden">
        <CheckIcon className="size-4 shrink-0 text-gold" aria-hidden="true" />
        {t("In your account. ", "Đơn đã nằm trong tài khoản của bạn. ")}
        <SiteLink to="account/" className="text-foreground underline underline-offset-3">{t("Open your library", "Mở thư viện")}</SiteLink>
      </p>
    )
  }
  if (o.account === "none") {
    return (
      <div className="flex max-w-[40em] flex-wrap items-center gap-3 rounded-xl border px-4 py-3 text-[13.5px] print:hidden">
        <span className="min-w-0 flex-1">{t("Keep this order in your account, to download again from anywhere.", "Giữ đơn này trong tài khoản để tải lại ở đâu cũng được.")}</span>
        <button type="button" disabled={state === "busy"} onClick={() => { setState("busy"); claimOrder(k.code, k.token).then(() => setState("done"), () => setState("error")) }}
          className="ds-press inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-[13px] font-medium text-primary-foreground hover:bg-primary/85 disabled:opacity-60">
          {state === "busy" && <LoaderIcon className="size-3.5 animate-spin" aria-hidden="true" />}{t("Keep it", "Lưu vào tài khoản")}
        </button>
        {state === "error" && <span role="alert" className="w-full text-[12.5px] text-muted-foreground">{t("Couldn't keep it. Try again in a minute.", "Chưa lưu được. Thử lại sau một phút.")}</span>}
      </div>
    )
  }
  if (!me.user && me.providers.length) {
    return (
      <p className="max-w-[40em] text-[13.5px] text-muted-foreground print:hidden">
        {t("Have an account? ", "Có tài khoản? ")}
        <button type="button" onClick={openSignIn} className="font-medium text-foreground underline underline-offset-3">{t("Sign in", "Đăng nhập")}</button>
        {t(" to keep this order in it.", " để giữ đơn này trong đó.")}
      </p>
    )
  }
  return null
}

function CodeChip({ code }: { code: string }) {
  const t = useT()
  return (
    <button type="button" onClick={() => copyText(code, t("Copied", "Đã chép"), t("Couldn't copy", "Không chép được"))}
      aria-label={t(`Copy order code ${code}`, `Chép mã đơn ${code}`)}
      className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-semibold text-foreground transition-colors hover:border-gold print:border-0 print:p-0">
      {code} <CopyIcon className="size-3 text-muted-foreground print:hidden" aria-hidden="true" />
    </button>
  )
}

function StatusBadge({ paid }: { paid: boolean }) {
  const t = useT()
  return (
    <span className={cn("inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold",
      paid ? "border-gold/60 bg-gold/[.08] text-gold" : "border-border text-foreground")}>
      {paid ? <CheckIcon className="size-4" aria-hidden="true" /> : <span className="size-2 animate-pulse rounded-full bg-gold" aria-hidden="true" />}
      {paid ? t("Paid", "Đã thanh toán") : t("Unpaid", "Chưa thanh toán")}
    </span>
  )
}

/** Placed → paid → confirmed (by Rin, or by Polar) → what the order opens. */
function Progress({ o, last, polar }: { o: OrderView; last: Item["last"]; polar: boolean }) {
  const t = useT()
  const lang = useLang()
  const paid = o.status === "paid"
  const steps: { label: ReactNode; detail?: ReactNode; done: boolean; now: boolean }[] = [
    { label: t("Order placed", "Đặt đơn"), detail: when(o.created, lang), done: true, now: false },
    { label: polar ? t("You pay", "Bạn thanh toán") : t("You transfer", "Bạn chuyển khoản"), detail: paid ? t("received", "đã nhận") : t("waiting", "đang chờ"), done: paid, now: !paid },
    { label: polar ? t("Polar confirms", "Polar xác nhận") : t("Rin confirms", "Rin xác nhận"), detail: o.paidAt ? when(o.paidAt, lang) : polar ? t("right away", "ngay sau khi trả") : t("usually within a few hours, 8am–10pm", "thường trong vài giờ, 8h–22h"), done: paid, now: false },
    { label: last[0], detail: last[2], done: last[1], now: paid && !last[1] },
  ]
  return (
    <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-4" aria-label={t("Order progress", "Tiến độ đơn hàng")}>
      {steps.map((s, i) => (
        <li key={i} aria-current={s.now ? "step" : undefined} className={cn("flex gap-2.5 bg-card px-4 py-3", s.now && "bg-gold/[.06]")}>
          {s.done ? <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            : s.now ? <LoaderIcon className="mt-0.5 size-4 shrink-0 animate-spin text-gold" aria-hidden="true" />
            : <CircleIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" aria-hidden="true" />}
          <span className="min-w-0">
            <span className={cn("block text-[13.5px] font-medium", !s.done && !s.now && "text-muted-foreground")}>{s.label}</span>
            {s.detail && <span className="block text-[12px] text-muted-foreground">{s.detail}</span>}
          </span>
        </li>
      ))}
    </ol>
  )
}

function Summary({ o, it, left, polar }: { o: OrderView; it: Item; left: number; polar: boolean }) {
  const t = useT()
  const lang = useLang()
  const paid = o.status === "paid"
  const row = (k: ReactNode, v: ReactNode, strong = false) => (
    <div className="flex items-baseline justify-between gap-4">
      <dt className={strong ? "font-semibold" : "text-muted-foreground"}>{k}</dt>
      <dd className={cn("text-right font-mono", strong ? "text-[17px] font-bold" : "font-medium")}>{v}</dd>
    </div>
  )
  return (
    <aside aria-labelledby="sum-h" className="grid gap-px overflow-hidden rounded-2xl border bg-border lg:sticky lg:top-20 print:mt-8 print:max-w-[34em]">
      <div className="bg-card p-5">
        <h2 id="sum-h" className="text-[13px] font-medium text-muted-foreground">{t("Order summary", "Tóm tắt đơn hàng")}</h2>
        <div className="mt-3 flex items-start gap-3.5">
          {it.image && <img src={it.image} alt="" width={64} height={64} className="size-16 shrink-0 rounded-xl border bg-muted/40 object-contain p-1" />}
          <div className="min-w-0">
            <p className="text-[16px] leading-snug font-semibold tracking-tight">{it.title}</p>
            {it.subtitle && <p className="mt-0.5 text-[13px] text-muted-foreground">{it.subtitle}</p>}
          </div>
        </div>
        <dl className="mt-4 grid gap-2.5 text-[13.5px]">
          {it.lines.map(([k, v], i) => (
            <div key={i} className="grid grid-cols-[7.5em_minmax(0,1fr)] gap-3">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <dl className="grid gap-2 bg-card p-5 text-[13.5px]">
        {row(t("Price", "Giá"), vnd(o.amount))}
        {it.extra && row(it.extra[0], it.extra[1])}
        <div className="my-1 border-t border-dashed" />
        {row(t("Total", "Tổng cộng"), vnd(o.amount), true)}
        {lang === "en" && it.usd ? <p className="-mt-1 text-right font-mono text-[11.5px] text-muted-foreground">≈ US${it.usd}</p> : null}
        {row(paid ? t("Paid", "Đã thanh toán") : t("Paid so far", "Đã nhận"), vnd(o.paid))}
        {!paid && row(t("To pay", "Cần trả"), <span className="text-gold">{vnd(left)}</span>)}
      </dl>

      <dl className="grid gap-2.5 bg-card p-5 text-[13.5px]">
        <div className="grid grid-cols-[7.5em_minmax(0,1fr)] gap-3">
          <dt className="text-muted-foreground">{t("Buyer", "Người mua")}</dt>
          <dd className="min-w-0 font-medium">{o.buyer.name || "—"}{o.buyer.email && <span className="block break-all font-normal text-muted-foreground">{o.buyer.email}</span>}</dd>
        </div>
        <div className="grid grid-cols-[7.5em_minmax(0,1fr)] gap-3">
          <dt className="text-muted-foreground">{t("Payment", "Thanh toán")}</dt>
          {polar ? <dd className="min-w-0 font-medium">Polar</dd>
            : <dd className="min-w-0 font-medium">{t("Bank transfer, VietQR", "Chuyển khoản VietQR")}<span className="block font-normal text-muted-foreground">{o.bank.name} · {o.bank.account} · {o.bank.holder}</span></dd>}
        </div>
        {!polar && <div className="grid grid-cols-[7.5em_minmax(0,1fr)] gap-3">
          <dt className="text-muted-foreground">{t("Transfer note", "Nội dung CK")}</dt>
          <dd className="font-mono font-semibold">{o.content}</dd>
        </div>}
        <div className="grid grid-cols-[7.5em_minmax(0,1fr)] gap-3">
          <dt className="text-muted-foreground">{t("Seller", "Bên bán")}</dt>
          <dd className="font-medium">vnlogos · Rin</dd>
        </div>
      </dl>

      {o.commission && (
        <details className="group bg-card p-5 text-[13.5px]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium [&::-webkit-details-marker]:hidden">
            {t("Your brief", "Brief của bạn")}
            <ChevronDownIcon className="size-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-3 whitespace-pre-line text-muted-foreground">{o.commission.brief}</p>
          {o.commission.refs.length > 0 && (
            <ul className="mt-3 grid gap-1">
              {o.commission.refs.map((r) => <li key={r} className="truncate"><a href={r} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2">{r}</a></li>)}
            </ul>
          )}
        </details>
      )}
    </aside>
  )
}

function Faq({ o, extra }: { o: OrderView; extra: Item["faq"] }) {
  const t = useT()
  const issue = `${REPO}/issues/new?title=${encodeURIComponent(`Order ${o.code}`)}`
  const items: Item["faq"] = [
    [t("I've paid but the page hasn't changed", "Mình chuyển rồi mà trang chưa đổi"),
      t("Nothing watches the bank: Rin checks the account and confirms by hand, usually within a few hours between 8am and 10pm (Vietnam time). You can close the page and come back with your link later.",
        "Không có máy nào tự đọc ngân hàng: Rin kiểm tra tài khoản và xác nhận bằng tay, thường trong vài giờ, từ 8h đến 22h. Bạn có thể đóng trang và quay lại bằng link đã lưu.")],
    [t("I forgot the note, or sent a different amount", "Mình quên ghi nội dung, hoặc chuyển sai số tiền"),
      t(<>Don't send it again. Rin can still match it by the amount, the time and your name. If it isn't confirmed within a day, <a href={issue} className="underline underline-offset-2">open an issue on GitHub</a> with only the order code {o.code}: no account numbers or screenshots of your bank.</>,
        <>Đừng chuyển lại. Rin vẫn đối chiếu được theo số tiền, giờ chuyển và tên bạn. Nếu sau một ngày chưa được xác nhận, <a href={issue} className="underline underline-offset-2">mở một issue trên GitHub</a>, chỉ ghi mã đơn {o.code}: không ghi số tài khoản hay đăng ảnh app ngân hàng.</>)],
    ...extra,
  ]
  return (
    <div className="mt-10 border-t pt-6">
      <h2 className="text-[15px] font-semibold">{t("Questions", "Câu hỏi thường gặp")}</h2>
      <div className="mt-3 grid divide-y rounded-xl border">
        {items.map(([q, a], i) => (
          <details key={i} className="group px-4 py-3 text-[13.5px]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium [&::-webkit-details-marker]:hidden">
              {q}<ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-2 leading-relaxed text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
