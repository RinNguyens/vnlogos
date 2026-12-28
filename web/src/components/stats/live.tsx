// The top of the stats page: what is happening on vnlogos.com now. The last hour minute by minute,
// today's totals, the newest events, and the hour's pages, countries and referrers. Fed by
// /stats/api/live every five seconds (use-stats.ts).
import { useMemo } from "react"
import { cn } from "@/lib/utils"
import { TRAY } from "@/components/site/page-kit"
import { Flag, cname, pageName } from "@/components/stats/geo"
import { Bar, compact, Minutes, Num, Panel } from "@/components/stats/plots"
import { ago, useNow } from "@/components/stats/poll"
import type { Feed } from "@/components/stats/use-stats"
import { failed, fmt, metaOf, type Action, type Board, type Row } from "@/lib/stats"
import { techById } from "@/lib/tech"

const DID: Record<Action, string> = { view: "Xem", download: "Tải file", "copy-svg": "Copy SVG", "copy-url": "Copy link", "copy-hex": "Copy màu", "copy-code": "Copy code" }
const itemName = (id: string) => (id.startsWith("tech:") ? techById.get(id.slice(5))?.name : metaOf(id)?.name)

export function LiveNow({ live, data }: { live: Feed; data: Board }) {
  const hour = live.minutes.reduce((s, m) => s + m.view, 0)
  const five = live.minutes.slice(-5).reduce((s, m) => s + m.view, 0)
  const today = live.now.slice(0, 10)
  // The larger of the two answers: a day only ever grows.
  const day = (acts: Action[]) => Math.max(...[live.days, failed(data.events) ? [] : data.events.daily].map((l) => l.filter((x) => x.d === today && acts.includes(x.a)).reduce((s, x) => s + x.n, 0)))
  const tiles: [string, number][] = [
    ["Xem trong 5 phút", five], ["Xem trong 60 phút", hour], ["Xem hôm nay", day(["view"])],
    ["Tải file hôm nay", day(["download"])], ["Copy hôm nay", day(["copy-svg", "copy-url", "copy-hex", "copy-code"])],
  ]
  return (
    <section id="truc-tiep" aria-label="Trực tiếp" className={cn(TRAY, "mt-8 grid scroll-mt-24 gap-2 lg:grid-cols-6")}>
      <Panel className="lg:col-span-4">
        <dl className="mb-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5">
          {tiles.map(([l, v], i) => (
            <div key={l} className={cn("flex flex-col-reverse justify-end gap-1", i === 0 && "max-sm:col-span-2")}>
              <dt className="text-[13px] leading-[18px] text-muted-foreground">{l}</dt>
              <dd className={cn("text-[34px] leading-none font-bold tracking-[-1.2px]", i === 0 && "max-sm:text-[56px] max-sm:tracking-[-2.4px]")}><Num value={v} /></dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto">
          <Minutes data={live.minutes} />
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted-foreground">
            <span className="flex items-center gap-2"><span className="size-2.5 rounded-[3px] bg-(--sv-1)" />Lượt xem mỗi phút</span>
            <span className="flex items-center gap-2"><span className="size-2.5 rounded-[3px] bg-(--sv-2)" />Tải và copy</span>
          </p>
        </div>
      </Panel>
      <FeedCard live={live} />
      <Hour title="Trang đang được xem" rows={live.pages} name={(k) => <span className="min-w-0 [overflow-wrap:anywhere]" title={k}>{pageName(k)}</span>} />
      <Hour title="Nước đang xem" rows={live.countries} name={(k) => <><Flag code={k} /><span className="min-w-0 [overflow-wrap:anywhere]">{cname(k)}</span></>} />
      <Hour title="Đến từ" rows={live.refs} name={(k) => <span className="min-w-0 [overflow-wrap:anywhere]">{k}</span>} empty="Một giờ qua chưa ai đến từ trang khác." />
    </section>
  )
}

function FeedCard({ live }: { live: Feed }) {
  const now = useNow()
  // The server's clock, carried on by this browser's: the two need not agree.
  const clock = Date.parse(live.now) + Math.max(0, now - live.got)
  // Two events alike in the same second still get a key each, counted from the oldest so it never shifts.
  const rows = useMemo(() => {
    const seen = new Map<string, number>()
    return [...live.feed].reverse().map((e) => {
      const base = [e.t, e.a, e.id, e.p, e.c].join("|"), k = seen.get(base) ?? 0
      seen.set(base, k + 1)
      return { ...e, key: `${base}|${k}` }
    }).reverse()
  }, [live.feed])
  return (
    <Panel title="Vừa xảy ra" className="lg:col-span-2">
      {!rows.length ? <p className="text-sm text-muted-foreground">Một giờ qua chưa có lượt nào.</p> : (
        <ol className="-my-1.5">
          {rows.map((e) => (
            <li key={e.key} className="sv-new flex items-center gap-3 py-1.5 text-[14px] leading-5">
              <Flag code={e.c} />
              <span className="min-w-0 flex-1 truncate" title={`${e.p}${e.r ? ` · từ ${e.r}` : ""}`}>
                <span className={e.a === "view" ? "text-muted-foreground" : "font-bold"}>{DID[e.a]}</span> {(e.id && itemName(e.id)) || pageName(e.p)}
                {e.r && <span className="text-muted-foreground"> · {e.r}</span>}
              </span>
              <span className="flex-none text-[12.5px] text-muted-foreground tabular-nums">{now ? ago(clock - Date.parse(e.t)) : ""}</span>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}

function Hour({ title, rows, name, empty = "Một giờ qua chưa có lượt xem." }: { title: string; rows: Row[]; name: (k: string) => React.ReactNode; empty?: string }) {
  const max = rows[0]?.n || 1
  return (
    <Panel title={title} aside={<span className="text-[13px] text-muted-foreground">60 phút qua</span>} className="lg:col-span-2">
      {!rows.length ? <p className="text-sm text-muted-foreground">{empty}</p> : (
        <ol className="grid gap-2.5">
          {rows.map((r) => (
            <li key={r.k} className="grid grid-cols-1 gap-1.5">
              <span className="flex items-center gap-2.5 text-[14px] leading-5"><span className="flex min-w-0 flex-1 items-center gap-2.5 font-semibold">{name(r.k)}</span><span className="tabular-nums" title={fmt(r.n)}>{r.n < 10000 ? fmt(r.n) : compact(r.n)}</span></span>
              <Bar share={r.n / max} />
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}
