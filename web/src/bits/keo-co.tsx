// KeoCo: a tug of war as a comparison bar. The red ribbon tied at the middle of the rope slides toward the side with the bigger number, that team leans back and the other is dragged forward.
// From vnlogos Studio (https://vnlogos.com/studio/keo-co/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

/** Each side's share in whole percent, adding up to 100. */
export function split(a: number, b: number): [number, number] {
  const sum = Math.max(0, a) + Math.max(0, b)
  if (sum === 0) return [50, 50]
  const pa = Math.round((Math.max(0, a) / sum) * 100)
  return [pa, 100 - pa]
}

type Pose = { p: number; la: number; lb: number }
const KEYS = ["p", "la", "lb"] as const
// Where the rope sits (0 is all the way to A) and how far back each team leans, in degrees.
const aim = (a: number, b: number): Pose => {
  const [pa, pb] = split(a, b), adv = (pa - pb) / 100
  return { p: pb / 100, la: 14 + 18 * adv, lb: 14 - 18 * adv }
}
const pt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`

// The whole picture for one pose. `wob` (0 or 1) adds the heave of a team that never stops pulling.
function scene(W: number, H: number, n: number, pose: Pose, t: number, wob: number) {
  const ground = H - 12, fh = Math.min(H * 0.64, W * 0.2), u = fh / 44, sp = fh * 0.46
  const g = Math.max(W * 0.15, fh * 0.62), reach = g * 0.8
  const C = W / 2 + (pose.p - 0.5 + 0.015 * wob * Math.sin(t * 2.6)) * 2 * reach
  const teams = [0, 1].map((side) => Array.from({ length: n }, (_, i) => {
    const s = side ? -1 : 1
    const phi = ((side ? pose.lb : pose.la) + wob * 2.2 * Math.sin(t * 2.6 + i * 0.7 + side * 2.1)) * (Math.PI / 180)
    const c = Math.cos(phi), sn = Math.sin(phi), x0 = C - s * (g + i * sp)
    // Feet stay planted; the body above them tips back around the point between the feet.
    const at = (x: number, y: number, turn = true): [number, number] => {
      const lx = turn ? x * c + y * sn : x, ly = turn ? -x * sn + y * c : y
      return [x0 + s * u * lx, ground + u * ly]
    }
    const hip = pt(at(0, -17)), hand = at(7, -23)
    return { d: `M${pt(at(9, 0, false))}L${hip}L${pt(at(-7, 0, false))}M${hip}L${pt(at(0, -31))}L${pt(hand)}`, head: at(0.6, -37.5), hand }
  }))
  const [fa, fb] = [teams[0][0].hand, teams[1][0].hand], [la, lb] = [teams[0][n - 1].hand, teams[1][n - 1].hand]
  const tail = sp * 0.75
  // The spare rope behind each anchor drops to the ground.
  const rope = `M${pt([la[0] - tail, ground - 1])}Q${pt([la[0] - tail * 0.45, la[1] + 2])} ${pt(la)}L${pt(fa)}L${pt(fb)}L${pt(lb)}Q${pt([lb[0] + tail * 0.45, lb[1] + 2])} ${pt([lb[0] + tail, ground - 1])}`
  const ry = fa[1] + ((fb[1] - fa[1]) * (C - fa[0])) / (fb[0] - fa[0] || 1)
  const ribbon = `translate(${C.toFixed(1)} ${ry.toFixed(1)}) scale(${u.toFixed(3)}) rotate(${(wob * 7 * Math.sin(t * 3.3)).toFixed(1)})`
  return { teams, rope, ribbon, ground, u, marks: [W / 2 - reach, W / 2, W / 2 + reach] }
}

export type KeoCoProps = {
  /** The value of the left team. */
  a: number
  /** The value of the right team. */
  b: number
  /** Name of the left team. */
  labelA?: string
  /** Name of the right team. */
  labelB?: string
  /** Shirt colour of the left team. */
  colorA?: string
  /** Shirt colour of the right team. */
  colorB?: string
  /** Colour of the cloth tied at the middle of the rope. */
  ribbon?: string
  /** Colour of the rope. */
  rope?: string
  /** People on each side. */
  people?: number
  /** Height of the drawing in px. The width follows the container. */
  height?: number
  /** Keep the teams heaving when the numbers are not changing. */
  live?: boolean
  /** How the values are printed next to the team names. */
  format?: (value: number) => string
  className?: string
  style?: CSSProperties
}

export function KeoCo({ a, b, labelA = "Xóm Đông", labelB = "Xóm Tây", colorA = "#c8352a", colorB = "#2f6db3", ribbon = "#e0281e", rope = "#c9a26a", people = 3, height = 120, live = true, format = String, className, style }: KeoCoProps) {
  const svg = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(480)
  const n = Math.max(1, Math.round(people))
  // The loop owns the drawing after the first paint: render draws whatever pose it has reached.
  const cur = useRef<Pose>(aim(a, b))
  const vel = useRef<Pose>({ p: 0, la: 0, lb: 0 })

  useEffect(() => {
    const el = svg.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.max(200, Math.round(el.getBoundingClientRect().width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = svg.current
    if (!el) return
    const goal = aim(a, b), c = cur.current, v = vel.current
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const figs = el.querySelectorAll('[data-k="fig"]'), heads = el.querySelectorAll('[data-k="head"]'), ropes = el.querySelectorAll('[data-k="rope"]'), knot = el.querySelector('[data-k="ribbon"]')
    const paint = (t: number, wob: number) => {
      const sc = scene(W, height, n, c, t, wob)
      sc.teams.flat().forEach((f, i) => {
        figs[i].setAttribute("d", f.d)
        heads[i].setAttribute("cx", f.head[0].toFixed(1)); heads[i].setAttribute("cy", f.head[1].toFixed(1))
      })
      ropes.forEach((r) => r.setAttribute("d", sc.rope))
      knot?.setAttribute("transform", sc.ribbon)
    }
    if (calm) { Object.assign(c, goal); paint(0, 0); return }
    let raf = 0, seen = true, last = 0
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
      last = now
      // A spring a little short of critical damping: the rope jerks past the mark and settles back.
      for (const k of KEYS) { v[k] += ((goal[k] - c[k]) * 40 - v[k] * 9) * dt; c[k] += v[k] * dt }
      paint(now / 1000, live ? 1 : 0)
      const moving = KEYS.some((k) => Math.abs(goal[k] - c[k]) > 0.01 || Math.abs(v[k]) > 0.01)
      raf = seen && (live || moving) ? requestAnimationFrame(frame) : 0
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [a, b, W, n, live, height])

  const sc = scene(W, height, n, cur.current, 0, 0)
  const [pa, pb] = split(a, b)
  const side = (label: string, value: number, pct: number, color: string, end: boolean) => (
    <div style={{ textAlign: end ? "right" : "left", minWidth: 0 }}>
      <div style={{ fontSize: "0.78em", opacity: 0.72, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label} · {format(value)}</div>
      <div style={{ fontSize: "1.7em", fontWeight: 800, lineHeight: 1.1, color, fontVariantNumeric: "tabular-nums" }}>{pct}%</div>
    </div>
  )
  return (
    <div className={className} style={{ minWidth: 240, ...style }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        {side(labelA, a, pa, colorA, false)}
        {side(labelB, b, pb, colorB, true)}
      </div>
      <svg ref={svg} aria-hidden="true" width="100%" height={height} style={{ display: "block", overflow: "hidden" }} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M0 ${sc.ground + 0.5}H${W}`} stroke="currentColor" strokeOpacity=".22" />
        {/* The chalk line in the middle and the two lines a team must drag the ribbon past. */}
        {sc.marks.map((x, i) => <path key={i} d={`M${x.toFixed(1)} ${sc.ground - (i === 1 ? 10 : 5)}V${sc.ground + 6}`} stroke="currentColor" strokeOpacity={i === 1 ? 0.6 : 0.3} strokeWidth={i === 1 ? 2 : 1.5} />)}
        {sc.teams.map((team, s) => team.map((f, i) => (
          <g key={`${s}-${i}`} stroke={s ? colorB : colorA} fill={s ? colorB : colorA}>
            <path data-k="fig" d={f.d} strokeWidth={4.2 * sc.u} fill="none" />
            <circle data-k="head" cx={f.head[0].toFixed(1)} cy={f.head[1].toFixed(1)} r={4.6 * sc.u} stroke="none" />
          </g>
        )))}
        <path data-k="rope" d={sc.rope} stroke={rope} strokeWidth={3.4 * sc.u} />
        {/* Darker dashes along the rope read as its twisted strands. */}
        <path data-k="rope" d={sc.rope} stroke="#000" strokeOpacity=".3" strokeWidth={1.3 * sc.u} strokeDasharray={`${2 * sc.u} ${2.4 * sc.u}`} />
        <g data-k="ribbon" transform={sc.ribbon} fill={ribbon} stroke="none">
          <path d="M-1.5 2C-4 8-1 13-5.5 21L-2 21.6C1 14-1 8 1.5 2Z" />
          <path d="M1 2C3.5 7 1.5 11 5.5 17L8.4 15.6C4.5 10 5.5 6 3 1Z" opacity=".85" />
          <rect x="-3.2" y="-4.2" width="6.4" height="8.4" rx="1.6" />
        </g>
      </svg>
    </div>
  )
}
