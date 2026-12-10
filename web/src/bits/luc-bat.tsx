// LucBat: sets a poem in lục bát, six-syllable lines indented and eight-syllable lines out. The syllables appear in reading rhythm and the rhyming ones are joined by a highlight.
// From vnlogos Studio (https://vnlogos.com/studio/luc-bat/). MIT.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"

export type LucBatLine = { syllables: string[]; six: boolean; rhymes: number[] }

/** Reads lines as lục bát. For every syllable, `rhymes` holds the number of the rhyme it belongs to, or -1. */
export function lucBat(lines: string[]): LucBatLine[] {
  let rhyme = 0
  return lines.map((line) => {
    const syllables = line.trim().split(/\s+/).filter(Boolean)
    const rhymes = syllables.map(() => -1)
    // The 6th syllable of a six rhymes with the 6th of the eight under it; the 8th of that eight starts the next rhyme, picked up by the next six.
    if (syllables.length === 6) rhymes[5] = rhyme
    else if (syllables.length === 8) { rhymes[5] = rhyme; rhymes[7] = ++rhyme }
    return { syllables, six: syllables.length === 6, rhymes }
  })
}

const css = `
.vnl-luc-bat-s { display: inline-block; border-radius: .12em; background: linear-gradient(var(--vnl-c, transparent), var(--vnl-c, transparent)) no-repeat 0 92% / 100% .3em; }
.vnl-luc-bat:not([data-on]) .vnl-luc-bat-s, .vnl-luc-bat:not([data-on]) .vnl-luc-bat-k { opacity: 0; }
.vnl-luc-bat[data-on] .vnl-luc-bat-s { animation: vnl-luc-bat-in .42s ease-out var(--vnl-w) both, vnl-luc-bat-mark .5s ease-out calc(var(--vnl-w) + .25s) both; }
.vnl-luc-bat-k { stroke-dasharray: 1; }
.vnl-luc-bat[data-on] .vnl-luc-bat-k { animation: vnl-luc-bat-link .55s ease-in-out var(--vnl-w) both; }
@keyframes vnl-luc-bat-in { from { opacity: 0; transform: translateY(.3em); } to { opacity: 1; transform: none; } }
@keyframes vnl-luc-bat-mark { from { background-size: 0% .3em; } to { background-size: 100% .3em; } }
@keyframes vnl-luc-bat-link { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .vnl-luc-bat .vnl-luc-bat-s, .vnl-luc-bat .vnl-luc-bat-k { animation: none !important; } }
`

const POEM = ["Trăm năm trong cõi người ta,", "Chữ tài chữ mệnh khéo là ghét nhau.", "Trải qua một cuộc bể dâu,", "Những điều trông thấy mà đau đớn lòng."]

export type LucBatProps = {
  /** The poem, one line per string. Lines of six and eight syllables are recognised by counting. */
  lines?: string[]
  /** Milliseconds per syllable. */
  beat?: number
  /** Colours for the rhymes, used in turn. */
  colors?: string[]
  /** How far the six-syllable lines are set in, in em. */
  indent?: number
  /** Draw the line that joins one rhyming syllable to the next. */
  links?: boolean
  /** Read it again once it is done. */
  loop?: boolean
  className?: string
  style?: CSSProperties
}

export function LucBat({ lines = POEM, beat = 260, colors = ["#d4452c", "#2f8f7a", "#d19a1c"], indent = 2, links = true, loop = false, className, style }: LucBatProps) {
  const root = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(0)
  const [paths, setPaths] = useState<{ d: string; c: string; w: number }[]>([])
  // When each syllable is said: two by two, with a breath at the end of the line.
  const { poem, waits, total } = useMemo(() => {
    let t = 0
    const read = lucBat(lines)
    const at = read.map((l) => l.syllables.map((_, i) => { const w = t; t += beat * (i % 2 ? 1.45 : 1); if (i === l.syllables.length - 1) t += beat * 1.4; return w }))
    return { poem: read, waits: at, total: t }
  }, [lines, beat])
  const tint = (g: number) => colors[g % Math.max(1, colors.length)] as string | undefined

  useEffect(() => {
    const el = root.current
    if (!el) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect(); setRun(1)
      if (loop && !matchMedia("(prefers-reduced-motion: reduce)").matches) timer = window.setInterval(() => setRun((r) => r + 1), total + 3200)
    }, { threshold: 0.2 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [loop, total])

  // The joining lines need to know where the words ended up, so they are measured, and measured again when the block is resized.
  useEffect(() => {
    const el = root.current
    if (!el || !links) { setPaths([]); return }
    const measure = () => {
      const last = new Map<string, HTMLElement>()
      const out: { d: string; c: string; w: number }[] = []
      el.querySelectorAll<HTMLElement>("[data-g]").forEach((b) => {
        const g = b.getAttribute("data-g") ?? "", a = last.get(g)
        last.set(g, b)
        if (!a) return
        const x1 = a.offsetLeft + a.offsetWidth / 2, y1 = a.offsetTop + a.offsetHeight * 0.98
        const x2 = b.offsetLeft + b.offsetWidth / 2, y2 = b.offsetTop + b.offsetHeight * 0.08
        const bow = Math.max(6, (y2 - y1) * 0.7)
        out.push({ d: `M${x1.toFixed(1)} ${y1.toFixed(1)}C${x1.toFixed(1)} ${(y1 + bow).toFixed(1)} ${x2.toFixed(1)} ${(y2 - bow).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, c: b.getAttribute("data-c") ?? "currentColor", w: Number(b.getAttribute("data-w")) + 180 })
      })
      setPaths(out)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [links, poem, waits, colors])

  return (
    <div ref={root} className={`vnl-luc-bat${className ? ` ${className}` : ""}`} data-on={run > 0 || undefined} style={{ position: "relative", lineHeight: 1.9, ...style }}>
      <style href="vnl-luc-bat" precedence="default">{css}</style>
      <div key={run}>
        {poem.map((l, n) => (
          <div key={n} style={{ paddingLeft: l.six ? `${indent}em` : undefined }}>
            {l.syllables.map((s, i) => {
              const g = l.rhymes[i], c = g < 0 ? undefined : tint(g)
              return (
                <span key={i}>
                  <span className="vnl-luc-bat-s" data-g={g < 0 ? undefined : g} data-w={waits[n][i]} data-c={c}
                    style={{ "--vnl-w": `${waits[n][i]}ms`, "--vnl-c": c && `color-mix(in srgb, ${c} 42%, transparent)` } as CSSProperties}>{s}</span>
                  {i < l.syllables.length - 1 && " "}
                </span>
              )
            })}
          </div>
        ))}
        <svg aria-hidden="true" width="100%" height="100%" fill="none" style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
          {paths.map((p, n) => <path key={n} className="vnl-luc-bat-k" d={p.d} pathLength={1} stroke={p.c} strokeWidth="1.6" strokeLinecap="round" opacity=".75" style={{ "--vnl-w": `${p.w}ms` } as CSSProperties} />)}
        </svg>
      </div>
    </div>
  )
}
