// DenLong: a Hội An lantern street at night. Rows of silk lanterns in several shapes and colours hang from their wires and sway in the breeze, and the ones near the pointer glow brighter and swing when it brushes past.
// From vnlogos Studio (https://vnlogos.com/studio/den-long/). MIT.
import { Fragment, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// The usual frames, as a profile: how wide the silk is (0 to 1) going down from the top cap (u = 0)
// to the bottom cap (u = 1). The bamboo ribs are the same profile seen at an angle.
type Shape = { h: number; wd: number; neck: number; ribs: number; p: (u: number) => number }
const SHAPES: Shape[] = [
  { h: 0.9, wd: 1, neck: 0.34, ribs: 6, p: (u) => Math.sin(Math.PI * u) ** 0.6 }, // round
  { h: 1.08, wd: 1, neck: 0.2, ribs: 8, p: (u) => Math.sin(Math.PI * u ** 1.45) ** 0.8 }, // garlic, fullest low down
  { h: 1.5, wd: 0.74, neck: 0.42, ribs: 6, p: (u) => Math.sin(Math.PI * u) ** 0.75 }, // long
  { h: 1.1, wd: 0.95, neck: 0.34, ribs: 4, p: (u) => Math.min(1, u / 0.36, (1 - u) / 0.36) }, // faceted
  { h: 1.05, wd: 0.78, neck: 0.88, ribs: 5, p: (u) => Math.sin(Math.PI * u) }, // drum
]
/** The silk colours of a Hội An lantern stall. */
export const DEN_LONG_COLORS = ["#d8262c", "#f1a21a", "#c92a6d", "#e8632a", "#2f8f5b", "#2d5fae", "#7d3aa0", "#d8262c", "#f1a21a"]

const f = (x: number) => x.toFixed(1)
function draw(s: Shape, w: number, top: number) {
  const H = w * s.h, half = (u: number) => (w / 2) * (s.neck + (1 - s.neck) * s.p(u))
  const us = Array.from({ length: 29 }, (_, i) => i / 28)
  const side = (k: number, list: number[]) => list.map((u) => `${f(half(u) * k)} ${f(top + u * H)}`).join("L")
  const ribs = Array.from({ length: s.ribs - 1 }, (_, i) => `M${side(Math.cos(((i + 1) * Math.PI) / s.ribs), us)}`).join("")
  return { body: `M${side(1, us)}L${side(-1, [...us].reverse())}Z`, ribs, H }
}

type Lamp = { x: number; y: number; drop: number; w: number; s: number; c: number; row: number; ph: number }
function layout(seed: number, rows: number, W: number, H: number, size: number, n: number) {
  const rand = rng(seed)
  const wires: { y: number; sag: number; k: number }[] = []
  const lamps: Lamp[] = []
  for (let row = 0; row < rows; row++) {
    // k runs from the far row (0, small and high) to the near row (1, big and hanging low).
    const k = rows === 1 ? 1 : row / (rows - 1), sc = 0.45 + 0.55 * k
    const y = H * (0.1 - k * 0.07) + rand() * H * 0.03, sag = H * (0.02 + rand() * 0.04)
    wires.push({ y, sag, k })
    const step = size * sc * 1.5
    for (let x = rand() * step; x < W + step * 0.3; x += step * (0.8 + rand() * 0.55)) {
      const s = Math.floor(rand() * SHAPES.length), w = size * sc * SHAPES[s].wd * (0.85 + rand() * 0.3)
      const t = (x + 20) / (W + 40), hy = y + 4 * sag * t * (1 - t)
      const room = H - hy - w * (SHAPES[s].h + 0.62) - 6
      lamps.push({ x, y: hy, drop: Math.max(4, Math.min(room, H * (0.05 + k * 0.22) * (0.5 + rand()))), w, s, c: Math.floor(rand() * n), row, ph: rand() * 6.28 })
    }
  }
  return { wires, lamps }
}

export type DenLongProps = {
  /** How many rows of lanterns, from the far end of the street to the near one. */
  rows?: number
  /** Width in px of a lantern in the nearest row. */
  size?: number
  /** Silk colours, picked at random for each lantern. */
  colors?: string[]
  /** 0 hangs still, 1 is an evening breeze, 2 is a gusty night. */
  sway?: number
  /** A different seed hangs the lanterns differently. */
  seed?: number
  /** The least height in px. It grows with its container or its content. */
  height?: number
  /** CSS background behind the lanterns. "transparent" lets the page show through. */
  background?: string
  /** Colour of the wires and strings. */
  wire?: string
  /** Content shown in front of the lanterns. */
  children?: ReactNode
  /** Class on the root element. */
  className?: string
  /** Style on the root element. */
  style?: CSSProperties
}

export function DenLong({ rows = 3, size = 64, colors = DEN_LONG_COLORS, sway = 1, seed = 4, height = 320, background = "linear-gradient(#0c0a16, #1d1016 70%, #2a1512)", wire = "rgb(255 230 190 / .35)", children, className, style }: DenLongProps) {
  const root = useRef<HTMLDivElement>(null)
  const id = `vnl-den-long-${useId().replace(/[^a-z0-9]/gi, "")}`
  const [dim, setDim] = useState({ W: 960, H: height })
  const plan = useMemo(() => layout(seed, rows, dim.W, dim.H, size, colors.length), [seed, rows, dim.W, dim.H, size, colors.length])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => { const r = el.getBoundingClientRect(); setDim({ W: Math.max(200, Math.round(r.width)), H: Math.max(120, Math.round(r.height)) }) })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const swings = [...el.querySelectorAll<SVGGElement>("[data-swing]")]
    const lights = [...el.querySelectorAll<SVGElement>("[data-light]")]
    const L = plan.lamps, a = L.map(() => 0), v = L.map(() => 0), g = L.map(() => 0.3)
    const p = { x: -9999, y: -9999, vx: 0, t: 0 }
    const R = Math.max(70, size * 1.5)
    let raf = 0, seen = true, last = 0
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016, t = now / 1000
      last = now
      p.vx *= 0.88
      L.forEach((l, i) => {
        const arm = l.drop + l.w * (0.09 + SHAPES[l.s].h / 2), rad = (a[i] * Math.PI) / 180
        const dx = l.x - Math.sin(rad) * arm - p.x, dy = l.y + Math.cos(rad) * arm - p.y, d2 = dx * dx + dy * dy
        // The breeze travels down the street, so neighbours swing a little after each other.
        const want = sway * (3.5 * Math.sin(t * 0.7 - l.x * 0.006 + l.ph * 0.2) + 1.4 * Math.sin(t * 1.9 + l.ph))
        // A pendulum: a longer string swings more slowly. A pointer brushing past gives it a push.
        v[i] += ((345 / (arm + 10)) * (want - a[i]) - 0.9 * v[i]) * dt - p.vx * 0.01 * Math.exp(-d2 / (2 * (l.w * 0.9) ** 2))
        a[i] = Math.max(-35, Math.min(35, a[i] + v[i] * dt))
        g[i] += (0.3 + 0.7 * Math.exp(-d2 / (2 * R * R)) + 0.03 * Math.sin(t * 5 + l.ph * 3) - g[i]) * Math.min(1, dt * 6)
        swings[i].setAttribute("transform", `rotate(${a[i].toFixed(2)})`)
        const o = (0.15 + 0.85 * g[i]).toFixed(3)
        lights[i * 2].setAttribute("opacity", o); lights[i * 2 + 1].setAttribute("opacity", o)
      })
      if (seen) raf = requestAnimationFrame(frame)
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
      if (p.x > -9000) p.vx = Math.max(-3000, Math.min(3000, ((x - p.x) / Math.max(8, e.timeStamp - p.t)) * 1000))
      p.x = x; p.y = y; p.t = e.timeStamp
    }
    const leave = () => { p.x = p.y = -9999; p.vx = 0 }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave)
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) }
  }, [plan, sway, size])

  return (
    <div ref={root} className={className} style={{ position: "relative", overflow: "hidden", minHeight: height, background, ...style }}>
      <svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: 0, display: "block" }}>
        <defs>
          {colors.map((c, i) => (
            <Fragment key={i}>
              <radialGradient id={`${id}b${i}`} cx="50%" cy="44%" r="62%">
                <stop offset="0" style={{ stopColor: `color-mix(in srgb, ${c} 45%, #fff2c8)` }} />
                <stop offset=".6" style={{ stopColor: c }} />
                <stop offset="1" style={{ stopColor: `color-mix(in srgb, ${c} 60%, #1a0505)` }} />
              </radialGradient>
              <radialGradient id={`${id}h${i}`}>
                <stop offset="0" stopColor={c} stopOpacity=".55" />
                <stop offset=".4" stopColor={c} stopOpacity=".2" />
                <stop offset="1" stopColor={c} stopOpacity="0" />
              </radialGradient>
            </Fragment>
          ))}
          <radialGradient id={`${id}core`}>
            <stop offset="0" stopColor="#fff8dc" stopOpacity=".95" />
            <stop offset=".5" stopColor="#ffd98a" stopOpacity=".45" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
        </defs>
        {plan.wires.map((wr, row) => (
          <g key={row} opacity={0.55 + 0.45 * wr.k}>
            <path d={`M-20 ${f(wr.y)}Q${f(dim.W / 2)} ${f(wr.y + 2 * wr.sag)} ${dim.W + 20} ${f(wr.y)}`} stroke={wire} strokeWidth={0.6 + wr.k} fill="none" />
            {plan.lamps.filter((l) => l.row === row).map((l, i) => {
              const sh = SHAPES[l.s], cap = Math.max(2, l.w * 0.09), top = l.drop + cap, cw = l.w * Math.max(0.3, sh.neck) * 1.05
              const { body, ribs, H } = draw(sh, l.w, top), foot = top + H + cap, tl = l.w * 0.5
              return (
                <g key={i} transform={`translate(${f(l.x)} ${f(l.y)})`}>
                  <g data-swing="">
                    <circle data-light="" cy={top + H / 2} r={l.w * 1.35} fill={`url(#${id}h${l.c})`} opacity={0.405} />
                    <path d={`M0 0V${f(top)}`} stroke={wire} strokeWidth={0.8} />
                    <path d={body} fill={`url(#${id}b${l.c})`} />
                    <ellipse data-light="" cy={top + H * 0.48} rx={l.w * 0.36} ry={H * 0.36} fill={`url(#${id}core)`} opacity={0.405} />
                    <path d={ribs} fill="none" strokeWidth={Math.max(0.6, l.w * 0.018)} opacity={0.7} style={{ stroke: `color-mix(in srgb, ${colors[l.c]} 50%, #2a0a00)` }} />
                    {/* Turned wooden caps top and bottom, and the silk tassel. */}
                    <rect x={-cw / 2} y={l.drop} width={cw} height={cap} rx={cap * 0.3} fill="#3b2413" stroke="#c99a3e" strokeWidth={0.5} />
                    <rect x={-cw / 2} y={top + H} width={cw} height={cap} rx={cap * 0.3} fill="#3b2413" stroke="#c99a3e" strokeWidth={0.5} />
                    <g stroke={l.c % 2 ? "#d4342a" : "#e2b049"} strokeWidth={Math.max(0.7, l.w * 0.025)} strokeLinecap="round" fill="none">
                      <path d={`M0 ${f(foot)}V${f(foot + tl * 0.22)}`} strokeWidth={Math.max(1.4, l.w * 0.07)} />
                      {[-2, -1, 0, 1, 2].map((d) => <path key={d} d={`M0 ${f(foot + tl * 0.2)}L${f(d * l.w * 0.035)} ${f(foot + tl)}`} />)}
                    </g>
                  </g>
                </g>
              )
            })}
          </g>
        ))}
      </svg>
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
