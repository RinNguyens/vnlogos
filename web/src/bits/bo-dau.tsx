// BoDau: text first shown without diacritics, the way an old SMS was typed, then every mark drops onto its letter one by one until it reads properly.
// From vnlogos Studio (https://vnlogos.com/studio/bo-dau/). MIT.
import { useEffect, useMemo, useState, type CSSProperties } from "react"

const SHAPES = "̛̂̆" // circumflex, breve, horn: they change the vowel itself
const BELOW = "̣" // the dot of thanh nặng, the only mark that sits under the letter
const BAR = "̵" // stands in for the stroke of đ

/** The same text with every mark taken off: "Anh ăn cơm chưa" becomes "Anh an com chua". */
export function stripMarks(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
}

type Glyph = { full: string; base: string; marks: string[]; first: number }

function glyphs(text: string): { list: Glyph[]; total: number } {
  let total = 0
  const list = [...text.normalize("NFC")].map((full) => {
    let base = full, marks: string[] = []
    if (full === "đ" || full === "Đ") { base = full === "đ" ? "d" : "D"; marks = [BAR] }
    else {
      const [b, ...rest] = full.normalize("NFD")
      // The vowel gets its shape first (ă, ê, ơ), then its tone, as when writing by hand.
      base = b; marks = rest.sort((x, y) => Number(SHAPES.includes(y)) - Number(SHAPES.includes(x)))
    }
    const g = { full, base, marks, first: total }
    total += marks.length
    return g
  })
  return { list, total }
}

// The letter with only its first `k` marks on.
const worn = (g: Glyph, k: number) => (k >= g.marks.length ? g.full : g.marks[0] === BAR ? g.base : (g.base + g.marks.slice(0, k).join("")).normalize("NFC"))

const css = `
.vnl-bo-dau-mark { position: absolute; left: 50%; top: 0; pointer-events: none; animation: vnl-bo-dau-down cubic-bezier(.55, 0, 1, .7) both; }
.vnl-bo-dau-mark[data-up] { animation-name: vnl-bo-dau-up; }
.vnl-bo-dau-hit { display: inline-block; animation: vnl-bo-dau-hit .22s cubic-bezier(.2, .8, .3, 1); }
@keyframes vnl-bo-dau-down { 0% { opacity: 0; transform: translate(-50%, -1.15em); } 30% { opacity: 1; } 100% { opacity: 1; transform: translate(-50%, 0); } }
@keyframes vnl-bo-dau-up { 0% { opacity: 0; transform: translate(-50%, .9em); } 30% { opacity: 1; } 100% { opacity: 1; transform: translate(-50%, 0); } }
@keyframes vnl-bo-dau-hit { from { transform: translateY(.07em); } to { transform: none; } }
`

export type BoDauProps = {
  /** The text as it should read in the end, with all its marks. */
  text: string
  /** Milliseconds between one mark and the next. */
  stagger?: number
  /** Milliseconds the finished line stays before it starts over. */
  pause?: number
  /** Start over after the pause. */
  loop?: boolean
  /** Colour of a mark while it is falling. Defaults to the text colour. */
  accent?: string
  className?: string
  style?: CSSProperties
}

export function BoDau({ text, stagger = 150, pause = 2200, loop = true, accent = "currentColor", className, style }: BoDauProps) {
  const { list, total } = useMemo(() => glyphs(text), [text])
  // A fall lasts longer than the gap between marks, so several are in the air at once.
  const air = Math.max(1, Math.round(340 / Math.max(20, stagger)))
  const end = total + air
  // n marks have left so far. Before the page wakes up, and for reduced motion, they have all landed.
  const [n, setN] = useState(end)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(end); return }
    setLive(true)
    setN(0)
  }, [end, text])

  useEffect(() => {
    if (!live || (n >= end && !loop)) return
    // The bare line holds for a moment first: it has to be read as an SMS before it is corrected.
    const wait = n >= end ? pause : n === 0 ? Math.max(700, pause * 0.4) : stagger
    const id = setTimeout(() => setN(n >= end ? 0 : n + 1), wait)
    return () => clearTimeout(id)
  }, [n, live, end, loop, pause, stagger])

  const shown = Math.min(n, end)
  return (
    <span className={className} role="img" aria-label={text} style={style}>
      <style href="vnl-bo-dau" precedence="default">{css}</style>
      <span aria-hidden="true">
        {text.split(/(\s+)/).map((word, w, parts) => {
          const from = [...parts.slice(0, w).join("").normalize("NFC")].length
          const size = [...word.normalize("NFC")].length
          return /^\s*$/.test(word) ? word : (
            <span key={w} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {list.slice(from, from + size).map((g, i) => {
                if (!g.marks.length) return g.base
                const landed = Math.max(0, Math.min(g.marks.length, shown - air - g.first))
                return (
                  <span key={i} style={{ position: "relative", display: "inline-block" }}>
                    <span key={landed} className={landed && live ? "vnl-bo-dau-hit" : undefined}>{worn(g, landed)}</span>
                    {g.marks.map((m, j) => g.first + j < shown && g.first + j >= shown - air && (
                      <span key={j} className="vnl-bo-dau-mark" data-up={m === BELOW || undefined} style={{ color: accent, animationDuration: `${air * stagger}ms` }}>{`\u00a0${m}`}</span>
                    ))}
                  </span>
                )
              })}
            </span>
          )
        })}
      </span>
    </span>
  )
}
