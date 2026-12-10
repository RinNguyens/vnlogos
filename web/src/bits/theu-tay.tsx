// TheuTay: hand embroidery. Any SVG path is sewn onto linen in a wooden hoop one stitch at a time, in running, cross or satin stitch, with the needle leading the thread.
// From vnlogos Studio (https://vnlogos.com/studio/theu-tay/). MIT.
import { useEffect, useId, useRef, useState, type CSSProperties } from "react"

export type TheuTayStitch = "running" | "cross" | "satin"
/** One stitch: where the needle comes up, and where it goes back down. */
export type Stitch = [x1: number, y1: number, x2: number, y2: number]

/** A lotus on the water, the default design. */
export const THEU_TAY_LOTUS = "M60 18C70 32 72 52 60 70C48 52 50 32 60 18ZM58 71C44 67 33 51 35 32C46 40 54 53 58 71ZM62 71C76 67 87 51 85 32C74 40 66 53 62 71ZM56 73C38 76 21 66 15 51C30 50 46 58 56 73ZM64 73C82 76 99 66 105 51C90 50 74 58 64 73ZM33 84C47 79 73 79 87 84M45 91C54 88 66 88 75 91"

/** Lays stitches along runs of points spaced `step` apart on a path. Pure, so the points can come from anywhere. */
export function layStitches(runs: { x: number; y: number }[][], step: number, kind: TheuTayStitch, size: number): Stitch[] {
  const out: Stitch[] = []
  for (const run of runs) {
    if (run.length < 2) continue
    const len = (run.length - 1) * step
    const at = (s: number) => {
      const i = Math.min(run.length - 2, Math.max(0, Math.floor(s / step))), q = s / step - i
      const a = run[i], b = run[i + 1], dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1
      return { x: a.x + dx * q, y: a.y + dy * q, tx: dx / m, ty: dy / m }
    }
    if (kind === "running") {
      // A stitch on top, half a stitch hidden underneath: the dashes of a running stitch.
      for (let s = 0; s + size <= len; s += size * 1.5) { const a = at(s), b = at(s + size); out.push([a.x, a.y, b.x, b.y]) }
    } else if (kind === "cross") {
      // Each cross is two stitches, the "/" first and then the "\" over it, as cross-stitch is taught.
      for (let s = size * 0.4; s <= len; s += size * 0.85) {
        const c = at(s), h = size * 0.36, ax = (c.tx - c.ty) * h, ay = (c.ty + c.tx) * h, bx = (c.tx + c.ty) * h, by = (c.ty - c.tx) * h
        out.push([c.x - bx, c.y - by, c.x + bx, c.y + by], [c.x - ax, c.y - ay, c.x + ax, c.y + ay])
      }
    } else {
      // Satin: close parallel stitches across the line, a little slanted, all crossing the same way.
      for (let s = 0; s <= len; s += size * 0.16) {
        const c = at(s), h = size * 0.38, vx = -c.ty + c.tx * 0.33, vy = c.tx + c.ty * 0.33
        out.push([c.x - vx * h, c.y - vy * h, c.x + vx * h, c.y + vy * h])
      }
    }
  }
  return out
}

export type TheuTayProps = {
  /** The design, as SVG path data. Several shapes in one path are sewn one after another. */
  d?: string
  /** The coordinate box of the path. */
  viewBox?: string
  /** Which stitch to sew with. */
  stitch?: TheuTayStitch
  /** Length of one stitch in viewBox units (for satin, the width of the band). Defaults to a thirtieth of the viewBox width. */
  size?: number
  /** Colour of the thread. */
  color?: string
  /** Milliseconds for the whole design. Defaults to a pace that suits the stitch. */
  duration?: number
  /** Unpick it and sew it again, for ever. */
  loop?: boolean
  /** Stretch linen in a wooden hoop behind the design. */
  hoop?: boolean
  /** Colour of the linen. */
  fabric?: string
  /** Width in px. The height follows. */
  width?: number
  /** What a screen reader says for the finished piece. */
  label?: string
  /** Called once the last stitch is in. */
  onDone?: () => void
  /** Class on the root element. */
  className?: string
  /** Style on the root element. */
  style?: CSSProperties
}

const PACE = { running: 6000, cross: 8000, satin: 8000 }
const THREAD = { running: 0.26, cross: 0.17, satin: 0.2 }

export function TheuTay({ d = THEU_TAY_LOTUS, viewBox = "0 0 120 100", stitch = "running", size, color = "#c23a52", duration, loop = false, hoop = true, fabric = "#efe6d3", width = 280, label = "Hình thêu tay", onDone, className, style }: TheuTayProps) {
  const id = `vnl-theu-tay-${useId().replace(/[^a-z0-9]/gi, "")}`
  const [vx, vy, vw, vh] = viewBox.split(/[\s,]+/).map(Number)
  const unit = size ?? vw / 30, thread = unit * THREAD[stitch], ms = duration ?? PACE[stitch]
  const guide = useRef<SVGPathElement>(null), group = useRef<SVGGElement>(null), cur = useRef<SVGLineElement>(null)
  const needle = useRef<SVGGElement>(null), tail = useRef<SVGPathElement>(null)
  const [list, setList] = useState<{ st: Stitch[]; still: boolean } | null>(null)
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone })

  // Measuring a path needs the browser, so the stitches are laid out after the first paint.
  useEffect(() => {
    const path = guide.current
    if (!path) return
    const len = path.getTotalLength(), step = unit / 8, runs: { x: number; y: number }[][] = [[]]
    for (let s = 0; s <= len; s += step) {
      const q = path.getPointAtLength(s), run = runs[runs.length - 1]
      // A jump between samples is a new shape in the path: the thread is cut and starts again.
      if (run.length > 0 && Math.hypot(q.x - run[run.length - 1].x, q.y - run[run.length - 1].y) > step * 3) runs.push([])
      runs[runs.length - 1].push({ x: q.x, y: q.y })
    }
    setList({ st: layStitches(runs, step, stitch, unit), still: matchMedia("(prefers-reduced-motion: reduce)").matches })
  }, [d, stitch, unit])

  useEffect(() => {
    const g = group.current, line = cur.current, pin = needle.current, end = tail.current
    if (!list || !g || !line || !pin || !end) return
    if (list.still) { done.current?.(); return }
    const st = list.st, lines = [...g.querySelectorAll<SVGLineElement>("[data-st]")], N = st.length, slot = ms / Math.max(1, N), n = unit * 4.2
    let raf = 0, seen = false, last = 0, e = 0, shown = 0, fired = false
    const show = (k: number) => { for (; shown < k; shown++) lines[shown].setAttribute("visibility", "visible") }
    const frame = (now: number) => {
      e += last ? Math.min(100, now - last) : 0
      last = now
      if (e < ms) {
        const i = Math.min(N - 1, Math.floor(e / slot)), q = (e - i * slot) / slot, [x1, y1, x2, y2] = st[i]
        show(i)
        // Most of a slot the needle is on top pulling the thread through; the rest it travels underneath to the next hole.
        const up = q < 0.7, k = up ? q / 0.7 : 1, m = up ? 0 : (q - 0.7) / 0.3, nx = st[Math.min(N - 1, i + 1)]
        const tx = up ? x1 + (x2 - x1) * k : x2 + (nx[0] - x2) * m, ty = up ? y1 + (y2 - y1) * k : y2 + (nx[1] - y2) * m
        const a = Math.atan2(y2 - y1, x2 - x1), ex = tx - Math.cos(a) * n * 0.88, ey = ty - Math.sin(a) * n * 0.88
        line.setAttribute("x1", `${x1}`); line.setAttribute("y1", `${y1}`); line.setAttribute("x2", `${x1 + (x2 - x1) * k}`); line.setAttribute("y2", `${y1 + (y2 - y1) * k}`)
        line.setAttribute("visibility", "visible")
        pin.setAttribute("transform", `translate(${tx} ${ty}) rotate(${(a * 180) / Math.PI})`)
        pin.setAttribute("opacity", up ? "1" : "0.3")
        const sw = Math.sin(now / 400) * n * 0.25
        end.setAttribute("d", `M${ex} ${ey}Q${ex - Math.cos(a) * n * 0.6} ${ey + n * 0.5 + sw} ${ex - Math.cos(a) * n * 0.3 + sw} ${ey + n * 1.3}`)
        end.setAttribute("opacity", up ? "0.9" : "0")
      } else {
        show(N)
        line.setAttribute("visibility", "hidden"); pin.setAttribute("opacity", "0"); end.setAttribute("opacity", "0")
        if (!fired) { fired = true; done.current?.() }
        if (!loop) return
        // Rest on the finished piece, fade it, then start a fresh one.
        g.style.opacity = `${Math.max(0, 1 - (e - ms - 1800) / 600)}`
        if (e > ms + 2400) { lines.forEach((l) => l.setAttribute("visibility", "hidden")); shown = 0; e = 0; fired = false; g.style.opacity = "1" }
      }
      if (seen) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([en]) => { seen = en.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen) raf = requestAnimationFrame(frame) })
    io.observe(g)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [list, ms, loop, unit])

  const cx = vx + vw / 2, cy = vy + vh / 2, R = Math.max(vw, vh) * 0.52, ring = R * 0.075, c = vw / 110, n = unit * 4.2, t = unit * 0.11
  const box = hoop ? `${cx - R - ring * 1.3} ${cy - R - ring * 3.4} ${2 * (R + ring * 1.3)} ${2 * R + ring * 4.8}` : viewBox
  const threadStyle = { stroke: color, strokeWidth: thread, strokeLinecap: "round" } as const
  return (
    <svg role="img" aria-label={label} viewBox={box} className={className} style={{ display: "block", width, maxWidth: "100%", height: "auto", overflow: "visible", ...style }}>
      <defs>
        <pattern id={`${id}w`} width={c} height={c} patternUnits="userSpaceOnUse">
          <path d={`M0 ${c / 2}H${c}M${c / 2} 0V${c}`} stroke="rgb(90 60 30 / .08)" strokeWidth={c * 0.38} />
        </pattern>
        <radialGradient id={`${id}t`}><stop offset=".7" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#3a2410" stopOpacity=".16" /></radialGradient>
        <linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfcfd" /><stop offset=".5" stopColor="#c3c9cf" /><stop offset="1" stopColor="#7d858d" /></linearGradient>
        <filter id={`${id}s`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx={unit * 0.05} dy={unit * 0.08} stdDeviation={unit * 0.04} floodColor="#3a2410" floodOpacity=".45" />
        </filter>
      </defs>
      {hoop && (
        <g aria-hidden="true">
          {/* The brass screw that tightens the hoop, then linen stretched tight, then the two wooden rings. */}
          <rect x={cx - ring * 1.7} y={cy - R - ring * 3.1} width={ring * 3.4} height={ring * 0.7} rx={ring * 0.3} fill="#c9a34a" />
          <circle cx={cx + ring * 1.9} cy={cy - R - ring * 2.75} r={ring * 0.6} fill="#b58f3a" />
          <rect x={cx - ring * 0.9} y={cy - R - ring * 2.6} width={ring * 1.8} height={ring * 2} rx={ring * 0.3} fill="#a8743f" />
          <circle cx={cx} cy={cy} r={R} fill={fabric} />
          <circle cx={cx} cy={cy} r={R} fill={`url(#${id}w)`} />
          <circle cx={cx} cy={cy} r={R} fill={`url(#${id}t)`} />
          <circle cx={cx} cy={cy} r={R + ring * 0.5} fill="none" stroke="#c08a52" strokeWidth={ring} />
          <circle cx={cx} cy={cy} r={R + ring * 1.05} fill="none" stroke="#a06a36" strokeWidth={ring * 0.5} />
          <circle cx={cx} cy={cy} r={R + ring * 0.3} fill="none" stroke="#e2b77f" strokeWidth={ring * 0.18} opacity={0.7} />
        </g>
      )}
      <path ref={guide} d={d} fill="none" stroke="none" />
      <g ref={group} filter={`url(#${id}s)`} style={threadStyle}>
        {list?.st.map(([x1, y1, x2, y2], i) => (
          // Silk catches the light unevenly, so no two stitches are quite the same shade.
          <line key={i} data-st="" x1={x1} y1={y1} x2={x2} y2={y2} visibility={list.still ? "visible" : "hidden"} strokeOpacity={0.8 + 0.2 * Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1)} />
        ))}
        <line ref={cur} visibility="hidden" />
      </g>
      <g aria-hidden="true">
        <path ref={tail} fill="none" stroke={color} strokeWidth={thread * 0.7} opacity={0} />
        <g ref={needle} opacity={0}>
          <path d={`M0 0L${-n * 0.25} ${-t}H${-n}A${t} ${t} 0 0 0 ${-n} ${t}H${-n * 0.25}Z`} fill={`url(#${id}n)`} />
          <ellipse cx={-n * 0.88} rx={n * 0.06} ry={t * 0.45} fill="rgb(0 0 0 / .5)" />
        </g>
      </g>
    </svg>
  )
}
