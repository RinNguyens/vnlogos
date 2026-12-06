// SuongMu: highland fog. Ridges of pine fade into the distance and soft bands of mist drift between them, thinning out around the pointer.
// From vnlogos Studio (https://vnlogos.com/studio/suong-mu/). MIT.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type SuongMuProps = {
  /** How much fog. 0 is a clear morning, 1.5 is a white-out. */
  density?: number
  /** How fast the fog drifts. 1 is a light breeze. */
  speed?: number
  /** Colour of the nearest pines. Further ridges fade towards the sky. */
  color?: string
  /** Colour of the fog. */
  fog?: string
  /** Colour of the sky. */
  sky?: string
  /** How far round the pointer the fog thins, in px. 0 turns it off. */
  clear?: number
  /** A different seed grows a different hillside. */
  seed?: number
  /** Content shown in front of the hills. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// Any CSS colour as [r, g, b], so it can be mixed with an alpha.
function rgbOf(c: string): [number, number, number] {
  const k = document.createElement("canvas").getContext("2d")
  if (!k) return [200, 200, 200]
  k.fillStyle = c; k.fillRect(0, 0, 1, 1)
  const [r, g, b] = k.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

// A three-needle pine as it stands on Lâm Viên ridges: tall bare trunk, the crown in loose flat tiers near the top.
function pine(g: CanvasRenderingContext2D, x: number, y: number, H: number, rand: () => number) {
  const lean = (rand() - 0.5) * H * 0.08, from = 0.38 + rand() * 0.2, tiers = 4 + Math.floor(rand() * 4)
  g.lineWidth = Math.max(0.7, H * 0.028); g.lineCap = "round"
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + lean, y - H); g.stroke()
  for (let j = 0; j < tiers; j++) {
    const u = j / (tiers - 1), ty = y - H * (from + (1 - from) * u), tx = x + lean * (from + (1 - from) * u)
    const half = H * (0.17 * (1 - u) ** 0.6 + 0.05) * (0.7 + rand() * 0.6), dx = (rand() - 0.5) * half * 0.7
    g.lineWidth = Math.max(0.5, H * 0.012)
    g.beginPath(); g.moveTo(tx, ty + H * 0.03); g.lineTo(tx + dx, ty); g.stroke()
    // Each tier is a few clumps of needles: domed on top, nearly flat underneath.
    for (let m = 0; m < (half > H * 0.1 ? 3 : 2); m++) {
      const rx = half * (m ? 0.5 + rand() * 0.15 : 1), ry = H * (0.035 + rand() * 0.03) * (m ? 0.8 : 1)
      const cx = tx + dx + (m === 0 ? 0 : (m === 1 ? -1 : 1) * half * (0.45 + rand() * 0.25)), cy = ty - (m ? H * 0.015 : 0)
      g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, Math.PI, 0); g.quadraticCurveTo(cx, cy + ry * 0.5, cx - rx, cy); g.fill()
    }
  }
}

export function SuongMu({ density = 1, speed = 1, color = "#1c2a25", fog = "#e6ecea", sky = "#aebfbd", clear = 170, seed = 4, children, className, style }: SuongMuProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d")
    const scratch = document.createElement("canvas"), sx = scratch.getContext("2d")
    if (!canvas || !ctx || !sx) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const L = 4, [fr, fg, fb] = rgbOf(fog), mist = (a: number) => `rgb(${fr} ${fg} ${fb} / ${a})`
    let w = 0, h = 0, raf = 0, seen = true, start = -1
    let layers: HTMLCanvasElement[] = [], bands: HTMLCanvasElement[] = []
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, in: false }
    const make = (cw: number, ch: number, scale: number) => {
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(cw * scale)); c.height = Math.max(1, Math.round(ch * scale))
      const g = c.getContext("2d")
      g?.scale(scale, scale)
      return [c, g] as const
    }
    const build = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      // Fog is soft anyway, so it is drawn at half size.
      scratch.width = Math.max(1, Math.round(w / 2)); scratch.height = Math.max(1, Math.round(h / 2))
      sx.setTransform(0.5, 0, 0, 0.5, 0, 0)
      const rand = rng(seed)
      layers = []; bands = []
      for (let i = 0; i < L; i++) {
        const k = i / (L - 1), [c, g] = make(w, h, d)
        if (!g) return
        const base = h * (0.4 + 0.16 * i), amp = h * (0.05 + 0.025 * i)
        const P = [rand() * 6.28, rand() * 6.28, rand() * 6.28], T = Math.PI * 2 / Math.max(w, 300)
        const F = [T * (0.7 + rand() * 0.7), T * (1.8 + rand() * 1.5), T * (4 + rand() * 3)]
        const ridge = (x: number) => base - amp * (0.55 * Math.sin(x * F[0] + P[0]) + 0.3 * Math.sin(x * F[1] + P[1]) + 0.15 * Math.sin(x * F[2] + P[2]))
        g.fillStyle = color; g.strokeStyle = color
        g.beginPath(); g.moveTo(0, h)
        for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, ridge(x))
        g.lineTo(w, h); g.closePath(); g.fill()
        // Pines stand in stands with gaps between, taller on the near ridges.
        const th = Math.max(8, h * (0.05 + 0.15 * k ** 1.6))
        for (let x = -th * 0.3; x < w + th * 0.3; x += th * (0.12 + rand() * 0.28)) {
          if (Math.sin(x * F[2] * 1.7 + P[2] * 2) + rand() * 0.9 > -0.35) pine(g, x, ridge(x) + th * 0.1, th * (0.6 + rand() * 0.6), rand)
        }
        // Far ridges sink into the sky, and the foot of every ridge into the mist of its valley.
        g.globalCompositeOperation = "source-atop"
        g.globalAlpha = 0.84 * (1 - k) ** 1.15; g.fillStyle = sky; g.fillRect(0, 0, w, h)
        g.globalAlpha = 1
        const foot = g.createLinearGradient(0, base - amp, 0, base + amp * 2 + h * 0.1)
        foot.addColorStop(0, mist(0)); foot.addColorStop(1, mist(0.55 - 0.25 * k))
        g.fillStyle = foot; g.fillRect(0, 0, w, h)
        if (i === 0) {
          g.globalCompositeOperation = "destination-over"
          const air = g.createLinearGradient(0, 0, 0, base)
          air.addColorStop(0, sky); air.addColorStop(1, fog)
          g.fillStyle = air; g.fillRect(0, 0, w, h)
        }
        layers.push(c)
        // The mist band that lies in the valley in front of this ridge, made of many soft puffs that wrap round.
        const [bc, bg] = make(w, h, 0.5)
        if (!bg) return
        const yc = base + amp * 0.5, thick = h * (0.05 + 0.05 * k)
        const lay = bg.createLinearGradient(0, yc - thick * 2, 0, yc + thick * 2)
        lay.addColorStop(0, mist(0)); lay.addColorStop(0.5, mist(0.35 + 0.2 * k)); lay.addColorStop(1, mist(0))
        bg.fillStyle = lay; bg.fillRect(0, yc - thick * 2, w, thick * 4)
        for (let n = Math.ceil(w / (34 - 12 * k)); n > 0; n--) {
          const x = rand() * w, y = yc + (rand() + rand() - 1) * thick * 1.2, ry = thick * (0.45 + rand() * 0.55), rx = thick * (1.6 + rand() * 3.2), a = 0.15 + rand() * 0.25
          for (const ox of [x - w, x, x + w]) {
            if (ox + rx < 0 || ox - rx > w) continue
            bg.save(); bg.translate(ox, y); bg.scale(rx / ry, 1)
            const puff = bg.createRadialGradient(0, 0, 0, 0, 0, ry)
            puff.addColorStop(0, mist(a)); puff.addColorStop(1, mist(0))
            bg.fillStyle = puff; bg.beginPath(); bg.arc(0, 0, ry, 0, Math.PI * 2); bg.fill(); bg.restore()
          }
        }
        bands.push(bc)
      }
    }
    const draw = (now: number) => {
      if (start < 0) start = now
      const t = calm ? 0 : ((now - start) / 1000) * speed
      ptr.on += ((ptr.in ? 1 : 0) - ptr.on) * 0.05
      ptr.x += (ptr.tx - ptr.x) * 0.1; ptr.y += (ptr.ty - ptr.y) * 0.1
      ctx.clearRect(0, 0, w, h)
      layers.forEach((layer, i) => {
        ctx.drawImage(layer, 0, 0, w, h)
        const k = i / (L - 1), ox = (t * (4 + 11 * k)) % w, dy = Math.sin(t * 0.13 + i * 1.7) * h * 0.012
        sx.globalCompositeOperation = "source-over"
        sx.clearRect(0, 0, w, h)
        sx.drawImage(bands[i], ox - w, dy, w, h); sx.drawImage(bands[i], ox, dy, w, h)
        // Near the pointer the fog thins, as if someone walked through it.
        if (clear > 0 && ptr.on > 0.01) {
          const r = clear * (0.7 + 0.5 * k), hole = sx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, r)
          hole.addColorStop(0, `rgb(0 0 0 / ${0.9 * ptr.on})`); hole.addColorStop(1, "rgb(0 0 0 / 0)")
          sx.globalCompositeOperation = "destination-out"; sx.fillStyle = hole; sx.fillRect(ptr.x - r, ptr.y - r, r * 2, r * 2)
        }
        ctx.globalAlpha = Math.min(1, density * (0.75 + 0.4 * k))
        ctx.drawImage(scratch, 0, 0, w, h)
        ctx.globalAlpha = 1
      })
      if (seen && !calm) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top; if (!ptr.in) { ptr.x = ptr.tx; ptr.y = ptr.ty } ptr.in = true }
    const leave = () => { ptr.in = false }
    const ro = new ResizeObserver(() => { build(); cancelAnimationFrame(raf); draw(performance.now()) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen && !calm) raf = requestAnimationFrame(draw) })
    const host = canvas.parentElement!
    ro.observe(canvas); io.observe(canvas)
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave) }
  }, [density, speed, color, fog, sky, clear, seed])
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", background: sky, ...style }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
