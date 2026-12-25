// The owner's orders page (/stats/orders/, behind the /stats/ sign-in): every order sold by VietQR
// (sponsor cards VNL, hand-drawn sets VNV, Di sản packs VNH) with the buyer's name and email, in
// SenUI's Smart Table. Nothing watches the bank account: when the bank app shows a transfer with an
// order's code and the full amount, "Đã nhận tiền" marks it paid (one row, or every row selected), and
// the buyer's own page moves on by itself. The list is live: a new or paid order shows within five
// seconds (poll.ts). Data and the button: worker/orders-admin.js.
import { useMemo, useState } from "react"
import { ArrowLeftIcon, CheckIcon, DownloadIcon, LoaderIcon, MoonIcon, RefreshCwIcon, SunIcon, TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DrumMark } from "@/components/site/drum"
import { SmartTable, type Column } from "@/components/sen/smart-table"
import { LiveStatus } from "@/components/stats/live-status"
import { useFresh } from "@/components/stats/poll"
import { setTheme, useTheme } from "@/lib/theme"

type Order = {
  code: string; kind: "sponsor" | "commission" | "heritage"; what: string; amount: number; status: "pending" | "paid"; lang: string
  name: string; email: string; created: string; paid_at: string | null; via: "vietqr" | "polar" | null
  card: { name: string; url: string; status: string } | null; brief: string | null; refs: string | null; downloads: number | null; link: string
}
type Data = { stamp: string; bank: { name: string; account: string; holder: string }; orders: Order[] }
type Result = { code: string; ok: boolean; notes: string[] }
type Row = { id: string; code: string; customer: string; email: string; what: string; amount: number; created: string; act: string; o: Order }

const KIND = { sponsor: "Tài trợ", commission: "Đặt vẽ", heritage: "Di sản" } as const
const NOTES: Record<string, string> = {
  lapsed: "trả sau 72 giờ nên mất ưu đãi ra mắt: thẻ chạy như thẻ thường. Muốn giữ ưu đãi thì sửa days của đơn bằng tay.",
  over: "trả tiền khi đã hết chỗ (hai người cùng mở mã QR). Cần hoàn tiền hoặc hẹn người mua chờ.",
  "renew-dead": "là đơn gia hạn cho một thẻ không còn chạy. Cần hoàn tiền hoặc bật lại thẻ bằng tay.",
}
const LABELS = {
  search: "Tìm mã đơn, tên, email…", rows: "{n} đơn", selected: "Đã chọn {n}", selectAll: "Chọn cả {total}", selectPage: "Chọn trang này", selectRow: "Chọn đơn",
  clear: "Bỏ chọn", empty: "Không có đơn nào khớp “{q}”", emptyHint: "Thử một từ ngắn hơn, hoặc xoá ô tìm.", clearSearch: "Xoá tìm kiếm", prev: "Trang trước",
  next: "Trang sau", range: "{from}–{to} trên {total}", sortedAsc: "Sắp theo {col}, tăng dần", sortedDesc: "Sắp theo {col}, giảm dần",
}
const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
const time = (iso: string | null) => (iso ? new Date(iso).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "")

async function markPaid(codes: string[]): Promise<{ results: Result[] }> {
  const r = await fetch("/stats/orders/api", { credentials: "same-origin", method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "paid", codes }) })
  // The session ran out: back to the sign-in page.
  if (r.status === 401) location.assign("/stats/login/")
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
}

export function OrdersPage() {
  const theme = useTheme()
  const { data, error, got, loading, reload } = useFresh<Data>("/stats/orders/api")
  const [failed, setFailed] = useState("")
  const [show, setShow] = useState<"pending" | "paid" | "all">("pending")
  const [ask, setAsk] = useState<Order[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<Result[] | null>(null)
  // Bumped after each press, so the table starts again with nothing selected.
  const [round, setRound] = useState(0)

  async function confirm() {
    if (!ask) return
    setBusy(true)
    setFailed("")
    try {
      const { results } = await markPaid(ask.map((o) => o.code))
      setDone(results)
      setAsk(null)
      setRound((n) => n + 1)
      await reload()
    } catch (e) {
      setFailed((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const orders = data?.orders ?? []
  const pending = orders.filter((o) => o.status === "pending")
  const since = Date.now() - 30 * 864e5
  const month = orders.filter((o) => o.status === "paid" && o.paid_at && Date.parse(o.paid_at) >= since)
  const buyers = new Set(orders.map((o) => o.email.toLowerCase()).filter(Boolean)).size
  const list = show === "all" ? orders : orders.filter((o) => o.status === show)

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b py-5">
        <a href="/stats/" className="flex items-center gap-2.5">
          <DrumMark size={30} />
          <span>
            <span className="block text-lg leading-tight font-semibold tracking-tight">vnlogos <span className="font-normal text-muted-foreground">· Đơn hàng</span></span>
            <span className="block text-xs text-muted-foreground">{data ? `Tài khoản nhận: ${data.bank.name} ${data.bank.account} (${data.bank.holder})` : "Đang tải…"}</span>
          </span>
        </a>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <LiveStatus got={got} error={error} idle="Đang tải đơn" className="h-8 px-3 text-xs" />
          <Button variant="outline" size="sm" asChild><a href="/stats/"><ArrowLeftIcon /> Thống kê</a></Button>
          <Button variant="outline" size="sm" asChild><a href="/stats/orders/?format=csv"><DownloadIcon /> Tải CSV</a></Button>
          <Button variant="outline" size="sm" onClick={reload} disabled={loading}><RefreshCwIcon className={loading ? "animate-spin" : ""} /> Tải lại</Button>
          <Button variant="outline" size="icon-sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>
      </header>

      {(failed || (error && !data)) && (
        <Alert variant="destructive" className="mt-5">
          <TriangleAlertIcon />
          <AlertTitle>{failed ? "Chưa xác nhận được" : "Không tải được đơn hàng"}</AlertTitle>
          <AlertDescription>{failed || error}. Nếu phiên đăng nhập đã hết hạn, tải lại trang để đăng nhập lại.</AlertDescription>
        </Alert>
      )}
      {done && <Done results={done} onClose={() => setDone(null)} />}

      {!data ? (
        <div className="mt-6 grid gap-3"><div className="grid gap-3 sm:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-28" />)}</div><Skeleton className="h-96" /></div>
      ) : (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Tile label="Chờ tiền" value={`${pending.length} đơn`} sub={pending.length ? `${vnd(pending.reduce((s, o) => s + o.amount, 0))} cần đối chiếu` : "Không có đơn nào đang chờ"} />
            <Tile label="Đã nhận, 30 ngày" value={vnd(month.reduce((s, o) => s + o.amount, 0))} sub={`${month.length} đơn`} />
            <Tile label="Khách" value={buyers.toLocaleString("vi-VN")} sub={`${orders.length} đơn từ trước tới nay`} />
          </div>

          <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
            Khi app ngân hàng báo tiền về với nội dung là mã đơn (VNL… thẻ tài trợ, VNV… đặt vẽ, VNH… Di sản) và đủ số tiền, bấm “Đã nhận tiền”. Chọn nhiều đơn để xác nhận một lượt. Trang của khách tự chuyển sang bước tiếp trong vài giây.
          </p>

          <div className="mt-4 mb-3">
            <ToggleGroup type="single" variant="outline" size="sm" value={show} onValueChange={(v) => v && setShow(v as typeof show)} aria-label="Lọc theo trạng thái">
              <ToggleGroupItem value="pending" className="px-3">Chờ tiền · {pending.length}</ToggleGroupItem>
              <ToggleGroupItem value="paid" className="px-3">Đã trả · {orders.length - pending.length}</ToggleGroupItem>
              <ToggleGroupItem value="all" className="px-3">Tất cả · {orders.length}</ToggleGroupItem>
            </ToggleGroup>
          </div>
          {list.length ? <Table key={`${show}-${round}`} orders={list} onPay={setAsk} /> : (
            <p className="rounded-xl border px-4 py-10 text-center text-sm text-muted-foreground">
              {show === "pending" ? "Không có đơn nào đang chờ tiền." : show === "paid" ? "Chưa có đơn nào đã trả." : "Chưa có đơn nào."}
            </p>
          )}
        </>
      )}

      <Dialog open={Boolean(ask)} onOpenChange={(v) => !v && !busy && setAsk(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{ask && ask.length > 1 ? `Đã nhận tiền cho ${ask.length} đơn?` : "Đã nhận tiền?"}</DialogTitle>
            <DialogDescription>Chỉ bấm khi app ngân hàng đã báo đủ tiền với đúng nội dung. Không hoàn tác được trên trang này.</DialogDescription>
          </DialogHeader>
          <ul className="grid gap-1.5 text-sm">
            {ask?.map((o) => (
              <li key={o.code} className="flex items-baseline justify-between gap-4 rounded-lg border px-3 py-2">
                <span><code className="font-mono font-semibold">{o.code}</code> <span className="text-muted-foreground">{o.name || o.email}</span></span>
                <span className="font-mono tabular-nums">{vnd(o.amount)}</span>
              </li>
            ))}
          </ul>
          {ask && ask.length > 1 && <p className="text-right text-sm">Tổng <b className="font-mono">{vnd(ask.reduce((s, o) => s + o.amount, 0))}</b></p>}
          <DialogFooter>
            <Button variant="outline" onClick={() => setAsk(null)} disabled={busy}>Huỷ</Button>
            <Button onClick={confirm} disabled={busy}>{busy ? <LoaderIcon className="animate-spin" /> : <CheckIcon />} Đã nhận tiền</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Tile({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <Card className="gap-1 py-4">
      <CardHeader className="px-4"><CardDescription>{label}</CardDescription><CardTitle className="font-mono text-2xl tabular-nums">{value}</CardTitle></CardHeader>
      <CardContent className="px-4 text-xs text-muted-foreground">{sub}</CardContent>
    </Card>
  )
}

/** What the last press did: which orders turned paid, which had been already, and what needs a refund. */
function Done({ results, onClose }: { results: Result[]; onClose: () => void }) {
  const ok = results.filter((r) => r.ok), gone = results.filter((r) => !r.ok)
  const warn = ok.flatMap((r) => r.notes.map((n) => `${r.code} ${NOTES[n] ?? n}`))
  return (
    <Alert className={`mt-5 ${warn.length ? "border-gold/60" : ""}`}>
      {warn.length ? <TriangleAlertIcon /> : <CheckIcon />}
      <AlertTitle>{ok.length ? `Đã xác nhận ${ok.map((r) => r.code).join(", ")}` : "Không có đơn nào được xác nhận"}</AlertTitle>
      <AlertDescription>
        {warn.map((w) => <p key={w}>{w}</p>)}
        {gone.length > 0 && <p>{gone.map((r) => r.code).join(", ")} không còn chờ tiền (đã xác nhận rồi, hoặc không có).</p>}
        <button type="button" onClick={onClose} className="mt-1 underline underline-offset-2">Ẩn</button>
      </AlertDescription>
    </Alert>
  )
}

function Table({ orders, onPay }: { orders: Order[]; onPay: (o: Order[]) => void }) {
  const [sel, setSel] = useState<string[]>([])
  const rows = useMemo<Row[]>(() => orders.map((o) => ({
    // Orders from before the name was asked: the start of the email, or "Đơn cũ".
    id: o.code, code: o.code, customer: o.name || o.email.split("@")[0] || "Đơn cũ", email: o.email, what: o.what, amount: o.amount, created: o.created,
    act: "", o,
  })), [orders])
  const byCode = useMemo(() => new Map(orders.map((o) => [o.code, o])), [orders])
  const chosen = sel.map((c) => byCode.get(c)).filter((o): o is Order => Boolean(o && o.status === "pending"))

  const columns: Column<Row>[] = [
    { key: "code", label: "Mã", width: 112, render: (r) => <span className="grid"><code className="font-mono text-[13px] font-semibold">{r.code}</code><small className="text-muted-foreground">{KIND[r.o.kind]} · {r.o.lang === "en" ? "EN" : "VI"}</small></span> },
    { key: "customer", label: "Khách", type: "person" },
    { key: "email", label: "Email", render: (r) => (r.email ? <a href={`mailto:${r.email}`} className="break-all underline-offset-2 hover:underline">{r.email}</a> : <span className="text-muted-foreground">—</span>) },
    { key: "what", label: "Mua gì", render: (r) => <What o={r.o} /> },
    { key: "amount", label: "Số tiền", type: "number", width: 112, format: { style: "currency", currency: "VND" } },
    { key: "created", label: "Tạo lúc", type: "date", width: 112, render: (r) => <span className="text-[13px] tabular-nums text-muted-foreground">{time(r.created)}</span> },
    { key: "act", label: "", sortable: false, width: 128, align: "right", render: (r) => r.o.status === "pending"
      ? <Button size="sm" onClick={() => onPay([r.o])}>Đã nhận tiền</Button>
      : <span className="inline-grid text-right text-[12px] leading-tight tabular-nums text-muted-foreground"><span className="font-medium text-[#2b8a3e] dark:text-[#69db7c]">✓ Đã trả{r.o.via === "polar" && " · Polar"}</span>{time(r.o.paid_at)}</span> },
  ]

  return (
    <SmartTable<Row>
      columns={columns} rows={rows} pageSize={20} locale="vi-VN" labels={LABELS}
      accent="var(--gold)" style={{ background: "var(--card)" }}
      onSelectionChange={setSel}
      actions={[
        ...(chosen.length ? [{ label: `Đã nhận tiền (${chosen.length})`, onClick: () => onPay(chosen) }] : []),
        { label: "Xuất CSV", onClick: (ids: string[]) => download(ids.map((c) => byCode.get(c)).filter((o): o is Order => Boolean(o))) },
      ]}
    />
  )
}

/** What was bought, and what goes with it: the card, the brief, the downloads, the buyer's page. */
function What({ o }: { o: Order }) {
  return (
    <span className="grid gap-0.5 text-[13.5px]">
      <span>{o.what}</span>
      {o.card && <small className="text-muted-foreground">Thẻ: {o.card.name} ({o.card.status})</small>}
      {o.downloads != null && o.status === "paid" && <small className="text-muted-foreground">Tải {o.downloads} lần</small>}
      {o.brief && (
        <details className="text-[12.5px]">
          <summary className="cursor-pointer text-muted-foreground">Brief</summary>
          <p className="mt-1 whitespace-pre-wrap">{o.brief}</p>
          {o.refs && <p className="mt-1 break-all whitespace-pre-wrap text-muted-foreground">{o.refs}</p>}
        </details>
      )}
      {o.link && <a href={o.link} target="_blank" rel="noreferrer" className="text-[12px] text-muted-foreground underline underline-offset-2">trang của khách</a>}
    </span>
  )
}

/** The selected orders as a CSV file, the same columns as the Worker's. */
function download(list: Order[]) {
  const cell = (v: unknown) => {
    const s = String(v ?? "")
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
    return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
  }
  const head = ["code", "kind", "what", "amount", "status", "name", "email", "lang", "created", "paid_at", "via"]
  const lines = list.map((o) => [o.code, o.kind, o.what, o.amount, o.status, o.name, o.email, o.lang, o.created, o.paid_at, o.via].map(cell).join(","))
  const url = URL.createObjectURL(new Blob([`\ufeff${[head.join(","), ...lines].join("\r\n")}\r\n`], { type: "text/csv;charset=utf-8" }))
  const a = Object.assign(document.createElement("a"), { href: url, download: "vnlogos-orders-selected.csv" })
  a.click()
  URL.revokeObjectURL(url)
}
