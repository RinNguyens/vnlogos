// LongCau: the wire cage of a lottery draw. Numbered balls tumble in a turning drum; press the button, the drum spins up and one ball drops down the chute into the cup.
// From vnlogos Studio (https://vnlogos.com/studio/long-cau/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

type Ball = { n: number; x: number; y: number; vx: number; vy: number; a: number }
// Everything is drawn on a 100 × 120 sheet: the drum sits at (50, 46), the cup under it.
const CX = 50, CY = 46, R = 36, CUP = 23, G = 300, IDLE = 0.35, FAST = 2.4

export type LongCauProps = {
  /** How many balls go in the cage. */
  count?: number
  /** The number on the first ball; the rest count up from it. */
  from?: number
  /** Width in px. The drawing is a little taller than wide and shrinks to fit a narrower container. */
  size?: number
  /** How long the drum spins before a ball comes out, in milliseconds. */
  spin?: number
  /** Colour of the cage and its stand. Defaults to the text colour. */
  color?: string
  /** Colour of the balls. */
  ball?: string
  /** Colour of the numbers. */
  ink?: string
  /** Colour of the ball that was drawn and of the button. */
  accent?: string
  /** A different seed drops the balls in differently. */
  seed?: number
  /** Label of the button. */
  label?: string
  /** Called with the number on the ball that came out. */
  onDraw?: (n: number) => void
  className?: string
  style?: CSSProperties
}

export function LongCau({ count = 10, from = 0, size = 240, spin = 1900, color, ball = "#fbf3dc", ink = "#2a211a", accent = "#d8321f", seed = 7, label = "Quay số", onDraw, className, style }: LongCauProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const go = useRef<(() => void) | null>(null)
  const cb = useRef(onDraw)
  cb.current = onDraw
  const [busy, setBusy] = useState(false)
  const [drawn, setDrawn] = useState<number[]>([])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const r = R * Math.min(0.21, 0.66 / Math.sqrt(count))
    let balls: Ball[] = [], omega = 0, rot = 0, raf = 0, seen = true, last = 0, w = 0
    let phase: "idle" | "spin" | "out" = "idle", until = 0
    let out: { b: Ball; t0: number; x0: number; y0: number } | null = null, cup: number | null = null

    const step = (dt: number) => {
      for (const b of balls) {
        b.vy += G * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += (b.vx / r) * dt
        const d = Math.hypot(b.x, b.y), lim = R - r
        if (d > lim) {
          const nx = b.x / d, ny = b.y / d, vn = b.vx * nx + b.vy * ny
          b.x = nx * lim; b.y = ny * lim
          if (vn > 0) { b.vx -= 1.4 * vn * nx; b.vy -= 1.4 * vn * ny }
          // The wire drags the ball along with it: this is what lifts the balls up the side.
          const pull = (omega * R - (b.vy * nx - b.vx * ny)) * 0.16
          b.vx -= pull * ny; b.vy += pull * nx
        }
      }
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const p = balls[i], q = balls[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.01
        if (d >= r * 2) continue
        const nx = dx / d, ny = dy / d, push = (r * 2 - d) / 2, rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
        p.x -= nx * push; p.y -= ny * push; q.x += nx * push; q.y += ny * push
        if (rel < 0) { const k = rel * 0.9; p.vx += k * nx; p.vy += k * ny; q.vx -= k * nx; q.vy -= k * ny }
      }
    }
    const fill = () => {
      const rand = rng(seed)
      balls = Array.from({ length: count }, (_, i) => ({ n: from + i, x: (rand() - 0.5) * R, y: (rand() - 0.5) * R, vx: 0, vy: 0, a: rand() * 6.28 }))
      // Let them fall and come to rest before the first frame is drawn.
      omega = 0
      for (let i = 0; i < 400; i++) { step(1 / 120); if (i % 8 === 0) for (const b of balls) { b.vx *= 0.8; b.vy *= 0.8 } }
      cup = null
    }
    const one = (x: number, y: number, rr: number, n: number, a: number, hot: boolean) => {
      ctx.save(); ctx.translate(x, y)
      ctx.fillStyle = hot ? accent : ball; ctx.beginPath(); ctx.arc(0, 0, rr, 0, 6.2832); ctx.fill()
      ctx.strokeStyle = "rgb(0 0 0 / .28)"; ctx.lineWidth = 0.5; ctx.stroke()
      ctx.fillStyle = "rgb(255 255 255 / .5)"; ctx.beginPath(); ctx.arc(-rr * 0.35, -rr * 0.4, rr * 0.28, 0, 6.2832); ctx.fill()
      ctx.rotate(a); ctx.fillStyle = hot ? "#fff" : ink; ctx.font = `700 ${rr * 1.15}px system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"
      ctx.fillText(String(n), 0, rr * 0.08)
      ctx.restore()
    }
    const paint = (now: number) => {
      const d = Math.min(2, devicePixelRatio || 1), u = (w / 100) * d
      const line = color || getComputedStyle(canvas).color
      ctx.setTransform(u, 0, 0, u, 0, 0); ctx.clearRect(0, 0, 100, 120)
      ctx.strokeStyle = line; ctx.lineCap = "round"; ctx.lineJoin = "round"
      // The A-frame behind the drum, the chute and the cup the ball lands in.
      ctx.lineWidth = 2.4; ctx.beginPath()
      ctx.moveTo(CX, CY); ctx.lineTo(CX - 31, 116); ctx.moveTo(CX, CY); ctx.lineTo(CX + 31, 116); ctx.moveTo(CX - 37, 116); ctx.lineTo(CX + 37, 116); ctx.stroke()
      ctx.lineWidth = 1.4; ctx.beginPath()
      ctx.moveTo(CX - r - 1.5, CY + R + 2); ctx.lineTo(CX - r - 1.5, CY + R + CUP); ctx.arc(CX, CY + R + CUP, r + 1.5, Math.PI, 0, true); ctx.lineTo(CX + r + 1.5, CY + R + 2); ctx.stroke()
      for (const b of balls) one(CX + b.x, CY + b.y, r, b.n, b.a, false)
      if (out) {
        const k = Math.min(1, (now - out.t0) / 750), a = Math.min(1, k / 0.4), f = Math.max(0, (k - 0.4) / 0.6)
        one(CX + out.x0 * (1 - a), CY + out.y0 + (R - r - out.y0) * a + f * f * (CUP + r), r, out.b.n, out.b.a + k * 5, true)
      } else if (cup !== null) one(CX, CY + R + CUP, r, cup, 0, true)
      // The cage in front of the balls: the hoop, the wires across it, the hub and the crank.
      ctx.save(); ctx.translate(CX, CY); ctx.rotate(rot)
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, R + 1, 0, 6.2832); ctx.stroke()
      ctx.lineWidth = 0.6; ctx.globalAlpha = 0.55
      for (let i = 0; i < 3; i++) for (const squash of [0.34, 0.72]) { ctx.beginPath(); ctx.ellipse(0, 0, R + 1, (R + 1) * squash, (i * Math.PI) / 3, 0, 6.2832); ctx.stroke() }
      ctx.globalAlpha = 1; ctx.fillStyle = line
      ctx.beginPath(); ctx.arc(0, 0, 3, 0, 6.2832); ctx.fill()
      ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(11, 0); ctx.stroke()
      ctx.beginPath(); ctx.arc(11, 0, 2.2, 0, 6.2832); ctx.fill()
      ctx.restore()
    }
    const done = (n: number) => { cup = n; out = null; phase = "idle"; setDrawn((list) => [...list, n]); setBusy(false); cb.current?.(n) }
    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016)
      last = now
      omega += ((phase === "spin" ? FAST : IDLE) - omega) * Math.min(1, dt * 3)
      rot += omega * dt
      step(dt / 2); step(dt / 2)
      if (phase === "spin" && now > until && balls.length) {
        // Whichever ball is lowest when the drum slows is the one that finds the gate.
        const b = balls.reduce((m, x) => (x.y > m.y ? x : m))
        balls = balls.filter((x) => x !== b)
        out = { b, t0: now, x0: b.x, y0: b.y }; phase = "out"
      }
      if (out && now - out.t0 > 750) done(out.b.n)
      paint(now)
      if (seen) raf = requestAnimationFrame(frame)
    }
    go.current = () => {
      if (phase !== "idle") return
      if (!balls.length) { fill(); setDrawn([]) }
      setBusy(true)
      if (calm) {
        const b = balls[Math.floor(Math.random() * balls.length)]
        balls = balls.filter((x) => x !== b); done(b.n); paint(0)
      } else { phase = "spin"; until = performance.now() + spin }
    }
    const fit = () => { w = canvas.getBoundingClientRect().width; const d = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(w * d); canvas.height = Math.round(w * 1.2 * d); paint(performance.now()) }
    const ro = new ResizeObserver(fit)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); last = 0; if (seen && !calm) raf = requestAnimationFrame(frame) })
    fill(); fit(); setDrawn([]); setBusy(false)
    ro.observe(canvas); io.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); go.current = null }
  }, [count, from, spin, color, ball, ink, accent, seed])

  const latest = drawn.length ? drawn[drawn.length - 1] : null
  return (
    <div className={className} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 8, width: size, maxWidth: "100%", color, fontFamily: "system-ui, sans-serif", ...style }}>
      <canvas ref={ref} role="img" aria-label={latest === null ? `Lồng cầu, ${count} quả bóng` : `Lồng cầu, bóng vừa ra: ${latest}`} style={{ display: "block", width: "100%", aspectRatio: "1 / 1.2" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 8, maxWidth: "100%" }}>
        <button type="button" disabled={busy} onClick={() => go.current?.()} style={{ flex: "none", padding: "5px 14px", border: 0, borderRadius: 999, background: accent, color: "#fff", fontFamily: "inherit", fontSize: Math.max(11, size * 0.055), fontWeight: 700, cursor: busy ? "default" : "pointer", opacity: busy ? 0.55 : 1 }}>{label}</button>
        <output aria-live="polite" style={{ fontSize: Math.max(11, size * 0.055), fontWeight: 700, fontVariantNumeric: "tabular-nums", letterSpacing: ".08em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{drawn.slice(-6).join(" ")}</output>
      </div>
    </div>
  )
}
