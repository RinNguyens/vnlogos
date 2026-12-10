// BienHieu: hand-painted shop sign lettering. Block capitals with a hard offset shadow in sign-painter colours (red on yellow, blue shadow), painted in letter by letter with a brush wipe.
// From vnlogos Studio (https://vnlogos.com/studio/bien-hieu/). MIT.
import { useEffect, useId, useRef, useState, type CSSProperties } from "react"

const css = `
.vnl-bien-hieu-l { display: inline-block; }
.vnl-bien-hieu:not([data-on]) .vnl-bien-hieu-l, .vnl-bien-hieu:not([data-on]) .vnl-bien-hieu-sub { visibility: hidden; }
/* The brush comes down at a slant, so the edge of the wipe leans the same way. */
.vnl-bien-hieu[data-on] .vnl-bien-hieu-l { animation: vnl-bien-hieu-paint calc(var(--vnl-d) * 1.7) cubic-bezier(.3, .1, .4, 1) calc(var(--vnl-i) * var(--vnl-d)) both; }
.vnl-bien-hieu[data-on] .vnl-bien-hieu-sub { animation: vnl-bien-hieu-sub .5s ease-out var(--vnl-end) both; }
@keyframes vnl-bien-hieu-paint { from { clip-path: polygon(-25% -40%, -25% -40%, -55% 140%, -55% 140%); } to { clip-path: polygon(-25% -40%, 190% -40%, 160% 140%, -55% 140%); } }
@keyframes vnl-bien-hieu-sub { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(-20% -5% -20% -5%); } }
@media (prefers-reduced-motion: reduce) { .vnl-bien-hieu .vnl-bien-hieu-l, .vnl-bien-hieu .vnl-bien-hieu-sub { animation: none !important; } }
`

export type BienHieuProps = {
  /** The name on the sign. It is set in capitals. */
  text: string
  /** A smaller line under it: what the shop sells, the hours. */
  sub?: string
  /** Colour of the letters. */
  color?: string
  /** Colour of the hard shadow, and of the small line. */
  shadow?: string
  /** Colour of the board. "transparent" paints straight onto whatever is behind. */
  ground?: string
  /** How far the shadow is thrown, in em. */
  depth?: number
  /** Milliseconds between one letter and the next. */
  speed?: number
  /** How much the hand wavers, in px. 0 is machine-cut. */
  wobble?: number
  /** Paint it again once it is done. */
  loop?: boolean
  className?: string
  style?: CSSProperties
}

export function BienHieu({ text, sub, color = "#d3241c", shadow = "#1d4c9e", ground = "#f7cb2b", depth = 0.07, speed = 150, wobble = 1.6, loop = false, className, style }: BienHieuProps) {
  const id = `vnl-bien-hieu-${useId().replace(/[^a-z0-9]/gi, "")}`
  const root = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(0)
  const count = [...text].filter((c) => c.trim()).length
  useEffect(() => {
    const el = root.current
    if (!el) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect(); setRun(1)
      if (loop && !matchMedia("(prefers-reduced-motion: reduce)").matches) timer = window.setInterval(() => setRun((r) => r + 1), count * speed + 3400)
    }, { threshold: 0.2 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [loop, count, speed])

  // A block shadow is the same letter repeated down a diagonal, close enough together to read as solid.
  const block = Array.from({ length: 8 }, (_, n) => `${(((n + 1) * depth) / 8).toFixed(4)}em ${(((n + 1) * depth) / 8).toFixed(4)}em 0 ${shadow}`).join(", ")
  const bare = ground === "transparent"
  let i = 0
  return (
    <div ref={root} className={`vnl-bien-hieu${className ? ` ${className}` : ""}`} data-on={run > 0 || undefined} role="img" aria-label={sub ? `${text}. ${sub}` : text}
      style={{ display: "inline-block", boxSizing: "border-box", maxWidth: "100%", padding: bare ? undefined : ".5em .85em .55em", textAlign: "center", lineHeight: 1.12, fontFamily: 'system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', fontWeight: 900,
        // A sheet of tin with a painted line run round the edge, the way a sign painter frames his work.
        background: bare ? undefined : `linear-gradient(170deg, rgb(255 255 255 / .16), transparent 40%, rgb(0 0 0 / .08)), ${ground}`, borderRadius: bare ? undefined : ".12em",
        boxShadow: bare ? undefined : `inset 0 0 0 .12em ${ground}, inset 0 0 0 .17em ${color}, 0 1px 2px rgb(0 0 0 / .3)`, "--vnl-d": `${speed}ms`, "--vnl-end": `${count * speed + 200}ms`, ...style } as CSSProperties}>
      <style href="vnl-bien-hieu" precedence="default">{css}</style>
      {wobble > 0 && (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id={id} x="-5%" y="-10%" width="110%" height="125%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="11" />
            <feDisplacementMap in="SourceGraphic" scale={wobble * 2} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      <div key={`${run}:${text}`} aria-hidden="true" style={{ filter: wobble > 0 ? `url(#${id})` : undefined }}>
        <div style={{ color, textTransform: "uppercase", letterSpacing: ".015em", textShadow: block, paddingRight: `${depth}em` }}>
          {text.split(/(\s+)/).map((word, w) => /^\s*$/.test(word) ? word : (
            <span key={w} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {[...word].map((ch, c) => <span key={c} className="vnl-bien-hieu-l" style={{ "--vnl-i": i++ } as CSSProperties}>{ch}</span>)}
            </span>
          ))}
        </div>
        {sub && <div className="vnl-bien-hieu-sub" style={{ marginTop: ".5em", color: shadow, fontSize: "max(10px, .3em)", fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase" }}>{sub}</div>}
      </div>
    </div>
  )
}
