// DenDo: a Vietnamese traffic light with its countdown of seconds beside it. It cycles red, green, amber for the durations you give, so it also works as a timer.
// From vnlogos Studio (https://vnlogos.com/studio/den-do/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

export type DenDoLight = "red" | "green" | "amber"
const ORDER: DenDoLight[] = ["red", "green", "amber"]
const COLORS: Record<DenDoLight, string> = { red: "#ff3b30", amber: "#ffb400", green: "#22d07a" }
const NAMES: Record<DenDoLight, string> = { red: "Đèn đỏ", amber: "Đèn vàng", green: "Đèn xanh" }

// Seven-segment digits on a 20 × 36 box: which segments each digit lights, and the shape of each segment.
const DIGITS = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"]
const SEGS: [string, string][] = [
  ["a", "3,0 17,0 14,4 6,4"], ["b", "20,2 20,15 18,17 16,15 16,6"], ["c", "20,21 20,34 16,30 16,21 18,19"], ["d", "6,32 14,32 17,36 3,36"],
  ["e", "0,21 2,19 4,21 4,30 0,34"], ["f", "0,2 4,6 4,15 2,17 0,15"], ["g", "5,16 15,16 17,18 15,20 5,20 3,18"],
]

export type DenDoProps = {
  /** Seconds of red. */
  red?: number
  /** Seconds of green. */
  green?: number
  /** Seconds of amber. */
  amber?: number
  /** The lamp it starts on. */
  start?: DenDoLight
  /** Set to false to hold the light where it is. */
  running?: boolean
  /** Called with the new lamp each time the light changes. */
  onChange?: (light: DenDoLight) => void
  /** Show the box that counts the seconds down. */
  countdown?: boolean
  /** Height in px. */
  height?: number
  /** Lamp colours, if the defaults do not suit. */
  colors?: Partial<Record<DenDoLight, string>>
  /** Colour of the housing. */
  housing?: string
  /** What a screen reader says instead of "Đèn đỏ, còn 12 giây". */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function DenDo({ red = 15, green = 12, amber = 3, start = "red", running = true, onChange, countdown = true, height = 170, colors, housing = "#17191b", ariaLabel, className, style }: DenDoProps) {
  const [now, setNow] = useState({ light: start, left: { red, green, amber }[start] })
  // Where the cycle stands, kept outside the timer so a pause picks up where it stopped.
  const pos = useRef({ light: start, ms: 0 })
  const cb = useRef(onChange)
  useEffect(() => { cb.current = onChange })
  useEffect(() => {
    const dur = { red, green, amber }
    pos.current = { light: start, ms: dur[start] * 1000 }
    setNow({ light: start, left: dur[start] })
  }, [red, green, amber, start])
  useEffect(() => {
    if (!running) return
    const dur = { red, green, amber }
    let { light } = pos.current, end = performance.now() + pos.current.ms
    const id = setInterval(() => {
      const t = performance.now()
      while (t >= end) { light = ORDER[(ORDER.indexOf(light) + 1) % 3]; end += Math.max(1, dur[light]) * 1000; cb.current?.(light) }
      pos.current = { light, ms: end - t }
      const left = Math.ceil((end - t) / 1000)
      setNow((p) => (p.light === light && p.left === left ? p : { light, left }))
    }, 200)
    return () => clearInterval(id)
  }, [red, green, amber, start, running])

  const tone = { ...COLORS, ...colors }
  const lit = tone[now.light], shown = Math.min(99, Math.max(0, now.left))
  const digit = (n: number, x: number) => (
    <g transform={`translate(${x} 38)`}>
      {SEGS.map(([k, pts]) => <polygon key={k} points={pts} fill={lit} opacity={DIGITS[n].includes(k) ? 1 : 0.07} />)}
    </g>
  )
  return (
    <svg className={className} role="timer" aria-label={ariaLabel ?? `${NAMES[now.light]}, còn ${now.left} giây`} viewBox={`0 0 ${countdown ? 132 : 56} 170`} height={height} style={{ display: "block", ...style }}>
      <rect x="23" y="130" width="10" height="40" fill={`color-mix(in srgb, ${housing} 78%, #888)`} />
      {countdown && <rect x="50" y="52" width="14" height="7" fill={`color-mix(in srgb, ${housing} 78%, #888)`} />}
      <rect x="4" y="4" width="48" height="130" rx="9" fill={housing} stroke="rgb(255 255 255 / .12)" />
      {ORDER.map((_, i) => {
        // Top to bottom the lamps are red, amber, green, though the cycle runs red, green, amber.
        const k = (["red", "amber", "green"] as const)[i], on = k === now.light, cy = 28 + i * 41
        return (
          <g key={k}>
            <circle cx="28" cy={cy} r="15" fill={on ? tone[k] : `color-mix(in srgb, ${tone[k]} 20%, #0c0c0c)`} style={on ? { filter: `drop-shadow(0 0 7px ${tone[k]})` } : undefined} />
            {on && <circle cx="23" cy={cy - 5} r="5" fill="#fff" opacity=".28" />}
            {/* The visor that keeps the sun off each lamp. */}
            <path d={`M9.5 ${cy - 2}A18.5 18.5 0 0 1 46.5 ${cy - 2}`} fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" opacity=".85" />
          </g>
        )
      })}
      {countdown && (
        <g>
          <rect x="62" y="28" width="66" height="56" rx="6" fill={housing} stroke="rgb(255 255 255 / .12)" />
          <g style={{ filter: `drop-shadow(0 0 3px ${lit})` }}>{digit(Math.floor(shown / 10), 70)}{digit(shown % 10, 100)}</g>
        </g>
      )}
    </svg>
  )
}
