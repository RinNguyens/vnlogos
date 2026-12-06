// VongLuoi: a net hammock (võng lưới) strung between two posts. Whatever you put in it lies in the net and sways gently; push it with the pointer, a tap or the keyboard and it swings harder, then slowly settles.
// From vnlogos Studio (https://vnlogos.com/studio/vong-luoi/). MIT.
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"

const css = `
.vnl-vong-luoi-push { position: absolute; left: 6px; top: 6px; z-index: 3; padding: .35em .8em; border: 0; border-radius: 99px; font: 600 12px/1.2 system-ui, sans-serif; background: #fffaf0; color: #2b1a12; clip-path: inset(50%); }
.vnl-vong-luoi-push:focus-visible { clip-path: none; }
`
const LEVELS = 8

// The net seen from the front: every cord fans out from the gathered ends and zigzags between two neighbouring
// depths, so neighbouring cords meet at the knots and leave the diamond mesh of a real net hammock between them.
function hammock(W: number, H: number, posts: boolean) {
  const pw = posts ? Math.max(8, H * 0.05) : 0
  const ay = H * 0.16, aL = posts ? pw * 1.6 : 2, aR = W - aL
  const rl = Math.min(W * 0.13, H * 0.45)
  const gL = { x: aL + rl, y: ay + rl * 0.5 }, gR = { x: aR - rl, y: ay + rl * 0.5 }
  const top = H * 0.1, deep = H * 0.5
  const cols = Math.max(8, Math.round((gR.x - gL.x) / 32) * 2)
  const at = (l: number, u: number) => [gL.x + (gR.x - gL.x) * u, gL.y + (top + ((deep - top) * l) / LEVELS) * Math.sin(Math.PI * u) ** 0.85]
  const f = (n: number) => n.toFixed(1)
  const cords = Array.from({ length: LEVELS }, (_, c) => Array.from({ length: cols + 1 }, (__, j) => { const [x, y] = at(c + ((c + j) % 2), j / cols); return `${j ? "L" : "M"}${f(x)} ${f(y)}` }).join(""))
  const rim = (l: number) => Array.from({ length: 33 }, (_, j) => { const [x, y] = at(l, j / 32); return `${j ? "L" : "M"}${f(x)} ${f(y)}` }).join("")
  // A rope sags a little under its own weight.
  const rope = (x0: number, x1: number, y1: number, d: number) => `M${f(x0)} ${f(ay)}Q${f((x0 + x1) / 2)} ${f((ay + y1) / 2 + d)} ${f(x1)} ${f(y1)}`
  const ropes = [-2, 0, 2].flatMap((d) => [rope(aL, gL.x, gL.y + d, 3 + d), rope(aR, gR.x, gR.y + d, 3 + d)])
  return { pw, ay, aL, aR, gL, gR, cords, ropes, top: rim(0), bottom: rim(LEVELS), lip: rim(LEVELS * 0.55), belly: at(LEVELS, 0.5)[1] }
}

export type VongLuoiProps = {
  /** What lies in the hammock. */
  children?: ReactNode
  /** Height in px. The width follows the container. */
  height?: number
  /** Colour of the net. */
  color?: string
  /** Colour of the ropes and the bindings at the ends. */
  rope?: string
  /** Colour of the posts. */
  post?: string
  /** Draw the two wooden posts. Without them the ropes run to the edges. */
  posts?: boolean
  /** Degrees of the gentle sway it keeps on its own. */
  sway?: number
  /** Seconds for one swing there and back. */
  period?: number
  /** Degrees the viewer stands off to one side. At 0 you face the net square on and the swing only shows as the belly rising and falling. */
  turn?: number
  /** Label of the push button keyboard users get. */
  pushLabel?: string
  className?: string
  style?: CSSProperties
}

export function VongLuoi({ children, height = 220, color = "#2f8a63", rope = "#c9a36a", post = "#6b4a32", posts = true, sway = 10, period = 2.6, turn = 18, pushLabel = "Đẩy võng", className, style }: VongLuoiProps) {
  const root = useRef<HTMLDivElement>(null), swing = useRef<HTMLDivElement>(null), shade = useRef<HTMLDivElement>(null)
  const kick = useRef<(v: number) => void>(() => undefined)
  const [W, setW] = useState(480)
  const H = height
  const g = useMemo(() => hammock(W, H, posts), [W, H, posts])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.max(200, Math.round(el.getBoundingClientRect().width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // A pendulum about the line between the two hooks: a steady idle sway, plus a damped swing that pushes add to.
  useEffect(() => {
    const el = root.current, sw = swing.current, sh = shade.current
    if (!el || !sw || !sh || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const w0 = (2 * Math.PI) / Math.max(0.5, period)
    let raf = 0, seen = true, last = 0, t = 0, phi = 0, vel = 0
    kick.current = (v) => { vel = Math.max(-120, Math.min(120, vel + v)) }
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now; t += dt
      vel += (-w0 * w0 * phi - 0.32 * vel) * dt
      phi += vel * dt
      if (Math.abs(phi) > 34) { phi = Math.sign(phi) * 34; vel = 0 }
      const th = sway * Math.sin(w0 * t) + phi
      // Positive is the belly swinging towards you: lower on screen, a touch bigger and lighter.
      sw.style.transform = `rotateX(${th.toFixed(2)}deg)`
      sw.style.filter = `brightness(${(1 + th / 160).toFixed(3)})`
      sh.style.transform = `translate(-50%, ${(th * 0.22).toFixed(1)}px) scale(${(1 - Math.abs(th) / 110).toFixed(3)})`
      if (seen) raf = requestAnimationFrame(frame)
      else last = 0
    }
    // Stroking down across the net pushes it away from the hooks; sideways strokes add to the swing it already has.
    const move = (e: PointerEvent) => {
      if (e.clientY - el.getBoundingClientRect().top < g.ay) return
      kick.current(Math.max(-24, Math.min(24, e.movementY)) * 1.4 + Math.min(20, Math.abs(e.movementX)) * 0.6 * (vel < 0 ? -1 : 1))
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    el.addEventListener("pointermove", move)
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointermove", move); kick.current = () => undefined }
  }, [sway, period, g.ay])

  const push = () => kick.current(75)
  const layer: CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" }
  const cord = (d: string, i: number, w = 1.3) => <path key={i} d={d} strokeWidth={w} />
  return (
    <div ref={root} className={className} onClick={push}
      style={{ position: "relative", height: H, overflow: "hidden", perspective: Math.max(W * 1.5, H * 3), perspectiveOrigin: `50% ${-H * 0.6}px`, cursor: "grab", ...style }}>
      <style href="vnl-vong-luoi" precedence="default">{css}</style>
      <button type="button" className="vnl-vong-luoi-push" onClick={(e) => { e.stopPropagation(); push() }}>{pushLabel}</button>
      <div ref={shade} aria-hidden="true" style={{ position: "absolute", left: "50%", top: H - 16, width: (g.gR.x - g.gL.x) * 0.55, height: 12, borderRadius: "50%", background: "radial-gradient(closest-side, rgb(0 0 0 / .28), transparent)", transform: "translateX(-50%)" }} />
      {/* Seen a little from the side, so the swing towards and away from you reads as a swing. */}
      <div style={{ position: "absolute", inset: 0, transform: `rotateY(${turn}deg) scale(${(1 - Math.abs(turn) / 140).toFixed(3)})`, transformStyle: "preserve-3d" }}>
        {posts && (
          <svg aria-hidden="true" width={W} height={H} style={layer}>
            {[g.aL, g.aR].map((x) => (
              <g key={x}>
                <rect x={x - g.pw / 2} y={g.ay - H * 0.09} width={g.pw} height={H} rx={g.pw * 0.25} fill={post} />
                <rect x={x - g.pw / 2} y={g.ay - H * 0.09} width={g.pw * 0.35} height={H} fill="#fff" opacity=".12" />
                <circle cx={x} cy={g.ay} r={g.pw * 0.32} fill="none" stroke={rope} strokeWidth={2} />
              </g>
            ))}
          </svg>
        )}
        <div ref={swing} style={{ position: "absolute", inset: 0, transformOrigin: `50% ${g.ay}px` }}>
          <svg aria-hidden="true" width={W} height={H} style={layer} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
            <g stroke={rope} strokeWidth={1.6}>{g.ropes.map((d, i) => <path key={i} d={d} />)}</g>
            {/* The far side of the net, seen through the mesh. */}
            <g opacity=".5">{g.cords.map((d, i) => cord(d, i))}{cord(g.top, -1, 2.2)}</g>
            {cord(g.bottom, -2, 2.2)}
          </svg>
          {children !== undefined && (
            <div style={{ position: "absolute", left: (g.gL.x + g.gR.x) / 2, bottom: H - g.belly + H * 0.03, transform: "translateX(-50%)" }}>{children}</div>
          )}
          {/* The near side wraps up over whatever lies in it. */}
          <svg aria-hidden="true" width={W} height={H} style={{ ...layer, pointerEvents: "none" }} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
            {g.cords.slice(Math.floor(LEVELS * 0.55)).map((d, i) => cord(d, i))}
            {cord(g.lip, -1, 2.6)}
            {cord(g.bottom, -2, 2.2)}
            {[g.gL, g.gR].map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={4.5} fill={rope} stroke="none" />)}
          </svg>
        </div>
      </div>
    </div>
  )
}
