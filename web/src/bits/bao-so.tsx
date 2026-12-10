// BaoSo: a storm tracker. A turning typhoon spiral travels along a track of points with its label, the way the evening forecast shows it; where it has been is a solid line, where it may go a dashed one inside a widening cone.
// From vnlogos Studio (https://vnlogos.com/studio/bao-so/). MIT.
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react"

export type TrackPoint = [x: number, y: number]

/** The point a share `u` (0 to 1) of the way along a line of points, measured by length. */
export function along(points: TrackPoint[], u: number): TrackPoint {
  if (points.length < 2) return points.length ? points[0] : [0, 0]
  const lens = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  let d = Math.min(1, Math.max(0, u)) * lens.reduce((a, b) => a + b, 0)
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) { const k = lens[i] ? Math.min(1, d / lens[i]) : 0; return [points[i][0] + (points[i + 1][0] - points[i][0]) * k, points[i][1] + (points[i + 1][1] - points[i][1]) * k] }
    d -= lens[i]
  }
  return points[points.length - 1]
}

const TRACK: TrackPoint[] = [[0.93, 0.8], [0.79, 0.69], [0.65, 0.61], [0.51, 0.49], [0.37, 0.42], [0.23, 0.31], [0.09, 0.25]]
// One cloud band: a spiral that winds clockwise on the way out, so it trails when the storm turns anticlockwise.
const band = (turn: number, R: number) => Array.from({ length: 25 }, (_, i) => { const a = turn + (i / 24) * 3.5, r = R * (0.22 + 0.78 * (i / 24)); return `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}` }).join("")

export type BaoSoProps = {
  /** The track: points as shares of the box, [0, 0] top left, [1, 1] bottom right, in the order the storm passes them. */
  path?: TrackPoint[]
  /** The name beside the storm. */
  label?: string
  /** Seconds the storm takes to travel the whole track. */
  duration?: number
  /** Where it stands when motion is off, and on first paint: a share of the track, 0 to 1. */
  at?: number
  /** Height in px. The width follows the container. */
  height?: number
  /** Radius of the spiral in px. */
  size?: number
  /** Colour of the grid, the points and the forecast line. Defaults to the text colour. */
  color?: string
  /** Colour of the storm, its wake and its cone. */
  accent?: string
  /** Draw the faint grid behind, like the lines of a chart. */
  grid?: boolean
  className?: string
  style?: CSSProperties
}

export function BaoSo({ path = TRACK, label = "Bão số 3", duration = 9, at = 0.45, height = 260, size = 24, color = "currentColor", accent = "#e2472f", grid = true, className, style }: BaoSoProps) {
  const id = `vnl-bao-so-${useId().replace(/[^a-z0-9]/gi, "")}`
  const svg = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(640)
  const H = height
  const pts = useMemo(() => path.map(([x, y]): TrackPoint => [x * W, y * H]), [path, W, H])
  const total = useMemo(() => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0), [pts])
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("")
  // The cone: the further ahead, the less sure the forecast, so the band around the track widens.
  const cone = useMemo(() => {
    const side = (sign: number) => pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const r = size * (0.3 + (1.5 * i) / Math.max(1, pts.length - 1)) * sign
      return `${(p[0] - ((b[1] - a[1]) / d) * r).toFixed(1)} ${(p[1] + ((b[0] - a[0]) / d) * r).toFixed(1)}`
    })
    return pts.length > 1 ? `M${[...side(1), ...side(-1).reverse()].join("L")}Z` : ""
  }, [pts, size])
  const labelW = label.length * 7.4 + 18
  const place = useMemo(() => (u: number) => {
    const [x, y] = along(pts, u)
    // The label sits up and to the right of the storm, and changes side when there is no room.
    const tx = x + (x + size * 1.25 + labelW > W ? -size * 1.25 - labelW : size * 1.25), ty = y + (y < size * 1.1 + 40 ? size * 0.6 : -size * 1.1 - 12)
    return { storm: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, tag: `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`, dash: `${(total * u).toFixed(1)} ${(total + 1).toFixed(1)}` }
  }, [pts, total, size, labelW, W])
  const still = place(at)

  useEffect(() => {
    const el = svg.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.max(200, Math.round(el.getBoundingClientRect().width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = svg.current
    if (!el || duration <= 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const storm = el.querySelector("[data-storm]"), spin = el.querySelector("[data-spin]"), tag = el.querySelector("[data-tag]"), done = el.querySelector("[data-done]")
    let raf = 0, seen = true
    const frame = (now: number) => {
      // It travels the track, waits a moment at landfall, then starts again from the sea.
      const t = now / 1000, u = Math.min(1, (t % (duration + 1.6)) / duration), p = place(u)
      storm?.setAttribute("transform", p.storm)
      tag?.setAttribute("transform", p.tag)
      spin?.setAttribute("transform", `rotate(${(-t * 150) % 360})`)
      done?.setAttribute("stroke-dasharray", p.dash)
      if (seen) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [place, duration])

  const step = Math.max(40, Math.round(W / 8))
  return (
    <svg ref={svg} role="img" aria-label={label} className={className} width="100%" height={H} style={{ display: "block", overflow: "hidden", color, ...style }} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <radialGradient id={id}><stop offset="0" stopColor={accent} stopOpacity=".5" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
      </defs>
      {grid && (
        <g strokeWidth={1} opacity={0.14} strokeDasharray="2 5">
          {Array.from({ length: Math.ceil(W / step) }, (_, i) => <path key={i} d={`M${(i + 0.5) * step} 0V${H}`} />)}
          {Array.from({ length: Math.ceil(H / step) }, (_, i) => <path key={i} d={`M0 ${(i + 0.5) * step}H${W}`} />)}
        </g>
      )}
      <path d={cone} fill={accent} stroke="none" opacity={0.12} />
      <path d={line} strokeWidth={1.5} strokeDasharray="1 7" opacity={0.75} />
      <path data-done="" d={line} stroke={accent} strokeWidth={2.5} strokeDasharray={still.dash} />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={3} fill="currentColor" stroke="none" />)}
      <g data-storm="" transform={still.storm}>
        <circle r={size * 2.1} fill={`url(#${id})`} stroke="none" />
        <g data-spin="" stroke={accent} strokeWidth={size * 0.2}>
          <path d={band(0, size)} />
          <path d={band(Math.PI, size)} />
          <circle r={size * 0.27} strokeWidth={size * 0.17} />
        </g>
      </g>
      <g data-tag="" transform={still.tag} stroke="none">
        <rect width={labelW} height={24} rx={4} fill={accent} />
        <text x={labelW / 2} y={16.5} textAnchor="middle" fill="#fff" style={{ font: "700 13px/1 system-ui, sans-serif" }}>{label}</text>
      </g>
    </svg>
  )
}
