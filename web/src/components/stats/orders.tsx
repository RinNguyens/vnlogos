// The owner's orders page (/stats/orders/, behind the /stats/ sign-in): every order (sponsor cards VNL,
// hand-drawn sets VNV, Di sản packs VNH) in a list by day, the ones waiting for money first, and
// everything about the chosen one beside it (order-detail.tsx; a sheet on a small screen). Nothing
// watches the bank account: when the bank app shows a transfer with an order's code and the full amount,
// "Đã nhận tiền" marks it paid, and the buyer's own page moves on by itself. Orders paid on Polar confirm
// themselves. An unpaid order can be removed. The list is live: a new or paid order shows within five
// seconds (poll.ts). The owner's mails link here with ?q=<code>. Data and buttons: worker/orders-admin.js.
import { useEffect, useMemo, useState, type ReactNode } from "react"
import { CheckIcon, DownloadIcon, LandmarkIcon, LoaderIcon, MegaphoneIcon, PencilLineIcon, SearchIcon, Trash2Icon, TriangleAlertIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { CARD, FOCUS, PAGE_X, PILL, PILL_INK, PILL_ON_TRAY, TRAY, WELL } from "@/components/site/page-kit"
import { StatsHeader } from "@/components/stats/header"
import { LiveStatus } from "@/components/stats/live-status"
import { OrderDetail, Status } from "@/components/stats/order-detail"
import { act, buyerOf, dayName, dayOf, download, hour, KIND, matches, NOTES, total, VIA, vnd, whatOf, type Act, type Data, type Order, type Result } from "@/components/stats/order"
import { useFresh } from "@/components/stats/poll"

const ICON = { sponsor: MegaphoneIcon, heritage: LandmarkIcon, commission: PencilLineIcon }
const PAGE_ROWS = 50
type Show = "all" | Order["status"]
type Kind = "all" | Order["kind"]
type Ask = { action: Act; orders: Order[] }

/** Wide enough for the order to stand beside the list. */
function useWide() {
  const [wide, setWide] = useState(true)
  useEffect(() => {
    const m = matchMedia("(min-width: 1024px)"), on = () => setWide(m.matches)
    on()
    m.addEventListener("change", on)
    return () => m.removeEventListener("change", on)
  }, [])
  return wide
}

export function OrdersPage() {
  const { data, error, got, reload } = useFresh<Data>("/stats/orders/api")
  const wide = useWide()
  const [q, setQ] = useState("")
  const [show, setShow] = useState<Show>("all")
  const [kind, setKind] = useState<Kind>("all")
  const [open, setOpen] = useState<string | null>(null)
  const [picked, setPicked] = useState<string[]>([])
  const [shown, setShown] = useState(PAGE_ROWS)
  const [ask, setAsk] = useState<Ask | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState("")
  const [done, setDone] = useState<{ action: Act; results: Result[] } | null>(null)

  useEffect(() => {
    const code = new URLSearchParams(location.search).get("q")?.trim()
    if (code) { setQ(code); setOpen(code.toUpperCase()) }
  }, [])

  const orders = useMemo(() => data?.orders ?? [], [data])
  const byStatus = useMemo(() => orders.filter((o) => (kind === "all" || o.kind === kind) && (!q.trim() || matches(o, q))), [orders, kind, q])
  const list = useMemo(() => {
    const l = show === "all" ? byStatus : byStatus.filter((o) => o.status === show)
    // Paid orders by the day the money came, the same day they are grouped under.
    const at = (o: Order) => Date.parse(o.paid_at || o.created)
    return [...l.filter((o) => o.status === "pending"), ...l.filter((o) => o.status === "paid").sort((a, b) => at(b) - at(a))]
  }, [byStatus, show])
  const groups = useMemo(() => {
    const out: { key: string; title: string; orders: Order[] }[] = []
    for (const o of list.slice(0, shown)) {
      const key = o.status === "pending" ? "pending" : dayOf(o.paid_at || o.created)
      if (out.at(-1)?.key !== key) out.push({ key, title: key === "pending" ? "Chờ tiền" : dayName(key), orders: [] })
      out.at(-1)!.orders.push(o)
    }
    return out
  }, [list, shown])

  // Beside the list there is always an order; on a small screen only the one that was pressed.
  const current = list.find((o) => o.code === open) ?? (wide ? list[0] : undefined)
  const chosen = orders.filter((o) => picked.includes(o.code)), unpaid = chosen.filter((o) => o.status === "pending")
  const n = (s: Show) => (s === "all" ? byStatus.length : byStatus.filter((o) => o.status === s).length)

  async function confirm() {
    if (!ask) return
    setBusy(true)
    setFailed("")
    try {
      setDone({ action: ask.action, results: await act(ask.action, ask.orders.map((o) => o.code)) })
      setPicked([])
      if (ask.action === "delete") setOpen(null)
    } catch (e) {
      setFailed((e as Error).message)
    } finally {
      setAsk(null)
      await reload()
      setBusy(false)
    }
  }
  const onAct = (action: Act, l: Order[]) => { setDone(null); setAsk({ action, orders: l }) }
  const detail = data && current && <OrderDetail o={current} bank={data.bank} onAct={onAct} />

  return (
    <div className="sv min-h-screen font-medium">
      <StatsHeader at="/stats/orders/" />
      <main className={cn("mx-auto max-w-frame pb-28", PAGE_X)}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pt-8 sm:pt-10">
          <h1 className="text-[34px] leading-[1.08] font-bold tracking-[-1.4px] min-[861px]:text-[46px]">Đơn hàng</h1>
          <LiveStatus got={got} error={error} idle="Đang tải đơn" className="min-h-11 px-4.5 text-[14.5px]" />
        </div>

        {(failed || (error && !data)) && (
          <Note icon={<TriangleAlertIcon />} title={failed ? "Chưa làm được" : "Không tải được đơn hàng"} onClose={failed ? () => setFailed("") : undefined}>
            <p>{failed || error}. Nếu phiên đăng nhập đã hết hạn, tải lại trang để đăng nhập lại.</p>
          </Note>
        )}
        {done && <Done {...done} onClose={() => setDone(null)} />}

        {!data ? <div aria-hidden className={cn(TRAY, "mt-8 h-[620px] animate-pulse")}><div className={cn(CARD, "h-full")} /></div> : (
          <>
            <Sums orders={orders} />

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <label className="relative min-w-0 flex-[1_1_200px] sm:flex-[1_1_280px]">
                <span className="sr-only">Tìm đơn</span>
                <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted-foreground" />
                <input value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE_ROWS) }} type="text" inputMode="search" enterKeyHint="search" autoComplete="off" spellCheck={false} placeholder="Tìm mã đơn, tên, email, tên thẻ"
                  className={cn("h-12 w-full rounded-full bg-muted pr-12 pl-11.5 text-[15px] font-medium placeholder:text-muted-foreground", FOCUS)} />
                {q && <button type="button" onClick={() => setQ("")} aria-label="Xoá ô tìm" className={cn("absolute top-1/2 right-1.5 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full hover:bg-accent [&_svg]:size-4", FOCUS)}><XIcon /></button>}
              </label>
              <a href="/stats/orders/?format=csv" className={cn(PILL, "h-12 max-xl:w-12 max-xl:px-0 sm:order-last")} aria-label="Tải CSV"><DownloadIcon /><span className="max-xl:hidden">Tải CSV</span></a>
              <Pick label="Trạng thái" value={show} onChange={(v) => { setShow(v); setShown(PAGE_ROWS) }} options={[["all", `Tất cả ${n("all")}`], ["pending", `Chờ tiền ${n("pending")}`], ["paid", `Đã trả ${n("paid")}`]]} />
              <Pick label="Loại đơn" value={kind} onChange={(v) => { setKind(v); setShown(PAGE_ROWS) }} options={[["all", "Mọi loại"], ["sponsor", KIND.sponsor], ["heritage", KIND.heritage], ["commission", KIND.commission]]} />
            </div>

            <div className={cn(TRAY, "mt-3 grid items-start gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)]")}>
              <div className={cn(CARD, "min-w-0 p-2 sm:p-3")}>
                {groups.map((g) => (
                  <section key={g.key} aria-label={g.title}>
                    <h2 className="flex items-baseline justify-between gap-4 px-3 pt-4 pb-2 text-[13.5px] font-semibold text-muted-foreground"><span>{g.title}</span><span className="tabular-nums">{vnd(total(g.orders))}</span></h2>
                    <ul>
                      {g.orders.map((o) => (
                        <Row key={o.code} o={o} on={wide && o.code === current?.code} picked={picked.includes(o.code)} onOpen={() => setOpen(o.code)}
                          onPick={(v) => setPicked((p) => (v ? [...p, o.code] : p.filter((c) => c !== o.code)))} />
                      ))}
                    </ul>
                  </section>
                ))}
                {list.length > shown && <button type="button" className={cn(PILL, "m-3")} onClick={() => setShown((x) => x + PAGE_ROWS)}>Xem thêm {Math.min(PAGE_ROWS, list.length - shown)} đơn</button>}
                {!list.length && (
                  <div className="px-6 py-16 text-center">
                    <p className="text-[17px] font-bold">{orders.length ? "Không có đơn nào khớp" : "Chưa có đơn nào"}</p>
                    <p className="mx-auto mt-1.5 max-w-[42ch] text-[14.5px] leading-[22px] text-muted-foreground">{orders.length ? "Thử từ ngắn hơn, hoặc bỏ bớt bộ lọc." : "Khi có khách đặt, đơn hiện ở đây trong vài giây."}</p>
                    {orders.length > 0 && <button type="button" className={cn(PILL, "mt-4")} onClick={() => { setQ(""); setShow("all"); setKind("all") }}>Bỏ mọi bộ lọc</button>}
                  </div>
                )}
              </div>
              {wide && detail && <div className={cn(CARD, "sticky top-[84px] max-h-[calc(100dvh-100px)] min-w-0 overflow-y-auto overscroll-contain")}>{detail}</div>}
            </div>
          </>
        )}
      </main>

      {!wide && (
        <Sheet open={Boolean(detail)} onOpenChange={(v) => !v && setOpen(null)}>
          <SheetContent side="bottom" className="max-h-[92dvh] gap-0 overflow-y-auto rounded-t-[28px] border-t-0 font-medium">
            <SheetTitle className="sr-only">Đơn {current?.code}</SheetTitle>
            <SheetDescription className="sr-only">Chi tiết đơn hàng</SheetDescription>
            {detail}
          </SheetContent>
        </Sheet>
      )}

      {chosen.length > 0 && (
        <div role="region" aria-label="Đơn đã chọn" className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-[28px] bg-muted p-1.5 shadow-lg">
            <p className="px-3.5 text-[14.5px] font-semibold tabular-nums">{chosen.length} đơn, {vnd(total(chosen))}</p>
            {unpaid.length > 0 && <button type="button" className={PILL_INK} onClick={() => onAct("paid", unpaid)}><CheckIcon />Đã nhận tiền {unpaid.length < chosen.length && unpaid.length}</button>}
            {unpaid.length > 0 && <button type="button" className={PILL_ON_TRAY} onClick={() => onAct("delete", unpaid)}><Trash2Icon />Xoá {unpaid.length < chosen.length && unpaid.length}</button>}
            <button type="button" className={PILL_ON_TRAY} onClick={() => download(chosen)}><DownloadIcon />CSV</button>
            <button type="button" className={cn(PILL_ON_TRAY, "w-11 px-0")} aria-label="Bỏ chọn" onClick={() => setPicked([])}><XIcon /></button>
          </div>
        </div>
      )}

      <Confirm ask={ask} busy={busy} onClose={() => setAsk(null)} onYes={confirm} />
    </div>
  )
}

/** Four sums over every order, whatever the filters say. */
function Sums({ orders }: { orders: Order[] }) {
  const pending = orders.filter((o) => o.status === "pending"), paid = orders.filter((o) => o.status === "paid")
  const since = Date.now() - 30 * 864e5
  const month = paid.filter((o) => Date.parse(o.paid_at || o.created) >= since)
  const by = <T extends string>(list: Order[], names: Record<T, string>, of: (o: Order) => T | null) =>
    (Object.keys(names) as T[]).map((k) => [names[k], total(list.filter((o) => of(o) === k))] as const).filter(([, v]) => v > 0).map(([k, v]) => `${k} ${vnd(v)}`)
  const emails = orders.map((o) => o.email.toLowerCase()).filter(Boolean), people = new Set(emails)
  const back = [...people].filter((e) => emails.indexOf(e) !== emails.lastIndexOf(e)).length
  const cards: [string, string, string[]][] = [
    ["Chờ tiền", vnd(total(pending)), [pending.length ? `${pending.length} đơn cần đối chiếu` : "Không có đơn nào đang chờ"]],
    ["Đã nhận trong 30 ngày", vnd(total(month)), [`${month.length} đơn`, ...by(month, VIA, (o) => o.via)]],
    ["Đã nhận từ trước tới nay", vnd(total(paid)), [`${paid.length} đơn`, ...by(paid, KIND, (o) => o.kind)]],
    ["Khách có email", String(people.size), [back ? `${back} người mua hơn một lần` : "Chưa ai mua lần hai"]],
  ]
  return (
    <dl className={cn(TRAY, "mt-8 grid grid-cols-2 gap-2 lg:grid-cols-4")}>
      {cards.map(([label, value, sub]) => (
        <div key={label} className={cn(CARD, "flex min-w-0 flex-col p-4 sm:p-5")}>
          <dt className="text-[13.5px] leading-[18px] font-bold sm:text-[15px] sm:leading-5">{label}</dt>
          <dd className="mt-auto pt-3 text-[clamp(18px,5.4vw,32px)] lg:max-xl:text-[25px] leading-none font-bold tracking-[-.04em] tabular-nums sm:mt-0">{value}</dd>
          <dd className="mt-2.5 text-[13px] leading-[19px] text-muted-foreground tabular-nums max-sm:hidden">{sub.map((s) => <span key={s} className="block">{s}</span>)}</dd>
        </div>
      ))}
    </dl>
  )
}

function Pick<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex max-w-full overflow-x-auto rounded-full bg-muted p-1 [scrollbar-width:none]">
      {options.map(([v, l]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}
          className={cn("inline-flex h-10 flex-none items-center rounded-full px-3.5 text-sm font-semibold whitespace-nowrap tabular-nums", v === value ? "bg-card" : "text-muted-foreground hover:text-foreground", FOCUS)}>{l}</button>
      ))}
    </div>
  )
}

function Row({ o, on, picked, onOpen, onPick }: { o: Order; on: boolean; picked: boolean; onOpen: () => void; onPick: (v: boolean) => void }) {
  const Icon = ICON[o.kind]
  return (
    <li className={cn("flex items-center rounded-[19px] transition-colors", on ? "bg-well" : "hover:bg-well/60")}>
      <label className="flex size-11 flex-none cursor-pointer items-center justify-center">
        <input type="checkbox" checked={picked} onChange={(e) => onPick(e.target.checked)} aria-label={`Chọn đơn ${o.code}`} className={cn("size-[18px] cursor-pointer rounded accent-foreground", FOCUS)} />
      </label>
      <button type="button" onClick={onOpen} aria-current={on || undefined} className={cn("flex min-w-0 flex-1 items-center gap-3 rounded-[19px] py-3 pr-3 text-left", FOCUS)}>
        <span className="hidden size-10 flex-none items-center justify-center rounded-full bg-muted sm:flex"><Icon aria-hidden className="size-[18px]" /></span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15.5px] leading-[22px] font-bold">{buyerOf(o)}</span>
          <span className="block truncate text-[13px] leading-[19px] text-muted-foreground">{o.card ? `${KIND[o.kind]}: ${o.card.name}` : whatOf(o)}</span>
          <span className="block truncate text-[13px] leading-[19px] text-muted-foreground tabular-nums"><span className="font-mono">{o.code}</span>, {o.status === "pending" ? <>{dayName(dayOf(o.created)).toLowerCase()}<span className="max-sm:hidden"> {hour(o.created)}</span></> : hour(o.paid_at || o.created)}</span>
        </span>
        <span className="flex flex-none flex-col items-end gap-1.5"><span className="text-[15.5px] leading-[22px] font-bold tabular-nums">{vnd(o.amount)}</span><Status o={o} className={on && o.status === "paid" ? "bg-card" : ""} /></span>
      </button>
    </li>
  )
}

function Note({ icon, title, children, onClose }: { icon: ReactNode; title: string; children: ReactNode; onClose?: () => void }) {
  return (
    <div role="status" className="mt-6 flex items-start gap-3 rounded-[22px] bg-muted px-5 py-4 text-[14.5px] leading-[22px]">
      <span className="mt-0.5 flex-none [&_svg]:size-[18px]">{icon}</span>
      <div className="min-w-0 flex-1"><p className="font-bold">{title}</p>{children}</div>
      {onClose && <button type="button" onClick={onClose} aria-label="Ẩn thông báo" className={cn("-my-2 -mr-2 inline-flex size-10 flex-none items-center justify-center rounded-full hover:bg-accent [&_svg]:size-4", FOCUS)}><XIcon /></button>}
    </div>
  )
}

/** What the last press did: which orders it reached, which it did not, and what needs a refund. */
function Done({ action, results, onClose }: { action: Act; results: Result[]; onClose: () => void }) {
  const ok = results.filter((r) => r.ok).map((r) => r.code), gone = results.filter((r) => !r.ok).map((r) => r.code)
  const warn = results.flatMap((r) => r.notes.map((n) => `${r.code} ${NOTES[n] ?? n}`))
  const did = action === "paid" ? "Đã xác nhận" : "Đã xoá"
  return (
    <Note icon={warn.length || !ok.length ? <TriangleAlertIcon /> : <CheckIcon />} title={ok.length ? `${did} ${ok.join(", ")}` : "Không có đơn nào thay đổi"} onClose={onClose}>
      {warn.map((w) => <p key={w}>{w}</p>)}
      {gone.length > 0 && <p>{gone.join(", ")} không còn chờ tiền: đã trả rồi, hoặc không còn đơn này.</p>}
    </Note>
  )
}

function Confirm({ ask, busy, onClose, onYes }: { ask: Ask | null; busy: boolean; onClose: () => void; onYes: () => void }) {
  // Keeps its words while it fades out.
  const [last, setLast] = useState<Ask | null>(null)
  useEffect(() => { if (ask) setLast(ask) }, [ask])
  const a = ask ?? last, count = a?.orders.length ?? 0, many = count > 1, paid = a?.action === "paid"
  return (
    <Dialog open={Boolean(ask)} onOpenChange={(v) => !v && !busy && onClose()}>
      <DialogContent className="font-medium">
        <DialogHeader>
          <DialogTitle>{paid ? (many ? `Đã nhận tiền cho ${count} đơn?` : "Đã nhận tiền?") : many ? `Xoá ${count} đơn?` : "Xoá đơn này?"}</DialogTitle>
          <DialogDescription>
            {paid ? "Chỉ bấm khi app ngân hàng đã báo đủ tiền với đúng nội dung. Không hoàn tác được trên trang này."
              : "Đơn mất hẳn, không lấy lại được. Nếu khách đang chuyển tiền, tiền vẫn về nhưng không còn đơn để khớp."}
          </DialogDescription>
        </DialogHeader>
        <ul className={cn(WELL, "max-h-[40dvh] overflow-y-auto px-4 py-2")}>
          {a?.orders.map((o) => (
            <li key={o.code} className="flex items-baseline justify-between gap-4 py-1.5 text-[14.5px]">
              <span className="min-w-0 truncate"><span className="font-mono font-bold">{o.code}</span> <span className="text-muted-foreground">{buyerOf(o)}</span></span>
              <span className="flex-none font-semibold tabular-nums">{vnd(o.amount)}</span>
            </li>
          ))}
        </ul>
        {a && many && <p className="text-right text-[14.5px]">Tổng <b className="tabular-nums">{vnd(total(a.orders))}</b></p>}
        <DialogFooter>
          <button type="button" className={PILL} onClick={onClose} disabled={busy}>Huỷ</button>
          <button type="button" className={PILL_INK} onClick={onYes} disabled={busy}>{busy ? <LoaderIcon className="animate-spin" /> : paid ? <CheckIcon /> : <Trash2Icon />}{paid ? "Đã nhận tiền" : "Xoá đơn"}</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
