// MuaLan: the head of a dancing lion. Its eyes follow the pointer, it blinks and nods, its ears and pom-poms twitch, and on a click the jaw drops and the mane shakes.
// From vnlogos Studio (https://vnlogos.com/studio/mua-lan/). MIT.
import { useEffect, useId, useRef, useState, type CSSProperties } from "react"

const css = `
.vnl-mua-lan { display: inline-block; padding: 0; border: 0; background: none; cursor: pointer; line-height: 0; }
.vnl-mua-lan-head { transform-origin: 100px 120px; animation: vnl-mua-lan-nod 3.2s ease-in-out infinite alternate; }
.vnl-mua-lan-ear { transform-origin: 38px 88px; animation: vnl-mua-lan-ear 2.6s ease-in-out infinite; }
.vnl-mua-lan-pom { transform-origin: 76px 44px; animation: vnl-mua-lan-pom 1.3s ease-in-out infinite alternate; }
.vnl-mua-lan-lid { transform-box: fill-box; transform-origin: 50% 0; transform: scaleY(0); animation: vnl-mua-lan-blink 4.8s infinite; }
.vnl-mua-lan-pupil { transition: transform .12s ease-out; }
.vnl-mua-lan-jaw, .vnl-mua-lan-gape { transition: transform .32s cubic-bezier(.3, 1.6, .5, 1); }
.vnl-mua-lan-gape { transform-box: fill-box; transform-origin: 50% 0; transform: scaleY(0); }
.vnl-mua-lan[data-open] .vnl-mua-lan-jaw { transform: translateY(21px); transition-duration: .11s; }
.vnl-mua-lan[data-open] .vnl-mua-lan-gape { transform: scaleY(1); transition-duration: .11s; }
@keyframes vnl-mua-lan-nod { from { transform: rotate(-2.4deg); } to { transform: rotate(2.4deg) translateY(2px); } }
@keyframes vnl-mua-lan-ear { 0%, 70%, 100% { transform: none; } 78% { transform: rotate(-13deg); } 86% { transform: rotate(5deg); } 93% { transform: rotate(-7deg); } }
@keyframes vnl-mua-lan-pom { from { transform: rotate(-9deg); } to { transform: rotate(8deg); } }
@keyframes vnl-mua-lan-blink { 0%, 93%, 100% { transform: scaleY(0); } 96.5% { transform: scaleY(1); } }
@media (prefers-reduced-motion: reduce) { .vnl-mua-lan * { animation: none !important; transition: none !important; } }
`

export type MuaLanProps = {
  /** Width in px. */
  size?: number
  /** Colour of the face. */
  color?: string
  /** Colour of the horn, the lips and the painted curls. */
  gold?: string
  /** Colour of the fur trim: mane, brows, moustache and beard. */
  fur?: string
  /** Colour of the nose. */
  nose?: string
  /** Called each time the lion opens its mouth. */
  onRoar?: () => void
  /** What a screen reader says for the button. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

const EYES = [64, 136], EYE_Y = 88
// Fur is a wide stroke cut into fine dashes: every dash reads as one strand standing off the edge.
const fringe = (w: number) => ({ fill: "none", strokeWidth: w, strokeDasharray: "2.4 1.7" })

export function MuaLan({ size = 200, color = "#d6281f", gold = "#f5c542", fur = "#fff8ea", nose = "#2f9e44", onRoar, ariaLabel = "Múa lân", className, style }: MuaLanProps) {
  const id = `vnl-mua-lan-${useId().replace(/[^a-z0-9]/gi, "")}`
  const svg = useRef<SVGSVGElement>(null)
  const [open, setOpen] = useState(false)
  const timer = useRef(0)
  const dark = `color-mix(in srgb, ${color} 68%, #000)`

  useEffect(() => {
    const el = svg.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const pupils = [...el.querySelectorAll<SVGGElement>("[data-pupil]")]
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), k = 200 / (r.width || 200)
      pupils.forEach((pupil, i) => {
        const dx = (e.clientX - r.left) * k - EYES[i], dy = (e.clientY - r.top) * k - EYE_Y, d = Math.hypot(dx, dy) || 1, reach = Math.min(7.5, d * 0.07)
        pupil.style.transform = `translate(${((dx / d) * reach).toFixed(1)}px, ${((dy / d) * reach * 0.8).toFixed(1)}px)`
      })
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => { window.removeEventListener("pointermove", move); clearTimeout(timer.current) }
  }, [])

  const roar = () => {
    setOpen(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), 620)
    onRoar?.()
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    svg.current?.querySelector("[data-mane]")?.animate([0, -5, 5, -4, 4, -2.5, 2, 0].map((r) => ({ transform: `rotate(${r}deg) scale(${r ? 1.03 : 1})` })), { duration: 560, easing: "ease-out" })
  }

  // Ear, brow, cheek curl and pom-pom: drawn once for the left, mirrored for the right.
  const side = (flip: boolean) => (
    <g key={flip ? "r" : "l"} transform={flip ? "matrix(-1 0 0 1 200 0)" : undefined}>
      <g className="vnl-mua-lan-ear" style={flip ? { animationDelay: "-.25s" } : undefined}>
        <path d="M32 98Q2 88 10 54Q38 58 48 84Z" style={{ fill: dark }} /><path d="M30 90Q14 82 16 64Q30 68 38 82Z" fill={gold} />
        <path d="M10 54Q2 88 32 98" stroke={fur} {...fringe(7)} />
      </g>
      <g className="vnl-mua-lan-pom" style={flip ? { animationDelay: "-.6s" } : undefined}>
        <path d="M76 44Q68 32 63 23" fill="none" stroke={gold} strokeWidth={1.8} />
        <circle cx={62} cy={19} r={8} fill={color} stroke={fur} strokeWidth={3.4} strokeDasharray="1.3 1.3" /><circle cx={62} cy={19} r={3} fill={gold} />
      </g>
    </g>
  )
  const face = (flip: boolean) => (
    <g key={flip ? "line-r" : "line-l"} transform={flip ? "matrix(-1 0 0 1 200 0)" : undefined} fill="none" strokeLinecap="round">
      <path d="M40 72Q62 50 90 70" stroke={fur} {...fringe(11)} />
      <path d="M50 128a8 8 0 1 1 8 8a4.5 4.5 0 1 1-4.5-4.5M38 108q-6-10-2-22M84 60q-8-14-2-24" stroke={gold} strokeWidth={2.6} />
    </g>
  )

  return (
    <button type="button" aria-label={ariaLabel} onClick={roar} data-open={open ? "" : undefined} className={`vnl-mua-lan${className ? ` ${className}` : ""}`} style={style}>
      <style href="vnl-mua-lan" precedence="default">{css}</style>
      <svg ref={svg} aria-hidden="true" width={size} height={(size * 228) / 200} viewBox="0 0 200 228" style={{ display: "block", overflow: "visible" }}>
        <defs>{EYES.map((x, i) => <clipPath key={i} id={`${id}-${i}`}><ellipse cx={x} cy={EYE_Y} rx={20} ry={17} /></clipPath>)}</defs>
        <g className="vnl-mua-lan-head">
          <g data-mane="" style={{ transformOrigin: "100px 100px" }}>
            <ellipse cx={100} cy={100} rx={90} ry={86} style={{ fill: dark }} />
            <ellipse cx={100} cy={100} rx={90} ry={86} stroke={fur} {...fringe(14)} />
          </g>
          {side(false)}{side(true)}
          <path d="M100 4q10 13 8 28h-16q-2-15 8-28Z" fill={gold} stroke="#000" strokeOpacity={0.2} />
          {/* The mouth: a dark gape that stretches as the jaw drops, two fangs, then the jaw with its tongue and beard. */}
          <path className="vnl-mua-lan-gape" d="M58 152H142L137 178H63Z" fill="#3a0c0c" />
          <path d="M68 156l5.5 11 5.5-11ZM121 156l5.5 11 5.5-11Z" fill="#fff" />
          <g className="vnl-mua-lan-jaw">
            <ellipse cx={100} cy={150} rx={17} ry={8} fill="#f0627a" />
            <path d="M56 150Q100 144 144 150L138 170Q100 184 62 170Z" style={{ fill: dark }} />
            <path d="M56 150Q100 144 144 150" fill="none" stroke={gold} strokeWidth={3} strokeLinecap="round" />
            <path d="M62 180Q100 196 138 180" stroke={fur} {...fringe(20)} />
          </g>
          <path d="M100 24C152 24 180 58 177 102C175 132 160 150 142 157H58C40 150 25 132 23 102C20 58 48 24 100 24Z" fill={color} />
          <path d="M100 30C146 30 170 58 170 96" fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={6} strokeLinecap="round" />
          <circle cx={100} cy={50} r={9} fill="#e3f4f6" stroke={gold} strokeWidth={3} /><path d="M95 47q3-4 8-2" fill="none" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
          {face(false)}{face(true)}
          {EYES.map((x, i) => (
            <g key={i}>
              <ellipse cx={x} cy={EYE_Y} rx={20} ry={17} fill="#fff" stroke="#1c1210" strokeWidth={3} />
              <g clipPath={`url(#${id}-${i})`}>
                <g data-pupil="" className="vnl-mua-lan-pupil"><circle cx={x} cy={EYE_Y} r={9.5} fill="#1c1210" /><circle cx={x - 3} cy={EYE_Y - 3.5} r={2.6} fill="#fff" /></g>
                <rect className="vnl-mua-lan-lid" x={x - 22} y={EYE_Y - 19} width={44} height={38} fill={color} />
              </g>
            </g>
          ))}
          <path d="M78 123q0-16 22-16q22 0 22 16q0 12-22 12q-22 0-22-12Z" fill={nose} />
          <path d="M88 113q12-6 24 0" fill="none" stroke={gold} strokeWidth={2.4} strokeLinecap="round" />
          <ellipse cx={91} cy={126} rx={3.4} ry={2.2} fill="#1c1210" /><ellipse cx={109} cy={126} rx={3.4} ry={2.2} fill="#1c1210" />
          <path d="M50 152Q100 141 150 152" stroke={fur} {...fringe(11)} />
        </g>
      </svg>
    </button>
  )
}
