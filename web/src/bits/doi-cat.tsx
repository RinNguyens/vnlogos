// DoiCat: sand dunes. Ridgelines stacked to the horizon creep slowly downwind, and grains stream off the crests.
// From vnlogos Studio (https://vnlogos.com/studio/doi-cat/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type DoiCatProps = {
  /** How many ridgelines, far to near. */
  ridges?: number
  /** Colour of the sand. */
  color?: string
  /** Colour of the sky. It also hazes the far dunes. */
  sky?: string
  /** Colour of the shade on the slip faces. */
  shade?: string
  /** How hard the wind blows the grains off the crests. Negative blows to the left. */
  wind?: number
  /** How many grains are in the air at once. */
  grains?: number
  /** How fast the ridges creep. 0 keeps them where they are. */
  drift?: number
  /** Content shown in front of the dunes. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function DoiCat({ ridges = 5, color = "#dfa76a", sky = "#f6e2c4", shade = "#5d2f1d", wind = 1, grains = 180, drift = 1, children, className, style }: DoiCatProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const dir = wind < 0 ? -1 : 1
    let w = 0, h = 0, raf = 0, seen = true, last = 0
    // Height of ridge i at x. A dune leans: a long back into the wind, a short steep face away from it.
    const ridge = (i: number, x: number, t: number) => {
      const k = (i + 1) / ridges
      const a = (x / w) * (6 - 3.4 * k) + i * 1.9 - t * 0.05 * dir
      const b = (x / w) * (13 - 6 * k) + i * 4.1 - t * 0.08 * dir
      return h * (0.3 + 0.62 * k ** 1.3) - h * (0.03 + 0.1 * k) * (0.78 * Math.sin(a - 0.55 * dir * Math.sin(a)) + 0.22 * Math.sin(b))
    }
    const air = Array.from({ length: grains }, () => ({ i: 0, x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 0 }))
    const step = (dt: number, t: number) => {
      for (const g of air) {
        g.life += dt
        if (g.life > g.max) {
          // Take off from the highest of a few random spots, so the grains leave from the crests.
          g.i = Math.floor(Math.random() * ridges); g.y = 1e9
          for (let n = 0; n < 6; n++) { const x = Math.random() * w, y = ridge(g.i, x, t); if (y < g.y) { g.x = x; g.y = y } }
          const k = (g.i + 1) / ridges
          g.vx = dir * (30 + Math.random() * 70) * Math.abs(wind) * (0.4 + k); g.vy = -(3 + Math.random() * 12) * k
          g.life = 0; g.max = 0.5 + Math.random() * 1.3
        }
        g.x += g.vx * dt; g.vy += 24 * dt; g.y += g.vy * dt
      }
    }
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    const draw = (now: number) => {
      const t = (now / 1000) * drift, dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!calm) step(dt, t)
      ctx.globalAlpha = 1; ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h)
      const pale = ctx.createLinearGradient(0, 0, 0, h * 0.5)
      pale.addColorStop(0, "rgb(255 255 255 / 0)"); pale.addColorStop(1, "rgb(255 255 255 / .45)")
      ctx.fillStyle = pale; ctx.fillRect(0, 0, w, h * 0.5)
      // A low sun on the side the wind comes from.
      const sx = w * (dir > 0 ? 0.22 : 0.78), sy = h * 0.16, sun = ctx.createRadialGradient(sx, sy, 0, sx, sy, h * 0.3)
      sun.addColorStop(0, "rgb(255 255 255 / .95)"); sun.addColorStop(0.16, "rgb(255 255 255 / .9)"); sun.addColorStop(0.2, "rgb(255 255 255 / .3)"); sun.addColorStop(1, "rgb(255 255 255 / 0)")
      ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h * 0.6)
      const ys: number[] = []
      for (let i = 0; i < ridges; i++) {
        const k = (i + 1) / ridges, amp = h * (0.03 + 0.1 * k)
        ctx.beginPath(); ctx.moveTo(0, h)
        for (let x = 0, j = 0; x <= w + 6; x += 6, j++) { ys[j] = ridge(i, x, t); ctx.lineTo(x, ys[j]) }
        ctx.lineTo(w + 6, h); ctx.closePath()
        ctx.globalAlpha = 1; ctx.fillStyle = color; ctx.fill()
        ctx.globalAlpha = 0.6 * (1 - k); ctx.fillStyle = sky; ctx.fill()
        // Each dune darkens towards its foot, so the next crest stands out against it.
        const body = ctx.createLinearGradient(0, h * (0.3 + 0.62 * k ** 1.3) - amp, 0, h * (0.3 + 0.62 * k ** 1.3) + amp * 3.2)
        body.addColorStop(0, "transparent"); body.addColorStop(1, shade)
        ctx.globalAlpha = 0.18 + 0.3 * k; ctx.fillStyle = body; ctx.fill()
        // Slip faces: a crescent of shade hanging under the crest on the side away from the wind.
        const n = Math.floor(w / 6) + 1
        ctx.beginPath(); ctx.moveTo(0, ys[0])
        for (let j = 1; j <= n; j++) ctx.lineTo(j * 6, ys[j])
        for (let j = n; j >= 0; j--) {
          const fall = Math.max(0, ((ys[Math.min(n, j + 1)] - ys[Math.max(0, j - 1)]) / 12) * dir)
          ctx.lineTo(j * 6, ys[j] + Math.min(1, fall * 3.4) * amp * 1.15)
        }
        ctx.closePath(); ctx.globalAlpha = 0.12 + 0.2 * k; ctx.fillStyle = shade; ctx.fill()
        ctx.fillStyle = "#fff"
        for (const g of air) {
          if (g.i !== i || g.max === 0) continue
          ctx.globalAlpha = 0.75 * (1 - g.life / g.max) * (0.5 + 0.5 * k)
          ctx.fillRect(g.x, g.y, 1 + g.vx * 0.022 * dir, 0.7 + 0.7 * k)
        }
      }
      ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    size()
    // Start with grains already in the air.
    for (let n = 0; n < 60; n++) step(0.03, 0)
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [ridges, color, sky, shade, wind, grains, drift])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
