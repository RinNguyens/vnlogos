// Snow behind the sponsors from 1 December to 5 January. The page decides the season in the browser,
// after it has mounted, so the prerendered HTML is the same all year.
import { useEffect, useState, type CSSProperties } from "react"

/** 1 December to 5 January, by the visitor's own calendar. */
export const isNoel = (d: Date) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 5)

/** False on the server and on the first render in the browser. */
export function useNoel() {
  const [noel, setNoel] = useState(false)
  useEffect(() => setNoel(isNoel(new Date())), [])
  return noel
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
