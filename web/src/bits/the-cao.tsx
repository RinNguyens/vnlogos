// TheCao: a scratch card, like a phone top-up card. A silver panel covers whatever you put inside; rub it with the pointer or a finger and it comes away in rough flakes, and once enough is gone the rest falls away and `onReveal` fires.
// From vnlogos Studio (https://vnlogos.com/studio/the-cao/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

// A small seeded generator, so the speckle and the rough scratch edges are the same every time.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

/** The share of a canvas that is see-through, from 0 to 1, checking every `stride`th pixel. */
export function clearedShare(ctx: CanvasRenderingContext2D, stride = 6): number {
  const { width, height } = ctx.canvas
  if (!width || !height) return 0
  const data = ctx.getImageData(0, 0, width, height).data
  let clear = 0, all = 0
  for (let i = 3; i < data.length; i += 4 * stride) { all++; if (data[i] < 128) clear++ }
  return clear / all
}

// Canvas colour stops do not take color-mix() everywhere, so shades are worked out here.
type RGB = [number, number, number]
function rgbOf(ctx: CanvasRenderingContext2D, c: string): RGB {
  ctx.fillStyle = "#b9bcc3"; ctx.fillStyle = c
  const s = String(ctx.fillStyle)
  if (s.startsWith("#")) return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)) as RGB
  const m = s.match(/[\d.]+/g)
  return m ? [Number(m[0]), Number(m[1]), Number(m[2])] : [185, 188, 195]
}
const toward = (c: RGB, to: number, t: number) => `rgb(${c.map((v) => Math.round(v + (to - v) * t)).join(" ")})`

export type TheCaoProps = {
  /** What is under the silver: a code, a prize, a message. */
  children: ReactNode
  /** Called once, when enough is scratched off and the rest falls away. */
  onReveal?: () => void
  /** Share of the panel to scratch off before the rest goes, from 0 to 1. */
  threshold?: number
  /** Radius of the scratch in px. A coin edge is about 14. */
  brush?: number
  /** Colour of the silver. */
  color?: string
  /** Words printed over the silver. Empty for none. */
  label?: string
  /** Corner radius of the panel in px. */
  radius?: number
  /** What a screen reader says for the panel. Enter or Space scratches it all off. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function TheCao({ children, onReveal, threshold = 0.55, brush = 14, color = "#b9bcc3", label = "CÀO NHẸ", radius = 6, ariaLabel = "Cào lớp bạc để xem", className, style }: TheCaoProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [done, setDone] = useState(false)
  // Until the canvas is painted (and on the prerendered page) a plain silver cover keeps the secret hidden.
  const [ready, setReady] = useState(false)
  const reveal = useRef(onReveal)
  useEffect(() => { reveal.current = onReveal }, [onReveal])
  const finish = useRef(() => {})

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext("2d", { willReadFrequently: true })
    if (!el || !ctx) return
    const rand = rng(7)
    let w = 0, h = 0, touched = false, moves = 0, gone = false
    const paint = () => {
      ctx.globalCompositeOperation = "source-over"
      const base = rgbOf(ctx, color)
      // Brushed metal: light at the edges, a darker band through the middle, then fine speckle.
      const g = ctx.createLinearGradient(0, 0, w, h)
      g.addColorStop(0, toward(base, 255, 0.45))
      g.addColorStop(0.45, toward(base, 0, 0))
      g.addColorStop(0.55, toward(base, 0, 0.18))
      g.addColorStop(1, toward(base, 255, 0.3))
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      const dots = rng(3)
      for (let i = 0; i < (w * h) / 14; i++) {
        ctx.fillStyle = dots() < 0.5 ? "rgb(255 255 255 / .35)" : "rgb(0 0 0 / .12)"
        ctx.fillRect(dots() * w, dots() * h, 1, 1)
      }
      if (label) {
        const fs = Math.max(9, Math.min(15, h / 4))
        ctx.font = `800 ${fs}px system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"
        const step = ctx.measureText(label).width + fs * 2.2
        for (let row = 0, y = fs; y < h + fs; row++, y += fs * 2) {
          for (let x = (row % 2) * (step / 2); x < w + step; x += step) {
            ctx.fillStyle = "rgb(255 255 255 / .4)"; ctx.fillText(label, x + 0.6, y + 0.8)
            ctx.fillStyle = toward(base, 0, 0.38); ctx.fillText(label, x, y)
          }
        }
      }
    }
    const size = () => {
      const r = el.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      // Resizing wipes a canvas, so carry what has been scratched across to the new size.
      const keep = touched && el.width ? Object.assign(document.createElement("canvas"), { width: el.width, height: el.height }) : null
      keep?.getContext("2d")?.drawImage(el, 0, 0)
      w = r.width; h = r.height
      el.width = Math.round(w * d); el.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      if (keep) { ctx.globalCompositeOperation = "source-over"; ctx.drawImage(keep, 0, 0, w, h) } else paint()
    }
    const end = () => { if (gone) return; gone = true; setDone(true); reveal.current?.() }
    finish.current = end
    let last: { x: number; y: number } | null = null
    const at = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
    const scratch = (p: { x: number; y: number }) => {
      const from = last ?? p
      ctx.globalCompositeOperation = "destination-out"
      ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = brush * 1.6
      ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(p.x, p.y); ctx.stroke()
      // Foil tears unevenly: chip small bites out along the edge of the stroke.
      const len = Math.max(1, Math.hypot(p.x - from.x, p.y - from.y))
      for (let i = 0; i < Math.ceil(len / 4) + 2; i++) {
        const k = rand(), a = rand() * Math.PI * 2, d = brush * (0.6 + rand() * 0.55)
        ctx.beginPath(); ctx.arc(from.x + (p.x - from.x) * k + Math.cos(a) * d, from.y + (p.y - from.y) * k + Math.sin(a) * d, 1 + rand() * brush * 0.28, 0, Math.PI * 2); ctx.fill()
      }
      last = p; touched = true
      if (++moves % 8 === 0 && clearedShare(ctx) >= threshold) end()
    }
    const down = (e: PointerEvent) => { if (gone) return; el.setPointerCapture(e.pointerId); last = null; scratch(at(e)) }
    const move = (e: PointerEvent) => { if (last && !gone) scratch(at(e)) }
    const up = () => { last = null; if (touched && !gone && clearedShare(ctx) >= threshold) end() }
    const ro = new ResizeObserver(size)
    ro.observe(el)
    size()
    setReady(true)
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up)
    return () => { ro.disconnect(); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up) }
  }, [brush, color, label, threshold])

  return (
    <div className={className} style={{ position: "relative", display: "inline-block", borderRadius: radius, overflow: "hidden", ...style }}>
      <style href="vnl-the-cao" precedence="default">{`.vnl-the-cao-off { transition: opacity .6s ease, transform .6s ease; } @media (prefers-reduced-motion: reduce) { .vnl-the-cao-off { transition: none; } }`}</style>
      <div aria-hidden={!done}>{children}</div>
      <canvas ref={canvas} aria-hidden="true" className="vnl-the-cao-off"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", touchAction: "none", cursor: "crosshair", opacity: done ? 0 : 1, transform: done ? "scale(1.04)" : "none", pointerEvents: done ? "none" : "auto" }} />
      {!ready && <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, color-mix(in srgb, ${color} 55%, #fff), ${color} 45%, color-mix(in srgb, ${color} 82%, #000) 55%, color-mix(in srgb, ${color} 70%, #fff))` }} />}
      {/* For the keyboard: a button over the panel that scratches it all off. A pointer goes through to the canvas. */}
      {!done && <button type="button" aria-label={ariaLabel} onClick={() => finish.current()} style={{ position: "absolute", inset: 0, width: "100%", padding: 0, border: 0, background: "transparent", pointerEvents: "none", borderRadius: radius, outlineOffset: -3 }} />}
    </div>
  )
}
