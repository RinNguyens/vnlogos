// MenRan: crackle glaze (men rạn). A ceramic surface covered in a web of fine cracks, laid out from a seed. Click it and new cracks run out from that point.
// From vnlogos Studio (https://vnlogos.com/studio/men-ran/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

export type Point = [x: number, y: number]

/** The cell around each point (a Voronoi diagram): the cracks are the cell edges. Points are bucketed on a grid of `cell` px, so each is only cut by its neighbours. */
export function crackle(sites: Point[], cell: number): Point[][] {
  const grid = new Map<string, number[]>()
  const at = (x: number, y: number) => `${Math.floor(x / cell)},${Math.floor(y / cell)}`
  sites.forEach(([x, y], i) => { const k = at(x, y), b = grid.get(k); if (b) b.push(i); else grid.set(k, [i]) })
  return sites.map(([x, y], i) => {
    const far = cell * 4
    let poly: Point[] = [[x - far, y - far], [x + far, y - far], [x + far, y + far], [x - far, y + far]]
    for (let gy = -3; gy <= 3; gy++) for (let gx = -3; gx <= 3; gx++) for (const j of grid.get(at(x + gx * cell, y + gy * cell)) ?? []) {
      if (j === i) continue
      // Keep the side of the polygon that is nearer to this point than to its neighbour.
      const nx = sites[j][0] - x, ny = sites[j][1] - y, mx = x + nx / 2, my = y + ny / 2
      const side = (p: Point) => (p[0] - mx) * nx + (p[1] - my) * ny
      const cut: Point[] = []
      poly.forEach((a, k) => {
        const b = poly[(k + 1) % poly.length], sa = side(a), sb = side(b)
        if (sa <= 0) cut.push(a)
        if (sa * sb < 0) { const t = sa / (sa - sb); cut.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
      })
      poly = cut
    }
    return poly
  })
}

export type MenRanProps = {
  /** Colour of the glaze. Celadon by default; try "#eef0e6" for white ware. */
  color?: string
  /** Colour of the cracks: tea or ink rubbed into them. */
  crack?: string
  /** Average size of one piece of glaze, in px. */
  size?: number
  /** A different seed cracks differently. */
  seed?: number
  /** A click sends new cracks out from that point. */
  interactive?: boolean
  /** Content shown over the glaze. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function MenRan({ color = "#b4ccb8", crack = "#4f3f2a", size = 44, seed = 5, interactive = true, children, className, style }: MenRanProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const rand = rng(seed)
    let w = 0, h = 0, raf = 0, sites: Point[] = [], polys: Point[][] = [], before: Point[][] = []
    const paint = (list: Point[][]) => {
      ctx.fillStyle = color; ctx.fillRect(0, 0, w, h)
      ctx.lineJoin = "round"
      list.forEach((poly, i) => {
        if (poly.length < 3) return
        // Every piece catches the light a little differently, and no two cracks are the same width.
        const k = ((i * 2654435761) >>> 0) / 4294967296
        ctx.beginPath(); poly.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath()
        ctx.fillStyle = k < 0.5 ? `rgb(255 255 255 / ${(k * 0.16).toFixed(3)})` : `rgb(0 30 20 / ${((k - 0.5) * 0.1).toFixed(3)})`; ctx.fill()
        ctx.strokeStyle = crack; ctx.globalAlpha = 0.28 + k * 0.3; ctx.lineWidth = 0.5 + k * 0.9; ctx.stroke(); ctx.globalAlpha = 1
      })
      // The glaze is thick glass: a soft window of light, darker towards the foot.
      const sheen = ctx.createRadialGradient(w * 0.3, h * 0.15, 0, w * 0.3, h * 0.15, Math.max(w, h) * 0.9)
      sheen.addColorStop(0, "rgb(255 255 255 / .34)"); sheen.addColorStop(0.35, "rgb(255 255 255 / .06)"); sheen.addColorStop(1, "rgb(0 25 20 / .16)")
      ctx.fillStyle = sheen; ctx.fillRect(0, 0, w, h)
    }
    const build = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      // A jittered grid with gaps: pieces of very different sizes, as the kiln leaves them.
      const lay = rng(seed)
      sites = []
      for (let y = -1; y <= h / size + 1; y++) for (let x = -1; x <= w / size + 1; x++) {
        const p: Point = [(x + 0.5 + (lay() - 0.5) * 0.95) * size, (y + 0.5 + (lay() - 0.5) * 0.95) * size]
        if (lay() > 0.22) sites.push(p)
      }
      polys = crackle(sites, size)
      cancelAnimationFrame(raf)
      paint(polys)
    }
    const click = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top
      // Three or four cracks leave the point: a short chain of new pieces along each.
      before = polys
      const rays = 3 + Math.floor(rand() * 2), turn = rand() * 6.283
      for (let i = 0; i < rays; i++) for (let k = 1; k <= 4; k++) {
        const a = turn + (i / rays) * 6.283 + (rand() - 0.5) * 0.7, d = k * size * 0.42
        sites.push([cx + Math.cos(a) * d + (rand() - 0.5) * 6, cy + Math.sin(a) * d + (rand() - 0.5) * 6])
      }
      polys = crackle(sites, size)
      cancelAnimationFrame(raf)
      if (calm) { paint(polys); return }
      const start = performance.now(), reach = size * 4.5
      const grow = (now: number) => {
        const t = Math.min(1, (now - start) / 520)
        // The new web is shown inside a circle that opens from the click; outside it the old one stands.
        paint(before)
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, reach * (1 - (1 - t) ** 3), 0, 6.283); ctx.clip(); paint(polys); ctx.restore()
        if (t < 1) raf = requestAnimationFrame(grow)
      }
      raf = requestAnimationFrame(grow)
    }
    const ro = new ResizeObserver(build)
    const host = canvas.parentElement!
    ro.observe(canvas)
    if (interactive) host.addEventListener("click", click)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); host.removeEventListener("click", click) }
  }, [color, crack, size, seed, interactive])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: color, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
