// NoiLai: nói lái, the Vietnamese spoonerism. Two words trade their rhymes ("cá đối" becomes "cối đá") and the letters that change fly across in arcs. It flips on click or on an interval.
// From vnlogos Studio (https://vnlogos.com/studio/noi-lai/). MIT.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react"

const ONSET = /^(ngh|ng|gh|gi|kh|nh|ph|qu|th|tr|ch|[bcdđghklmnpqrstvx])/i
const vowel = (s: string) => s !== "" && "aeiouy".includes(s.normalize("NFD")[0].toLowerCase())

/** Splits one syllable into its initial consonant and its rhyme: "đối" gives ["đ", "ối"], "anh" gives ["", "anh"]. */
export function splitSyllable(syllable: string): [onset: string, rhyme: string] {
  let cut = ONSET.exec(syllable)?.[0].length ?? 0
  // "gin" is g + in, not gi + n: the rhyme has to start with a vowel.
  if (cut > 1 && !vowel(syllable.slice(cut))) cut -= 1
  return [syllable.slice(0, cut), syllable.slice(cut)]
}

type Piece = { key: string; t: string; lead: boolean; moved: boolean }

// Cuts both phrases into onsets and rhymes and pairs up the pieces that are the same in both, so each can travel to its new place.
function plan(from: string, to: string): [Piece[], Piece[]] {
  const cut = (text: string) => text.trim().split(/\s+/).flatMap((s, word) => {
    const [onset, rhyme] = splitSyllable(s)
    return [{ t: onset, word, lead: word > 0 }, { t: rhyme, word, lead: word > 0 && onset === "" }].filter((p) => p.t !== "")
  })
  const a = cut(from), b = cut(to)
  const pair = b.map(() => -1)
  const used = a.map(() => false)
  b.forEach((q, j) => { const i = a.findIndex((p, n) => !used[n] && p.t === q.t); if (i >= 0) { used[i] = true; pair[j] = i } })
  // What is left has changed its spelling (a tone that moved, say): it fades from one to the other in place.
  b.forEach((_, j) => { if (pair[j] < 0) { const i = used.indexOf(false); if (i >= 0) { used[i] = true; pair[j] = i } } })
  const moved = a.map(() => false)
  const after = b.map((q, j): Piece => {
    const i = pair[j]
    const same = i >= 0 && a[i].t === q.t
    const far = i < 0 || !same || a[i].word !== q.word
    if (i >= 0) moved[i] = far
    return { key: same ? `p${i}` : `q${j}`, t: q.t, lead: q.lead, moved: far }
  })
  const before = a.map((p, i): Piece => ({ key: pair.includes(i) && b[pair.indexOf(i)].t === p.t ? `p${i}` : `o${i}`, t: p.t, lead: p.lead, moved: moved[i] || !pair.includes(i) }))
  return [before, after]
}

const css = `
.vnl-noi-lai-p { display: inline-block; transition: color .5s; }
.vnl-noi-lai-p[data-new] { animation: vnl-noi-lai-in .45s ease-out both; }
@keyframes vnl-noi-lai-in { from { opacity: 0; transform: translateY(.25em); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .vnl-noi-lai-p { transition: none; animation: none !important; } }
`

export type NoiLaiProps = {
  /** The phrase as it is said straight. */
  from?: string
  /** The phrase after the swap. */
  to?: string
  /** Milliseconds between flips. 0 flips on click only. */
  interval?: number
  /** Milliseconds a letter takes to fly across. */
  duration?: number
  /** Colour of the letters that change places. */
  accent?: string
  /** Controlled state: true shows `to`. Leave it out and it keeps its own. */
  flipped?: boolean
  /** Called with the new state when it is clicked. */
  onFlip?: (flipped: boolean) => void
  className?: string
  style?: CSSProperties
}

export function NoiLai({ from = "cá đối", to = "cối đá", interval = 2600, duration = 700, accent = "#d4452c", flipped, onFlip, className, style }: NoiLaiProps) {
  const [own, setOwn] = useState(false)
  const on = flipped ?? own
  const [before, after] = useMemo(() => plan(from, to), [from, to])
  const root = useRef<HTMLButtonElement>(null)
  const was = useRef({ on, at: new Map<string, [number, number]>() })

  // FLIP: note where every piece sits, and when one has moved, play it back from its old place along an arc.
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const at = new Map<string, [number, number]>()
    el.querySelectorAll<HTMLElement>("[data-k]").forEach((s) => {
      const k = s.getAttribute("data-k") ?? ""
      at.set(k, [s.offsetLeft, s.offsetTop])
      const old = was.current.at.get(k)
      if (!old || calm || was.current.on === on) return
      const dx = old[0] - s.offsetLeft, dy = old[1] - s.offsetTop
      if (!dx && !dy) return
      // Going right it sails over the line, going left it ducks under, so the two never collide.
      const lift = (dx < 0 ? -1 : 1) * Math.min(s.offsetHeight * 0.8, Math.abs(dx) * 0.6 + 6)
      const timing = { duration, easing: "cubic-bezier(.45, 0, .3, 1)" }
      s.animate({ translate: [`${dx}px ${dy}px`, "0px 0px"] }, timing)
      s.animate([{ transform: "translateY(0)", easing: "ease-out" }, { transform: `translateY(${lift}px)`, easing: "ease-in" }, { transform: "translateY(0)" }], { duration })
    })
    was.current = { on, at }
  }, [on, before, after, duration])

  useEffect(() => {
    if (flipped !== undefined || interval <= 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setOwn((o) => !o), interval)
    return () => clearInterval(id)
  }, [flipped, interval])

  const toggle = () => { setOwn(!on); onFlip?.(!on) }
  return (
    <button ref={root} type="button" className={className} aria-pressed={on} aria-label={`${on ? to : from} (nói lái: ${from} ↔ ${to})`} onClick={toggle}
      style={{ position: "relative", font: "inherit", color: "inherit", background: "none", border: 0, margin: 0, padding: ".7em .2em", cursor: "pointer", whiteSpace: "nowrap", lineHeight: 1.2, ...style }}>
      <style href="vnl-noi-lai" precedence="default">{css}</style>
      <span aria-hidden="true">
        {(on ? after : before).map((p) => (
          <span key={p.key} data-k={p.key} data-new={!p.key.startsWith("p") || undefined} className="vnl-noi-lai-p" style={{ marginLeft: p.lead ? ".3em" : undefined, color: p.moved ? accent : undefined }}>{p.t}</span>
        ))}
      </span>
    </button>
  )
}
