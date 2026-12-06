// QuatTran: the wall dial of a ceiling fan (hộp số quạt trần), 0 to 5. Turn the knob and the fan above it spins up to that speed, slowly, with its blades blurring, and coasts down when you turn it back.
// From vnlogos Studio (https://vnlogos.com/studio/quat-tran/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react"

export type QuatTranProps = {
  /** Controlled speed, 0 (off) to `steps`. */
  value?: number
  /** Speed to start at when uncontrolled. */
  defaultValue?: number
  /** Called with the new speed when the knob is turned. */
  onChange?: (value: number) => void
  /** Highest number on the dial. */
  steps?: number
  /** Width in px. The height is a little more than the width. */
  size?: number
  /** Colour of the fan: blades, motor and rod. */
  color?: string
  /** Colour of the wall plate. */
  plate?: string
  /** Colour of the knob. */
  knob?: string
  /** What a screen reader calls the dial. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

// Turns per second the drawing reaches at each number. A real fan is faster, but that only strobes on screen.
const spinAt = (level: number, steps: number) => (level <= 0 ? 0 : 0.35 + (level / steps) * 1.6)
const SWEEP = 240
const SQUASH = 0.28
const R = 92
// One blade seen flat, pointing right: a long tapered sheet on a darker iron arm.
const BLADE = `M16 -3.5L84 -8Q${R} -7 ${R} 0Q${R} 7 84 8L16 3.5Z`

export function QuatTran({ value, defaultValue = 2, onChange, steps = 5, size = 200, color = "#e4ddca", plate = "#f1ece0", knob = "#3a2a22", ariaLabel = "Số quạt trần", className, style }: QuatTranProps) {
  const [own, setOwn] = useState(defaultValue)
  const level = Math.max(0, Math.min(steps, Math.round(value ?? own)))
  const set = (n: number) => { const v = Math.max(0, Math.min(steps, n)); if (v === level) return; setOwn(v); onChange?.(v) }
  const fan = useRef<SVGSVGElement>(null)
  const spin = useRef({ angle: 20, omega: 0 })
  const dial = useRef<HTMLDivElement>(null)
  const shade = `color-mix(in srgb, ${color} 62%, #000)`

  useEffect(() => {
    const svg = fan.current
    if (!svg) return
    const blades = [...svg.querySelectorAll<SVGGElement>("[data-blade]")]
    const disc = svg.querySelector<SVGEllipseElement>("[data-disc]")
    const st = spin.current
    const top = spinAt(steps, steps) * Math.PI * 2
    const target = spinAt(level, steps) * Math.PI * 2
    const paint = () => {
      const s = Math.min(1, st.omega / top)
      // The first group is the blade you see; the others trail behind it as a smear that grows with speed.
      blades.forEach((g) => {
        const i = Number(g.dataset.blade)
        const deg = (st.angle * 180) / Math.PI - i * s * 9
        g.setAttribute("transform", `rotate(${deg.toFixed(2)})`)
        g.setAttribute("opacity", (i === 0 ? 1 - 0.6 * s : 0.2 * s).toFixed(3))
      })
      disc?.setAttribute("opacity", (0.22 * s).toFixed(3))
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { st.omega = target; paint(); return }
    let raf = 0, last = 0, seen = true
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      // Motors take a second to wind up and much longer to coast to a stop.
      const tau = target > st.omega ? 0.9 : 2.2
      st.omega += (target - st.omega) * (1 - Math.exp(-dt / tau))
      if (target === 0 && st.omega < 0.05) st.omega = 0
      st.angle = (st.angle + st.omega * dt) % (Math.PI * 2)
      paint()
      if (seen && (st.omega > 0 || target > 0)) raf = requestAnimationFrame(frame)
      else last = 0
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen) raf = requestAnimationFrame(frame) })
    io.observe(svg)
    paint()
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [level, steps])

  const angleOf = (n: number) => -SWEEP / 2 + (n * SWEEP) / steps
  // Pointing anywhere on the plate turns the knob to the nearest number in that direction.
  const aim = (e: PointerEvent<HTMLDivElement>) => {
    const r = dial.current?.getBoundingClientRect()
    if (!r) return
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + (r.height * 56) / 118)
    // Too close to the centre of the knob to tell which way it points.
    if (Math.hypot(dx, dy) < r.width * 0.08) return
    const a = (Math.atan2(dx, -dy) * 180) / Math.PI
    set(Math.round(((a + SWEEP / 2) / SWEEP) * steps))
  }
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Partial<Record<string, number>> = { ArrowUp: level + 1, ArrowRight: level + 1, ArrowDown: level - 1, ArrowLeft: level - 1, Home: 0, End: steps }
    const n = map[e.key] ?? (/^\d$/.test(e.key) ? Number(e.key) : undefined)
    if (n === undefined) return
    e.preventDefault(); set(n)
  }

  const pw = size * 0.5, kd = pw * 0.42
  return (
    <div className={className} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: size * 0.06, width: size, ...style }}>
      <svg ref={fan} viewBox="0 0 200 104" width={size} height={size * 0.52} aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
        <path d="M86 0h28l-4 7H90Z" fill={color} stroke={shade} strokeWidth={0.8} />
        <rect x={97.5} y={6} width={5} height={36} fill={color} stroke={shade} strokeWidth={0.8} />
        <g transform={`translate(100 60) scale(1 ${SQUASH})`}>
          <ellipse data-disc="" rx={R} ry={R} fill={color} opacity={0} />
          {[3, 2, 1, 0].map((i) => (
            <g key={i} data-blade={i} transform="rotate(20)" opacity={i === 0 ? 1 : 0}>
              {[0, 120, 240].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <path d={BLADE} fill={color} stroke={shade} strokeWidth={1.1} vectorEffect="non-scaling-stroke" />
                  <path d="M4 -2.5H34V2.5H4Z" fill={shade} />
                </g>
              ))}
            </g>
          ))}
        </g>
        {/* The motor: a squat drum with a band round it and a cap underneath. */}
        <path d="M78 46Q78 40 86 40H114Q122 40 122 46V56Q122 61 114 61H86Q78 61 78 56Z" fill={color} stroke={shade} strokeWidth={1} />
        <rect x={78} y={49} width={44} height={3} fill={shade} opacity={0.45} />
        <ellipse cx={100} cy={62} rx={11} ry={3.2} fill={shade} />
      </svg>
      <div ref={dial} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); aim(e) }} onPointerMove={(e) => { if (e.buttons) aim(e) }}
        style={{ position: "relative", width: pw, height: pw * 1.18, borderRadius: pw * 0.08, background: `linear-gradient(160deg, color-mix(in srgb, ${plate} 80%, #fff), ${plate} 60%, color-mix(in srgb, ${plate} 88%, #000))`, boxShadow: "0 1px 0 rgb(255 255 255 / .6) inset, 0 6px 14px -6px rgb(0 0 0 / .5), 0 0 0 1px rgb(0 0 0 / .12)", touchAction: "none", cursor: "pointer", userSelect: "none" }}>
        <svg viewBox="0 0 100 118" width="100%" height="100%" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
          {[7, 111].map((y) => <g key={y}><circle cx={50} cy={y} r={2.6} fill="#c9c2b2" stroke="#8d8576" strokeWidth={0.6} /><path d={`M48.2 ${y}h3.6`} stroke="#6f685b" strokeWidth={0.7} /></g>)}
          {Array.from({ length: steps + 1 }, (_, n) => {
            const a = (angleOf(n) * Math.PI) / 180, on = n === level
            return (
              <g key={n}>
                <path d={`M${50 + Math.sin(a) * 25} ${56 - Math.cos(a) * 25}L${50 + Math.sin(a) * 28} ${56 - Math.cos(a) * 28}`} stroke="#3b342c" strokeWidth={1.4} strokeLinecap="round" />
                <text x={50 + Math.sin(a) * 37} y={56 - Math.cos(a) * 37} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={on ? 800 : 600} fill={on ? "#b3261e" : "#3b342c"} fontFamily="system-ui, sans-serif">{n}</text>
              </g>
            )
          })}
          <text x={50} y={99} textAnchor="middle" fontSize={6.5} letterSpacing={1.2} fill="#6f685b" fontFamily="system-ui, sans-serif" fontWeight={600}>QUẠT TRẦN</text>
        </svg>
        <div role="slider" tabIndex={0} aria-label={ariaLabel} aria-valuemin={0} aria-valuemax={steps} aria-valuenow={level} aria-valuetext={level === 0 ? "Tắt" : `Số ${level}`} onKeyDown={keys}
          style={{ position: "absolute", left: "50%", top: `${(56 / 118) * 100}%`, width: kd, height: kd, marginLeft: -kd / 2, marginTop: -kd / 2, borderRadius: "50%", transform: `rotate(${angleOf(level)}deg)`, transition: "transform .28s cubic-bezier(.3, 1.6, .5, 1)",
            background: `radial-gradient(circle at 38% 30%, color-mix(in srgb, ${knob} 55%, #fff) 0, ${knob} 42%, color-mix(in srgb, ${knob} 70%, #000) 100%)`, boxShadow: `0 3px 5px rgb(0 0 0 / .45), 0 0 0 ${kd * 0.06}px color-mix(in srgb, ${knob} 80%, #000)` }}>
          {/* Grip ridges round the rim, and the white line that shows the number. */}
          <span aria-hidden="true" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "repeating-conic-gradient(rgb(0 0 0 / .28) 0 6deg, transparent 6deg 15deg)", mask: "radial-gradient(circle, transparent 70%, #000 72%)" }} />
          <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "8%", width: kd * 0.08, height: "34%", marginLeft: -kd * 0.04, borderRadius: kd, background: "#f6efe0" }} />
        </div>
      </div>
    </div>
  )
}
