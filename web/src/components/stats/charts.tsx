// Chart.js charts for the stats page: a one-series line over time and a horizontal bar ranking.
// Colours come from the theme: --chart-1 (blue) and --chart-2 (orange), a validated pair per mode.
import { useEffect, useState } from "react"
import {
  BarElement, CategoryScale, Chart as ChartJS, Filler, LinearScale, LineElement, PointElement, Tooltip,
  type ChartOptions, type Plugin,
} from "chart.js"
import { Bar, Line } from "react-chartjs-2"
import { useTheme } from "@/lib/theme"
import { dayLabel, fmt, type Day } from "@/lib/stats"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip)
ChartJS.defaults.font.family = "'Be Vietnam Pro', ui-sans-serif, system-ui, sans-serif"
ChartJS.defaults.font.size = 11

export type Series = "chart-1" | "chart-2"

function usePalette(series: Series) {
  const theme = useTheme()
  const [color, setColor] = useState(series === "chart-1" ? "#3987e5" : "#d95926")
  useEffect(() => setColor(getComputedStyle(document.documentElement).getPropertyValue(`--${series}`).trim() || color), [theme, series])
  const dark = theme === "dark"
  return {
    theme, color, fill: `${color}1f`,
    grid: dark ? "rgba(246,238,223,0.07)" : "rgba(23,18,14,0.07)",
    tick: dark ? "#a3927c" : "#6b6158",
    ink: dark ? "#f6eedf" : "#17120e",
    tipBg: dark ? "#221913" : "#ffffff",
    tipLine: dark ? "#3c2e24" : "#dcd5cb",
    surface: dark ? "#1a130f" : "#fbfaf8",
  }
}

// A dashed vertical line at the hovered day.
const crosshair: Plugin<"line"> = {
  id: "crosshair",
  afterDatasetsDraw(chart) {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- older Chart.js builds lack getActiveElements
    const active = chart.tooltip?.getActiveElements?.()
    if (!active?.length) return
    const { ctx, chartArea } = chart
    const x = active[0].element.x
    ctx.save()
    ctx.setLineDash([2, 3])
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- scales and ticks may be unset at runtime
    ctx.strokeStyle = (chart.options.scales?.x?.ticks as { color?: string })?.color || "#888"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(x, chartArea.top)
    ctx.lineTo(x, chartArea.bottom)
    ctx.stroke()
    ctx.restore()
  },
}

export function LineChart({ data, series, label }: { data: Day[]; series: Series; label: string }) {
  const p = usePalette(series)
  const max = Math.max(0, ...data.map((d) => d.n))
  const options: ChartOptions<"line"> = {
    responsive: true, maintainAspectRatio: false, animation: false,
    interaction: { mode: "index", intersect: false },
    layout: { padding: { top: 6, right: 4 } },
    scales: {
      x: { grid: { display: false }, border: { color: p.grid }, ticks: { color: p.tick, maxRotation: 0, autoSkip: true, maxTicksLimit: 7, callback: (_v, i) => dayLabel(data[i].d) } },
      y: {
        beginAtZero: true, suggestedMax: max < 5 ? 5 : undefined, grid: { color: p.grid }, border: { display: false },
        ticks: { color: p.tick, maxTicksLimit: 4, precision: 0, callback: (v) => Number(v).toLocaleString("vi-VN", { notation: "compact" }) },
      },
    },
    plugins: {
      tooltip: {
        backgroundColor: p.tipBg, titleColor: p.tick, bodyColor: p.ink, borderColor: p.tipLine, borderWidth: 1,
        padding: 10, cornerRadius: 8, boxWidth: 12, boxHeight: 2,
        titleFont: { weight: "normal" }, bodyFont: { weight: "bold", size: 13 },
        callbacks: {
          title: (items) => data[items[0].dataIndex].d.split("-").reverse().join("/"),
          label: (item) => ` ${fmt(item.parsed.y)} ${label.toLowerCase()}`,
        },
      },
    },
  }
  return (
    <div className="h-48" role="img" aria-label={`${label}: cao nhất ${fmt(max)} trong một ngày`}>
      <Line key={p.theme + p.color} options={options} plugins={[crosshair]} data={{
        labels: data.map((d) => d.d),
        datasets: [{
          label, data: data.map((d) => d.n), borderColor: p.color, backgroundColor: p.fill, fill: "origin",
          borderWidth: 2, tension: 0.25, pointRadius: 0, pointHoverRadius: 4,
          pointHoverBackgroundColor: p.color, pointHoverBorderColor: p.surface, pointHoverBorderWidth: 2,
        }],
      }} />
    </div>
  )
}

export function BarRanking({ rows, series, label }: { rows: { name: string; n: number }[]; series: Series; label: string }) {
  const p = usePalette(series)
  const options: ChartOptions<"bar"> = {
    indexAxis: "y", responsive: true, maintainAspectRatio: false, animation: false,
    scales: {
      x: { beginAtZero: true, grid: { color: p.grid }, border: { display: false }, ticks: { color: p.tick, precision: 0, maxTicksLimit: 5 } },
      y: { grid: { display: false }, border: { color: p.grid }, ticks: { color: p.ink, font: { size: 12 } } },
    },
    plugins: {
      tooltip: {
        backgroundColor: p.tipBg, titleColor: p.tick, bodyColor: p.ink, borderColor: p.tipLine, borderWidth: 1,
        padding: 10, cornerRadius: 8, displayColors: false, bodyFont: { weight: "bold", size: 13 },
        callbacks: { label: (item) => `${fmt(item.parsed.x)} ${label.toLowerCase()}` },
      },
    },
  }
  return (
    <div style={{ height: Math.max(120, rows.length * 28 + 30) }} role="img" aria-label={`${label}: ${rows.map((r) => `${r.name} ${r.n}`).join(", ")}`}>
      <Bar key={p.theme + p.color} options={options} data={{
        labels: rows.map((r) => r.name),
        datasets: [{ label, data: rows.map((r) => r.n), backgroundColor: p.color, borderRadius: 4, borderSkipped: "start", barThickness: 14 }],
      }} />
    </div>
  )
}
