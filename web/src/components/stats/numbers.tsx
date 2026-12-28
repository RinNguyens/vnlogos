// The six measures counted a day since launch (jsDelivr downloads and bandwidth, npm, PyPI, page views
// and Cloudflare visitors), every one drawn, plus GitHub's stars, and four readings of the numbers.
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { TRAY } from "@/components/site/page-kit"
import { logoUses } from "@/components/stats/logos"
import { Days, n1, Num, Panel, pct, Problem, sum } from "@/components/stats/plots"
import { dayLabel, failed, fmt, LAUNCH, type Action, type Board, type Day, type Source } from "@/lib/stats"

export const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10)
/** Semantic versions, oldest first. */
export const semver = (a: string, b: string) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] }
export const clock = (iso: string) => new Date(iso).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" })

type Key = "cdn" | "bw" | "npm" | "pypi" | "view" | "visitors"
export type Measure = { k: Key; title: string; note: string; unit: string; dec?: boolean; days: Day[]; running: boolean; error?: string; source: Source }
export type Model = { measures: Record<Key, Measure>; releases: Record<string, string>; released: Record<string, string>; act: (a: Action[]) => number; views: number }

/** Every source on one line of days, from launch to today (UTC). */
export function model(data: Board): Model {
  const { events: ev, zone, cdn, npm } = data
  const pypi = data.pypi ?? { error: "Chưa có PyPI" }
  const today = [data.generated.slice(0, 10), ...(failed(ev) ? [] : ev.daily.map((x) => x.d))].sort().at(-1)!
  const dates: string[] = []
  for (let d = LAUNCH; d <= today; d = addDays(d, 1)) dates.push(d)
  /** One value a day: null after `through`, before `from`, and everywhere if the source failed. */
  const col = (list: { d: string; n: number }[] | null, through?: string, from?: string): Day[] => {
    const m = new Map<string, number>()
    for (const r of list ?? []) m.set(r.d, (m.get(r.d) || 0) + r.n)
    return dates.map((d) => ({ d, n: !list || (through && d > through) || (from && d < from) ? null : m.get(d) ?? 0 }))
  }
  const err = (x: unknown) => (failed(x) ? x.error : undefined)
  const rank = !failed(cdn) && cdn.rank ? `, hạng ${fmt(cdn.rank)} trong các gói npm` : ""
  const list: Measure[] = [
    { k: "cdn", source: "cdn", title: "Lượt tải qua CDN", note: `Mọi file gọi qua cdn.jsdelivr.net${rank}`, unit: "lượt", running: false, error: err(cdn), days: failed(cdn) ? [] : col(cdn.daily, cdn.through) },
    { k: "bw", source: "cdn", title: "Băng thông CDN", note: "Dữ liệu jsDelivr đã gửi đi", unit: "MB", dec: true, running: false, error: err(cdn), days: failed(cdn) || !cdn.bandwidth ? [] : col(cdn.bandwidth.daily.map((x) => ({ d: x.d, n: x.n / 1e6 })), cdn.through) },
    { k: "npm", source: "npm", title: "Tải gói npm", note: !failed(npm) && npm.stale ? `npm install vnlogos, số lưu lúc ${clock(npm.stale)}` : "npm install vnlogos", unit: "lượt", running: false, error: failed(npm) ? npm.error : npm.note, days: failed(npm) ? [] : col(npm.daily, npm.through) },
    { k: "pypi", source: "pypi", title: "Tải gói PyPI", note: "pip install vnlogos, không tính mirror", unit: "lượt", running: false, error: err(pypi), days: failed(pypi) ? [] : col(pypi.daily, pypi.through, pypi.daily[0]?.d) },
    { k: "view", source: "events", title: "Lượt xem trang", note: "Trên vnlogos.com", unit: "lượt xem", running: true, error: err(ev), days: failed(ev) ? [] : col(ev.daily.filter((x) => x.a === "view")) },
    { k: "visitors", source: "zone", title: "Khách truy cập", note: "IP khác nhau mỗi ngày, cộng lại, kể cả bot", unit: "khách", running: true, error: err(zone), days: failed(zone) ? [] : col(zone.map((z) => ({ d: z.d, n: z.uniques }))) },
  ]
  const releases: Record<string, string> = {}, released: Record<string, string> = {}
  if (data.releases && !failed(data.releases)) for (const r of data.releases) { releases[r.at.slice(0, 10)] = `v${r.k}`; released[r.k] = r.at.slice(0, 10) }
  const act = (a: Action[]) => (failed(ev) ? 0 : ev.daily.filter((x) => a.includes(x.a)).reduce((s, x) => s + x.n, 0))
  return { measures: Object.fromEntries(list.map((m) => [m.k, m])) as Record<Key, Measure>, releases, released, act, views: act(["view"]) }
}

function MeasureCard({ m, data, marks, wide }: { m: Measure; data: Board; marks?: Record<string, string>; wide?: boolean }) {
  const f = (v: number) => (m.dec ? n1(v) : fmt(Math.round(v)))
  const counted = m.days.filter((d): d is { d: string; n: number } => d.n != null)
  // Averages, the week and the peak take whole days only: today is still being counted.
  const whole = m.running ? counted.slice(0, -1) : counted
  const week = whole.slice(-7), before = whole.slice(-14, -7)
  const now = sum(week.map((d) => d.n)), then = sum(before.map((d) => d.n))
  const last = counted.at(-1), peak = whole.length ? whole.reduce((a, b) => (b.n > a.n ? b : a)) : undefined
  const kept = data.kept?.[m.source]
  return (
    <Panel className={wide ? "sm:col-span-2" : ""}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] leading-5 font-bold">{m.title}</h3>
        {before.length === 7 && then > 0 && <span className="flex-none text-[13px] font-semibold text-muted-foreground tabular-nums" title={`7 ngày tới ${dayLabel(week.at(-1)!.d)}: ${f(now)}; 7 ngày liền trước: ${f(then)}`}>{now >= then ? "▲" : "▼"} {n1(Math.abs(now / then - 1) * 100)}% tuần qua</span>}
      </div>
      {m.error ? <div className="mt-4"><Problem text={m.error} /></div> : (
        <>
          <p className={cn("mt-3 font-bold tracking-[-1.6px]", wide ? "text-[46px] sm:text-[56px] sm:tracking-[-2.4px]" : "text-[40px]", "leading-none")}>
            <Num value={sum(counted.map((d) => d.n))} format={f} />{m.dec && <span className="ml-1.5 text-lg tracking-normal text-muted-foreground">{m.unit}</span>}
          </p>
          <p className="mt-2 mb-5 text-[13px] leading-[18px] text-muted-foreground">{m.note}{kept ? `. Nguồn đang lỗi, số lúc ${clock(kept)}` : ""}</p>
          <div className="mt-auto"><Days data={m.days} unit={m.unit} format={f} running={m.running} marks={marks} height={wide ? 230 : 160} label={m.title} /></div>
          <dl className="mt-4 grid grid-cols-3 gap-3 border-t pt-4 text-[12.5px] leading-[17px]">
            {([
              [last ? (m.running ? "Hôm nay" : `Ngày ${dayLabel(last.d)}`) : "Mới nhất", last ? f(last.n) : "–"],
              ["Trung bình ngày", whole.length ? f(sum(whole.map((d) => d.n)) / whole.length) : "–"],
              [peak ? `Cao nhất, ${dayLabel(peak.d)}` : "Cao nhất", peak ? f(peak.n) : "–"],
            ] as const).map(([l, v]) => <div key={l} className="flex flex-col-reverse justify-end gap-0.5"><dt className="text-muted-foreground">{l}</dt><dd className="text-[17px] leading-6 font-bold tracking-[-.4px] tabular-nums">{v}</dd></div>)}
          </dl>
        </>
      )}
    </Panel>
  )
}

export function Totals({ data, m }: { data: Board; m: Model }) {
  const g = data.github
  return (
    <div className={cn(TRAY, "grid gap-2 sm:grid-cols-2 xl:grid-cols-4")}>
      <MeasureCard m={m.measures.cdn} data={data} marks={m.releases} wide />
      <MeasureCard m={m.measures.view} data={data} />
      <MeasureCard m={m.measures.visitors} data={data} />
      <MeasureCard m={m.measures.bw} data={data} />
      <MeasureCard m={m.measures.npm} data={data} />
      <MeasureCard m={m.measures.pypi} data={data} />
      <Panel>
        <h3 className="text-[15px] leading-5 font-bold">Sao trên GitHub</h3>
        {failed(g) ? <div className="mt-4"><Problem text={g.error} /></div> : "note" in g ? <p className="mt-4 text-sm text-muted-foreground">{g.note}</p> : (
          <>
            <p className="mt-3 text-[40px] leading-none font-bold tracking-[-1.6px]">{g.stars == null ? "–" : <Num value={g.stars} />}</p>
            <p className="mt-2 mb-5 text-[13px] leading-[18px] text-muted-foreground">RinNguyens/vnlogos{data.kept?.github ? `. Nguồn đang lỗi, số lúc ${clock(data.kept.github)}` : ""}</p>
            <dl className="mt-auto">
              {([["Fork", g.forks], ["Xem repo, 14 ngày", g.views], ["Người xem, 14 ngày", g.uniques], ["Clone, 14 ngày", g.clones], ["Máy clone, 14 ngày", g.cloners]] as const).map(([l, v]) => (
                <div key={l} className="flex items-baseline justify-between gap-3 border-t py-2.5 text-[14px]"><dt className="text-muted-foreground">{l}</dt><dd className="text-[17px] font-bold tracking-[-.4px]">{v == null ? "–" : <Num value={v} />}</dd></div>
              ))}
            </dl>
          </>
        )}
      </Panel>
    </div>
  )
}

export function Readings({ data, m }: { data: Board; m: Model }) {
  const out: [string, ReactNode][] = []
  const { cdn } = data
  const days = m.measures.cdn.days.filter((d): d is { d: string; n: number } => d.n != null)
  const all = sum(days.map((d) => d.n))
  if (days.length > 1 && all > 0) {
    const top = days.reduce((a, b) => (b.n > a.n ? b : a))
    const last = days.filter((d) => m.releases[d.d] && d !== top).at(-1)
    out.push([pct(top.n, all), <>lượt tải CDN của cả {days.length} ngày rơi vào một ngày, {dayLabel(top.d)}{m.releases[top.d] ? `, hôm phát hành ${m.releases[top.d]}` : ""}.{last ? ` Hôm phát hành ${m.releases[last.d]} (${dayLabel(last.d)}) có ${fmt(last.n)} lượt.` : ""}</>])
  }
  if (!failed(cdn) && cdn.versions.length >= 3) {
    const vs = [...cdn.versions].sort((x, y) => semver(y.k, x.k)), tot = sum(vs.map((v) => v.n)), [latest, prev] = vs
    out.push([pct(sum(vs.filter((v) => semver(v.k, prev.k) < 0).map((v) => v.n)), tot), <>lượt tải CDN vẫn gọi bản cũ hơn {prev.k}. Bản mới nhất {latest.k} có {pct(latest.n, tot)}.</>])
  }
  if (!failed(cdn)) {
    const uses = logoUses(cdn.files), tot = sum(uses.map((u) => u.t)), vn = uses.filter((u) => u.kind !== "tech")
    if (tot) out.push([pct(tot - sum(vn.map((u) => u.t)), tot), <>lượt tải ở các file đứng đầu là logo công nghệ.{vn.length > 1 ? ` Ngoài ra, đứng đầu là ${vn[0].name} và ${vn[1].name}.` : ""}</>])
  }
  if (m.views) {
    const dl = m.act(["download"]), link = m.act(["copy-url", "copy-hex", "copy-code"]), svg = m.act(["copy-svg"])
    out.push([pct(dl + link + svg, m.views), <>số lần tải và copy so với lượt xem trang: tải file {pct(dl, m.views)}, copy link hay màu {pct(link, m.views)}, copy mã SVG {pct(svg, m.views)}.</>])
  }
  if (!out.length) return null
  return (
    <ul className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
      {out.map(([big, text], i) => (
        <li key={i}><p className="text-[30px] leading-none font-bold tracking-[-1px] tabular-nums">{big}</p><p className="mt-2.5 max-w-[42ch] text-[15px] leading-[23px] text-pretty text-muted-foreground">{text}</p></li>
      ))}
    </ul>
  )
}
