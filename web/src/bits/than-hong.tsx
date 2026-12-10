// ThanHong: a bed of charcoal along the bottom of a block. The lumps glow and breathe, sparks fly up and die, and moving the pointer over it fans the coals brighter.
// From vnlogos Studio (https://vnlogos.com/studio/than-hong/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32): the same seed always piles the coals the same way.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
type Coal = { x: number; y: number; r: number; pts: number[]; ph: number; sp: number; back: boolean }
type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; ph: number }

export type ThanHongProps = {
  /** Colour of the glow and the sparks. */
  color?: string
  /** Colour behind the coals. Use "transparent" to keep your own. */
  background?: string
  /** Size of one lump of charcoal in px. */
  size?: number
  /** How many sparks fly: 0 is none, 1 is a steady fire. */
  sparks?: number
  /** Let the pointer fan the coals. */
  fan?: boolean
  /** A different seed piles the coals differently. */
  seed?: number
  /** Content shown in front of the fire. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function ThanHong({ color = "#ff6a1a", background = "#140c09", size = 34, sparks = 1, fan = true, seed = 5, children, className, style }: ThanHongProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, last = 0, wind = 0, due = 0
    let coals: Coal[] = []
    const fly: Spark[] = []
    const mouse = { x: -9999, px: 0, py: 0, fresh: true }
    const spawn = (x: number, age = 0) => fly.push({ x, y: h - size * (0.5 + Math.random()) - age * 70, vx: (Math.random() - 0.5) * 44, vy: -(50 + Math.random() * 120), age, life: 0.8 + Math.random() * 1.8, ph: Math.random() * 6.28 })
    const lay = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), rand = rng(seed)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      // Two rows of lumps, the back one sitting higher and a little cooler.
      coals = []
      const n = Math.ceil(w / (size * 0.78)) + 1
      for (const back of [true, false]) for (let i = 0; i < n; i++) {
        coals.push({ x: (i + (back ? 0.5 : 0) + (rand() - 0.5) * 0.4) * size * 0.78, y: h - size * (back ? 0.82 : 0.3) + (rand() - 0.5) * size * 0.2, r: size * (0.46 + rand() * 0.2), pts: Array.from({ length: 8 }, () => 0.72 + rand() * 0.4), ph: rand() * 6.28, sp: 0.5 + rand() * 1.1, back })
      }
    }
    const draw = (now: number) => {
      const t = now / 1000, dt = calm ? 0 : Math.max(0, Math.min(0.05, t - last))
      last = t
      wind *= Math.exp(-dt * 1.4)
      ctx.clearRect(0, 0, w, h)
      // Light adds up: where two glows overlap the orange climbs towards yellow, as embers do.
      ctx.globalCompositeOperation = "lighter"
      const bed = ctx.createLinearGradient(0, h, 0, h - size * 3.4)
      bed.addColorStop(0, color); bed.addColorStop(1, "rgb(0 0 0 / 0)")
      ctx.globalAlpha = Math.min(1, 0.36 + wind * 0.3 + 0.05 * Math.sin(t * 1.3)); ctx.fillStyle = bed; ctx.fillRect(0, h - size * 3.4, w, size * 3.4)
      for (const c of coals) {
        const near = Math.exp(-((c.x - mouse.x) ** 2) / 45000)
        const heat = Math.max(0.12, Math.min(1.25, (c.back ? 0.34 : 0.5) + 0.2 * Math.sin(t * c.sp + c.ph) + 0.12 * Math.sin(t * c.sp * 2.7 + c.ph * 3) + wind * (0.3 + near * 0.6)))
        ctx.beginPath()
        c.pts.forEach((k, i) => { const a = (i / c.pts.length) * 6.283; ctx.lineTo(c.x + Math.cos(a) * c.r * k, c.y + Math.sin(a) * c.r * k * 0.82) })
        ctx.closePath()
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.fillStyle = "#170d0a"; ctx.fill()
        ctx.globalCompositeOperation = "lighter"
        // A lump burns from underneath, so the glow sits low in it.
        const g = ctx.createRadialGradient(c.x, c.y + c.r * 0.35, 0, c.x, c.y + c.r * 0.35, c.r * 1.15)
        g.addColorStop(0, color); g.addColorStop(1, "rgb(0 0 0 / 0)")
        ctx.fillStyle = g; ctx.globalAlpha = Math.min(1, heat); ctx.fill()
        if (heat > 0.6) { ctx.globalAlpha = Math.min(1, (heat - 0.6) * 1.6); ctx.fill() }
        ctx.strokeStyle = color; ctx.lineWidth = 1.2; ctx.globalAlpha = Math.min(1, heat * 0.8); ctx.stroke()
        // The grey ash that settles on top of a lump as it cools.
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = Math.max(0, 0.2 * (1.1 - heat)); ctx.strokeStyle = "#d8cfc4"; ctx.lineWidth = 2
        ctx.beginPath(); ctx.ellipse(c.x, c.y - c.r * 0.1, c.r * 0.6, c.r * 0.48, 0, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke()
      }
      due += dt * sparks * (2.5 + wind * 26) * (w / 420)
      while (due >= 1) { due -= 1; spawn(wind > 0.15 && Math.random() < 0.7 ? mouse.x + (Math.random() - 0.5) * 160 : Math.random() * w) }
      ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = color; ctx.lineCap = "round"
      for (let i = fly.length - 1; i >= 0; i--) {
        const s = fly[i]
        s.age += dt
        if (s.age > s.life) { fly.splice(i, 1); continue }
        s.vy *= 1 - 0.35 * dt
        const vx = s.vx + Math.sin(s.age * 5 + s.ph) * 26, k = 1 - s.age / s.life
        s.x += vx * dt; s.y += s.vy * dt
        ctx.globalAlpha = k * k; ctx.lineWidth = 1 + k
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - vx * 0.035, s.y - s.vy * 0.035); ctx.stroke(); ctx.stroke()
      }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
      if (fan && !mouse.fresh) wind = Math.min(1, wind + Math.min(60, Math.hypot(x - mouse.px, y - mouse.py)) * 0.004)
      mouse.x = fan ? x : -9999; mouse.px = x; mouse.py = y; mouse.fresh = false
    }
    const leave = () => { mouse.x = -9999; mouse.fresh = true }
    const ro = new ResizeObserver(() => { lay(); if (calm) draw(1000) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen && !calm) raf = requestAnimationFrame(draw) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave)
    lay()
    // A few sparks already in the air, so the first frame (and the still one) is not empty.
    if (sparks > 0) for (let i = 0; i < 9; i++) spawn(Math.random() * w, Math.random() * 0.9)
    if (calm) draw(1000)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave) }
  }, [color, size, sparks, fan, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
