// CongChieng: a bronze gong of the Central Highlands. Click it and it is struck: the boss shivers, the disc swings on its cord, and rings spread out through the whole container.
// From vnlogos Studio (https://vnlogos.com/studio/cong-chieng/). MIT.
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react"

const css = `
.vnl-cong-chieng-gong { transform-origin: 50% 0; }
.vnl-cong-chieng-gong[data-hit] { animation: vnl-cong-chieng-swing 1.5s cubic-bezier(.3, .5, .4, 1); }
.vnl-cong-chieng-gong[data-hit] .vnl-cong-chieng-boss { animation: vnl-cong-chieng-shiver .9s linear; }
.vnl-cong-chieng-boss { transform-box: fill-box; transform-origin: center; }
.vnl-cong-chieng-ring { position: absolute; border-radius: 50%; border: 1.5px solid; pointer-events: none; opacity: 0; animation: vnl-cong-chieng-spread 2.2s cubic-bezier(.15, .6, .3, 1) both; }
@keyframes vnl-cong-chieng-swing { 0% { transform: none; } 12% { transform: rotate(-3.2deg); } 34% { transform: rotate(2.2deg); } 58% { transform: rotate(-1.2deg); } 80% { transform: rotate(.5deg); } 100% { transform: none; } }
@keyframes vnl-cong-chieng-shiver {
  0% { transform: scale(.9); } 6% { transform: translate(1.2px, -.6px) scale(1.06); } 14% { transform: translate(-1.1px, .7px); } 22% { transform: translate(.9px, .5px) scale(1.03); }
  32% { transform: translate(-.8px, -.5px); } 44% { transform: translate(.6px, .3px); } 58% { transform: translate(-.4px, -.2px); } 74% { transform: translate(.2px, .1px); } 100% { transform: none; }
}
@keyframes vnl-cong-chieng-spread { 0% { opacity: .75; transform: scale(1); border-width: 3px; } 100% { opacity: 0; transform: scale(var(--vnl-reach)); border-width: .5px; } }
@media (prefers-reduced-motion: reduce) { .vnl-cong-chieng-gong[data-hit], .vnl-cong-chieng-gong[data-hit] .vnl-cong-chieng-boss { animation: none; } .vnl-cong-chieng-ring { display: none; } }
`

export type CongChiengProps = {
  /** Diameter of the gong in px. */
  size?: number
  /** Colour of the bronze. */
  color?: string
  /** Colour of the rings that spread. Defaults to the text colour. */
  ring?: string
  /** Strike by itself every this many seconds. 0 leaves it to the visitor. */
  every?: number
  /** How many rings one strike sends out. */
  rings?: number
  /** Called each time the gong is struck by hand. */
  onStrike?: () => void
  /** Content shown over the rings, beside the gong. */
  children?: ReactNode
  /** What a screen reader says for the gong. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function CongChieng({ size = 120, color = "#b9832f", ring = "currentColor", every = 0, rings = 3, onStrike, children, ariaLabel = "Đánh cồng", className, style }: CongChiengProps) {
  const id = `vnl-cc-${useId().replace(/[^a-z0-9]/gi, "")}`
  const root = useRef<HTMLDivElement>(null)
  const [hits, setHits] = useState<{ n: number; reach: number }[]>([])
  const count = useRef(0)

  const strike = useCallback(() => {
    const el = root.current
    if (!el) return
    // Far enough for the last ring to leave through the furthest corner.
    const r = el.getBoundingClientRect()
    count.current += 1
    setHits((h) => [...h.slice(-2), { n: count.current, reach: Math.max(2, (Math.hypot(r.width, r.height) * 1.05) / size) }])
  }, [size])

  // Strike once when it first comes into view, then on the beat if asked to, but never while off screen.
  useEffect(() => {
    const el = root.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let timer = 0, first = true
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (!e.isIntersecting) return
      if (first) { first = false; strike() }
      if (every > 0) timer = window.setInterval(strike, every * 1000)
    }, { threshold: 0.3 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [every, strike])

  const last = hits.at(-1)
  const dark = `color-mix(in srgb, ${color} 45%, #1a0f04)`
  return (
    <div ref={root} className={className} style={{ position: "relative", display: "grid", placeItems: "center", overflow: "hidden", minHeight: size * 1.3, ...style }}>
      <style href="vnl-cong-chieng" precedence="default">{css}</style>
      <div style={{ position: "relative", width: size, height: size * 1.18 }}>
        {hits.flatMap((h) => Array.from({ length: rings }, (_, i) => (
          <span key={`${h.n}-${i}`} aria-hidden="true" className="vnl-cong-chieng-ring" onAnimationEnd={i === rings - 1 ? () => setHits((all) => all.filter((x) => x.n !== h.n)) : undefined}
            style={{ left: 0, top: size * 0.18, width: size, height: size, boxSizing: "border-box", color: ring, animationDelay: `${i * 0.22}s`, "--vnl-reach": h.reach } as CSSProperties} />
        )))}
        <button type="button" aria-label={ariaLabel}
          onClick={() => { strike(); onStrike?.() }} style={{ position: "relative", display: "block", width: size, height: size * 1.18, padding: 0, border: 0, background: "none", color: "inherit", cursor: "pointer", borderRadius: size * 0.5 }}>
          <svg key={last?.n ?? 0} data-hit={last ? "" : undefined} className="vnl-cong-chieng-gong" aria-hidden="true" viewBox="0 -18 100 118" width={size} height={size * 1.18} style={{ display: "block", overflow: "visible" }}>
            <defs>
              <radialGradient id={`${id}f`} cx="38%" cy="32%" r="80%">
                <stop offset="0" stopColor={`color-mix(in srgb, ${color} 70%, #ffe9b0)`} /><stop offset=".55" stopColor={color} /><stop offset="1" stopColor={dark} />
              </radialGradient>
              <radialGradient id={`${id}b`} cx="36%" cy="30%" r="75%">
                <stop offset="0" stopColor="#fff3cf" /><stop offset=".35" stopColor={`color-mix(in srgb, ${color} 75%, #ffe9b0)`} /><stop offset="1" stopColor={dark} />
              </radialGradient>
            </defs>
            {/* The cord, tied through two holes in the rim. */}
            <path d="M34 7 50 -17 66 7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" opacity={0.7} />
            <circle cx={50} cy={50} r={49} fill={dark} />
            <circle cx={50} cy={50} r={46} fill={`url(#${id}f)`} />
            {/* Hammer marks: the face is beaten out in rings from the boss. */}
            {[40, 33.5, 27].map((r, i) => <circle key={r} cx={50} cy={50} r={r} fill="none" stroke={i % 2 ? "#fff" : "#000"} strokeOpacity={i % 2 ? 0.16 : 0.2} strokeWidth={i === 0 ? 1.6 : 1} />)}
            <circle cx={34} cy={7.5} r={1.5} fill="#1a0f04" /><circle cx={66} cy={7.5} r={1.5} fill="#1a0f04" />
            <g className="vnl-cong-chieng-boss">
              <circle cx={50.8} cy={51.2} r={15.5} fill="#000" opacity={0.28} />
              <circle cx={50} cy={50} r={14} fill={`url(#${id}b)`} />
            </g>
          </svg>
        </button>
      </div>
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
