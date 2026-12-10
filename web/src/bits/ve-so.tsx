// VeSo: a lottery ticket being checked (dò số). The ticket's digits are compared with the result one by one from the last digit, the matches light up, and the count of matching end digits is announced.
// From vnlogos Studio (https://vnlogos.com/studio/ve-so/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

/** How many digits at the end of the ticket match the end of the result: prizes are won on the last digits. */
export function tailMatch(ticket: string, result: string) {
  let n = 0
  while (n < ticket.length && n < result.length && ticket[ticket.length - 1 - n] === result[result.length - 1 - n]) n++
  return n
}

const css = `
.vnl-ve-so-cell { transition: background .2s, color .2s, opacity .25s, box-shadow .2s; }
.vnl-ve-so-cell[data-s="now"] { animation: vnl-ve-so-look .5s ease-in-out infinite alternate; }
.vnl-ve-so-cell[data-s="hit"] { animation: vnl-ve-so-hit .38s cubic-bezier(.2, .9, .3, 1.4); }
.vnl-ve-so-cell[data-s="miss"] { animation: vnl-ve-so-miss .3s ease-in-out; }
@keyframes vnl-ve-so-look { from { box-shadow: inset 0 0 0 2px var(--vnl-vs-ink); } to { box-shadow: inset 0 0 0 2px transparent; } }
@keyframes vnl-ve-so-hit { from { transform: scale(1.35); } to { transform: none; } }
@keyframes vnl-ve-so-miss { 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }
.vnl-ve-so-again { cursor: pointer; transition: background .15s; }
.vnl-ve-so-again:hover { background: color-mix(in srgb, currentColor 10%, transparent) !important; }
@media (prefers-reduced-motion: reduce) { .vnl-ve-so-cell { animation: none !important; transition: none; } }
`

export type VeSoProps = {
  /** The number on the ticket. */
  ticket: string
  /** The winning number it is checked against. A shorter one (the small prizes are two or three digits) is compared with the end of the ticket. */
  result: string
  /** Milliseconds spent on each digit. */
  speed?: number
  /** Printed at the top of the ticket. */
  title?: string
  /** The small line on the ticket: the draw, the price. */
  note?: string
  /** Label of the result row. */
  resultLabel?: string
  /** Width in px. */
  width?: number
  /** Colour of the ticket paper. */
  color?: string
  /** Colour of the print. */
  ink?: string
  /** Colour the matching digits light up in. */
  accent?: string
  /** The sentence shown at the end, from the number of matching end digits and whether the whole result matched. */
  verdict?: (matches: number, win: boolean) => string
  /** Label of the button that checks again. */
  againLabel?: string
  /** Start when it scrolls into view (default) or straight away. */
  inView?: boolean
  /** Called when the check ends. */
  onDone?: (matches: number, win: boolean) => void
  className?: string
  style?: CSSProperties
}

const say = (n: number, win: boolean) => (win ? `Trúng rồi! Trùng ${n} số cuối` : n > 0 ? `Trùng ${n} số cuối, chưa trúng` : "Không trùng số nào")

export function VeSo({ ticket, result, speed = 520, title = "VÉ SỐ", note = "Kỳ 05/12 · 10.000đ", resultLabel = "Kết quả", width = 300, color = "#f7cfd8", ink = "#7a1630", accent = "#f5b921", verdict = say, againLabel = "Dò lại", inView = true, onDone, className, style }: VeSoProps) {
  const root = useRef<HTMLDivElement>(null)
  // How many digits, counted from the right, have been looked at so far.
  const [seen, setSeen] = useState(0)
  const [run, setRun] = useState(0)
  const done = useRef(onDone)
  done.current = onDone
  const matches = tailMatch(ticket, result)
  const win = matches === result.length && matches > 0
  // The check stops at the first digit that differs, as a person's finger does.
  const steps = Math.min(result.length, ticket.length, matches + 1)
  const over = seen >= steps

  useEffect(() => {
    const el = root.current
    if (!el) return
    const end = () => done.current?.(matches, win)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setSeen(steps); end(); return }
    setSeen(0)
    let timer = 0, at = 0
    const start = () => { timer = window.setInterval(() => { at++; setSeen(at); if (at >= steps) { clearInterval(timer); end() } }, speed) }
    if (!inView) { start(); return () => clearInterval(timer) }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start() } }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [steps, matches, win, speed, inView, run])

  const cols = Math.max(ticket.length, 1)
  const cell = Math.min(46, (width - 36) / cols - 4)
  const state = (fromRight: number) => (fromRight >= Math.min(result.length, ticket.length) ? "off" : fromRight < seen ? (fromRight < matches ? "hit" : "miss") : fromRight === seen && !over ? "now" : "wait")
  const row = (digits: string, top: boolean) => (
    <span role="img" aria-label={`${top ? title : resultLabel} ${digits}`} style={{ display: "flex", justifyContent: "flex-end", gap: 4 }}>
      {[...digits].map((d, i) => {
        const s = state(digits.length - 1 - i)
        const lit = s === "hit"
        return (
          <span key={i} aria-hidden="true" className="vnl-ve-so-cell" data-s={s}
            style={{ display: "grid", placeItems: "center", width: cell, height: cell * 1.22, borderRadius: 5, font: `800 ${cell * 0.74}px/1 Georgia, "Times New Roman", serif`, fontVariantNumeric: "tabular-nums",
              background: lit ? accent : top ? "rgb(255 255 255 / .6)" : "transparent", color: lit ? "#3a2400" : "inherit", opacity: s === "miss" || (over && s !== "hit" && !top) ? 0.38 : 1,
              boxShadow: lit ? `0 0 0 1.5px color-mix(in srgb, ${accent} 60%, #7a4a00), 0 0 14px color-mix(in srgb, ${accent} 70%, transparent)` : top ? `inset 0 0 0 1px color-mix(in srgb, ${ink} 30%, transparent)` : undefined, textDecoration: s === "miss" && top ? "line-through" : undefined }}>{d}</span>
        )
      })}
    </span>
  )
  return (
    <div ref={root} className={className} style={{ "--vnl-vs-ink": ink, width, maxWidth: "100%", fontFamily: "system-ui, sans-serif", color: "inherit", textAlign: "left", ...style } as CSSProperties}>
      <style href="vnl-ve-so" precedence="default">{css}</style>
      {/* The ticket: thin coloured paper with a fine security pattern and the number printed large. */}
      <div style={{ position: "relative", padding: "10px 14px 14px", borderRadius: 6, color: ink, background: `repeating-radial-gradient(circle at 0 100%, #0000 0 7px, rgb(255 255 255 / .34) 7px 8px), repeating-radial-gradient(circle at 100% 0, #0000 0 7px, rgb(255 255 255 / .34) 7px 8px), ${color}`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${ink} 35%, transparent), inset 0 0 0 4px ${color}, inset 0 0 0 5px color-mix(in srgb, ${ink} 55%, transparent), 0 8px 18px -10px rgb(0 0 0 / .5)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
          <span style={{ font: `800 ${Math.max(13, width * 0.06)}px/1.2 Georgia, serif`, letterSpacing: ".12em" }}>{title}</span>
          <span style={{ fontSize: Math.max(10, width * 0.037), fontWeight: 600, opacity: 0.8, whiteSpace: "nowrap" }}>{note}</span>
        </div>
        {row(ticket, true)}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 14px 0" }}>
        <span style={{ fontSize: Math.max(10, width * 0.04), fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase", opacity: 0.6 }}>{resultLabel}</span>
        {row(result, false)}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 28, padding: "6px 14px 0", fontSize: Math.max(11, width * 0.045) }}>
        <output aria-live="polite" style={{ fontWeight: 700, color: over && win ? accent : "inherit", opacity: over ? 1 : 0, transition: "opacity .3s" }}>{over ? verdict(matches, win) : ""}</output>
        <button type="button" className="vnl-ve-so-again" onClick={() => setRun((r) => r + 1)} style={{ flex: "none", padding: "3px 10px", border: "1px solid color-mix(in srgb, currentColor 30%, transparent)", borderRadius: 999, background: "none", color: "inherit", fontFamily: "inherit", fontSize: ".85em", fontWeight: 600, lineHeight: 1.4 }}>{againLabel}</button>
      </div>
    </div>
  )
}
