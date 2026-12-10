// LuoiCa: casting a net. Click, and a round cast net opens from that point, snaps taut, lands with a ripple and sinks as its weights draw it shut.
// From vnlogos Studio (https://vnlogos.com/studio/luoi-ca/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// The button is for the keyboard: out of sight until it is focused, then it casts at the centre.
const css = `
.vnl-luoi-ca-cast { position: absolute; left: 8px; bottom: 8px; z-index: 2; opacity: 0; pointer-events: none; font: inherit; padding: 4px 10px; border-radius: 6px; border: 1px solid currentColor; background: transparent; color: inherit; cursor: pointer; }
.vnl-luoi-ca-cast:focus-visible { opacity: 1; pointer-events: auto; }
`

export type LuoiCaProps = {
  /** What the net is cast over. Its box is the water. */
  children?: ReactNode
  /** Colour of the cord. Defaults to the text colour of the element. */
  color?: string
  /** Radius of the open net in px. It never grows past the box. */
  radius?: number
  /** Rings of mesh from the centre to the rim. */
  rings?: number
  /** Meshes around the rim. */
  spokes?: number
  /** Seconds between casts it makes on its own. 0 waits for a click. */
  every?: number
  /** Text of the keyboard button, which casts at the centre. */
  label?: string
  className?: string
  style?: CSSProperties
}

type Net = { cx: number; cy: number; born: number; p: Float32Array }

export function LuoiCa({ children, color, radius = 110, rings = 9, spokes = 28, every = 5, label = "Quăng lưới", className, style }: LuoiCaProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const throwIt = useRef<() => void>(() => {})
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    // An even count around the rim, so the diamonds of the mesh close on themselves.
    const S = Math.max(8, spokes + (spokes % 2)), R = Math.max(2, rings), N = (R + 1) * S
    let w = 0, h = 0, raf = 0, seen = true, running = false, next = 0, rad = radius, last = 0, owed = 0
    let nets: Net[] = []
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height; rad = Math.min(radius, Math.min(w, h) * 0.46)
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    // Each node holds where it is and where it was a step ago (its speed is the difference).
    const cast = (x: number, y: number, now: number) => {
      const p = new Float32Array(N * 4), turn = Math.random() * 6.28
      for (let r = 0; r <= R; r++) for (let s = 0; s < S; s++) {
        const i = (r * S + s) * 4, a = turn + (s / S) * 6.2832, k = r / R, v = rad * 0.135 * k
        // Bunched in the hand, every knot leaves with a speed that carries it just past its place, and a little spin.
        p[i] = calm ? x + Math.cos(a) * rad * k : x; p[i + 1] = calm ? y + Math.sin(a) * rad * k : y
        p[i + 2] = p[i] - (Math.cos(a) - Math.sin(a) * 0.3) * v; p[i + 3] = p[i + 1] - (Math.sin(a) + Math.cos(a) * 0.3) * v
      }
      nets.push({ cx: x, cy: y, born: now, p })
      if (calm) nets = nets.slice(-1)
      else if (nets.length > 4) nets.shift()
      next = now + every * 1000
      if (!running || calm) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw) }
    }
    // Cord only pulls: two knots further apart than the cord between them are drawn together, never pushed apart.
    const pull = (p: Float32Array, a: number, b: number, len: number, pinned: boolean) => {
      const dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], d = Math.hypot(dx, dy)
      if (d <= len) return
      const f = ((d - len) / d) * (pinned ? 1 : 0.5)
      p[a] += dx * f; p[a + 1] += dy * f
      if (!pinned) { p[b] -= dx * f; p[b + 1] -= dy * f }
    }
    const step = (net: Net, age: number) => {
      const p = net.p, seg = rad / R
      for (let i = S * 4; i < N * 4; i += 4) {
        let vx = (p[i] - p[i + 2]) * 0.9, vy = (p[i + 1] - p[i + 3]) * 0.9
        p[i + 2] = p[i]; p[i + 3] = p[i + 1]
        // Once it has landed, the lead weights on the rim sink first and draw the net shut.
        if (age > 0.9) { const k = Math.floor(i / 4 / S) / R; vx += (net.cx - p[i]) * 0.0018 * k * k; vy += (net.cy - p[i + 1]) * 0.0018 * k * k + 0.015 }
        p[i] += vx; p[i + 1] += vy
      }
      for (let n = 0; n < 3; n++) for (let r = 1; r <= R; r++) {
        const arc = 2 * Math.sin(Math.PI / S) * seg * r
        for (let s = 0; s < S; s++) { const i = (r * S + s) * 4; pull(p, i, ((r - 1) * S + s) * 4, seg, r === 1); pull(p, i, (r * S + ((s + 1) % S)) * 4, arc, false) }
      }
    }
    const draw = (now: number) => {
      running = true
      // The mesh is stepped sixty times a second whatever the screen's own rate is.
      owed = Math.min(50, owed + now - last); last = now
      const steps = Math.floor(owed / 16.6)
      owed -= steps * 16.6
      if (!calm && every > 0 && now > next) cast(w * (0.3 + Math.random() * 0.4), h * (0.35 + Math.random() * 0.3), now)
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = ctx.fillStyle = color || getComputedStyle(canvas).color
      ctx.lineJoin = "round"
      nets = nets.filter((net) => calm || now - net.born < 3300)
      for (const net of nets) {
        const age = calm ? 0.8 : (now - net.born) / 1000, p = net.p, rim = R * S * 4
        for (let n = 0; n < steps && !calm; n++) step(net, age)
        const fade = age < 1 ? 1 : Math.max(0, 1 - (age - 1) / 2.2)
        ctx.globalAlpha = fade * 0.8; ctx.lineWidth = 0.8; ctx.beginPath()
        for (let r = 0; r < R; r++) for (let s = r % 2; s < S; s += 2) {
          const a = (r * S + s) * 4, b = ((r + 1) * S + ((s + 1) % S)) * 4, c = ((r + 1) * S + ((s + S - 1) % S)) * 4
          ctx.moveTo(p[b], p[b + 1]); ctx.lineTo(p[a], p[a + 1]); ctx.lineTo(p[c], p[c + 1])
        }
        ctx.stroke()
        ctx.lineWidth = 1.5; ctx.beginPath()
        for (let s = 0; s < S; s++) ctx.lineTo(p[rim + s * 4], p[rim + s * 4 + 1])
        ctx.closePath(); ctx.stroke()
        ctx.beginPath()
        for (let s = 0; s < S; s += 2) { ctx.moveTo(p[rim + s * 4] + 1.9, p[rim + s * 4 + 1]); ctx.arc(p[rim + s * 4], p[rim + s * 4 + 1], 1.9, 0, 6.2832) }
        ctx.fill()
        if (age > 0.5 && age < 1.8) {
          const e = (age - 0.5) / 1.3
          ctx.globalAlpha = (1 - e) * 0.4; ctx.lineWidth = 1
          ctx.beginPath(); ctx.arc(net.cx, net.cy, rad * (1.02 + 0.32 * e), 0, 6.2832); ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
      running = seen && !calm && (nets.length > 0 || every > 0)
      if (running) raf = requestAnimationFrame(draw)
    }
    const down = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); cast(e.clientX - r.left, e.clientY - r.top, performance.now()) }
    throwIt.current = () => cast(w / 2, h / 2, performance.now())
    const ro = new ResizeObserver(() => { size(); if (calm) { nets = []; cast(w / 2, h / 2, 0) } })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); running = false; if (seen) raf = requestAnimationFrame(draw) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointerdown", down)
    size()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointerdown", down) }
  }, [color, radius, rings, spokes, every])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", cursor: "crosshair", ...style }}>
      <style href="vnl-luoi-ca" precedence="default">{css}</style>
      {children}
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" }} />
      <button type="button" className="vnl-luoi-ca-cast" onClick={() => throwIt.current()}>{label}</button>
    </div>
  )
}
