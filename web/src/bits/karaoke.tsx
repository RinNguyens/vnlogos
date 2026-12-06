// Karaoke: the lyrics on a karaoke screen. Syllables fill with colour left to right in time with the beat, a ball bounces from word to word, and the two lines take turns like on the machine.
// From vnlogos Studio (https://vnlogos.com/studio/karaoke/). MIT.
import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties } from "react"

const css = `
.vnl-karaoke-syl { position: relative; display: inline-block; }
.vnl-karaoke-sung { position: absolute; left: 0; top: 0; clip-path: inset(-.6em calc((1 - var(--p, 0)) * (100% + .2em) - .2em) -.6em -.2em); }
`

const LYRICS = ["Phố đêm lên đèn vàng", "Mưa rơi trên mái hiên nhà", "Ai ngồi hát câu ca ngày xưa", "Cho lòng thôi vấn vương"]

/** One sung syllable: the beat it starts on and how many beats it lasts. */
export type KaraokeBeat = { line: number; syl: number; at: number; len: number }

/** Lays lines on beats. Vietnamese is one syllable per word, so each word gets a beat; the last word of a line is held for two, and there is a beat to breathe before the next line. */
export function karaokeTimeline(lines: string[], intro = 4) {
  const words = lines.map((l) => l.trim().split(/\s+/).filter(Boolean))
  const beats: KaraokeBeat[] = [], first: number[] = []
  let at = intro
  words.forEach((w, line) => {
    first.push(beats.length)
    w.forEach((_, syl) => { const len = syl === w.length - 1 ? 2 : 1; beats.push({ line, syl, at, len }); at += len })
    at += 1
  })
  return { words, beats, first, total: at + 1 }
}

export type KaraokeProps = {
  /** The lyrics, one string per screen line. Words are split on spaces. */
  lines?: string[]
  /** Tempo: one word is sung on each beat. */
  bpm?: number
  /** Beats counted in by the dots before the first line. */
  intro?: number
  /** Font size in px. */
  size?: number
  /** Colour of words still to be sung. */
  color?: string
  /** Colour words fill with as they are sung. */
  fill?: string
  /** Colour of the outline around the letters. */
  outline?: string
  /** Colour of the bouncing ball and the count-in dots. */
  ball?: string
  /** Start again after the last line. */
  loop?: boolean
  className?: string
  style?: CSSProperties
}

export function Karaoke({ lines = LYRICS, bpm = 96, intro = 4, size = 30, color = "#ffffff", fill = "#2f7bff", outline = "#0a1640", ball = "#ffd23f", loop = true, className, style }: KaraokeProps) {
  // Keyed on the text, so a new array with the same words does not restart the song.
  const text = lines.join("\n")
  const plan = useMemo(() => karaokeTimeline(text.split("\n"), intro), [text, intro])
  const [cur, setCur] = useState(0)
  const [calm, setCalm] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLSpanElement>(null)
  const dots = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = root.current, b = dot.current
    if (!el || !b) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setCalm(true); return }
    const beatMs = 60000 / Math.max(20, bpm), d = size * 0.34
    let raf = 0, seen = true, t0 = -1, shown = -1
    const frame = (now: number) => {
      if (t0 < 0) t0 = now
      let tb = (now - t0) / beatMs
      tb = loop ? tb % plan.total : Math.min(tb, plan.total)
      let k = -1
      while (k + 1 < plan.beats.length && plan.beats[k + 1].at <= tb) k++
      const line = k < 0 ? 0 : plan.beats[k].line
      if (line !== shown) { shown = line; setCur(line) }
      for (const s of el.querySelectorAll<HTMLElement>("[data-b]")) {
        const q = plan.beats[Number(s.dataset.b)]
        s.style.setProperty("--p", Math.min(1, Math.max(0, (tb - q.at) / q.len)).toFixed(3))
      }
      // Count-in: one dot goes out on every beat before the singing starts.
      const left = k < 0 ? Math.ceil(intro - tb) : 0
      if (dots.current) [...dots.current.children].forEach((n, i) => { (n as HTMLElement).style.opacity = i < left ? "1" : "0" })
      // The ball lands on a word as it starts and arcs to the next one; on the held last word it bounces in place.
      const a = el.querySelector<HTMLElement>(`[data-b="${Math.max(0, k)}"]`)
      if (a && plan.beats.length) {
        const q = plan.beats[Math.max(0, k)], into = tb - q.at
        const z = k >= 0 && k + 1 < plan.beats.length && plan.beats[k + 1].line === q.line ? el.querySelector<HTMLElement>(`[data-b="${k + 1}"]`) : null
        const u = k < 0 ? tb % 1 : z ? Math.min(1, into / q.len) : into >= q.len ? 0 : into % 1
        const o = el.getBoundingClientRect(), ra = a.getBoundingClientRect(), rz = (z ?? a).getBoundingClientRect()
        const hop = (z ? 1 : 0.5) * size * 0.85 * 4 * u * (1 - u)
        const x = ra.left + ra.width / 2 + (rz.left + rz.width / 2 - ra.left - ra.width / 2) * u - o.left
        const y = ra.top + (rz.top - ra.top) * u - o.top + size * 0.08 - hop
        const squash = u < 0.08 || u > 0.92 ? "scale(1.22, .8)" : ""
        b.style.transform = `translate(${(x - d / 2).toFixed(1)}px, ${(y - d).toFixed(1)}px) ${squash}`
        b.style.opacity = "1"
      }
      if (seen) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [plan, bpm, intro, loop, size])

  // The machine shows two lines: while one is sung the other already shows what comes next.
  const top = cur % 2 === 0 ? cur : cur + 1, bottom = cur % 2 === 1 ? cur : cur + 1
  const e = Math.max(1, size * 0.055)
  const ring = [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].map(([x, y]) => `${(x * e).toFixed(1)}px ${(y * e).toFixed(1)}px 0 ${outline}`).join(", ")
  const shadow = `${ring}, 0 ${(e * 2).toFixed(1)}px ${(e * 3).toFixed(1)}px rgb(0 0 0 / .45)`
  const row = (l: number, right: boolean) => (
    <div key={`${l}-${right ? 1 : 0}`} style={{ position: "relative", minHeight: "1.25em", textAlign: right ? "right" : "left", padding: right ? "0 0 0 10%" : "0 10% 0 0" }}>
      {l === 0 && !right && !calm && (
        <span ref={dots} style={{ position: "absolute", left: 0, bottom: "100%", display: "flex", gap: size * 0.18, paddingBottom: size * 0.12 }}>
          {Array.from({ length: Math.min(intro, 8) }, (_, i) => <span key={i} style={{ width: size * 0.22, height: size * 0.22, borderRadius: "50%", background: ball, boxShadow: `0 0 0 ${e.toFixed(1)}px ${outline}`, transition: "opacity .15s" }} />)}
        </span>
      )}
      {l < plan.words.length && plan.words[l].map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span data-b={calm ? undefined : plan.first[l] + i} className="vnl-karaoke-syl" style={calm && l === 0 ? ({ "--p": 1 } as CSSProperties) : undefined}>
            {w}<span aria-hidden="true" className="vnl-karaoke-sung" style={{ color: fill }}>{w}</span>
          </span>
        </Fragment>
      ))}
    </div>
  )
  return (
    <div ref={root} role="img" aria-label={lines.join(" / ")} className={className}
      style={{ position: "relative", display: "grid", gap: size * 0.7, paddingTop: size * 1.05, color, textShadow: shadow, font: `800 ${size}px/1.25 "Arial Rounded MT Bold", "Segoe UI", system-ui, sans-serif`, letterSpacing: ".01em", ...style }}>
      <style href="vnl-karaoke" precedence="default">{css}</style>
      {row(top, false)}
      {row(bottom, true)}
      {!calm && (
        <span ref={dot} aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: size * 0.34, height: size * 0.34, borderRadius: "50%", opacity: 0, transformOrigin: "50% 100%", background: `radial-gradient(circle at 35% 30%, #fff 0 12%, ${ball} 45%, color-mix(in srgb, ${ball} 60%, #000) 100%)`, boxShadow: `0 0 0 ${(e * 0.8).toFixed(1)}px ${outline}` }} />
      )}
    </div>
  )
}
