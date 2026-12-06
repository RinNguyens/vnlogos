// RongRan: rồng rắn lên mây. A line of children, each holding on to the one in front, follows the pointer in a snaking line; left alone the leader wanders by itself.
// From vnlogos Studio (https://vnlogos.com/studio/rong-ran/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type RongRanProps = {
  /** How many children in the line. */
  count?: number
  /** Height of one child in px. */
  size?: number
  /** Shirt colours, taken in turn down the line. */
  colors?: string[]
  /** Distance between two children, as a share of their height. */
  gap?: number
  /** How fast the leader walks. 1 is a child's trot. */
  speed?: number
  /** Colour of legs and shadows. Defaults to the text colour. */
  color?: string
  /** Content shown in front of the children. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

const SHIRTS = ["#e2432f", "#f2b632", "#2f9e6e", "#2b7fc4", "#e87aa4", "#f4efe4"]
type Kid = { x: number; y: number; walk: number; face: number }

export function RongRan({ count = 8, size = 30, colors = SHIRTS, gap = 0.62, speed = 1, color, children, className, style }: RongRanProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const s = size / 30, step = size * gap
    let w = 0, h = 0, raf = 0, seen = true, last = 0, kids: Kid[] = []
    const mouse = { x: 0, y: 0, on: false }
    const place = () => {
      // Start as a loose S across the middle, so the still picture already reads as a line.
      kids = Array.from({ length: count }, (_, i) => ({ x: w / 2 + (count / 2 - i) * step * 0.9, y: h / 2 + size * 0.45 + Math.sin(i * 0.8) * Math.min(h * 0.16, size * 0.7), walk: i * 4, face: 1 }))
    }
    const size2 = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      place()
    }
    const kid = (k: Kid, i: number, ink: string) => {
      const swing = Math.sin(k.walk * 0.32), y = k.y - Math.abs(swing) * 1.6 * s, f = k.face
      ctx.fillStyle = ink; ctx.globalAlpha = 0.18
      ctx.beginPath(); ctx.ellipse(k.x, k.y, 7 * s, 2.3 * s, 0, 0, 7); ctx.fill()
      ctx.globalAlpha = 1; ctx.strokeStyle = ink; ctx.lineWidth = 2.6 * s; ctx.lineCap = "round"
      ctx.beginPath()
      ctx.moveTo(k.x - 2.4 * s, y - 8 * s); ctx.lineTo(k.x - 2.4 * s + swing * 3 * s, k.y - s)
      ctx.moveTo(k.x + 2.4 * s, y - 8 * s); ctx.lineTo(k.x + 2.4 * s - swing * 3 * s, k.y - s)
      ctx.stroke()
      ctx.fillStyle = colors[i % colors.length]
      ctx.beginPath(); ctx.ellipse(k.x, y - 13.5 * s, 5.6 * s, 7.2 * s, 0, 0, 7); ctx.fill()
      // Arms: the leader spreads them, everyone else holds the shirt in front.
      ctx.strokeStyle = "#f1c9a5"; ctx.lineWidth = 2.2 * s
      ctx.beginPath()
      if (i === 0) { ctx.moveTo(k.x - 4 * s, y - 16 * s); ctx.lineTo(k.x - 11 * s, y - 19 * s + swing * 2 * s); ctx.moveTo(k.x + 4 * s, y - 16 * s); ctx.lineTo(k.x + 11 * s, y - 19 * s - swing * 2 * s) }
      else { const p = kids[i - 1]; ctx.moveTo(k.x + f * 3 * s, y - 16 * s); ctx.lineTo(p.x - p.face * 3 * s, p.y - 14 * s) }
      ctx.stroke()
      ctx.fillStyle = "#f1c9a5"
      ctx.beginPath(); ctx.arc(k.x, y - 25 * s, 5.2 * s, 0, 7); ctx.fill()
      // Hair sits a little to the back of the head, which is what shows the way they face.
      ctx.fillStyle = "#2a1d18"
      ctx.beginPath(); ctx.arc(k.x - f * 1.1 * s, y - 26 * s, 5.4 * s, Math.PI * (f > 0 ? 0.95 : 1.05) - (f > 0 ? 0 : 0.25), Math.PI * 2 + (f > 0 ? 0.2 : 0)); ctx.fill()
    }
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000), t = now / 1000
      last = now
      const lead = kids[0]
      if (!calm && count > 0) {
        const m = size * 0.6
        const tx = mouse.on ? mouse.x : w / 2 + Math.cos(t * 0.45 * speed) * (w / 2 - m * 2), ty = mouse.on ? mouse.y + size * 0.5 : h / 2 + size * 0.45 + Math.sin(t * 0.8 * speed) * Math.max(0, h / 2 - size * 0.9)
        const dx = tx - lead.x, dy = ty - lead.y, d = Math.hypot(dx, dy), go = Math.min(d, 150 * speed * s * dt * Math.min(1, d / 30 + 0.25))
        if (d > 3) { lead.x += (dx / d) * go; lead.y += (dy / d) * go; lead.walk += go / s; if (Math.abs(dx) > 2) lead.face = Math.sign(dx) }
        lead.x = Math.max(m, Math.min(w - m, lead.x)); lead.y = Math.max(size, Math.min(h - 3, lead.y))
        for (let i = 1; i < kids.length; i++) {
          // Each child is pulled only when the arm in front goes taut.
          const k = kids[i], p = kids[i - 1], ex = p.x - k.x, ey = p.y - k.y, e = Math.hypot(ex, ey)
          if (e > step) { const pull = e - step; k.x += (ex / e) * pull; k.y += (ey / e) * pull; k.walk += pull / s }
          if (Math.abs(ex) > 2) k.face = Math.sign(ex)
        }
      }
      ctx.clearRect(0, 0, w, h)
      const ink = color || getComputedStyle(canvas).color
      kids.map((k, i) => ({ k, i })).sort((a, b) => a.k.y - b.k.y).forEach(({ k, i }) => kid(k, i, ink))
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true }
    const leave = () => { mouse.on = false }
    const ro = new ResizeObserver(() => { size2(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen) raf = requestAnimationFrame(draw) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave)
    size2()
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave) }
  }, [count, size, colors, gap, speed, color])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", minHeight: size * 2.2, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
