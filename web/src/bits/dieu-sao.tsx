// DieuSao: a flute kite (diều sáo). It trails the pointer with a lag, leaning into every turn; the string hangs in a curve down to the bottom corner and the ribbons wave behind. Left alone it holds station in the wind.
// From vnlogos Studio (https://vnlogos.com/studio/dieu-sao/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

const LINKS = 9

export type DieuSaoProps = {
  /** Wingspan of the kite in px. */
  size?: number
  /** Colour of the wing. */
  color?: string
  /** Colour of the band on the wing and of every other ribbon. */
  accent?: string
  /** How many ribbons trail from the wing. A traditional flute kite has none: pass 0. */
  ribbons?: number
  /** Length of the ribbons in px. */
  tail?: number
  /** The corner the string is held at. */
  anchor?: "left" | "right"
  /** How far behind the pointer it flies. 1 is a light kite on a short line; higher is slower. */
  lag?: number
  /** Height of the sky. Any CSS length; "auto" lets the children decide. */
  height?: number | string
  /** Content under the kite. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function DieuSao({ size = 72, color = "#d6402c", accent = "#f2c462", ribbons = 2, tail = 110, anchor = "left", lag = 1, height = 320, children, className, style }: DieuSaoProps) {
  const root = useRef<HTMLDivElement>(null)
  const S = size
  useEffect(() => {
    const el = root.current
    const kite = el?.querySelector<SVGGElement>("[data-kite]"), line = el?.querySelector<SVGPathElement>("[data-line]")
    if (!el || !kite || !line) return
    const tails = [...el.querySelectorAll<SVGPathElement>("[data-tail]")]
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let W = el.clientWidth, H = el.clientHeight, raf = 0, seen = true, last = 0
    const aim = { x: 0, y: 0, on: false }
    const p = { x: W * 0.62, y: H * 0.34, vx: 0, vy: 0 }
    const seg = tail / LINKS
    const chains = tails.map(() => Array.from({ length: LINKS + 1 }, (_, i) => ({ x: p.x, y: p.y + i * seg })))
    const frame = (now: number) => {
      const t = now / 1000, dt = Math.min(0.05, (now - last) / 1000)
      last = now
      // No pointer: it hangs in the upper part of the sky and works slowly from side to side.
      const tx = aim.on ? aim.x : W * (anchor === "left" ? 0.62 : 0.38) + W * 0.13 * Math.sin(t * 0.5)
      const ty = aim.on ? aim.y : H * (0.34 + 0.1 * Math.sin(t * 0.83))
      // A spring with a little overshoot, so it swings past the pointer and settles.
      p.vx += ((tx - p.x) * (12 / (lag * lag)) - p.vx * (5 / lag)) * dt; p.vy += ((ty - p.y) * (12 / (lag * lag)) - p.vy * (5 / lag)) * dt
      p.x += p.vx * dt; p.y += p.vy * dt
      const rot = Math.max(-30, Math.min(30, p.vx * 0.06)) + (calm ? 0 : Math.sin(t * 2.3) * 3), ca = Math.cos((rot * Math.PI) / 180), sa = Math.sin((rot * Math.PI) / 180)
      const at = (lx: number, ly: number) => ({ x: p.x + lx * ca - ly * sa, y: p.y + lx * sa + ly * ca })
      kite.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${rot.toFixed(1)})`)
      // The string sags more the longer it is.
      const hold = at(0, S * 0.16), ax = anchor === "left" ? 0 : W, far = Math.hypot(hold.x - ax, hold.y - H)
      line.setAttribute("d", `M${hold.x.toFixed(1)} ${hold.y.toFixed(1)}Q${((hold.x + ax) / 2).toFixed(1)} ${((hold.y + H) / 2 + far * 0.22).toFixed(1)} ${ax} ${H}`)
      chains.forEach((c, n) => {
        const lx = chains.length === 1 ? 0 : (n / (chains.length - 1) - 0.5) * S * 0.94
        c[0] = at(lx, S * (0.17 - 0.38 * ((2 * lx) / S) ** 2))
        // Each link is dragged by the one before it, falls a little, and is shaken by the wind: more towards the free end.
        for (let i = 1; i <= LINKS; i++) {
          const wave = calm ? 0 : Math.sin(t * 7 - i * 0.9 + n * 2) * seg * 0.3 * (i / LINKS)
          const dx = c[i].x - c[i - 1].x + wave, dy = c[i].y - c[i - 1].y + seg * 0.09, d = Math.hypot(dx, dy) || 1
          c[i] = { x: c[i - 1].x + (dx / d) * seg, y: c[i - 1].y + (dy / d) * seg }
        }
        let d = `M${c[0].x.toFixed(1)} ${c[0].y.toFixed(1)}`
        for (let i = 1; i < LINKS; i++) d += `Q${c[i].x.toFixed(1)} ${c[i].y.toFixed(1)} ${((c[i].x + c[i + 1].x) / 2).toFixed(1)} ${((c[i].y + c[i + 1].y) / 2).toFixed(1)}`
        tails[n].setAttribute("d", d)
      })
      if (seen && !calm) raf = requestAnimationFrame(frame)
    }
    const ro = new ResizeObserver(() => { W = el.clientWidth; H = el.clientHeight; if (calm) { p.x = W * 0.62; p.y = H * 0.34; frame(0) } })
    ro.observe(el)
    frame(0)
    if (calm) return () => ro.disconnect()
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); aim.x = e.clientX - r.left; aim.y = e.clientY - r.top; aim.on = true }
    const leave = () => { aim.on = false }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) }
  }, [S, ribbons, tail, anchor, lag])
  const wing = `M${-0.5 * S} ${-0.2 * S}Q0 ${0.56 * S} ${0.5 * S} ${-0.2 * S}Q0 ${-0.1 * S} ${-0.5 * S} ${-0.2 * S}Z`
  return (
    <div ref={root} className={className} style={{ position: "relative", overflow: "hidden", height, ...style }}>
      <svg aria-hidden="true" width="100%" height="100%" fill="none" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <path data-line="" stroke="currentColor" strokeWidth={1} opacity={0.55} />
        {Array.from({ length: Math.max(0, ribbons) }, (_, i) => <path key={i} data-tail="" stroke={i % 2 ? accent : color} strokeWidth={Math.max(2, S * 0.05)} strokeLinecap="round" strokeLinejoin="round" />)}
        <g data-kite="" transform="translate(-999 -999)">
          {/* The wing is a boat of paper on a bamboo frame, with its tips turned up. */}
          <path d={wing} fill={color} />
          <path d={wing} fill={accent} transform={`translate(0 ${S * 0.035}) scale(.62)`} />
          <path d={wing} fill={color} transform={`translate(0 ${S * 0.05}) scale(.4)`} />
          <path d={`M0 ${-0.16 * S}V${0.18 * S}M${-0.42 * S} ${-0.12 * S}Q0 ${0.16 * S} ${0.42 * S} ${-0.12 * S}`} stroke="#2b1a12" strokeOpacity={0.5} strokeWidth={Math.max(1, S * 0.016)} />
          {/* The set of bamboo flutes that gives the kite its name, largest at the bottom. */}
          {[0.3, 0.22, 0.15].map((wd, i) => (
            <g key={i} transform={`translate(0 ${-S * (0.2 + i * 0.085)})`}>
              <rect x={(-wd * S) / 2} y={-S * 0.034} width={wd * S} height={S * 0.068} rx={S * 0.034} fill="#8a5a2b" />
              <circle cx={(-wd * S) / 2 + S * 0.034} r={S * 0.016} fill="#2b1a12" />
              <circle cx={(wd * S) / 2 - S * 0.034} r={S * 0.016} fill="#2b1a12" />
            </g>
          ))}
        </g>
      </svg>
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
