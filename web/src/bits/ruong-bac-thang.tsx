// RuongBacThang: terraced rice fields climbing a hillside. In the water season every paddy mirrors the sky and glints; in the harvest season the terraces turn gold and the wind runs over them.
// From vnlogos Studio (https://vnlogos.com/studio/ruong-bac-thang/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32): the same seed always folds the same hillside.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

const LOOK = {
  nuoc: { sky: ["#b9d2de", "#f6dfc8"], far: "#6f8f96", field: "#a3c3d3", glow: "#ffd9ae", bank: "#263d29", crest: "#86a062", sheen: "#ffffff", shine: 0.5 },
  lua: { sky: ["#c6dde0", "#fdeebf"], far: "#7d9a80", field: "#d9a927", glow: "#f3d862", bank: "#3a5724", crest: "#a9b64f", sheen: "#fff3b0", shine: 0.38 },
}
const STEP = 8

export type RuongBacThangProps = {
  /** "nuoc": the flooded paddies of early summer, mirroring the sky. "lua": ripe rice in autumn. */
  season?: "nuoc" | "lua"
  /** How many terraces from the top of the hill to the foot. */
  steps?: number
  /** How fast the light moves over the fields. 0 holds it still. */
  speed?: number
  /** A different seed folds the hillside differently. */
  seed?: number
  /** Content shown in front of the fields. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function RuongBacThang({ season = "nuoc", steps = 14, speed = 1, seed = 4, children, className, style }: RuongBacThangProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const L = LOOK[season], rand = rng(seed), n = Math.max(3, Math.round(steps))
    const p = [rand() * 6.28, rand() * 6.28, rand() * 6.28, rand() * 6.28]
    const tone = Array.from({ length: n }, () => rand() - 0.5)
    // The small cross banks that cut one terrace into several paddies.
    const walls = Array.from({ length: n }, () => [rand(), rand(), rand()].slice(0, 1 + Math.floor(rand() * 3)))
    const glints = Array.from({ length: n * 5 }, () => ({ i: Math.floor(rand() * n), x: rand(), ph: rand() * 6.28, sp: 1.2 + rand() * 3 }))
    let w = 0, h = 0, raf = 0, seen = true, K = 0
    let ys: number[][] = []
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      K = Math.ceil(w / STEP) + 2
      // Contour line i at every STEP px. Lines crowd together towards the top, as a hill seen from below does,
      // and each one is the same fold shifted a little, so they never cross.
      ys = Array.from({ length: n + 1 }, (_, i) => {
        const u = i / n, amp = h * (0.03 + 0.07 * u)
        return Array.from({ length: K }, (__, k) => {
          const x = (k * STEP) / Math.max(h * 3, 1) + u * 0.25
          return h * (0.26 + 0.86 * u ** 1.35) + amp * (0.6 * Math.sin(x * 5 + p[0]) + 0.3 * Math.sin(x * 11 + p[1]) + 0.1 * Math.sin(x * 23 + p[2]))
        })
      })
    }
    const draw = (now: number) => {
      const t = calm ? 3 : (now / 1000) * speed
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.5)
      sky.addColorStop(0, L.sky[0]); sky.addColorStop(1, L.sky[1])
      ctx.globalAlpha = 1; ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h)
      for (let r = 0; r < 2; r++) {
        ctx.globalAlpha = 0.35 + r * 0.3; ctx.fillStyle = L.far
        ctx.beginPath(); ctx.moveTo(0, h)
        for (let x = 0; x <= w + 16; x += 16) ctx.lineTo(x, h * (0.15 + r * 0.07) - h * 0.06 * Math.sin((x / h) * 1.3 + p[3] + r * 2.4) - h * 0.025 * Math.sin((x / h) * 3.7 + p[0] * (r + 1)))
        ctx.lineTo(w + 16, h); ctx.fill()
      }
      ctx.lineJoin = "round"; ctx.lineCap = "butt"
      for (let i = 0; i < n; i++) {
        const u = i / n, a = ys[i], b = ys[i + 1], rise = 2 + u * 6
        const edge = new Path2D()
        a.forEach((y, k) => edge.lineTo(k * STEP, y))
        const body = new Path2D(edge)
        body.lineTo(K * STEP, h); body.lineTo(0, h); body.closePath()
        ctx.globalAlpha = 1; ctx.fillStyle = L.field; ctx.fill(body)
        // The far terraces take the colour of the horizon; and no two paddies are quite the same shade.
        ctx.globalAlpha = 0.6 * (1 - u) ** 1.5; ctx.fillStyle = L.glow; ctx.fill(body)
        ctx.globalAlpha = Math.abs(tone[i]) * 0.3; ctx.fillStyle = tone[i] > 0 ? "#fff" : "#10202a"; ctx.fill(body)
        // Rows of planting, following the bank.
        ctx.strokeStyle = L.bank; ctx.lineWidth = 0.6 + u; ctx.globalAlpha = 0.16
        ctx.beginPath()
        for (const f of [0.36, 0.68]) a.forEach((y, k) => { const yy = y + (b[k] - y) * f; if (k) ctx.lineTo(k * STEP, yy); else ctx.moveTo(0, yy) })
        ctx.stroke()
        // Light sliding along the terrace: glare on water, a gust on ripe rice.
        ctx.strokeStyle = L.sheen
        for (let k = 0; k < K - 1; k++) {
          const s = Math.sin(k * STEP * 0.011 + i * 0.9 - t * 0.7)
          if (s < 0.5) continue
          ctx.globalAlpha = ((s - 0.5) * 2) ** 2 * L.shine
          ctx.lineWidth = (b[k] - a[k]) * 0.55
          ctx.beginPath(); ctx.moveTo(k * STEP, (a[k] + b[k]) / 2 + rise / 2); ctx.lineTo(k * STEP + STEP, (a[k + 1] + b[k + 1]) / 2 + rise / 2); ctx.stroke()
        }
        ctx.globalAlpha = 0.8; ctx.strokeStyle = L.bank; ctx.lineWidth = 1 + u * 2
        ctx.beginPath()
        for (const f of walls[i]) { const k = Math.floor(f * (K - 2)); ctx.moveTo(k * STEP, a[k]); ctx.lineTo((k + 1) * STEP, b[k + 1]) }
        ctx.stroke()
        // The wall of the terrace, and the lit grass along its top.
        ctx.globalAlpha = 1; ctx.strokeStyle = L.bank; ctx.lineWidth = rise; ctx.stroke(edge)
        ctx.save(); ctx.translate(0, -rise / 2); ctx.strokeStyle = L.crest; ctx.lineWidth = 1; ctx.stroke(edge); ctx.restore()
      }
      if (season === "nuoc") {
        ctx.strokeStyle = "#fff"; ctx.lineCap = "round"
        for (const g of glints) {
          const k = Math.floor(g.x * (K - 1)), y = (ys[g.i][k] + ys[g.i + 1][k]) / 2 + 3, tw = Math.sin(t * g.sp + g.ph), near = g.i / n
          if (tw < 0.3 || y > h) continue
          ctx.globalAlpha = tw - 0.3; ctx.lineWidth = 1 + near
          ctx.beginPath(); ctx.moveTo(k * STEP - 3 - 9 * near, y); ctx.lineTo(k * STEP + 3 + 9 * near, y); ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    size()
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [season, steps, speed, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
