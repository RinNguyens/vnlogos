// DauDo: the red rubber stamp of an office desk, for a status: "ĐÃ THANH TOÁN", "KHẨN", "BẢN SAO". A ruled box, pressed in at a tilt, with the ink worn where the rubber is tired.
// From vnlogos Studio (https://vnlogos.com/studio/dau-do/). MIT.
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react"

const css = `
.vnl-dau-do { position: relative; display: inline-block; transform: rotate(var(--vnl-dd-tilt)); opacity: 0; }
.vnl-dau-do[data-on] { opacity: 1; animation: vnl-dau-do-press .42s cubic-bezier(.2, .9, .3, 1.2) both; }
.vnl-dau-do[data-on]::after { content: ""; position: absolute; inset: -2px; border: 2px solid var(--vnl-dd-ink); border-radius: var(--vnl-dd-round); opacity: 0; pointer-events: none; animation: vnl-dau-do-bleed .6s ease-out .16s both; }
@keyframes vnl-dau-do-press {
  0% { opacity: 0; transform: translateY(-30px) scale(1.6) rotate(calc(var(--vnl-dd-tilt) - 7deg)); }
  50% { opacity: 1; transform: scale(.95) rotate(calc(var(--vnl-dd-tilt) + 1deg)); }
  100% { transform: scale(1) rotate(var(--vnl-dd-tilt)); }
}
@keyframes vnl-dau-do-bleed { from { opacity: .5; transform: scale(.97); } to { opacity: 0; transform: scale(1.12); } }
@media (prefers-reduced-motion: reduce) { .vnl-dau-do, .vnl-dau-do[data-on] { opacity: 1; animation: none; } .vnl-dau-do[data-on]::after { display: none; } }
`

export type DauDoProps = {
  /** The words on the stamp. They are set in capitals. */
  children: ReactNode
  /** A smaller second line: a date, a name, a number. */
  sub?: ReactNode
  /** Font size of the words in px. Everything else follows it. */
  size?: number
  /** Degrees it rests at. Nobody stamps straight. */
  tilt?: number
  /** 0 prints solid; towards 1 the ink misses more of the paper. */
  wear?: number
  /** Colour of the ink. */
  color?: string
  /** The box around the words: one rule, two (the usual office stamp) or none. */
  frame?: "double" | "single" | "none"
  /** Rounded corners in px. */
  round?: number
  /** A different seed wears the ink in different places. */
  seed?: number
  /** Print with multiply, so the paper shows through like real ink. Turn it off on a dark ground. */
  multiply?: boolean
  /** Press when it scrolls into view (default) or straight away. */
  inView?: boolean
  /** What a screen reader says. Defaults to the words on the stamp if they are plain text. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function DauDo({ children, sub, size = 30, tilt = -8, wear = 0.4, color = "#c8231c", frame = "double", round = 6, seed = 4, multiply = true, inView = true, ariaLabel, className, style }: DauDoProps) {
  const id = `vnl-dau-do-${useId().replace(/[^a-z0-9]/gi, "")}`
  const ref = useRef<HTMLSpanElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !inView) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [inView])
  const rule = Math.max(2, size * 0.1)
  const box: CSSProperties = frame === "none" ? {} : { border: `${rule}px solid ${color}`, borderRadius: round, padding: frame === "double" ? rule * 0.9 : 0 }
  return (
    <span ref={ref} role="img" aria-label={ariaLabel ?? (typeof children === "string" ? children : undefined)} className={`vnl-dau-do${className ? ` ${className}` : ""}`} data-on={on || undefined}
      style={{ "--vnl-dd-tilt": `${tilt}deg`, "--vnl-dd-ink": `color-mix(in srgb, ${color} 55%, transparent)`, "--vnl-dd-round": `${round + 2}px`, ...style } as CSSProperties}>
      <style href="vnl-dau-do" precedence="default">{css}</style>
      {wear > 0 && (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
            {/* Broad patches where the rubber did not touch, streaks across from the rocking hand, and the grain of the paper. */}
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves="2" seed={seed} result="patch" />
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="1" seed={seed + 11} result="grain" />
            <feComposite in="patch" in2="grain" operator="arithmetic" k1="0" k2="0.72" k3="0.28" k4="0" />
            <feColorMatrix type="matrix" values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -10 ${10 * (1 - wear * 0.6)}`} />
            <feComposite in="SourceGraphic" operator="in" />
          </filter>
        </svg>
      )}
      <span aria-hidden="true" style={{ display: "block", filter: wear > 0 ? `url(#${id})` : undefined, mixBlendMode: multiply ? "multiply" : undefined, color, ...box }}>
        <span style={{ display: "block", padding: `${size * 0.2}px ${size * 0.5}px`, border: frame === "double" ? `${Math.max(1, rule * 0.4)}px solid ${color}` : undefined, borderRadius: Math.max(0, round - rule), textAlign: "center", fontFamily: '"Arial Narrow", "Helvetica Neue", Arial, system-ui, sans-serif', lineHeight: 1.15 }}>
          <span style={{ display: "block", fontSize: size, fontWeight: 800, letterSpacing: ".06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</span>
          {sub !== undefined && sub !== "" && <span style={{ display: "block", marginTop: size * 0.08, paddingTop: size * 0.1, borderTop: `${Math.max(1, rule * 0.4)}px solid ${color}`, fontSize: size * 0.42, fontWeight: 600, letterSpacing: ".1em", whiteSpace: "nowrap" }}>{sub}</span>}
        </span>
      </span>
    </span>
  )
}
