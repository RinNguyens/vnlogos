// The owner's list of searches that found no logo (/stats/searches/, behind the /stats/ sign-in), the most
// wanted first, to pick what to add next. Each text is searched again here, in the whole library as it is
// now: one that finds something (added since) moves to "Đã có" by itself. Live like the orders page (poll.ts). Data: worker/searches.js.
import { useMemo, useState } from "react"
import { ArrowUpRightIcon, SearchIcon, Trash2Icon } from "lucide-react"
import { cn } from "@/lib/utils"
import { CARD, FOCUS, NOTE, PAGE_X, PILL, PILL_ON_TRAY, TRAY } from "@/components/site/page-kit"
import { StatsHeader } from "@/components/stats/header"
import { LiveStatus } from "@/components/stats/live-status"
import { useFresh } from "@/components/stats/poll"
import { search } from "@/lib/data"
import { library } from "@/lib/library"
import { dayLabel, fmt } from "@/lib/stats"

type Row = { text: string; today: number; week: number; month: number; total: number; first: string; last: string }
type Data = { stamp: string; today: string; kinds: number; keep: number; rows: Row[] }
type Span = "today" | "week" | "month" | "total"
type Show = "missing" | "found"

const PAGE_ROWS = 50
const ICON_BUTTON = cn("inline-flex size-11 flex-none items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50 [&_svg]:size-[17px]", FOCUS)

export function SearchesPage() {
  const { data, error, got, reload } = useFresh<Data>("/stats/searches/api")
  const [span, setSpan] = useState<Span>("month")
  const [show, setShow] = useState<Show>("missing")
  const [shown, setShown] = useState(PAGE_ROWS)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState("")

  const rows = useMemo(() => (data?.rows ?? []).map((r) => ({ ...r, hit: search(r.text, library).at(0) })), [data])
  const inSpan = useMemo(() => rows.filter((r) => r[span] > 0).sort((a, b) => b[span] - a[span] || b.last.localeCompare(a.last)), [rows, span])
  const missing = inSpan.filter((r) => !r.hit), found = inSpan.filter((r) => r.hit)
  const list = show === "missing" ? missing : found

  const forget = async (texts: string[]) => {
    setBusy(true)
    setFailed("")
    try {
      const r = await fetch("/stats/searches/api", { credentials: "same-origin", method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "forget", texts }) })
      if (r.status === 401) location.assign("/stats/login/")
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      await reload()
    } catch (e) { setFailed((e as Error).message) } finally { setBusy(false) }
  }

  return (
    <div className="sv min-h-screen font-medium">
      <StatsHeader at="/stats/searches/" />
      <main className={cn("mx-auto max-w-frame pb-28", PAGE_X)}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pt-8 sm:pt-10">
          <h1 className="text-[34px] leading-[1.08] font-bold tracking-[-1.4px] min-[861px]:text-[46px]">Tìm không thấy</h1>
          <LiveStatus got={got} error={error} idle="Đang tải danh sách" className="min-h-11 px-4.5 text-[14.5px]" />
        </div>
        <p className="mt-4 max-w-[64ch] text-[17px] leading-7 text-pretty text-muted-foreground">Những gì khách tìm trên vnlogos mà chưa có logo, nhiều lượt nhất ở trên. Thêm logo xong, mục đó tự chuyển sang “Đã có” sau khi deploy.</p>

        {(failed || (error && !data)) && <p role="alert" className="mt-6 rounded-[22px] bg-muted px-5 py-4 text-[14.5px] leading-[22px]"><b>{failed ? "Chưa bỏ được" : "Không tải được danh sách"}:</b> {failed || error}</p>}

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Pick label="Lọc" value={show} onChange={(v) => { setShow(v); setShown(PAGE_ROWS) }} options={[["missing", `Chưa có ${data ? fmt(missing.length) : ""}`], ["found", `Đã có ${data ? fmt(found.length) : ""}`]]} />
          <Pick label="Khoảng thời gian" value={span} onChange={(v) => { setSpan(v); setShown(PAGE_ROWS) }} options={[["today", "Hôm nay"], ["week", "7 ngày"], ["month", "30 ngày"], ["total", `${data?.keep ?? 180} ngày`]]} />
          {show === "found" && found.length > 0 && (
            <button type="button" className={cn(PILL, "sm:ml-auto")} disabled={busy} onClick={() => void forget(found.map((r) => r.text))}><Trash2Icon aria-hidden="true" />Bỏ {fmt(found.length)} mục đã có</button>
          )}
        </div>

        <section aria-label={show === "missing" ? "Chưa có logo" : "Đã có logo"} className={cn(TRAY, "mt-4")}>
          <div className={cn(CARD, "p-2 sm:p-3")}>
            {list.length > 0 ? (
              <ol>
                {list.slice(0, shown).map((r) => (
                  <li key={r.text} className="flex items-center gap-2 rounded-[19px] py-1.5 pr-1 pl-3 transition-colors hover:bg-well/60 sm:gap-4 sm:pl-4">
                    <span className="min-w-0 flex-1 py-1">
                      <span className="block truncate text-[15.5px] leading-[22px] font-bold" title={r.text}>{r.text}</span>
                      <span className="block truncate text-[13px] leading-[19px] text-muted-foreground tabular-nums">
                        {r.hit ? <a href={`/${r.hit.url}`} className="text-foreground underline underline-offset-3">{r.hit.name}</a> : r.first === r.last ? dayLabel(r.last) : `${dayLabel(r.first)} đến ${dayLabel(r.last)}`}
                      </span>
                    </span>
                    <span className="flex-none text-[15.5px] font-bold tabular-nums">{fmt(r[span])}<span className="text-[13px] font-medium text-muted-foreground"> lượt</span></span>
                    <span className="flex flex-none">
                      {!r.hit && <a href={`https://www.google.com/search?q=${encodeURIComponent(`${r.text} logo svg`)}`} target="_blank" rel="noreferrer noopener" className={ICON_BUTTON} aria-label={`Tìm “${r.text}” trên Google`} title="Tìm trên Google"><ArrowUpRightIcon /></a>}
                      <button type="button" className={ICON_BUTTON} disabled={busy} onClick={() => void forget([r.text])} aria-label={`Bỏ “${r.text}”`} title="Bỏ khỏi danh sách"><Trash2Icon /></button>
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="px-5 py-14 text-center">
                <SearchIcon className="mx-auto size-5 text-muted-foreground" aria-hidden="true" />
                <p className="mt-3 text-[15.5px] font-bold">{!data ? "Đang tải…" : show === "missing" ? "Chưa có lượt tìm nào không thấy" : "Chưa có mục nào"}</p>
              </div>
            )}
          </div>
          {list.length > shown && <div className="flex justify-center pt-2"><button type="button" className={PILL_ON_TRAY} onClick={() => setShown(shown + PAGE_ROWS)}>Xem thêm {fmt(Math.min(PAGE_ROWS, list.length - shown))}</button></div>}
        </section>
        <p className={cn(NOTE, "mt-4 max-w-[80ch]")}>Chỉ có chữ đã tìm, ngày và số lượt, giữ {data?.keep ?? 180} ngày. Lượt tìm có email hoặc dãy từ sáu chữ số không được ghi.{data && data.kinds > data.rows.length && ` Đang xem ${fmt(data.rows.length)} trong ${fmt(data.kinds)} mục, nhiều lượt nhất trong 30 ngày.`}</p>
      </main>
    </div>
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
