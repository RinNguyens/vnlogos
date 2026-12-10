// BangGiaVang: the price board of a gold shop. Buy and sell prices in red seven-segment LED digits on black; when a price changes its digits flip over and an arrow shows which way it went.
// From vnlogos Studio (https://vnlogos.com/studio/bang-gia-vang/). MIT.
import { useState, type CSSProperties } from "react"

export type GoldRow = {
  /** The kind of gold, e.g. "Nhẫn tròn 9999". */
  label: string
  /** What the shop pays for it. */
  buy: number
  /** What the shop sells it for. */
  sell: number
}

/** Invented prices, in thousands of đồng per chỉ, to fill a board while you wire up real ones. */
export const SAMPLE_GOLD: GoldRow[] = [
  { label: "Vàng miếng 9999", buy: 8450, sell: 8620 },
  { label: "Nhẫn tròn 9999", buy: 8390, sell: 8540 },
  { label: "Vàng 24K", buy: 8310, sell: 8510 },
  { label: "Vàng 18K", buy: 6120, sell: 6420 },
  { label: "Vàng 14K", buy: 4680, sell: 4980 },
]

/** 8450 → "8.450": thousands split with dots, the Vietnamese way. */
export const formatPrice = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")

// Which of the seven segments (a top, b top right, c bottom right, d bottom, e bottom left, f top left, g middle) each character lights.
const SEG: Partial<Record<string, string>> = { "0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg", "5": "acdfg", "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg", "-": "g" }
const H = (y: number) => `1.6,${y} 2.6,${y - 1} 9.4,${y - 1} 10.4,${y} 9.4,${y + 1} 2.6,${y + 1}`
const V = (x: number, y0: number, y1: number) => `${x},${y0 + 0.6} ${x + 1},${y0 + 1.6} ${x + 1},${y1 - 1.6} ${x},${y1 - 0.6} ${x - 1},${y1 - 1.6} ${x - 1},${y0 + 1.6}`
const SHAPES: [string, string][] = [["a", H(1)], ["b", V(11, 1, 10)], ["c", V(11, 10, 19)], ["d", H(19)], ["e", V(1, 10, 19)], ["f", V(1, 1, 10)], ["g", H(10)]]

const css = `
.vnl-bang-gia-vang-flip svg { animation: vnl-bang-gia-vang-flip .55s cubic-bezier(.3, .7, .4, 1) both; }
.vnl-bang-gia-vang-arrow { animation: vnl-bang-gia-vang-blink .5s steps(1) 5; }
@keyframes vnl-bang-gia-vang-flip { 0% { transform: perspective(60px) rotateX(-90deg); opacity: .2; } 55% { transform: perspective(60px) rotateX(16deg); opacity: 1; } 100% { transform: none; } }
@keyframes vnl-bang-gia-vang-blink { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .vnl-bang-gia-vang-flip svg, .vnl-bang-gia-vang-arrow { animation: none; } }
`

function Digit({ ch, dp, led, delay }: { ch: string; dp: boolean; led: string; delay: number }) {
  const lit = SEG[ch] ?? ""
  return (
    <svg viewBox="0 0 16 20" aria-hidden="true" style={{ display: "block", animationDelay: `${delay}ms`, height: "var(--vnl-d)", width: "calc(var(--vnl-d) * .8)", filter: `drop-shadow(0 0 2px color-mix(in srgb, ${led} 70%, transparent))` }}>
      {/* LED digits lean a little; unlit segments still show faintly through the dark glass. */}
      <g transform="translate(2.4 0) skewX(-7)" fill={led}>
        {SHAPES.map(([k, p]) => <polygon key={k} points={p} opacity={lit.includes(k) ? 1 : 0.09} />)}
        <circle cx={13.4} cy={19} r={1.05} opacity={dp ? 1 : 0.09} />
      </g>
    </svg>
  )
}

// The digits of a price, padded on the left with dark digits so a column lines up, the dots riding on the digit before.
function cells(n: number, len: number) {
  const out: { ch: string; dp: boolean }[] = []
  for (const c of formatPrice(n)) { const last = out.at(-1); if (c === "." && last) last.dp = true; else out.push({ ch: c, dp: false }) }
  while (out.length < len) out.unshift({ ch: " ", dp: false })
  return out
}
const width = (n: number) => String(Math.round(Math.abs(n))).length

type Mark = { dir: 1 | -1; n: number }

export type BangGiaVangProps = {
  /** One row per kind of gold. Change a price and its digits flip. */
  rows: GoldRow[]
  /** The heading across the top. */
  title?: string
  /** Headings of the three columns. */
  heads?: [string, string, string]
  /** The line under the table saying what the numbers are in. */
  unit?: string
  /** When the prices were last set, shown under the title. */
  updated?: string
  /** Colour of the LED digits. */
  led?: string
  /** Colour of the title and the headings. */
  gold?: string
  /** Colour of the arrow when a price goes up. */
  up?: string
  /** Colour of the arrow when a price goes down. */
  down?: string
  /** Tallest a digit gets, in px. Digits shrink with the board's width. */
  digit?: number
  className?: string
  style?: CSSProperties
}

export function BangGiaVang({ rows, title = "BẢNG GIÁ VÀNG", heads = ["Loại vàng", "Mua vào", "Bán ra"], unit = "Đơn vị: nghìn đồng/chỉ", updated, led = "#ff3326", gold = "#f4c344", up = "#35d46a", down = "#ff6a3d", digit = 30, className, style }: BangGiaVangProps) {
  // Compare with the rows of the last render to find what moved, and which way.
  const [seen, setSeen] = useState(rows)
  const [marks, setMarks] = useState<Partial<Record<string, Mark>>>({})
  if (rows !== seen) {
    const next = { ...marks }
    for (const r of rows) {
      const old = seen.find((o) => o.label === r.label)
      for (const k of ["buy", "sell"] as const) {
        if (old && old[k] !== r[k]) next[`${r.label}:${k}`] = { dir: r[k] > old[k] ? 1 : -1, n: (marks[`${r.label}:${k}`]?.n ?? 0) + 1 }
      }
    }
    setSeen(rows); setMarks(next)
  }
  const len = { buy: Math.max(1, ...rows.map((r) => width(r.buy))), sell: Math.max(1, ...rows.map((r) => width(r.sell))) }
  const head: CSSProperties = { color: gold, fontWeight: 700, fontSize: "clamp(9px, 2.8cqw, 14px)", letterSpacing: ".1em", textTransform: "uppercase", padding: "0 0 .5em", whiteSpace: "nowrap" }
  const hide: CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }

  const price = (r: GoldRow, k: "buy" | "sell") => {
    const m = marks[`${r.label}:${k}`]
    return (
      <td style={{ padding: ".45em 0 .45em .8em", textAlign: "right" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "calc(var(--vnl-d) * .12)" }}>
          <svg key={m?.n} viewBox="0 0 10 10" aria-hidden="true" className={m ? "vnl-bang-gia-vang-arrow" : undefined} style={{ width: "calc(var(--vnl-d) * .42)", visibility: m ? "visible" : "hidden" }}>
            <path d={m?.dir === -1 ? "M1 2.5H9L5 8.5Z" : "M1 7.5H9L5 1.5Z"} fill={m?.dir === -1 ? down : up} />
          </svg>
          <span key={m?.n ?? 0} className={m ? "vnl-bang-gia-vang-flip" : undefined} style={{ display: "inline-flex" }}>
            {cells(r[k], len[k]).map((c, i) => <Digit key={i} ch={c.ch} dp={c.dp} led={led} delay={i * 45} />)}
          </span>
          <span style={hide}>{formatPrice(r[k])}{m ? (m.dir === 1 ? ", tăng" : ", giảm") : ""}</span>
        </span>
      </td>
    )
  }

  return (
    <div className={className} style={{ containerType: "inline-size", border: "6px solid #4a2c16", borderRadius: 6, boxShadow: `inset 0 0 0 1.5px color-mix(in srgb, ${gold} 55%, #000), 0 10px 24px -12px rgb(0 0 0 / .7)`, background: "radial-gradient(rgb(255 255 255 / .04) .6px, transparent .9px) 0 0 / 4px 4px, #0b0a09", color: "#f3ead2", fontFamily: "system-ui, sans-serif", ...style }}>
      <style href="vnl-bang-gia-vang" precedence="default">{css}</style>
      <div style={{ "--vnl-d": `clamp(12px, 5.6cqw, ${digit}px)`, padding: "clamp(8px, 3.5cqw, 22px)" } as CSSProperties}>
        <div style={{ textAlign: "center", color: gold, fontWeight: 800, fontSize: "clamp(13px, 5.4cqw, 28px)", letterSpacing: ".14em", lineHeight: 1.1, textShadow: `0 0 10px color-mix(in srgb, ${gold} 45%, transparent)` }}>{title}</div>
        {updated && <div style={{ textAlign: "center", fontSize: "clamp(9px, 2.6cqw, 13px)", opacity: 0.6, marginTop: ".3em" }}>{updated}</div>}
        <table aria-label={title} style={{ width: "100%", borderCollapse: "collapse", marginTop: "clamp(6px, 2.6cqw, 16px)" }}>
          <thead>
            <tr>
              <th scope="col" style={{ ...head, textAlign: "left" }}>{heads[0]}</th>
              <th scope="col" style={{ ...head, textAlign: "right" }}>{heads[1]}</th>
              <th scope="col" style={{ ...head, textAlign: "right" }}>{heads[2]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} style={{ borderTop: "1px solid rgb(255 255 255 / .09)" }}>
                <th scope="row" style={{ textAlign: "left", fontWeight: 700, fontSize: "clamp(10px, 3.4cqw, 18px)", textTransform: "uppercase", letterSpacing: ".02em", lineHeight: 1.2 }}>{r.label}</th>
                {price(r, "buy")}
                {price(r, "sell")}
              </tr>
            ))}
          </tbody>
        </table>
        {unit && <div style={{ fontSize: "clamp(9px, 2.4cqw, 12px)", opacity: 0.55, marginTop: ".6em", textAlign: "right" }}>{unit}</div>}
      </div>
    </div>
  )
}
