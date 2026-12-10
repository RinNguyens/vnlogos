// NoiLau: the surface of a simmering hotpot seen from above. Bubbles swell and burst, chili oil, herbs and chilies bob on the broth and steam drifts across. It can be the two-broth pot with its S divider.
// From vnlogos Studio (https://vnlogos.com/studio/noi-lau/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// The same pair always gives the same number in [0, 1), so a frame is a pure function of the time
// and nothing has to be remembered between frames.
const hash = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s) }
const TAU = Math.PI * 2

export type NoiLauProps = {
  /** The two-broth pot (lẩu uyên ương): spicy on the left, clear on the right, an S divider between. */
  split?: boolean
  /** Colour of the spicy broth. */
  broth?: string
  /** Colour of the clear broth, used when `split` is on. */
  clear?: string
  /** How hard it boils: 0 is still, 1 a simmer, 2 a rolling boil. */
  heat?: number
  /** How many herbs and chilies float on it. */
  toppings?: number
  /** Steam drifting over the pot. */
  steam?: boolean
  /** A different seed scatters everything differently. */
  seed?: number
  /** Content shown in front of the broth. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function NoiLau({ split = false, broth = "#a82416", clear = "#e3cf9c", heat = 1, toppings = 16, steam = true, seed = 1, children, className, style }: NoiLauProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    // The divider of a two-broth pot is one S from rim to rim.
    const divide = (y: number) => w / 2 + Math.sin((y / h) * TAU) * w * 0.1
    const sCurve = () => { ctx.beginPath(); ctx.moveTo(divide(0), 0); for (let y = 8; y <= h + 8; y += 8) ctx.lineTo(divide(y), y) }
    const ring = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU) }
    const topping = (kind: number, s: number) => {
      if (kind === 0) { // a dried chili, with its stalk
        ctx.fillStyle = "#6d100b"; ctx.beginPath(); ctx.moveTo(-11 * s, 0); ctx.quadraticCurveTo(0, -6 * s, 11 * s, -1 * s); ctx.quadraticCurveTo(0, 5 * s, -11 * s, 0); ctx.fill()
        ctx.strokeStyle = "rgb(255 190 150 / .55)"; ctx.lineWidth = s; ctx.beginPath(); ctx.moveTo(-6 * s, -1.4 * s); ctx.quadraticCurveTo(0, -3.4 * s, 6 * s, -1.8 * s); ctx.stroke()
        ctx.strokeStyle = "#66752c"; ctx.lineWidth = 1.5 * s; ctx.beginPath(); ctx.moveTo(-11 * s, 0); ctx.lineTo(-15 * s, -1.6 * s); ctx.stroke()
      } else if (kind === 1) { // a ring of spring onion
        ctx.strokeStyle = "#7cc257"; ctx.lineWidth = 2.3 * s; ring(0, 0, 4.6 * s); ctx.stroke()
        ctx.strokeStyle = "#dcf3bd"; ctx.lineWidth = 0.8 * s; ring(0, 0, 3.2 * s); ctx.stroke()
      } else if (kind === 2) { // a herb leaf
        ctx.fillStyle = "#3a8a37"; ctx.beginPath(); ctx.moveTo(-11 * s, 0); ctx.quadraticCurveTo(0, -9 * s, 11 * s, 0); ctx.quadraticCurveTo(0, 9 * s, -11 * s, 0); ctx.fill()
        ctx.strokeStyle = "#b9e09a"; ctx.lineWidth = 0.9 * s; ctx.beginPath(); ctx.moveTo(-9 * s, 0); ctx.lineTo(9 * s, 0); ctx.stroke()
      } else { // a slice of fresh chili, seeds showing
        ctx.fillStyle = "#e8401f"; ring(0, 0, 4.4 * s); ctx.fill()
        ctx.fillStyle = "#ffe0ae"; for (let j = 0; j < 3; j++) { ring(Math.cos(j * 2.1) * 1.7 * s, Math.sin(j * 2.1) * 1.7 * s, 0.9 * s); ctx.fill() }
      }
    }
    const draw = (now: number) => {
      const t = now / 1000, u = Math.max(0.7, Math.min(1.6, Math.min(w, h) / 220))
      ctx.globalAlpha = 1
      ctx.fillStyle = split ? clear : broth; ctx.fillRect(0, 0, w, h)
      if (split) { sCurve(); ctx.lineTo(0, h); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = broth; ctx.fill() }
      // The pot is deeper in the middle and shaded by its rim.
      const shade = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.hypot(w, h) * 0.6)
      shade.addColorStop(0, "rgb(0 0 0 / 0)"); shade.addColorStop(1, "rgb(0 0 0 / .4)")
      ctx.fillStyle = shade; ctx.fillRect(0, 0, w, h)
      // Beads of chili oil on the spicy side, of fat on the clear side.
      const drops = Math.min(110, Math.round((w * h) / 1500))
      for (let i = 0; i < drops; i++) {
        const x = hash(i, seed) * w + Math.sin(t * 0.5 + i) * 5 * heat, y = hash(i, seed + 1) * h + Math.cos(t * 0.4 + i * 1.7) * 5 * heat
        const hot = !split || x < divide(y)
        ring(x, y, (1.5 + hash(i, seed + 2) ** 2 * 9) * u)
        ctx.fillStyle = hot ? "rgb(255 150 40 / .2)" : "rgb(255 250 220 / .25)"; ctx.fill()
        ctx.strokeStyle = hot ? "rgb(255 205 120 / .36)" : "rgb(255 255 255 / .45)"; ctx.lineWidth = 0.8; ctx.stroke()
      }
      for (let i = 0; i < toppings; i++) {
        ctx.save()
        ctx.translate((0.06 + hash(i, seed + 3) * 0.88) * w + Math.sin(t * 0.35 + i * 2.1) * 9 * heat, (0.08 + hash(i, seed + 4) * 0.84) * h + Math.cos(t * 0.3 + i * 1.3) * 7 * heat)
        ctx.rotate(hash(i, seed + 5) * TAU + Math.sin(t * 0.3 + i) * 0.35)
        topping(i % 4, u)
        ctx.restore()
      }
      // A bubble swells for most of its cycle, then bursts into a ring and a few droplets, and the next one comes up elsewhere.
      const n = Math.min(80, Math.round((heat * w * h) / 4200))
      for (let i = 0; i < n; i++) {
        const c = (t * heat) / (1 + hash(i, seed + 6) * 1.6) + hash(i, seed + 7), k = Math.floor(c), f = c - k
        const x = hash(i + k * 13, seed + 8) * w, y = hash(i + k * 13, seed + 9) * h, R = (3 + hash(i, k) * 9) * u
        ctx.lineWidth = 1
        if (f < 0.78) {
          const r = R * Math.sqrt(f / 0.78)
          ring(x, y, r); ctx.fillStyle = "rgb(255 255 255 / .1)"; ctx.fill(); ctx.strokeStyle = "rgb(255 255 255 / .55)"; ctx.stroke()
          ctx.beginPath(); ctx.arc(x, y, r * 0.62, Math.PI * 1.05, Math.PI * 1.5); ctx.strokeStyle = "rgb(255 255 255 / .85)"; ctx.stroke()
        } else {
          const p = (f - 0.78) / 0.22
          ctx.globalAlpha = 1 - p
          ring(x, y, R * (1 + p * 0.7)); ctx.strokeStyle = "rgb(255 255 255 / .6)"; ctx.stroke()
          ctx.fillStyle = "#fff"
          for (let j = 0; j < 5; j++) { const a = (j / 5) * TAU + i; ring(x + Math.cos(a) * R * (1 + p * 1.4), y + Math.sin(a) * R * (1 + p * 1.4), 0.9 * u); ctx.fill() }
          ctx.globalAlpha = 1
        }
      }
      if (split) {
        sCurve(); ctx.lineCap = "round"
        ctx.strokeStyle = "rgb(0 0 0 / .35)"; ctx.lineWidth = 9 * u; ctx.stroke()
        ctx.strokeStyle = "#9a9da3"; ctx.lineWidth = 5 * u; ctx.stroke()
        ctx.strokeStyle = "#eceef1"; ctx.lineWidth = 1.4 * u; ctx.stroke()
      }
      if (steam) for (let i = 0; i < 6; i++) {
        const c = t * 0.06 * (0.7 + hash(i, seed + 10)) + hash(i, seed + 11), f = c - Math.floor(c)
        const x = (hash(i, seed + 12) + Math.sin(c * 5 + i) * 0.08) * w, y = h * (1.15 - f * 1.3), r = Math.min(w, h) * (0.3 + hash(i, seed + 13) * 0.3)
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, "rgb(255 255 255 / .17)"); g.addColorStop(1, "rgb(255 255 255 / 0)")
        ctx.globalAlpha = Math.sin(f * Math.PI); ctx.fillStyle = g; ring(x, y, r); ctx.fill()
      }
      ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(2400) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    size()
    if (calm) draw(2400)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [split, broth, clear, heat, toppings, steam, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: broth, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
