// Where the page views come from: the map, every country, the referrers by kind, the pages, and what a
// view leads to. All from the site's own events (/stats/api), since launch; each row also says how many
// of its views are from the last 7 days.
import { useMemo, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { TRAY } from "@/components/site/page-kit"
import { flagOf } from "@/components/stats/flags"
import type { Model } from "@/components/stats/numbers"
import { Bar, Empty, Num, Panel, pct, Problem, sum } from "@/components/stats/plots"
import { heatAt, MAP_H, MAP_W, SEA, worldMap } from "@/components/stats/world"
import { failed, fmt, metaOf, type Board, type Row } from "@/lib/stats"
import { techById } from "@/lib/tech"

const SHORT: Record<string, string> = { HK: "Hồng Kông", MO: "Ma Cao" }
let region: Intl.DisplayNames | null = null
export function cname(k: string) {
  if (SHORT[k]) return SHORT[k]
  if (!known(k)) return "Không rõ"
  try { region ||= new Intl.DisplayNames(["vi"], { type: "region" }) } catch { /* old browser */ }
  return region?.of(k) || k
}
/** A real ISO country: Cloudflare marks unknown as XX and Tor as T1, and an empty country is "?". */
const known = (k: string) => /^[A-Z]{2}$/.test(k) && k !== "XX" && k !== "T1"
/** Countries by views, most first (ties by name); every unknown origin merged into one "?" row at the end. */
export function orderCountries(rows: Row[]): Row[] {
  const m = new Map<string, number>()
  for (const r of rows) { const k = known(r.k) ? r.k : "?"; m.set(k, (m.get(k) || 0) + r.n) }
  const out = [...m].filter(([k]) => k !== "?").map(([k, n]) => ({ k, n })).sort((a, b) => b.n - a.n || cname(a.k).localeCompare(cname(b.k), "vi"))
  return m.has("?") ? [...out, { k: "?", n: m.get("?") ?? 0 }] : out
}

export function Flag({ code }: { code: string }) {
  const src = flagOf(code)
  const box = "h-[15px] w-5 flex-none rounded-[3px] object-cover shadow-[0_0_0_1px_rgb(0_0_0/.12)]"
  return src ? <img src={src} alt="" width={20} height={15} loading="lazy" className={box} /> : <span aria-hidden className={cn(box, "bg-well")} />
}

const SECTION: [RegExp, string][] = [
  [/^\/$/, "Trang chủ"], [/^\/icons\/$/, "Icon"], [/^\/logos\/$/, "Thư viện logo"], [/^\/logos\/tech\/$/, "Logo công nghệ"], [/^\/logos\/global\/$/, "Logo quốc tế"],
  [/^\/docs\/$/, "Tài liệu"], [/^\/request\/$/, "Xin logo"], [/^\/(di-san|heritage)\/$/, "Di sản"], [/^\/sponsor\/$/, "Tài trợ"], [/^\/sponsor\/pay\/$/, "Trả tiền tài trợ"],
  [/^\/stats\/$/, "Thống kê"], [/^\/payments\/$/, "Logo thanh toán"], [/^\/skills\/$/, "Skills cho AI"], [/^\/claim\/$/, "Nhận logo"], [/^\/open\/$/, "Số liệu mở"],
]
/** A page's name with its language, or its path when it has no name of its own. */
export function pageName(path: string) {
  const [, lang, rest] = /^\/(vi|fr|hi|ja|ko|zh)(\/.*)$/.exec(path) ?? [undefined, "", path]
  const item = /^\/(logo|tech)\/([a-z0-9-]+)\/$/.exec(rest)
  const name = item ? (item[1] === "tech" ? techById.get(item[2])?.name : metaOf(item[2])?.name) : SECTION.find(([re]) => re.test(rest))?.[1]
  return name ? `${item ? "Logo " : ""}${name}${lang ? ` (${lang})` : ""}` : path
}

/** One row of a full list: the name, its views and share, and the last 7 days. */
function Line({ rank, name, n, share, len, week }: { rank?: number; name: ReactNode; n: number; share: string; len: number; week?: number }) {
  return (
    <li className="grid grid-cols-1 gap-1.5 py-[6px]">
      <span className="flex items-center gap-2.5 text-[14px] leading-5 tabular-nums">
        {rank != null && <span className="w-5 flex-none text-right text-[12.5px] text-muted-foreground">{rank}</span>}
        <span className="flex min-w-0 flex-1 items-center gap-2.5 font-semibold">{name}</span>
        <span>{fmt(n)}</span>
        <span className="w-[46px] text-right text-[13px] text-muted-foreground">{share}</span>
        <span className="w-[52px] text-right text-[13px] text-muted-foreground">{week ? `+${fmt(week)}` : "·"}</span>
      </span>
      <Bar share={len} />
    </li>
  )
}
const COLS = <span className="text-[13px] text-muted-foreground">lượt xem, tỉ lệ, 7 ngày qua</span>
const weekOf = (rows?: Row[]) => { const m = new Map((rows ?? []).map((r) => [r.k, r.n])); return (k: string) => m.get(k) }

export function Geo({ data, m }: { data: Board; m: Model }) {
  const ev = data.events
  if (failed(ev)) return <div className={TRAY}><Panel><Problem text={ev.error} /></Panel></div>
  const rows = orderCountries(ev.countries), views = ev.views ?? sum(rows.map((r) => r.n))
  const cw = weekOf(orderCountries(ev.week?.countries ?? [])), pw = weekOf(ev.week?.pages)
  const real = rows.filter((r) => known(r.k))
  return (
    <div className={cn(TRAY, "grid gap-2 lg:grid-cols-3")}>
      {rows.length > 0 && <WorldCard rows={rows} views={views} />}
      <Refs rows={ev.refs} week={weekOf(ev.week?.refs)} views={views} />
      <Use m={m} />
      <Panel title={`${real.length} quốc gia`} aside={COLS} className="lg:col-span-3">
        <ol className="sv-cols sm:columns-2 lg:columns-3 2xl:columns-4">
          {rows.map((r, i) => <Line key={r.k} rank={known(r.k) ? i + 1 : undefined} name={<><Flag code={r.k} /><span className="min-w-0 [overflow-wrap:anywhere]">{cname(r.k)}</span></>} n={r.n} share={pct(r.n, views)} len={r.n / rows[0].n} week={cw(r.k)} />)}
        </ol>
      </Panel>
      <Panel title="Trang được xem" note={`${ev.pages.length} trang đứng đầu.`} aside={COLS} className="lg:col-span-3">
        {!ev.pages.length ? <Empty /> : (
          <ol className="sv-cols xl:columns-2">
            {ev.pages.map((r, i) => {
              const name = pageName(r.k)
              return <Line key={r.k} rank={i + 1} name={<span className="min-w-0 [overflow-wrap:anywhere]" title={r.k}>{name}{name !== r.k && <span className="ml-2 text-[12.5px] font-medium text-muted-foreground">{r.k}</span>}</span>} n={r.n} share={pct(r.n, views)} len={r.n / ev.pages[0].n} week={pw(r.k)} />
            })}
          </ol>
        )}
      </Panel>
    </div>
  )
}

/** What page views lead to, live: each action against the views. */
function Use({ m }: { m: Model }) {
  const rows: [string, number][] = [
    ["Xem trang", m.views], ["Tải file", m.act(["download"])], ["Copy mã SVG", m.act(["copy-svg"])],
    ["Copy link", m.act(["copy-url"])], ["Copy màu", m.act(["copy-hex"])], ["Copy code", m.act(["copy-code"])],
  ]
  return (
    <Panel title="Từ xem tới dùng" note="Số lần mỗi việc xảy ra trên vnlogos.com từ ngày ra mắt, so với lượt xem trang." className="lg:col-span-2">
      <ul className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
        {rows.map(([l, n], i) => (
          <li key={l} className="grid gap-2">
            <span className="flex items-baseline justify-between gap-3"><span className="text-[14px] font-semibold">{l}</span><span className="text-[13px] text-muted-foreground tabular-nums">{i ? pct(n, m.views) : ""}</span></span>
            <span className="text-[28px] leading-none font-bold tracking-[-1px]"><Num value={n} /></span>
            <Bar share={m.views ? n / m.views : 0} />
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function WorldCard({ rows, views }: { rows: Row[]; views: number }) {
  const map = useMemo(worldMap, [])
  const [hi, setHi] = useState<string | null>(null)
  const by = new Map(rows.map((r, i) => [r.k, { n: r.n, rank: i + 1 }]))
  const max = rows[0].n
  const pick = hi && by.has(hi) ? hi : rows[0].k
  const cur = by.get(pick)!, at = map.at(pick)
  const fill = (n: number) => heatAt(Math.log(Math.max(1, n)) / Math.log(Math.max(2, max)))
  const set = (k?: string) => (k && by.has(k) ? () => setHi(k) : undefined)
  const lands = map.countries.map((c, i) => {
    const on = c.a2 === pick, n = c.a2 ? by.get(c.a2)?.n : undefined
    return <path key={i} d={c.d} onMouseEnter={set(c.a2)} onClick={set(c.a2)} vectorEffect="non-scaling-stroke" strokeLinejoin="round"
      style={{ fill: n ? fill(n) : "var(--sv-none)", stroke: on ? "var(--sv-1)" : "var(--card)", strokeWidth: on ? 1.6 : 0.6, transition: "fill .4s" }} />
  })
  const dots = (scale: number) => map.dots.filter((d) => by.has(d.a2)).map((d) => (
    <circle key={d.a2} cx={d.x} cy={d.y} r={5 / scale} onMouseEnter={set(d.a2)} onClick={set(d.a2)} vectorEffect="non-scaling-stroke" strokeWidth={1.6}
      style={{ fill: fill(by.get(d.a2)!.n), stroke: d.a2 === pick ? "var(--sv-1)" : "var(--card)" }} />
  ))
  const S = 2.2, IW = 214, IH = 156, IX = 2, IY = MAP_H - IH - 2
  return (
    <Panel title="Người xem ở đâu" className="lg:col-span-2" aside={
      <span className="flex items-center gap-2.5 text-[13px] text-muted-foreground tabular-nums">1<span className="h-2 w-32 rounded-full" style={{ background: "linear-gradient(90deg, var(--sv-lo), var(--sv-hi))" }} />{fmt(max)} lượt, thang log</span>
    }>
      <p className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px]" aria-live="polite">
        <Flag code={pick} /><strong>{cname(pick)}</strong><span className="text-muted-foreground tabular-nums">hạng {cur.rank}, {fmt(cur.n)} lượt xem, {pct(cur.n, views)}</span>
      </p>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="my-auto block h-auto w-full" role="img" onMouseLeave={() => setHi(null)} aria-label={`Bản đồ lượt xem trang theo quốc gia; ${cname(rows[0].k)} nhiều nhất với ${fmt(max)} lượt. Số của từng nước ở danh sách bên dưới.`}>
        <clipPath id="sv-sea"><rect x={IX} y={IY} width={IW} height={IH} rx={16} /></clipPath>
        {lands}{dots(1)}
        {/* Southeast Asia, enlarged, in the empty corner of the Pacific. */}
        <g className="hidden md:inline">
          <rect x={IX} y={IY} width={IW} height={IH} rx={16} fill="var(--well)" />
          <g clipPath="url(#sv-sea)"><g transform={`translate(${IX + IW / 2 - (SEA.x + SEA.w / 2) * S} ${IY + IH / 2 - (SEA.y + SEA.h / 2) * S}) scale(${S})`}>{lands}{dots(S)}</g></g>
        </g>
        {at && <circle cx={at.x} cy={at.y} r={3.4} fill="var(--sv-1)" stroke="var(--card)" strokeWidth={1.6} vectorEffect="non-scaling-stroke" pointerEvents="none" />}
      </svg>
    </Panel>
  )
}

const GROUPS: [string, (k: string) => boolean][] = [
  ["Facebook", (k) => /(^|\.)facebook\.com$/.test(k)],
  ["Google tìm kiếm", (k) => /^(www\.)?google\.[a-z.]+$/.test(k) || k === "com.google.android.googlequicksearchbox"],
  ["GitHub", (k) => k === "github.com" || k.endsWith(".github.io")],
  ["Trợ lý AI", (k) => ["chatgpt.com", "gemini.google.com", "l.meta.ai", "claude.ai", "www.perplexity.ai", "perplexity.ai", "copilot.microsoft.com"].includes(k)],
  ["Tìm kiếm khác", (k) => /(^|\.)bing\.com$|coccoc\.com$|baidu\.com$|duckduckgo\.com$|yandex\.|search\.yahoo\./.test(k)],
  ["Mạng xã hội, chat", (k) => ["t.co", "x.com", "l.threads.com", "chat.zalo.me", "www.reddit.com", "out.reddit.com", "l.instagram.com", "www.linkedin.com", "lnkd.in"].includes(k)],
  ["Trang khác", () => true],
]

function Refs({ rows, week, views }: { rows: Row[]; week: (k: string) => number | undefined; views: number }) {
  const tot = sum(rows.map((r) => r.n))
  const sums = new Map<string, number>()
  for (const r of rows) { const g = GROUPS.find(([, is]) => is(r.k))![0]; sums.set(g, (sums.get(g) || 0) + r.n) }
  return (
    <Panel title="Nguồn truy cập" note={`Ít nhất ${pct(tot, views)} lượt xem đến từ một trang khác. Phần còn lại vào thẳng nên không có nguồn.`} className="lg:row-span-2">
      {!rows.length ? <Empty /> : (
        <>
          <ul className="mb-5 grid grid-cols-2 gap-x-6 gap-y-1.5 rounded-[19px] bg-well p-4 text-[13.5px] leading-5 max-[420px]:grid-cols-1">
            {[...sums].sort((a, b) => b[1] - a[1]).map(([g, n]) => <li key={g} className="flex justify-between gap-2"><span className="min-w-0 [overflow-wrap:anywhere]">{g}</span><strong className="tabular-nums">{pct(n, tot)}</strong></li>)}
          </ul>
          <ol>{rows.map((r) => <Line key={r.k} name={<span className="min-w-0 [overflow-wrap:anywhere]" title={r.k}>{r.k}</span>} n={r.n} share={pct(r.n, views)} len={r.n / rows[0].n} week={week(r.k)} />)}</ol>
        </>
      )}
    </Panel>
  )
}
