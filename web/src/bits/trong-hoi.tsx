// TrongHoi: a festival drum you press like a button. The stick comes down, the hide dips and rings of sound travel out; strike the middle for "tùng", the rim for "cắc".
// From vnlogos Studio (https://vnlogos.com/studio/trong-hoi/). MIT.
import { useId, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react"

/** Where the stick landed: the middle of the hide or the wooden rim. */
export type DrumHit = "tung" | "cac"

export type TrongHoiProps = {
  /** Called on every beat with where the stick landed and how many beats so far. */
  onBeat?: (hit: DrumHit, count: number) => void
  /** Width in px. The drum is as tall as it is wide. */
  size?: number
  /** Lacquer of the drum body. */
  color?: string
  /** Colour of the buffalo hide on top. */
  skin?: string
  /** Colour of the bands, the studs and the rings of sound. */
  gold?: string
  /** Float the sound of each beat ("tùng", "cắc") above the drum. */
  words?: boolean
  /** What a screen reader says for the drum. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

// Everything is drawn in a 200 × 200 box. The hide is an ellipse because we look down on the drum.
const S = { cx: 100, cy: 92, rx: 66, ry: 20 }
const RIM = { x: 150, y: 79 }
// The stick pivots at the drummer's grip. At rest it is raised; on a "cắc" it slides over to the rim.
const REST = "translate(0px, 0px) rotate(30deg)"
const HIT: Record<DrumHit, string> = { tung: "translate(0px, 0px) rotate(0deg)", cac: "translate(50px, -13px) rotate(0deg)" }
const f = (n: number) => +n.toFixed(2)
// Round studs that pin the hide, along the front half of each rim.
const studs = (cy: number, rx: number) => Array.from({ length: 15 }, (_, i) => { const a = ((i + 0.5) / 15) * Math.PI; return [f(100 - rx * Math.cos(a)), f(cy + 21 * Math.sin(a))] })
// The staves of the barrel: each one follows the bulge from the top rim to the bottom rim.
const STAVES = Array.from({ length: 9 }, (_, i) => {
  const p = ((i - 4) / 4) * 1.3, s = Math.sin(p), c = Math.cos(p)
  const top = [100 + 66 * s, 92 + 20 * c], bot = [100 + 66 * s, 162 + 20 * c], mid = [100 + 77 * s, 127 + 23 * c]
  return `M${f(top[0])} ${f(top[1])}Q${f(2 * mid[0] - (top[0] + bot[0]) / 2)} ${f(2 * mid[1] - (top[1] + bot[1]) / 2)} ${f(bot[0])} ${f(bot[1])}`
})
const BARREL = "M34 92C20 115 20 139 34 162A66 20 0 0 0 166 162C180 139 180 115 166 92Z"

export function TrongHoi({ onBeat, size = 180, color = "#b3241b", skin = "#e8d1a0", gold = "#e3b04b", words = true, ariaLabel = "Đánh trống", className, style }: TrongHoiProps) {
  const id = `vnl-trong-${useId().replace(/[^a-z0-9]/gi, "")}`
  const svg = useRef<SVGSVGElement>(null)
  const count = useRef(0)

  const beat = (hit: DrumHit) => {
    const n = ++count.current
    onBeat?.(hit, n)
    const el = svg.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const one = (k: string) => el.querySelector<SVGElement>(`[data-k="${k}"]`)
    const all = (k: string) => el.querySelectorAll<SVGElement>(`[data-k="${k}"]`)
    // Fast down, slow back up: the stick bounces off the hide.
    one("stick")?.animate([{ transform: REST, easing: "cubic-bezier(.6, 0, 1, .5)" }, { transform: HIT[hit], offset: 0.16, easing: "cubic-bezier(.2, .7, .3, 1)" }, { transform: REST }], { duration: 470 })
    const land = { delay: 70, easing: "ease-out" }
    if (hit === "tung") {
      one("drum")?.animate([{ transform: "translateY(0px) scale(1, 1)" }, { transform: "translateY(1.6px) scale(1.012, .984)", offset: 0.25 }, { transform: "translateY(0px) scale(1, 1)" }], { duration: 320, ...land })
      one("dent")?.animate([{ opacity: 0 }, { opacity: 0.65, offset: 0.12 }, { opacity: 0 }], { duration: 460, ...land })
      const rings = all("ring")
      ;[0, 1].forEach((j) => rings[(2 * n + j) % rings.length].animate(
        [{ transform: "scale(.25)", opacity: 0.95 }, { transform: `scale(${j ? 1.7 : 2.3})`, opacity: 0 }],
        { duration: 950 - j * 200, delay: 70 + j * 140, easing: "cubic-bezier(.15, .6, .3, 1)" }))
    } else {
      one("tick")?.animate([{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(2.4)", opacity: 0 }], { duration: 380, ...land })
      one("drum")?.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(-1deg)", offset: 0.3 }, { transform: "rotate(0deg)" }], { duration: 220, ...land })
    }
    if (!words) return
    const texts = all("word"), t = texts[n % texts.length]
    t.textContent = hit === "tung" ? "tùng" : "cắc"
    t.setAttribute("x", String(hit === "tung" ? 100 + ((n % 3) - 1) * 16 : 162))
    t.setAttribute("y", hit === "tung" ? "52" : "62")
    t.animate([{ opacity: 0, transform: "translateY(8px) scale(.7)" }, { opacity: 1, transform: "translateY(-4px) scale(1)", offset: 0.22 }, { opacity: 0, transform: "translateY(-30px) scale(1.06)" }], { duration: 850, ...land })
  }

  const down = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 200 - S.cx, y = ((e.clientY - r.top) / r.height) * 200 - S.cy
    const d = (x / S.rx) ** 2 + (y / S.ry) ** 2
    beat(d > 0.62 && d < 1.7 ? "cac" : "tung")
  }

  const fit: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" }
  return (
    <button type="button" aria-label={ariaLabel} onPointerDown={down} onClick={(e) => { if (e.detail === 0) beat("tung") }} className={className}
      style={{ display: "inline-block", width: size, height: size, padding: 0, border: 0, borderRadius: size * 0.08, background: "transparent", color: "inherit", cursor: "pointer", touchAction: "manipulation", WebkitTapHighlightColor: "transparent", ...style }}>
      <svg ref={svg} viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
        <defs>
          <linearGradient id={`${id}-shade`} x1="0" x2="1">
            <stop offset="0" stopColor="#000" stopOpacity=".5" /><stop offset=".24" stopColor="#000" stopOpacity=".06" />
            <stop offset=".4" stopColor="#fff" stopOpacity=".24" /><stop offset=".55" stopColor="#fff" stopOpacity="0" />
            <stop offset=".84" stopColor="#000" stopOpacity=".26" /><stop offset="1" stopColor="#000" stopOpacity=".55" />
          </linearGradient>
          <radialGradient id={`${id}-hide`} cx=".45" cy=".4" r=".62">
            <stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1d08" stopOpacity=".32" />
          </radialGradient>
          <radialGradient id={`${id}-dent`}>
            <stop offset="0" stopColor="#2a1406" stopOpacity=".7" /><stop offset="1" stopColor="#2a1406" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="100" cy="194" rx="74" ry="6" fill="#000" opacity=".28" />
        {/* The low wooden stand. */}
        <path d="M62 168 48 196M138 168 152 196M100 176V197" stroke="#5b3a22" strokeWidth="7" strokeLinecap="round" fill="none" />
        <g data-k="drum" style={{ transformBox: "view-box", transformOrigin: "100px 182px" }}>
          <path d={BARREL} fill={color} />
          <path d={BARREL} fill={`url(#${id}-shade)`} />
          <g stroke="#000" strokeOpacity=".16" strokeWidth="1" fill="none">{STAVES.map((d) => <path key={d} d={d} />)}</g>
          <path d="M30 101A70 21 0 0 0 170 101M30 153A70 21 0 0 0 170 153" stroke={gold} strokeWidth="3.2" fill="none" />
          {[...studs(95, 67.5), ...studs(158, 67)].map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="2.3" fill={gold} stroke="#3a1a0c" strokeOpacity=".5" strokeWidth=".7" />)}
          <ellipse cx={S.cx} cy={S.cy} rx={S.rx + 1.5} ry={S.ry + 1.2} fill={skin} />
          <ellipse cx={S.cx} cy={S.cy} rx={S.rx + 1.5} ry={S.ry + 1.2} fill="none" stroke="#000" strokeOpacity=".18" strokeWidth="2.5" />
          <ellipse cx={S.cx} cy={S.cy} rx={S.rx - 2} ry={S.ry - 1} fill={`url(#${id}-hide)`} />
          {/* Where every drummer strikes, the hide is darker. */}
          <ellipse cx={S.cx + 3} cy={S.cy + 1} rx="21" ry="6.5" fill="#5a3010" opacity=".14" />
          <ellipse data-k="dent" cx={S.cx + 2} cy={S.cy + 1} rx="42" ry="13" fill={`url(#${id}-dent)`} opacity="0" />
        </g>
        <g fill="none" stroke={gold} strokeWidth="2">
          {[0, 1, 2, 3].map((i) => <ellipse key={i} data-k="ring" cx={S.cx} cy={S.cy} rx={S.rx} ry={S.ry} opacity="0" vectorEffect="non-scaling-stroke" style={fit} />)}
          <circle data-k="tick" cx={RIM.x} cy={RIM.y} r="8" opacity="0" vectorEffect="non-scaling-stroke" style={fit} />
        </g>
        {/* The stick, drawn in its striking pose and lifted by REST. The head is wrapped in red cloth. */}
        <g data-k="stick" style={{ transformBox: "view-box", transformOrigin: "178px 30px", transform: REST }}>
          <path d="M104 89 187 23" stroke="#3a2412" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M104 89 187 23" stroke="#a4723f" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="103" cy="89" rx="8.5" ry="7" fill="#c8261c" transform="rotate(-38 103 89)" />
          <ellipse cx="101" cy="87.5" rx="3.5" ry="2.4" fill="#fff" opacity=".28" transform="rotate(-38 101 87.5)" />
        </g>
        {words && (
          <g fill={gold} stroke="#1a0d06" strokeOpacity=".45" strokeWidth="3" paintOrder="stroke" textAnchor="middle" style={{ font: "italic 700 21px Georgia, 'Times New Roman', serif" }}>
            {[0, 1, 2].map((i) => <text key={i} data-k="word" x="100" y="52" opacity="0" style={fit} />)}
          </g>
        )}
      </svg>
    </button>
  )
}
