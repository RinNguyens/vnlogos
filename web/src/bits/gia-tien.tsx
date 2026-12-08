// GiaTien: a price that switches between the shorthand of a shop sign or a chat ("25k", "1tr2") and the full figure ("25.000 ₫", "1.200.000 ₫"), the digits rolling into place.
// From vnlogos Studio (https://vnlogos.com/studio/gia-tien/). MIT.
import { useEffect, useState, type CSSProperties } from "react"

const dots = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")

/** A price in đồng, written in full ("1.200.000 ₫") or the street way ("1tr2"). The shorthand keeps three digits after the unit at most, so 1.234.567 becomes "1tr235". */
export function formatGia(value: number, style: "short" | "full" = "short", symbol = "₫") {
  const v = Math.round(Math.abs(value)), sign = value < 0 ? "-" : ""
  if (style === "full") return `${sign}${dots(v)}\u00a0${symbol}`
  // The biggest unit that fits, then what is left as the digits after it with the trailing zeros dropped: 25.500 is 25k5, 1.250.000 is 1tr25.
  for (const [unit, word] of [[1e9, "tỷ"], [1e6, "tr"], [1e3, "k"]] as const) {
    if (v < unit) continue
    let whole = Math.floor(v / unit), rest = Math.round(((v % unit) / unit) * 1000)
    if (rest === 1000) { whole += 1; rest = 0 }
    return `${sign}${whole}${word}${rest ? String(rest).padStart(3, "0").replace(/0+$/, "") : ""}`
  }
  return `${sign}${v}đ`
}

const css = `
.vnl-gia-tien-slot { display: inline-block; position: relative; overflow: hidden; height: 1.2em; line-height: 1.2em; vertical-align: bottom; white-space: pre; }
.vnl-gia-tien-roll { display: block; animation: vnl-gia-tien-roll .75s cubic-bezier(.18, .85, .25, 1.06) var(--vnl-gia-tien-d) both; }
.vnl-gia-tien-pop { display: block; animation: vnl-gia-tien-pop .45s cubic-bezier(.2, .8, .3, 1) var(--vnl-gia-tien-d) both; }
.vnl-gia-tien-grow { animation: vnl-gia-tien-grow .5s ease-out var(--vnl-gia-tien-d) both; }
.vnl-gia-tien-gone { animation: vnl-gia-tien-gone .38s ease-in both; }
@keyframes vnl-gia-tien-roll { from { transform: translateY(var(--vnl-gia-tien-from)); } }
@keyframes vnl-gia-tien-pop { from { transform: translateY(80%); opacity: 0; } }
@keyframes vnl-gia-tien-grow { from { max-width: 0; } to { max-width: 1.3em; } }
@keyframes vnl-gia-tien-gone { from { max-width: 1.3em; } to { max-width: 0; opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .vnl-gia-tien-roll, .vnl-gia-tien-pop, .vnl-gia-tien-grow { animation: none; }
  .vnl-gia-tien-gone { display: none; }
}
`
const isDigit = (c: string | undefined) => c !== undefined && c >= "0" && c <= "9"
const DIGITS = "0123456789".split("")

export type GiaTienProps = {
  /** The price in đồng. */
  value: number
  /** Hold one form. Leave it out and the price alternates between the two. */
  mode?: "short" | "full"
  /** Milliseconds each form stays before switching. */
  interval?: number
  /** The currency sign after the full figure: "₫", "đ" or "VNĐ". */
  symbol?: string
  /** Colour of the units and the currency sign. Defaults to the text colour, a little faded. */
  unitColor?: string
  className?: string
  style?: CSSProperties
}

export function GiaTien({ value, mode, interval = 2600, symbol = "₫", unitColor, className, style }: GiaTienProps) {
  const [own, setOwn] = useState<"short" | "full">("short")
  useEffect(() => {
    if (mode) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOwn("full"); return }
    if (interval <= 0) return
    const id = setInterval(() => setOwn((m) => (m === "short" ? "full" : "short")), interval)
    return () => clearInterval(id)
  }, [mode, interval])
  const text = formatGia(value, mode ?? own, symbol)
  // What was shown before, so each slot knows what it is rolling from. It starts empty, so the price rolls in once on arrival.
  const [view, setView] = useState({ text, prev: "" })
  if (view.text !== text) setView({ text, prev: view.text })
  const prev = [...view.prev]
  const unit: CSSProperties = unitColor ? { color: unitColor } : { opacity: 0.68 }

  const slots = [...text].map((ch, i) => {
    const old = i < prev.length ? prev[i] : undefined
    const d = { "--vnl-gia-tien-d": `${i * 45}ms` } as CSSProperties
    const look = isDigit(ch) || ch === "." || ch === "-" ? undefined : unit
    if (old === ch) return <span key={`${i}${ch}${ch}`} className="vnl-gia-tien-slot" style={look}>{ch}</span>
    const cls = `vnl-gia-tien-slot${old === undefined ? " vnl-gia-tien-grow" : ""}`
    if (!isDigit(ch)) return <span key={`${i}${ch}${old ?? ""}`} className={cls} style={{ ...d, ...look }}><span className="vnl-gia-tien-pop" style={d}>{ch}</span></span>
    // A digit is a strip of 0 to 9 in a window one line high. It rolls from the digit that was there, or from zero.
    const n = Number(ch), from = isDigit(old) ? Number(old) : n === 0 ? 9 : 0
    return (
      <span key={`${i}${ch}${old ?? ""}`} className={cls} style={d}>
        <span className="vnl-gia-tien-roll" style={{ ...d, transform: `translateY(${-n * 10}%)`, "--vnl-gia-tien-from": `${-from * 10}%` } as CSSProperties}>
          {DIGITS.map((x) => <span key={x} style={{ display: "block" }}>{x}</span>)}
        </span>
      </span>
    )
  })
  // Slots the shorter form no longer needs fold away instead of vanishing.
  for (let i = text.length; i < prev.length; i++) slots.push(<span key={`g${i}${prev[i]}${text}`} className="vnl-gia-tien-slot vnl-gia-tien-gone">{prev[i]}</span>)

  return (
    <span className={className} style={{ position: "relative", display: "inline-flex", alignItems: "flex-end", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", ...style }}>
      <style href="vnl-gia-tien" precedence="default">{css}</style>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{formatGia(value, "full", "đồng")}</span>
      <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "flex-end" }}>{slots}</span>
    </span>
  )
}
