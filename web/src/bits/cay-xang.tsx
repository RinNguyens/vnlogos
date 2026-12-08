// CayXang: the display of a petrol pump. The money and litre counters run up together at the unit price until the amount asked for, in seven-segment digits, after the all-eights test the pump shows when the nozzle is lifted.
// From vnlogos Studio (https://vnlogos.com/studio/cay-xang/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

// Which of the seven segments each digit lights: a is the top bar, then clockwise, g is the middle bar.
const LIT = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"]
/** The segments of a seven-segment display that light for a character, as letters a to g ("" for a blank). */
export const sevenSegment = (ch: string) => (/^\d$/.test(ch) ? LIT[Number(ch)] : "")

/** Đồng to a figure with dots between the thousands: 50000 becomes "50.000". */
export const dong = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")

// Each digit is drawn in a 10 × 18 box: bars with pointed ends and a hair of gap where they meet.
const T = 1.7, G = 0.32, L = 8 - 2 * G - T
const bar = (y: number) => `M${1 + G} ${y}l${T / 2} ${-T / 2}h${L}l${T / 2} ${T / 2}l${-T / 2} ${T / 2}h${-L}z`
const post = (x: number, y: number) => `M${x} ${y + G}l${T / 2} ${T / 2}v${L}l${-T / 2} ${T / 2}l${-T / 2} ${-T / 2}v${-L}z`
const SEGS: [string, string][] = [["a", bar(1)], ["b", post(9, 1)], ["c", post(9, 9)], ["d", bar(17)], ["e", post(1, 9)], ["f", post(1, 1)], ["g", bar(9)]]

type Cell = { ch: string; dot: boolean }
// A reading as display cells, right-aligned, the decimal point riding on the digit before it.
function cells(s: string, n: number): Cell[] {
  const out: Cell[] = []
  for (const c of s) {
    if (c === ".") { if (out.length) out[out.length - 1].dot = true }
    else out.push({ ch: c, dot: false })
  }
  while (out.length < n) out.unshift({ ch: " ", dot: false })
  return out.slice(-n)
}

function Digits({ text, n, size, ink, test }: { text: string; n: number; size: string; ink: string; test: boolean }) {
  // Unlit segments stay faintly visible, as they do on every LCD and behind every LED window.
  const off = `color-mix(in srgb, ${ink} 9%, transparent)`
  return (
    <span style={{ display: "flex", justifyContent: "flex-end", fontSize: size, lineHeight: 1, filter: `drop-shadow(0 0 .05em color-mix(in srgb, ${ink} 40%, transparent))` }}>
      {cells(test ? "8".repeat(n) : text, n).map((c, i) => {
        const on = sevenSegment(c.ch)
        return (
          <svg key={i} viewBox="0 0 12.4 18" style={{ width: "0.69em", height: "1em", overflow: "visible" }}>
            <g transform="skewX(-7) translate(2.2 0)">
              {SEGS.map(([k, d]) => <path key={k} d={d} fill={on.includes(k) ? ink : off} />)}
              <circle cx={11.2} cy={17.2} r={0.95} fill={c.dot || test ? ink : off} />
            </g>
          </svg>
        )
      })}
    </span>
  )
}

export type CayXangProps = {
  /** The amount asked for, in đồng. The pump stops when the money counter reaches it. */
  amount?: number
  /** Fill by volume instead: the litres to stop at. Wins over `amount`. */
  liters?: number
  /** Price per litre, in đồng. */
  price?: number
  /** Litres per second once the nozzle is fully open. */
  flow?: number
  /** The grade printed on the strip above the display. */
  fuel?: string
  /** Colour of the strip with the grade. */
  accent?: string
  /** Colour of the lit segments. */
  ink?: string
  /** Colour of the screen behind the segments. */
  screen?: string
  /** The widest it grows, in px. It shrinks with its container. */
  width?: number
  /** Called once the counters stop. */
  onDone?: () => void
  className?: string
  style?: CSSProperties
}

export function CayXang({ amount = 50000, liters, price = 21500, flow = 0.6, fuel = "XĂNG RON 95-III", accent = "#c8201a", ink = "#17200f", screen = "#c9d4a2", width = 300, onDone, className, style }: CayXangProps) {
  const ref = useRef<HTMLDivElement>(null)
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone })
  const target = Math.max(0, liters ?? amount / price)
  const [poured, setPoured] = useState(0)
  const [test, setTest] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setPoured(target); setTest(false); done.current?.(); return }
    setPoured(0)
    let raf = 0, last = 0, t = 0, x = 0, over = false
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now; t += dt
      // Half a second of eights, a moment of zeros, then the nozzle opens.
      setTest(t < 0.5)
      if (t > 0.9) {
        // It opens gently and slows over the last fifth of a litre, the way a preset pump creeps up to the figure.
        const k = Math.min(1, (t - 0.9) / 0.4) * Math.max(0.1, Math.min(1, (target - x) / 0.2))
        x = Math.min(target, x + flow * k * dt)
        setPoured(x)
        if (x >= target) { over = true; done.current?.(); return }
      }
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf); last = 0
      if (e.isIntersecting && !over) raf = requestAnimationFrame(frame)
    })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [target, flow])

  const money = Math.round(poured * price)
  const priceCells = Math.max(5, String(Math.round(price)).length)
  const label: CSSProperties = { display: "block", fontSize: "3.5cqw", fontWeight: 800, letterSpacing: ".04em", lineHeight: 1.15 }
  const unit: CSSProperties = { display: "block", fontSize: "2.8cqw", fontWeight: 600, opacity: 0.62 }
  const pane: CSSProperties = { padding: "1.6cqw 2.2cqw", borderRadius: "1.6cqw", background: `linear-gradient(170deg, color-mix(in srgb, ${screen} 86%, #fff), ${screen} 60%)`, boxShadow: "0 0 0 1.1cqw #1a1a1a, inset 0 1cqw 2cqw rgb(0 0 0 / .28)", position: "relative", overflow: "hidden" }
  const rows: [string, string, string, number, string][] = [
    ["THÀNH TIỀN", "đồng", String(money), 7, "10.2cqw"],
    ["SỐ LÍT", "lít", poured.toFixed(3), 6, "8.4cqw"],
    ["ĐƠN GIÁ", "đồng/lít", String(Math.round(price)), priceCells, "6.4cqw"],
  ]
  const end = liters === undefined ? amount : target * price
  return (
    <div ref={ref} className={className} role="img" aria-label={`${fuel}: ${target.toFixed(3).replace(".", ",")} lít, ${dong(end)} đồng, đơn giá ${dong(price)} đồng một lít`}
      style={{ width: "100%", maxWidth: width, containerType: "inline-size", fontFamily: "system-ui, sans-serif", ...style }}>
      <div style={{ padding: "4cqw", borderRadius: "5cqw", background: "linear-gradient(160deg, #f4f2ec, #dcd8cf 60%, #c9c4b9)", color: "#1c1b19", boxShadow: "inset 0 .5cqw 0 rgb(255 255 255 / .8), inset 0 -.8cqw 0 rgb(0 0 0 / .12), 0 4cqw 7cqw -4cqw rgb(0 0 0 / .55)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.6cqw 3cqw", marginBottom: "4.4cqw", borderRadius: "2cqw", background: accent, color: "#fff", fontSize: "4cqw", fontWeight: 800, letterSpacing: ".05em" }}>
          <span>{fuel}</span>
          <span aria-hidden="true" style={{ display: "flex", gap: "1.2cqw" }}>{[0, 1].map((i) => <span key={i} style={{ width: "2cqw", height: "2cqw", borderRadius: "50%", background: "rgb(255 255 255 / .85)" }} />)}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: "4.4cqw 4cqw", padding: "0 1.2cqw" }}>
          {rows.map(([name, u, text, n, size]) => (
            <div key={name} style={{ display: "contents" }}>
              <span><span style={label}>{name}</span><span style={unit}>{u}</span></span>
              <div style={pane}>
                <Digits text={text} n={n} size={size} ink={ink} test={test} />
                {/* The glass catches the light from the canopy above. */}
                <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgb(255 255 255 / .22), transparent 45%)" }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "4.6cqw", paddingTop: "2.4cqw", borderTop: "1px solid rgb(0 0 0 / .14)", display: "flex", justifyContent: "center", gap: "3cqw", fontSize: "2.9cqw", fontWeight: 800, letterSpacing: ".08em", color: "#b3231c" }}>
          <span>TẮT MÁY KHI ĐỔ XĂNG</span><span aria-hidden="true">·</span><span>KHÔNG HÚT THUỐC</span>
        </div>
      </div>
    </div>
  )
}
