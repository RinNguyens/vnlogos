// LichAm: a month calendar where every day carries its lunar date underneath. The first day of a lunar month shows day/month, mùng 1 and rằm are marked with a new and a full moon, and you can page through the months and pick a day.
// From vnlogos Studio (https://vnlogos.com/studio/lich-am/). MIT.
import { useEffect, useState, type CSSProperties, type KeyboardEvent } from "react"

// ---- The Vietnamese lunar calendar (Hồ Ngọc Đức's algorithm, GMT+7).
const jdn = (d: number, m: number, y: number) => {
  const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
}
function newMoon(k: number) {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180
  const jd = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr)
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3
  const Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3
  const C = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M) - 0.4068 * Math.sin(Mp * dr) + 0.0161 * Math.sin(2 * dr * Mp) - 0.0004 * Math.sin(3 * dr * Mp)
    + 0.0104 * Math.sin(2 * dr * F) - 0.0051 * Math.sin(dr * (M + Mp)) - 0.0074 * Math.sin(dr * (M - Mp)) + 0.0004 * Math.sin(dr * (2 * F + M))
    - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mp)) + 0.001 * Math.sin(dr * (2 * F - Mp)) + 0.0005 * Math.sin(dr * (2 * Mp + M))
  const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2
  return jd + C - dt
}
const TZ = 7
const moonDay = (k: number) => Math.floor(newMoon(k) + 0.5 + TZ / 24)
function sunArc(day: number) {
  const T = (day - 2451545.5 - TZ / 24) / 36525, T2 = T * T, dr = Math.PI / 180
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2
  const DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M) + (0.019993 - 0.000101 * T) * Math.sin(2 * dr * M) + 0.00029 * Math.sin(3 * dr * M)
  let L = (L0 + DL) * dr
  L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2))
  return Math.floor((L / Math.PI) * 6)
}
function month11(y: number) {
  const k = Math.floor((jdn(31, 12, y) - 2415021) / 29.530588853)
  const nm = moonDay(k)
  return sunArc(nm) >= 9 ? moonDay(k - 1) : nm
}
function leapOffset(a11: number) {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5)
  let last = 0, i = 1, arc = sunArc(moonDay(k + i))
  do { last = arc; i++; arc = sunArc(moonDay(k + i)) } while (arc !== last && i < 14)
  return i - 1
}

export type LunarDate = { day: number; month: number; year: number; leap: boolean; jd: number }

/** The lunar date of a solar day in Vietnam. */
export function toLunar(date: Date): LunarDate {
  const y = date.getFullYear(), day = jdn(date.getDate(), date.getMonth() + 1, y)
  const k = Math.floor((day - 2415021.076998695) / 29.530588853)
  let start = moonDay(k + 1)
  if (start > day) start = moonDay(k)
  let a11 = month11(y), b11 = a11, year: number
  if (a11 >= start) { year = y; a11 = month11(y - 1) } else { year = y + 1; b11 = month11(y + 1) }
  const diff = Math.floor((start - a11) / 29)
  let month = diff + 11, leap = false
  if (b11 - a11 > 365) {
    const at = leapOffset(a11)
    if (diff >= at) { month = diff + 10; leap = diff === at }
  }
  if (month > 12) month -= 12
  if (month >= 11 && diff < 4) year -= 1
  return { day: day - start + 1, month, year, leap, jd: day }
}

const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"]
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
/** The can chi name of a lunar year: 2026 is Bính Ngọ. */
export const canChiYear = (year: number) => `${CAN[(year + 6) % 10]} ${CHI[(year + 8) % 12]}`

const EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const WORDS = {
  vi: { days: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"], title: (m: number, y: number) => `Tháng ${m}, ${y}`, prev: "Tháng trước", next: "Tháng sau", lunar: "Âm lịch", month: "tháng", year: "năm", leap: "nhuận" },
  en: { days: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], title: (m: number, y: number) => `${EN[m - 1]} ${y}`, prev: "Previous month", next: "Next month", lunar: "Lunar", month: "month", year: "year", leap: "leap" },
}
const css = `
.vnl-lich-am-day { transition: background-color .15s; }
.vnl-lich-am-day:hover, .vnl-lich-am-nav:hover { background: color-mix(in srgb, currentColor 10%, transparent); }
.vnl-lich-am-day[aria-pressed="true"] { background: var(--vnl-accent); color: #fff; }
@media (prefers-reduced-motion: reduce) { .vnl-lich-am-day { transition: none; } }
`
const same = (a: Date | null | undefined, b: Date) => !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export type LichAmProps = {
  /** The selected day. Leave it out and the calendar keeps its own. */
  value?: Date
  /** Any day of the month to open on. Defaults to the value, else to today. */
  month?: Date
  /** Called with the day that was picked and its lunar date. */
  onSelect?: (date: Date, lunar: LunarDate) => void
  /** The widest it grows, in px. It shrinks with its container and the type scales with it. */
  width?: number
  /** 1 starts the week on Monday, as calendars in Vietnam do; 0 on Sunday. */
  weekStart?: 0 | 1
  /** Language of the headings. */
  locale?: "vi" | "en"
  /** Colour of Sundays, of mùng 1 and rằm, and of the selected day. */
  accent?: string
  /** Text colour. Defaults to the colour around it. */
  color?: string
  className?: string
  style?: CSSProperties
}

export function LichAm({ value, month, onSelect, width = 340, weekStart = 1, locale = "vi", accent = "#c0261c", color = "currentColor", className, style }: LichAmProps) {
  const start = month ?? value
  // Without a month to open on, "today" is only known in the browser: the grid waits one tick for it.
  const [view, setView] = useState(start ? { y: start.getFullYear(), m: start.getMonth() } : null)
  const [today, setToday] = useState<Date | null>(null)
  const [own, setOwn] = useState<Date | null>(null)
  useEffect(() => {
    const now = new Date()
    setToday(now)
    setView((v) => v ?? { y: now.getFullYear(), m: now.getMonth() })
  }, [])
  useEffect(() => { if (month) setView({ y: month.getFullYear(), m: month.getMonth() }) }, [month])

  const w = WORDS[locale], picked = value ?? own
  const turn = (by: number) => setView((v) => v && { y: v.y + Math.floor((v.m + by) / 12), m: (v.m + by + 12) % 12 })
  // Arrow keys walk the grid the way the eye does: a day sideways, a week up or down.
  const walk = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 } as Record<string, number | undefined>)[e.key]
    const at = Number((e.target as HTMLElement).dataset.i)
    if (!step || Number.isNaN(at)) return
    const to = e.currentTarget.querySelector<HTMLElement>(`[data-i="${at + step}"]`)
    if (to) { e.preventDefault(); to.focus() }
  }

  const first = view && new Date(view.y, view.m, 1)
  const lead = first ? (first.getDay() - weekStart + 7) % 7 : 0
  const days = view ? Array.from({ length: 42 }, (_, i) => new Date(view.y, view.m, 1 - lead + i)) : []
  // Which lunar months this page runs through, for the line under the title.
  let span = " "
  if (view) {
    const a = toLunar(new Date(view.y, view.m, 1)), b = toLunar(new Date(view.y, view.m + 1, 0))
    span = a.year === b.year
      ? `${w.lunar}: ${w.month} ${a.month === b.month ? a.month : `${a.month}–${b.month}`}, ${w.year} ${canChiYear(a.year)}`
      : `${w.lunar}: ${w.month} ${a.month} ${canChiYear(a.year)} – ${w.month} ${b.month} ${canChiYear(b.year)}`
  }
  const nav: CSSProperties = { display: "grid", placeItems: "center", width: "9cqw", height: "9cqw", minWidth: 20, minHeight: 20, padding: 0, border: 0, borderRadius: "50%", background: "none", color: "inherit", cursor: "pointer" }
  const arrow = (d: string) => <svg aria-hidden="true" viewBox="0 0 16 16" width="55%" height="55%" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>

  return (
    <div className={className} style={{ width: "100%", maxWidth: width, containerType: "inline-size", color, fontFamily: "system-ui, sans-serif", fontVariantNumeric: "tabular-nums", "--vnl-accent": accent, ...style } as CSSProperties}>
      <style href="vnl-lich-am" precedence="default">{css}</style>
      <div style={{ display: "flex", alignItems: "center", gap: "2cqw", padding: "0 1cqw 2cqw" }}>
        <div style={{ flex: 1, minWidth: 0 }} aria-live="polite">
          <div style={{ fontSize: "max(12px, 5.6cqw)", fontWeight: 700, lineHeight: 1.2 }}>{view ? w.title(view.m + 1, view.y) : " "}</div>
          <div style={{ fontSize: "max(8px, 3.3cqw)", lineHeight: 1.3, opacity: 0.62 }}>{span}</div>
        </div>
        <button type="button" className="vnl-lich-am-nav" aria-label={w.prev} onClick={() => turn(-1)} style={nav}>{arrow("M10 3 5 8l5 5")}</button>
        <button type="button" className="vnl-lich-am-nav" aria-label={w.next} onClick={() => turn(1)} style={nav}>{arrow("m6 3 5 5-5 5")}</button>
      </div>
      <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", fontSize: "max(7px, 3cqw)", fontWeight: 600, letterSpacing: ".04em", paddingBottom: "1.2cqw", borderBottom: "1px solid color-mix(in srgb, currentColor 18%, transparent)" }}>
        {Array.from({ length: 7 }, (_, i) => (i + weekStart) % 7).map((d) => <span key={d} style={{ color: d === 0 ? accent : undefined, opacity: d === 0 ? 1 : 0.6 }}>{w.days[d]}</span>)}
      </div>
      <div onKeyDown={walk} style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "0.6cqw", paddingTop: "1cqw", aspectRatio: "7 / 5.3" }}>
        {days.map((d, i) => {
          const l = toLunar(d), out = d.getMonth() !== view?.m, sel = same(picked, d), mark = l.day === 1 || l.day === 15
          const tint = sel ? "inherit" : accent
          return (
            <button key={i} type="button" data-i={i} className="vnl-lich-am-day" aria-pressed={sel} aria-current={same(today, d) ? "date" : undefined}
              aria-label={`${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}, ${w.lunar.toLowerCase()} ${l.day}/${l.month}${l.leap ? ` ${w.leap}` : ""}`}
              onClick={() => { setOwn(d); onSelect?.(d, l) }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.4cqw", minWidth: 0, padding: 0, border: 0, borderRadius: "2.2cqw", background: "none", color: "inherit", font: "inherit", cursor: "pointer", opacity: out ? 0.34 : 1, boxShadow: same(today, d) ? `inset 0 0 0 1.5px ${accent}` : undefined }}>
              <span style={{ fontSize: "max(9px, 5.1cqw)", fontWeight: 600, lineHeight: 1, color: d.getDay() === 0 ? tint : undefined }}>{d.getDate()}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.7cqw", fontSize: "max(6px, 3.1cqw)", lineHeight: 1, whiteSpace: "nowrap", color: mark ? tint : undefined, fontWeight: mark ? 700 : 400, opacity: mark ? 1 : 0.6 }}>
                {/* A ring for the new moon of mùng 1, a disc for the full moon of rằm. */}
                {mark && <i style={{ width: "1.9cqw", height: "1.9cqw", minWidth: 4, minHeight: 4, boxSizing: "border-box", borderRadius: "50%", border: "1px solid currentColor", background: l.day === 15 ? "currentColor" : "none" }} />}
                {l.day === 1 ? `1/${l.month}${l.leap ? "n" : ""}` : l.day}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
