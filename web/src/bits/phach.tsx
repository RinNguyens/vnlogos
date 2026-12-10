// Phach: the clappers that keep time in ca trù. Two bamboo sticks beat a rhythm pattern on a small block and a row of dots marks the beats. A loader with a pulse.
// From vnlogos Studio (https://vnlogos.com/studio/phach/). MIT.
import { useEffect, useMemo, useRef, type CSSProperties } from "react"

/** Read a pattern: "x" is a stroke, "X" a stroke with both sticks, anything else a rest. Returns 1, 2 or 0 for each step. */
export const parsePattern = (pattern: string): number[] => {
  const steps = [...pattern.replace(/\s/g, "")].map((c) => (c === "X" ? 2 : c === "x" ? 1 : 0))
  return steps.length ? steps : [1]
}

export type PhachProps = {
  /** Beats per minute. A step of the pattern is half a beat. */
  bpm?: number
  /** The rhythm: "x" a stroke, "X" both sticks together, "." a rest. It repeats. */
  pattern?: string
  /** Width in px. The height is six tenths of it. */
  size?: number
  /** Colour of the bamboo. */
  color?: string
  /** Colour of the beat dots. Defaults to the text colour. */
  dot?: string
  /** Set to false to hold the sticks up. */
  playing?: boolean
  /** What a screen reader announces. */
  label?: string
  className?: string
  style?: CSSProperties
}

const UP = 30

export function Phach({ bpm = 100, pattern = "x.xx.xX.", size = 140, color = "#c9a55c", dot = "currentColor", playing = true, label = "Đang tải", className, style }: PhachProps) {
  const svg = useRef<SVGSVGElement>(null)
  const steps = useMemo(() => parsePattern(pattern), [pattern])
  const n = steps.length

  useEffect(() => {
    const el = svg.current
    if (!el || !playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const sticks = [...el.querySelectorAll<SVGGElement>("[data-stick]")]
    const dots = [...el.querySelectorAll<SVGCircleElement>("[data-dot]")]
    const spark = el.querySelector<SVGGElement>("[data-spark]")
    const sd = 30 / Math.max(20, bpm), cycle = n * sd
    // The sticks take the strokes in turn, left then right; an accent brings both down at once.
    const hits: number[][] = [[], []]
    let turn = 0
    steps.forEach((s, i) => { if (s === 2) { hits[0].push(i * sd); hits[1].push(i * sd) } else if (s === 1) { hits[turn].push(i * sd); turn = 1 - turn } })
    const fall = Math.min(0.11, sd * 0.6)
    let raf = 0, seen = true
    const frame = (now: number) => {
      const t = (now / 1000) % cycle
      let fresh = 9
      sticks.forEach((g, s) => {
        let since = 9, until = 9
        for (const h of hits[s]) { since = Math.min(since, (t - h + cycle) % cycle); until = Math.min(until, (h - t + cycle) % cycle) }
        // Down fast, landing exactly on the step, then springing back up off the block.
        const down = until < fall ? UP * (1 - (1 - until / fall) ** 2) : UP
        const a = Math.min(down, UP * (1 - Math.exp(-since * 16)))
        g.setAttribute("transform", s === 0 ? `rotate(${(-a).toFixed(2)} 8 30)` : `rotate(${a.toFixed(2)} 112 30)`)
        fresh = Math.min(fresh, since)
      })
      const at = Math.floor(t / sd) % n
      dots.forEach((d, i) => d.setAttribute("opacity", i === at ? "1" : "0.32"))
      spark?.setAttribute("opacity", Math.exp(-fresh * 16).toFixed(2))
      if (seen) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      sticks.forEach((g, s) => g.setAttribute("transform", s === 0 ? `rotate(${-UP} 8 30)` : `rotate(${UP} 112 30)`))
      spark?.setAttribute("opacity", "0")
    }
  }, [steps, n, bpm, playing])

  const gap = Math.min(9, 104 / n)
  const dark = `color-mix(in srgb, ${color} 55%, #2a1a08)`
  return (
    <svg ref={svg} role="status" aria-label={label} className={className} viewBox="0 0 120 72" width={size} height={size * 0.6} style={{ display: "block", overflow: "visible", ...style }} fill="none" strokeLinecap="round">
      {/* The block: a short slab of old bamboo on two feet. */}
      <path d="M40 54v4M80 54v4" stroke={dark} strokeWidth={3} />
      <rect x={34} y={46} width={52} height={8.5} rx={2.5} fill={color} />
      <path d="M36.5 48h47" stroke="#fff" strokeOpacity={0.35} strokeWidth={1} />
      <path d="M36 54h48" stroke="#000" strokeOpacity={0.22} strokeWidth={1.2} />
      <g data-spark="" opacity={0} stroke={dot} strokeWidth={1.2}>
        <path d="M60 42v-6M52 42l-4-5M68 42l4-5" />
      </g>
      {/* One stick is round, the other is split down its length, so the two strokes do not sound alike. */}
      <g data-stick="" transform={`rotate(${-UP} 8 30)`}>
        <path d="M0 27.3 52 45" stroke={color} strokeWidth={4.4} />
        <path d="M2 27.2 50 43.6" stroke="#fff" strokeOpacity={0.3} strokeWidth={1} />
      </g>
      <g data-stick="" transform={`rotate(${UP} 112 30)`}>
        <path d="M120 27.3 68 45" stroke={color} strokeWidth={4.4} />
        <path d="M112 30 69 44.7" stroke={dark} strokeWidth={0.9} />
      </g>
      {steps.map((s, i) => {
        const x = 60 + (i - (n - 1) / 2) * gap
        return s === 0
          ? <circle key={i} data-dot="" cx={x} cy={66} r={1.5} stroke={dot} strokeWidth={0.9} opacity={0.32} />
          : <circle key={i} data-dot="" cx={x} cy={66} r={s === 2 ? 3 : 2.1} fill={dot} opacity={0.32} />
      })}
    </svg>
  )
}
