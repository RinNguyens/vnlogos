// LuyTre: a bamboo hedge. Tall jointed stalks with drooping leaves stand in three depths, pale in the distance and dark up close, and each depth sways in the wind at its own pace.
// From vnlogos Studio (https://vnlogos.com/studio/luy-tre/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32): the same seed always grows the same hedge.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

type Twig = { s: number; side: number; reach: number; leaves: { a: number; len: number; at: number }[] }
type Stalk = { x: number; len: number; wide: number; lean: number; arch: number; ph: number; layer: number; joints: number[]; twigs: Twig[] }
// Per depth, far to near: stalks per 100 px, height as a share of the box, thickness, scale of joints and leaves, opacity.
const DEPTH = [
  { per: 3, tall: 0.62, wide: 3, scale: 0.7, alpha: 0.22 },
  { per: 2.1, tall: 0.9, wide: 5, scale: 1, alpha: 0.5 },
  { per: 0.85, tall: 1.25, wide: 9, scale: 1.5, alpha: 0.92 },
]

export type LuyTreProps = {
  /** How thick the hedge is. 1 is a village hedge; lower lets the sky through. */
  density?: number
  /** 0 is a still day, 1 a breeze, 2 before a storm. */
  wind?: number
  /** Colour of the bamboo. Defaults to the text colour. */
  color?: string
  /** A different seed grows the hedge differently. */
  seed?: number
  /** Content shown in front of the hedge. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function LuyTre({ density = 1, wind = 1, color, seed = 6, children, className, style }: LuyTreProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true
    let stalks: Stalk[] = []
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const rand = rng(seed), unit = Math.min(1.3, Math.max(0.55, h / 420))
      stalks = []
      DEPTH.forEach((D, layer) => {
        const n = Math.max(2, Math.round((w / 100) * D.per * density))
        for (let i = 0; i < n; i++) {
          const len = h * (D.tall + rand() * 0.3), k = D.scale * unit
          const st: Stalk = { x: ((i + rand()) / n) * (w + 60) - 30, len, wide: D.wide * (0.8 + rand() * 0.4) * unit, lean: (rand() - 0.5) * 0.12, arch: (rand() - 0.5) * 1.1, ph: rand() * 6.28, layer, joints: [0], twigs: [] }
          // Joints are close together at the foot and a little further apart higher up.
          for (let s = 0.05, j = 0; s < 1; s += ((24 + rand() * 12 + j * 1.5) * k) / len, j++) {
            st.joints.push(s)
            if (s < 0.26 || rand() < 0.15) continue
            st.twigs.push({ s, side: j % 2 ? 1 : -1, reach: (12 + rand() * 24) * k, leaves: Array.from({ length: 4 + Math.floor(rand() * 3) }, () => ({ a: rand() * 1.5 - 0.6, len: (13 + rand() * 15) * k, at: 0.45 + rand() * 0.55 })) })
          }
          st.joints.push(1)
          stalks.push(st)
        }
      })
    }
    const draw = (now: number) => {
      const t = calm ? 2 : now / 1000
      const ink = color || getComputedStyle(canvas).color
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = "butt"
      for (const st of stalks) {
        // Near stalks are heavier and move more slowly; a gust reaches each stalk a moment after its neighbour.
        const pace = 0.9 - st.layer * 0.18
        const sway = wind * 0.08 * (Math.sin(t * pace + st.ph * 0.3 - st.x * 0.004) + 0.35 * Math.sin(t * pace * 2.7 + st.ph))
        const at = (s: number) => ({ x: st.x + st.lean * s * st.len + (st.arch + sway * (4 - st.layer)) * s * s * st.len * 0.22, y: h + 8 - s * st.len })
        ctx.globalAlpha = DEPTH[st.layer].alpha
        for (let j = 0; j < st.joints.length - 1; j++) {
          // Each section stops just short of the next: the gap is the joint.
          const a = at(st.joints[j]), b = at(st.joints[j + 1])
          ctx.lineWidth = st.wide * (1 - 0.62 * st.joints[j])
          ctx.beginPath(); ctx.moveTo(a.x, a.y - 1.2); ctx.lineTo(b.x, b.y + 1.2); ctx.stroke()
          ctx.lineWidth += 1.6
          ctx.beginPath(); ctx.moveTo(a.x, a.y - 1.2); ctx.lineTo(a.x, a.y - 2.6); ctx.stroke()
        }
        ctx.lineWidth = Math.max(0.7, st.wide * 0.14)
        ctx.beginPath()
        st.twigs.forEach((tw, n) => {
          const p = at(tw.s), ex = p.x + tw.side * tw.reach * 0.84, ey = p.y - tw.reach * 0.54
          ctx.moveTo(p.x, p.y); ctx.lineTo(ex, ey)
          tw.leaves.forEach((lf, m) => {
            // Bamboo leaves hang outwards and down from the twig, and flutter.
            const qx = p.x + (ex - p.x) * lf.at, qy = p.y + (ey - p.y) * lf.at
            const a = 0.45 + lf.a + wind * 0.14 * Math.sin(t * 3.1 + st.ph + n + m * 1.7) + sway * 2
            const dx = Math.cos(a) * tw.side, dy = Math.sin(a), mx = qx + dx * lf.len * 0.5, my = qy + dy * lf.len * 0.5, k = lf.len * 0.12
            ctx.moveTo(qx, qy)
            ctx.quadraticCurveTo(mx - dy * k, my + dx * k, qx + dx * lf.len, qy + dy * lf.len)
            ctx.quadraticCurveTo(mx + dy * k, my - dx * k, qx, qy)
          })
        })
        ctx.fill(); ctx.stroke()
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
  }, [density, wind, color, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
