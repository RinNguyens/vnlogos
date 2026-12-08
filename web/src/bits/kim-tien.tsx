// KimTien: the coin lattice (kim tiền), interlocking circles that read as rows of old cash coins with square holes. A gold light sweeps across it from time to time.
// From vnlogos Studio (https://vnlogos.com/studio/kim-tien/). MIT.
import { useMemo, type CSSProperties, type ReactNode } from "react"

// The bright copy of the lattice shows only inside a slanted band; the band rests off stage between sweeps.
const css = `
.vnl-kim-tien-light { position: absolute; inset: 0; pointer-events: none;
  -webkit-mask: linear-gradient(115deg, transparent 40%, #000 50%, transparent 60%) 50% 0 / 300% 100% no-repeat;
  mask: linear-gradient(115deg, transparent 40%, #000 50%, transparent 60%) 50% 0 / 300% 100% no-repeat;
  animation: vnl-kim-tien-sweep var(--vnl-kim-tien-t) ease-in-out infinite; }
@keyframes vnl-kim-tien-sweep { 0% { -webkit-mask-position: 100% 0; mask-position: 100% 0; } 70%, 100% { -webkit-mask-position: 0% 0; mask-position: 0% 0; } }
@media (prefers-reduced-motion: reduce) { .vnl-kim-tien-light { animation: none; } }
`

const uri = (body: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${body}</svg>`)}")`

/** One repeat of the lattice as SVG markup on a 100 × 100 square: a circle on every corner and one in the middle, each of radius 50, so every circle overlaps four others. */
export function coinTile(line: string, ground: string, weight = 3, leaf = 0.14): string {
  const spots = [[0, 0], [100, 0], [0, 100], [100, 100], [50, 50]]
  // Where two circles overlap they make a leaf; four leaves leave a star in each circle, and the square hole sits in it.
  const leaves = [0, 90, 180, 270].map((a) => `<path transform="rotate(${a} 50 50)" d="M50 0A50 50 0 0 1 0 50A50 50 0 0 1 50 0Z" fill="${line}" fill-opacity="${leaf}"/>`).join("")
  const rings = spots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="50" fill="none" stroke="${line}" stroke-width="${weight}"/>`).join("")
  const holes = spots.map(([x, y]) => `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" fill="${ground}" stroke="${line}" stroke-width="${weight * 0.8}"/><rect x="${x - 15.5}" y="${y - 15.5}" width="31" height="31" fill="none" stroke="${line}" stroke-width="${weight * 0.3}" stroke-opacity=".6"/>`).join("")
  return `${leaves}${rings}${holes}`
}

export type KimTienProps = {
  /** Diameter of one coin, in px. */
  size?: number
  /** Colour of the lattice. */
  color?: string
  /** Colour behind it. */
  ground?: string
  /** Colour of the light that sweeps across. */
  glow?: string
  /** Seconds between sweeps. 0 for no light. */
  sweep?: number
  /** Content laid over the lattice. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function KimTien({ size = 60, color = "#b8893a", ground = "#3d0f10", glow = "#ffe7a3", sweep = 6, children, className, style }: KimTienProps) {
  const base = useMemo(() => uri(coinTile(color, ground)), [color, ground])
  const lit = useMemo(() => uri(coinTile(glow, ground, 4, 0.4)), [glow, ground])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", backgroundColor: ground, backgroundImage: base, backgroundSize: `${size}px ${size}px`, ...style }}>
      <style href="vnl-kim-tien" precedence="default">{css}</style>
      {sweep > 0 && <div aria-hidden="true" className="vnl-kim-tien-light" style={{ backgroundImage: lit, backgroundSize: `${size}px ${size}px`, "--vnl-kim-tien-t": `${sweep}s` } as CSSProperties} />}
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
