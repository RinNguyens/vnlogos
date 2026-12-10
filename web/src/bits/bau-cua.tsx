// BauCua: the Tết dice game bầu cua. Three dice, each with a gourd, crab, shrimp, fish, rooster and deer. Press it: the bowl comes down over the plate, shakes, and lifts on a new throw.
// From vnlogos Studio (https://vnlogos.com/studio/bau-cua/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

/** The six faces, in the order they sit on the game mat. */
export const BAU_CUA_FACES = ["nai", "bau", "ga", "ca", "cua", "tom"] as const
export type BauCuaFace = (typeof BAU_CUA_FACES)[number]
/** What each face is called. */
export const BAU_CUA_NAMES: Record<BauCuaFace, string> = { nai: "Nai", bau: "Bầu", ga: "Gà", ca: "Cá", cua: "Cua", tom: "Tôm" }

const RED = "#d6281f", line = { fill: "none", strokeLinecap: "round" as const }
// Each face is drawn on a 40 × 40 square.
const ART: Record<BauCuaFace, ReactNode> = {
  bau: (
    <>
      <path d="M19.5 9Q19 4 25 3" {...line} stroke="#2b6a30" strokeWidth={2.4} />
      <circle cx={20} cy={27} r={10} fill="#2f9e44" /><circle cx={20} cy={14} r={6.2} fill="#2f9e44" />
      <path d="M13.5 25q1.5-4 5-5" {...line} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.6} />
    </>
  ),
  cua: (
    <>
      <path d="M10 25 4 21M10 28H3M11 31 5 35M30 25 36 21M30 28H37M29 31 35 35M12 21Q7 17 9 11M28 21Q33 17 31 11" {...line} stroke={RED} strokeWidth={2.2} />
      <path d="M9 11 4.5 8 8 4 11.5 8.5ZM31 11 35.5 8 32 4 28.5 8.5Z" fill={RED} />
      <ellipse cx={20} cy={26.5} rx={11} ry={7.5} fill={RED} />
      <path d="M16 20v-4M24 20v-4" {...line} stroke={RED} strokeWidth={1.6} /><circle cx={16} cy={15} r={1.9} fill="#222" /><circle cx={24} cy={15} r={1.9} fill="#222" />
    </>
  ),
  tom: (
    <>
      <path d="M31 9Q37 5 38 13M30 8Q34 1 39 5M17 23l3-3M21 26l2-4M25 28l1-4" {...line} stroke="#f76707" strokeWidth={1.4} />
      <path d="M29 11A11 11 0 1 0 31 27" {...line} stroke="#f76707" strokeWidth={7} />
      <path d="M30 24l8-2-3 9Z" fill="#f76707" />
      <path d="M12 12l4 3M8.5 18h5M10 25l4-2.5M15.5 30l2.5-4" {...line} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.1} />
      <circle cx={28} cy={10} r={1.4} fill="#222" />
    </>
  ),
  ca: (
    <>
      <path d="M27 20 37 11V29Z" fill="#1864ab" /><path d="M14 13q5-6 10-2l-3 4Z" fill="#1864ab" />
      <path d="M4 20Q16 7 30 20Q16 33 4 20Z" fill="#1c7ed6" />
      <path d="M17 15.5q3.5 4.5 0 9M22 16q3 4 0 8" {...line} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.2} />
      <circle cx={10} cy={18.5} r={2} fill="#fff" /><circle cx={10} cy={18.5} r={0.9} fill="#222" />
    </>
  ),
  ga: (
    <>
      <path d="M13 24Q5 20 6 9M13 25Q8 16 12 8M14 26Q4 26 3 17" {...line} stroke="#2b8a3e" strokeWidth={3} />
      <path d="M17.5 32v5m-2.5 0h4.5M23 32v5m-2.5 0h4.5" {...line} stroke="#b7791f" strokeWidth={1.6} />
      <ellipse cx={20} cy={26} rx={9} ry={7} fill="#f08c00" /><path d="M24 23 26.5 12h6l-2 13Z" fill="#f08c00" /><circle cx={29.5} cy={12} r={4.3} fill="#f08c00" />
      <circle cx={27} cy={7.6} r={2} fill={RED} /><circle cx={30} cy={6.6} r={2.2} fill={RED} /><circle cx={32.8} cy={8.2} r={1.8} fill={RED} /><circle cx={32} cy={17} r={1.9} fill={RED} />
      <path d="M33.5 11 38 12.8 33.5 14.5Z" fill="#f5c542" /><circle cx={30.6} cy={11.4} r={0.9} fill="#222" />
      <path d="M15 25q5 5.5 10 0" {...line} stroke="#c2590a" strokeWidth={1.5} />
    </>
  ),
  nai: (
    <>
      <path d="M11 30v7M15 31v6M24 31v6M28 30v7M8.5 24 6 21" {...line} stroke="#8a5a2b" strokeWidth={2.4} />
      <path d="M29 10 27 4M28 7 24.5 5M31.5 10 32.5 3M32 6.5 35.5 4" {...line} stroke="#8a5a2b" strokeWidth={1.5} />
      <ellipse cx={19} cy={26} rx={10.5} ry={6} fill="#a8652d" /><path d="M24.5 24 27.5 12h5.5l-1 14Z" fill="#a8652d" /><ellipse cx={32} cy={13} rx={5} ry={3.6} fill="#a8652d" />
      <circle cx={33.4} cy={12.2} r={0.9} fill="#222" /><circle cx={36.6} cy={13.6} r={1} fill="#222" />
      <g fill="#fff" fillOpacity={0.8}><circle cx={14} cy={24.5} r={1.1} /><circle cx={19} cy={28} r={1.1} /><circle cx={22} cy={24} r={1.1} /></g>
    </>
  ),
}

/** Three faces thrown at random. Pass your own random function to make it repeatable. */
export const throwBauCua = (random: () => number = Math.random): BauCuaFace[] => [0, 1, 2].map(() => BAU_CUA_FACES[Math.floor(random() * 6)])

export type BauCuaProps = {
  /** Called with the three faces once the bowl has lifted. */
  onRoll?: (faces: BauCuaFace[]) => void
  /** The faces shown before the first throw. */
  defaultFaces?: BauCuaFace[]
  /** Width in px. */
  width?: number
  /** Colour of the lines painted on the bowl and the plate. */
  glaze?: string
  /** Print the names of the three faces under the plate. */
  caption?: boolean
  /** What a screen reader says for the button. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

const SPOTS = [{ x: 103, y: 88, r: 10 }, { x: 72, y: 104, r: -8 }, { x: 134, y: 104, r: 6 }]

export function BauCua({ onRoll, defaultFaces = ["bau", "cua", "ca"], width = 240, glaze = "#2b5fad", caption = true, ariaLabel = "Xóc bầu cua", className, style }: BauCuaProps) {
  const [faces, setFaces] = useState(defaultFaces)
  const svg = useRef<SVGSVGElement>(null)
  const busy = useRef(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const roll = () => {
    const el = svg.current, bowl = el?.querySelector("[data-bowl]"), tray = el?.querySelector("[data-tray]")
    if (!bowl || !tray || busy.current) return
    const next = throwBauCua()
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setFaces(next); onRoll?.(next); return }
    busy.current = true
    // The dice change while the bowl hides them.
    timer.current = window.setTimeout(() => setFaces(next), 700)
    const done = () => { busy.current = false; onRoll?.(next) }
    const up = "translateY(-96px) rotate(-7deg)"
    tray.animate([{ transform: "none", offset: 0.22 }, ...Array.from({ length: 9 }, (_, i) => ({ transform: `translate(${i % 2 ? 6 : -6}px, ${i % 2 ? -3 : 1}px) rotate(${i % 2 ? 1.4 : -1.4}deg)`, offset: 0.27 + i * 0.055 })), { transform: "none", offset: 0.77 }], { duration: 1900 })
    bowl.animate([{ opacity: 0, transform: up }, { opacity: 1, transform: "none", offset: 0.2, easing: "linear" }, { opacity: 1, transform: "none", offset: 0.8, easing: "ease-in" }, { opacity: 0, transform: up }], { duration: 1900, easing: "ease-out" }).finished.then(done, done)
  }

  return (
    <div className={className} style={{ display: "inline-block", width, maxWidth: "100%", textAlign: "center", fontFamily: "system-ui, sans-serif", ...style }}>
      <button type="button" aria-label={ariaLabel} onClick={roll} style={{ display: "block", width: "100%", padding: 0, border: 0, background: "none", cursor: "pointer" }}>
        <svg ref={svg} aria-hidden="true" viewBox="0 0 240 164" width="100%" style={{ display: "block" }}>
          <g data-tray="" style={{ transformOrigin: "120px 140px" }}>
            <ellipse cx={120} cy={146} rx={108} ry={15} fill="#000" opacity={0.18} />
            <ellipse cx={120} cy={141} rx={108} ry={16} fill="#f7f4ec" stroke={glaze} strokeWidth={2.2} />
            <ellipse cx={120} cy={140} rx={92} ry={11} fill="none" stroke={glaze} strokeOpacity={0.35} strokeWidth={1} />
            {SPOTS.map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r} 17 17)`}>
                <rect y={2} width={34} height={34} rx={6} fill="#000" opacity={0.2} />
                <rect width={34} height={34} rx={6} fill="#fffdf5" stroke="#cfc4a8" />
                <g transform="translate(1.4 1.4) scale(.78)">{ART[faces[i]]}</g>
              </g>
            ))}
            {/* The bowl only exists while a throw is on: it rests out of sight above the plate. */}
            <g data-bowl="" style={{ opacity: 0, transformOrigin: "120px 140px" }}>
              <rect x={97} y={57} width={46} height={12} rx={3} fill="#f7f4ec" stroke={glaze} strokeWidth={1.6} />
              <path d="M40 141C40 42 200 42 200 141Z" fill="#f7f4ec" stroke={glaze} strokeWidth={1.6} />
              <path d="M44 126Q120 112 196 126M42 133Q120 120 198 133" fill="none" stroke={glaze} strokeWidth={1.6} />
              {[70, 95, 120, 145, 170].map((x) => <circle key={x} cx={x} cy={96 + Math.abs(x - 120) * 0.16} r={4} fill="none" stroke={glaze} strokeWidth={1.5} />)}
              <path d="M150 74Q182 92 190 132" fill="none" stroke="#000" strokeOpacity={0.08} strokeWidth={10} strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </button>
      {caption && <output aria-live="polite" style={{ display: "block", marginTop: 4, fontSize: Math.max(11, width * 0.058), fontWeight: 600, letterSpacing: ".02em" }}>{faces.map((f) => BAU_CUA_NAMES[f]).join(" · ")}</output>}
    </div>
  )
}
