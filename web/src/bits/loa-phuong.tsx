// LoaPhuong: the ward loudspeaker. Lines are announced one by one, each with echo ghosts fading off to the side, and rings of sound come out of a small horn speaker drawn on its pole.
// From vnlogos Studio (https://vnlogos.com/studio/loa-phuong/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

const css = `
.vnl-loa-phuong-line { animation: vnl-loa-phuong-say .35s ease-out both; }
.vnl-loa-phuong-echo { position: absolute; inset: 0; opacity: 0; pointer-events: none; animation: vnl-loa-phuong-echo 1.6s ease-out calc(var(--vnl-k) * .15s) both; }
.vnl-loa-phuong-ring { opacity: 0; animation: vnl-loa-phuong-ring 1.5s ease-out calc(var(--vnl-k) * .22s) infinite; }
@keyframes vnl-loa-phuong-say { from { opacity: 0; transform: translateX(-.35em); } to { opacity: 1; transform: none; } }
/* Each echo is fainter and lands further away than the one before, like a voice coming back off the houses. */
@keyframes vnl-loa-phuong-echo { 0% { opacity: 0; transform: none; } 18% { opacity: calc(.55 / var(--vnl-k)); } 100% { opacity: 0; transform: translateX(calc(var(--vnl-k) * .6em)); } }
@keyframes vnl-loa-phuong-ring { 0% { opacity: 0; transform: translateX(-5px); } 30% { opacity: .9; } 100% { opacity: 0; transform: translateX(7px); } }
@media (prefers-reduced-motion: reduce) { .vnl-loa-phuong-line, .vnl-loa-phuong-ring { animation: none; opacity: 1; } .vnl-loa-phuong-echo { display: none; } }
`

const LINES = ["Alô, alô!", "Mời bà con chú ý lắng nghe.", "Sáng chủ nhật, cả tổ dân phố tổng vệ sinh.", "Xin trân trọng cảm ơn!"]

export type LoaPhuongProps = {
  /** What is announced, one line at a time. */
  lines?: string[]
  /** Milliseconds each line stays. */
  interval?: number
  /** How many echoes trail each line. */
  echoes?: number
  /** Height of the pole and speakers in px. */
  size?: number
  /** Colour of the horns. */
  metal?: string
  /** Colour of the text and the rings of sound. Defaults to the text colour. */
  color?: string
  /** Called with the index of the line being announced. */
  onLine?: (index: number) => void
  className?: string
  style?: CSSProperties
}

export function LoaPhuong({ lines = LINES, interval = 2800, echoes = 3, size = 150, metal = "#b4b9be", color = "currentColor", onLine, className, style }: LoaPhuongProps) {
  const [i, setI] = useState(0)
  // With reduced motion nothing is announced in turn: the whole notice is simply posted.
  const [calm, setCalm] = useState(false)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setCalm(true); return }
    if (lines.length < 2 || interval <= 0) return
    const id = setInterval(() => setI((n) => (n + 1) % lines.length), interval)
    return () => clearInterval(id)
  }, [lines.length, interval])
  const at = lines.length ? i % lines.length : 0
  // Kept in a ref so a new callback on every parent render does not count as a new line.
  const said = useRef(onLine)
  useEffect(() => { said.current = onLine })
  useEffect(() => { said.current?.(at) }, [at])

  const dark = `color-mix(in srgb, ${metal} 55%, #000)`
  const horn = (
    <g>
      <path d="M0 0H8" stroke={dark} strokeWidth="3" />
      <rect x="6" y="-6.5" width="12" height="13" rx="2.2" fill={dark} />
      <path d="M17 -5C27 -6 35 -12 42 -21V21C35 12 27 6 17 5Z" fill={metal} />
      <path d="M17 1C27 2 35 6 42 13V21C35 12 27 6 17 5Z" fill={dark} opacity=".35" />
      <ellipse cx="42" cy="0" rx="5.5" ry="21" fill={`color-mix(in srgb, ${metal} 30%, #000)`} stroke={`color-mix(in srgb, ${metal} 80%, #fff)`} strokeWidth="1.6" />
      <ellipse cx="43" cy="0" rx="2.3" ry="8" fill={dark} />
    </g>
  )
  return (
    <div className={className} style={{ display: "flex", alignItems: "flex-start", gap: ".3em", color, ...style }}>
      <style href="vnl-loa-phuong" precedence="default">{css}</style>
      <svg aria-hidden="true" viewBox="0 0 150 150" width={size} height={size} style={{ flex: "none", overflow: "visible" }} fill="none" strokeLinecap="round">
        <path d="M60 20Q28 42 -6 30M60 26Q30 52 -6 44" stroke="currentColor" strokeWidth="1" opacity=".45" />
        <rect x="57" y="12" width="6" height="140" rx="1.5" fill={dark} />
        <rect x="44" y="29.5" width="32" height="5" rx="1.5" fill={dark} />
        {/* Two horns back to back, tipped down at the street, so both ends of the alley hear it. */}
        <g transform="translate(56 32) scale(-1 1) rotate(7)">{horn}</g>
        <g transform="translate(64 32) rotate(7)">
          {horn}
          {["M53 -11Q58 0 53 11", "M61 -18Q69 0 61 18", "M69 -25Q80 0 69 25"].map((d, k) => (
            <path key={d} className="vnl-loa-phuong-ring" d={d} stroke="currentColor" strokeWidth="2.4" style={{ "--vnl-k": k } as CSSProperties} />
          ))}
        </g>
      </svg>
      <div aria-live={calm ? undefined : "polite"} style={{ position: "relative", flex: 1, minWidth: 0, minHeight: "2.7em", marginTop: `calc(${(size * 0.24).toFixed(1)}px - .68em)`, lineHeight: 1.35 }}>
        {calm ? lines.map((l, n) => <div key={n}>{l}</div>) : lines.length > 0 && (
          <div key={at} style={{ position: "relative" }}>
            <div className="vnl-loa-phuong-line">{lines[at]}</div>
            {Array.from({ length: echoes }, (_, k) => (
              <div key={k} aria-hidden="true" className="vnl-loa-phuong-echo" style={{ "--vnl-k": k + 1 } as CSSProperties}>{lines[at]}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
