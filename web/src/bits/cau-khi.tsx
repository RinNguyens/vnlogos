// CauKhi: a stepper as a monkey bridge (cầu khỉ). Each step is a pair of crossed poles holding one thin bamboo trunk over a canal; a walker in a conical hat crosses to the current step, the trunk sags under their feet and the bridge shakes when they stop.
// From vnlogos Studio (https://vnlogos.com/studio/cau-khi/). MIT.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"

const W = 320, H = 112, Y = 60, PAD = 46
const STEPS = ["Giỏ hàng", "Địa chỉ", "Thanh toán", "Xong"]

/** Where the poles stand across a 320-wide drawing, for a number of steps. */
export const poles = (count: number) => Array.from({ length: count }, (_, i) => (count < 2 ? W / 2 : PAD + (i * (W - 2 * PAD)) / (count - 1)))

// The trunk for a walker at step `p` (it can be between two steps): every span hangs a little, the
// one being walked on hangs lower the nearer the walker is to its middle, and `shake` rocks the spans in turn.
function pose(xs: number[], p: number, shake: number) {
  const seg = Math.max(0, Math.min(xs.length - 2, Math.floor(p))), u = xs.length < 2 ? 0 : p - seg
  const sag = xs.slice(1).map((_, i) => Math.max(0.3, 1.4 + (i === seg ? 24 * u * (1 - u) : 0) + shake * (i % 2 ? -1 : 1)))
  const end = xs[xs.length - 1]
  const d = `M${xs[0] - 20} ${Y + 4}L${xs[0]} ${Y}` + sag.map((s, i) => `Q${((xs[i] + xs[i + 1]) / 2).toFixed(1)} ${(Y + 2 * s).toFixed(1)} ${xs[i + 1].toFixed(1)} ${Y}`).join("") + `L${end + 20} ${Y + 4}`
  const x = xs.length < 2 ? xs[0] : xs[seg] + (xs[seg + 1] - xs[seg]) * u
  return { d, x, y: xs.length < 2 ? Y : Y + 4 * sag[seg] * u * (1 - u) }
}
const stand = (s: { x: number; y: number }, face: number) => `translate(${s.x.toFixed(1)} ${(s.y - 1.6).toFixed(1)}) scale(${face} 1)`

export type CauKhiProps = {
  /** The names of the steps, one per pair of poles. */
  steps?: string[]
  /** Index of the step the walker stands at. Change it and they walk there. */
  current?: number
  /** Called with the index when a step is picked. */
  onChange?: (index: number) => void
  /** Colour of the bamboo. */
  bamboo?: string
  /** Colour of the canal. */
  water?: string
  /** Colour of the walker, the banks and the names. Defaults to the text colour. */
  color?: string
  /** What a screen reader calls the bridge. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function CauKhi({ steps = STEPS, current = 0, onChange, bamboo = "#bfa95e", water = "#4f918e", color = "currentColor", ariaLabel = "Các bước", className, style }: CauKhiProps) {
  const last = Math.max(0, steps.length - 1)
  const fit = (i: number) => Math.min(last, Math.max(0, Math.round(i)))
  const [step, setAt] = useState(fit(current))
  const [seen, setSeen] = useState(current)
  const at = Math.min(last, step)
  if (seen !== current) { setSeen(current); setAt(fit(current)) }
  // The drawing React renders is the walker standing where they started; from then on the frames below move it.
  const [first] = useState(at)
  const xs = useMemo(() => poles(Math.max(1, steps.length)), [steps.length])
  const still = pose(xs, Math.min(last, first), 0)
  const svg = useRef<SVGSVGElement>(null)
  const pos = useRef(at)
  const face = useRef(1)

  useEffect(() => {
    const el = svg.current
    if (!el) return
    const trunk = el.querySelector("[data-trunk]"), who = el.querySelector("[data-walker]"), legs = [...el.querySelectorAll("[data-leg]")]
    const draw = (p: number, shake: number, stride: number) => {
      const s = pose(xs, p, shake)
      trunk?.setAttribute("d", s.d)
      who?.setAttribute("transform", stand(s, face.current))
      legs.forEach((leg, i) => leg.setAttribute("x2", (Math.sin(stride) * (i ? -3.4 : 3.4)).toFixed(1)))
    }
    const from = Math.min(last, pos.current), far = Math.abs(at - from)
    if (!far || matchMedia("(prefers-reduced-motion: reduce)").matches) { pos.current = at; draw(at, 0, 0); return }
    face.current = at < from ? -1 : 1
    const walk = 800 * far, t0 = performance.now()
    let raf = requestAnimationFrame(function frame(now: number) {
      const e = now - t0
      if (e < walk) {
        // Four steps to a span, and the trunk bounces a little with each one.
        const k = e / walk, p = from + (at - from) * k * k * (3 - 2 * k)
        pos.current = p
        draw(p, 0.5 * Math.sin(e / 100), Math.abs(p - from) * Math.PI * 4)
      } else {
        // Arrived: the whole bridge rocks and settles in about a second.
        const rest = e - walk
        pos.current = at
        draw(at, rest > 1200 ? 0 : 2.2 * Math.exp(-rest / 280) * Math.cos(rest / 75), 0)
        if (rest > 1200) return
      }
      raf = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(raf)
  }, [at, xs, last])

  const half = Math.min(PAD, xs.length > 1 ? (xs[1] - xs[0]) / 2 : PAD), end = xs[xs.length - 1]
  const ripple = (y: number, shift: number) => `M${xs[0] - 8 + shift} ${y}` + "q6-2.5 12 0t12 0".repeat(Math.max(1, Math.round((end - xs[0] + 8) / 24)))
  return (
    <div role="group" aria-label={ariaLabel} className={className} style={{ position: "relative", width: "100%", paddingBottom: "1.7em", color, fontFamily: "system-ui, sans-serif", fontSize: 12, lineHeight: 1.3, ...style }}>
      <svg ref={svg} aria-hidden="true" viewBox={`0 0 ${W} ${H}`} width="100%" fill="none" strokeLinecap="round" style={{ display: "block" }}>
        <path d={`M${xs[0] - 12} 92H${end + 12}V${H}H${xs[0] - 12}Z`} fill={water} opacity=".26" />
        <path d={ripple(98, 0) + ripple(105, 9)} stroke={water} strokeWidth="1.2" opacity=".75" />
        <g fill="currentColor" opacity=".16">
          <path d={`M0 ${Y + 4}H${xs[0] - 17}q7 1 8 12L${xs[0] - 5} ${H}H0Z`} /><path d={`M${W} ${Y + 4}H${end + 17}q-7 1-8 12L${end + 5} ${H}H${W}Z`} />
        </g>
        {/* Gaps in the stroke stand for the joints of the bamboo. */}
        <g stroke={bamboo} strokeDasharray="13 1.2">
          {xs.map((x) => <path key={x} strokeWidth="2.4" d={`M${x - 9} 104L${x + 3.1} 48M${x + 9} 104L${x - 5.3} 38`} />)}
          <path strokeWidth="1.5" d={`M${xs[0] - 5.3} 40` + xs.slice(1).map((x, i) => `Q${(xs[i] + x) / 2 - 5.3} 43.5 ${x - 5.3} 40`).join("")} />
          <path data-trunk="" strokeWidth="3.2" d={still.d} />
        </g>
        {xs.map((x) => <circle key={x} cx={x} cy={Y + 2.5} r="2.1" fill={bamboo} stroke="#000" strokeOpacity=".35" strokeWidth=".8" />)}
        <g data-walker="" transform={stand(still, 1)} stroke="currentColor" strokeWidth="1.8">
          <line data-leg="" x1="0" y1="-9" x2="0" y2="0" /><line data-leg="" x1="0" y1="-9" x2="0" y2="0" />
          <path d="M0-9 1-17M1-16 5.5-12.5M1-16-3.5-19.5" />
          <circle cx="1.3" cy="-19.5" r="2.3" fill="currentColor" stroke="none" />
          <path d="M-5.5-20.2 1.5-26 8.5-20.2Z" fill={bamboo} stroke={bamboo} strokeWidth="1" strokeLinejoin="round" />
        </g>
      </svg>
      {steps.map((name, i) => (
        <button key={i} type="button" aria-current={i === at ? "step" : undefined} onClick={() => { setAt(i); onChange?.(i) }}
          style={{ position: "absolute", top: 0, bottom: 0, left: `${((xs[i] - half) / W) * 100}%`, width: `${((2 * half) / W) * 100}%`, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 0, border: 0, background: "none", color: "inherit", font: "inherit", fontWeight: i === at ? 700 : 500, opacity: i > at ? 0.55 : 1, cursor: "pointer", transition: "opacity .3s" }}>
          <span style={{ whiteSpace: "nowrap" }}>{name}</span>
        </button>
      ))}
    </div>
  )
}
