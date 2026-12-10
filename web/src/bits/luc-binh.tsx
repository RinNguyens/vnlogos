// LucBinh: the surface of a river in the Mekong delta, seen from above. Rafts of water hyacinth, glossy leaves and a few lilac flowers, drift down with the silt-brown current among fine lines of flow.
// From vnlogos Studio (https://vnlogos.com/studio/luc-binh/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32): the same seed always sends the same rafts down.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

type Raft = { x: number; y: number; r: number; rot: number; spin: number; ph: number; img: HTMLCanvasElement }
type Streak = { x: number; y: number; len: number; sp: number; ph: number; pale: boolean }

export type LucBinhProps = {
  /** How many rafts of hyacinth are on the water at once. */
  clumps?: number
  /** Speed of the current. 1 is a slow tide; 0 is slack water. */
  speed?: number
  /** Colour of the leaves. */
  color?: string
  /** Colour of the flowers. */
  flower?: string
  /** Colour of the water. */
  water?: string
  /** A different seed sends different rafts down. */
  seed?: number
  /** Content shown in front of the river. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function LucBinh({ clumps = 7, speed = 1, color = "#5b9a3f", flower = "#b9a2e6", water = "#8f7452", seed = 3, children, className, style }: LucBinhProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, last = 0
    let rafts: Raft[] = [], streaks: Streak[] = []
    // One raft, painted once on its own small canvas: a few rosettes of round leaves, some with a flower spike.
    const paint = (R: number, rand: () => number) => {
      const img = document.createElement("canvas"), d = Math.min(2, devicePixelRatio || 1), S = Math.ceil(R * 2 + 24)
      img.width = img.height = Math.round(S * d)
      const g = img.getContext("2d")
      if (!g) return img
      g.setTransform(d, 0, 0, d, (S / 2) * d, (S / 2) * d)
      const n = Math.max(2, Math.round((R * R) / 260))
      for (let i = 0; i < n; i++) {
        const far = i ? Math.sqrt(rand()) * R * 0.66 : 0, dir = rand() * 6.28, ox = Math.cos(dir) * far, oy = Math.sin(dir) * far
        const leaves = 6 + Math.floor(rand() * 3), ls = 5.5 + rand() * 4, turn = rand() * 6.28
        for (let k = 0; k < leaves; k++) {
          const a = turn + (k / leaves) * 6.283 + (rand() - 0.5) * 0.4, shade = rand() - 0.5
          g.save()
          g.translate(ox + Math.cos(a) * ls * 1.2, oy + Math.sin(a) * ls * 1.2); g.rotate(a)
          g.shadowColor = "rgb(20 12 4 / .45)"; g.shadowBlur = 5
          g.fillStyle = color
          g.beginPath(); g.ellipse(ls * 0.1, 0, ls, ls * 0.8, 0, 0, 6.3); g.fill()
          g.shadowColor = "transparent"
          g.globalAlpha = Math.abs(shade) * 0.5; g.fillStyle = shade > 0 ? "#e9ffb0" : "#0a2a10"; g.fill()
          g.globalAlpha = 0.3; g.strokeStyle = "#f4ffd8"; g.lineWidth = 0.8
          g.beginPath(); g.moveTo(-ls * 0.7, 0); g.lineTo(ls * 0.9, 0); g.stroke()
          // These leaves are waxy: each one carries a small highlight.
          g.globalAlpha = 0.22; g.fillStyle = "#fff"
          g.beginPath(); g.ellipse(ls * 0.3, -ls * 0.28, ls * 0.34, ls * 0.16, 0.3, 0, 6.3); g.fill()
          g.restore()
        }
        if (rand() < 0.45) {
          g.fillStyle = flower
          for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(ox + Math.cos(k * 1.05) * 3.4, oy + Math.sin(k * 1.05) * 3.4, 2.5, 0, 6.3); g.fill() }
          g.beginPath(); g.arc(ox, oy, 2.6, 0, 6.3); g.fill()
          g.fillStyle = "#f3d24a"; g.beginPath(); g.arc(ox, oy - 0.6, 1, 0, 6.3); g.fill()
        }
      }
      return img
    }
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const rand = rng(seed), unit = Math.min(1.2, Math.max(0.55, Math.min(w, h) / 380))
      rafts = Array.from({ length: clumps }, (_, i) => {
        const R = (20 + rand() * 34) * unit
        return { x: ((i + rand() * 0.8) / clumps) * (w + 160) - 80, y: h * (0.08 + rand() * 0.84), r: R, rot: rand() * 6.28, spin: (rand() - 0.5) * 0.12, ph: rand() * 6.28, img: paint(R, rand) }
      })
      streaks = Array.from({ length: Math.round((w * h) / 2600) }, () => ({ x: rand() * w, y: rand() * h, len: 30 + rand() * 90, sp: 34 + rand() * 30, ph: rand() * 6.28, pale: rand() < 0.6 }))
    }
    // Every streak follows the same slow bends in the stream, so the water reads as one body moving.
    const lift = (x: number, y: number) => y + 7 * Math.sin(x * 0.008 + y * 0.01) + 3 * Math.sin(x * 0.021 + 1.7)
    const draw = (now: number) => {
      const t = now / 1000, dt = calm ? 0 : Math.min(0.05, (now - last) / 1000) * speed
      last = now
      ctx.globalAlpha = 1; ctx.fillStyle = water; ctx.fillRect(0, 0, w, h)
      ctx.lineCap = "round"
      for (const pale of [true, false]) {
        ctx.beginPath()
        for (const s of streaks) {
          if (pale) s.x = s.x > w + 20 ? -s.len - 20 : s.x + s.sp * dt
          if (s.pale !== pale) continue
          ctx.moveTo(s.x, lift(s.x, s.y)); ctx.quadraticCurveTo(s.x + s.len / 2, lift(s.x + s.len / 2, s.y), s.x + s.len, lift(s.x + s.len, s.y))
        }
        ctx.strokeStyle = pale ? "#fff" : "#2a1a08"; ctx.globalAlpha = pale ? 0.13 : 0.1; ctx.lineWidth = pale ? 1 : 1.4
        ctx.stroke()
      }
      for (const c of rafts) {
        // The current runs faster in midstream than along the banks.
        c.x += (22 + 16 * (1 - Math.abs((2 * c.y) / Math.max(h, 1) - 1))) * dt
        c.y += Math.sin(t * 0.2 + c.ph) * 3 * dt
        c.rot += c.spin * dt
        if (c.x - c.r - 12 > w) c.x = -c.r - 12
        const S = c.r * 2 + 24
        ctx.globalAlpha = 1
        ctx.save(); ctx.translate(c.x, lift(c.x, c.y)); ctx.rotate(c.rot + 0.06 * Math.sin(t * 0.7 + c.ph))
        ctx.drawImage(c.img, -S / 2, -S / 2, S, S)
        ctx.restore()
      }
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    size()
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [clumps, speed, color, flower, water, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
