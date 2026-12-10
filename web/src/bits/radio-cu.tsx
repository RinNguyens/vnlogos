// RadioCu: the tuning dial of an old radio. Drag the red needle along the band (or turn the knob): it snaps onto a station when you let go, the tuning lamp lights up in tune, and in between the glass fills with static.
// From vnlogos Studio (https://vnlogos.com/studio/radio-cu/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react"

const css = `
.vnl-radio-cu-rr { animation: vnl-radio-cu-rr .16s steps(2) infinite; }
@keyframes vnl-radio-cu-rr { 50% { opacity: .35; transform: translateX(.6px); } }
@media (prefers-reduced-motion: reduce) { .vnl-radio-cu-rr { animation: none; } }
`

export type RadioStation = { freq: number; name: string }
const STATIONS: RadioStation[] = [{ freq: 89.5, name: "Ca nhạc" }, { freq: 93, name: "Thời sự" }, { freq: 97.5, name: "Cải lương" }, { freq: 102.5, name: "Giao thông" }, { freq: 106, name: "Đọc truyện đêm khuya" }]

/** How clearly a frequency comes in: 1 right on the nearest station, down to 0 at `width` away from it. */
export function tuning(freq: number, stations: RadioStation[], width = 0.6) {
  let station: RadioStation | null = null, dist = Infinity
  for (const s of stations) { const d = Math.abs(s.freq - freq); if (d < dist) { dist = d; station = s } }
  return { station, signal: Math.max(0, 1 - dist / width) }
}

export type RadioCuProps = {
  /** Controlled frequency. Leave it out and the dial keeps its own. */
  value?: number
  /** Where the needle rests at first. */
  defaultValue?: number
  /** Called while tuning, with the station when one is in tune and null in between. */
  onChange?: (freq: number, station: RadioStation | null) => void
  /** The stations on the band. */
  stations?: RadioStation[]
  /** Low end of the band. */
  min?: number
  /** High end of the band. */
  max?: number
  /** Band name printed on the glass. */
  band?: string
  /** Unit printed on the glass. */
  unit?: string
  /** How close to a station the needle has to be to snap onto it. */
  snap?: number
  /** Height in px. The width follows the container. */
  height?: number
  /** Sweep the needle across the band once when it first comes into view. */
  sweep?: boolean
  /** What the label says between stations. */
  staticText?: string
  /** Colour of the wooden case. */
  wood?: string
  /** Colour of the dial glass. */
  glass?: string
  /** Colour of the needle. */
  needle?: string
  /** Colour of the tuning lamp. */
  lamp?: string
  /** What a screen reader calls the dial. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function RadioCu({ value, defaultValue = 97.5, onChange, stations = STATIONS, min = 88, max = 108, band = "FM", unit = "MHz", snap = 0.6, height = 120, sweep = true, staticText = "rè rè…", wood = "#6a3b22", glass = "#f1e3be", needle = "#d3261b", lamp = "#6dff8f", ariaLabel = "Dò đài", className, style }: RadioCuProps) {
  const span = max - min, H = height
  // With a sweep the needle starts at the low end; the browser then tunes in from there.
  const [own, setOwn] = useState(sweep && value === undefined ? min + span * 0.03 : defaultValue)
  const [wide, setWide] = useState(true)
  const [calm, setCalm] = useState(false)
  const f = Math.min(max, Math.max(min, value ?? own))
  const { station, signal } = tuning(f, stations, snap)
  const tuned = station && signal >= 0.5 ? station : null
  const glassRef = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const anim = useRef(0), drag = useRef<{ abs: boolean; x: number; y: number; f: number } | null>(null), level = useRef(1 - signal)
  useEffect(() => { level.current = 1 - signal })

  const pos = (x: number) => `${6 + ((x - min) / span) * 88}%`
  const emit = (x: number, fire = true) => {
    const n = Math.round(Math.min(max, Math.max(min, x)) * 20) / 20
    setOwn(n)
    if (fire) { const t = tuning(n, stations, snap); onChange?.(n, t.station && t.signal >= 0.5 ? t.station : null) }
  }
  const glide = (from: number, to: number, ms: number, fire: boolean) => {
    cancelAnimationFrame(anim.current)
    const t0 = performance.now()
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
      emit(from + (to - from) * e, fire)
      if (k < 1) anim.current = requestAnimationFrame(step)
    }
    anim.current = requestAnimationFrame(step)
  }

  useEffect(() => {
    const el = glassRef.current
    if (!el) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    setCalm(reduce)
    const ro = new ResizeObserver(() => setWide(el.getBoundingClientRect().width >= 260))
    ro.observe(el)
    let io: IntersectionObserver | undefined
    if (sweep && value === undefined) {
      if (reduce) setOwn(defaultValue)
      else {
        io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io?.disconnect(); glide(min + span * 0.03, defaultValue, 1900, false) } }, { threshold: 0.5 })
        io.observe(el)
      }
    }
    return () => { ro.disconnect(); io?.disconnect(); cancelAnimationFrame(anim.current) }
    // Only on mount: the sweep is a greeting, not something to repeat when props change.
  }, [])

  // Static: coarse grain on purpose (half resolution, no devicePixelRatio), redrawn about 20 times a second.
  const noisy = 1 - signal > 0.02
  useEffect(() => {
    const c = canvas.current, ctx = c?.getContext("2d")
    if (!c || !ctx) return
    const draw = () => {
      const w = Math.max(1, Math.round(c.clientWidth / 2)), h = Math.max(1, Math.round(c.clientHeight / 2))
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
      const img = ctx.createImageData(w, h), d = img.data, p = level.current * 0.15
      for (let i = 0; i < d.length; i += 4) if (Math.random() < p) { const g = Math.random() * 80; d[i] = g + 40; d[i + 1] = g + 28; d[i + 2] = g + 12; d[i + 3] = 50 + Math.random() * 130 }
      ctx.putImageData(img, 0, 0)
    }
    if (!noisy) { ctx.clearRect(0, 0, c.width, c.height); return }
    if (calm) { draw(); return }
    let raf = 0, seen = true, last = 0
    const loop = (now: number) => { if (now - last > 48) { draw(); last = now } if (seen) raf = requestAnimationFrame(loop) }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(loop) })
    const ro = new ResizeObserver(draw)
    io.observe(c); ro.observe(c)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect() }
  }, [noisy, calm])

  const fromX = (x: number) => { const r = glassRef.current?.getBoundingClientRect(); return r ? min + ((x - r.left - r.width * 0.06) / (r.width * 0.88)) * span : f }
  const down = (abs: boolean) => (e: PointerEvent<HTMLElement>) => {
    cancelAnimationFrame(anim.current)
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { abs, x: e.clientX, y: e.clientY, f }
    if (abs) emit(fromX(e.clientX))
  }
  const move = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current, w = glassRef.current?.getBoundingClientRect().width ?? 300
    if (!d) return
    // On the glass the needle goes where the finger is; on the knob, right or up turns it up the band.
    emit(d.abs ? fromX(e.clientX) : d.f + ((e.clientX - d.x - (e.clientY - d.y)) / (w * 0.88)) * span * 0.6)
  }
  const up = () => {
    if (!drag.current) return
    drag.current = null
    if (station && signal > 0 && station.freq !== f) glide(f, station.freq, 260, true)
  }
  const key = (e: KeyboardEvent<HTMLElement>) => {
    const sorted = [...stations].sort((a, b) => a.freq - b.freq)
    const to: Record<string, number | undefined> = {
      ArrowRight: f + 0.1, ArrowUp: f + 0.1, ArrowLeft: f - 0.1, ArrowDown: f - 0.1, Home: min, End: max,
      PageUp: sorted.find((s) => s.freq > f + 0.01)?.freq, PageDown: sorted.reverse().find((s) => s.freq < f - 0.01)?.freq,
    }
    if (!(e.key in to)) return
    e.preventDefault()
    const n = to[e.key]
    if (n === undefined) return
    if (e.key.startsWith("Page")) glide(f, n, 320, true)
    else emit(n)
  }

  const step = wide ? 2 : 4, ticks: number[] = []
  for (let x = Math.ceil(min * 2) / 2; x <= max + 1e-6; x += 0.5) ticks.push(x)
  const ink = "#3a2614"
  return (
    <div className={className} style={{ display: "flex", gap: H * 0.1, height: H, padding: H * 0.1, boxSizing: "border-box", borderRadius: H * 0.12, userSelect: "none", WebkitUserSelect: "none", font: `600 ${(H * 0.1).toFixed(1)}px/1.1 system-ui, sans-serif`,
      background: `repeating-linear-gradient(94deg, rgb(0 0 0 / .08) 0 2px, transparent 2px 9px), linear-gradient(180deg, color-mix(in srgb, ${wood} 78%, #fff), ${wood} 45%, color-mix(in srgb, ${wood} 70%, #000))`,
      boxShadow: "inset 0 1px 0 rgb(255 255 255 / .22), inset 0 -2px 0 rgb(0 0 0 / .25), 0 12px 24px -14px rgb(0 0 0 / .7)", ...style }}>
      <style href="vnl-radio-cu" precedence="default">{css}</style>
      <div ref={glassRef} role="slider" tabIndex={0} aria-label={ariaLabel} aria-valuemin={min} aria-valuemax={max} aria-valuenow={Number(f.toFixed(2))}
        aria-valuetext={`${f.toFixed(1)} ${unit}${tuned ? `, ${tuned.name}` : ""}`} onPointerDown={down(true)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}
        style={{ position: "relative", flex: 1, minWidth: 0, overflow: "hidden", borderRadius: H * 0.06, cursor: "ew-resize", touchAction: "pan-y", color: ink, background: glass, boxShadow: `inset 0 0 ${H * 0.2}px rgb(90 50 10 / .5), 0 0 0 2px #cdb98a, 0 0 0 4px #24150c` }}>
        {/* The dial lamp behind the glass, brighter when a station comes in. */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 75% 95% at 50% 75%, rgb(255 186 80 / ${(0.22 + 0.4 * signal).toFixed(2)}), transparent 72%)` }} />
        <div style={{ position: "absolute", left: "4%", right: "4%", top: "8%", display: "flex", alignItems: "center", gap: H * 0.05 }}>
          <span aria-hidden="true" style={{ flex: "none", width: H * 0.09, height: H * 0.09, borderRadius: "50%", background: `color-mix(in srgb, ${lamp} ${Math.round(20 + 80 * signal)}%, #203028)`, boxShadow: `0 0 ${(H * 0.12 * signal).toFixed(1)}px ${lamp}, inset 0 1px 1px rgb(0 0 0 / .4)` }} />
          <span aria-hidden="true" style={{ fontWeight: 800, letterSpacing: ".08em" }}>{band}</span>
          <span aria-hidden="true" className={tuned ? undefined : "vnl-radio-cu-rr"} style={{ flex: 1, minWidth: 0, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontStyle: tuned ? "normal" : "italic", opacity: tuned ? 0.4 + 0.6 * signal : 0.65 }}>{tuned ? tuned.name : staticText}</span>
          <span aria-hidden="true" style={{ opacity: 0.6, fontSize: "0.85em" }}>{unit}</span>
        </div>
        {/* The printed scale: a tick every 0.5, a number every 2 (every 4 when narrow), a faint medium-wave row under it. */}
        <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: "60%", borderTop: `1px solid ${ink}` }} />
        {ticks.map((x) => {
          const major = Math.abs(x / step - Math.round(x / step)) < 1e-6, whole = Number.isInteger(x)
          return (
            <span key={x} aria-hidden="true">
              <span style={{ position: "absolute", left: pos(x), top: `${60 - (major ? 17 : whole ? 11 : 6)}%`, height: `${major ? 17 : whole ? 11 : 6}%`, width: major ? 1.5 : 1, marginLeft: -0.5, background: ink }} />
              {major && <span style={{ position: "absolute", left: pos(x), top: "64%", transform: "translateX(-50%)", fontSize: "0.95em", fontVariantNumeric: "tabular-nums" }}>{x}</span>}
            </span>
          )
        })}
        {wide && H >= 100 && [53, 60, 70, 80, 100, 120, 140, 160].map((k, i) => (
          <span key={k} aria-hidden="true" style={{ position: "absolute", left: `${8 + i * 12.2}%`, top: "82%", transform: "translateX(-50%)", fontSize: "0.7em", opacity: 0.4 }}>{k}</span>
        ))}
        {stations.map((s) => <span key={s.freq} aria-hidden="true" style={{ position: "absolute", left: pos(s.freq), top: "57%", width: 5, height: 5, marginLeft: -2.5, borderRadius: "50%", background: needle, opacity: 0.45 }} />)}
        <div aria-hidden="true" style={{ position: "absolute", left: pos(f), top: "6%", bottom: "6%", width: 2, marginLeft: -1, borderRadius: 1, background: needle, boxShadow: `0 0 5px color-mix(in srgb, ${needle} 70%, transparent)` }} />
        <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", imageRendering: "pixelated", mixBlendMode: "multiply", pointerEvents: "none" }} />
        {/* Light catching the glass. */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(172deg, rgb(255 255 255 / .38), transparent 38%)" }} />
      </div>
      {/* The tuning knob: knurled bakelite rim, cream cap, a mark that turns with the band. */}
      <div aria-hidden="true" onPointerDown={down(false)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        style={{ flex: "none", alignSelf: "center", display: "grid", placeItems: "center", width: H * 0.62, height: H * 0.62, borderRadius: "50%", cursor: "grab", touchAction: "none", background: "repeating-conic-gradient(#1a110a 0 5deg, #4b3121 5deg 10deg)", boxShadow: "0 4px 8px rgb(0 0 0 / .55), inset 0 0 0 2px rgb(0 0 0 / .45)" }}>
        <div style={{ position: "relative", width: "74%", height: "74%", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #efe3c8, #b89e6e 60%, #7a6340)", boxShadow: "0 1px 3px rgb(0 0 0 / .5)", transform: `rotate(${(((f - min) / span) * 300 - 150).toFixed(1)}deg)` }}>
          <span style={{ position: "absolute", left: "50%", top: "8%", width: 3, height: "30%", marginLeft: -1.5, borderRadius: 2, background: ink }} />
        </div>
      </div>
    </div>
  )
}
