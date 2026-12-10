// MuaSap: the bamboo pole dance seen from above. Pairs of poles clap together and apart in rhythm, and a dot hops in while they are open and out before they close. A loader.
// From vnlogos Studio (https://vnlogos.com/studio/mua-sap/). MIT.
import { useEffect, useRef, type CSSProperties } from "react"

const STEP = 36, PAD = 14, OPEN = 9.5, SHUT = 2.1, MID = 30
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u) }

/** Where a dancer is at a moment in the dance. `beats` is the time counted in beats; the result is a position in pair widths (whole numbers are the gaps between pairs) and how high the hop is, 0 to 1. */
export function sapStep(beats: number, pairs: number) {
  const c = Math.floor(beats / 3), b = Math.floor(beats) % 3, u = beats % 1
  // Across the pairs one way, then back: after a gap is the pair on the far side of it.
  const leg = (cycle: number) => { const m = ((cycle % (2 * pairs)) + 2 * pairs) % (2 * pairs); return m < pairs ? { pair: m + 0.5, after: m + 1 } : { pair: 2 * pairs - m - 0.5, after: 2 * pairs - 1 - m } }
  const now = leg(c), before = leg(c - 1).after
  if (b === 0) { const p = (u - 0.06) / 0.36; return { x: before + (now.pair - before) * ease(p), hop: Math.sin(Math.PI * Math.min(1, Math.max(0, p))) } }
  if (b === 1 && u < 0.66) return { x: now.pair, hop: 0.45 * Math.sin(Math.PI * Math.min(1, u / 0.3)) }
  if (b === 1) { const p = (u - 0.66) / 0.34; return { x: now.pair + (now.after - now.pair) * ease(p), hop: Math.sin(Math.PI * p) } }
  return { x: now.after, hop: 0 }
}

// Half the distance between the two poles of a pair: apart for two beats (with a tap on the second), together on the third.
function spread(beats: number) {
  const b = Math.floor(beats) % 3, u = beats % 1
  if (b === 0) return SHUT + (OPEN - SHUT) * ease(u / 0.2)
  if (b === 1) return OPEN - 1.3 * Math.sin(Math.PI * Math.min(1, u / 0.28))
  return OPEN - (OPEN - SHUT) * ease(u / 0.16)
}

export type MuaSapProps = {
  /** Beats per minute. The poles are apart for two beats and together on the third. */
  bpm?: number
  /** How many pairs of clapping poles. */
  pairs?: number
  /** Width in px. */
  size?: number
  /** Colour of the bamboo. */
  color?: string
  /** Colour of the dancer. Defaults to the text colour. */
  dot?: string
  /** Set to false to stop the dance with the poles apart. */
  playing?: boolean
  /** What a screen reader announces. */
  label?: string
  className?: string
  style?: CSSProperties
}

export function MuaSap({ bpm = 132, pairs = 3, size = 180, color = "#c9a55c", dot = "currentColor", playing = true, label = "Đang tải", className, style }: MuaSapProps) {
  const svg = useRef<SVGSVGElement>(null)
  const n = Math.max(1, Math.round(pairs))
  const W = PAD * 2 + STEP * n
  const at = (x: number) => PAD + STEP * x

  useEffect(() => {
    const el = svg.current
    if (!el || !playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const poles = [...el.querySelectorAll<SVGGElement>("[data-pole]")]
    const who = el.querySelector<SVGCircleElement>("[data-dot]"), shade = el.querySelector<SVGCircleElement>("[data-shade]")
    const place = (beats: number) => {
      const g = spread(beats), d = sapStep(beats, n)
      poles.forEach((p, i) => p.setAttribute("transform", `translate(${(at(Math.floor(i / 2) + 0.5) + (i % 2 ? g : -g)).toFixed(2)} 0)`))
      const x = at(d.x)
      // Seen from above, a jump is the dancer growing a little and the shadow sliding away.
      who?.setAttribute("cx", x.toFixed(2)); who?.setAttribute("r", (4.2 * (1 + 0.32 * d.hop)).toFixed(2))
      shade?.setAttribute("cx", (x + 1 + d.hop * 2.5).toFixed(2)); shade?.setAttribute("cy", (MID + 1.5 + d.hop * 3.5).toFixed(2))
    }
    let raf = 0, seen = true
    const frame = (now: number) => { place((now / 60000) * bpm); if (seen) raf = requestAnimationFrame(frame) }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect(); place(1.5) }
  }, [n, bpm, playing])

  const dark = `color-mix(in srgb, ${color} 55%, #2a1a08)`
  const rest = sapStep(1.5, n)
  return (
    <svg ref={svg} role="status" aria-label={label} className={className} viewBox={`0 0 ${W} 60`} width={size} height={(size * 60) / W} style={{ display: "block", overflow: "visible", ...style }} fill="none" strokeLinecap="round">
      {/* The two long poles on the ground that the others are beaten against. */}
      {[11, 49].map((y) => <g key={y}><path d={`M3 ${y}H${W - 3}`} stroke={dark} strokeWidth={5} /><path d={`M5 ${y - 1.2}H${W - 5}`} stroke="#fff" strokeOpacity={0.18} strokeWidth={1} /></g>)}
      <circle data-shade="" cx={at(rest.x) + 1} cy={MID + 1.5} r={4.2} fill="#000" opacity={0.28} />
      {Array.from({ length: n * 2 }, (_, i) => (
        <g key={i} data-pole="" transform={`translate(${at(Math.floor(i / 2) + 0.5) + (i % 2 ? OPEN : -OPEN)} 0)`}>
          <path d="M0 3V57" stroke={color} strokeWidth={3.6} />
          <path d="M-0.9 3.5V56.5" stroke="#fff" strokeOpacity={0.3} strokeWidth={0.8} />
          <path d="M-1.8 16.5h3.6M-1.8 31h3.6M-1.8 44.5h3.6" stroke={dark} strokeWidth={0.9} strokeLinecap="butt" />
        </g>
      ))}
      <circle data-dot="" cx={at(rest.x)} cy={MID} r={4.2} fill={dot} />
    </svg>
  )
}
