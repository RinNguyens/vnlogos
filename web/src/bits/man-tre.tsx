// ManTre: a bamboo blind (mành tre). Thin slats hang in front of the children, stir in the wind and ripple under the pointer; click and the blind rolls up from the bottom to show what is behind.
// From vnlogos Studio (https://vnlogos.com/studio/man-tre/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

const RAIL = 6

export type ManTreProps = {
  /** What is behind the blind. It shows faintly through the gaps. */
  children?: ReactNode
  /** Controlled state. Leave it out and the blind rolls on click. */
  open?: boolean
  /** Start rolled up. */
  defaultOpen?: boolean
  /** Called when the blind rolls up or comes down. */
  onOpenChange?: (open: boolean) => void
  /** Colour of the bamboo. */
  color?: string
  /** Colour of the threads that bind the slats. */
  thread?: string
  /** Thickness of one slat in px. */
  slat?: number
  /** 0 is a still room, 1 a breeze, 2 a draught. */
  wind?: number
  /** A different seed gives the slats different shades and knots. */
  seed?: number
  /** What a screen reader says for the blind. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function ManTre({ children, open, defaultOpen = false, onOpenChange, color = "#c9a35c", thread = "#5e4326", slat = 4, wind = 1, seed = 1, ariaLabel = "Mành tre", className, style }: ManTreProps) {
  const [own, setOwn] = useState(defaultOpen)
  const isOpen = open ?? own
  const ref = useRef<HTMLCanvasElement>(null)
  // How far it is rolled, 0 to 1, kept across re-renders so a new prop never makes the blind jump.
  const roll = useRef(isOpen ? 1 : 0)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    const host = canvas?.parentElement
    if (!canvas || !ctx || !host) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const pitch = slat + 1.5, goal = isOpen ? 1 : 0
    let w = 0, h = 0, n = 0, raf = 0, seen = true, last = 0
    // Each slat swings a little towards or away from you: z is that swing, v its speed.
    let z = new Float32Array(0), v = new Float32Array(0), shade: number[] = [], knots: number[][] = []
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const count = Math.ceil(h / pitch) + 1
      if (count === n) return
      n = count; z = new Float32Array(n); v = new Float32Array(n)
      const rand = rng(seed)
      shade = Array.from({ length: n }, () => rand()); knots = Array.from({ length: n }, () => [rand(), rand()])
    }
    const draw = (now: number) => {
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016), t = now / 1000
      last = now
      if (calm) roll.current = goal
      else roll.current = Math.min(1, Math.max(0, roll.current + Math.sign(goal - roll.current) * dt * 1.1))
      const q = roll.current, p = q * q * (3 - 2 * q)
      for (let i = 1; i < n && !calm; i++) {
        const gust = wind * (0.5 + 0.5 * Math.sin(t * 0.31)) * (0.6 * Math.sin(t * 0.9 - i * 0.09) + 0.3 * Math.sin(t * 2.3 - i * 0.21)) * (i / n)
        // Tied to its neighbours by the threads, so a push travels along the blind as a ripple.
        v[i] += (-30 * z[i] + 400 * (z[i - 1] + (i + 1 < n ? z[i + 1] : z[i]) - 2 * z[i]) - 3 * v[i] + 26 * gust) * dt
        z[i] += v[i] * dt
      }
      const r = 5 + 6 * p, end = h - p * (h - RAIL - 2 * r - 2), hang = end - 2 * r
      const ties = w < 300 ? [0.16, 0.84] : [0.1, 0.5, 0.9]
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < n; i++) {
        const y = RAIL + i * pitch + z[i] * 0.6
        if (y + slat > hang) break
        ctx.globalAlpha = 1; ctx.fillStyle = color; ctx.fillRect(0, y, w, slat)
        ctx.fillStyle = "#000"; ctx.globalAlpha = Math.min(0.5, shade[i] * 0.2 + Math.max(0, -z[i]) * 0.22); ctx.fillRect(0, y, w, slat)
        ctx.globalAlpha = 0.28; for (const k of knots[i]) ctx.fillRect(k * w, y, 1.5, slat)
        ctx.fillStyle = "#fff"; ctx.globalAlpha = Math.min(0.6, 0.2 + Math.max(0, z[i]) * 0.3); ctx.fillRect(0, y, w, 1)
      }
      ctx.globalAlpha = 0.9; ctx.strokeStyle = thread; ctx.lineWidth = 1.3
      for (const tie of ties) for (const off of [-2, 2]) {
        ctx.beginPath(); ctx.moveTo(tie * w + off, 0)
        for (let i = 0; i < n && RAIL + i * pitch < hang; i++) ctx.lineTo(tie * w + off + z[i] * 0.9 + (i % 2 ? 0.6 : -0.6), RAIL + i * pitch + slat / 2)
        ctx.lineTo(tie * w + off, end); ctx.stroke()
      }
      // The roll: a cylinder of wound slats with a little shadow under it.
      const round = ctx.createLinearGradient(0, hang, 0, end)
      round.addColorStop(0, "rgb(0 0 0 / .25)"); round.addColorStop(0.3, "rgb(255 255 255 / .3)"); round.addColorStop(0.55, "rgb(0 0 0 / 0)"); round.addColorStop(1, "rgb(0 0 0 / .5)")
      const fall = ctx.createLinearGradient(0, end, 0, end + 9)
      fall.addColorStop(0, "rgb(0 0 0 / .3)"); fall.addColorStop(1, "rgb(0 0 0 / 0)")
      ctx.globalAlpha = 1; ctx.fillStyle = fall; ctx.fillRect(0, end, w, 9)
      ctx.fillStyle = color; ctx.fillRect(0, hang, w, 2 * r); ctx.fillStyle = round; ctx.fillRect(0, hang, w, 2 * r)
      ctx.fillStyle = "#000"; ctx.globalAlpha = 0.22
      for (let k = 1; k < 5; k++) ctx.fillRect(0, hang + r - r * Math.cos((k / 5) * Math.PI), w, 0.8)
      ctx.globalAlpha = 1; ctx.fillStyle = thread
      for (const tie of ties) ctx.fillRect(tie * w - 3, hang, 6, 2 * r)
      ctx.fillRect(0, 0, w, RAIL)
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect(), at = Math.round((e.clientY - b.top - RAIL) / pitch), push = Math.min(24, Math.abs(e.movementX) + Math.abs(e.movementY)) * 0.5
      for (let i = Math.max(1, at - 3); i <= at + 3 && i < n; i++) v[i] += push * (1 - Math.abs(i - at) / 4)
    }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen && !calm) raf = requestAnimationFrame(draw) })
    ro.observe(canvas); io.observe(canvas)
    if (!calm) host.addEventListener("pointermove", move)
    size()
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move) }
  }, [isOpen, color, thread, slat, wind, seed])

  const toggle = () => { setOwn(!isOpen); onOpenChange?.(!isOpen) }
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", minHeight: 120, ...style }}>
      {children}
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" }} />
      {/* Down, the whole blind is the button; rolled up, only the roll under the rail is. */}
      <button type="button" aria-expanded={isOpen} aria-label={ariaLabel} onClick={toggle}
        style={{ position: "absolute", left: 0, top: 0, width: "100%", height: isOpen ? RAIL + 28 : "100%", padding: 0, border: 0, background: "transparent", cursor: "pointer", outlineOffset: -3 }} />
    </div>
  )
}
