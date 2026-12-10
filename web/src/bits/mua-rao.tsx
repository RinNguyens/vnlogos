// MuaRao: a sudden tropical downpour. Heavy streaks fall at a slant and splash along the bottom, and the pointer carries an umbrella: it stays dry underneath while the rain runs off the rim.
// From vnlogos Studio (https://vnlogos.com/studio/mua-rao/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// The umbrella: half its width, and how high the canopy domes.
const R = 62, TOP = 30

export type MuaRaoProps = {
  /** How heavy the rain is. 1 is a proper downpour. */
  density?: number
  /** How much the rain leans: 0 falls straight, 0.3 is a gusty slant, negative leans the other way. */
  wind?: number
  /** How fast it falls. */
  speed?: number
  /** Colour of the rain. Defaults to the text colour. */
  color?: string
  /** Colour of the umbrella the pointer carries. Pass "" for no umbrella. */
  umbrella?: string
  /** Content shown in front of the rain. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function MuaRao({ density = 1, wind = 0.16, speed = 1, color, umbrella = "#c8201a", children, className, style }: MuaRaoProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0, seen = true, last = 0, spill = 0
    const mouse = { x: 0, y: 0, on: false }, um = { x: 0, y: 0 }
    type Drop = { x: number; y: number; l: number; v: number; floor: number; near: boolean }
    let drops: Drop[] = []
    const splashes: { x: number; y: number; t: number; s: number }[] = []
    const drips: { x: number; y: number; v: number }[] = []
    // A drop starts above the top edge, far enough upwind that the slant carries it into view.
    const fresh = (d: Drop, top: boolean) => {
      d.x = Math.random() * (w + h * Math.abs(wind)) - (wind > 0 ? h * wind : 0)
      d.y = top ? -d.l - Math.random() * 80 : Math.random() * h
      d.floor = h - Math.random() * Math.min(34, h * 0.14) * (d.near ? 1 : 0.4)
    }
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const n = Math.min(900, Math.round((w * h) / 2300 * density))
      drops = Array.from({ length: n }, (_, i) => { const near = i % 3 !== 0, d0 = { x: 0, y: 0, floor: 0, near, l: near ? 14 + Math.random() * 16 : 8 + Math.random() * 8, v: near ? 760 + Math.random() * 380 : 480 + Math.random() * 160 }; fresh(d0, false); return d0 })
    }
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const ink = color || getComputedStyle(canvas).color
      const open = umbrella !== "" && mouse.on
      if (open) { um.x += (mouse.x - um.x) * Math.min(1, dt * 16); um.y += (mouse.y - um.y) * Math.min(1, dt * 16) }
      // The pointer holds the handle; the canopy sits above it.
      const cx = um.x, cy = um.y - 46
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = "round"
      for (const near of [false, true]) {
        ctx.globalAlpha = near ? 0.5 : 0.22
        ctx.lineWidth = near ? 1.3 : 0.8
        ctx.beginPath()
        for (const d of drops) {
          if (d.near !== near) continue
          const y0 = d.y, k = (d.x - cx) / R
          d.y += d.v * speed * dt
          d.x += d.v * speed * wind * dt
          if (open && Math.abs(k) < 1) {
            const roof = cy - TOP * Math.sqrt(1 - k * k)
            if (y0 < roof && d.y >= roof) {
              // It hits the canopy: a small spatter there, and every few hits a fat drop lets go of the rim.
              if (splashes.length < 120) splashes.push({ x: d.x, y: roof, t: now, s: 0.45 })
              if (++spill % 4 === 0) drips.push({ x: cx + (k < 0 ? -1 : 1) * R * (0.86 + Math.random() * 0.14), y: cy, v: 30 })
              fresh(d, true)
              continue
            }
          }
          if (d.y > d.floor) { if (near && splashes.length < 120) splashes.push({ x: d.x, y: d.floor, t: now, s: 1 }); fresh(d, true); continue }
          ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * wind, d.y - d.l)
        }
        ctx.stroke()
      }
      for (let i = drips.length - 1; i >= 0; i--) {
        const d = drips[i]
        d.v += 1500 * dt; d.y += d.v * dt
        ctx.globalAlpha = 0.75; ctx.lineWidth = 2
        ctx.beginPath(); ctx.moveTo(d.x, d.y - 7); ctx.lineTo(d.x, d.y); ctx.stroke()
        if (d.y > h - 5) { splashes.push({ x: d.x, y: h - 5, t: now, s: 1.4 }); drips.splice(i, 1) }
      }
      // A splash is a ring that opens flat on the ground and two beads thrown up from it.
      ctx.lineWidth = 1
      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i], k = (now - s.t) / 260
        if (k >= 1) { splashes.splice(i, 1); continue }
        ctx.globalAlpha = (1 - k) * 0.6
        ctx.beginPath(); ctx.ellipse(s.x, s.y, (2 + 9 * k) * s.s, (1 + 3 * k) * s.s, 0, Math.PI, Math.PI * 2); ctx.stroke()
        const up = Math.sin(k * Math.PI) * 8 * s.s
        ctx.beginPath(); ctx.arc(s.x - 7 * k * s.s, s.y - up, 0.9, 0, 6.29); ctx.arc(s.x + 6 * k * s.s, s.y - up * 0.7, 0.9, 0, 6.29); ctx.fill()
      }
      if (open) {
        ctx.globalAlpha = 1; ctx.lineWidth = 2.2
        ctx.beginPath(); ctx.moveTo(cx, cy - TOP - 6); ctx.lineTo(cx, um.y + 3); ctx.arc(cx - 5, um.y + 3, 5, 0, Math.PI); ctx.stroke()
        ctx.fillStyle = umbrella
        ctx.beginPath(); ctx.ellipse(cx, cy, R, TOP, 0, Math.PI, Math.PI * 2)
        // Back along the hem in four scallops, one between each pair of ribs.
        for (let i = 4; i > 0; i--) ctx.quadraticCurveTo(cx - R + (i - 0.5) * (R / 2), cy - 8, cx - R + (i - 1) * (R / 2), cy)
        ctx.fill()
        ctx.strokeStyle = "rgb(0 0 0 / .25)"; ctx.lineWidth = 1
        ctx.beginPath()
        for (const i of [1, 2, 3]) { const x = cx - R + i * (R / 2); ctx.moveTo(cx, cy - TOP); ctx.quadraticCurveTo(x, cy - TOP * 0.85, x, cy) }
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      if (seen && !calm) raf = requestAnimationFrame(frame)
    }
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
      if (!mouse.on) { mouse.on = true; um.x = mouse.x; um.y = mouse.y }
    }
    const leave = () => { mouse.on = false }
    const ro = new ResizeObserver(() => { size(); if (calm) frame(last) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    if (!calm) { host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave) }
    size()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave) }
  }, [density, wind, speed, color, umbrella])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
