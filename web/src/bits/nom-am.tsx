// NomAm: nồm, the damp season. It fogs whatever is inside like a wet tile or a windowpane; the pointer wipes it clear, drops run down from the wiped streak, and the fog creeps back.
// From vnlogos Studio (https://vnlogos.com/studio/nom-am/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type NomAmProps = {
  /** What gets fogged over. It stays in the page for screen readers and for search. */
  children: ReactNode
  /** How thick the fog is, 0 to 1. */
  density?: number
  /** Colour of the fog. */
  color?: string
  /** Width of the streak the pointer wipes, in px. */
  brush?: number
  /** Seconds for a wiped streak to fog over again. */
  refog?: number
  /** Let drops run down from where it was wiped. */
  drips?: boolean
  /** Wipe one short streak by itself on arrival, so people see that it can be wiped. */
  hint?: boolean
  className?: string
  style?: CSSProperties
}

// The fog is kept as a coarse grid of "how clear is it here", one cell every few px.
// Drawn small and stretched with smoothing, it gives soft edges for nothing and fogs back evenly.
const CELL = 5

export function NomAm({ children, density = 0.86, color = "#e6ecee", brush = 46, refog = 5, drips = true, hint = true, className, style }: NomAmProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    const small = document.createElement("canvas"), sctx = small.getContext("2d")
    const beads = document.createElement("canvas"), bctx = beads.getContext("2d")
    if (!canvas || !ctx || !sctx || !bctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, cols = 1, rows = 1, raf = 0, seen = true, running = false, last = 0
    let clear = new Float32Array(1), img = sctx.createImageData(1, 1)
    let hintAt = hint && !calm ? -1 : 0
    const runs: { x: number; y: number; v: number }[] = []
    const prev = { x: -1, y: -1 }
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      cols = Math.max(1, Math.ceil(w / CELL)); rows = Math.max(1, Math.ceil(h / CELL))
      small.width = cols; small.height = rows
      clear = new Float32Array(cols * rows); img = sctx.createImageData(cols, rows)
      // Fog on glass is thousands of tiny beads of water: each one a shadow below and a glint above.
      beads.width = canvas.width; beads.height = canvas.height
      bctx.setTransform(d, 0, 0, d, 0, 0)
      for (let n = Math.round((w * h) / 45); n > 0; n--) {
        const x = Math.random() * w, y = Math.random() * h, b = 0.35 + Math.random() ** 5 * 2.6
        bctx.fillStyle = `rgb(0 0 0 / ${0.03 + b * 0.025})`; bctx.beginPath(); bctx.arc(x, y + b * 0.3, b, 0, 7); bctx.fill()
        bctx.fillStyle = "rgb(255 255 255 / .45)"; bctx.beginPath(); bctx.arc(x - b * 0.25, y - b * 0.3, b * 0.4, 0, 7); bctx.fill()
      }
    }
    // Wipe a round patch, fully clear in the middle and softer towards the edge.
    const dab = (x: number, y: number, r: number) => {
      const cr = r / CELL, cx = x / CELL, cy = y / CELL
      for (let j = Math.max(0, Math.floor(cy - cr)); j <= Math.min(rows - 1, Math.ceil(cy + cr)); j++) for (let i = Math.max(0, Math.floor(cx - cr)); i <= Math.min(cols - 1, Math.ceil(cx + cr)); i++) {
        const v = Math.min(1, (1 - ((i + 0.5 - cx) ** 2 + (j + 0.5 - cy) ** 2) / (cr * cr)) * 2.2)
        if (v > clear[j * cols + i]) clear[j * cols + i] = v
      }
    }
    const wipe = (x: number, y: number) => {
      const fromX = prev.x < 0 ? x : prev.x, fromY = prev.y < 0 ? y : prev.y, n = Math.max(1, Math.ceil(Math.hypot(x - fromX, y - fromY) / (brush / 4)))
      for (let k = 1; k <= n; k++) dab(fromX + ((x - fromX) * k) / n, fromY + ((y - fromY) * k) / n, brush / 2)
      // The water a wipe pushes aside gathers at the lower edge, and now and then a drop lets go.
      if (drips && !calm && runs.length < 14 && Math.random() < 0.05 * n) runs.push({ x: x + (Math.random() - 0.5) * brush * 0.8, y: y + brush * 0.4, v: 40 + Math.random() * 70 })
      prev.x = x; prev.y = y
      if (!running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw) }
    }
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (hintAt < 0) hintAt = now + 500
      if (hintAt > 0 && now > hintAt) {
        const u = Math.min(1, (now - hintAt) / 800)
        // One easy sideways swipe, the way you would wipe a window with the side of your hand.
        dab(w * (0.22 + 0.56 * u), h * (0.4 + 0.14 * u + 0.05 * Math.sin(u * Math.PI)), Math.min(brush, h * 0.3) / 2)
        if (u === 1) {
          hintAt = 0
          if (drips) for (const x of [0.36, 0.63]) runs.push({ x: w * x, y: h * (0.46 + 0.14 * x) + Math.min(brush, h * 0.3) * 0.4, v: 70 })
        }
      }
      for (let k = runs.length - 1; k >= 0; k--) {
        const d = runs[k]
        d.y += d.v * dt; d.v *= 1 - dt * 0.9; d.x += Math.sin(d.y * 0.05) * 0.2
        dab(d.x, d.y, CELL * 0.9)
        if (d.v < 9 || d.y > h) runs.splice(k, 1)
      }
      let wet = false
      const fall = calm ? 0 : dt / refog
      for (let i = 0; i < clear.length; i++) {
        if (clear[i] > 0) { clear[i] = Math.max(0, clear[i] - fall); wet = true }
        // Glass stays clear for the first part of the wait, then mists from the edges in.
        img.data[i * 4 + 3] = 255 * (1 - Math.min(1, clear[i] * 1.7))
      }
      sctx.putImageData(img, 0, 0)
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, w, h)
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"
      ctx.drawImage(small, 0, 0, cols * CELL, rows * CELL)
      ctx.globalCompositeOperation = "source-in"
      ctx.fillStyle = color; ctx.fillRect(0, 0, w, h)
      // A slight sheen from above, as damp glass has.
      ctx.globalCompositeOperation = "source-atop"
      const sheen = ctx.createLinearGradient(0, 0, 0, h)
      sheen.addColorStop(0, "rgb(255 255 255 / .35)"); sheen.addColorStop(0.5, "rgb(255 255 255 / 0)"); sheen.addColorStop(1, "rgb(0 0 0 / .12)")
      ctx.fillStyle = sheen; ctx.fillRect(0, 0, w, h)
      ctx.drawImage(beads, 0, 0, w, h)
      // The running drops themselves: a clear bead at the head of each trail.
      ctx.globalCompositeOperation = "source-over"
      for (const r of runs) {
        ctx.fillStyle = "rgb(0 0 0 / .18)"; ctx.beginPath(); ctx.arc(r.x, r.y + 1, 2.6, 0, 7); ctx.fill()
        ctx.fillStyle = "rgb(255 255 255 / .7)"; ctx.beginPath(); ctx.arc(r.x - 0.8, r.y - 0.6, 1.1, 0, 7); ctx.fill()
      }
      running = seen && ((wet && !calm) || runs.length > 0 || hintAt !== 0)
      if (running) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); wipe(e.clientX - r.left, e.clientY - r.top) }
    const leave = () => { prev.x = prev.y = -1 }
    const ro = new ResizeObserver(() => { size(); cancelAnimationFrame(raf); raf = requestAnimationFrame(draw) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); running = false; if (seen) raf = requestAnimationFrame(draw) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointermove", move); host.addEventListener("pointerdown", move); host.addEventListener("pointerleave", leave)
    size()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", move); host.removeEventListener("pointerleave", leave) }
  }, [color, brush, refog, drips, hint])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      {children}
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none", opacity: density }} />
    </div>
  )
}
