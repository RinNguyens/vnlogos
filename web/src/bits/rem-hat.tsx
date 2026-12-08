// RemHat: a bead curtain in a doorway. Strands of wooden beads and bamboo tubes hang from a rail, swing apart where the pointer passes and sway back until they settle.
// From vnlogos Studio (https://vnlogos.com/studio/rem-hat/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// Wood, bamboo, lacquer red and a dark green: the colours these curtains are usually strung in.
const BEADS = ["#8a5a33", "#d2b48a", "#a8321f", "#2f5a4d"]

type Strand = { x: number; th: number; v: number; tip: number; len: number }

export type RemHatProps = {
  /** Distance between strands, in px. */
  gap?: number
  /** Diameter of a round bead, in px. */
  bead?: number
  /** Colours of the beads. They run in slanted bands across the curtain. */
  colors?: string[]
  /** How far from the pointer a strand is pushed aside, in px. */
  reach?: number
  /** How far down the strands hang, as a share of the height. */
  drop?: number
  /** What is behind the curtain. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function RemHat({ gap = 15, bead = 8, colors = BEADS, reach = 70, drop = 0.94, children, className, style }: RemHatProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, last = 0
    let strands: Strand[] = []
    const mouse = { x: -9999, y: -9999 }
    const tube = bead * 1.7, unit = tube * 2 + bead + 3
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const n = Math.max(2, Math.floor(w / gap)), x0 = (w - (n - 1) * gap) / 2
      // Hung as if someone has just walked through: a wave that the first seconds settle. The ends are cut in a shallow scallop.
      strands = Array.from({ length: n }, (_, i) => ({ x: x0 + i * gap, th: calm ? 0 : 0.11 * Math.sin(i * 0.33), v: 0, tip: 0, len: h * drop - 6 - (i % 2) * unit * 0.5 - Math.abs(Math.sin(i * 0.4)) * unit * 0.6 }))
    }
    const draw = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016), t = now / 1000
      last = now
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = "round"
      strands.forEach((s, i) => {
        if (!calm) {
          // A pendulum: pulled back to plumb, damped, nudged by a draught, and held aside by the pointer.
          let push = 0
          const px = s.x + Math.sin(s.th) * mouse.y, dx = px - mouse.x
          if (mouse.y > 0 && mouse.y < s.len + 12 && Math.abs(dx) < reach) push = (dx < 0 || (dx === 0 && s.x < mouse.x) ? -1 : 1) * 15 * Math.atan(((reach - Math.abs(dx)) * 0.85) / Math.max(mouse.y, 50))
          s.v += (-15 * s.th - 1.25 * s.v + push + 0.05 * Math.sin(t * 0.8 + i * 0.37)) * dt
          s.th = Math.max(-1.1, Math.min(1.1, s.th + s.v * dt))
          s.tip += (s.th - s.tip) * Math.min(1, dt * 7)
        }
        // Walk down the strand; the lower end follows the top a moment late, which gives the whip.
        let x = s.x, y = 5, k = 0, at = 0
        const pts: [number, number, number, number, boolean, string][] = []
        while (at < s.len - bead) {
          const round = k % 3 === 2, seg = round ? bead : tube
          const a = s.th + (s.tip - s.th) * (at / s.len) * 1.6
          const nx = x + Math.sin(a) * seg, ny = y + Math.cos(a) * seg
          // Colour steps along the strand and shifts from strand to strand: slanted bands that turn into chevrons.
          pts.push([x, y, nx, ny, round, colors[Math.floor((k + Math.abs((i % 10) - 5) * 1.5) / 3) % colors.length]])
          x = nx + Math.sin(a) * 1.5; y = ny + Math.cos(a) * 1.5; at += seg + 1.5; k++
        }
        // The cord runs through every piece, so it bends with the strand.
        ctx.globalAlpha = 0.5; ctx.strokeStyle = "#2a1c12"; ctx.lineWidth = 0.8
        ctx.beginPath(); ctx.moveTo(s.x, 4)
        for (const p of pts) ctx.lineTo(p[2], p[3])
        ctx.stroke()
        ctx.globalAlpha = 1
        for (const [ax, ay, bx, by, round, c] of pts) {
          const mx = (ax + bx) / 2, my = (ay + by) / 2
          ctx.fillStyle = ctx.strokeStyle = c
          if (round) { ctx.beginPath(); ctx.arc(mx, my, bead / 2, 0, Math.PI * 2); ctx.fill() }
          else { ctx.lineWidth = bead * 0.58; ctx.beginPath(); ctx.moveTo(ax + (bx - ax) * 0.16, ay + (by - ay) * 0.16); ctx.lineTo(bx - (bx - ax) * 0.16, by - (by - ay) * 0.16); ctx.stroke() }
          // A sliver of light down the left of each piece makes it round.
          ctx.strokeStyle = "rgb(255 255 255 / .34)"; ctx.lineWidth = bead * 0.16
          ctx.beginPath()
          if (round) ctx.arc(mx, my, bead * 0.27, Math.PI * 0.95, Math.PI * 1.45)
          else { ctx.moveTo(ax + (bx - ax) * 0.2 - bead * 0.14, ay + (by - ay) * 0.2); ctx.lineTo(bx - (bx - ax) * 0.2 - bead * 0.14, by - (by - ay) * 0.2) }
          ctx.stroke()
        }
      })
      // The rail the strands are tied to.
      ctx.fillStyle = "#3b2416"; ctx.fillRect(0, 0, w, 6)
      ctx.fillStyle = "rgb(255 255 255 / .16)"; ctx.fillRect(0, 1, w, 1.5)
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const leave = () => { mouse.x = mouse.y = -9999 }
    const ro = new ResizeObserver(() => { size(); if (calm) draw(0) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) { last = performance.now(); raf = requestAnimationFrame(draw) } })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave) }
  }, [gap, bead, colors, reach, drop])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" }} />
    </div>
  )
}
