// The day-by-day chart of vnlogos's public numbers (/api/pulse, worker/index.js), drawn on /open/.
// It was made for the home page's "since launch" section, which is gone; the chart stayed.
import { useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { type Lang, tFor } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export type Point = { d: string; n: number | null }

/** "2026-11-29" → "29/11" */
export const ddmm = (d: string) => d.slice(5).split("-").reverse().join("/")

/** Monotone cubic (Fritsch–Carlson): a smooth line that never overshoots between days. */
function monotone(p: [number, number][]) {
  const n = p.length
  if (n < 2) return n ? `M${p[0][0]},${p[0][1]}` : ""
  const dx: number[] = [], s: number[] = [], m: number[] = []
  for (let i = 0; i < n - 1; i++) { dx[i] = p[i + 1][0] - p[i][0]; s[i] = (p[i + 1][1] - p[i][1]) / (dx[i] || 1) }
  m[0] = s[0]; m[n - 1] = s[n - 2]
  for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / s[i - 1] + (dx[i] + 2 * dx[i - 1]) / s[i])
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3
    d += `C${(p[i][0] + h).toFixed(1)},${(p[i][1] + m[i] * h).toFixed(1)} ${(p[i + 1][0] - h).toFixed(1)},${(p[i + 1][1] - m[i + 1] * h).toFixed(1)} ${p[i + 1][0].toFixed(1)},${p[i + 1][1].toFixed(1)}`
  }
  return d
}

/** A round top for the axis: 1, 2, 2.5 or 5 times a power of ten. */
function nice(v: number) {
  if (v <= 0) return 1
  const e = 10 ** Math.floor(Math.log10(v))
  return ([1, 2, 2.5, 5, 10].find((k) => k * e >= v) ?? 10) * e
}

/** The picked number, day by day: the line draws in, the area fades up, the last day pulses.
 *  Read it day by day with the pointer, or focus it and use the arrow keys. Also on /open/. */
export function DayChart({ points, label, locale, lang, seen, height = 240 }: { points: Point[]; label: string; locale: string; lang: Lang; seen: boolean; height?: number }) {
  const plot = useRef<HTMLDivElement>(null)
  // Until the plot is measured (the prerendered page, before hydration) the chart is drawn 640 wide
  // and scaled down by its viewBox to fit, at its full height so nothing moves once it is measured:
  // a fixed 640 px svg would scroll a phone sideways.
  const [measured, setW] = useState<number | null>(null)
  const w = measured ?? 640
  const [hover, setHover] = useState<number | null>(null)
  const H = height, pad = { t: 14, b: 26 }, ih = H - pad.t - pad.b
  const fill = `pulse-fill-${useId().replace(/[^\w-]/g, "")}`

  useLayoutEffect(() => {
    const el = plot.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(200, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fmt = useMemo(() => new Intl.NumberFormat(locale), [locale])
  const compact = useMemo(() => new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }), [locale])
  const counted = points.map((p, i) => [i, p.n] as const).filter((p): p is readonly [number, number] => p[1] != null)
  const top = nice(Math.max(0, ...counted.map((p) => p[1])) * 1.1)
  const n = points.length
  const X = (i: number) => (n <= 1 ? w / 2 : 6 + (i / (n - 1)) * (w - 12))
  const Y = (v: number) => pad.t + ih - (v / top) * ih
  const xy = counted.map(([i, v]) => [X(i), Y(v)] as [number, number])
  const line = monotone(xy)
  const area = xy.length ? `${line}L${xy.at(-1)![0].toFixed(1)},${pad.t + ih}L${xy[0][0].toFixed(1)},${pad.t + ih}Z` : ""
  const last = xy.at(-1)
  const xl = n ? [...new Set([0, Math.floor((n - 1) / 2), n - 1])] : []
  const hp = hover != null && points[hover]?.n != null ? hover : null
  const tipW = 140
  const tx = hp == null ? 0 : Math.max(0, Math.min(w - tipW, X(hp) - tipW / 2))
  const t = tFor(lang)

  const pick = (i: number) => setHover(Math.max(0, Math.min(n - 1, i)))
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    pick(Math.round(((e.clientX - r.left - 6) / (w - 12)) * (n - 1)))
  }
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const h = hover ?? (counted.at(-1)?.[0] ?? 0)
    const go = e.key === "ArrowLeft" ? h - 1 : e.key === "ArrowRight" ? h + 1 : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null
    if (go == null) { if (e.key === "Escape") setHover(null); return }
    e.preventDefault()
    pick(go)
  }
  const said = hp != null ? `${ddmm(points[hp].d)}: ${fmt.format(points[hp].n!)}` : ""
  const summary = counted.length ? `${label}, ${ddmm(points[0].d)} – ${ddmm(points[n - 1].d)}: ${counted.map(([i, v]) => `${ddmm(points[i].d)} ${fmt.format(v)}`).join(", ")}` : label

  return (
    <div ref={plot} tabIndex={0} role="img" aria-label={summary}
      className={cn("relative mt-5 touch-pan-y rounded-lg text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-card", !seen && "pulse-wait")}
      onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHover(null)} onKeyDown={key} onBlur={() => setHover(null)}>
      <svg width={w} height={H} viewBox={measured == null ? `0 0 ${w} ${H}` : undefined} preserveAspectRatio="xMinYMid meet" className={cn("block overflow-visible", measured == null && "max-w-full")} aria-hidden>
        <defs>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".14" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map((k) => (
          <line key={k} x1={0} x2={w} y1={Y(k * top)} y2={Y(k * top)} className="stroke-border" strokeDasharray={k ? "2 4" : undefined} />
        ))}
        {xl.map((i, j) => (
          <text key={i} x={X(i)} y={H - 6} textAnchor={j === 0 ? "start" : j === xl.length - 1 ? "end" : "middle"} className="fill-muted-foreground text-[12px] font-medium tabular-nums">{ddmm(points[i].d)}</text>
        ))}
        {/* Days the source has not counted yet: a faint dashed run to the end of the axis. */}
        {last && counted.at(-1)![0] < n - 1 && <line x1={last[0]} x2={X(n - 1)} y1={pad.t + ih} y2={pad.t + ih} stroke="currentColor" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="1 5" strokeLinecap="round" />}
        <path className="pulse-area" d={area} fill={`url(#${fill})`} />
        <path className="pulse-line" d={line} pathLength={1} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
        {/* The scale, over the line and with a rim of the card's colour, so a line never runs through a number. */}
        {[0.5, 1].map((k) => (
          <text key={k} x={0} y={Y(k * top) - 5} strokeWidth={8} strokeLinejoin="round" className="fill-muted-foreground stroke-card text-[12px] font-medium tabular-nums [paint-order:stroke]">{(top < 1e5 ? fmt : compact).format(k * top)}</text>
        ))}
        {last && hp == null && (
          <g className="pulse-dot">
            <circle className="pulse-ring" cx={last[0]} cy={last[1]} r={4.5} fill="currentColor" />
            <circle cx={last[0]} cy={last[1]} r={4.5} className="fill-card" stroke="currentColor" strokeWidth={2.5} />
          </g>
        )}
        {hp != null && (
          <g>
            <line x1={X(hp)} x2={X(hp)} y1={pad.t} y2={pad.t + ih} className="stroke-muted-foreground" strokeOpacity={0.5} />
            <circle cx={X(hp)} cy={Y(points[hp].n!)} r={4.5} className="fill-card" stroke="currentColor" strokeWidth={2.5} />
          </g>
        )}
      </svg>
      {hp != null && (
        <div aria-hidden className="pointer-events-none absolute top-0 z-10 rounded-[14px] bg-primary px-3 py-2 text-[12.5px] whitespace-nowrap text-primary-foreground transition-transform duration-100 ease-out"
          style={{ width: tipW, transform: `translate(${tx}px, ${Math.max(0, Y(points[hp].n!) - 64)}px)` }}>
          <div className="text-[12px] text-primary-foreground/70">{ddmm(points[hp].d)}</div>
          <div className="flex items-baseline gap-2"><span className="truncate text-primary-foreground/70">{label}</span><b className="ml-auto tabular-nums">{fmt.format(points[hp].n!)}</b></div>
        </div>
      )}
      {!counted.length && <p className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">{t("Nothing counted yet.", "Chưa có số liệu.")}</p>}
      <span className="sr-only" aria-live="polite">{said}</span>
    </div>
  )
}
