// GioCanh: a dial of the twelve traditional double-hours, from Tý (23:00 to 1:00) round to Hợi. A hand shows where the day has got to, the current hour is lit and named underneath, and the five night watches (canh) are marked on the rim.
// From vnlogos Studio (https://vnlogos.com/studio/gio-canh/). MIT.
import { useEffect, useState, type CSSProperties } from "react"

const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
// The night was kept in five watches, from Tuất (19:00) to Dần (5:00).
const CANH = ["ba", "tư", "năm", "", "", "", "", "", "", "", "một", "hai"]

export type DoubleHour = { index: number; name: string; from: number; to: number; canh: string }
/** The double-hour a time falls in: index 0 is Tý (23:00 to 1:00), 11 is Hợi (21:00 to 23:00). `canh` is the night watch, or "" by day. */
export function gioCanh(date: Date): DoubleHour {
  const index = Math.floor(((date.getHours() + 1) % 24) / 2)
  return { index, name: CHI[index], from: (index * 2 + 23) % 24, to: index * 2 + 1, canh: CANH[index] && `canh ${CANH[index]}` }
}

// A point on the dial: midnight is at the top and the day runs clockwise, 15° to the hour.
const at = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return `${(Math.sin(a) * r).toFixed(2)} ${(-Math.cos(a) * r).toFixed(2)}` }
const wedge = (a0: number, a1: number, r0: number, r1: number) => `M${at(a0, r1)}A${r1} ${r1} 0 0 1 ${at(a1, r1)}L${at(a1, r0)}A${r0} ${r0} 0 0 0 ${at(a0, r0)}Z`
const two = (n: number) => String(n).padStart(2, "0")

export type GioCanhProps = {
  /** Show this moment instead of the clock on the wall. */
  date?: Date
  /** Diameter of the dial in px. */
  size?: number
  /** Colour of the current hour and of the hand. */
  accent?: string
  /** Colour of the lines and the names. Defaults to the text colour. */
  color?: string
  /** Show the name of the hour and its span under the dial. */
  caption?: boolean
  className?: string
  style?: CSSProperties
}

export function GioCanh({ date, size = 260, accent = "#c0261c", color = "currentColor", caption = true, className, style }: GioCanhProps) {
  // The time is only known in the browser: until then the dial is drawn without a hand.
  const [now, setNow] = useState<Date | null>(date ?? null)
  const fixed = date?.getTime()
  useEffect(() => {
    if (fixed !== undefined) { setNow(new Date(fixed)); return }
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 5000)
    return () => clearInterval(id)
  }, [fixed])

  const cur = now && gioCanh(now)
  const hours = now ? now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600 : 0
  return (
    <div className={className} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: size * 0.035, color, fontFamily: "system-ui, sans-serif", ...style }}>
      <svg width={size} height={size} viewBox="-100 -100 200 200" role="img" style={{ display: "block", overflow: "visible" }}
        aria-label={cur ? `Giờ ${cur.name}, ${two(cur.from)}:00 đến ${two(cur.to)}:00. Bây giờ là ${two(now.getHours())}:${two(now.getMinutes())}.` : "Mười hai giờ canh"}>
        {/* The band of the five night watches, outside the names. */}
        <path d={`M${at(285, 97)}A97 97 0 0 1 ${at(75, 97)}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
        {CHI.map((name, i) => {
          const on = cur?.index === i, mid = i * 30
          return (
            <g key={name}>
              <path d={wedge(mid - 14.2, mid + 14.2, 59, 92)} fill={on ? accent : "currentColor"} fillOpacity={on ? 1 : i % 2 ? 0.07 : 0.13} style={{ transition: "fill .6s, fill-opacity .6s" }} />
              <text x={at(mid, 75.5).split(" ")[0]} y={at(mid, 75.5).split(" ")[1]} dy="0.36em" textAnchor="middle" fontSize="11.5" fontWeight={on ? 800 : 600} fill={on ? "#fff" : "currentColor"} fillOpacity={on ? 1 : 0.85}>{name}</text>
              {/* The clock hour each one starts at, on the line between two wedges. */}
              <text x={at(mid - 15, 50).split(" ")[0]} y={at(mid - 15, 50).split(" ")[1]} dy="0.36em" textAnchor="middle" fontSize="7" fill="currentColor" fillOpacity="0.5" style={{ fontVariantNumeric: "tabular-nums" }}>{(i * 2 + 23) % 24}</text>
            </g>
          )
        })}
        {Array.from({ length: 24 }, (_, h) => <path key={h} d={`M${at(h * 15, 56)}L${at(h * 15, h % 2 ? 59 : 57.5)}`} stroke="currentColor" strokeWidth="0.9" opacity="0.5" />)}
        {now && (
          <g style={{ transform: `rotate(${(hours * 15).toFixed(2)}deg)`, transition: "transform 1s cubic-bezier(.3, 1.3, .5, 1)" }}>
            <path d="M0 9V-57" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M0-66-4-56h8Z" fill={accent} />
          </g>
        )}
        <circle r="4.6" fill={accent} />
        <circle r="1.6" fill="#fff" />
      </svg>
      {caption && (
        <div aria-hidden="true" style={{ textAlign: "center", lineHeight: 1.25 }}>
          <div style={{ fontSize: Math.max(13, size * 0.085), fontWeight: 700 }}>{cur ? `Giờ ${cur.name}` : " "}</div>
          <div style={{ fontSize: Math.max(10, size * 0.05), opacity: 0.65, fontVariantNumeric: "tabular-nums" }}>
            {cur ? `${two(cur.from)}:00 – ${two(cur.to)}:00${cur.canh ? ` · ${cur.canh}` : ""} · ${two(now.getHours())}:${two(now.getMinutes())}` : " "}
          </div>
        </div>
      )}
    </div>
  )
}
