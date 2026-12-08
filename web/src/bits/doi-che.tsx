// DoiChe: tea hills. Rounded hills one behind another, each wrapped in rows of tea bushes that follow its contours, drawn as lines, while patches of sunlight pass slowly across them.
// From vnlogos Studio (https://vnlogos.com/studio/doi-che/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type DoiCheProps = {
  /** How many hills. */
  hills?: number
  /** Colour of the rows of tea. */
  color?: string
  /** Colour of the ground between the rows. */
  ground?: string
  /** Colour of the sky. */
  sky?: string
  /** How strong the passing sunlight is, 0 to 1. */
  light?: number
  /** How fast the light moves. 1 takes about twelve seconds to cross. */
  speed?: number
  /** A different seed shapes the hills differently. */
  seed?: number
  /** Content shown in front of the hills. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// Seen a little from above: horizontal circles on the ground show as ellipses this flat.
const TILT = 0.3, COS = Math.sqrt(1 - TILT * TILT), SHADES = 9
// One short piece of a row, with the way the slope faces there (for the light).
type Seg = { x1: number; y1: number; x2: number; y2: number; nx: number; ny: number; nz: number }
type Hill = { k: number; base: number; edge: [number, number][]; segs: Seg[]; width: number }

/** Lay out the hills for a w × h box. Pure: the same seed gives the same hills. */
export function teaHills(w: number, h: number, count: number, seed: number): Hill[] {
  const rand = rng(seed), out: Hill[] = []
  for (let j = 0; j < count; j++) {
    const k = count === 1 ? 1 : j / (count - 1)
    const R = Math.max(w * (0.17 + 0.3 * k), h * (0.3 + 0.35 * k)) * (0.85 + rand() * 0.35)
    const H = R * (0.3 + rand() * 0.16), base = h * (0.5 + 0.62 * k) + R * TILT * 0.3
    const cx = w * (-0.08 + 1.16 * ((j * 0.618 + rand() * 0.25) % 1))
    // Where a point of the dome lands on screen, and which way it faces.
    const P = (phi: number, a: number) => {
      const r = R * Math.cos(phi)
      return { x: cx + r * Math.cos(a), y: base - H * Math.sin(phi) * COS + r * Math.sin(a) * TILT }
    }
    // The outline: the highest point of the dome over each column, closed underneath by the front of its foot.
    const cols = 48, top = new Array<number>(cols + 1).fill(Infinity)
    for (let p = 0; p <= 40; p++) for (let q = 0; q < 96; q++) {
      const { x, y } = P((p / 40) * Math.PI / 2, (q / 96) * Math.PI * 2), c = Math.round(((x - cx + R) / (2 * R)) * cols)
      if (c >= 0 && c <= cols && y < top[c]) top[c] = y
    }
    const edge: [number, number][] = top.map((y, c) => [cx - R + (2 * R * c) / cols, Math.min(y, base)])
    // Below its foot the hill runs on into the valley floor, so nothing floats.
    edge.push([cx + R, h + R * TILT], [cx - R, h + R * TILT])
    // Rows are planted the same distance apart up the slope, so near the top they bunch up on screen.
    const rows = Math.max(6, Math.min(34, Math.round(R / (5 + 9 * k)))), path = rand() * 6.28, segs: Seg[] = []
    for (let i = 0; i < rows; i++) {
      const phi = ((i + 0.6) / (rows + 0.4)) * Math.PI / 2, r = R * Math.cos(phi)
      // A row is only seen where the slope turns towards us; near the top that is the whole ring.
      const reach = Math.min(1, Math.tan(phi) * (R / H) * (TILT / COS)), a0 = -Math.asin(reach), a1 = Math.PI - a0
      const n = Math.max(8, Math.round((r * (a1 - a0)) / 7)), walk = Math.PI / 2 + 0.35 * Math.sin(phi * 5 + path), gap = (5 + 7 * k) / Math.max(r, 1)
      for (let s = 0; s < n; s++) {
        const a = a0 + ((a1 - a0) * s) / n, b = a0 + ((a1 - a0) * (s + 1)) / n, m = (a + b) / 2
        // A footpath climbs straight up the nearest hills, and the rows break for it.
        if (k > 0.55 && Math.abs(m - walk) < gap) continue
        const u = P(phi, a), v = P(phi, b)
        const nx = Math.cos(phi) * Math.cos(m) / R, ny = Math.sin(phi) / H, nz = Math.cos(phi) * Math.sin(m) / R, l = Math.hypot(nx, ny, nz)
        segs.push({ x1: u.x, y1: u.y, x2: v.x, y2: v.y, nx: nx / l, ny: ny / l, nz: nz / l })
      }
    }
    out.push({ k, base, edge, segs, width: 0.8 + 2.6 * k ** 1.2 })
  }
  return out
}

export function DoiChe({ hills = 6, color = "#a5cf5e", ground = "#2d5527", sky = "#dfe7d3", light = 1, speed = 1, seed = 2, children, className, style }: DoiCheProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, start = -1, plan: Hill[] = []
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      plan = teaHills(w, h, hills, seed)
    }
    const shades = Array.from({ length: SHADES }, () => new Path2D())
    const draw = (now: number) => {
      if (start < 0) start = now
      const t = calm ? 3 : ((now - start) / 1000) * speed
      // The sun swings a little, and a gap in the clouds lets a wide patch of light drift across.
      const sun = 0.9 + 0.35 * Math.sin(t * 0.09), lx = Math.cos(sun) * 0.75, ly = 0.55, lz = Math.sin(sun) * 0.75 * 0.6
      const sweep = (((t / 12) % 1) * 1.6 - 0.3) * w, spread = Math.max(w, 400) * 0.22
      ctx.clearRect(0, 0, w, h)
      // Behind everything: the next range of mountains, then the valley floor, both lost in haze.
      if (plan.length) {
        const floor = Math.min(...plan.map((p) => p.base)), haze = (a: number) => { ctx.globalAlpha = a; ctx.fillStyle = sky; ctx.fill(); ctx.globalAlpha = 1 }
        ctx.beginPath(); ctx.moveTo(0, h)
        for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, floor - h * (0.19 + 0.06 * Math.sin(x / 90 + seed) + 0.03 * Math.sin(x / 31 + seed * 2)))
        ctx.lineTo(w, h); ctx.closePath(); ctx.fillStyle = ground; ctx.fill(); haze(0.78)
      }
      for (const hill of plan) {
        const outline = new Path2D()
        hill.edge.forEach(([x, y], i) => (i ? outline.lineTo(x, y) : outline.moveTo(x, y)))
        outline.closePath()
        ctx.fillStyle = ground; ctx.fill(outline)
        for (let i = 0; i < SHADES; i++) shades[i] = new Path2D()
        for (const s of hill.segs) {
          const lit = Math.max(0, s.nx * lx + s.ny * ly + s.nz * lz), dx = ((s.x1 + s.x2) / 2 - sweep) / spread
          const v = 0.2 + 0.55 * lit + light * 0.6 * Math.exp(-dx * dx)
          const p = shades[Math.min(SHADES - 1, Math.floor(v * SHADES))]
          p.moveTo(s.x1, s.y1); p.lineTo(s.x2, s.y2)
        }
        ctx.strokeStyle = color; ctx.lineWidth = hill.width; ctx.lineCap = "round"
        shades.forEach((p, i) => { ctx.globalAlpha = Math.min(1, 0.15 + (i / (SHADES - 1)) * 0.85); ctx.stroke(p) })
        // Distance: far hills sink into the haze of the sky.
        ctx.globalAlpha = 0.72 * (1 - hill.k) ** 1.3
        ctx.fillStyle = sky; ctx.fill(outline)
        ctx.globalAlpha = 1
      }
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); cancelAnimationFrame(raf); draw(performance.now()) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen && !calm) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [hills, color, ground, sky, light, speed, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: `linear-gradient(${sky}, #fff 160%)`, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
