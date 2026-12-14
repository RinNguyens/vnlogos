// Margin notes: a line in pen and a hand-drawn arrow in the empty margin beside the page frame,
// pointing at the part of a section worth a try ("drag to scrub", "click a logo"). They are
// pinned to their target by a CSS selector and re-measured when the page reflows, so they need a
// `relative` <main>. They only show where the margin is wide enough (1440px and up), write
// themselves in once when they scroll into view, and are hidden from screen readers: each one
// repeats something the control already says.
import { useEffect, useRef, useState } from "react"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export type MarginNote = {
  /** CSS selector of the element the note points at. */
  at: string
  side: "left" | "right"
  en: string
  vi: string
  /** Where the arrow leaves the words: from below toward a target lower down, from above, or level. */
  arrow?: "down" | "up" | "level"
  /** Nudge, in px, from the target's top edge. */
  dy?: number
}

export function MarginNotes({ notes }: { notes: MarginNote[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [tops, setTops] = useState<(number | null)[]>(() => notes.map(() => null))

  useEffect(() => {
    const main = box.current?.parentElement
    if (!main) return
    // ResizeObserver already reports at most once a frame, so this measures straight away.
    let live = true
    const measure = () => {
      if (!live) return
      const base = main.getBoundingClientRect().top
      const next = notes.map((n) => {
        const el = main.querySelector(n.at)
        return el ? Math.round(el.getBoundingClientRect().top - base + (n.dy ?? 0)) : null
      })
      setTops((prev) => (prev.every((v, i) => v === next[i]) ? prev : next))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(main)
    void document.fonts.ready.then(measure)
    return () => { live = false; ro.disconnect() }
  }, [notes])

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-full select-none min-[1440px]:block">
      {notes.map((n, i) => tops[i] != null && <Note key={n.at} note={n} top={tops[i]} />)}
    </div>
  )
}

function Note({ note, top }: { note: MarginNote; top: number }) {
  const t = useT()
  const el = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const node = el.current
    if (!node) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { threshold: 0.6 })
    io.observe(node)
    return () => io.disconnect()
  }, [])
  const arrow = note.arrow ?? "down"
  const left = note.side === "left"
  return (
    <div
      ref={el} data-shown={shown || undefined} data-side={note.side}
      // As wide as the margin allows, up to 122px: at 1440px the margin is 130px, 12px of it the gap,
      // and a scrollbar or the tilt would push a full-width note past the window.
      className={cn("mn absolute flex w-[min(122px,calc((100vw-1180px)/2-24px))] flex-col", left ? "right-[calc(100%+12px)] items-end text-right" : "left-[calc(100%+12px)] items-start text-left", arrow === "up" && "flex-col-reverse")}
      style={{ top }}
    >
      <p className={cn("mn-words m-0 text-[14px] leading-[1.8]", left ? "-rotate-[4deg]" : "rotate-[3deg]")}>{t(note.en, note.vi)}</p>
      <Arrow kind={arrow} flip={!left} />
    </div>
  )
}

// Drawn for a note in the left margin, pointing right toward the page; the right margin mirrors it.
const PATHS = {
  down: { box: "0 0 64 44", line: "M20 2c-5 9-6 19 0 27 6 7 17 10 36 9", head: "M47 31.5l9.5 6.3-8.6 5.7" },
  up: { box: "0 0 64 44", line: "M20 42c-5-9-6-19 0-27 6-7 17-10 36-9", head: "M47 12.5l9.5-6.3-8.6-5.7" },
  level: { box: "0 0 70 26", line: "M3 18c12-9 27-12 42-9 7 1.4 13 3.6 20 6.6", head: "M55.5 8.6l9.7 6.7-10.6 4.2" },
}

function Arrow({ kind, flip }: { kind: keyof typeof PATHS; flip: boolean }) {
  const p = PATHS[kind]
  return (
    <svg viewBox={p.box} className={cn("mn-arrow h-auto overflow-visible", kind === "level" ? "w-[70px]" : "w-[64px]", flip && "-scale-x-100")}
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={p.line} pathLength={1} />
      <path d={p.head} pathLength={1} className="mn-head" />
    </svg>
  )
}
