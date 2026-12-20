// The stats page's charts, drawn as SVG with the maths bklit UI uses: d3-shape (curveMonotoneX
// areas, curveBumpX for the funnel, arcs for rings and the donut) and d3-scale (linear and band
// scales). They reveal in 1100 ms on cubic-bezier(0.85, 0, 0.15, 1) and stand still under reduced
// motion (styles/stats.css). Colours are the .sv2 palette's CSS variables, so both themes work.
// A day a source has not counted yet (n null) is drawn as a faint band marked "chưa có số", never as 0.
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { arc, area, curveBumpX, curveMonotoneX, line, pie } from "d3-shape"
import { scaleBand, scaleLinear } from "d3-scale"
import { dayLabel, fmt, type Day } from "@/lib/stats"

const compact = (n: number) => n.toLocaleString("vi-VN", { notation: "compact", maximumFractionDigits: 1 })
const fullDay = (d: string) => d.split("-").reverse().join("/")
const r1 = (n: number) => Math.round(n * 10) / 10

/** The element's width, kept in step with the layout, so text in the SVG is never stretched. */
function useWidth<T extends HTMLElement>(fallback: number) {
  const ref = useRef<T>(null)
  const [w, setW] = useState(fallback)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(200, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

/** Arrow keys move along the days of a chart; Home and End jump to the ends. */
function stepKeys(len: number, at: number | null, set: (i: number) => void) {
  return (e: KeyboardEvent) => {
    const i = at ?? len - 1
    const next = e.key === "ArrowLeft" ? i - 1 : e.key === "ArrowRight" ? i + 1 : e.key === "Home" ? 0 : e.key === "End" ? len - 1 : null
    if (next == null) return
    e.preventDefault()
    set(Math.max(0, Math.min(len - 1, next)))
  }
}

function Tip({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) {
  const shift = x > w - 120 ? "-94%" : x < 120 ? "-6%" : "-50%"
  // Near the top edge the card would cut the tip off: show it under the point instead.
  const below = y < 64
  return (
    <div className="pointer-events-none absolute z-10 rounded-[11px] px-3 py-2 whitespace-nowrap shadow-[0_12px_28px_-14px_rgb(0_0_0/.55)] transition-[left,top] duration-200"
      style={{ left: x, top: y, transform: `translate(${shift}, ${below ? "14px" : "calc(-100% - 12px)"})`, background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }}>
      {children}
    </div>
  )
}

/** Where the trailing run of uncounted days starts, or -1. */
const pendingFrom = (values: (number | null)[]) => {
  let i = values.length
  while (i > 0 && values[i - 1] == null) i--
  return i < values.length ? i : -1
}

// ---------------------------------------------------------------- area over time
export type Mark = { i: number; label: string }

/** Release pills over the chart: each goes in the first of three rows where it does not touch the last pill. */
function markRows(marks: Mark[], x: (i: number) => number, pill: number) {
  const end = [-Infinity, -Infinity, -Infinity]
  return marks.map((m) => {
    const cx = x(m.i)
    const row = end.findIndex((e) => cx - pill / 2 > e + 4)
    if (row >= 0) end[row] = cx + pill / 2
    return { ...m, x: cx, row }
  })
}

export function AreaTrend({ data, color, unit, height = 320, id, marks = [], format = fmt, extra, focus }: {
  data: Day[]; color: string; unit: string; height?: number; id: string
  /** Releases on the days of `data`; format writes a value; extra adds a line to the tip; focus is the day shown before any hover. */
  marks?: Mark[]; format?: (n: number) => string; extra?: (i: number) => string | undefined; focus?: number
}) {
  const [ref, w] = useWidth<HTMLDivElement>(900)
  const [hi, setHi] = useState<number | null>(null)
  const h = height, top = marks.length ? 64 : 18, bottom = 28, left = 8, right = 8
  const vals = data.map((d) => d.n)
  const max = Math.max(1, ...vals.map((v) => v ?? 0))
  const x = scaleLinear().domain([0, Math.max(1, data.length - 1)]).range([left, w - right])
  const y = scaleLinear().domain([0, max]).nice(4).range([h - bottom, top])
  const counted = data.map((d, i) => ({ i, n: d.n })).filter((p): p is { i: number; n: number } => p.n != null)
  const gen = area<{ i: number; n: number }>().x((p) => x(p.i)).y0(h - bottom).y1((p) => y(p.n)).curve(curveMonotoneX)
  const ln = line<{ i: number; n: number }>().x((p) => x(p.i)).y((p) => y(p.n)).curve(curveMonotoneX)
  const pend = pendingFrom(vals)
  const step = data.length > 1 ? x(1) - x(0) : w
  const peak = counted.reduce((a, b) => (b.n > a.n ? b : a), counted[0] ?? { i: 0, n: 0 })
  const at = hi ?? (focus != null && data[focus]?.n != null ? focus : counted.length ? peak.i : null)
  const pills = markRows(marks, x, 58)
  const pt = at != null && data[at] ? { x: x(at), y: data[at].n == null ? h - bottom : y(data[at].n) } : null
  const every = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(w / 110))))
  const grad = `sv-fill-${id}`

  if (!counted.length) return <div ref={ref} className="grid h-[200px] place-items-center text-sm text-muted-foreground">Chưa có số liệu trong khoảng này.</div>
  return (
    <div ref={ref} className="sv-fit relative outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-lg" tabIndex={0}
      onKeyDown={stepKeys(data.length, at, setHi)} onMouseLeave={() => setHi(null)}
      role="img" aria-label={`${unit}: cao nhất ${format(peak.n)} ngày ${fullDay(data[peak.i].d)}; mũi tên trái phải để xem từng ngày`}>
      <svg width={w} height={h} className="block overflow-visible">
        <defs>
          <linearGradient id={grad} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity={0.32} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        {y.ticks(4).map((t) => (
          <g key={t}>
            <line x1={left} x2={w - right} y1={y(t)} y2={y(t)} stroke="var(--sv-line-2)" strokeDasharray="4,4" />
            <text x={left} y={y(t) - 6} fontSize={11} fill="var(--sv-ink-4)" className="sv-mono">{compact(t)}</text>
          </g>
        ))}
        {pend >= 0 && (
          <g>
            <rect x={Math.max(left, x(pend) - step / 2)} y={top} width={w - right - Math.max(left, x(pend) - step / 2)} height={h - bottom - top} fill="var(--sv-ink-4)" opacity={0.08} rx={6} />
            {w - right - x(pend) > 70 && <text x={(Math.max(left, x(pend) - step / 2) + w - right) / 2} y={top + 16} textAnchor="middle" fontSize={11} fill="var(--sv-ink-4)">chưa có số</text>}
          </g>
        )}
        {pills.map((m, k) => (
          <g key={m.label} className="sv-in" style={{ animationDelay: `${300 + k * 80}ms` }}>
            <line x1={m.x} x2={m.x} y1={m.row >= 0 ? 4 + m.row * 20 + 18 : top} y2={h - bottom} stroke="var(--sv-brown)" strokeOpacity={0.35} strokeDasharray="2,4" />
            {m.row >= 0 && (
              <>
                <rect x={m.x - 29} y={4 + m.row * 20} width={58} height={18} rx={9} fill="var(--sv-surface)" stroke="var(--sv-line)" />
                <text x={m.x} y={4 + m.row * 20 + 12.5} textAnchor="middle" fontSize={10.5} fill="var(--sv-brown)" className="sv-mono">{m.label}</text>
              </>
            )}
          </g>
        ))}
        <g key={id + data.length} className="sv-reveal">
          <path d={gen(counted) ?? ""} fill={`url(#${grad})`} />
          <path d={ln(counted) ?? ""} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
        </g>
        {pt && data[at!].n != null && (
          <g>
            <line x1={pt.x} x2={pt.x} y1={top} y2={h - bottom} stroke="var(--sv-ink)" strokeOpacity={0.3} strokeDasharray="3,3" />
            <circle cx={pt.x} cy={pt.y} r={5} fill={color} className="sv-pulse" />
            <circle cx={pt.x} cy={pt.y} r={5} fill="var(--sv-surface)" stroke={color} strokeWidth={2.5} />
          </g>
        )}
        {data.map((d, i) => (i % every === 0 || i === data.length - 1) && (i === data.length - 1 || data.length - 1 - i >= every * 0.6) ? (
          <text key={d.d} x={Math.min(w - right - 16, Math.max(left + 16, x(i)))} y={h - 6} textAnchor="middle" fontSize={11} fill="var(--sv-ink-4)" className="sv-mono">{dayLabel(d.d)}</text>
        ) : null)}
        {data.map((d, i) => <rect key={d.d} x={x(i) - step / 2} y={0} width={step} height={h - bottom} fill="transparent" onMouseEnter={() => setHi(i)} />)}
      </svg>
      {pt && at != null && (
        <Tip x={pt.x} y={pt.y} w={w}>
          <div className="sv-mono text-[10px] opacity-70">{fullDay(data[at].d)}{hi == null && focus == null && data[at].n != null ? " · cao nhất" : ""}</div>
          <div className="text-base font-semibold">{data[at].n == null ? "chưa có số" : `${format(data[at].n)} ${unit}`}</div>
          {extra?.(at) && <div className="sv-mono text-[10px]" style={{ color: "var(--sv-gold)" }}>{extra(at)}</div>}
        </Tip>
      )}
    </div>
  )
}

/** The whole period, small, under the main chart: the window the brush keeps is left clear. */
export function Overview({ data, color, from, to, onFrom, onTo }: { data: Day[]; color: string; from: number; to: number; onFrom: (i: number) => void; onTo: (i: number) => void }) {
  const [ref, w] = useWidth<HTMLDivElement>(900)
  const h = 52
  const n = data.length
  const x = scaleLinear().domain([0, Math.max(1, n - 1)]).range([2, w - 2])
  const max = Math.max(1, ...data.map((d) => d.n ?? 0))
  const y = scaleLinear().domain([0, max]).range([h - 2, 4])
  const pts = data.map((d, i) => ({ i, n: d.n ?? 0 }))
  const gen = area<{ i: number; n: number }>().x((p) => x(p.i)).y0(h).y1((p) => y(p.n)).curve(curveMonotoneX)
  const ln = line<{ i: number; n: number }>().x((p) => x(p.i)).y((p) => y(p.n)).curve(curveMonotoneX)
  return (
    <div ref={ref} className="sv-fit sv-brush relative" style={{ height: h }}>
      <svg width={w} height={h} className="absolute inset-0 block" aria-hidden>
        <path d={gen(pts) ?? ""} fill={color} fillOpacity={0.18} />
        <path d={ln(pts) ?? ""} fill="none" stroke={color} strokeWidth={1.4} />
        <rect x={0} y={0} width={x(from)} height={h} fill="var(--sv-sunk)" fillOpacity={0.78} />
        <rect x={x(to)} y={0} width={Math.max(0, w - x(to))} height={h} fill="var(--sv-sunk)" fillOpacity={0.78} />
        <rect x={x(from)} y={0.5} width={Math.max(2, x(to) - x(from))} height={h - 1} rx={4} fill="none" stroke="var(--sv-ink)" strokeOpacity={0.5} />
      </svg>
      <input type="range" min={0} max={n - 1} value={from} onChange={(e) => onFrom(Math.min(+e.target.value, to - 1))} aria-label="Ngày bắt đầu" aria-valuetext={data[from] ? fullDay(data[from].d) : ""} />
      <input type="range" min={0} max={n - 1} value={to} onChange={(e) => onTo(Math.max(+e.target.value, from + 1))} aria-label="Ngày kết thúc" aria-valuetext={data[to] ? fullDay(data[to].d) : ""} />
    </div>
  )
}

// ---------------------------------------------------------------- stacked columns
export type ColumnSeries = { label: string; color: string; values: (number | null)[] }

export function Columns({ days, series, unit, height = 240, mean = false, format = fmt, extra }: { days: string[]; series: ColumnSeries[]; unit: string; height?: number; mean?: boolean; format?: (n: number) => string; extra?: (i: number) => string | undefined }) {
  const [ref, w] = useWidth<HTMLDivElement>(560)
  const [hi, setHi] = useState<number | null>(null)
  const h = height, top = 14, bottom = 26, left = 6, right = 6
  const totals = days.map((_, i) => series.reduce((s, x) => s + (x.values[i] ?? 0), 0))
  const missing = days.map((_, i) => series.every((s) => s.values[i] == null))
  const max = Math.max(1, ...totals)
  const x = scaleBand<number>().domain(days.map((_, i) => i)).range([left, w - right]).paddingInner(days.length > 40 ? 0.15 : 0.28)
  const y = scaleLinear().domain([0, max]).nice(4).range([h - bottom, top])
  const per = days.length > 1 ? 440 / days.length : 0
  const counted = totals.filter((_, i) => !missing[i])
  const avg = counted.length ? counted.reduce((a, b) => a + b, 0) / counted.length : 0
  const every = Math.max(1, Math.ceil(days.length / Math.max(2, Math.floor(w / 90))))
  const at = hi
  return (
    <div ref={ref} className="sv-fit relative outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-lg" tabIndex={0}
      onKeyDown={stepKeys(days.length, at, setHi)} onMouseLeave={() => setHi(null)}
      role="img" aria-label={`${series.map((s) => s.label).join(", ")} mỗi ngày; cao nhất ${fmt(Math.max(...totals))} ${unit} trong một ngày`}>
      <svg width={w} height={h} className="block overflow-visible">
        {y.ticks(4).map((t) => (
          <g key={t}>
            <line x1={left} x2={w - right} y1={y(t)} y2={y(t)} stroke="var(--sv-line-2)" strokeDasharray="4,4" />
            <text x={left} y={y(t) - 5} fontSize={10.5} fill="var(--sv-ink-4)" className="sv-mono">{compact(t)}</text>
          </g>
        ))}
        {days.map((d, i) => {
          let acc = 0
          const bx = x(i)!, bw = x.bandwidth()
          if (missing[i]) return <rect key={d} x={bx} y={top} width={bw} height={h - bottom - top} rx={3} fill="var(--sv-ink-4)" opacity={0.07} />
          return (
            <g key={d} className="sv-grow-y" style={{ animationDelay: `${Math.round(i * per)}ms` }} opacity={at == null || at === i ? 1 : 0.45}>
              {series.map((s) => {
                const v = s.values[i] ?? 0
                if (!v) return null
                const y0 = y(acc), y1 = y(acc + v)
                acc += v
                return <rect key={s.label} x={bx} y={y1} width={bw} height={Math.max(1, y0 - y1 - (series.length > 1 ? 1 : 0))} rx={Math.min(3, bw / 3)} fill={s.color} />
              })}
            </g>
          )
        })}
        {mean && avg > 0 && (
          <g>
            <line x1={left} x2={w - right} y1={y(avg)} y2={y(avg)} stroke="var(--sv-ink)" strokeWidth={1.1} strokeDasharray="6,4" />
            <rect x={w - right - 112} y={y(avg) - 22} width={112} height={18} rx={9} fill="var(--sv-tip)" />
            <text x={w - right - 56} y={y(avg) - 10} textAnchor="middle" fontSize={10} fill="var(--sv-tip-ink)" className="sv-mono">TB {format(avg)}/ngày</text>
          </g>
        )}
        {days.map((d, i) => (i % every === 0 ? <text key={d} x={Math.min(w - 18, Math.max(18, x(i)! + x.bandwidth() / 2))} y={h - 7} textAnchor="middle" fontSize={10.5} fill="var(--sv-ink-4)" className="sv-mono">{dayLabel(d)}</text> : null))}
        {days.map((d, i) => <rect key={d} x={x(i)! - (x.step() - x.bandwidth()) / 2} y={0} width={x.step()} height={h - bottom} fill="transparent" onMouseEnter={() => setHi(i)} />)}
      </svg>
      {at != null && (
        <Tip x={x(at)! + x.bandwidth() / 2} y={missing[at] ? h - bottom : y(totals[at])} w={w}>
          <div className="sv-mono text-[10px] opacity-70">{fullDay(days[at])}</div>
          {missing[at] ? <div className="text-sm font-semibold">chưa có số</div> : (
            <>
              {series.length > 1 && series.map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-xs">
                  <span className="size-2 rounded-[2px]" style={{ background: s.color }} />
                  <span className="opacity-80">{s.label}</span>
                  <span className="ml-auto pl-3 tabular-nums">{s.values[at] == null ? "chưa có số" : format(s.values[at])}</span>
                </div>
              ))}
              <div className="text-sm font-semibold">{series.length > 1 ? "Tổng " : ""}{format(totals[at])} {unit}</div>
              {extra?.(at) && <div className="sv-mono text-[10px]" style={{ color: "var(--sv-gold)" }}>{extra(at)}</div>}
            </>
          )}
        </Tip>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- small pieces
export function Spark({ data, color, w = 180, h = 34 }: { data: Day[]; color: string; w?: number; h?: number }) {
  const pts = data.map((d, i) => ({ i, n: d.n })).filter((p): p is { i: number; n: number } => p.n != null)
  if (pts.length < 3) return <div style={{ height: h }} />
  const x = scaleLinear().domain([0, Math.max(1, data.length - 1)]).range([2, w - 2])
  const y = scaleLinear().domain([0, Math.max(1, ...pts.map((p) => p.n))]).range([h - 2, 2])
  const ln = line<{ i: number; n: number }>().x((p) => x(p.i)).y((p) => y(p.n)).curve(curveMonotoneX)
  const ar = area<{ i: number; n: number }>().x((p) => x(p.i)).y0(h).y1((p) => y(p.n)).curve(curveMonotoneX)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="sv-reveal block w-full" style={{ height: h }} aria-hidden>
      <path d={ar(pts) ?? ""} fill={color} fillOpacity={0.12} />
      <path d={ln(pts) ?? ""} fill="none" stroke={color} strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export type Share = { label: string; n: number; color: string }

/** One ring per item, innermost first, each as long as its share of the largest (bklit's RingChart). */
export function Rings({ items, size = 240, center }: { items: Share[]; size?: number; center: ReactNode }) {
  const stroke = Math.max(8, Math.round(size / 22)), gap = Math.round(stroke / 2), inner = size / 2 - items.length * (stroke + gap)
  const top = Math.max(1, ...items.map((d) => d.n))
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} width={size} height={size} aria-hidden>
        <circle r={size / 2 - 2} fill="none" stroke="var(--sv-line-2)" strokeDasharray="4,4" />
        {items.map((d, i) => {
          const ir = inner + i * (stroke + gap)
          const g = arc().innerRadius(ir).outerRadius(ir + stroke).cornerRadius(stroke / 2)
          const end = (d.n / top) * Math.PI * 2 * 0.86
          return (
            <g key={d.label}>
              <path d={g({ innerRadius: ir, outerRadius: ir + stroke, startAngle: 0, endAngle: Math.PI * 2 }) ?? ""} fill="var(--sv-sunk)" />
              <path d={g({ innerRadius: ir, outerRadius: ir + stroke, startAngle: 0, endAngle: end }) ?? ""} fill={d.color} className="sv-arc" style={{ animationDelay: `${Math.round((i * 440) / items.length)}ms` }} />
            </g>
          )
        })}
      </svg>
      <div className="absolute text-center">{center}</div>
    </div>
  )
}

export function Donut({ items, size = 200, center }: { items: Share[]; size?: number; center?: ReactNode }) {
  const arcs = pie<Share>().value((d) => d.n).sort(null).padAngle(0.02)(items)
  const g = arc<(typeof arcs)[number]>().innerRadius(size * 0.31).outerRadius(size / 2 - 2).cornerRadius(3)
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} width={size} height={size} aria-hidden>
        {arcs.map((a, i) => <path key={a.data.label} d={g(a) ?? ""} fill={a.data.color} className="sv-arc" style={{ animationDelay: `${i * 90}ms` }} />)}
      </svg>
      {center && <div className="absolute text-center">{center}</div>}
    </div>
  )
}

/** Stages left to right, heights on a log scale so the small steps stay visible, joined by bump curves. */
export function Funnel({ stages, height = 180 }: { stages: { label: string; n: number }[]; height?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>(560)
  const h = height, top = Math.max(1, stages[0]?.n ?? 1), seg = w / Math.max(1, stages.length)
  const H = (v: number) => h * (0.16 + 0.84 * (Math.log(v + 1) / Math.log(top + 1)))
  const pts = stages.flatMap((d, i) => [{ x: i * seg + seg * 0.12, hh: H(d.n) }, { x: (i + 1) * seg - seg * 0.12, hh: H(d.n) }])
  const gen = area<{ x: number; hh: number }>().x((p) => p.x).y0((p) => h / 2 - p.hh / 2).y1((p) => h / 2 + p.hh / 2).curve(curveBumpX)
  return (
    <div ref={ref} className="sv-fit">
      <svg width={w} height={h} className="block" aria-hidden>
        <defs>
          <linearGradient id="sv-fun" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--sv-brown)" />
            <stop offset="0.45" stopColor="var(--sv-red)" />
            <stop offset="1" stopColor="var(--sv-gold)" />
          </linearGradient>
        </defs>
        <path d={gen(pts) ?? ""} fill="url(#sv-fun)" fillOpacity={0.92} className="sv-reveal" />
        {stages.slice(1).map((_, i) => <line key={i} x1={(i + 1) * seg} x2={(i + 1) * seg} y1={0} y2={h} stroke="var(--sv-paper)" strokeWidth={2} />)}
      </svg>
    </div>
  )
}

/** One cell per counted day in weeks of Monday to Sunday, darker for more (log scale). */
export function Heat({ data, unit, marks = {} }: { data: Day[]; unit: string; marks?: Record<string, string> }) {
  const [sel, setSel] = useState<number | null>(null)
  const days = data.filter((d) => d.n != null) as { d: string; n: number }[]
  if (days.length < 7) return <p className="py-6 text-center text-sm text-muted-foreground">Cần ít nhất 7 ngày có số.</p>
  const wd = (d: string) => (new Date(`${d}T00:00:00Z`).getUTCDay() + 6) % 7
  const max = Math.max(1, ...days.map((d) => d.n))
  const lead = wd(days[0].d)
  const cells: ({ d: string; n: number; i: number } | null)[] = [...Array<null>(lead).fill(null), ...days.map((d, i) => ({ ...d, i }))]
  while (cells.length % 7) cells.push(null)
  const weeks = Array.from({ length: cells.length / 7 }, (_, k) => cells.slice(k * 7, k * 7 + 7))
  const monday = (k: number) => dayLabel(new Date(Date.parse(`${days[0].d}T00:00:00Z`) + (k * 7 - lead) * 864e5).toISOString().slice(0, 10))
  const pick = sel ?? days.reduce((b, d, i) => (d.n > days[b].n ? i : b), 0)
  const shade = (n: number) => {
    const t = Math.log(n + 1) / Math.log(max + 1)
    return t < 0.45
      ? { bg: `color-mix(in srgb, var(--sv-red) ${Math.round(8 + t * 90)}%, transparent)`, fg: "var(--sv-ink-2)" }
      : t < 0.82 ? { bg: "var(--sv-red)", fg: "#fff" } : { bg: "var(--sv-heat-hi)", fg: "var(--sv-heat-hi-ink)" }
  }
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-[2rem_repeat(7,minmax(0,1fr))] gap-1 sm:grid-cols-[3.5rem_repeat(7,minmax(0,1fr))] sm:gap-1.5">
        <span />
        {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => <span key={d} className="sv-mono text-center text-[11px] text-muted-foreground">{d}</span>)}
        {weeks.map((wk, k) => [
          <span key={`w${k}`} className="sv-mono self-center text-[10px] text-muted-foreground sm:text-[11px]">{monday(k)}</span>,
          ...wk.map((c, j) => {
            if (!c) return <span key={`${k}-${j}`} className="h-11 rounded-lg border border-dashed border-border sm:h-12" />
            const s = shade(c.n)
            const rel = marks[c.d]
            return (
              <button key={c.d} type="button" onClick={() => setSel(c.i)} aria-pressed={pick === c.i} aria-label={`${fullDay(c.d)}: ${fmt(c.n)} ${unit}${rel ? `, phát hành ${rel}` : ""}`}
                className="sv-pop sv-mono flex h-[42px] flex-col items-center justify-center rounded-lg text-[10px] leading-tight sm:h-[54px] sm:rounded-[9px] sm:text-[11px]"
                style={{ background: s.bg, color: s.fg, animationDelay: `${c.i * 28}ms`, boxShadow: pick === c.i ? "0 0 0 2px var(--sv-paper), 0 0 0 4px var(--sv-ink)" : rel ? "inset 0 0 0 2px var(--sv-ink)" : undefined }}>
                <span>{c.n >= 1000 ? `${(Math.round(c.n / 100) / 10).toLocaleString("vi-VN")}k` : c.n}</span><span className="text-[9px] opacity-80">{rel || dayLabel(c.d)}</span>
              </button>
            )
          }),
        ])}
      </div>
      <div className="flex items-center gap-3 rounded-xl px-4 py-2.5" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }} aria-live="polite">
        <span className="sv-mono text-xs opacity-70">{fullDay(days[pick].d)}</span>
        <span className="font-semibold">{fmt(days[pick].n)} {unit}</span>
        <span className="sv-mono ml-auto text-xs" style={{ color: "var(--sv-gold)" }}>{marks[days[pick].d] ? `phát hành ${marks[days[pick].d]}` : sel == null ? "ngày cao nhất" : ""}</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>0</span><span className="h-2 flex-1 rounded-full sm:max-w-48" style={{ background: "linear-gradient(90deg, color-mix(in srgb, var(--sv-red) 10%, transparent), var(--sv-red), var(--sv-heat-hi))" }} /><span>{fmt(max)}</span>
      </div>
    </div>
  )
}

export { compact, fullDay, r1 }
