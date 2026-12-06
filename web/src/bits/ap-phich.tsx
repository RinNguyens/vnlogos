// ApPhich: a slogan block in the manner of a hand-painted public poster. Bold capitals in yellow on flat red, rays fanning out behind, a halftone corner and a blue banner, and the words slam in one at a time.
// From vnlogos Studio (https://vnlogos.com/studio/ap-phich/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

// The halftone corner, bottom right: dots on a staggered grid, biggest in the corner and shrinking away from it,
// all in one path so it costs a single element.
const DOTS = (() => {
  let d = ""
  for (let row = 0; row < 13; row++) {
    for (let col = 0; col < 18; col++) {
      const x = col * 6 + (row % 2) * 3, y = row * 5.6, k = Math.hypot((100 - x) / 100, (70 - y) / 70), r = 2.9 * (1 - k / 1.02)
      if (r > 0.25) d += `M${(x - r).toFixed(2)} ${y.toFixed(2)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`
    }
  }
  return d
})()

const css = `
.vnl-ap-phich { position: relative; overflow: hidden; isolation: isolate; padding: .5em .6em .55em; background: var(--vnl-red); color: var(--vnl-yellow); line-height: 1.02; letter-spacing: -.01em; text-transform: uppercase; }
.vnl-ap-phich::after { content: ""; position: absolute; inset: .16em; border: max(2px, .035em) solid var(--vnl-cream); opacity: .75; pointer-events: none; }
.vnl-ap-phich-rays { position: absolute; inset: 0; z-index: -1; background: repeating-conic-gradient(from 0deg at 6% 112%, var(--vnl-red) 0 4.5deg, var(--vnl-ray) 4.5deg 9deg); transform-origin: 6% 112%; }
.vnl-ap-phich-dots { position: absolute; right: 0; bottom: 0; width: 44%; height: 66%; z-index: -1; fill: var(--vnl-yellow); opacity: .85; }
.vnl-ap-phich-w { display: inline-block; text-shadow: .05em .06em 0 var(--vnl-shade); }
.vnl-ap-phich-band { display: inline-block; margin-top: .3em; padding: .1em .32em .04em; font-size: .6em; letter-spacing: .05em; background: var(--vnl-blue); color: var(--vnl-cream); box-shadow: .07em .08em 0 var(--vnl-shade); transform: rotate(-1.5deg); }
.vnl-ap-phich :is(.vnl-ap-phich-rays, .vnl-ap-phich-dots, .vnl-ap-phich-w, .vnl-ap-phich-band) { opacity: 0; }
.vnl-ap-phich[data-on] { animation: vnl-ap-phich-jolt var(--vnl-g) linear calc(var(--vnl-d) + 230ms) var(--vnl-n) both; }
.vnl-ap-phich[data-on] .vnl-ap-phich-rays { animation: vnl-ap-phich-burst .9s cubic-bezier(.2, .8, .3, 1) var(--vnl-d) both; }
.vnl-ap-phich[data-on] .vnl-ap-phich-dots { animation: vnl-ap-phich-print .5s ease-out calc(var(--vnl-d) + 200ms) both; }
.vnl-ap-phich[data-on] .vnl-ap-phich-w { animation: vnl-ap-phich-slam .42s cubic-bezier(.2, .9, .25, 1.2) calc(var(--vnl-d) + var(--vnl-i) * var(--vnl-g)) both; }
.vnl-ap-phich[data-on] .vnl-ap-phich-band { animation: vnl-ap-phich-paste .38s cubic-bezier(.3, .8, .3, 1) calc(var(--vnl-d) + var(--vnl-n) * var(--vnl-g) + 80ms) both; }
@keyframes vnl-ap-phich-slam { 0% { opacity: 0; transform: scale(2.6) rotate(-6deg); } 55% { opacity: 1; transform: scale(.92) rotate(1deg); } 75% { transform: scale(1.04); } 100% { opacity: 1; transform: none; } }
@keyframes vnl-ap-phich-jolt { 0%, 24%, 100% { transform: none; } 6% { transform: translate(.02em, .035em); } 14% { transform: translate(-.015em, -.01em); } }
@keyframes vnl-ap-phich-burst { from { opacity: 0; transform: scale(1.25) rotate(-4deg); } to { opacity: 1; transform: none; } }
@keyframes vnl-ap-phich-print { from { opacity: 0; } to { opacity: .85; } }
@keyframes vnl-ap-phich-paste { from { opacity: 1; clip-path: inset(0 100% 0 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
@media (prefers-reduced-motion: reduce) {
  .vnl-ap-phich[data-on], .vnl-ap-phich[data-on] * { animation: none !important; }
  .vnl-ap-phich :is(.vnl-ap-phich-rays, .vnl-ap-phich-w, .vnl-ap-phich-band) { opacity: 1; }
  .vnl-ap-phich .vnl-ap-phich-dots { opacity: .85; }
}
`

export type ApPhichProps = {
  /** The slogan. Each word slams in on its own. */
  text?: string
  /** A shorter line on the blue banner underneath. Empty leaves it out. */
  band?: string
  /** Font size in px of the slogan. Everything else scales with it. */
  size?: number
  /** The flat ground. */
  red?: string
  /** The letters and the halftone. */
  yellow?: string
  /** The banner. */
  blue?: string
  /** The frame line and the banner text. */
  cream?: string
  /** Milliseconds between one word landing and the next. */
  gap?: number
  /** Milliseconds to wait before the first word. */
  delay?: number
  /** Start when it scrolls into view (default) or straight away. */
  inView?: boolean
  /** Font family. A heavy sans that has Vietnamese accents works best. */
  fontFamily?: string
  /** Class on the root element. */
  className?: string
  /** Style on the root element. */
  style?: CSSProperties
}

export function ApPhich({ text = "Chung tay giữ phố phường", band = "Xanh · Sạch · Đẹp", size = 52, red = "#c8231c", yellow = "#f4c21b", blue = "#1d4f9c", cream = "#fbf0d9", gap = 240, delay = 150, inView = true, fontFamily = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', className, style }: ApPhichProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const words = text.split(/\s+/).filter(Boolean)
  useEffect(() => {
    const el = ref.current
    if (!el || !inView) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [inView])
  const vars = {
    "--vnl-red": red, "--vnl-yellow": yellow, "--vnl-blue": blue, "--vnl-cream": cream,
    // The rays are the ground warmed towards yellow; the hard shadow is the ground burnt dark.
    "--vnl-ray": `color-mix(in srgb, ${red} 84%, ${yellow})`, "--vnl-shade": `color-mix(in srgb, ${red} 50%, #1a0604)`,
    "--vnl-d": `${delay}ms`, "--vnl-g": `${gap}ms`, "--vnl-n": words.length,
  } as CSSProperties
  return (
    <div ref={ref} className={`vnl-ap-phich${className ? ` ${className}` : ""}`} data-on={on || undefined}
      style={{ ...vars, font: `900 ${size}px/1.02 ${fontFamily}`, ...style }}>
      <style href="vnl-ap-phich" precedence="default">{css}</style>
      <div aria-hidden="true" className="vnl-ap-phich-rays" />
      <svg aria-hidden="true" className="vnl-ap-phich-dots" viewBox="0 0 100 70" preserveAspectRatio="xMaxYMax slice"><path d={DOTS} /></svg>
      <div>
        {words.map((w, i) => <span key={i}><span className="vnl-ap-phich-w" style={{ "--vnl-i": i } as CSSProperties}>{w}</span>{i < words.length - 1 ? " " : ""}</span>)}
      </div>
      {band && <div className="vnl-ap-phich-band">{band}</div>}
    </div>
  )
}
