// HoaDang: a river at night with paper lotus lanterns drifting downstream, each one a small flame and its broken reflection on the water. The pointer sends out ripples that push the lanterns aside.
// From vnlogos Studio (https://vnlogos.com/studio/hoa-dang/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// We look down at the river at a low angle, so every circle on the water is squashed to this.
const FLAT = 0.38
type Lamp = { x: number; lane: number; dy: number; vx: number; vy: number; d: number; c: number; ph: number }

// One lotus: back petals, the candle, front petals, then the flame light added on top so the paper glows.
function lotus(ctx: CanvasRenderingContext2D, R: number, color: string, fl: number) {
  const petal = (a: number, ring: number, lit: boolean) => {
    const [r0, reach, up, wd] = ring ? [0.12, 0.5, 0.6, 0.34] : [0.3, 1, 0.5, 0.46]
    const bx = Math.cos(a) * R * r0, by = Math.sin(a) * R * r0 * FLAT
    const tx = Math.cos(a) * R * reach, ty = Math.sin(a) * R * reach * FLAT - R * up
    const dx = tx - bx, dy = ty - by, len = Math.hypot(dx, dy) || 1, nx = (-dy / len) * R * wd, ny = (dx / len) * R * wd
    ctx.beginPath(); ctx.moveTo(bx, by)
    ctx.bezierCurveTo(bx + dx * 0.35 + nx, by + dy * 0.35 + ny, bx + dx * 0.8 + nx * 0.45, by + dy * 0.8 + ny * 0.45, tx, ty)
    ctx.bezierCurveTo(bx + dx * 0.8 - nx * 0.45, by + dy * 0.8 - ny * 0.45, bx + dx * 0.35 - nx, by + dy * 0.35 - ny, bx, by)
    ctx.fillStyle = color; ctx.fill()
    if (!lit) { ctx.fillStyle = "rgb(40 8 24 / .38)"; ctx.fill() }
    ctx.strokeStyle = "rgb(255 244 236 / .45)"; ctx.lineWidth = Math.max(0.6, R * 0.03); ctx.stroke()
  }
  const outer = Array.from({ length: 8 }, (_, i) => 0.2 + (i * Math.PI) / 4).sort((p, q) => Math.sin(p) - Math.sin(q))
  const inner = Array.from({ length: 5 }, (_, i) => 0.6 + (i * Math.PI * 2) / 5).sort((p, q) => Math.sin(p) - Math.sin(q))
  ctx.fillStyle = "rgb(0 0 0 / .35)"; ctx.beginPath(); ctx.ellipse(0, R * 0.08, R * 1.05, R * 1.05 * FLAT, 0, 0, Math.PI * 2); ctx.fill()
  outer.filter((a) => Math.sin(a) < 0).forEach((a) => petal(a, 0, false))
  inner.filter((a) => Math.sin(a) < 0).forEach((a) => petal(a, 1, false))
  // A short white candle and its flame.
  ctx.fillStyle = "#fbf3df"; ctx.fillRect(-R * 0.08, -R * 0.46, R * 0.16, R * 0.32)
  ctx.fillStyle = "#ffb347"; ctx.beginPath(); ctx.ellipse(0, -R * 0.62, R * 0.075, R * 0.17 * fl, 0, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = "#fff6cf"; ctx.beginPath(); ctx.ellipse(0, -R * 0.58, R * 0.04, R * 0.09 * fl, 0, 0, Math.PI * 2); ctx.fill()
  inner.filter((a) => Math.sin(a) >= 0).forEach((a) => petal(a, 1, true))
  outer.filter((a) => Math.sin(a) >= 0).forEach((a) => petal(a, 0, true))
  ctx.globalCompositeOperation = "lighter"
  const g = ctx.createRadialGradient(0, -R * 0.55, 0, 0, -R * 0.55, R * 1.5)
  g.addColorStop(0, `rgb(255 214 140 / ${0.45 * fl})`); g.addColorStop(0.35, `rgb(255 150 70 / ${0.22 * fl})`); g.addColorStop(1, "rgb(255 120 40 / 0)")
  ctx.fillStyle = g; ctx.fillRect(-R * 1.5, -R * 2.05, R * 3, R * 3)
  ctx.globalCompositeOperation = "source-over"
}

export type HoaDangProps = {
  /** How many lanterns are on the water. */
  count?: number
  /** How fast the river carries them. 1 is a slow current. */
  speed?: number
  /** Paper colours the lanterns are folded from. */
  colors?: string[]
  /** Colour of the water. */
  water?: string
  /** How far from the pointer lanterns are pushed away, in px. */
  radius?: number
  /** Content shown in front of the river. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function HoaDang({ count = 12, speed = 1, colors = ["#f4a3b5", "#f6c56b", "#ee7b72", "#f7d8df"], water = "#07101c", radius = 90, children, className, style }: HoaDangProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const key = colors.join("|")
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const cols = key.split("|")
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, last = 0, sky: CanvasGradient | null = null
    let lamps: Lamp[] = [], glints: number[][] = [], bank: number[] = []
    const ripples: { x: number; y: number; t: number }[] = []
    const mouse = { x: -9999, y: -9999, t: -9999, sx: -9999, sy: -9999 }
    const size = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const rand = rng(11)
      // Lanes spread from the far bank to the near edge; nearer lanterns are bigger and move faster.
      // Neighbouring lanes start far apart along the river so the near ones do not bunch up.
      lamps = Array.from({ length: count }, (_, i) => {
        const d = Math.min(1, (i + 0.15 + rand() * 0.7) / count)
        return { x: (((i * 0.618034 + rand() * 0.18) % 1) * w), lane: h * (0.2 + 0.74 * d), dy: 0, vx: 0, vy: 0, d, c: i % cols.length, ph: rand() * 6.28 }
      }).sort((p, q) => p.d - q.d)
      glints = Array.from({ length: Math.round((w * h) / 9000) }, () => [rand() * w, h * (0.14 + 0.86 * rand() ** 0.8), 6 + rand() * 22, rand() * 6.28])
      bank = Array.from({ length: 40 }, () => rand())
      sky = ctx.createLinearGradient(0, 0, 0, h)
      sky.addColorStop(0, "#1a2742"); sky.addColorStop(0.35, water); sky.addColorStop(1, water)
    }
    const draw = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0, t = now / 1000
      last = now
      const unit = Math.min(44, Math.max(16, Math.min(w, h * 1.6) * 0.05))
      ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = sky ?? water; ctx.fillRect(0, 0, w, h)
      // The far bank: a dark ragged line of trees and a few house lights.
      const top = h * 0.12, lit = top - Math.max(3, top * 0.14)
      ctx.fillStyle = "#02050a"; ctx.beginPath(); ctx.moveTo(0, top)
      bank.forEach((b, i) => ctx.lineTo((i / (bank.length - 1)) * w, top * (0.42 + 0.4 * (b + bank[(i + 1) % bank.length]) / 2)))
      ctx.lineTo(w, top); ctx.fill()
      bank.forEach((b, i) => {
        if (b < 0.82) return
        const x = (i / bank.length) * w + 6
        ctx.fillStyle = "rgb(255 190 110 / .75)"; ctx.fillRect(x, lit, 2, 2)
        ctx.fillStyle = "rgb(255 190 110 / .22)"; ctx.fillRect(x, top + 2, 2, 7)
      })
      // Moonlight glints, carried along a little slower than the lanterns.
      for (const [gx, gy, gl, gp] of glints) {
        const k = (gy - top) / (h - top), x = (((gx + t * 8 * speed * (0.4 + k)) % (w + 40)) + w + 40) % (w + 40) - 20
        ctx.fillStyle = `rgb(170 195 235 / ${(0.05 + 0.07 * Math.sin(t * 1.3 + gp) ** 2) * (0.5 + k)})`
        ctx.fillRect(x, gy, gl * (0.5 + k), 1)
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const e = (now - ripples[i].t) / 1600
        if (e > 1) { ripples.splice(i, 1); continue }
        ctx.strokeStyle = `rgb(200 220 255 / ${0.28 * (1 - e)})`; ctx.lineWidth = 1
        for (const f of [1, 0.66]) { ctx.beginPath(); ctx.ellipse(ripples[i].x, ripples[i].y, 6 + e * 110 * f, (6 + e * 110 * f) * FLAT, 0, 0, Math.PI * 2); ctx.stroke() }
      }
      const near = now - mouse.t < 700
      for (const L of lamps) {
        const R = unit * (0.45 + 0.85 * L.d), drift = (12 + 24 * L.d) * speed
        if (near) {
          // Push away from the pointer, measuring depth as if the water were seen from above.
          const dx = L.x - mouse.x, dy = (L.lane + L.dy - mouse.y) / FLAT, dist = Math.hypot(dx, dy)
          if (dist < radius * 1.6 && dist > 0) { const f = 900 * (1 - dist / (radius * 1.6)) ** 2 * dt; L.vx += (dx / dist) * f; L.vy += (dy / dist) * f * FLAT }
        }
        L.vx *= Math.exp(-dt * 1.4); L.vy *= Math.exp(-dt * 1.4)
        L.dy += L.vy * dt - L.dy * dt * 0.15
        L.x += (drift + L.vx) * dt
        if (L.x > w + R * 2) L.x -= w + R * 4
        if (L.x < -R * 2) L.x += w + R * 4
        const x = L.x, y = L.lane + L.dy + Math.sin(t * 1.4 + L.ph) * R * 0.04, fl = calm ? 1 : 0.86 + 0.1 * Math.sin(t * 9 + L.ph) + 0.05 * Math.sin(t * 23 + L.ph * 2)
        ctx.globalCompositeOperation = "lighter"
        // Warm light on the water around the lantern, then its reflection broken into slivers by the waves.
        ctx.save(); ctx.translate(x, y); ctx.scale(1, FLAT)
        const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 3)
        pool.addColorStop(0, `rgb(255 160 80 / ${0.2 * fl})`); pool.addColorStop(1, "rgb(255 140 60 / 0)")
        ctx.fillStyle = pool; ctx.fillRect(-R * 3, -R * 3, R * 6, R * 6); ctx.restore()
        for (let j = 0; j < 8; j++) {
          const k = j / 8, ww = R * (0.9 - k * 0.55), sx = Math.sin(t * 2.2 + j * 1.3 + L.ph) * R * (0.06 + 0.22 * k)
          ctx.fillStyle = `rgb(255 ${180 + j * 6} 110 / ${0.42 * (1 - k) * fl})`
          ctx.fillRect(x + sx - ww / 2, y + R * (0.25 + j * 0.22), ww, Math.max(1, R * 0.07))
        }
        ctx.globalCompositeOperation = "source-over"
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.1 + L.ph) * 0.03)
        lotus(ctx, R, cols[L.c], fl); ctx.restore()
      }
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const host = canvas.parentElement!
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.t = performance.now()
      if (Math.hypot(mouse.x - mouse.sx, mouse.y - mouse.sy) > 34 && ripples.length < 24) { ripples.push({ x: mouse.x, y: mouse.y, t: mouse.t }); mouse.sx = mouse.x; mouse.sy = mouse.y }
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen && !calm) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    if (!calm) host.addEventListener("pointermove", move)
    size()
    draw(0)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move) }
  }, [count, speed, key, water, radius])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: water, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
