// DanCo: egrets. Now and then a flock crosses in a loose V, each bird beating its wings in its own time, necks tucked and legs trailing.
// From vnlogos Studio (https://vnlogos.com/studio/dan-co/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type DanCoProps = {
  /** Birds in a flock. */
  birds?: number
  /** Seconds of empty sky between two flocks. */
  every?: number
  /** How fast they fly. 1 is an unhurried evening flight. */
  speed?: number
  /** Length of a bird in px. */
  size?: number
  /** Colour of the birds. Defaults to the text colour of the element. */
  color?: string
  /** Colour of the beak. */
  beak?: string
  /** Content shown in front of the sky. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

type Bird = { dx: number; dy: number; s: number; ph: number; rate: number }

export function DanCo({ birds = 9, every = 4, speed = 1, size = 26, color, beak = "#e8b53a", children, className, style }: DanCoProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, last = 0, rest = 0
    const flock = { x: 0, y: 0, dir: 1, climb: 0, span: 0, members: [] as Bird[] }
    // A loose V: the leader in front, the others falling back to either side, one arm longer than the other.
    const gather = (first: boolean) => {
      const lean = Math.random() < 0.5 ? 1 : -1
      let up = 0, down = 0
      flock.members = Array.from({ length: birds }, (_, k) => {
        const side = k === 0 ? 0 : Math.random() < 0.62 ? lean : -lean
        const rank = side === 0 ? 0 : side > 0 ? ++up : ++down
        return { dx: -rank * size * (1.25 + Math.random() * 0.3), dy: side * rank * size * (0.5 + Math.random() * 0.22), s: 0.86 + Math.random() * 0.26, ph: Math.random() * 6.28, rate: 8.4 + Math.random() * 1.6 }
      })
      flock.span = (Math.max(up, down) + 1.5) * size * 1.6
      flock.dir = first || Math.random() < 0.5 ? 1 : -1
      flock.climb = (Math.random() - 0.6) * 9
      flock.y = h * (0.3 + Math.random() * 0.3)
      flock.x = first ? w * 0.55 : flock.dir > 0 ? -size : w + size
    }
    const size0 = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    const bird = (b: Bird, t: number, ink: string) => {
      const u = size * b.s, p = t * b.rate + b.ph
      // The downstroke is quicker than the upstroke, and the body rides up as the wings push down.
      const a = Math.sin(p + 0.4 * Math.sin(p)), lag = Math.sin(p - 0.35 + 0.4 * Math.sin(p - 0.35))
      ctx.save()
      ctx.translate(flock.x + b.dx * flock.dir, flock.y + b.dy + a * u * 0.05)
      ctx.scale(flock.dir, 1)
      const wing = (lift: number, shift: number) => {
        ctx.beginPath(); ctx.moveTo(u * (0.2 + shift), -u * 0.03)
        ctx.quadraticCurveTo(u * (0.14 + shift), -lift * u * 0.42, u * (-0.1 + shift), -lift * u * 0.66)
        ctx.quadraticCurveTo(u * (-0.16 + shift), -lift * u * 0.2, u * (-0.24 + shift), u * 0.01)
        ctx.closePath(); ctx.fill()
      }
      ctx.fillStyle = ink; ctx.strokeStyle = ink
      ctx.globalAlpha = 0.72; wing(lag, 0.04)
      ctx.globalAlpha = 1
      // Legs trail straight behind; the neck is folded back, so the head sits close to the shoulders.
      ctx.lineWidth = Math.max(0.6, u * 0.028); ctx.lineCap = "round"
      ctx.beginPath(); ctx.moveTo(-u * 0.3, u * 0.02); ctx.lineTo(-u * 0.78, u * 0.075); ctx.stroke()
      ctx.beginPath(); ctx.ellipse(0, 0, u * 0.36, u * 0.085, -0.06, 0, 6.2832); ctx.fill()
      ctx.beginPath(); ctx.ellipse(u * 0.31, -u * 0.035, u * 0.1, u * 0.062, -0.5, 0, 6.2832); ctx.fill()
      ctx.beginPath(); ctx.arc(u * 0.4, -u * 0.075, u * 0.052, 0, 6.2832); ctx.fill()
      ctx.fillStyle = beak
      ctx.beginPath(); ctx.moveTo(u * 0.44, -u * 0.1); ctx.lineTo(u * 0.63, -u * 0.045); ctx.lineTo(u * 0.44, -u * 0.045); ctx.closePath(); ctx.fill()
      ctx.fillStyle = ink; wing(a, 0)
      ctx.restore()
    }
    const draw = (now: number) => {
      const t = now / 1000, dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, w, h)
      if (rest > 0) { rest -= dt; if (rest <= 0) gather(false) }
      else {
        flock.x += flock.dir * speed * size * 3 * dt
        flock.y += (flock.climb + Math.sin(t * 0.5) * 3) * speed * dt
        const ink = color || getComputedStyle(canvas).color
        for (const b of flock.members) bird(b, t * Math.sqrt(speed), ink)
        if (flock.dir > 0 ? flock.x - flock.span > w : flock.x + flock.span < 0) rest = Math.max(0.01, every)
      }
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size0(); if (calm) { flock.x = w * 0.55; flock.y = h * 0.42; draw(0) } })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    size0()
    // The first flock is already over the page, so there is something to see at once.
    gather(true)
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [birds, every, speed, size, color, beak])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
