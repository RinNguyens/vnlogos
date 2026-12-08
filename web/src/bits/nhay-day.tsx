// NhayDay: skipping rope. The rope swings over a small figure, down in front and round behind, and she hops each time it sweeps the ground. A loader.
// From vnlogos Studio (https://vnlogos.com/studio/nhay-day/). MIT.
import { useEffect, useRef, type CSSProperties } from "react"

export type NhayDayProps = {
  /** Width in px. It is about as tall as it is wide. */
  size?: number
  /** Colour of the figure. Defaults to the text colour. */
  color?: string
  /** Colour of the dress. */
  dress?: string
  /** Colour of the rope. */
  rope?: string
  /** Jumps per second. */
  speed?: number
  /** What a screen reader says while she skips. */
  label?: string
  className?: string
  style?: CSSProperties
}

// One moment of the swing. a is the rope's angle: 0 overhead, a quarter turn later level in front, half a turn at her feet.
function pose(a: number) {
  const down = -Math.cos(a), jump = 12 * Math.max(0, down) ** 1.2
  const hy = -36 - 2.5 * Math.cos(a), dip = (down > 0 ? 37 : 50) * down
  const c = (hy + dip / 0.75).toFixed(1)
  return {
    jump,
    front: Math.sin(a) >= 0,
    rope: `M-22 ${hy.toFixed(1)}C-48 ${c} 48 ${c} 22 ${hy.toFixed(1)}`,
    // Shoulders ride up with the hop, the hands stay where the rope needs them.
    arms: `M-6 ${(-48 - jump).toFixed(1)}L-22 ${hy.toFixed(1)}M6 ${(-48 - jump).toFixed(1)}L22 ${hy.toFixed(1)}`,
  }
}

export function NhayDay({ size = 120, color = "currentColor", dress = "#d9442b", rope = "#c79a3c", speed = 1.5, label = "Đang tải", className, style }: NhayDayProps) {
  const root = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const el = root.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const q = (s: string) => el.querySelector<SVGElement>(`[data-${s}]`)
    const kid = q("kid"), arms = q("arms"), back = q("back"), front = q("front"), shade = q("shade")
    let a = 0, last = 0, raf = 0, seen = true
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      a = (a + dt * speed * 2 * Math.PI) % (2 * Math.PI)
      const p = pose(a)
      kid?.setAttribute("transform", `translate(0 ${(-p.jump).toFixed(1)})`)
      arms?.setAttribute("d", p.arms)
      back?.setAttribute("d", p.rope); front?.setAttribute("d", p.rope)
      back?.setAttribute("opacity", p.front ? "0" : ".45"); front?.setAttribute("opacity", p.front ? "1" : "0")
      shade?.setAttribute("rx", (15 - p.jump * 0.5).toFixed(1))
      if (seen) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [speed])

  // The still picture: the rope at the top of its swing.
  const p = pose(0.5)
  const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const
  return (
    <svg ref={root} role="img" aria-label={label} className={className} viewBox="-56 -92 112 100" width={size} height={(size * 100) / 112} style={{ display: "block", overflow: "visible", color, ...style }}>
      <ellipse data-shade="" cx="0" cy="2.5" rx="15" ry="2.6" fill="currentColor" opacity=".2" />
      <path data-back="" d={p.rope} {...line} stroke={rope} strokeWidth="1.6" opacity="0" />
      <g data-kid="" transform={`translate(0 ${-p.jump})`}>
        {/* Two short pigtails, a round head, an A-line dress and bare legs. */}
        <circle cx="-9.5" cy="-58" r="3.4" fill="currentColor" />
        <circle cx="9.5" cy="-58" r="3.4" fill="currentColor" />
        <circle cx="0" cy="-62" r="9" fill="currentColor" />
        <path d="M-4-24V-1M4-24V-1" {...line} stroke="currentColor" strokeWidth="3.4" />
        <path d="M-6.5-52H6.5L13-24H-13Z" fill={dress} stroke={dress} strokeWidth="2" strokeLinejoin="round" />
      </g>
      <path data-arms="" d={p.arms} {...line} stroke="currentColor" strokeWidth="3" />
      <path data-front="" d={p.rope} {...line} stroke={rope} strokeWidth="2" />
    </svg>
  )
}
