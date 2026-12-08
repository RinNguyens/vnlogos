// DenTroi: sky lanterns on a night sky. Warm paper lanterns rise at different depths, sway as they climb and their flames flicker, the far ones small and slow behind the hills.
// From vnlogos Studio (https://vnlogos.com/studio/den-troi/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

type Lantern = { x: number; y: number; d: number; S: number; ph: number; f: number; sw: number; paint: CanvasGradient; shade: CanvasGradient; halo: CanvasGradient }

export type DenTroiProps = {
  /** How many lanterns are in the sky at once. */
  count?: number
  /** How fast they rise. 1 is an easy climb. */
  speed?: number
  /** Sideways drift from the wind; negative blows to the left. */
  wind?: number
  /** Colour of the lit paper. */
  color?: string
  /** Colour of the sky at the top. */
  sky?: string
  /** Content shown in front of the sky. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function DenTroi({ count = 26, speed = 1, wind = 0.3, color = "#ffad55", sky = "#0a0d24", children, className, style }: DenTroiProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, last = 0, unit = 20
    let lanterns: Lantern[] = [], stars: number[][] = [], ridge: number[] = [], air: CanvasGradient | null = null
    const more = rng(97)
    // Gradients are built once per lantern in its own coordinates; only their strength changes per frame.
    const make = (d: number, rand: () => number, y: number): Lantern => {
      const S = unit * (0.35 + 1.1 * d)
      const paint = ctx.createLinearGradient(0, 0, 0, -S)
      paint.addColorStop(0, "#ffe9a8"); paint.addColorStop(0.28, color); paint.addColorStop(1, color)
      const shade = ctx.createLinearGradient(0, 0, 0, -S)
      shade.addColorStop(0, "rgb(90 20 0 / 0)"); shade.addColorStop(0.55, "rgb(90 20 0 / .16)"); shade.addColorStop(1, "rgb(90 20 0 / .5)")
      const halo = ctx.createRadialGradient(0, -S * 0.45, 0, 0, -S * 0.45, S * 2.3)
      halo.addColorStop(0, "rgb(255 175 85 / .3)"); halo.addColorStop(0.4, "rgb(255 140 60 / .09)"); halo.addColorStop(1, "rgb(255 120 40 / 0)")
      return { x: rand() * w, y, d, S, ph: rand() * 6.28, f: 5 + rand() * 4, sw: 0.4 + rand() * 0.5, paint, shade, halo }
    }
    const size = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      unit = Math.min(56, Math.max(14, Math.min(w, h) * 0.075))
      const rand = rng(5)
      // Most lanterns are far away; the sky is already full on the first frame.
      lanterns = Array.from({ length: count }, () => { const d = rand() ** 1.7; return make(d, rand, h * (0.05 + rand() * 0.95)) }).sort((p, q) => p.d - q.d)
      stars = Array.from({ length: Math.round((w * h) / 7000) }, () => [rand() * w, rand() * h * 0.7, 0.4 + rand() * 0.9, rand() * 6.28])
      ridge = Array.from({ length: 9 }, () => rand())
      air = ctx.createLinearGradient(0, 0, 0, h)
      air.addColorStop(0, sky); air.addColorStop(0.62, "#1d1838"); air.addColorStop(1, "#4a2430")
    }
    const lantern = (L: Lantern, t: number) => {
      const { S } = L, fl = calm ? 1 : 0.82 + 0.12 * Math.sin(t * L.f + L.ph) + 0.06 * Math.sin(t * L.f * 2.7 + L.ph * 3)
      const x = L.x + Math.sin(t * L.sw + L.ph) * S * 0.4
      ctx.save(); ctx.translate(x, L.y); ctx.rotate(Math.cos(t * L.sw + L.ph) * 0.07)
      ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fl * (0.45 + 0.55 * L.d)
      ctx.fillStyle = L.halo; ctx.fillRect(-S * 2.3, -S * 2.75, S * 4.6, S * 4.6)
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.72 + 0.28 * L.d
      if (S < 8) {
        // Too far to see the shape: just a warm point.
        ctx.fillStyle = L.paint; ctx.beginPath(); ctx.ellipse(0, -S * 0.5, S * 0.32, S * 0.5, 0, 0, Math.PI * 2); ctx.fill()
      } else {
        // Wider at the shoulders than at the open mouth, with a rounded crown.
        ctx.beginPath(); ctx.moveTo(-S * 0.24, 0)
        ctx.bezierCurveTo(-S * 0.3, -S * 0.3, -S * 0.41, -S * 0.62, -S * 0.37, -S * 0.86)
        ctx.quadraticCurveTo(-S * 0.34, -S * 1.04, 0, -S * 1.04)
        ctx.quadraticCurveTo(S * 0.34, -S * 1.04, S * 0.37, -S * 0.86)
        ctx.bezierCurveTo(S * 0.41, -S * 0.62, S * 0.3, -S * 0.3, S * 0.24, 0)
        ctx.quadraticCurveTo(0, S * 0.05, -S * 0.24, 0)
        ctx.fillStyle = L.paint; ctx.fill(); ctx.fillStyle = L.shade; ctx.fill()
        ctx.strokeStyle = "rgb(120 40 10 / .28)"; ctx.lineWidth = Math.max(0.6, S * 0.018)
        ctx.beginPath()
        for (const s of [-1, 1]) { ctx.moveTo(s * S * 0.08, 0); ctx.bezierCurveTo(s * S * 0.11, -S * 0.35, s * S * 0.15, -S * 0.7, s * S * 0.12, -S * 1.02) }
        ctx.stroke()
        ctx.strokeStyle = "rgb(60 20 5 / .5)"; ctx.beginPath(); ctx.ellipse(0, 0, S * 0.24, S * 0.045, 0, 0, Math.PI * 2); ctx.stroke()
      }
      ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fl
      ctx.fillStyle = "rgb(255 236 170 / .95)"; ctx.beginPath(); ctx.ellipse(0, -S * 0.04, S * 0.06, S * 0.09 * fl, 0, 0, Math.PI * 2); ctx.fill()
      ctx.restore()
    }
    const draw = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0, t = now / 1000
      last = now
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = air ?? sky; ctx.fillRect(0, 0, w, h)
      for (const [sx, sy, r, p] of stars) {
        ctx.fillStyle = `rgb(235 230 255 / ${0.25 + 0.3 * Math.sin(t * 0.9 + p) ** 2})`
        ctx.fillRect(sx, sy, r, r)
      }
      for (const L of lanterns) {
        L.y -= (10 + 46 * L.d) * speed * dt
        L.x += wind * (6 + 16 * L.d) * dt
        if (L.y < -L.S * 2.4) { L.y = h + L.S * (1.2 + more() * 2); L.x = more() * w }
        if (L.x > w + L.S * 2) L.x -= w + L.S * 4
        if (L.x < -L.S * 2) L.x += w + L.S * 4
      }
      lanterns.forEach((L) => { if (L.d < 0.45) lantern(L, t) })
      // Low hills: the far lanterns climb out from behind them, the near ones pass in front.
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "#07060f"
      ctx.beginPath(); ctx.moveTo(0, h)
      ridge.forEach((r, i) => { const x = (i / (ridge.length - 1)) * w, px = ((i - 0.5) / (ridge.length - 1)) * w; ctx.quadraticCurveTo(px, h * (0.9 - 0.06 * r), x, h * (0.93 - 0.05 * ridge[(i + 3) % ridge.length])) })
      ctx.lineTo(w, h); ctx.fill()
      lanterns.forEach((L) => { if (L.d >= 0.45) lantern(L, t) })
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen && !calm) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    size()
    draw(0)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [count, speed, wind, color, sky])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: sky, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
