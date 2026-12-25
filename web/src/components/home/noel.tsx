// The sponsor tray's Christmas dress, worn from 1 December to 5 January: a string of lights along
// its top edge, a sprig of pine with berries at each top corner, slow snow behind the section, a
// candy-cane edge and a gold star that winks on each card (the edge, the stars' wink and the sheen
// are in styles/home.css, under [data-season="noel"]). The page decides the season in the browser,
// after it has mounted, so the prerendered HTML is the plain tray all year.
import { useEffect, useState, type CSSProperties } from "react"

/** 1 December to 5 January, by the visitor's own calendar. */
export const isNoel = (d: Date) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 5)

/** False on the server and on the first render in the browser. */
export function useNoel() {
  const [noel, setNoel] = useState(false)
  useEffect(() => setNoel(isNoel(new Date())), [])
  return noel
}

const RED = "#c9534b", GREEN = "#4d8a68", GOLD = "#dba63f", ICE = "#f3ead7"
const BULB = "M0 3.2C3.6 5 4.6 8.2 3.6 11 2.9 13 1.3 14.6 0 15.6-1.3 14.6-2.9 13-3.6 11-4.6 8.2-3.6 5 0 3.2Z"

/**
 * Eight swags of wire, three bulbs on each, glowing out of step. A phone shows the first three.
 * The row is in the page all year and only strung in season (`on`), so the room the lights hang in
 * is the same before and after the browser has looked at the calendar: nothing below it moves.
 */
export function Lights({ on }: { on: boolean }) {
  const colours = [RED, GOLD, GREEN, ICE]
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-[2] mx-[22px] -mb-[3px] flex">
      {Array.from({ length: 8 }, (_, s) => (
        <svg key={s} viewBox="0 0 138 38" className={s > 2 ? "hidden min-w-0 flex-1 overflow-visible md:block" : "block min-w-0 flex-1 overflow-visible"}>
          {on && <path d="M0 6Q69 34 138 6" fill="none" stroke="#7a7a7a" strokeWidth="1.3" />}
          {on && [0.2, 0.5, 0.8].map((t, k) => {
            const n = s * 3 + k, c = colours[n % 4]
            // A point on the wire's curve, the bulb hanging square to it.
            const y = 6 * (1 - t) ** 2 + 68 * t * (1 - t) + 6 * t * t
            return (
              <g key={k} transform={`translate(${(138 * t).toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round((t - 0.5) * -26)})`}>
                <rect x="-2.4" y="-1" width="4.8" height="4.5" rx="1.2" fill="#6b6b6b" />
                <path className="hp-bulb" d={BULB} fill={c} stroke="#00000022" strokeWidth=".6" style={{ color: c, animationDelay: `-${((n * 0.7) % 2.8).toFixed(1)}s` }} />
              </g>
            )
          })}
        </svg>
      ))}
    </div>
  )
}

// Three pine twigs from one stem with their needles, and three berries. Drawn once by the design's
// generator (a seeded scatter of needle lengths and angles), kept as it came out.
const SPRIG = "<path d=\"M22 26L83.4 34.6\" stroke=\"#3a6b50\" stroke-width=\"2\"/><path d=\"M25.2 26.5L35.3 20.1M25.2 26.5L32.5 35.9M28.5 26.9L38.1 20.9M28.5 26.9L35.3 35.9M31.7 27.4L41.5 18.5M31.7 27.4L38.8 38.6M34.9 27.8L43.5 21.0M34.9 27.8L41.8 36.3M38.2 28.3L47.0 22.6M38.2 28.3L44.9 36.3M41.4 28.7L50.4 20.4M41.4 28.7L47.8 39.1M44.6 29.2L54.2 22.8M44.6 29.2L51.8 38.2M47.9 29.6L56.0 22.5M47.9 29.6L53.4 38.9M51.1 30.1L60.5 24.2M51.1 30.1L57.4 39.2M54.3 30.5L62.4 24.2M54.3 30.5L61.0 38.3M57.5 31.0L65.6 25.9M57.5 31.0L62.3 39.2M60.8 31.4L68.6 25.2M60.8 31.4L67.1 39.3M64.0 31.9L71.6 25.8M64.0 31.9L69.0 40.3M67.2 32.4L74.6 26.6M67.2 32.4L72.9 39.8M70.5 32.8L77.2 27.7M70.5 32.8L76.0 39.2M73.7 33.3L79.3 28.2M73.7 33.3L78.8 38.9M76.9 33.7L82.2 29.4M76.9 33.7L81.2 39.0M80.2 34.2L86.0 29.7M80.2 34.2L84.7 40.0M83.4 34.6L89.9 30.3M83.4 34.6L88.1 40.9\" stroke=\"#4d8a68\" stroke-width=\"1.7\"/><path d=\"M22 26L67.7 5.7\" stroke=\"#3a6b50\" stroke-width=\"2\"/><path d=\"M25.0 24.6L28.7 13.5M25.0 24.6L36.1 28.4M28.1 23.3L31.4 12.0M28.1 23.3L39.2 27.2M31.1 21.9L34.1 10.3M31.1 21.9L42.6 25.3M34.2 20.6L38.3 11.2M34.2 20.6L43.4 25.0M37.2 19.2L41.8 8.9M37.2 19.2L47.9 23.0M40.3 17.9L43.7 8.7M40.3 17.9L49.7 20.5M43.3 16.5L46.0 6.2M43.3 16.5L52.7 21.6M46.4 15.2L48.8 5.1M46.4 15.2L56.3 17.9M49.4 13.8L51.5 5.1M49.4 13.8L57.4 17.7M52.5 12.4L54.6 3.9M52.5 12.4L60.5 16.0M55.5 11.1L59.1 2.6M55.5 11.1L64.3 13.9M58.5 9.7L62.0 2.4M58.5 9.7L66.1 12.5M61.6 8.4L64.9 0.4M61.6 8.4L70.0 10.6M64.6 7.0L67.4 1.0M64.6 7.0L70.6 9.9M67.7 5.7L70.3 -0.6M67.7 5.7L74.2 7.6\" stroke=\"#4d8a68\" stroke-width=\"1.7\"/><path d=\"M22 26L55.1 58.0\" stroke=\"#3a6b50\" stroke-width=\"2\"/><path d=\"M24.4 28.3L38.4 28.1M24.4 28.3L25.4 42.3M26.7 30.6L37.6 31.4M26.7 30.6L27.6 41.4M29.1 32.8L41.3 33.5M29.1 32.8L30.5 45.0M31.5 35.1L42.7 35.4M31.5 35.1L30.1 46.3M33.8 37.4L43.7 37.0M33.8 37.4L33.2 47.3M36.2 39.7L46.3 38.1M36.2 39.7L36.2 49.9M38.5 42.0L47.9 41.9M38.5 42.0L39.6 51.3M40.9 44.3L50.3 44.5M40.9 44.3L40.0 53.6M43.3 46.5L53.1 46.2M43.3 46.5L44.4 56.3M45.6 48.8L53.8 49.1M45.6 48.8L46.2 57.0M48.0 51.1L55.7 50.1M48.0 51.1L48.7 58.8M50.4 53.4L57.3 52.4M50.4 53.4L50.3 60.4M52.7 55.7L61.0 55.6M52.7 55.7L51.9 63.9M55.1 58.0L62.3 57.2M55.1 58.0L54.7 65.2\" stroke=\"#4d8a68\" stroke-width=\"1.7\"/><circle cx=\"21\" cy=\"20\" r=\"4.6\" fill=\"#c9534b\"/><circle cx=\"19.6\" cy=\"18.5\" r=\"1.2\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"29\" cy=\"27\" r=\"4.6\" fill=\"#c9534b\"/><circle cx=\"27.6\" cy=\"25.5\" r=\"1.2\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"19\" cy=\"30\" r=\"4.6\" fill=\"#c9534b\"/><circle cx=\"17.6\" cy=\"28.5\" r=\"1.2\" fill=\"#fff\" opacity=\".7\"/>"

/** One at each top corner of the tray, its stem up where the lights hang (6px under the top of their row); `flip` mirrors it for the right one. */
export function Sprig({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 92 72" width="92" height="72" fill="none" strokeLinecap="round" aria-hidden="true"
      className={flip ? "pointer-events-none absolute top-1.5 -right-[30px] z-[3] -scale-x-100" : "pointer-events-none absolute top-1.5 -left-[30px] z-[3]"}
      dangerouslySetInnerHTML={{ __html: SPRIG }} />
  )
}

// Each flake: where it falls (% from the left), how long a fall takes, how far into it it starts (s), its size (px).
const FLAKES: [left: number, fall: number, start: number, size: number][] = [[2.6, 18.7, 15.6, 5], [7.1, 16.3, 3.7, 5], [12.6, 16.5, 3.7, 6], [17.7, 11.8, 16.2, 5], [24.2, 14.6, 9.1, 3], [30.0, 16.6, 16.6, 6], [33.8, 12.7, 4.8, 3], [41.5, 13.9, 11.8, 3], [46.4, 16.8, 10.0, 4], [51.8, 13.5, 20.0, 3], [58.1, 13.8, 4.6, 3], [61.7, 16.1, 2.2, 4], [69.7, 14.5, 19.2, 3], [73.4, 19.3, 1.0, 3], [81.3, 14.6, 1.5, 5], [86.3, 13.4, 1.7, 4], [89.6, 14.7, 18.5, 4], [95.9, 11.9, 1.2, 4]]

/** Behind the whole section. A flake is a full-height strip with a dot at its foot, moved by one transform. */
export function Snow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[-20px] inset-y-0 overflow-hidden">
      {FLAKES.map(([left, fall, start, size], i) => (
        <span key={i} className="hp-flake" style={{ left: `${left}%`, animationDuration: `${fall}s`, animationDelay: `-${start}s`, "--s": `${size}px` } as CSSProperties} />
      ))}
    </div>
  )
}

/** A four-point star that winks in a card's top corner, `delay` seconds out of step with the others. */
export function Wink({ size, className, delay }: { size: number; className: string; delay: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" className={`hp-wink pointer-events-none absolute ${className}`} style={{ animationDelay: `-${delay}s` }}>
      <path d="M8 0c.7 4.8 2.5 7 8 8-5.5 1-7.3 3.2-8 8-.7-4.8-2.5-7-8-8 5.5-1 7.3-3.2 8-8Z" fill={GOLD} />
    </svg>
  )
}
