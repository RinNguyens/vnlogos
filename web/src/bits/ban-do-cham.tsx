// BanDoCham: Vietnam in dots. Give it points by latitude and longitude and it plots them so the S of the country appears, with Hoàng Sa and Trường Sa always on the map. One point can be highlighted; hover or focus a dot to read its name.
// From vnlogos Studio (https://vnlogos.com/studio/ban-do-cham/). MIT.
import { useMemo, useState, type CSSProperties } from "react"

export type Diem = {
  name: string
  lat: number
  lon: number
  /** An archipelago: drawn as a small cluster and always labelled. */
  islands?: boolean
}

/** Twenty-one places from Lào Cai to Cà Mau, with the two archipelagos. */
export const VIET_NAM: Diem[] = [
  { name: "Hà Nội", lat: 21.03, lon: 105.85 }, { name: "Hải Phòng", lat: 20.86, lon: 106.68 }, { name: "Lào Cai", lat: 22.49, lon: 103.97 },
  { name: "Điện Biên", lat: 21.39, lon: 103.02 }, { name: "Hạ Long", lat: 20.95, lon: 107.08 }, { name: "Thanh Hoá", lat: 19.81, lon: 105.78 },
  { name: "Vinh", lat: 18.68, lon: 105.68 }, { name: "Huế", lat: 16.46, lon: 107.59 }, { name: "Đà Nẵng", lat: 16.05, lon: 108.22 },
  { name: "Quy Nhơn", lat: 13.78, lon: 109.22 }, { name: "Pleiku", lat: 13.98, lon: 108.0 }, { name: "Buôn Ma Thuột", lat: 12.67, lon: 108.04 },
  { name: "Nha Trang", lat: 12.24, lon: 109.19 }, { name: "Đà Lạt", lat: 11.94, lon: 108.44 }, { name: "TP. Hồ Chí Minh", lat: 10.78, lon: 106.7 },
  { name: "Cần Thơ", lat: 10.03, lon: 105.79 }, { name: "Cà Mau", lat: 9.18, lon: 105.15 }, { name: "Phú Quốc", lat: 10.22, lon: 103.96 },
  { name: "Côn Đảo", lat: 8.68, lon: 106.61 },
  { name: "Hoàng Sa", lat: 16.5, lon: 112.0, islands: true }, { name: "Trường Sa", lat: 8.64, lon: 111.92, islands: true },
]

// One degree of longitude is shorter than one of latitude; at 16°N (the middle of the country) by this much.
const SQUEEZE = Math.cos((16 * Math.PI) / 180)
/** Latitude and longitude to flat map units (degrees of latitude), x to the east and y to the south. */
export const toXY = (lat: number, lon: number) => ({ x: lon * SQUEEZE, y: -lat })

// A rough outline of the mainland as [lat, lon], clockwise from the western tip: the northern border,
// the coast down to Mũi Cà Mau, then the western border back up. Good to a few kilometres, which is
// all a dot map needs to show the S.
const OUTLINE: [number, number][] = [
  [22.4, 102.15], [22.8, 102.5], [22.6, 103.5], [23.0, 104.8], [23.39, 105.3], [22.9, 106.0], [22.6, 106.7], [21.9, 106.8], [21.55, 107.95],
  [21.0, 107.3], [20.8, 106.8], [20.2, 106.55], [19.8, 105.95], [18.75, 105.8], [18.0, 106.45], [17.5, 106.65], [16.8, 107.2], [16.4, 107.8],
  [16.0, 108.3], [15.3, 108.85], [14.0, 109.25], [12.9, 109.46], [12.2, 109.25], [11.5, 109.05], [10.9, 108.15], [10.4, 107.2], [9.6, 106.6],
  [9.2, 106.0], [8.58, 104.75], [9.3, 104.8], [10.0, 104.95], [10.38, 104.48], [10.95, 105.1], [11.0, 105.85], [11.65, 106.0], [11.9, 106.8],
  [12.3, 107.5], [12.8, 107.55], [14.0, 107.4], [14.7, 107.6], [15.5, 107.45], [16.3, 107.0], [16.6, 106.6], [17.4, 106.0], [18.1, 105.2],
  [18.8, 104.2], [19.3, 103.9], [19.9, 104.5], [20.6, 104.4], [20.9, 103.7], [21.2, 102.85], [21.7, 102.6],
]
const SHAPE = OUTLINE.map(([lat, lon]) => toXY(lat, lon))
function inside(x: number, y: number) {
  let hit = false
  for (let i = 0, j = SHAPE.length - 1; i < SHAPE.length; j = i++) {
    const a = SHAPE[i], b = SHAPE[j]
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) hit = !hit
  }
  return hit
}
/** The mainland as a grid of dots `step` map units apart (degrees of latitude). */
export function landDots(step = 0.3) {
  const xs = SHAPE.map((p) => p.x), ys = SHAPE.map((p) => p.y)
  const out: { x: number; y: number }[] = []
  for (let y = Math.min(...ys); y <= Math.max(...ys); y += step)
    for (let x = Math.min(...xs); x <= Math.max(...xs); x += step) if (inside(x, y)) out.push({ x, y })
  return out
}

const css = `
.vnl-ban-do-cham-pt { position: absolute; width: 20px; height: 20px; margin: -10px; padding: 0; border: 0; border-radius: 50%; background: none; font: inherit; cursor: pointer; display: grid; place-items: center; }
.vnl-ban-do-cham-pt:hover, .vnl-ban-do-cham-pt:focus-visible, .vnl-ban-do-cham-pt[aria-pressed="true"] { z-index: 2; }
.vnl-ban-do-cham-dot { display: block; border-radius: 50%; background: currentColor; transition: scale .25s cubic-bezier(.3, 1.6, .5, 1); animation: vnl-ban-do-cham-in .5s cubic-bezier(.3, 1.5, .5, 1) backwards; }
.vnl-ban-do-cham-pt:hover > .vnl-ban-do-cham-dot { scale: 1.35; }
.vnl-ban-do-cham-pt[aria-pressed="true"] > .vnl-ban-do-cham-dot { scale: 1.5; }
.vnl-ban-do-cham-pt[aria-pressed="true"]::before { content: ""; position: absolute; inset: 3px; border-radius: 50%; border: 1.5px solid currentColor; animation: vnl-ban-do-cham-ping 1.8s ease-out infinite; }
.vnl-ban-do-cham-name { position: absolute; top: 50%; translate: 0 -50%; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .2s; }
.vnl-ban-do-cham-pt:hover > .vnl-ban-do-cham-name, .vnl-ban-do-cham-pt:focus-visible > .vnl-ban-do-cham-name, .vnl-ban-do-cham-name[data-show] { opacity: 1; }
@keyframes vnl-ban-do-cham-in { from { scale: 0; opacity: 0; } }
@keyframes vnl-ban-do-cham-ping { from { scale: .6; opacity: .9; } to { scale: 2.2; opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .vnl-ban-do-cham-dot, .vnl-ban-do-cham-pt[aria-pressed="true"]::before { animation: none; } }
`

export type BanDoChamProps = {
  /** The points to plot. Hoàng Sa and Trường Sa are added if the list leaves them out. */
  points?: Diem[]
  /** Name of the highlighted point. Clicking another dot moves the highlight. */
  active?: string
  /** Called with the name when a dot is picked. */
  onSelect?: (name: string) => void
  /** Height in px. The width follows from the shape of the country. */
  height?: number
  /** Diameter of a dot in px. */
  dot?: number
  /** Show the names of the archipelagos and of the highlighted point. Hover and focus still show a name. */
  labels?: boolean
  /** Colour of the dots. Defaults to the text colour. */
  color?: string
  /** Colour of the highlighted point. */
  accent?: string
  /** Spacing of the faint land dots in degrees of latitude; 0 hides the land. */
  grain?: number
  /** Opacity of the land dots. */
  land?: number
  /** What a screen reader calls the map. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

const PAD = 16

export function BanDoCham({ points = VIET_NAM, active, onSelect, height = 380, dot = 7, labels = true, color = "currentColor", accent = "#e0352b", grain = 0.3, land = 0.26, ariaLabel = "Bản đồ Việt Nam", className, style }: BanDoChamProps) {
  const [on, setOn] = useState(active)
  const [seen, setSeen] = useState(active)
  if (seen !== active) { setSeen(active); setOn(active) }
  // A map of Vietnam without the two archipelagos is not one, so they are put back if missing.
  const plan = useMemo(() => {
    const all = [...points, ...VIET_NAM.filter((p) => p.islands && !points.some((q) => q.name === p.name))].map((p) => ({ ...p, ...toXY(p.lat, p.lon) }))
    const ground = grain > 0 ? landDots(grain) : []
    const xs = [...all, ...ground].map((p) => p.x), ys = [...all, ...ground].map((p) => p.y)
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0 || 1, h = Math.max(...ys) - y0 || 1
    return { ratio: w / h, x0, y0, w, h, ground, pts: all.map((p) => ({ ...p, u: (p.x - x0) / w, v: (p.y - y0) / h })) }
  }, [points, grain])
  const width = Math.round((height - 2 * PAD) * plan.ratio + 2 * PAD)
  return (
    <div role="group" aria-label={ariaLabel} className={className} style={{ position: "relative", width, maxWidth: "100%", aspectRatio: `${width} / ${height}`, color, fontFamily: "system-ui, sans-serif", fontSize: 11, lineHeight: 1.2, ...style }}>
      <style href="vnl-ban-do-cham" precedence="default">{css}</style>
      <div style={{ position: "absolute", inset: PAD }}>
        {/* The land: a grid of faint dots, so the S of the country reads before any city is named. */}
        {plan.ground.length > 0 && (
          <svg aria-hidden="true" viewBox={`${plan.x0} ${plan.y0} ${plan.w} ${plan.h}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", opacity: land }}>
            {plan.ground.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={grain * 0.3} fill="currentColor" />)}
          </svg>
        )}
        {plan.pts.map((p) => {
          const lit = p.name === on, east = p.u > 0.55
          return (
            <button key={p.name} type="button" className="vnl-ban-do-cham-pt" aria-label={p.name} aria-pressed={lit} onClick={() => { setOn(p.name); onSelect?.(p.name) }}
              style={{ left: `${p.u * 100}%`, top: `${p.v * 100}%`, color: lit ? accent : "inherit" }}>
              {/* An archipelago is a scatter of small islands, not one city: three specks instead of a dot. The dots come in from north to south. */}
              <span className="vnl-ban-do-cham-dot" style={{ animationDelay: `${(p.v * 0.9).toFixed(2)}s`, ...(p.islands ? { width: dot * 0.45, height: dot * 0.45, boxShadow: `${dot * 0.75}px ${dot * 0.35}px 0 0 currentColor, ${-dot * 0.55}px ${dot * 0.6}px 0 0 currentColor, ${dot * 0.1}px ${-dot * 0.75}px 0 0 currentColor` } : { width: dot, height: dot }) }} />
              <span className="vnl-ban-do-cham-name" data-show={(labels && (lit || p.islands)) || undefined}
                style={{ [east ? "right" : "left"]: `calc(50% + ${Math.round(dot * (lit ? 1.4 : 0.9) + 6)}px)`, fontWeight: lit ? 700 : 500, fontStyle: p.islands ? "italic" : undefined, opacity: labels && p.islands && !lit ? 0.7 : undefined }}>{p.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
