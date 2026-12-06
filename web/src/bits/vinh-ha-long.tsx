// VinhHaLong: limestone islands in mist. Layers of karst towers fade with distance and slide past each other as the pointer moves, their feet lost in haze, while a junk with brown sails crosses slowly between them.
// From vnlogos Studio (https://vnlogos.com/studio/vinh-ha-long/). MIT.
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32): the same seed always raises the same islands.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const PAD = 90

/** The skyline of one row of karst islands as an SVG path, standing on the line y = base. `near` runs from 0 (far, small) to 1 (close, large). */
export function karst(rand: () => number, W: number, H: number, base: number, near: number) {
  const n = Math.max(2, Math.round((W + PAD * 2) / (H * (0.34 + near * 0.5))))
  const peaks: { cx: number; wd: number; ht: number }[] = []
  for (let i = 0; i < n; i++) {
    const cx = -PAD + ((i + 0.15 + rand() * 0.7) * (W + PAD * 2)) / n, ht = H * (0.07 + 0.2 * near) * (0.55 + rand() * 0.9), wd = ht * (0.45 + rand() * 0.7)
    // Leave some open water, and give most towers a lower shoulder beside them.
    if (rand() < 0.22) continue
    peaks.push({ cx, wd, ht })
    if (rand() < 0.7) peaks.push({ cx: cx + (rand() - 0.5) * wd * 1.7, wd: wd * (0.5 + rand() * 0.4), ht: ht * (0.4 + rand() * 0.45) })
  }
  const q1 = rand() * 6, q2 = rand() * 6
  let d = `M${-PAD} ${Math.round(base)}`
  for (let x = -PAD; x <= W + PAD; x += 4) {
    let y = 0
    // Sheer sides and a rounded crown: what rain does to limestone.
    for (const p of peaks) { const u = Math.abs((x - p.cx) / p.wd); if (u < 1) y = Math.max(y, p.ht * (1 - u ** 2.4) ** 0.5) }
    if (y > 0) y = Math.max(0, y + (Math.sin(x * 0.11 + q1) + Math.sin(x * 0.29 + q2)) * H * 0.006 * (0.5 + near))
    d += `L${x} ${Math.round(base - y)}`
  }
  return `${d}L${W + PAD} ${Math.round(base)}Z`
}

export type VinhHaLongProps = {
  /** How many rows of islands, from the horizon to the foreground. */
  layers?: number
  /** Colour of the nearest islands. The far ones fade from it into the mist. */
  color?: string
  /** Colour of the mist, the sky and the water. */
  mist?: string
  /** Colour of the junk's sails. */
  sail?: string
  /** Seconds the junk takes to cross. 0 leaves it out. */
  crossing?: number
  /** A different seed raises different islands. */
  seed?: number
  /** Content shown in front of the bay. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function VinhHaLong({ layers = 4, color = "#3b535e", mist = "#e2eaea", sail = "#a4502e", crossing = 90, seed = 8, children, className, style }: VinhHaLongProps) {
  const id = `vnl-vinh-ha-long-${useId().replace(/[^a-z0-9]/gi, "")}`
  const root = useRef<HTMLDivElement>(null)
  const [{ W, H }, setBox] = useState({ W: 1200, H: 420 })
  const n = Math.max(2, layers)
  const rows = useMemo(() => {
    const rand = rng(seed)
    return Array.from({ length: n }, (_, l) => { const near = l / (n - 1), base = H * 0.56 + near * H * 0.11; return { near, base, d: karst(rand, W, H, base, near) } })
  }, [seed, n, W, H])
  // The junk sails in the gap behind the nearest row.
  const lane = rows[n - 2]

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => { const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0) setBox({ W: Math.round(r.width), H: Math.round(r.height) }) })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const slides = [...el.querySelectorAll<SVGGElement>("[data-near]")], junk = el.querySelector<SVGGElement>("[data-junk]")
    let raf = 0, seen = true, aim = 0, px = 0
    const frame = (now: number) => {
      px += (aim - px) * 0.05
      for (const g of slides) g.setAttribute("transform", `translate(${(-px * (5 + 30 * Number(g.dataset.near))).toFixed(2)} 0)`)
      const u = (now / 1000 / Math.max(1, crossing) + 0.32) % 1
      junk?.setAttribute("transform", `translate(${(u * (W + 160) - 80).toFixed(1)} ${(lane.base + H * 0.035 + Math.sin(now / 900) * 1.2).toFixed(1)}) scale(${(H / 420) * (0.55 + lane.near * 0.6)})`)
      if (seen) raf = requestAnimationFrame(frame)
    }
    frame(0)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); aim = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)) }
    const leave = () => { aim = 0 }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave)
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) }
  }, [W, H, crossing, lane])

  const stop = (c: string, o = 1) => ({ stopColor: c, stopOpacity: o })
  return (
    <div ref={root} className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ position: "absolute", inset: 0, display: "block" }}>
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={stop(`color-mix(in srgb, ${mist} 78%, #f3d9b4)`)} />
            <stop offset="0.56" style={stop(mist)} />
            <stop offset="1" style={stop(`color-mix(in srgb, ${mist} 70%, ${color})`)} />
          </linearGradient>
          <linearGradient id={`${id}-fog`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={stop(mist, 0)} /><stop offset="0.55" style={stop(mist, 0.9)} /><stop offset="1" style={stop(mist, 0)} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#${id}-sky)`} />
        <circle cx={W * 0.72} cy={H * 0.2} r={H * 0.05} fill="#fff" opacity={0.7} />
        {rows.map((r, l) => (
          <g key={l}>
            <g data-near={r.near} fill={color}>
              {/* The reflection: the same skyline folded down into the water, squashed and faint. */}
              <use href={`#${id}-${l}`} opacity={0.3} transform={`translate(0 ${r.base}) scale(1 -.45) translate(0 ${-r.base})`} />
              <path id={`${id}-${l}`} d={r.d} opacity={0.18 + 0.76 * r.near ** 1.3} />
            </g>
            {/* Haze lies on the water between one row and the next. */}
            <rect x={0} y={r.base - H * 0.06} width={W} height={H * 0.12} fill={`url(#${id}-fog)`} opacity={0.85 - r.near * 0.3} />
            {l === n - 2 && crossing > 0 && (
              <g data-junk="" transform="translate(-999 0)">
                <ellipse cx={2} cy={9} rx={30} ry={2.2} fill={color} opacity={0.22} />
                <path d="M-26 0Q-24 8-14 8H14Q24 7 30-4L18 0Z" fill={color} />
                <path d="M-14-1V-22Q-4-21 0-10L-3-3ZM0-1V-31Q14-30 20-14L16-2ZM15-1V-20Q25-19 29-9L26-3Z" fill={sail} />
                <path d="M-14-8-1-8M-14-15-2-13M0-9 18-8M0-17 19-14M0-24 15-22M15-8 28-7M15-14 27-12" stroke={color} strokeOpacity={0.45} strokeWidth={0.6} fill="none" />
              </g>
            )}
          </g>
        ))}
      </svg>
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
