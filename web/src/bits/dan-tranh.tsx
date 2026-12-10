// DanTranh: a list set as the strings of a đàn tranh. Each item lies on a string with its own bridge, and hovering or focusing it plucks the string into a standing wave that dies away.
// From vnlogos Studio (https://vnlogos.com/studio/dan-tranh/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type DanTranhItem = {
  /** What is written on the string. */
  label: ReactNode
  /** Makes the item a link. */
  href?: string
  /** Called when the item is chosen. */
  onSelect?: () => void
}

export type DanTranhProps = {
  /** The items, one per string, from the top. */
  items: DanTranhItem[]
  /** Height of one row in px. */
  row?: number
  /** Colour of the strings. Defaults to the text colour. */
  color?: string
  /** Colour of the bridges. */
  bridge?: string
  /** How far a plucked string swings, in px. */
  swing?: number
  /** Run a finger down all the strings once when the list scrolls into view. */
  strum?: boolean
  className?: string
  style?: CSSProperties
}

const SEG = 36, MID = 9, LIFE = 1.5

// Where the bridge of string i stands, in percent of the width: they step across the soundboard in a diagonal, like a flight of swallows.
const bridgeAt = (i: number, n: number) => 52 + (n > 1 ? i / (n - 1) : 0.5) * 38

/** The path of a string in a 100-wide box: a standing wave of `loops` loops from the left end to the bridge, then straight on. */
export function stringPath(bridge: number, loops: number, amp: number) {
  let d = `M0 ${MID}`
  if (amp !== 0) for (let s = 1; s < SEG; s++) d += `L${((s / SEG) * bridge).toFixed(2)} ${(MID + amp * Math.sin((Math.PI * loops * s) / SEG)).toFixed(2)}`
  return `${d}L${bridge.toFixed(2)} ${MID}L100 ${MID}`
}

// The lens a fast string leaves in the eye: both extremes at once, as one closed shape.
function lens(bridge: number, loops: number, amp: number) {
  let up = "", down = ""
  for (let s = 1; s < SEG; s++) {
    const x = ((s / SEG) * bridge).toFixed(2), dy = amp * Math.sin((Math.PI * loops * s) / SEG)
    up += `L${x} ${(MID + dy).toFixed(2)}`
    down = `L${x} ${(MID - dy).toFixed(2)}${down}`
  }
  return `M0 ${MID}${up}L${bridge.toFixed(2)} ${MID}${down}Z`
}

export function DanTranh({ items, row = 40, color = "currentColor", bridge = "#d9b26a", swing = 5, strum = true, className, style }: DanTranhProps) {
  const root = useRef<HTMLUListElement>(null)
  const pluck = useRef<(i: number, delay?: number) => void>(() => {})
  const n = items.length

  useEffect(() => {
    const el = root.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lines = [...el.querySelectorAll<SVGPathElement>("[data-line]")]
    const blurs = [...el.querySelectorAll<SVGPathElement>("[data-blur]")]
    const born = lines.map(() => -1)
    let raf = 0
    // One loop for all the strings; it runs only while something is still ringing.
    const frame = (now: number) => {
      let alive = false as boolean
      lines.forEach((line, i) => {
        if (born[i] < 0) return
        const e = (now - born[i]) / 1000, b = bridgeAt(i, n), loops = 2 + (i % 3)
        if (e < 0) { alive = true; return }
        const env = e > LIFE ? 0 : swing * Math.exp(-e * 3)
        line.setAttribute("d", stringPath(b, loops, env * Math.cos(e * (46 + i * 5))))
        blurs[i].setAttribute("d", env < 0.3 ? "" : lens(b, loops, env))
        if (e > LIFE) born[i] = -1; else alive = true
      })
      raf = alive ? requestAnimationFrame(frame) : 0
    }
    pluck.current = (i, delay = 0) => {
      if (i >= born.length) return
      born[i] = performance.now() + delay
      if (!raf) raf = requestAnimationFrame(frame)
    }
    let io: IntersectionObserver | undefined
    if (strum) {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { lines.forEach((_, i) => pluck.current(i, 250 + i * 85)); io?.disconnect() } }, { threshold: 0.5 })
      io.observe(el)
    }
    return () => { cancelAnimationFrame(raf); io?.disconnect(); pluck.current = () => {} }
  }, [n, swing, strum])

  const hit: CSSProperties = { position: "relative", display: "block", width: "100%", height: row, padding: `0 4px ${MID + 2}px`, border: 0, background: "none", color: "inherit", font: "inherit", lineHeight: `${row - MID - 2}px`, textAlign: "left", textDecoration: "none", cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", boxSizing: "border-box" }
  return (
    <ul ref={root} className={className} style={{ listStyle: "none", margin: 0, padding: 0, color, ...style }}>
      {items.map((it, i) => {
        const b = bridgeAt(i, n), on = () => pluck.current(i)
        return (
          <li key={i} style={{ position: "relative" }}>
            {it.href !== undefined
              ? <a href={it.href} onClick={it.onSelect} onPointerEnter={on} onFocus={on} style={hit}>{it.label}</a>
              : <button type="button" onClick={it.onSelect} onPointerEnter={on} onFocus={on} style={hit}>{it.label}</button>}
            {/* The string: stretched to the row's width, so x is in percent and y in px. Thicker for the low strings at the top. */}
            <svg aria-hidden="true" viewBox={`0 0 100 ${MID * 2}`} preserveAspectRatio="none" width="100%" height={MID * 2} style={{ position: "absolute", left: 0, bottom: 0, display: "block", overflow: "visible", pointerEvents: "none" }}>
              <path data-blur="" fill="currentColor" opacity={0.14} />
              <path data-line="" d={stringPath(b, 1, 0)} fill="none" stroke="currentColor" strokeWidth={Math.max(0.7, 1.7 - (i / Math.max(1, n - 1)) * 0.9)} vectorEffect="non-scaling-stroke" />
            </svg>
            {/* The bridge (con nhạn): a small wooden A the string rides over. */}
            <svg aria-hidden="true" viewBox="0 0 12 12" width={12} height={12} style={{ position: "absolute", left: `calc(${b}% - 6px)`, bottom: -2, pointerEvents: "none" }}>
              <path d="M6 0.5 11 11.5H8.4L6 6 3.6 11.5H1Z" fill={bridge} />
            </svg>
          </li>
        )
      })}
    </ul>
  )
}
