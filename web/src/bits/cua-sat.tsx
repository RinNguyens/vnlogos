// CuaSat: the folding steel gate (cửa sắt kéo) of every shophouse. A lattice of crossed flat bars pulls aside, the diamonds narrowing as it folds, to show whatever is behind it.
// From vnlogos Studio (https://vnlogos.com/studio/cua-sat/). MIT.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

/** How far apart the uprights end up when the gate is folded, in px. */
const FOLDED = 4.5

/** The gate as SVG path data, for a box of w × h px, `p` from 0 (shut) to 1 (folded away). Returns [lattice, uprights, leading edge, lock]. */
export function gatePaths(w: number, h: number, p: number, gap = 26, side: "left" | "right" | "both" = "both"): [string, string, string, string] {
  const leaves = side === "both" ? [1, -1] : [side === "left" ? 1 : -1]
  const span = w / leaves.length, n = Math.max(3, Math.round(span / gap)), g0 = span / n
  const g = Math.max(2, g0 + (Math.min(g0, FOLDED) - g0) * p)
  // The crossed bars keep their length, so a narrower diamond is a taller one: that is the whole look of the thing.
  const bar = Math.hypot(g0, g0 * 1.7), tall = Math.sqrt(Math.max(1, bar * bar - g * g)), rows = Math.ceil(h / (g0 * 1.7) / 2) + 1
  let lattice = "", posts = "", lead = "", lock = ""
  for (const dir of leaves) {
    const at = (i: number) => (dir > 0 ? i * g : w - i * g).toFixed(1)
    for (let i = 0; i <= n; i++) {
      if (i < n) posts += `M${at(i)} 0V${h}`
      else { lead += `M${at(i)} 0V${h}`; lock += `M${at(i)} ${(h * 0.45).toFixed(1)}V${(h * 0.56).toFixed(1)}` }
      if (i === n) break
      for (let j = -rows; j < rows; j++) {
        const y0 = (h / 2 + j * tall).toFixed(1), y1 = (h / 2 + (j + 1) * tall).toFixed(1)
        lattice += `M${at(i)} ${y0}L${at(i + 1)} ${y1}M${at(i)} ${y1}L${at(i + 1)} ${y0}`
      }
    }
  }
  return [lattice, posts, lead, lock]
}

export type CuaSatProps = {
  /** What is behind the gate. */
  children?: ReactNode
  /** Controlled state. Leave it out and the gate opens and shuts on click. */
  open?: boolean
  /** Start with the gate pulled aside. */
  defaultOpen?: boolean
  /** Called when the gate is pulled open or shut. */
  onOpenChange?: (open: boolean) => void
  /** Which way it folds: to one side, or split in the middle. */
  side?: "left" | "right" | "both"
  /** Distance between uprights when shut, in px. */
  gap?: number
  /** Colour of the painted steel. */
  color?: string
  /** What a screen reader says for the gate. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function CuaSat({ children, open, defaultOpen = false, onOpenChange, side = "both", gap = 26, color = "#8d9ba1", ariaLabel = "Cửa sắt kéo", className, style }: CuaSatProps) {
  const [own, setOwn] = useState(defaultOpen)
  const isOpen = open ?? own
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [box, setBox] = useState({ w: 320, h: 200 })
  // Where the gate is right now and how fast it is moving: kept outside React so a frame costs four attributes.
  const at = useRef({ p: isOpen ? 1 : 0, v: 0 })

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => { const r = el.getBoundingClientRect(); setBox({ w: Math.round(r.width), h: Math.round(r.height) }) })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useLayoutEffect(() => {
    const el = svg.current
    if (!el) return
    const paths = [...el.querySelectorAll("path")]
    const put = () => { const d = gatePaths(box.w, box.h, at.current.p, gap, side); paths.forEach((n, i) => n.setAttribute("d", d[[0, 1, 1, 2, 3][i]])) }
    const goal = isOpen ? 1 : 0, s = at.current
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { s.p = goal; s.v = 0; put(); return }
    let raf = 0, last = 0
    // A spring a little short of critical damping: the gate runs, hits the stop and rattles back once.
    const step = (now: number) => {
      const dt = Math.min(0.032, last ? (now - last) / 1000 : 0.016)
      last = now
      s.v += (90 * (goal - s.p) - 15 * s.v) * dt
      s.p = Math.min(1.04, Math.max(-0.02, s.p + s.v * dt))
      if (Math.abs(goal - s.p) < 0.002 && Math.abs(s.v) < 0.02) { s.p = goal; s.v = 0; put(); return }
      put()
      raf = requestAnimationFrame(step)
    }
    put()
    if (s.p !== goal) raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [box, isOpen, gap, side])

  const toggle = () => { setOwn(!isOpen); onOpenChange?.(!isOpen) }
  const leaves = side === "both" ? (["left", "right"] as const) : [side]
  const span = box.w / leaves.length, n = Math.max(3, Math.round(span / gap))
  const d = gatePaths(box.w, box.h, isOpen ? 1 : 0, gap, side)
  const dark = `color-mix(in srgb, ${color} 62%, #000)`
  const line = { vectorEffect: "non-scaling-stroke" as const, fill: "none" }
  return (
    <div ref={root} className={className} style={{ position: "relative", overflow: "hidden", minHeight: 120, ...style }}>
      {children}
      <svg ref={svg} aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: 0, display: "block", pointerEvents: "none", filter: "drop-shadow(0 1px 1px rgb(0 0 0 / .35))" }}>
        <path d={d[0]} {...line} style={{ stroke: dark }} strokeWidth={2.2} />
        <path d={d[1]} {...line} stroke={color} strokeWidth={4} />
        {/* The same uprights again, thin and pale: the lit edge of a U channel. */}
        <path d={d[1]} {...line} style={{ stroke: `color-mix(in srgb, ${color} 55%, #fff)` }} strokeWidth={1} transform="translate(-1 0)" />
        <path d={d[2]} {...line} stroke={color} strokeWidth={8} />
        <path d={d[3]} {...line} style={{ stroke: dark }} strokeWidth={13} strokeLinecap="round" />
      </svg>
      {/* The track the rollers hang from, and the rail in the floor. */}
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 7, background: dark, boxShadow: "0 1px 2px rgb(0 0 0 / .4)", pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 3, background: dark, pointerEvents: "none" }} />
      {leaves.map((l, i) => (
        // Each leaf is a button the size of the steel: shut it covers its half, folded only the stack at the wall.
        <button key={l} type="button" aria-expanded={isOpen} aria-label={leaves.length > 1 ? `${ariaLabel} ${i + 1}` : ariaLabel} onClick={toggle}
          style={{ position: "absolute", top: 0, bottom: 0, [l]: 0, width: isOpen ? n * FOLDED + 10 : `${100 / leaves.length}%`, padding: 0, border: 0, background: "transparent", cursor: "pointer", outlineOffset: -3 }} />
      ))}
    </div>
  )
}
