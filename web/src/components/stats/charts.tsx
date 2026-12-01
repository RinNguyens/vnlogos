// Charts for the stats page: a one-series line over time, stacked daily columns, and a sparkline.
// Colours come from the theme's categorical slots (--chart-1 … --chart-7), validated per mode.
// Each measure keeps one colour across the page (see SERIES in lib/stats.ts).
import { useEffect, useState } from "react"
import {
  BarElement, CategoryScale, Chart as ChartJS, Filler, LinearScale, LineElement, PointElement, Tooltip,
  type Chart, type ChartOptions, type Plugin,
} from "chart.js"
import { Bar, Line } from "react-chartjs-2"
import { useTheme } from "@/lib/theme"
import { dayLabel, fmt, type Day } from "@/lib/stats"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip)
ChartJS.defaults.font.family = "'Be Vietnam Pro', ui-sans-serif, system-ui, sans-serif"
ChartJS.defaults.font.size = 11

export type Slot = "chart-1" | "chart-2" | "chart-3" | "chart-4" | "chart-5" | "chart-7"
const FALLBACK: Record<Slot, string> = { "chart-1": "#2a78d6", "chart-2": "#eb6834", "chart-3": "#1baf7a", "chart-4": "#eda100", "chart-5": "#e87ba4", "chart-7": "#6250d6" }

/** The slots' colours as the current theme sets them, plus the neutrals charts draw with. */
function usePalette(slots: Slot[]) {
  const theme = useTheme()
  const key = slots.join(",")
  const [colors, setColors] = useState(() => slots.map((s) => FALLBACK[s]))
  useEffect(() => {
    const css = getComputedStyle(document.documentElement)
    setColors(slots.map((s) => css.getPropertyValue(`--${s}`).trim() || FALLBACK[s]))
  }, [theme, key])
  const dark = theme === "dark"
  return {
    theme, colors, key: theme + colors.join(),
    grid: dark ? "rgba(246,238,223,0.07)" : "rgba(23,18,14,0.07)",
    tick: dark ? "#a3927c" : "#6b6158",
    ink: dark ? "#f6eedf" : "#17120e",
    tipBg: dark ? "#221913" : "#ffffff",
    tipLine: dark ? "#3c2e24" : "#dcd5cb",
    surface: dark ? "#1a130f" : "#fbfaf8",
  }
}
type Palette = ReturnType<typeof usePalette>

const tickColor = (chart: Chart) =>
   
  (chart.options.scales?.x?.ticks as { color?: string } | undefined)?.color || "#888"

// A dashed vertical line at the hovered day.
const crosshair: Plugin = {
  id: "crosshair",
  afterDatasetsDraw(chart) {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- older Chart.js builds lack getActiveElements
    const active = chart.tooltip?.getActiveElements?.()
    if (!active?.length) return
    const { ctx, chartArea } = chart
    const x = active[0].element.x
    ctx.save()
    ctx.setLineDash([2, 3])
    ctx.strokeStyle = tickColor(chart)
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(x, chartArea.top)
    ctx.lineTo(x, chartArea.bottom)
    ctx.stroke()
    ctx.restore()
  },
}

// Days some source has not counted yet (null at the end) get a faint band and a label, so the
// line or the columns stopping there do not read as downloads dropping to zero.
const pending: Plugin = {
  id: "pending",
  beforeDatasetsDraw(chart) {
    const len = chart.data.labels?.length ?? 0
    let first = -1
    for (let i = 0; i < len && first < 0; i++) if (chart.data.datasets.some((s) => s.data[i] == null)) first = i
    if (first < 0) return
    const { ctx, chartArea, scales: { x } } = chart
    const step = len > 1 ? x.getPixelForValue(1) - x.getPixelForValue(0) : chartArea.width
    const left = Math.max(chartArea.left, x.getPixelForValue(first) - step / 2)
    ctx.save()
    ctx.fillStyle = tickColor(chart)
    ctx.globalAlpha = 0.08
    ctx.fillRect(left, chartArea.top, chartArea.right - left, chartArea.bottom - chartArea.top)
    ctx.globalAlpha = 1
    ctx.font = `11px ${ChartJS.defaults.font.family}`
    ctx.textAlign = "center"
    ctx.textBaseline = "top"
    const label = "chưa có số"
    if (ctx.measureText(label).width < chartArea.right - left - 4) ctx.fillText(label, (left + chartArea.right) / 2, chartArea.top + 4)
    ctx.restore()
  },
}

function timeScales(p: Palette, labels: string[], max: number): ChartOptions<"line" | "bar">["scales"] {
  return {
    x: { stacked: true, grid: { display: false }, border: { color: p.grid }, ticks: { color: p.tick, maxRotation: 0, autoSkip: true, maxTicksLimit: 7, callback: (_v, i) => dayLabel(labels[i]) } },
    y: {
      stacked: true, beginAtZero: true, suggestedMax: max < 5 ? 5 : undefined, grid: { color: p.grid }, border: { display: false },
      ticks: { color: p.tick, maxTicksLimit: 4, precision: 0, callback: (v) => Number(v).toLocaleString("vi-VN", { notation: "compact" }) },
    },
  }
}
const tooltipLook = (p: Palette) => ({
  backgroundColor: p.tipBg, titleColor: p.tick, bodyColor: p.ink, footerColor: p.ink, borderColor: p.tipLine, borderWidth: 1,
  padding: 10, cornerRadius: 8, boxWidth: 10, boxHeight: 10, boxPadding: 4, usePointStyle: false,
  titleFont: { weight: "normal" as const }, bodyFont: { size: 12 }, footerFont: { weight: "bold" as const, size: 13 },
})
const fullDay = (d: string) => d.split("-").reverse().join("/")

export function LineChart({ data, slot, label }: { data: Day[]; slot: Slot; label: string }) {
  const p = usePalette([slot])
  const color = p.colors[0]
  const labels = data.map((d) => d.d)
  const max = Math.max(0, ...data.map((d) => d.n ?? 0))
  const counted = data.filter((d) => d.n != null).length
  const options: ChartOptions<"line"> = {
    responsive: true, maintainAspectRatio: false, animation: false,
    interaction: { mode: "index", intersect: false },
    layout: { padding: { top: 6, right: 4 } },
    scales: timeScales(p, labels, max),
    plugins: {
      tooltip: {
        ...tooltipLook(p), displayColors: false, bodyFont: { weight: "bold", size: 13 },
        callbacks: { title: (items) => fullDay(labels[items[0].dataIndex]), label: (item) => `${fmt(item.parsed.y)} ${label.toLowerCase()}` },
      },
    },
  }
  return (
    <div className="h-52" role="img" aria-label={`${label}: cao nhất ${fmt(max)} trong một ngày${counted < data.length ? `; ${data.length - counted} ngày cuối chưa có số` : ""}`}>
      <Line key={p.key} options={options} plugins={[pending, crosshair]} data={{
        labels,
        datasets: [{
          label, data: data.map((d) => d.n), borderColor: color, backgroundColor: `${color}1a`, fill: "origin",
          borderWidth: 2, tension: 0.25, pointRadius: 0, pointHoverRadius: 4,
          pointHoverBackgroundColor: color, pointHoverBorderColor: p.surface, pointHoverBorderWidth: 2,
        }],
      }} />
    </div>
  )
}

export type StackSeries = { label: string; slot: Slot; values: (number | null)[] }

/** One column per day, the sources stacked in it. A source's null is a day it has not counted. */
export function StackedColumns({ days, series, unit }: { days: string[]; series: StackSeries[]; unit: string }) {
  const p = usePalette(series.map((s) => s.slot))
  const totals = days.map((_, i) => series.reduce((s, x) => s + (x.values[i] ?? 0), 0))
  const max = Math.max(0, ...totals)
  const options: ChartOptions<"bar"> = {
    responsive: true, maintainAspectRatio: false, animation: false,
    interaction: { mode: "index", intersect: false },
    layout: { padding: { top: 6, right: 4 } },
    scales: timeScales(p, days, max),
    plugins: {
      tooltip: {
        ...tooltipLook(p),
        itemSort: (a, b) => b.datasetIndex - a.datasetIndex,
        callbacks: {
          title: (items) => fullDay(days[items[0].dataIndex]),
          label: (item) => {
            const v = series[item.datasetIndex].values[item.dataIndex]
            return ` ${series[item.datasetIndex].label}: ${v == null ? "chưa có số" : fmt(v)}`
          },
          footer: (items) => `Tổng ${fmt(totals[items[0].dataIndex])} ${unit}`,
        },
      },
    },
  }
  return (
    <div className="h-52" role="img" aria-label={`${series.map((s) => s.label).join(", ")} mỗi ngày; cao nhất ${fmt(max)} ${unit} trong một ngày`}>
      <Bar key={p.key} options={options} plugins={[pending, crosshair]} data={{
        labels: days,
        datasets: series.map((s, i) => ({
          label: s.label, data: s.values, backgroundColor: p.colors[i], hoverBackgroundColor: p.colors[i],
          // A 2px surface line on top of each segment keeps stacked sources apart.
          borderColor: p.surface, borderWidth: { top: 2, right: 0, bottom: 0, left: 0 }, borderSkipped: "start" as const,
          borderRadius: 4, maxBarThickness: 18, categoryPercentage: 0.8, barPercentage: 0.9,
        })),
      }} />
    </div>
  )
}

/** The legend over a multi-series chart: a swatch beside each name, text in ink colours. */
export function Legend({ items }: { items: { label: string; slot: Slot; note?: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-[3px]" style={{ background: `var(--${it.slot})` }} />
          <span className="text-foreground">{it.label}</span>{it.note && <span>{it.note}</span>}
        </li>
      ))}
    </ul>
  )
}

/** A tiny trend line for a stat tile. Days not counted yet are left off the end. */
export function Sparkline({ data, color = "var(--muted-foreground)" }: { data: Day[]; color?: string }) {
  const pts = data.filter((d) => d.n != null) as { d: string; n: number }[]
  if (pts.length < 3) return null
  const w = 100, h = 28
  const max = Math.max(1, ...pts.map((d) => d.n))
  const step = w / (data.length - 1)
  const xy = pts.map((d, i) => [i * step, h - 2 - (d.n / max) * (h - 4)] as const)
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")
  const lx = xy[xy.length - 1][0]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-7 w-full overflow-visible" aria-hidden>
      <path d={`${line}L${lx} ${h}L0 ${h}Z`} style={{ fill: color, opacity: 0.1 }} />
      <path d={line} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" style={{ stroke: color }} />
    </svg>
  )
}
