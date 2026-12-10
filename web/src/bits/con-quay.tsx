// ConQuay: a wooden spinning top. It spins upright, wobbles wider and wider as it slows, and just before it falls the string whips it up again. A loader.
// From vnlogos Studio (https://vnlogos.com/studio/con-quay/). MIT.
import { useEffect, useId, useRef, type CSSProperties } from "react"

export type ConQuayProps = {
  /** Width in px. It is a little less tall than wide. */
  size?: number
  /** Colour of the wood. */
  color?: string
  /** Colour of the painted rings. */
  band?: string
  /** Seconds from one whip to the next. */
  period?: number
  /** How far it leans, in degrees, just before the whip. */
  lean?: number
  /** Draw the string that whips it. */
  whip?: boolean
  /** What a screen reader says while it spins. */
  label?: string
  className?: string
  style?: CSSProperties
}

const BODY = "M-3-12C-14-24-36-38-36-60C-36-76-22-86-8-86L-8-94Q0-99 8-94L8-86C22-86 36-76 36-60C36-38 14-24 3-12Z"
const MARKS = [0, 1, 2]

export function ConQuay({ size = 120, color = "#b4602f", band = "#f2c462", period = 4.6, lean = 24, whip = true, label = "Đang tải", className, style }: ConQuayProps) {
  const id = `vnl-con-quay-${useId().replace(/[^a-z0-9]/gi, "")}`
  const root = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const el = root.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const top = el.querySelector<SVGGElement>("[data-top]"), shade = el.querySelector<SVGEllipseElement>("[data-shade]"), lash = el.querySelector<SVGPathElement>("[data-lash]")
    const marks = [...el.querySelectorAll<SVGEllipseElement>("[data-mark]")]
    let t = 0, sway = 0, turn = 0, last = 0, raf = 0, seen = true
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      t = (t + dt / period) % 1
      // e is how much spin is left: it runs down over most of the cycle and the whip gives it all back at once.
      const e = t < 0.92 ? 1 - t / 0.92 : ((t - 0.92) / 0.08) ** 0.6
      sway += dt * (3.2 + 6.5 * (1 - e))
      turn = (turn + dt * (0.5 + 2.4 * e)) % 1
      const a = lean * (1 - e) ** 2.2 * Math.sin(sway)
      top?.setAttribute("transform", `rotate(${a.toFixed(2)})`)
      shade?.setAttribute("cx", (a * 0.5).toFixed(1))
      // Three painted marks going round: they cross the front, narrow at the edges, and go behind.
      marks.forEach((m, i) => {
        const u = (turn + i / marks.length) % 1, front = u < 0.5
        m.setAttribute("cx", (-Math.cos(u * 2 * Math.PI) * 35).toFixed(1))
        m.setAttribute("rx", (front ? 0.6 + 5 * Math.sin(u * 2 * Math.PI) : 0).toFixed(2))
      })
      if (lash) {
        const k = Math.max(0, (t - 0.88) / 0.12)
        lash.setAttribute("opacity", (t < 0.88 ? 0 : Math.sin(k * Math.PI)).toFixed(2))
        lash.setAttribute("d", `M-66 ${(-104 + 46 * k).toFixed(1)}l-9-13m9 13Q${(-60 + 16 * k).toFixed(1)} ${(-70 + 34 * k).toFixed(1)}-34-56`)
      }
      if (seen) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [period, lean])

  return (
    <svg ref={root} role="img" aria-label={label} className={className} viewBox="-75 -112 150 124" width={size} height={(size * 124) / 150} style={{ display: "block", overflow: "visible", ...style }}>
      <clipPath id={id}><path d={BODY} /></clipPath>
      <ellipse data-shade="" cx="0" cy="3" rx="25" ry="4.5" fill="currentColor" opacity=".2" />
      <g data-top="">
        {/* The iron nail it stands on. */}
        <path d="M-2.2-14L0 0L2.2-14Z" fill="#8d8a86" />
        <path d={BODY} fill={color} />
        <g clipPath={`url(#${id})`}>
          <rect x="-40" y="-72" width="80" height="7" fill={band} />
          <rect x="-40" y="-50" width="80" height="3.5" fill={band} opacity=".85" />
          <rect x="-40" y="-90" width="80" height="4" fill="rgb(0 0 0 / .22)" />
          {MARKS.map((i) => <ellipse key={i} data-mark="" cx={[-28, 6, 30][i]} cy="-60" rx={[3, 5.5, 2][i]} ry="19" fill="rgb(40 16 4 / .3)" />)}
          {/* Light from the upper left, shade down the right: what makes it round. */}
          <path d="M-30-80Q-22-60-26-40" fill="none" stroke="rgb(255 255 255 / .35)" strokeWidth="5" strokeLinecap="round" />
          <path d="M40-100V0H14C30-30 34-60 22-100Z" fill="rgb(0 0 0 / .2)" />
        </g>
      </g>
      {whip && <path data-lash="" d="M-66-104l-9-13" opacity="0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}
