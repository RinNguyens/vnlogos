// Tiếng trống: the canvas behind the hero. Dots stand in rings round the drum face, the way sound
// leaves a drum, instead of on a square grid. Every few seconds a soft beat travels out through the
// rings; a click or tap on the drum strikes it harder; the dots lift under the pointer. Under
// reduced motion nothing travels: the rings are drawn once and stay still.
import { useEffect, useRef, type ReactNode } from "react"

type Beat = { x: number; y: number; t: number; a: number }
const TAU = Math.PI * 2, SHADES = 10, GAP = 21, SPEED = 300, LIFE = 3.4, EVERY = 5600
const LIFTED = [231, 177, 76]

export function DrumField({ anchor, className, children }: { /** Selector of the drum the rings are centred on. */ anchor: string; className?: string; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = box.current!, cv = ref.current!, ctx = cv.getContext("2d")
    if (!ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, cx = 0, cy = 0, r0 = 0, raf = 0, timer = 0, seen = false, key = "", fills: string[] = []
    // Each dot: x, y, distance from the centre, and how much of it shows (fading with distance).
    let pts = new Float32Array(0)
    const beats: Beat[] = []
    const ptr = { x: 0, y: 0, on: false, s: 0 }

    const shades = () => {
      const c = getComputedStyle(cv).color
      if (c === key) return
      key = c
      const m = c.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [128, 128, 128]
      fills = Array.from({ length: SHADES }, (_, i) => { const t = i / (SHADES - 1), e = t * (2 - t); return `rgba(${m.map((v, j) => Math.round(v + (LIFTED[j] - v) * e)).join()},${(0.55 + 0.45 * t).toFixed(2)})` })
    }
    const layout = () => {
      const b = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = b.width; h = b.height
      cv.width = Math.round(w * d); cv.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const a = el.querySelector(anchor)?.getBoundingClientRect()
      cx = a ? a.left + a.width / 2 - b.left : w * 0.75; cy = a ? a.top + a.height / 2 - b.top : h / 2; r0 = a ? a.width / 2 : 0
      const far = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy))
      const out: number[] = []
      for (let r = r0 + GAP, k = 0; r < far; r += GAP, k++) {
        const n = Math.round((TAU * r) / GAP), off = (k % 2) * 0.5
        for (let i = 0; i < n; i++) {
          const th = ((i + off) / n) * TAU, x = cx + r * Math.cos(th), y = cy + r * Math.sin(th)
          if (x < -4 || y < -4 || x > w + 4 || y > h + 4) continue
          out.push(x, y, r, Math.max(0.25, 1 - (r - r0) / (far - r0 + 1) * 0.8))
        }
      }
      pts = Float32Array.from(out)
    }
    const draw = (ms: number) => {
      shades()
      for (let i = beats.length - 1; i >= 0; i--) if ((ms - beats[i].t) / 1000 > LIFE) beats.splice(i, 1)
      ptr.s += ((ptr.on ? 1 : 0) - ptr.s) * 0.12
      const paths = fills.map(() => new Path2D())
      for (let i = 0; i < pts.length; i += 4) {
        const x = pts[i], y = pts[i + 1], show = pts[i + 3]
        let lift = 0, mx = 0, my = 0
        for (const b of beats) {
          const age = (ms - b.t) / 1000, fromDrum = b.x === cx && b.y === cy
          const dx = x - b.x, dy = y - b.y, d = fromDrum ? pts[i + 2] : Math.hypot(dx, dy) || 1
          // A beat leaves the rim of the drum, not its centre; a ripple leaves the pointer.
          const q = (d - (fromDrum ? r0 : 0) - age * SPEED) / 26
          if (q * q > 9) continue
          const e = b.a * Math.exp(-age * 0.9 - q * q)
          lift += e; mx += (dx / d) * e * 5; my += (dy / d) * e * 5
        }
        if (ptr.s > 0.02) { const dx = x - ptr.x, dy = y - ptr.y, u = (dx * dx + dy * dy) / 19600; if (u < 6) lift += ptr.s * 0.9 * Math.exp(-u) }
        lift = Math.min(1, lift)
        const rad = 1.25 * show * (1 + 1.3 * lift)
        const p = paths[Math.round(lift * (SHADES - 1))]
        p.moveTo(x + mx + rad, y + my); p.arc(x + mx, y + my, rad, 0, TAU)
      }
      ctx.clearRect(0, 0, w, h)
      paths.forEach((p, i) => { ctx.fillStyle = fills[i]; ctx.fill(p) })
    }
    const busy = () => beats.length > 0 || ptr.on || ptr.s > 0.02
    const frame = (ms: number) => { raf = 0; draw(ms); if (seen && busy()) raf = requestAnimationFrame(frame) }
    const go = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const beat = (a: number, x = cx, y = cy) => { if (calm) return; beats.push({ x, y, t: performance.now(), a }); if (beats.length > 10) beats.shift(); go() }
    // The idle beat: tùng, then a lighter cắc close behind.
    const idle = () => { if (seen && !document.hidden) { beat(0.5); setTimeout(() => beat(0.28), 420) } }
    const where = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top; ptr.on = true }
    const move = (e: PointerEvent) => { where(e); go() }
    const down = (e: PointerEvent) => {
      where(e)
      if (e.pointerType !== "mouse") ptr.on = false
      if (Math.hypot(ptr.x - cx, ptr.y - cy) <= r0) beat(1.1); else beat(0.7, ptr.x, ptr.y)
    }
    const leave = () => { ptr.on = false; go() }
    const ro = new ResizeObserver(() => { layout(); cancelAnimationFrame(raf); raf = 0; draw(performance.now()); if (busy()) go() })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go() })
    ro.observe(cv); io.observe(cv)
    // The theme changes the dots' colour without resizing anything.
    const mo = new MutationObserver(() => go())
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    if (!calm) timer = window.setInterval(idle, EVERY)
    // The opening strike, as the face finishes uncovering (mở trống, styles/home.css): tùng, cắc.
    const first = window.setTimeout(() => { if (seen && !document.hidden) { beat(1.05); setTimeout(() => beat(0.3), 420) } }, 760)
    el.addEventListener("pointermove", move); el.addEventListener("pointerdown", down); el.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(first); ro.disconnect(); io.disconnect(); mo.disconnect()
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerleave", leave)
    }
  }, [anchor])
  return (
    <div ref={box} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <canvas ref={ref} className="hm-field" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  )
}
