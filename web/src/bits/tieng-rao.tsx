// TiengRao: a street hawker's cry. The last vowel of each marked word stretches the way a call does ("Bánh mìììì nóng giòòòn đây") and the line ripples like sound.
// From vnlogos Studio (https://vnlogos.com/studio/tieng-rao/). MIT.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"

const isVowel = (ch: string) => "aeiouy".includes(ch.normalize("NFD")[0].toLowerCase())

// Where a word is held: everything up to and including its last vowel, and what comes after.
function hold(word: string): [head: string[], tail: string[]] {
  const chars = [...word.normalize("NFC")]
  let at = -1
  chars.forEach((c, i) => { if (isVowel(c)) at = i })
  return at < 0 ? [chars, []] : [chars.slice(0, at + 1), chars.slice(at + 1)]
}

/** One word with its last vowel held for `n` more letters: stretchWord("giòn", 2) gives "giòòòn". */
export function stretchWord(word: string, n: number) {
  const [head, tail] = hold(word)
  const last = head.length ? head[head.length - 1] : ""
  return last && isVowel(last) ? head.join("") + last.repeat(Math.max(0, n)) + tail.join("") : word
}

type Word = { t: string; held: boolean; end: string }
type Frame = { w: number; k: number; wait: number }

const css = `
.vnl-tieng-rao-c { display: inline-block; }
.vnl-tieng-rao-c[data-x] { animation: vnl-tieng-rao-pop .18s ease-out both; }
@keyframes vnl-tieng-rao-pop { from { opacity: 0; } }
`

export type TiengRaoProps = {
  /** The cry. Put ~ after every word that is drawn out: "Bánh mì~ nóng giòn~ đây~". */
  text: string
  /** How many extra letters a drawn-out vowel gets. */
  stretch?: number
  /** 1 is a walking pace; higher calls faster. */
  speed?: number
  /** How high the line ripples, in em. */
  wave?: number
  /** Call again after a pause. */
  loop?: boolean
  /** Milliseconds between two calls. */
  pause?: number
  className?: string
  style?: CSSProperties
}

export function TiengRao({ text, stretch = 4, speed = 1, wave = 0.12, loop = true, pause = 1700, className, style }: TiengRaoProps) {
  const root = useRef<HTMLSpanElement>(null)
  const { words, frames } = useMemo(() => {
    const list: Word[] = text.trim().split(/\s+/).filter(Boolean).map((raw) => {
      const m = /^(.*?)(~+)?([.,!?…]*)$/.exec(raw)
      return m ? { t: m[1], held: Boolean(m[2]), end: m[3] } : { t: raw, held: false, end: "" }
    })
    // Plain words are simply said; a held word grows one letter at a time and then hangs in the air for a moment.
    const steps: Frame[] = []
    list.forEach((word, w) => {
      if (!word.held) { steps.push({ w, k: 0, wait: 300 }); return }
      for (let k = 0; k <= stretch; k++) steps.push({ w, k, wait: k === stretch ? 460 : k === 0 ? 190 : 95 })
    })
    return { words: list, frames: steps }
  }, [text, stretch])
  // Before the page wakes up, and for reduced motion, the whole cry is there, fully drawn out.
  const [f, setF] = useState(-1)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setLive(true); setF(0)
  }, [frames])

  useEffect(() => {
    if (!live || f < 0 || !frames.length) return
    const last = f >= frames.length - 1
    if (last && !loop) return
    const id = setTimeout(() => setF(last ? 0 : f + 1), last ? pause : frames[f].wait / Math.max(0.1, speed))
    return () => clearTimeout(id)
  }, [f, live, frames, loop, pause, speed])

  // The ripple runs off one clock, so the wave travels along the line instead of every letter bobbing on its own.
  useEffect(() => {
    const el = root.current
    if (!el || !live || wave <= 0) return
    let raf = 0, seen = true
    const tick = (now: number) => {
      el.querySelectorAll<HTMLElement>(".vnl-tieng-rao-c").forEach((c) => {
        if (!c.hasAttribute("data-c")) { c.style.transform = ""; return }
        const amp = c.hasAttribute("data-x") ? wave : wave * 0.28
        c.style.transform = `translateY(${(Math.sin(now / 150 * speed - Number(c.getAttribute("data-c")) * 0.75) * amp).toFixed(3)}em)`
      })
      if (seen) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(tick) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [live, wave, speed])

  const cur = f < 0 || f >= frames.length ? { w: words.length, k: 0 } : frames[f]
  let n = 0
  return (
    <span ref={root} className={className} role="img" aria-label={words.map((w) => w.t + w.end).join(" ")} style={{ display: "inline-grid", ...style }}>
      <style href="vnl-tieng-rao" precedence="default">{css}</style>
      {/* The fully drawn-out line holds the space, so nothing around it moves while the vowels grow. */}
      <span aria-hidden="true" style={{ gridArea: "1 / 1", visibility: "hidden" }}>{words.map((w) => (w.held ? stretchWord(w.t, stretch) : w.t) + w.end).join(" ")}</span>
      <span aria-hidden="true" style={{ gridArea: "1 / 1" }}>
        {words.map((w, i) => {
          const [head, tail] = hold(w.t)
          const extra = !w.held || !head.length || !isVowel(head[head.length - 1]) ? 0 : i < cur.w ? stretch : i === cur.w ? cur.k : 0
          const said = i <= cur.w
          const letter = (ch: string, key: string, x?: number) => (
            <span key={key} className="vnl-tieng-rao-c" data-c={said ? n++ : undefined} data-x={x === undefined ? undefined : ""} style={x === undefined ? undefined : { opacity: 1 - (x / (stretch + 1)) * 0.6 }}>{ch}</span>
          )
          return (
            <span key={i}>
              <span style={{ display: "inline-block", whiteSpace: "nowrap", opacity: said ? 1 : 0.28, transition: "opacity .2s" }}>
                {head.map((ch, c) => letter(ch, `h${c}`))}
                {Array.from({ length: extra }, (_, x) => letter(head[head.length - 1], `x${x}`, x + 1))}
                {[...tail, ...w.end].map((ch, c) => letter(ch, `t${c}`))}
              </span>
              {i < words.length - 1 && " "}
            </span>
          )
        })}
      </span>
    </span>
  )
}
