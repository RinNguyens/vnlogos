// HoaDao: a blossom branch grows in from a corner, its flowers open one after another and petals drift down. Peach blossom (đào) for the North, yellow apricot (mai) for the South.
// From vnlogos Studio (https://vnlogos.com/studio/hoa-dao/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32): the same seed always grows the same branch.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

type Twig = { pts: { x: number; y: number; w: number }[]; t0: number; t1: number }
type Bloom = { x: number; y: number; r: number; rot: number; at: number; bud: boolean; pale: boolean }

/** The branch for a seed, in units of its own reach, growing from (0, 0) down and to the right. Times run from 0 to 1. */
export function hoaDaoBranch(seed: number) {
  const rand = rng(seed), twigs: Twig[] = [], blooms: Bloom[] = []
  const walk = (x: number, y: number, a: number, len: number, w: number, t0: number, depth: number) => {
    const steps = Math.max(5, Math.round(len / 0.035)), pts = [{ x, y, w }], aim = a
    for (let i = 1; i <= steps; i++) {
      const k = i / steps, t = t0 + len * k, wk = w * (1 - k * 0.65)
      // Old wood is angular: it kinks, then pulls back toward where it was heading.
      a += (rand() - 0.5) * 0.7 + (aim - a) * 0.25
      x += (Math.cos(a) * len) / steps; y += (Math.sin(a) * len) / steps
      pts.push({ x, y, w: wk })
      if (depth < 3 && i > 1 && i < steps && rand() < (depth === 0 ? 0.55 : 0.32)) walk(x, y, a + (rand() < 0.5 ? -1 : 1) * (0.45 + rand() * 0.7), len * (0.3 + rand() * 0.3), wk * 0.62, t, depth + 1)
      if (rand() < (depth === 0 ? 0.25 : 0.7)) blooms.push({ x: x + (rand() - 0.5) * 0.03, y: y + (rand() - 0.5) * 0.03, r: 0.024 + rand() * 0.016, rot: rand() * 6.28, at: t + 0.05 + rand() * 0.3, bud: rand() < 0.28, pale: rand() < 0.4 })
    }
    twigs.push({ pts, t0, t1: t0 + len })
  }
  walk(-0.04, -0.02, 0.5, 1, 0.034, 0, 0)
  const span = 0.25, end = Math.max(...twigs.map((t) => t.t1), ...blooms.map((b) => b.at + span))
  for (const t of twigs) { t.t0 /= end; t.t1 /= end }
  for (const b of blooms) b.at /= end
  return { twigs, blooms, span: span / end }
}

const KINDS = {
  dao: { petal: "#f4a3b8", pale: "#fbd3dc", core: "#c2255c", bud: "#d6457a" },
  mai: { petal: "#f5c211", pale: "#fbdc5a", core: "#c75b12", bud: "#b7bd3a" },
}

export type HoaDaoProps = {
  /** "dao" is the pink peach blossom of the North, "mai" the yellow apricot blossom of the South. */
  kind?: "dao" | "mai"
  /** The corner the branch grows from. */
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
  /** A different seed grows a different branch. */
  seed?: number
  /** How far the branch reaches, as a share of the box. */
  size?: number
  /** How many petals are in the air at once. 0 for none. */
  petals?: number
  /** Seconds the branch takes to grow and flower. */
  duration?: number
  /** Colour of the wood. */
  branch?: string
  /** Content shown in front of the branch. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function HoaDao({ kind = "dao", corner = "top-left", seed = 7, size = 0.8, petals = 14, duration = 4, branch = "#4a3329", children, className, style }: HoaDaoProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const tree = hoaDaoBranch(seed), ink = KINDS[kind], rand = rng(seed + 99)
    const open = tree.blooms.filter((b) => !b.bud)
    const air = Array.from({ length: open.length ? petals : 0 }, () => ({ x: 0, y: 0, vy: 0, ph: rand() * 6.28, s: 0, wait: rand() * 7 }))
    let w = 0, h = 0, S = 1, raf = 0, seen = true, last = 0, time = calm ? duration : 0
    const flipX = corner.endsWith("right"), flipY = corner.startsWith("bottom")
    const X = (x: number) => (flipX ? w - x * S : x * S), Y = (y: number) => (flipY ? h - y * S : y * S)
    const size_ = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height; S = Math.min(w, h * 1.5) * size
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now; time += dt
      const g = Math.min(1, time / duration)
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = branch; ctx.lineCap = "round"
      for (const t of tree.twigs) {
        const upto = Math.min(1, (g - t.t0) / (t.t1 - t.t0)) * (t.pts.length - 1)
        for (let i = 0; i < upto; i++) {
          const a = t.pts[i], b = t.pts[i + 1], f = Math.min(1, upto - i)
          ctx.lineWidth = Math.max(0.7, a.w * S)
          ctx.beginPath(); ctx.moveTo(X(a.x), Y(a.y)); ctx.lineTo(X(a.x + (b.x - a.x) * f), Y(a.y + (b.y - a.y) * f)); ctx.stroke()
        }
      }
      for (const b of tree.blooms) {
        const k = Math.min(1, (g - b.at) / tree.span)
        if (k <= 0) continue
        // Opens a little too far, then settles, the way a time-lapse flower does.
        const R = b.r * S * (1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2)
        ctx.save(); ctx.translate(X(b.x), Y(b.y)); ctx.rotate(b.rot)
        if (b.bud) { ctx.fillStyle = ink.bud; ctx.beginPath(); ctx.ellipse(0, 0, R * 0.34, R * 0.46, 0, 0, 6.29); ctx.fill() }
        else {
          ctx.fillStyle = b.pale ? ink.pale : ink.petal; ctx.globalAlpha = 0.93
          for (let p = 0; p < 5; p++) { ctx.rotate(1.2566); ctx.beginPath(); ctx.ellipse(0, -R * 0.56, R * 0.43, R * 0.56, 0, 0, 6.29); ctx.fill() }
          ctx.globalAlpha = 1; ctx.fillStyle = ctx.strokeStyle = ink.core; ctx.lineWidth = Math.max(0.5, R * 0.05)
          ctx.beginPath(); ctx.arc(0, 0, R * 0.17, 0, 6.29); ctx.fill()
          if (R > 5) for (let p = 0; p < 7; p++) { ctx.rotate(0.8976); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -R * 0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -R * 0.5, R * 0.06, 0, 6.29); ctx.fill() }
          ctx.strokeStyle = branch
        }
        ctx.restore()
      }
      for (const p of air) {
        if (p.s === 0) {
          // A petal lets go of a flower that has opened, after its own wait.
          p.wait -= g < 0.75 ? 0 : dt
          if (p.wait > 0) continue
          const from = open[Math.floor(rand() * open.length)]
          p.x = X(from.x); p.y = Y(from.y); p.s = from.r * S * (0.8 + rand() * 0.4); p.vy = 16 + rand() * 22
        }
        p.y += p.vy * dt; p.x += (Math.sin(time * 1.1 + p.ph) * 16 + 5) * dt
        if (p.y > h + 12) { p.s = 0; p.wait = rand() * 3; continue }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(time * 0.9 + p.ph); ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(time * 1.7 + p.ph)))
        ctx.globalAlpha = 0.85; ctx.fillStyle = p.ph > 3.6 ? ink.pale : ink.petal
        ctx.beginPath(); ctx.ellipse(0, 0, p.s * 0.42, p.s * 0.58, 0, 0, 6.29); ctx.fill(); ctx.restore()
      }
      // Once everything is open and nothing falls, there is nothing left to redraw.
      if (seen && !calm && (g < 1 || air.length > 0)) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size_(); if (calm || (time >= duration && air.length === 0)) draw(last) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) { last = performance.now(); raf = requestAnimationFrame(draw) } })
    ro.observe(canvas); io.observe(canvas)
    size_()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [kind, corner, seed, size, petals, duration, branch])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
