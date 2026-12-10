// ThuyenThung: a round basket boat (thuyền thúng) bobbing on small waves and slowly turning while the rower sculls with one oar. A loader for anything that takes a moment.
// From vnlogos Studio (https://vnlogos.com/studio/thuyen-thung/). MIT.
import { useEffect, useId, useRef, type CSSProperties } from "react"

export type ThuyenThungProps = {
  /** Width in px. The height follows. */
  size?: number
  /** How fast it bobs and turns. 1 is a calm morning sea. */
  speed?: number
  /** Colour of the tarred hull. */
  hull?: string
  /** Colour of the bamboo rim, the weave inside and the hat. */
  bamboo?: string
  /** Colour of the sea. */
  water?: string
  /** Someone in a conical hat sits inside and sculls. */
  rower?: boolean
  /** What a screen reader hears. */
  label?: string
  className?: string
  style?: CSSProperties
}

// The boat in viewBox units: a bowl whose rim is an ellipse seen from a little above.
const CX = 60, RIM = 48, RX = 34, RY = 9, DEEP = 20, SEA = 63
const f1 = (n: number) => n.toFixed(1)

// A point on the shell: θ goes round the rim (sin θ > 0 faces us), ψ goes down from the rim to the bottom.
const at = (th: number, ps: number) => [CX + RX * Math.cos(th) * Math.cos(ps), RIM + RY * Math.sin(th) * Math.cos(ps) + DEEP * Math.sin(ps)]

/** Everything that moves, for time t in seconds. Pure, so the server draws the same first frame. */
function frame(t: number, speed: number) {
  const spin = t * 0.55 * speed, s = t * speed
  // Ribs of the woven shell. The ones facing us show through the tar, the far ones are seen inside.
  let outer = "", inner = "", near = "", far = ""
  for (let i = 0; i < 22; i++) {
    const th = spin + (i / 22) * Math.PI * 2
    const front = Math.sin(th) > 0
    let d = ""
    for (let k = 0; k <= 6; k++) { const [x, y] = at(th, (k / 6) * Math.PI / 2); d += `${k ? "L" : "M"}${f1(x)} ${f1(y)}` }
    if (front) outer += d; else inner += d
    // The rim is bound with rattan every few hand-widths: those bands are what you see turning.
    if (i % 2 === 0) { const [x, y] = at(th, 0); const tick = `M${f1(x)} ${f1(y - 1.9)}V${f1(y + 1.9)}`; if (front) near += tick; else far += tick }
  }
  const wave = Array.from({ length: 25 }, (_, i) => { const x = i * 5; return `${i ? "L" : "M"}${x} ${f1(SEA - 1 + 1.4 * Math.sin(x * 0.11 - s * 2.4) + 0.7 * Math.sin(x * 0.23 + s * 1.5))}` }).join("") + "V84H0Z"
  const rings = [0, 0.5].map((o) => {
    const k = (s * 0.32 + o) % 1, rx = 34 + k * 26, ry = 5 + k * 4
    return { d: `M${f1(CX - rx)} ${SEA + 1}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(CX + rx)} ${SEA + 1}`, o: f1((1 - k) * 0.55) }
  })
  // Sculling: the oar sweeps side to side over the bow and its blade stays in the water.
  const a = Math.PI / 2 + 0.85 * Math.sin(s * 1.25)
  const oar = { x1: f1(CX - 5 * Math.cos(a)), y1: "46", x2: f1(CX + 46 * Math.cos(a)), y2: f1(72 + 2 * Math.sin(a)) }
  const grip = { x: f1(CX + 9 * Math.cos(a)), y: f1(49 + 0.4 * Math.sin(a)) }
  const bob = `translate(0 ${f1(1.8 * Math.sin(s * 2.1))}) rotate(${f1(4 * Math.sin(s * 1.6 + 0.6))} ${CX} ${SEA})`
  return { outer, inner, near, far, wave, rings, oar, grip, bob }
}

const bands = [0.38, 0.78, 1.15].map((p) => ({ y: RIM + DEEP * Math.sin(p), rx: RX * Math.cos(p), ry: RY * Math.cos(p) }))

export function ThuyenThung({ size = 132, speed = 1, hull = "#2b2019", bamboo = "#d2a865", water = "#3d8ea3", rower = true, label = "Đang tải", className, style }: ThuyenThungProps) {
  const id = useId().replace(/[^a-z0-9]/gi, "")
  const svg = useRef<SVGSVGElement>(null)
  const first = frame(0.7, speed)
  useEffect(() => {
    const el = svg.current
    if (!el) return
    const q = (k: string) => el.querySelector(`[data-k="${k}"]`)
    const paint = (t: number) => {
      const f = frame(t, speed)
      q("bob")?.setAttribute("transform", f.bob)
      for (const k of ["outer", "inner", "near", "far", "wave"] as const) q(k)?.setAttribute("d", f[k])
      f.rings.forEach((r, i) => { const n = q(`ring${i}`); n?.setAttribute("d", r.d); n?.setAttribute("opacity", r.o) })
      el.querySelectorAll("[data-k=oar]").forEach((o) => { for (const [k, v] of Object.entries(f.oar)) o.setAttribute(k, v) })
      el.querySelectorAll("[data-k=arm]").forEach((a) => { a.setAttribute("x2", f.grip.x); a.setAttribute("y2", f.grip.y) })
    }
    paint(0.7)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0, seen = true, start = -1
    const loop = (now: number) => {
      if (start < 0) start = now
      paint(0.7 + (now - start) / 1000)
      if (seen) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(loop) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [speed])
  return (
    <div role="status" className={className} style={{ position: "relative", display: "inline-block", width: size, lineHeight: 0, ...style }}>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" }}>{label}</span>
      <svg ref={svg} aria-hidden="true" viewBox="0 20 120 64" width="100%" style={{ display: "block", overflow: "visible" }} strokeLinecap="round" fill="none">
        <defs>
          <clipPath id={`${id}in`}><ellipse cx={CX} cy={RIM} rx={RX} ry={RY} /></clipPath>
          <clipPath id={`${id}out`}><path d={`M${CX - RX} ${RIM}A${RX} ${DEEP} 0 0 0 ${CX + RX} ${RIM}A${RX} ${RY} 0 0 1 ${CX - RX} ${RIM}Z`} /></clipPath>
          <linearGradient id={`${id}sh`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0.1" /><stop offset="1" stopColor="#000" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={`${id}sea`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={water} /><stop offset="1" stopColor={water} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g data-k="bob" transform={first.bob}>
          {/* Inside: bare bamboo weave, darker under the near rim. */}
          <g clipPath={`url(#${id}in)`}>
            <ellipse cx={CX} cy={RIM} rx={RX} ry={RY} fill={bamboo} />
            <path data-k="inner" d={first.inner} stroke={hull} strokeOpacity={0.35} strokeWidth={0.8} />
            {bands.map((b) => <path key={b.y} d={`M${f1(CX - b.rx)} ${f1(b.y)}A${f1(b.rx)} ${f1(b.ry)} 0 0 1 ${f1(CX + b.rx)} ${f1(b.y)}`} stroke={hull} strokeOpacity={0.3} strokeWidth={0.8} />)}
            <ellipse cx={CX} cy={RIM} rx={RX} ry={RY} fill={`url(#${id}sh)`} />
          </g>
          {/* Outside: tarred black, the weave only just showing through. */}
          <g clipPath={`url(#${id}out)`}>
            <rect x={CX - RX} y={RIM - RY} width={RX * 2} height={DEEP + RY + 2} fill={hull} />
            <path data-k="outer" d={first.outer} stroke={bamboo} strokeOpacity={0.2} strokeWidth={0.8} />
            {bands.map((b) => <path key={b.y} d={`M${f1(CX - b.rx)} ${f1(b.y)}A${f1(b.rx)} ${f1(b.ry)} 0 0 0 ${f1(CX + b.rx)} ${f1(b.y)}`} stroke={bamboo} strokeOpacity={0.16} strokeWidth={0.8} />)}
          </g>
          {/* The rim is a thick ring of split bamboo, lashed round. */}
          <ellipse cx={CX} cy={RIM} rx={RX} ry={RY} stroke={bamboo} strokeWidth={3.4} />
          <ellipse cx={CX} cy={RIM + 0.9} rx={RX - 1.6} ry={RY - 1} stroke={hull} strokeOpacity={0.35} strokeWidth={0.6} />
          <path data-k="far" d={first.far} stroke={hull} strokeOpacity={0.45} strokeWidth={1} />
          <path data-k="near" d={first.near} stroke={hull} strokeOpacity={0.8} strokeWidth={1.1} />
          {rower && (
            <g>
              <path d="M49.5 53Q49.5 43 60 41.8Q70.5 43 70.5 53Z" fill={hull} />
              <path d="M49.5 53Q49.5 43 60 41.8Q70.5 43 70.5 53Z" fill={water} fillOpacity={0.4} />
              {[hull, water].map((c, i) => (
                <g key={i} stroke={c} strokeOpacity={i ? 0.4 : 1} strokeWidth={2.6}>
                  <line data-k="arm" x1={54} y1={45.5} x2={first.grip.x} y2={first.grip.y} />
                  <line data-k="arm" x1={66} y1={45.5} x2={first.grip.x} y2={first.grip.y} />
                </g>
              ))}
              {/* Nón lá: a shallow cone with the ribs of its rings showing. */}
              <path d="M45.5 41.2L60 28.5L74.5 41.2Q60 44.2 45.5 41.2Z" fill={bamboo} stroke={hull} strokeWidth={0.7} strokeLinejoin="round" />
              <path d="M50.4 37.6Q60 39.6 69.6 37.6M54.6 33.9Q60 35.1 65.4 33.9" stroke={hull} strokeOpacity={0.4} strokeWidth={0.55} />
              <path d="M60 28.5L74.5 41.2Q67 42.9 60 42.9Z" fill="#000" fillOpacity={0.13} />
            </g>
          )}
          {rower && <line data-k="oar" {...first.oar} stroke={hull} strokeWidth={2.6} />}
          {rower && <line data-k="oar" {...first.oar} stroke={bamboo} strokeWidth={1.3} />}
        </g>
        <path data-k="wave" d={first.wave} fill={`url(#${id}sea)`} />
        {first.rings.map((r, i) => <path key={i} data-k={`ring${i}`} d={r.d} opacity={r.o} stroke="#fff" strokeOpacity={0.55} strokeWidth={0.7} />)}
      </svg>
    </div>
  )
}
