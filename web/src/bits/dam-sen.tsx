// DamSen: a lotus pond seen from above. Round leaves float on dark water with a few buds and open flowers; the pointer makes ripples, and the leaves drift away from them and slowly come back.
// From vnlogos Studio (https://vnlogos.com/studio/dam-sen/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// A small seeded generator (mulberry32): the same seed always lays out the same pond.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// kind: 0 a bare leaf, 1 a bud beside it, 2 an open flower.
type Leaf = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; r: number; rot: number; tone: number; ph: number; kind: number }
const LIFE = 3.2

export type DamSenProps = {
  /** How many leaves. */
  leaves?: number
  /** How many open flowers. About as many buds come with them. */
  flowers?: number
  /** Colour of the leaves. */
  color?: string
  /** Colour of the petals. */
  flower?: string
  /** Colour of the water. */
  water?: string
  /** A different seed lays the pond out differently. */
  seed?: number
  /** Content shown in front of the pond. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function DamSen({ leaves = 16, flowers = 3, color = "#3f7d4a", flower = "#f29bb8", water = "#0e2a2c", seed = 2, children, className, style }: DamSenProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const drops = rng(seed + 99)
    let w = 0, h = 0, raf = 0, seen = true, last = 0, nextDrop = 1.5
    let pads: Leaf[] = []
    const rings: { x: number; y: number; t: number }[] = []
    const lastRing = { x: -999, y: -999 }
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const rand = rng(seed), base = Math.sqrt((w * h * 0.5) / (Math.max(1, leaves) * 3.14))
      pads = []
      for (let i = 0; i < leaves; i++) {
        const r0 = base * (0.6 + 0.7 * rand())
        let x = 0, y = 0
        // Try a few spots and keep the first that does not sit on another leaf.
        for (let k = 0; k < 30; k++) { x = rand() * w; y = rand() * h; if (pads.every((o) => Math.hypot(o.x - x, o.y - y) > (o.r + r0) * 0.92)) break }
        pads.push({ x, y, hx: x, hy: y, vx: 0, vy: 0, r: r0, rot: rand() * 6.28, tone: rand() - 0.5, ph: rand() * 6.28, kind: i < flowers ? 2 : i < flowers * 1.7 ? 1 : 0 })
      }
    }
    // A ring of pointed petals around (x, y); `pale` whitens the inner rings.
    const petals = (x: number, y: number, n: number, len: number, wide: number, turn: number, pale: number) => {
      for (const [fill, alpha] of [[flower, 1], ["#fff", pale]] as const) {
        ctx.fillStyle = fill; ctx.globalAlpha = alpha
        ctx.beginPath()
        for (let k = 0; k < n; k++) {
          const a = turn + (k / n) * 6.283, ca = Math.cos(a), sa = Math.sin(a), mx = x + ca * len * 0.5, my = y + sa * len * 0.5
          ctx.moveTo(x, y)
          ctx.quadraticCurveTo(mx - sa * wide, my + ca * wide, x + ca * len, y + sa * len)
          ctx.quadraticCurveTo(mx + sa * wide, my - ca * wide, x, y)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 0.16; ctx.strokeStyle = "#401020"; ctx.lineWidth = 0.7; ctx.stroke()
    }
    const draw = (now: number) => {
      const t = now / 1000, dt = calm ? 0 : Math.min(0.05, (now - last) / 1000)
      last = now
      // Now and then something breaks the surface on its own: a fish, a drop from a leaf.
      if (!calm && t > nextDrop) { rings.push({ x: drops() * w, y: drops() * h, t }); nextDrop = t + 3 + drops() * 4 }
      while (rings.length && t - rings[0].t > LIFE) rings.shift()
      for (const l of pads) {
        // A weak pull home, so a pushed leaf wanders back over several seconds.
        let ax = (l.hx + 3 * Math.sin(t * 0.3 + l.ph) - l.x) * 0.6, ay = (l.hy + 3 * Math.cos(t * 0.23 + l.ph) - l.y) * 0.6
        for (const g of rings) {
          const age = t - g.t, dx = l.x - g.x, dy = l.y - g.y, d = Math.hypot(dx, dy) || 1
          const push = 150 * Math.exp(-(((d - age * 90) / 34) ** 2)) * (1 - age / LIFE)
          ax += (dx / d) * push; ay += (dy / d) * push
        }
        for (const o of pads) {
          if (o === l) continue
          const dx = l.x - o.x, dy = l.y - o.y, d = Math.hypot(dx, dy) || 1, over = (l.r + o.r) * 0.9 - d
          if (over > 0) { ax += (dx / d) * over * 4; ay += (dy / d) * over * 4 }
        }
        l.vx = (l.vx + ax * dt) * (1 - 1.6 * dt); l.vy = (l.vy + ay * dt) * (1 - 1.6 * dt)
        l.x += l.vx * dt; l.y += l.vy * dt; l.rot += l.vx * dt * 0.004
      }
      ctx.globalAlpha = 1; ctx.fillStyle = water; ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.2
      for (const g of rings) {
        const age = t - g.t
        for (const k of [1, 0.7]) { ctx.globalAlpha = 0.3 * k * (1 - age / LIFE); ctx.beginPath(); ctx.arc(g.x, g.y, age * 90 * k + 1, 0, 6.3); ctx.stroke() }
      }
      ctx.globalAlpha = 0.28; ctx.fillStyle = "#000"
      for (const l of pads) { ctx.beginPath(); ctx.arc(l.x + 4, l.y + 6, l.r, 0, 6.3); ctx.fill() }
      for (const l of pads) {
        // A lotus leaf is a full disc with a wavy rim, veins running out from a pale navel.
        const rim = new Path2D(), veins = new Path2D()
        for (let k = 0; k <= 44; k++) {
          const a = (k / 44) * 6.283, rr = l.r * (1 + 0.035 * Math.sin(a * 7 + l.ph) + 0.02 * Math.sin(a * 13 + l.ph * 2))
          rim.lineTo(l.x + Math.cos(a + l.rot) * rr, l.y + Math.sin(a + l.rot) * rr)
        }
        rim.closePath()
        for (let k = 0; k < 16; k++) {
          const a = l.rot + (k / 16) * 6.283
          veins.moveTo(l.x + Math.cos(a) * l.r * 0.1, l.y + Math.sin(a) * l.r * 0.1); veins.lineTo(l.x + Math.cos(a) * l.r * 0.9, l.y + Math.sin(a) * l.r * 0.9)
        }
        ctx.globalAlpha = 1; ctx.fillStyle = color; ctx.fill(rim)
        ctx.globalAlpha = Math.abs(l.tone) * 0.4; ctx.fillStyle = l.tone > 0 ? "#dff5c0" : "#001a10"; ctx.fill(rim)
        ctx.globalAlpha = 0.3; ctx.strokeStyle = "#04140c"; ctx.lineWidth = 1.5; ctx.stroke(rim)
        ctx.globalAlpha = 0.14; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke(veins)
        ctx.globalAlpha = 0.4; ctx.fillStyle = "#e6f7c8"; ctx.beginPath(); ctx.arc(l.x, l.y, l.r * 0.07, 0, 6.3); ctx.fill()
        if (l.tone > 0.2) {
          // The bead of water that rolls about on a lotus leaf.
          const bx = l.x + Math.cos(l.ph) * l.r * 0.4, by = l.y + Math.sin(l.ph) * l.r * 0.4
          ctx.globalAlpha = 0.55; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, 6.3); ctx.fill()
        }
      }
      for (const l of pads) {
        if (!l.kind) continue
        const a = l.rot + l.ph, x = l.x + Math.cos(a) * l.r * 0.95, y = l.y + Math.sin(a) * l.r * 0.95, fr = Math.min(34, Math.max(11, l.r * 0.6))
        if (l.kind === 1) { petals(x, y, 3, fr * 0.42, fr * 0.3, a, 0.05); petals(x, y, 3, fr * 0.26, fr * 0.22, a + 1, 0.3); continue }
        petals(x, y, 11, fr, fr * 0.32, a, 0.08); petals(x, y, 9, fr * 0.74, fr * 0.3, a + 0.3, 0.32); petals(x, y, 7, fr * 0.5, fr * 0.25, a + 0.1, 0.56)
        ctx.globalAlpha = 1; ctx.fillStyle = "#dcbb4c"; ctx.strokeStyle = "#e7952a"; ctx.lineWidth = fr * 0.08
        ctx.beginPath(); ctx.arc(x, y, fr * 0.2, 0, 6.3); ctx.fill(); ctx.stroke()
      }
      ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ripple = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
      if (e.type === "pointermove" && Math.hypot(x - lastRing.x, y - lastRing.y) < 60) return
      lastRing.x = x; lastRing.y = y
      rings.push({ x, y, t: performance.now() / 1000 })
      if (rings.length > 10) rings.shift()
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    if (!calm) { host.addEventListener("pointermove", ripple); host.addEventListener("pointerdown", ripple) }
    size()
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", ripple); host.removeEventListener("pointerdown", ripple) }
  }, [leaves, flowers, color, flower, water, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
