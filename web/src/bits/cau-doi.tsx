// CauDoi: a pair of couplet banners (câu đối) that unroll down both sides of whatever sits between them, each word written one under the other.
// From vnlogos Studio (https://vnlogos.com/studio/cau-doi/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

const css = `
.vnl-caudoi { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: start; gap: clamp(12px, 4%, 40px); }
.vnl-caudoi-roll { position: relative; padding-top: 10px; }
.vnl-caudoi-roll::before { content: ""; position: absolute; top: 0; left: -8%; right: -8%; height: 10px; border-radius: 5px; background: linear-gradient(#5a2c12, #2b1408); box-shadow: 0 2px 4px rgb(0 0 0 / .35); z-index: 1; }
.vnl-caudoi-paper { display: flex; flex-direction: column; align-items: center; gap: .32em; padding: 1.1em .7em 1.3em; background: var(--vnl-paper); color: var(--vnl-ink); box-shadow: inset 0 0 0 3px var(--vnl-paper), inset 0 0 0 4px color-mix(in srgb, var(--vnl-ink) 70%, transparent), 0 10px 24px -12px rgb(0 0 0 / .5); clip-path: inset(0 -20px 100% -20px); font-weight: 700; line-height: 1.05; text-transform: uppercase; }
.vnl-caudoi-paper span { opacity: 0; }
.vnl-caudoi[data-on] .vnl-caudoi-paper { animation: vnl-caudoi-roll var(--vnl-time) cubic-bezier(.3, .7, .2, 1) forwards; }
.vnl-caudoi[data-on] .vnl-caudoi-paper span { animation: vnl-caudoi-word .5s ease-out forwards; animation-delay: calc(var(--vnl-time) * var(--i) * .82 + var(--vnl-lag)); }
@keyframes vnl-caudoi-roll { to { clip-path: inset(0 -20px -30px -20px); } }
@keyframes vnl-caudoi-word { from { opacity: 0; transform: translateY(-.3em) scale(1.12); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }
@media (prefers-reduced-motion: reduce) {
  .vnl-caudoi .vnl-caudoi-paper { clip-path: none; animation: none !important; }
  .vnl-caudoi .vnl-caudoi-paper span { opacity: 1; animation: none !important; }
}
`

export type CauDoiProps = {
  /** The first line (vế đối), read top to bottom. It hangs on the right, as tradition has it. */
  first: string
  /** The answering line, on the left. */
  second: string
  /** What stands between the banners. */
  children?: ReactNode
  /** Seconds one banner takes to unroll. */
  duration?: number
  paper?: string
  ink?: string
  className?: string
  style?: CSSProperties
}

function Banner({ line, lag }: { line: string; lag: number }) {
  const words = line.trim().split(/\s+/)
  return (
    <div className="vnl-caudoi-roll" style={{ "--vnl-lag": `${lag}s` } as CSSProperties}>
      <div className="vnl-caudoi-paper" style={{ animationDelay: `${lag}s` }} aria-label={line} role="img">
        {words.map((w, i) => <span key={i} aria-hidden="true" style={{ "--i": i / words.length } as CSSProperties}>{w}</span>)}
      </div>
    </div>
  )
}

export function CauDoi({ first, second, children, duration = 1.6, paper = "#b3211a", ink = "#f3cf7a", className, style }: CauDoiProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  // The banners wait until they are on screen.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`vnl-caudoi${className ? ` ${className}` : ""}`} data-on={on || undefined}
      style={{ "--vnl-paper": paper, "--vnl-ink": ink, "--vnl-time": `${duration}s`, ...style } as CSSProperties}>
      <style href="vnl-caudoi" precedence="default">{css}</style>
      <Banner line={second} lag={duration * 0.35} />
      <div style={{ alignSelf: "center", minWidth: 0 }}>{children}</div>
      <Banner line={first} lag={0} />
    </div>
  )
}
