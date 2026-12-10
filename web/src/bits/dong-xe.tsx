// DongXe: motorbike traffic seen from above. Small bikes with their headlights on flow both ways and steer around the pointer, the way traffic flows around someone crossing a street in Hanoi. Nobody stops.
// From vnlogos Studio (https://vnlogos.com/studio/dong-xe/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32), so the street looks the same on every load.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

const LIDS = ["#e8dcc6", "#d9412b", "#f2c230", "#2f7fd0", "#3a9d6a", "#f08cae"]
// The headlight is three stacked wedges: [length in bike lengths, opacity].
const BEAM = [[3.4, 0.07], [2.4, 0.09], [1.5, 0.12]]

export type DongXeProps = {
  /** How many bikes are on the street. */
  count?: number
  /** How fast they ride. 1 is an easy evening pace. */
  speed?: number
  /** Size of a bike. At 1 a bike is about 22 px long. */
  scale?: number
  /** Colour of the bikes and riders. Defaults to the text colour. */
  color?: string
  /** Helmet colours, handed out in turn. */
  helmets?: string[]
  /** Colour of the headlight beam. Pass "" for a daytime street. */
  light?: string
  /** Content shown in front of the traffic. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function DongXe({ count = 44, speed = 1, scale = 1, color, helmets = LIDS, light = "#ffe9a8", children, className, style }: DongXeProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const lids = helmets.join("|")
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const rand = rng(11), palette = lids.split("|"), L = 22 * scale
    let w = 0, h = 0, raf = 0, seen = true, last = 0, placed = false
    const mouse = { x: -9999, y: -9999 }
    // Vietnam keeps right: seen from above, the lower half rides to the right and the upper half to the left.
    const bikes = Array.from({ length: count }, (_, i) => {
      const dir = i % 2 ? 1 : -1
      return { dir, lane: (dir > 0 ? 0.55 : 0.07) + rand() * 0.38, x: rand(), y: 0, vy: 0, v: 55 + rand() * 45, ph: rand() * 6.28, lid: palette[i % palette.length] }
    })
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      if (!placed && w > 0) { placed = true; for (const b of bikes) { b.x = b.x * (w + 80) - 40; b.y = b.lane * h } }
    }
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000), t = now / 1000
      last = now
      const ink = color || getComputedStyle(canvas).color
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = "round"
      for (const b of bikes) {
        // Hold the lane with a lazy weave; swerve early for whoever is crossing, and for the bike just ahead.
        let pull = (b.lane * h + Math.sin(t * 0.7 + b.ph) * 7 * scale - b.y) * 2.4, pace = 1
        const ahead = (mouse.x - b.x) * b.dir, off = b.y - mouse.y, reach = 70 * scale + 30
        if (ahead > -L && ahead < 170 && Math.abs(off) < reach) {
          const k = (1 - Math.abs(off) / reach) * (1 - Math.max(0, ahead) / 170)
          pull += (off < 0 ? -1 : 1) * k * 620
          pace = 1 - k * 0.4
        }
        for (const o of bikes) {
          const gap = (o.x - b.x) * b.dir, side = b.y - o.y
          if (o !== b && o.dir === b.dir && gap > 0 && gap < L * 1.7 && Math.abs(side) < L * 0.55) { pull += (side < 0 ? -1 : 1) * 110; pace = Math.min(pace, 0.82) }
        }
        b.vy += (pull - b.vy * 4.5) * dt
        b.y += b.vy * dt
        const vx = b.dir * b.v * speed * pace
        b.x += vx * dt
        if (b.x > w + 40) b.x = -40
        else if (b.x < -40) b.x = w + 40
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(Math.atan2(b.vy, vx || b.dir))
        if (light) {
          ctx.fillStyle = light
          for (const [len, a] of BEAM) { ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(L * 0.45, 0); ctx.lineTo(L * len, -L * len * 0.22); ctx.lineTo(L * len, L * len * 0.22); ctx.fill() }
        }
        // The bike: a body, the handlebar across it, then the rider's shoulders and helmet on top.
        ctx.globalAlpha = 0.6; ctx.strokeStyle = ink; ctx.lineWidth = L * 0.2
        ctx.beginPath(); ctx.moveTo(-L * 0.42, 0); ctx.lineTo(L * 0.42, 0); ctx.stroke()
        ctx.lineWidth = L * 0.09
        ctx.beginPath(); ctx.moveTo(L * 0.26, -L * 0.27); ctx.lineTo(L * 0.26, L * 0.27); ctx.stroke()
        ctx.globalAlpha = 1; ctx.fillStyle = ink
        ctx.beginPath(); ctx.ellipse(-L * 0.06, 0, L * 0.15, L * 0.29, 0, 0, 6.29); ctx.fill()
        ctx.fillStyle = b.lid || ink
        ctx.beginPath(); ctx.arc(L * 0.03, 0, L * 0.16, 0, 6.29); ctx.fill()
        ctx.fillStyle = "#e5342a"; ctx.fillRect(-L * 0.54, -L * 0.06, L * 0.08, L * 0.12)
        if (light) { ctx.fillStyle = light; ctx.beginPath(); ctx.arc(L * 0.5, 0, L * 0.07, 0, 6.29); ctx.fill() }
        ctx.restore()
      }
      if (seen && !calm) raf = requestAnimationFrame(frame)
    }
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const leave = () => { mouse.x = mouse.y = -9999 }
    const ro = new ResizeObserver(() => { size(); if (calm) frame(last) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave)
    size()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave) }
  }, [count, speed, scale, color, lids, light])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
