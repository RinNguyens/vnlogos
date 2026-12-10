// DomDom: fireflies. Each light wanders and blinks in its own time, and flash by flash they fall into step with each other, as fireflies in a mangrove tree do. The pointer scatters them and they start again.
// From vnlogos Studio (https://vnlogos.com/studio/dom-dom/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32), so the swarm starts the same way every time.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

type Fly = { x: number; y: number; a: number; w1: number; w2: number; p1: number; p2: number; v: number; z: number; ph: number; rate: number; lit: number; near: boolean }

export type DomDomProps = {
  /** How many fireflies. */
  count?: number
  /** Colour of the light. */
  color?: string
  /** How strongly one flash pulls the others towards it. 0 and they never agree; 1 takes about half a minute. */
  sync?: number
  /** Speed of flight and of blinking. */
  speed?: number
  /** Size of the lights. 1 is a few pixels. */
  size?: number
  /** A different seed starts the swarm differently. */
  seed?: number
  /** Content shown in front of the fireflies. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function DomDom({ count = 40, color = "#d8f56a", sync = 1, speed = 1, size = 1, seed = 5, children, className, style }: DomDomProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    // The halo, painted once: the colour, cut to a soft disc.
    const dot = document.createElement("canvas")
    dot.width = dot.height = 64
    const dc = dot.getContext("2d")
    if (dc) {
      dc.fillStyle = color; dc.fillRect(0, 0, 64, 64)
      const g = dc.createRadialGradient(32, 32, 0, 32, 32, 32)
      g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.16, "rgba(0,0,0,.5)"); g.addColorStop(0.5, "rgba(0,0,0,.1)"); g.addColorStop(1, "rgba(0,0,0,0)")
      dc.globalCompositeOperation = "destination-in"; dc.fillStyle = g; dc.fillRect(0, 0, 64, 64)
    }
    let w = 0, h = 0, raf = 0, seen = true, last = 0
    let flies: Fly[] = []
    const mouse = { x: -9999, y: -9999 }
    const resize = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      if (flies.length) return
      const rand = rng(seed)
      flies = Array.from({ length: count }, () => ({
        x: rand() * w, y: rand() * h, a: rand() * 6.28, w1: 0.2 + rand() * 0.4, w2: 0.5 + rand() * 0.8, p1: rand() * 6.28, p2: rand() * 6.28,
        v: 8 + rand() * 16, z: 0.6 + rand() * 0.8, ph: rand(), rate: 0.5 * (0.96 + rand() * 0.08), lit: 9, near: false,
      }))
    }
    const draw = (now: number) => {
      const t = now / 1000, dt = calm ? 0 : Math.min(0.05, (now - last) / 1000) * speed
      last = now
      let fired = 0
      for (const f of flies) {
        // The heading drifts, so each one loops and doubles back instead of flying straight.
        const th = f.a + 1.4 * Math.sin(t * f.w1 + f.p1) + 0.9 * Math.sin(t * f.w2 + f.p2)
        f.x += Math.cos(th) * f.v * dt; f.y += Math.sin(th) * f.v * 0.6 * dt
        const dx = f.x - mouse.x, dy = f.y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < 6400) {
          // Disturbed: it backs off and loses the beat.
          if (!f.near) { f.near = true; f.ph = (f.ph + 0.3 + f.p1 / 9) % 1 }
          const d = Math.sqrt(d2) || 1
          f.x += (dx / d) * 50 * dt; f.y += (dy / d) * 50 * dt
        } else f.near = false
        f.x = ((f.x + w + 60) % (w + 40)) - 20; f.y = ((f.y + h + 60) % (h + 40)) - 20
        f.ph += dt * f.rate; f.lit += dt
        if (f.ph >= 1) { f.ph = 0; f.lit = 0; fired++ }
      }
      // Every flash nudges the others' clocks forward, more the closer they already are to flashing.
      // That alone is enough to bring a whole tree into step.
      if (fired && sync > 0) for (const f of flies) if (f.lit > 0) f.ph = Math.min(1, f.ph * (1 + 0.006 * sync * fired))
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = "lighter"
      ctx.fillStyle = "#fff"
      for (const f of flies) {
        const b = calm ? (f.p1 > 2.6 ? 0.75 : 0.05) : f.lit < 0.07 ? f.lit / 0.07 : Math.exp(-(f.lit - 0.07) / 0.3)
        const r = size * f.z * (5 + 13 * b)
        ctx.globalAlpha = 0.1 + 0.9 * b
        ctx.drawImage(dot, f.x - r, f.y - r, r * 2, r * 2)
        ctx.globalAlpha = b
        ctx.beginPath(); ctx.arc(f.x, f.y, size * f.z * 1.1, 0, 6.3); ctx.fill()
      }
      ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const leave = () => { mouse.x = mouse.y = -9999 }
    const ro = new ResizeObserver(() => { resize(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave)
    resize()
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave) }
  }, [count, color, sync, speed, size, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
