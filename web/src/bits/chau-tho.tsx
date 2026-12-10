// ChauTho: a river delta. One silty river comes down and splits, and splits again, into channels that wind across the rice land to the sea; then the water keeps flowing and dug canals cross between the branches.
// From vnlogos Studio (https://vnlogos.com/studio/chau-tho/). MIT.
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"

const css = `
.vnl-chau-tho-ch { stroke-dasharray: var(--l) var(--l); stroke-dashoffset: var(--l); }
.vnl-chau-tho-flow, .vnl-chau-tho-late { opacity: 0; }
[data-on] .vnl-chau-tho-ch { animation: vnl-chau-tho-grow var(--d) linear var(--t) forwards; }
[data-on] .vnl-chau-tho-flow { animation: vnl-chau-tho-in 1s ease var(--t) forwards, vnl-chau-tho-run var(--f) linear var(--t) infinite; }
[data-on] .vnl-chau-tho-late { animation: vnl-chau-tho-in 1.4s ease var(--t) forwards; }
@keyframes vnl-chau-tho-grow { to { stroke-dashoffset: 0; } }
@keyframes vnl-chau-tho-in { to { opacity: 1; } }
@keyframes vnl-chau-tho-run { to { stroke-dashoffset: -32; } }
@media (prefers-reduced-motion: reduce) {
  .vnl-chau-tho-ch, [data-on] .vnl-chau-tho-ch { stroke-dashoffset: 0; animation: none; }
  .vnl-chau-tho-late, [data-on] .vnl-chau-tho-late { opacity: 1; animation: none; }
  .vnl-chau-tho-flow { display: none; }
}
`

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

export type Channel = { pts: [number, number][]; width: number; len: number; start: number; mouth: boolean }

/** Grow a delta in a W × H box: a river from the top that forks `levels` times on its way to the coast. Pure and seeded. */
export function growDelta(W: number, H: number, levels: number, seed: number) {
  const rand = rng(seed), out: Channel[] = []
  const x0 = W * (0.4 + rand() * 0.2)
  // The land the river has built pushes the shore out into a lobe in front of it.
  const coast = (x: number) => H * (0.78 + 0.05 * Math.exp(-(((x - x0 - W * 0.05) / (W * 0.3)) ** 2)) + 0.02 * Math.sin((x / W) * 5 + seed) + 0.012 * Math.sin((x / W) * 13 + seed * 2))
  const deep = Math.max(1, Math.min(levels, Math.floor(Math.log2(W / 28))))
  const grow = (x: number, y: number, angle: number, width: number, depth: number, start: number) => {
    const pts: [number, number][] = [[x, y]], step = 6
    // How far to run before forking: a share of what is left to the sea, so forks spread over the whole plain.
    const forks = depth < deep && width > 1.1 && (depth < 2 || rand() > 0.15)
    const at = forks ? Math.max(30, (coast(x) - y) * (0.28 + rand() * 0.24)) : Infinity
    let len = 0, a = angle, bend = 0
    for (;;) {
      // Rivers in flat land wander: the heading drifts and swings back, never straight for long,
      // but each branch keeps to the direction it set off in, so the delta fans out.
      bend = bend * 0.86 + (rand() - 0.5) * 0.1
      a += bend + (angle - a) * 0.05
      if (x < W * 0.04) a += 0.06
      if (x > W * 0.96) a -= 0.06
      a = Math.max(-1.15, Math.min(1.15, a))
      x += Math.sin(a) * step; y += Math.cos(a) * step; len += step
      pts.push([x, y])
      if (y >= coast(x) + 4) { out.push({ pts, width, len, start, mouth: true }); return }
      if (len >= at) break
    }
    out.push({ pts, width, len, start, mouth: false })
    // The two arms lean apart from the way the parent was going, a little less at each fork, so they fan out and do not cross.
    const spread = (0.4 - depth * 0.06) * (0.7 + rand() * 0.5), wide = width * (0.72 + rand() * 0.1)
    grow(x, y, angle - spread, wide, depth + 1, start + len)
    grow(x, y, angle + spread, width * 1.56 - wide, depth + 1, start + len)
  }
  grow(x0, -8, (rand() - 0.5) * 0.3, Math.max(5, Math.min(20, W * 0.018)), 0, 0)
  // Straight dug canals link neighbouring branches at about the same height, as on the Mekong plain.
  const canals: { x1: number; y1: number; x2: number; y2: number; start: number }[] = []
  const end = Math.max(...out.map((c) => c.start + c.len))
  for (let tries = 0; tries < 60 && canals.length < Math.round(W / 140); tries++) {
    const p = out[Math.floor(rand() * out.length)], q = out[Math.floor(rand() * out.length)]
    if (p === q) continue
    const [x1, y1] = p.pts[Math.floor(rand() * p.pts.length)], near = q.pts.reduce((b, pt) => (Math.abs(pt[1] - y1) < Math.abs(b[1] - y1) ? pt : b))
    const dx = Math.abs(near[0] - x1)
    if (dx < W * 0.08 || dx > W * 0.35 || Math.abs(near[1] - y1) > 18 || y1 < H * 0.15 || y1 > coast(x1) - 12) continue
    canals.push({ x1, y1, x2: near[0], y2: near[1], start: end + canals.length * 90 })
  }
  return { channels: out, canals, coast, end }
}

export type ChauThoProps = {
  /** How many times the river forks on its way to the sea. */
  levels?: number
  /** How fast the channels grow, in px per second. */
  speed?: number
  /** Colour of the river: the silt of the Mekong by default. */
  water?: string
  /** Colour of the land. */
  land?: string
  /** Colour of the sea. */
  sea?: string
  /** A different seed grows a different delta. */
  seed?: number
  /** Content shown in front. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

const line = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")

export function ChauTho({ levels = 4, speed = 200, water = "#b98a52", land = "#4f6a2e", sea = "#2a6672", seed = 9, children, className, style }: ChauThoProps) {
  const id = `vnl-ct-${useId().replace(/[^a-z0-9]/gi, "")}`
  const ref = useRef<SVGSVGElement>(null)
  const [box, setBox] = useState({ W: 1000, H: 600 })
  const [on, setOn] = useState(false)
  const { W, H } = box
  const plan = useMemo(() => growDelta(W, H, levels, seed), [W, H, levels, seed])
  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Snap to 20 px so a scrollbar appearing does not regrow the whole delta.
    const ro = new ResizeObserver(() => { const r = el.getBoundingClientRect(); setBox({ W: Math.max(200, Math.round(r.width / 20) * 20), H: Math.max(150, Math.round(r.height / 20) * 20) }) })
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.2 })
    ro.observe(el); io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])
  const coastPath = `M0 ${plan.coast(0).toFixed(1)}` + Array.from({ length: 41 }, (_, i) => `L${((W * i) / 40).toFixed(1)} ${plan.coast((W * i) / 40).toFixed(1)}`).join("")
  const s = (px: number) => `${(px / Math.max(10, speed)).toFixed(2)}s`
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: land, ...style }}>
      <style href="vnl-chau-tho" precedence="default">{css}</style>
      <svg ref={ref} data-on={on || undefined} aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          {/* Paddies: small plots with their bunds, all a little askew. */}
          <pattern id={`${id}p`} width={26} height={15} patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
            <path d="M0 .5H26M.5 0V15M13 7.5H26" stroke="#000" strokeOpacity={0.13} strokeWidth={1} />
          </pattern>
          <radialGradient id={`${id}s`}><stop offset="0" stopColor={water} stopOpacity={0.55} /><stop offset="1" stopColor={water} stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#${id}p)`} />
        {/* A new layout grows again from the top. */}
        <g key={`${W}x${H}:${levels}:${seed}`}>
        <path d={`${coastPath}L${W} ${H + 10}L0 ${H + 10}Z`} fill={sea} />
        {/* Mangroves along the shore. */}
        <path d={coastPath} stroke="#203a1c" strokeWidth={5} strokeDasharray="0.1 6" strokeOpacity={0.7} transform="translate(0 -2)" />
        {/* Silt fans out into the sea from each mouth. */}
        {plan.channels.filter((c) => c.mouth).map((c, i) => {
          const [x, y] = c.pts[c.pts.length - 1]
          return <ellipse key={i} className="vnl-chau-tho-late" cx={x} cy={y + c.width * 2} rx={c.width * 6 + 12} ry={c.width * 3 + 6} fill={`url(#${id}s)`} style={{ "--t": s(c.start + c.len) } as CSSProperties} />
        })}
        {plan.canals.map((k, i) => (
          <line key={i} className="vnl-chau-tho-late" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} stroke={water} strokeWidth={1.3} style={{ "--t": s(k.start) } as CSSProperties} />
        ))}
        {plan.channels.map((c, i) => (
          <path key={i} className="vnl-chau-tho-ch" d={line(c.pts)} stroke={water} strokeWidth={c.width} style={{ "--l": c.len + 2, "--d": s(c.len), "--t": s(c.start) } as CSSProperties} />
        ))}
        {/* The current, once the channel is there: light flecks drifting downstream. */}
        {plan.channels.filter((c) => c.width > 2.2).map((c, i) => (
          <path key={i} className="vnl-chau-tho-flow" d={line(c.pts)} stroke="#fff" strokeOpacity={0.3} strokeWidth={Math.max(0.8, c.width * 0.22)} strokeDasharray="3 13" style={{ "--t": s(c.start + c.len), "--f": `${(32 / (12 + c.width * 2)).toFixed(2)}s` } as CSSProperties} />
        ))}
        </g>
      </svg>
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
