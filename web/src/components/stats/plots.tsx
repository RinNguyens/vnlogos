// The stats page's charts and small pieces, drawn as SVG in the page's ink. A day a source has not
// counted yet (n null) is left out and marked "chưa có số", never drawn as 0; the day still running is
// joined by a dashed line. New numbers move the marks in place; only the first draw is revealed.
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { area, curveMonotoneX, line } from "d3-shape"
import { scaleLinear } from "d3-scale"
import { cn } from "@/lib/utils"
import { CARD } from "@/components/site/page-kit"
import { dayLabel, fmt, type Day } from "@/lib/stats"

export const compact = (n: number) => n.toLocaleString("vi-VN", { notation: "compact", maximumFractionDigits: 1 })
export const fullDay = (d: string) => d.split("-").reverse().join("/")
export const n1 = (v: number) => v.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
export const pct = (a: number, b: number) => (b ? `${n1((a / b) * 100)}%` : "–")
export const sum = (a: (number | null)[]) => a.reduce<number>((s, v) => s + (v ?? 0), 0)

/** The element's width, kept in step with the layout, so text in the SVG is never stretched. */
function useWidth<T extends HTMLElement>(fallback: number) {
  // The element itself is the state: a chart that starts empty is measured when it first appears.
  const [el, setEl] = useState<T | null>(null)
  const [w, setW] = useState(fallback)
  useEffect(() => {
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(160, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [el])
  return [setEl, w] as const
}

/** Arrow keys move along the marks of a chart; Home and End jump to the ends; Escape leaves it. */
function stepKeys(len: number, at: number | null, set: (i: number | null) => void) {
  return (e: KeyboardEvent) => {
    const i = at ?? len
    const next = e.key === "ArrowLeft" ? i - 1 : e.key === "ArrowRight" ? i + 1 : e.key === "Home" ? 0 : e.key === "End" ? len - 1 : null
    if (e.key === "Escape") set(null)
    if (next == null) return
    e.preventDefault()
    set(Math.max(0, Math.min(len - 1, next)))
  }
}

export function Tip({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) {
  return (
    <div className="pointer-events-none absolute z-10 rounded-[13px] bg-primary px-3 py-2 text-[13px] leading-[18px] font-semibold whitespace-nowrap text-primary-foreground"
      style={{ left: x, top: y, transform: `translate(${x > w - 110 ? "-94%" : x < 110 ? "-6%" : "-50%"}, ${y < 62 ? "14px" : "calc(-100% - 12px)"})` }}>
      {children}
    </div>
  )
}

/** A number that runs to its next value when it changes, and stands still under reduced motion. */
export function Num({ value, format = fmt }: { value: number; format?: (n: number) => string }) {
  const [shown, setShown] = useState(value)
  const at = useRef(value)
  useEffect(() => {
    const from = at.current, t0 = performance.now()
    if (from === value) return
    let id = 0
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const step = (t: number) => {
      const k = still ? 1 : Math.min(1, (t - t0) / 700)
      at.current = k === 1 ? value : from + (value - from) * (1 - (1 - k) ** 3)
      setShown(at.current)
      if (k < 1) id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [value])
  return <span className="tabular-nums">{format(Number.isInteger(value) ? Math.round(shown) : shown)}</span>
}

/** A white card on the section's tray, with its title. */
export function Panel({ title, note, aside, className, children }: { title?: ReactNode; note?: ReactNode; aside?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={cn(CARD, "flex min-w-0 flex-col p-5 sm:p-6", className)}>
      {title && (
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-[17px] leading-6 font-bold tracking-[-.3px]">{title}</h3>
          {aside}
          {note && <p className="w-full text-[13px] leading-[19px] text-pretty text-muted-foreground">{note}</p>}
        </div>
      )}
      {children}
    </div>
  )
}
export const Problem = ({ text }: { text: string }) => <p role="alert" className="rounded-[15px] bg-well p-4 text-sm break-words text-destructive">{text}</p>
export const Empty = ({ children = "Chưa có số liệu." }: { children?: ReactNode }) => <p className="py-6 text-sm text-muted-foreground">{children}</p>

/** The thin bar under a row of a list: its share of the longest one. */
export const Bar = ({ share }: { share: number }) => (
  <span className="block h-1 overflow-hidden rounded-full bg-well"><span className="sv-bar block h-full rounded-full bg-(--sv-1)" style={{ width: `${Math.max(1, share * 100)}%` }} /></span>
)

// ---------------------------------------------------------------- days
/** Room at the left for the scale's numbers, so no line runs through them. */
const GUTTER = 34
/** Release pills over the chart: each goes in the first of three rows where it does not touch the last one. */
function pillRows(marks: { i: number; label: string }[], x: (i: number) => number, w: number) {
  const end = [-Infinity, -Infinity, -Infinity], half = 27
  return marks.map((m) => {
    const cx = Math.max(half, Math.min(w - half, x(m.i)))
    const row = end.findIndex((e) => cx - half > e + 4)
    if (row >= 0) end[row] = cx + half
    return { ...m, x: x(m.i), cx, row }
  })
}

/** One measure a day since launch. `running`: the last day is not over. `marks`: releases by day. */
export function Days({ data, unit, format = fmt, height = 180, running = false, marks, label }: {
  data: Day[]; unit: string; format?: (n: number) => string; height?: number; running?: boolean; marks?: Record<string, string>; label: string
}) {
  const [ref, w] = useWidth<HTMLDivElement>(420)
  const [hi, setHi] = useState<number | null>(null)
  const pts = data.map((d, i) => ({ i, n: d.n })).filter((p): p is { i: number; n: number } => p.n != null)
  const rel = marks ? data.flatMap((d, i) => (marks[d.d] ? [{ i, label: marks[d.d] }] : [])) : []
  const h = height, top = marks ? 70 : 22, bottom = 24
  const x = scaleLinear().domain([0, Math.max(1, data.length - 1)]).range([GUTTER + 4, w - 4])
  const y = scaleLinear().domain([0, Math.max(1, ...pts.map((p) => p.n))]).nice(3).range([h - bottom, top])
  const full = running && pts.length > 1 ? pts.slice(0, -1) : pts
  const ln = line<{ i: number; n: number }>().x((p) => x(p.i)).y((p) => y(p.n)).curve(curveMonotoneX)
  const ar = area<{ i: number; n: number }>().x((p) => x(p.i)).y0(h - bottom).y1((p) => y(p.n)).curve(curveMonotoneX)
  const step = x(1) - x(0)
  const last = pts.at(-1)
  const missing = last && last.i < data.length - 1
  if (!last) return <Empty />
  const peak = pts.reduce((a, b) => (b.n > a.n ? b : a))
  const ticks = [0, Math.round((data.length - 1) / 2), data.length - 1]
  const at = hi != null && hi < data.length ? hi : null
  const n = at == null ? null : data[at].n
  return (
    <div ref={ref} className="sv-fit relative rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50" tabIndex={0} role="img"
      aria-label={`${label}: cao nhất ${format(peak.n)} ${unit} ngày ${fullDay(data[peak.i].d)}. Mũi tên trái phải để xem từng ngày.`}
      onKeyDown={stepKeys(data.length, at, setHi)} onMouseLeave={() => setHi(null)} onBlur={() => setHi(null)}>
      <svg width={w} height={h} className="block overflow-visible">
        {y.ticks(3).map((t) => (
          <g key={t}>
            <line x1={GUTTER} x2={w} y1={y(t)} y2={y(t)} stroke="var(--sv-grid)" />
            <text x={0} y={y(t) + 4}>{compact(t)}</text>
          </g>
        ))}
        {pillRows(rel, x, w).map((m) => (
          <g key={m.label}>
            <line x1={m.x} x2={m.x} y1={m.row >= 0 ? 18 + m.row * 21 : top} y2={h - bottom} stroke="var(--sv-3)" />
            {m.row >= 0 && <><rect x={m.cx - 27} y={m.row * 21} width={54} height={18} rx={9} fill="var(--well)" /><text x={m.cx} y={m.row * 21 + 13} textAnchor="middle" style={{ fontSize: 10.5 }}>{m.label}</text></>}
          </g>
        ))}
        <g className="sv-reveal">
          <path d={ar(full) ?? ""} fill="var(--sv-1)" fillOpacity={0.08} />
          <path d={ln(full) ?? ""} fill="none" stroke="var(--sv-1)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {running && pts.length > 1 && <line x1={x(full.at(-1)!.i)} y1={y(full.at(-1)!.n)} x2={x(last.i)} y2={y(last.n)} stroke="var(--sv-1)" strokeWidth={2} strokeDasharray="3 4" strokeLinecap="round" />}
        <circle cx={x(last.i)} cy={y(last.n)} r={4} fill="var(--sv-1)" stroke="var(--card)" strokeWidth={2} />
        {ticks.map((i, k) => <text key={k} x={[GUTTER, x(i), w][k]} y={h - 5} textAnchor={(["start", "middle", "end"] as const)[k]}>{k === 2 && running ? "hôm nay" : k === 2 && missing ? `${dayLabel(data[i].d)} chưa có số` : dayLabel(data[i].d)}</text>)}
        {at != null && <line x1={x(at)} x2={x(at)} y1={top} y2={h - bottom} stroke="var(--sv-2)" />}
        {at != null && n != null && <circle cx={x(at)} cy={y(n)} r={5} fill="var(--card)" stroke="var(--sv-1)" strokeWidth={2.5} />}
        {data.map((d, i) => <rect key={d.d} x={x(i) - step / 2} y={0} width={step} height={h} fill="transparent" onMouseEnter={() => setHi(i)} onClick={() => setHi(i)} />)}
      </svg>
      {at != null && (
        <Tip x={x(at)} y={n == null ? h - bottom : y(n)} w={w}>
          <span className="block text-[11.5px] opacity-70">{fullDay(data[at].d)}{running && at === last.i ? " · đang đếm" : ""}{marks?.[data[at].d] ? ` · phát hành ${marks[data[at].d]}` : ""}</span>
          {n == null ? "chưa có số" : `${format(n)} ${unit}`}
        </Tip>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- the last hour, by minute
export function Minutes({ data }: { data: { view: number; act: number }[] }) {
  const [ref, w] = useWidth<HTMLDivElement>(760)
  const [hi, setHi] = useState<number | null>(null)
  const h = 300, top = 20, bottom = 24, n = data.length, step = (w - GUTTER) / n, left = (i: number) => GUTTER + i * step
  const y = scaleLinear().domain([0, Math.max(4, ...data.map((m) => m.view + m.act))]).nice(3).range([h - bottom, top])
  const bw = Math.max(2, step - Math.max(1.5, step * 0.28))
  const total = data.reduce((s, m) => s + m.view, 0)
  const name = (i: number) => (i === n - 1 ? "phút này" : `${n - 1 - i} phút trước`)
  return (
    <div ref={ref} className="sv-fit relative rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50" tabIndex={0} role="img" aria-label={`${fmt(total)} lượt xem trong 60 phút qua, theo từng phút. Mũi tên trái phải để xem từng phút.`}
      onKeyDown={stepKeys(n, hi, setHi)} onMouseLeave={() => setHi(null)} onBlur={() => setHi(null)}>
      <svg width={w} height={h} className="block overflow-visible">
        {y.ticks(3).filter(Number.isInteger).map((t) => (
          <g key={t}><line x1={GUTTER} x2={w} y1={y(t)} y2={y(t)} stroke="var(--sv-grid)" /><text x={0} y={y(t) + 4}>{compact(t)}</text></g>
        ))}
        {data.map((m, i) => {
          const gap = m.view && m.act ? 2 : 0, base = y(m.view)
          return (
            <g key={i} opacity={hi == null || hi === i ? 1 : 0.4}>
              {m.view > 0 && <rect className="sv-col" x={left(i) + (step - bw) / 2} width={bw} y={base} height={h - bottom - base} rx={Math.min(3, bw / 3)} fill="var(--sv-1)" />}
              {m.act > 0 && <rect className="sv-col" x={left(i) + (step - bw) / 2} width={bw} y={y(m.view + m.act)} height={Math.max(2, base - y(m.view + m.act) - gap)} rx={Math.min(3, bw / 3)} fill="var(--sv-2)" />}
            </g>
          )
        })}
        {([["60 phút trước", GUTTER, "start"], ["30 phút", left(n / 2), "middle"], ["bây giờ", w, "end"]] as const).map(([l, tx, a]) => <text key={l} x={tx} y={h - 5} textAnchor={a}>{l}</text>)}
        {data.map((_, i) => <rect key={i} x={left(i)} y={0} width={step} height={h} fill="transparent" onMouseEnter={() => setHi(i)} onClick={() => setHi(i)} />)}
      </svg>
      {hi != null && (
        <Tip x={left(hi) + step / 2} y={y(data[hi].view + data[hi].act)} w={w}>
          <span className="block text-[11.5px] opacity-70">{name(hi)}</span>
          {fmt(data[hi].view)} lượt xem{data[hi].act ? ` · ${fmt(data[hi].act)} lần tải, copy` : ""}
        </Tip>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- calendar
/** The calendar's shades, share of ink. None sits in the mid greys, where neither text colour reads. */
const SHADES = [6, 20, 36, 66, 83, 100]
/** One cell per counted day in weeks of Monday to Sunday, stronger for more (log scale). */
export function Heat({ data, marks }: { data: Day[]; marks: Record<string, string> }) {
  const days = data.filter((d): d is { d: string; n: number } => d.n != null)
  if (!days.length) return <Empty />
  const max = Math.max(1, ...days.map((d) => d.n))
  const lead = (new Date(`${days[0].d}T00:00:00Z`).getUTCDay() + 6) % 7
  return (
    <div className="grid flex-1 auto-rows-[minmax(52px,1fr)] grid-cols-7 grid-rows-[auto] gap-1 sm:gap-1.5">
      {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => <span key={d} className="pb-0.5 text-center text-xs text-muted-foreground">{d}</span>)}
      {Array.from({ length: lead }, (_, i) => <span key={i} />)}
      {days.map((c) => {
        const k = Math.round((Math.log(c.n + 1) / Math.log(max + 1)) * (SHADES.length - 1)), dark = k > 2
        return (
          <span key={c.d} title={`${fullDay(c.d)}: ${fmt(c.n)} lượt tải${marks[c.d] ? `, phát hành ${marks[c.d]}` : ""}`}
            className={cn("grid content-center justify-items-center rounded-[11px] text-[10.5px] leading-4 font-bold tracking-tight sm:text-[12.5px] sm:tracking-normal tabular-nums", dark ? "text-background" : "text-foreground")}
            style={{ background: `color-mix(in srgb, var(--sv-1) ${SHADES[k]}%, var(--card))` }}>
            {compact(c.n)}
            <span className={cn("text-[9.5px] leading-[14px] font-medium sm:text-[10.5px]", marks[c.d] && "underline underline-offset-2")}>{marks[c.d] ?? dayLabel(c.d)}</span>
          </span>
        )
      })}
    </div>
  )
}
