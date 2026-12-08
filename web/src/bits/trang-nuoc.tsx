// TrangNuoc: the moon over water. A full moon hangs above a still horizon and its light breaks on the ripples into a path of glints that flicker towards you.
// From vnlogos Studio (https://vnlogos.com/studio/trang-nuoc/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type TrangNuocProps = {
  /** Colour of the moon and its light. */
  moon?: string
  /** Colour of the night sky. */
  sky?: string
  /** Colour of the water. */
  water?: string
  /** Where the horizon is, as a share of the height from the top. */
  horizon?: number
  /** Where the moon is, as a share of the width from the left. */
  moonX?: number
  /** How choppy the water is. 0.3 is a mirror, 2 is a windy night. */
  ripple?: number
  /** How fast the glints flicker. */
  speed?: number
  /** A low dark shore along the horizon. */
  shore?: boolean
  /** Content shown in front. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

const rgbOf = (c: string) => {
  const k = document.createElement("canvas").getContext("2d")
  if (!k) return "255 240 200"
  k.fillStyle = c; k.fillRect(0, 0, 1, 1)
  const [r, g, b] = k.getImageData(0, 0, 1, 1).data
  return `${r} ${g} ${b}`
}

// The dark seas of the moon's near side, roughly where they are, in moon radii.
const MARIA = [[-0.42, 0.02, 0.34], [-0.2, -0.32, 0.27], [0.18, -0.3, 0.19], [0.3, 0.02, 0.22], [0.6, -0.12, 0.12], [0.08, 0.38, 0.15], [-0.18, 0.5, 0.12]]
type Glint = { o: number; y: number; u: number; len: number; ph: number; rate: number }

export function TrangNuoc({ moon = "#f4e7c4", sky = "#0d1828", water = "#060d17", horizon = 0.5, moonX = 0.62, ripple = 1, speed = 1, shore = true, children, className, style }: TrangNuocProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d")
    const back = document.createElement("canvas"), bx = back.getContext("2d")
    if (!canvas || !ctx || !bx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const lit = rgbOf(moon), glow = (a: number) => `rgb(${lit} / ${a})`
    let w = 0, h = 0, hz = 0, mx = 0, r = 0, raf = 0, seen = true, start = -1, glints: Glint[] = []
    const size = () => {
      const b = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = b.width; h = b.height; hz = h * horizon; mx = w * moonX
      r = Math.max(9, Math.min(56, Math.min(w, h) * 0.065))
      canvas.width = back.width = Math.round(w * d); canvas.height = back.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0); bx.setTransform(d, 0, 0, d, 0, 0)
      const rand = rng(7), my = hz * 0.42
      // Sky, a few stars the moon has not washed out, the moon and its halo.
      const air = bx.createLinearGradient(0, 0, 0, hz)
      air.addColorStop(0, sky); air.addColorStop(1, water)
      bx.fillStyle = air; bx.fillRect(0, 0, w, hz)
      const low = bx.createLinearGradient(0, hz * 0.5, 0, hz)
      low.addColorStop(0, glow(0)); low.addColorStop(1, glow(0.06))
      bx.fillStyle = low; bx.fillRect(0, hz * 0.5, w, hz * 0.5)
      for (let i = 0; i < (w * hz) / 5000; i++) {
        const x = rand() * w, y = rand() * hz * 0.85, far = Math.hypot(x - mx, y - my) / (r * 6)
        if (far < 1) continue
        bx.fillStyle = `rgb(255 255 255 / ${(0.15 + rand() * 0.45) * Math.min(1, far - 1)})`; bx.fillRect(x, y, rand() < 0.15 ? 1.6 : 1, rand() < 0.15 ? 1.6 : 1)
      }
      const halo = bx.createRadialGradient(mx, my, r, mx, my, r * 7)
      halo.addColorStop(0, glow(0.28)); halo.addColorStop(0.3, glow(0.08)); halo.addColorStop(1, glow(0))
      bx.fillStyle = halo; bx.fillRect(0, 0, w, hz)
      bx.fillStyle = moon; bx.beginPath(); bx.arc(mx, my, r, 0, Math.PI * 2); bx.fill()
      for (const [dx, dy, s] of MARIA) {
        const sea = bx.createRadialGradient(mx + dx * r, my + dy * r, 0, mx + dx * r, my + dy * r, s * r)
        sea.addColorStop(0, "rgb(90 80 70 / .1)"); sea.addColorStop(1, "rgb(90 80 70 / 0)")
        bx.fillStyle = sea; bx.beginPath(); bx.arc(mx, my, r, 0, Math.PI * 2); bx.fill()
      }
      // Water: a touch of sky near the horizon, darker towards you, with faint long swells.
      const sea = bx.createLinearGradient(0, hz, 0, h)
      sea.addColorStop(0, sky); sea.addColorStop(0.35, water); sea.addColorStop(1, water)
      bx.fillStyle = sea; bx.fillRect(0, hz, w, h - hz)
      bx.strokeStyle = glow(0.035); bx.lineWidth = 1
      for (let y = hz + 3, gap = 3; y < h; y += gap, gap *= 1.12) {
        bx.beginPath()
        for (let x = 0; x <= w; x += 12) bx.lineTo(x, y + Math.sin(x * 0.02 + y) * (y - hz) * 0.012)
        bx.stroke()
      }
      if (shore) {
        // A far bank: low hills on one side, a thin line of trees on the other, and their dark reflection.
        bx.fillStyle = "rgb(0 0 0 / .55)"; bx.beginPath(); bx.moveTo(0, hz + 1)
        for (let x = 0; x <= w; x += 6) {
          const u = x / w, hill = Math.max(0, 1 - u * 2.4) * (0.6 + 0.4 * Math.sin(u * 19)) * h * 0.05
          bx.lineTo(x, hz - hill - (u > 0.62 ? 2 + 2.5 * Math.abs(Math.sin(x * 0.7)) * (u < 0.95 ? 1 : 0) : 1.2))
        }
        bx.lineTo(w, hz + 1); bx.closePath(); bx.fill()
        bx.fillStyle = "rgb(0 0 0 / .3)"; bx.fillRect(0, hz, w, Math.max(2, h * 0.012))
      }
      // A soft column of light under the moon, under the sparkle, fading out sideways row by row.
      for (let y = hz; y < h; y += 2) {
        const half = (r * 0.6 + (y - hz) * 0.3 * ripple) * 1.5, a = 0.26 * (1 - ((y - hz) / (h - hz)) * 0.75)
        const row = bx.createLinearGradient(mx - half, 0, mx + half, 0)
        row.addColorStop(0, glow(0)); row.addColorStop(0.5, glow(a)); row.addColorStop(1, glow(0))
        bx.fillStyle = row; bx.fillRect(mx - half, y, half * 2, 2)
      }
      // The path of light: rows bunch up towards the horizon, and the path widens as it comes closer.
      glints = []
      const rows = Math.round((h - hz) / 3)
      for (let j = 0; j < rows; j++) {
        const u = (j + 0.5) / rows, y = hz + 2 + (h - hz) * u ** 1.7
        const n = 1 + Math.round((r * 0.5 + (y - hz) * 0.4 * ripple) / 10)
        for (let i = 0; i < n; i++) glints.push({ o: (rand() + rand() + rand() - 1.5) / 1.5, y, u, len: (2 + 22 * u) * (0.4 + rand()), ph: rand() * 6.28, rate: 1.2 + rand() * 2.6 })
      }
    }
    const draw = (now: number) => {
      if (start < 0) start = now
      const t = calm ? 2 : ((now - start) / 1000) * speed
      ctx.drawImage(back, 0, 0, w, h)
      ctx.strokeStyle = moon; ctx.lineCap = "round"
      for (const g of glints) {
        const half = r * 0.5 + (g.y - hz) * 0.4 * ripple, flick = Math.max(0, Math.sin(g.ph + t * g.rate)) ** 6
        const a = Math.exp(-g.o * g.o * 2.4) * (0.1 + 0.9 * flick)
        if (a < 0.03) continue
        const x = mx + g.o * half + Math.sin(t * 0.7 + g.ph) * 3 * g.u
        ctx.globalAlpha = Math.min(1, a * (0.6 + 0.4 * (1 - g.u)))
        ctx.lineWidth = 0.6 + 1.9 * g.u
        ctx.beginPath(); ctx.moveTo(x - g.len / 2, g.y); ctx.lineTo(x + g.len / 2, g.y); ctx.stroke()
      }
      ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); cancelAnimationFrame(raf); draw(performance.now()) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen && !calm) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [moon, sky, water, horizon, moonX, ripple, speed, shore])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: `linear-gradient(${sky} ${horizon * 100}%, ${water} ${horizon * 100}%)`, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
