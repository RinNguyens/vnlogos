// CongTacDay: a pull-cord switch with a bare bulb. Drag the cord down and let go to toggle the light; the cord springs back and swings before it settles.
// From vnlogos Studio (https://vnlogos.com/studio/cong-tac-day/). MIT.
import { useEffect, useId, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react"

const css = `
.vnl-congtacday { display: inline-block; padding: 0; border: 0; background: none; color: inherit; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.vnl-congtacday:active { cursor: grabbing; }
.vnl-congtacday:disabled { cursor: not-allowed; opacity: .5; }
.vnl-congtacday-glow { transition: opacity .12s; }
.vnl-congtacday[aria-checked="false"] .vnl-congtacday-glow { transition: opacity .3s; }
`

// The cord hangs from (80, 24); at rest its bead starts 84 units lower.
const AX = 80, AY = 24, REST = 84
const cord = (x: number, y: number) => {
  // Pulled, the cord is a straight line. Thrown upwards by the bounce it goes slack and bows to one side.
  const slack = y < 0 ? -y * 0.9 : 0
  return `M${AX} ${AY}Q${(AX + x * 0.2 + slack).toFixed(1)} ${(AY + (REST + y) / 2).toFixed(1)} ${(AX + x).toFixed(1)} ${(AY + REST + y).toFixed(1)}`
}

export type CongTacDayProps = {
  /** Controlled state. Leave it out and the switch keeps its own. */
  checked?: boolean
  /** Start with the light on. */
  defaultChecked?: boolean
  /** Called with the new state. */
  onChange?: (checked: boolean) => void
  /** Height in px. */
  size?: number
  /** Draw the bulb that shows the state. */
  lamp?: boolean
  /** Colour of the light. */
  glow?: string
  /** Colour of the switch body and the bead on the cord. */
  body?: string
  /** What a screen reader calls the switch. */
  ariaLabel?: string
  /** The cord cannot be pulled. */
  disabled?: boolean
  className?: string
  style?: CSSProperties
}

export function CongTacDay({ checked, defaultChecked = false, onChange, size = 150, lamp = true, glow = "#ffd76a", body = "#f1ece1", ariaLabel = "Công tắc giật", disabled, className, style }: CongTacDayProps) {
  const id = `vnl-congtacday-${useId().replace(/[^a-z0-9]/gi, "")}`
  const [own, setOwn] = useState(defaultChecked)
  const on = checked ?? own
  const line = useRef<SVGPathElement>(null)
  const bead = useRef<SVGGElement>(null)
  const sim = useRef({ x: 0, y: 0, vx: 0, vy: 0, raf: 0, last: 0, held: false, px: 0, py: 0, far: 0 })

  const paint = () => {
    const s = sim.current
    line.current?.setAttribute("d", cord(s.x, s.y))
    bead.current?.setAttribute("transform", `translate(${(AX + s.x).toFixed(1)} ${(AY + REST + s.y).toFixed(1)}) rotate(${(-s.x * 0.9).toFixed(1)})`)
  }
  // A stiff spring pulls the bead back up, a soft one lets it swing sideways for a while.
  const frame = (now: number) => {
    const s = sim.current
    const dt = Math.min(0.032, (now - s.last) / 1000)
    s.last = now
    s.vy += (-240 * s.y - 9 * s.vy) * dt; s.y += s.vy * dt
    s.vx += (-70 * s.x - 3.2 * s.vx) * dt; s.x += s.vx * dt
    const still = Math.abs(s.x) + Math.abs(s.y) < 0.15 && Math.abs(s.vx) + Math.abs(s.vy) < 2
    if (still) s.x = s.y = s.vx = s.vy = 0
    paint()
    s.raf = still ? 0 : requestAnimationFrame(frame)
  }
  const spring = () => {
    const s = sim.current
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { s.x = s.y = s.vx = s.vy = 0; paint(); return }
    if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(frame) }
  }
  useEffect(() => { const s = sim.current; return () => cancelAnimationFrame(s.raf) }, [])
  const flip = () => { setOwn(!on); onChange?.(!on) }

  const down = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return
    const s = sim.current
    e.currentTarget.setPointerCapture(e.pointerId)
    cancelAnimationFrame(s.raf)
    Object.assign(s, { raf: 0, held: true, px: e.clientX, py: e.clientY, far: 0, vx: 0, vy: 0 })
  }
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const s = sim.current
    if (!s.held) return
    const k = 150 / size, dx = (e.clientX - s.px) * k, dy = (e.clientY - s.py) * k
    s.far = Math.max(s.far, Math.hypot(dx, dy))
    s.x = Math.max(-22, Math.min(22, dx * 0.6)); s.y = Math.max(-2, Math.min(32, dy))
    paint()
  }
  const up = () => {
    const s = sim.current
    if (!s.held) return
    s.held = false
    // A real pull toggles, and so does a plain tap, which gets a tug of its own. A timid half pull does nothing.
    if (s.far < 4) { s.vy = 330; flip() } else if (s.y > 12) flip()
    spring()
  }
  // Enter and Space arrive as a click with no pointer behind it.
  const click = (e: MouseEvent) => { if (e.detail === 0) { sim.current.vy = 330; flip(); spring() } }

  return (
    <button type="button" role="switch" aria-checked={on} aria-label={ariaLabel} disabled={disabled} className={`vnl-congtacday${className ? ` ${className}` : ""}`} style={style}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={click}>
      <style href="vnl-congtacday" precedence="default">{css}</style>
      <svg aria-hidden="true" height={size} width={size * (lamp ? 0.8 : 0.48)} viewBox={lamp ? "0 0 120 150" : "44 0 72 150"} fill="none" strokeLinecap="round" style={{ display: "block", overflow: "visible" }}>
        <defs><radialGradient id={id}><stop offset="0" stopColor={glow} stopOpacity=".75" /><stop offset=".45" stopColor={glow} stopOpacity=".22" /><stop offset="1" stopColor={glow} stopOpacity="0" /></radialGradient></defs>
        <path d={lamp ? "M4 5h112" : "M48 5h64"} stroke="currentColor" strokeOpacity=".4" strokeWidth="1.6" />
        {lamp && (
          <g>
            <circle className="vnl-congtacday-glow" cx="34" cy="72" r="44" fill={`url(#${id})`} opacity={on ? 1 : 0} />
            <path d="M34 5v32" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.6" />
            <path d="M28 37h12v12H28z" fill="#2a2623" /><path d="M28 41h12M28 45h12" stroke="#57504a" strokeWidth="1" />
            <path d="M29 49c0 7-9 11-9 23a14 14 0 0 0 28 0c0-12-9-16-9-23z" fill={glow} fillOpacity={on ? 1 : 0.06} stroke={on ? glow : "currentColor"} strokeOpacity={on ? 1 : 0.6} strokeWidth="1.4" className="vnl-congtacday-glow" />
            <path d="M31 50v9l2.5 8 2.5-7 2.5 7 2.5-8v-9" transform="translate(-1.5 0)" stroke={on ? "#fff" : "currentColor"} strokeOpacity={on ? 0.95 : 0.5} strokeWidth="1" strokeLinejoin="round" />
          </g>
        )}
        {/* The switch: a plate on the ceiling, a dome, and the little spout the cord comes out of. */}
        <rect x="63" y="5" width="34" height="5" rx="1.5" fill={`color-mix(in srgb, ${body} 78%, #000)`} />
        <path d="M66 10h28v2a14 9 0 0 1-28 0z" fill={body} />
        <rect x="78" y="19" width="4" height="6" rx="1" fill={`color-mix(in srgb, ${body} 70%, #000)`} />
        <path ref={line} d={cord(0, 0)} stroke="currentColor" strokeOpacity=".85" strokeWidth="1.3" />
        <g ref={bead} transform={`translate(${AX} ${AY + REST}) rotate(0)`}>
          <rect x="-3.4" y="-1" width="6.8" height="14" rx="3.4" fill={body} />
          <rect x="-3.4" y="8" width="6.8" height="5" rx="2.5" fill={`color-mix(in srgb, ${body} 72%, #000)`} />
          {/* A generous invisible target, so a thumb can catch the bead. */}
          <circle r="16" cy="6" fill="transparent" />
        </g>
      </svg>
    </button>
  )
}
