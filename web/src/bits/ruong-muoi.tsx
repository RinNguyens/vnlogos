// RuongMuoi: salt fields. A grid of shallow pans runs to the horizon and mirrors the sky, white cones of salt stand in rows, and now and then a shimmer crosses the water.
// From vnlogos Studio (https://vnlogos.com/studio/ruong-muoi/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

export type RuongMuoiProps = {
  /** Rows of pans from the horizon to the near edge. */
  rows?: number
  /** Pans across. */
  cols?: number
  /** Colour of the sky at the top. */
  sky?: string
  /** Light at the horizon. The water mirrors both. */
  glow?: string
  /** Colour of the salt. */
  salt?: string
  /** Colour of the earth banks between the pans. */
  bank?: string
  /** Share of the pans that hold cones of salt, 0 to 1. */
  cones?: number
  /** Seconds between two shimmers crossing the field. 0 turns them off. */
  shimmer?: number
  /** A different seed heaps the salt differently. */
  seed?: number
  /** Content shown in front of the field. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function RuongMuoi({ rows = 6, cols = 7, sky = "#6c8fb6", glow = "#f8d6b3", salt = "#fbfaf4", bank = "#473d36", cones = 0.55, shimmer = 7, seed = 4, children, className, style }: RuongMuoiProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const rand = rng(seed)
    // What is in each pan: how its water differs from its neighbours, and where the heaps stand.
    const pans = Array.from({ length: rows * cols }, () => ({ tint: (rand() - 0.5) * 0.16, heaps: rand() < cones ? Array.from({ length: 1 + Math.floor(rand() * 3) }, () => 0.8 + rand() * 0.45) : [] }))
    const hills = Array.from({ length: 5 }, () => rand() * 6.28)
    let w = 0, h = 0, raf = 0, seen = true
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    const draw = (now: number) => {
      const t = now / 1000, hz = h * 0.34, deep = h - hz
      // Rows crowd together towards the horizon; columns fan out from a point above it.
      const rowY = (k: number) => hz + deep * (k / rows) ** 1.7
      const span = (y: number) => (w * (1.15 + 1.6 * ((y - hz) / deep))) / cols
      const colX = (c: number, y: number) => w * 0.5 + (c - cols / 2) * span(y)
      const up = ctx.createLinearGradient(0, 0, 0, hz)
      up.addColorStop(0, sky); up.addColorStop(1, glow)
      ctx.globalAlpha = 1; ctx.fillStyle = up; ctx.fillRect(0, 0, w, hz)
      const down = ctx.createLinearGradient(0, hz, 0, h)
      down.addColorStop(0, glow); down.addColorStop(1, sky)
      ctx.fillStyle = down; ctx.fillRect(0, hz, w, deep)
      const sun = ctx.createRadialGradient(w * 0.3, hz, 0, w * 0.3, hz, h * 0.55)
      sun.addColorStop(0, "rgb(255 255 255 / .7)"); sun.addColorStop(1, "rgb(255 255 255 / 0)")
      ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h)
      // The far shore: a low line of trees.
      ctx.fillStyle = bank; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(0, hz + 1)
      for (let x = 0; x <= w + 4; x += 4) ctx.lineTo(x, hz - 2.5 - 2 * Math.sin(x * 0.021 + hills[0]) - 1.6 * Math.sin(x * 0.067 + hills[1]) - Math.abs(Math.sin(x * 0.19 + hills[2])))
      ctx.lineTo(w + 4, hz + 1); ctx.fill()
      const p = shimmer > 0 && !calm ? (t % shimmer) / shimmer : 1
      for (let r = 0; r < rows; r++) {
        const y0 = rowY(r), y1 = rowY(r + 1)
        for (let c = 0; c < cols; c++) {
          const pan = pans[r * cols + c]
          // The shimmer is a slanted band of light that sweeps across in the first half of each period.
          const band = p < 0.5 ? Math.exp(-((c + 0.5 - (-3 + p * 2 * (cols + 6)) + (rows - r) * 0.5) ** 2) / 1.4) : 0
          const a = pan.tint + band * 0.55
          ctx.beginPath(); ctx.moveTo(colX(c, y0), y0); ctx.lineTo(colX(c + 1, y0), y0); ctx.lineTo(colX(c + 1, y1), y1); ctx.lineTo(colX(c, y1), y1); ctx.closePath()
          ctx.globalAlpha = Math.abs(a); ctx.fillStyle = a > 0 ? "#fff" : sky; ctx.fill()
        }
      }
      ctx.globalAlpha = 0.9; ctx.fillStyle = bank
      for (let k = 1; k <= rows; k++) { const th = 0.7 + 4.5 * (k / rows) ** 1.6; ctx.fillRect(0, rowY(k) - th / 2, w, th) }
      for (let c = 0; c <= cols; c++) {
        const xt = colX(c, hz), xb = colX(c, h)
        ctx.beginPath(); ctx.moveTo(xt - 0.4, hz); ctx.lineTo(xt + 0.4, hz); ctx.lineTo(xb + 3.2, h); ctx.lineTo(xb - 3.2, h); ctx.fill()
      }
      for (let r = 0; r < rows; r++) {
        const y = rowY(r) + (rowY(r + 1) - rowY(r)) * 0.66, s = span(y)
        for (let c = 0; c < cols; c++) {
          const heaps = pans[r * cols + c].heaps
          heaps.forEach((big, j) => {
            const x = colX(c + (j + 1) / (heaps.length + 1), y), ch = s * 0.17 * big, bw = ch * 0.68
            const cone = (dir: number) => { ctx.beginPath(); ctx.moveTo(x - bw, y); ctx.quadraticCurveTo(x - bw * 0.22, y - dir * ch * 0.94, x, y - dir * ch); ctx.quadraticCurveTo(x + bw * 0.22, y - dir * ch * 0.94, x + bw, y); ctx.closePath() }
            // Its reflection first, flattened and faint, then the heap, then the shaded side.
            ctx.fillStyle = salt; ctx.globalAlpha = 0.3; cone(-0.8); ctx.fill()
            ctx.globalAlpha = 1; cone(1); ctx.fill()
            ctx.beginPath(); ctx.moveTo(x, y - ch); ctx.quadraticCurveTo(x + bw * 0.22, y - ch * 0.94, x + bw, y); ctx.lineTo(x + bw * 0.1, y); ctx.closePath()
            ctx.fillStyle = sky; ctx.globalAlpha = 0.3; ctx.fill()
          })
        }
      }
      ctx.globalAlpha = 1
      if (seen && !calm && shimmer > 0) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); if (calm || shimmer <= 0) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    size()
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [rows, cols, sky, glow, salt, bank, cones, shimmer, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
