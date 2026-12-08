// TramXe: the LED board at a bus stop. Route numbers, where each bus is heading and the minutes until it comes, counting down; the next bus is always on top, and a row flips over when its place or its number changes.
// From vnlogos Studio (https://vnlogos.com/studio/tram-xe/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

export type Tuyen = {
  /** Route number. */
  no: string
  /** Where the bus is heading. */
  to: string
  /** Minutes until the next bus. 0 means it is pulling in. */
  minutes: number
  /** Minutes between buses: what the countdown goes back to once one has come. */
  every?: number
}

// Invented routes and places: no real bus line is meant.
const ROUTES: Tuyen[] = [
  { no: "08", to: "Bến xe Chợ Cũ", minutes: 2, every: 9 },
  { no: "23", to: "Đại học Bờ Sông", minutes: 5, every: 12 },
  { no: "51", to: "Khu công nghệ", minutes: 8, every: 15 },
  { no: "104", to: "Cầu Đá", minutes: 14, every: 20 },
]

/** One minute later: every countdown drops by one, and a bus that has come starts its wait again. */
export const tick = (routes: Tuyen[]): Tuyen[] => routes.map((r) => ({ ...r, minutes: r.minutes > 0 ? r.minutes - 1 : (r.every ?? 12) }))

const css = `
.vnl-tram-xe-flap { display: block; transform-origin: 50% 50%; backface-visibility: hidden; animation: vnl-tram-xe-flip .42s cubic-bezier(.3, .7, .3, 1) both; }
.vnl-tram-xe-now { animation: vnl-tram-xe-flip .42s cubic-bezier(.3, .7, .3, 1) both, vnl-tram-xe-blink 1s steps(2, jump-none) .42s infinite; }
@keyframes vnl-tram-xe-flip { from { transform: perspective(240px) rotateX(-88deg); opacity: .2; } to { transform: perspective(240px) rotateX(0); opacity: 1; } }
@keyframes vnl-tram-xe-blink { from { opacity: 1; } to { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .vnl-tram-xe-flap, .vnl-tram-xe-now { animation: none; } }
`

export type TramXeProps = {
  /** The routes that call here, each with its countdown. */
  routes?: Tuyen[]
  /** Name of the stop, on the header. */
  stop?: string
  /** Milliseconds a minute lasts on the board. 60000 is real time; 0 stops the clock. */
  interval?: number
  /** How many rows the board has. */
  rows?: number
  /** Called with the routes after every minute. */
  onTick?: (routes: Tuyen[]) => void
  /** Widest it gets, in px. */
  width?: number
  /** Colour of the LEDs. */
  color?: string
  /** Colour of the board. */
  board?: string
  className?: string
  style?: CSSProperties
}

export function TramXe({ routes = ROUTES, stop = "Trạm Chợ Cũ", interval = 60000, rows = 4, onTick, width = 320, color = "#ffb52e", board = "#0e100f", className, style }: TramXeProps) {
  const [list, setList] = useState(routes)
  const [seen, setSeen] = useState(routes)
  if (seen !== routes) { setSeen(routes); setList(routes) }
  const live = useRef(list)
  useEffect(() => { live.current = list }, [list])
  useEffect(() => {
    if (interval <= 0) return
    const t = setInterval(() => { const later = tick(live.current); live.current = later; setList(later); onTick?.(later) }, interval)
    return () => clearInterval(t)
  }, [interval, onTick])

  const next = [...list].sort((a, b) => a.minutes - b.minutes).slice(0, rows)
  const glow = `0 0 .45em color-mix(in srgb, ${color} 55%, transparent)`
  return (
    <div className={className} style={{ position: "relative", width: "100%", maxWidth: width, boxSizing: "border-box", padding: ".7em .8em .8em", borderRadius: ".7em", background: board, color, border: "1px solid rgb(255 255 255 / .12)", boxShadow: "inset 0 0 0 3px rgb(0 0 0 / .5), 0 10px 22px -12px rgb(0 0 0 / .6)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 14, lineHeight: 1.3, overflow: "hidden", ...style }}>
      <style href="vnl-tram-xe" precedence="default">{css}</style>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1em", paddingBottom: ".5em", marginBottom: ".5em", borderBottom: `1px solid color-mix(in srgb, ${color} 35%, transparent)`, fontSize: ".78em", letterSpacing: ".06em", textTransform: "uppercase", textShadow: glow }}>
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{stop}</span><span aria-hidden="true" style={{ opacity: 0.7 }}>Phút</span>
      </div>
      <ul aria-label={stop} style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: ".45em" }}>
        {next.map((r, i) => (
          // The slot stays where it is and what is in it flips: a new key replays the animation.
          <li key={i}>
            <span key={r.no} className="vnl-tram-xe-flap" style={{ display: "grid", gridTemplateColumns: "2.9em minmax(0, 1fr) auto", alignItems: "center", gap: ".7em" }}>
              <span style={{ padding: ".1em 0", borderRadius: ".25em", background: color, color: board, fontWeight: 700, textAlign: "center" }}>{r.no}</span>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textShadow: glow }}>{r.to}</span>
              <span key={r.minutes} className={r.minutes > 0 ? "vnl-tram-xe-flap" : "vnl-tram-xe-flap vnl-tram-xe-now"} style={{ minWidth: "2em", textAlign: "right", fontWeight: 700, fontVariantNumeric: "tabular-nums", textShadow: glow }}>
                {r.minutes > 0 ? r.minutes : "Tới"}<span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{r.minutes > 0 ? " phút" : " nơi"}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
      {/* A fine black mesh over everything, so the type breaks into dots like an LED matrix. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: `radial-gradient(circle, transparent 0 .85px, ${board} 1.25px)`, backgroundSize: "3px 3px", opacity: 0.5 }} />
    </div>
  )
}
