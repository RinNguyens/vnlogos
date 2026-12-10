// ThuyenGiay: a paper boat as a progress bar. It floats along a stream to the value, bobbing on the ripples, with a wake behind it for the part already done.
// From vnlogos Studio (https://vnlogos.com/studio/thuyen-giay/). MIT.
import { useId, type CSSProperties } from "react"

const css = `
.vnl-thuyen-giay-boat { position: absolute; transition: left 1.3s cubic-bezier(.3, .6, .2, 1); }
.vnl-thuyen-giay-bob { display: block; transform-origin: 50% 90%; animation: vnl-thuyen-giay-bob 2.6s ease-in-out infinite; }
.vnl-thuyen-giay-wake { position: absolute; left: 0; transition: width 1.3s cubic-bezier(.3, .6, .2, 1); }
.vnl-thuyen-giay-flow { animation: vnl-thuyen-giay-flow 3.2s linear infinite; }
@keyframes vnl-thuyen-giay-bob { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(5%) rotate(3.5deg); } }
@keyframes vnl-thuyen-giay-flow { to { transform: translateX(-48px); } }
@media (prefers-reduced-motion: reduce) { .vnl-thuyen-giay-boat, .vnl-thuyen-giay-wake { transition: none; } .vnl-thuyen-giay-bob, .vnl-thuyen-giay-flow { animation: none; } }
`

export type ThuyenGiayProps = {
  /** How far the boat has come, from 0 to max. */
  value?: number
  /** The value at the far bank. */
  max?: number
  /** Height in px. The width follows the container. */
  height?: number
  /** Colour of the water. */
  water?: string
  /** Colour of the paper. */
  paper?: string
  /** What a screen reader calls the bar. */
  label?: string
  className?: string
  style?: CSSProperties
}

export function ThuyenGiay({ value = 40, max = 100, height = 64, water = "#3f9ac2", paper = "#fffdf6", label = "Tiến độ", className, style }: ThuyenGiayProps) {
  const id = `vnl-thuyen-giay-${useId().replace(/[^a-z0-9]/gi, "")}`
  const p = Math.max(0, Math.min(1, max > 0 ? value / max : 0))
  const bh = height * 0.62, bw = (bh * 64) / 46, line = height * 0.66
  const at = `calc(${p.toFixed(4)} * (100% - ${bw.toFixed(1)}px))`
  const wave = (y: number) => `M0 ${y}q12-4 24 0t24 0`
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.max(0, Math.min(max, value))} className={className}
      style={{ position: "relative", width: "100%", height, overflow: "hidden", ...style }}>
      <style href="vnl-thuyen-giay" precedence="default">{css}</style>
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: line, bottom: 0, background: `linear-gradient(color-mix(in srgb, ${water} 55%, transparent), color-mix(in srgb, ${water} 18%, transparent))` }} />
      {/* The wake: the water the boat has already crossed, brightest right behind it. */}
      <div aria-hidden="true" className="vnl-thuyen-giay-wake" style={{ top: line + height * 0.03, width: `calc(${at} + ${(bw * 0.3).toFixed(1)}px)`, height: Math.max(2, height * 0.045), borderRadius: 99, background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${paper} 85%, transparent))` }} />
      <div aria-hidden="true" className="vnl-thuyen-giay-wake" style={{ top: line + height * 0.13, width: `calc(${at} + ${(bw * 0.12).toFixed(1)}px)`, height: Math.max(1, height * 0.025), borderRadius: 99, background: `linear-gradient(90deg, transparent 30%, color-mix(in srgb, ${paper} 50%, transparent))` }} />
      <div aria-hidden="true" className="vnl-thuyen-giay-boat" style={{ left: at, top: line - bh * 0.86, width: bw, height: bh }}>
        <span className="vnl-thuyen-giay-bob">
          <svg viewBox="0 0 64 46" width={bw} height={bh} style={{ display: "block", overflow: "visible" }} strokeLinejoin="round">
            {/* The boat every child folds from a page of an old exercise book: a hull with two raised ends and the peak in the middle. */}
            <path d="M32 3L45 29H19Z" fill={paper} />
            <path d="M32 3L45 29H32Z" fill="rgb(0 0 0 / .14)" />
            <path d="M1 22L21 29H43L63 22L48 44H16Z" fill={paper} />
            <path d="M32 29L48 44H16Z" fill="rgb(0 0 0 / .1)" />
            <path d="M1 22L21 29H43L63 22L48 44H16ZM32 3L45 29M32 3L19 29M32 3V29" fill="none" stroke="rgb(40 30 20 / .4)" strokeWidth="1" />
          </svg>
        </span>
      </div>
      {/* Two rows of ripples drifting at different speeds, the nearer one in front of the hull. */}
      <svg aria-hidden="true" width="100%" height={height - line} style={{ position: "absolute", left: 0, top: line - 3, overflow: "hidden" }} fill="none" strokeLinecap="round">
        <pattern id={id} width="48" height="40" patternUnits="userSpaceOnUse">
          <path d={wave(5)} stroke={water} strokeWidth="2" />
          <path d={`M-24 ${height * 0.2 + 6}q12-4 24 0t24 0t24 0`} stroke={paper} strokeOpacity=".45" strokeWidth="1.2" />
        </pattern>
        <rect className="vnl-thuyen-giay-flow" width="200%" height="40" fill={`url(#${id})`} />
      </svg>
    </div>
  )
}
