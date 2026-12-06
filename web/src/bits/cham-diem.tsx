// ChamDiem: the karaoke machine's score. The digits spin like a slot machine and land on the score one after another, then a line that depends on it appears. A hundred gets the fanfare.
// From vnlogos Studio (https://vnlogos.com/studio/cham-diem/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

const css = `
.vnl-cham-diem-strip { display: block; transform: translateY(0); }
.vnl-cham-diem[data-on] .vnl-cham-diem-strip { animation: vnl-cham-diem-spin var(--vnl-time) cubic-bezier(.16, .72, .22, 1.035) both; }
.vnl-cham-diem-bulb { animation: vnl-cham-diem-bulb .9s steps(1) infinite; }
.vnl-cham-diem[data-top] .vnl-cham-diem-bulb { animation-duration: .36s; }
.vnl-cham-diem-line { animation: vnl-cham-diem-line .5s cubic-bezier(.2, .8, .3, 1.2) both; }
.vnl-cham-diem-rays { animation: vnl-cham-diem-turn 9s linear infinite, vnl-cham-diem-line .6s ease-out both; }
.vnl-cham-diem[data-top] .vnl-cham-diem-digits { animation: vnl-cham-diem-beat .5s ease-in-out infinite alternate; }
.vnl-cham-diem-star { animation: vnl-cham-diem-star 1.1s ease-out infinite both; }
@keyframes vnl-cham-diem-spin { from { transform: translateY(0); } to { transform: translateY(var(--vnl-end)); } }
@keyframes vnl-cham-diem-bulb { 0%, 100% { opacity: 1; } 34% { opacity: .22; } }
@keyframes vnl-cham-diem-line { from { opacity: 0; transform: translateY(6px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes vnl-cham-diem-turn { to { rotate: 360deg; } }
@keyframes vnl-cham-diem-beat { to { transform: scale(1.06); } }
@keyframes vnl-cham-diem-star { 0% { opacity: 0; transform: scale(0) rotate(0); } 30% { opacity: 1; transform: scale(1) rotate(40deg); } 100% { opacity: 0; transform: scale(.3) rotate(90deg); } }
@media (prefers-reduced-motion: reduce) {
  .vnl-cham-diem .vnl-cham-diem-strip, .vnl-cham-diem[data-on] .vnl-cham-diem-strip { animation: none; transform: translateY(var(--vnl-end)); }
  .vnl-cham-diem-bulb, .vnl-cham-diem-line, .vnl-cham-diem-rays, .vnl-cham-diem-star, .vnl-cham-diem[data-top] .vnl-cham-diem-digits { animation: none; }
}
`

/** What the machine says about a score from 0 to 100. */
export const verdict = (score: number) =>
  score >= 100 ? "Tuyệt vời! Ca sĩ đây rồi!" : score >= 90 ? "Hát hay quá! Mời bạn hát thêm bài nữa." : score >= 75 ? "Giọng ca đầy triển vọng." : score >= 50 ? "Cũng được đấy, cố lên nhé!" : "Hát cho vui là chính."

export type ChamDiemProps = {
  /** The score, from 0 to 100. */
  score: number
  /** Height of a digit in px. */
  size?: number
  /** Colour of the digits. */
  color?: string
  /** The second colour of the lights and of the line of text. */
  accent?: string
  /** Colour of the screen. */
  ground?: string
  /** The word after the digits. */
  unit?: string
  /** The line shown once the digits have landed. Defaults to `verdict`. */
  line?: (score: number) => string
  /** Called with the score when the last digit lands. */
  onDone?: (score: number) => void
  className?: string
  style?: CSSProperties
}

const STARS = [[6, 18], [90, 10], [16, 78], [84, 72], [50, 2], [97, 44]]

export function ChamDiem({ score, size = 64, color = "#ffd84a", accent = "#ff4d8d", ground = "#150f2e", unit = "điểm", line = verdict, onDone, className, style }: ChamDiemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const s = Math.min(100, Math.max(0, Math.round(score)))
  const [on, setOn] = useState(false)
  // The score whose digits have finished landing: the line waits for it.
  const [landed, setLanded] = useState<number | null>(null)
  const done = landed === s
  const finish = () => { setLanded(s); onDone?.(s) }
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOn(true); setLanded(s); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [s])

  const digits = [...String(s).padStart(2, "0")].map(Number)
  const top = done && s === 100
  const text = line(s)
  const bulbs = (row: number) => (
    <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", padding: `0 ${size * 0.06}px` }}>
      {Array.from({ length: 11 }, (_, i) => <i key={i} className="vnl-cham-diem-bulb" style={{ width: size * 0.09, height: size * 0.09, borderRadius: "50%", background: (i + row) % 2 ? accent : color, boxShadow: `0 0 ${size * 0.1}px ${(i + row) % 2 ? accent : color}`, animationDelay: `${-((i + row) % 3) * 0.3}s` }} />)}
    </div>
  )
  return (
    <div ref={ref} role="status" aria-label={`${s} ${unit}. ${text}`} className={`vnl-cham-diem${className ? ` ${className}` : ""}`} data-on={on || undefined} data-top={top || undefined}
      style={{ position: "relative", display: "inline-block", overflow: "hidden", padding: size * 0.16, borderRadius: size * 0.2, background: `radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, ${ground} 78%, ${accent}), ${ground} 70%)`, color, fontFamily: "ui-rounded, system-ui, sans-serif", textAlign: "center", boxShadow: `inset 0 0 0 1px rgb(255 255 255 / .12)`, ...style }}>
      <style href="vnl-cham-diem" precedence="default">{css}</style>
      {top && <div aria-hidden="true" className="vnl-cham-diem-rays" style={{ position: "absolute", left: "50%", top: "46%", width: "220%", aspectRatio: "1", translate: "-50% -50%", background: `repeating-conic-gradient(color-mix(in srgb, ${color} 26%, transparent) 0 9deg, transparent 9deg 30deg)` }} />}
      {top && STARS.map(([x, y], i) => <i key={i} aria-hidden="true" className="vnl-cham-diem-star" style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: size * 0.2, height: size * 0.2, margin: -size * 0.1, background: i % 2 ? accent : "#fff", clipPath: "polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%)", animationDelay: `${i * 0.19}s` }} />)}
      <div style={{ position: "relative" }}>
        {bulbs(0)}
        <div aria-hidden="true" className="vnl-cham-diem-digits" style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: size * 0.06, margin: `${size * 0.14}px ${size * 0.2}px ${size * 0.08}px` }}>
          {digits.map((d, j) => {
            // Each wheel runs a few more turns than the one before it, so they land left to right.
            const reel = Array.from({ length: (2 + j) * 10 + d + 1 }, (_, n) => n % 10)
            return (
              <span key={`${s}-${j}`} style={{ display: "block", height: size, width: size * 0.64, overflow: "hidden", borderRadius: size * 0.1, background: "rgb(0 0 0 / .42)", boxShadow: "inset 0 2px 6px rgb(0 0 0 / .6)", fontSize: size * 0.92, fontWeight: 800, lineHeight: `${size}px`, fontVariantNumeric: "tabular-nums", textShadow: `0 0 ${size * 0.18}px color-mix(in srgb, ${color} 70%, transparent)` }}>
                <span className="vnl-cham-diem-strip" onAnimationEnd={j === digits.length - 1 ? finish : undefined} style={{ "--vnl-end": `${-(reel.length - 1) * size}px`, "--vnl-time": `${1.3 + j * 0.5}s` } as CSSProperties}>
                  {reel.map((n, k) => <span key={k} style={{ display: "block", height: size }}>{n}</span>)}
                </span>
              </span>
            )
          })}
          <span style={{ fontSize: size * 0.3, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase" }}>{unit}</span>
        </div>
        <div aria-hidden="true" style={{ minHeight: size * 0.42, marginBottom: size * 0.1, color: top ? color : accent, fontSize: Math.max(11, size * 0.22), fontWeight: 600, lineHeight: 1.3 }}>
          {done && <span key={s} className="vnl-cham-diem-line" style={{ display: "inline-block" }}>{text}</span>}
        </div>
        {bulbs(1)}
      </div>
    </div>
  )
}
