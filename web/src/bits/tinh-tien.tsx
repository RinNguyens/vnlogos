// TinhTien: the hand-written bill. The lines are written one by one, a rule is drawn under them, the total appears and gets circled.
// From vnlogos Studio (https://vnlogos.com/studio/tinh-tien/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

export type TinhTienItem = {
  name: string
  /** Price of one, in đồng. */
  price: number
  /** How many. Defaults to 1. */
  qty?: number
}

/** The sum of a bill in đồng. */
export const tongTien = (items: TinhTienItem[]) => items.reduce((a, it) => a + it.price * (it.qty ?? 1), 0)
/** 385000 as "385.000", the way it is written in Vietnam. */
export const dong = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")

// Writing is a wipe from the left at a steady pace. Nothing shows until the bill is on screen, then
// every line waits its turn (--dl). Reduced motion shows the finished bill. The ring's dash gap is
// longer than the ring itself, so no stub of it shows before it is drawn.
const css = `
.vnl-tinhtien [data-w] { clip-path: inset(-30% 100% -30% 0); }
.vnl-tinhtien[data-on] [data-w] { animation: vnl-tinhtien-write var(--t) linear var(--dl) both; }
.vnl-tinhtien-o { stroke-dasharray: 1 2; stroke-dashoffset: 1; }
.vnl-tinhtien[data-on] .vnl-tinhtien-o { animation: vnl-tinhtien-draw var(--t) ease-out var(--dl) both; }
@keyframes vnl-tinhtien-write { from { clip-path: inset(-30% 100% -30% 0); } to { clip-path: inset(-30% -6% -30% 0); } }
@keyframes vnl-tinhtien-draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .vnl-tinhtien [data-w], .vnl-tinhtien[data-on] [data-w] { clip-path: none; animation: none; }
  .vnl-tinhtien-o, .vnl-tinhtien[data-on] .vnl-tinhtien-o { stroke-dashoffset: 0; animation: none; }
}
`

const SAMPLE: TinhTienItem[] = [
  { name: "Lẩu thái", price: 250000 },
  { name: "Mực nướng", price: 120000 },
  { name: "Bia", price: 15000, qty: 6 },
  { name: "Khăn lạnh", price: 2000, qty: 4 },
]

export type TinhTienProps = {
  /** The lines of the bill. */
  items?: TinhTienItem[]
  /** Written at the top: the table, the date, a name. */
  title?: string
  /** The word before the total. */
  totalLabel?: string
  /** Written after the total. */
  unit?: string
  /** Width in px. It never grows wider than its container. */
  width?: number
  /** 1 is an unhurried hand; 2 writes twice as fast. */
  speed?: number
  /** Colour of the pen. */
  ink?: string
  /** Colour of the ring around the total. */
  accent?: string
  /** Colour of the sheet. */
  paper?: string
  /** Font stack for the handwriting. */
  font?: string
  /** Start writing when it scrolls into view (default) or straight away. */
  inView?: boolean
  /** Called when the total has been circled. */
  onDone?: (total: number) => void
  className?: string
  style?: CSSProperties
}

export function TinhTien({ items = SAMPLE, title = "Bàn 3", totalLabel = "Tổng", unit = "đ", width = 240, speed = 1, ink = "#1d3a8f", accent = "#c7241b", paper = "#fdfbf2", font = `"Segoe Print", "Comic Sans MS", "Noteworthy", "Chalkboard SE", cursive`, inView = true, onDone, className, style }: TinhTienProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !inView) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [inView])
  const total = tongTien(items)
  // With reduced motion nothing animates, so the ring never reports its end: report it as soon as the bill shows.
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone })
  useEffect(() => {
    if (on && matchMedia("(prefers-reduced-motion: reduce)").matches) done.current?.(total)
  }, [on, total])
  const fs = Math.max(11, width * 0.066), row = fs * 1.95
  // One beat per line, then the rule, the total and the ring.
  const beat = 0.5 / Math.max(0.1, speed), n = items.length
  const at = (k: number, long = 1) => ({ "--dl": `${(k * beat).toFixed(2)}s`, "--t": `${(beat * 0.8 * long).toFixed(2)}s` }) as CSSProperties
  // A new bill is a new sheet: changing the lines starts the writing again.
  const sheet = items.map((it) => `${it.name}|${it.qty ?? 1}|${it.price}`).join("/")
  // The rows sit on the printed lines of the sheet, which are there before anything is written.
  const line: CSSProperties = { display: "flex", alignItems: "flex-end", gap: fs * 0.5, height: row, paddingBottom: fs * 0.22, boxSizing: "border-box" }
  const ruled = `linear-gradient(transparent ${(row - 1).toFixed(1)}px, rgb(70 120 200 / .28) 0) 0 ${(fs * 0.7).toFixed(1)}px / 100% ${row.toFixed(1)}px repeat-y`
  return (
    <div ref={ref} key={sheet} className={`vnl-tinhtien${className ? ` ${className}` : ""}`} data-on={on || undefined} role="group" aria-label={`${title}. ${totalLabel} ${dong(total)}${unit}`}
      style={{ position: "relative", width, maxWidth: "100%", boxSizing: "border-box", padding: `${fs * 0.7}px ${fs}px ${fs * 1.5}px ${fs * 2.1}px`, background: `${ruled}, ${paper}`, color: ink, fontFamily: font, fontSize: fs, lineHeight: 1.1, transform: "rotate(-1.2deg)", boxShadow: "0 1px 2px rgb(0 0 0 / .2), 0 10px 20px -12px rgb(0 0 0 / .5)", ...style }}>
      <style href="vnl-tinh-tien" precedence="default">{css}</style>
      {/* The pink margin line of a school notebook: bills get written on whatever paper is at hand. */}
      <span aria-hidden="true" style={{ position: "absolute", left: fs * 1.45, top: 0, bottom: 0, width: 1, background: "rgb(220 80 90 / .45)" }} />
      <div style={line}><span data-w="" style={{ ...at(0), fontWeight: 700, textDecoration: "underline", textUnderlineOffset: ".2em" }}>{title}</span></div>
      {items.map((it, i) => (
        <div key={i} style={line}>
          <div data-w="" style={{ ...at(i + 1), display: "flex", gap: fs * 0.5, flex: 1, minWidth: 0 }}>
            <span style={{ flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.name}{(it.qty ?? 1) > 1 && <span style={{ opacity: 0.75 }}> ×{it.qty}</span>}</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{dong(it.price * (it.qty ?? 1))}</span>
          </div>
        </div>
      ))}
      <div aria-hidden="true" data-w="" style={{ ...at(n + 1, 0.6), height: 0, marginTop: fs * 0.5, borderTop: `${Math.max(1.5, fs * 0.11)}px solid currentColor`, borderRadius: 2, transform: "rotate(-.6deg)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: fs * 0.75, fontWeight: 700 }}>
        <span data-w="" style={at(n + 1.8)}>{totalLabel}</span>
        <span style={{ position: "relative", fontSize: "1.3em" }}>
          <span data-w="" style={{ ...at(n + 2.2), display: "inline-block", fontVariantNumeric: "tabular-nums" }}>{dong(total)}{unit}</span>
          {/* Drawn the way a hand does it: one fast loop that overshoots where it began. */}
          <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" style={{ position: "absolute", left: "-14%", top: "-32%", width: "128%", height: "164%", overflow: "visible", pointerEvents: "none" }}>
            <path className="vnl-tinhtien-o" pathLength={1} d="M16 13C34 2 78 2 92 14S84 37 48 37 2 30 8 17 40 3 70 7" fill="none" stroke={accent} strokeWidth={Math.max(1.5, fs * 0.11)} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={at(n + 3.4, 1.2)} onAnimationEnd={() => onDone?.(total)} />
          </svg>
        </span>
      </div>
    </div>
  )
}
