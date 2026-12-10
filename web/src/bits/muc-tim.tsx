// MucTim: purple school ink. Text is written out letter by letter with a fountain pen on a ruled school notebook page; the ink goes on wet and glossy, darkens as it dries, and now and then the nib leaves a blot.
// From vnlogos Studio (https://vnlogos.com/studio/muc-tim/). MIT.
import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties } from "react"

const css = `
.vnl-muc-tim-c { display: inline-block; position: relative; animation: vnl-muc-tim-write var(--d) linear var(--t) both, vnl-muc-tim-dry var(--dry) ease-out var(--t) both; }
.vnl-muc-tim-blot { position: absolute; left: 40%; top: 45%; width: .9em; height: .9em; overflow: visible; fill: currentColor; animation: vnl-muc-tim-spread 1.1s cubic-bezier(.15, .8, .3, 1) var(--t) both; }
.vnl-muc-tim-wait .vnl-muc-tim-c, .vnl-muc-tim-wait .vnl-muc-tim-blot { animation-play-state: paused; }
.vnl-muc-tim-out { animation: vnl-muc-tim-out .7s ease-in var(--end) both; }
@keyframes vnl-muc-tim-write { from { clip-path: inset(-.6em calc(100% + .4em) -.6em -.4em); } to { clip-path: inset(-.6em -.4em -.6em -.4em); } }
/* Fresh ink sits on the paper as a bright, slightly raised line; dry it sinks in and goes dark. */
@keyframes vnl-muc-tim-dry { from { color: var(--wet); text-shadow: 0 0 .02em var(--wet), 0 .03em .05em color-mix(in srgb, var(--wet) 45%, transparent); } to { color: var(--ink); text-shadow: 0 0 .01em color-mix(in srgb, var(--ink) 40%, transparent); } }
@keyframes vnl-muc-tim-spread { from { transform: scale(0); } 30% { transform: scale(.7); } to { transform: scale(1); } }
@keyframes vnl-muc-tim-out { to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .vnl-muc-tim-c, .vnl-muc-tim-blot, .vnl-muc-tim-out { animation: none; } }
`

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

/** When each character is written, in ms from the start: a pause after commas and full stops, a longer one where the pen lifts for a new line. */
export function inkSchedule(text: string, speed = 12) {
  const step = 1000 / Math.max(1, speed)
  let t = 0
  const marks = Array.from(text.normalize("NFC")).map((ch) => {
    const at = t
    t += ch === "\n" ? step * 5 : ch === " " ? step * 0.9 : ".,;:!?".includes(ch) ? step * 3 : step
    return { ch, t: at, d: ch === " " || ch === "\n" ? 0 : step * 1.1 }
  })
  return { marks, total: t }
}

// A blot: a lumpy round pool with a couple of droplets flicked off it.
function blob(rand: () => number) {
  const n = 10, pts = Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2, r = 0.72 + rand() * 0.5; return [Math.cos(a) * r, Math.sin(a) * r] })
  const mid = (k: number) => { const p = pts[k % n], q = pts[(k + 1) % n]; return `${((p[0] + q[0]) / 2).toFixed(2)} ${((p[1] + q[1]) / 2).toFixed(2)}` }
  const d = `M${mid(n - 1)}` + pts.map((p, k) => `Q${p[0].toFixed(2)} ${p[1].toFixed(2)} ${mid(k)}`).join("") + "Z"
  const drops = Array.from({ length: 2 + Math.floor(rand() * 2) }, () => { const a = rand() * Math.PI * 2, r = 1.35 + rand() * 0.6; return { x: Math.cos(a) * r, y: Math.sin(a) * r, r: 0.1 + rand() * 0.16 } })
  return { d, drops }
}

export type MucTimProps = {
  /** What is written. Use \n for a new line. */
  text?: string
  /** Letters written per second. */
  speed?: number
  /** Font size in px. Each line takes two rows of the ruled paper. */
  size?: number
  /** Colour of the ink once dry. */
  ink?: string
  /** Colour of the ink while still wet. */
  wet?: string
  /** Colour of the paper. */
  paper?: string
  /** Colour of the ruled lines. */
  rule?: string
  /** Colour of the margin line. */
  margin?: string
  /** How many blots the pen leaves. */
  blots?: number
  /** A different seed puts the blots somewhere else. */
  seed?: number
  /** Milliseconds the ink takes to dry. */
  dry?: number
  /** Write the page again after a pause. */
  loop?: boolean
  /** Font stack. A handwriting font with Vietnamese letters looks best. */
  font?: string
  className?: string
  style?: CSSProperties
}

const HOLD = 2600
const TEXT = "Thứ Hai, ngày 7 tháng 12\nChính tả\nMùa đông về, cây bàng trước lớp lá đỏ rực."

export function MucTim({ text = TEXT, speed = 12, size = 22, ink = "#46289a", wet = "#8a5cff", paper = "#fdfcf6", rule = "#b9a6de", margin = "#e0737f", blots = 1, seed = 4, dry = 1800, loop = true, font = '"Segoe Print", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif', className, style }: MucTimProps) {
  const plan = useMemo(() => {
    const s = inkSchedule(text, speed), rand = rng(seed)
    const letters = s.marks.flatMap((m, i) => (/\p{L}/u.test(m.ch) ? [i] : []))
    const spots = new Map<number, ReturnType<typeof blob>>()
    for (let k = 0; k < Math.min(blots, letters.length); k++) spots.set(letters[Math.floor(rand() * letters.length)], blob(rand))
    // Lines, then words that must not break, then letters, each letter keeping its index.
    const lines = text.normalize("NFC").split("\n").map((l) => l.split(" "))
    let i = 0
    const tree = lines.map((words) => { const out = words.map((w) => { const cs = Array.from(w).map(() => i++); i++; return cs }); return out })
    return { ...s, spots, tree }
  }, [text, speed, seed, blots])
  const root = useRef<HTMLDivElement>(null)
  const pen = useRef<HTMLDivElement>(null)
  const [go, setGo] = useState(false)
  const [run, setRun] = useState(0)

  // Start writing when the page scrolls into view.
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The pen follows the letter being written, bobbing for the up and down strokes, then lifts away.
  useEffect(() => {
    const el = root.current, nib = pen.current
    if (!go || !el || !nib || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const start = performance.now(), cs = [...el.querySelectorAll<HTMLElement>("[data-i]")]
    let raf = 0, seen = true, x = -1, y = 0
    const frame = (now: number) => {
      const e = now - start, o = el.getBoundingClientRect()
      let k = cs.length - 1
      while (k > 0 && plan.marks[Number(cs[k].dataset.i)].t > e) k--
      const m = plan.marks[Number(cs[k].dataset.i)], r = cs[k].getBoundingClientRect()
      const u = Math.min(1, Math.max(0, (e - m.t) / m.d)), done = e > plan.total + 200
      const tx = r.left - o.left + r.width * (0.15 + u * 0.85), ty = r.top - o.top + r.height * 0.72 - size * 0.32 * Math.abs(Math.sin(u * Math.PI * 1.5))
      if (x < 0) { x = tx; y = ty } else { x += (tx - x) * 0.45; y += (ty - y) * 0.45 }
      const lift = done ? Math.min(1, (e - plan.total - 200) / 600) : 0
      nib.style.transform = `translate(${(x + lift * size * 2).toFixed(1)}px, ${(y - lift * size * 2.5).toFixed(1)}px)`
      nib.style.opacity = String(1 - lift)
      if (seen && lift < 1) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([en]) => { seen = en.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    const again = loop ? setTimeout(() => setRun((n) => n + 1), plan.total + HOLD + 800) : 0
    return () => { cancelAnimationFrame(raf); io.disconnect(); clearTimeout(again) }
  }, [go, run, plan, loop, size])

  // Two rows of the ruled paper per line of writing; the dark line falls on the baseline.
  const base = `calc(.4em + ${1 + 0.32}em)`
  const faint = `color-mix(in srgb, ${rule} 50%, transparent)`
  return (
    <div ref={root} role="img" aria-label={text.replace(/\n/g, ". ")} className={className}
      style={{ position: "relative", overflow: "hidden", padding: ".4em 1em .8em 2.3em", font: `italic 400 ${size}px/2 ${font}`, color: ink, backgroundColor: paper,
        backgroundImage: `linear-gradient(90deg, transparent calc(1.6em - 1px), ${margin} calc(1.6em - 1px), ${margin} calc(1.6em + 1px), transparent calc(1.6em + 1px)), linear-gradient(${rule} 1px, transparent 1px), linear-gradient(${faint} 1px, transparent 1px), linear-gradient(90deg, ${faint} 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 100% 2em, 100% .5em, 2em 100%", backgroundPosition: `0 0, 0 ${base}, 0 ${base}, 1.6em 0`,
        borderRadius: 3, boxShadow: "0 1px 2px rgb(0 0 0 / .18), 0 10px 24px -14px rgb(0 0 0 / .5)", ...style }}>
      <style href="vnl-muc-tim" precedence="default">{css}</style>
      <div key={run} className={`${go ? "" : "vnl-muc-tim-wait "}${loop ? "vnl-muc-tim-out" : ""}`}
        style={{ "--ink": ink, "--wet": wet, "--dry": `${dry}ms`, "--end": `${Math.round(plan.total + HOLD)}ms`, minHeight: "2em" } as CSSProperties}>
        {plan.tree.map((words, l) => (
          <div key={l} style={{ minHeight: "2em" }}>
            {words.map((cs, w) => (
              <Fragment key={w}>
                {w > 0 && " "}
                <span style={{ whiteSpace: "nowrap" }}>
                  {cs.map((i) => {
                    const m = plan.marks[i], spot = plan.spots.get(i)
                    return (
                      <span key={i} data-i={i} className="vnl-muc-tim-c" style={{ "--t": `${Math.round(m.t)}ms`, "--d": `${Math.round(m.d)}ms` } as CSSProperties}>
                        {m.ch}
                        {spot && (
                          <svg viewBox="-2 -2 4 4" className="vnl-muc-tim-blot" style={{ "--t": `${Math.round(m.t + m.d)}ms` } as CSSProperties}>
                            <path d={spot.d} />
                            {spot.drops.map((p, n) => <circle key={n} cx={p.x.toFixed(2)} cy={p.y.toFixed(2)} r={p.r.toFixed(2)} />)}
                          </svg>
                        )}
                      </span>
                    )
                  })}
                </span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
      {/* A school fountain pen: steel nib with its slit and breather hole, black grip, purple barrel. */}
      <div ref={pen} style={{ position: "absolute", left: 0, top: 0, opacity: 0, pointerEvents: "none" }}>
        <svg width="1" height="1" overflow="visible" style={{ display: "block" }}>
          <g transform={`scale(${(size / 34).toFixed(3)}) rotate(32)`}>
            <rect x="-9" y="-120" width="18" height="78" rx="4" fill={ink} opacity=".9" />
            <rect x="-8" y="-46" width="16" height="15" rx="3" fill="#1d1a22" />
            <path d="M0 0C2.6-7 6.6-15 7.6-23L7.8-32H-7.8L-7.6-23C-6.6-15-2.6-7 0 0Z" fill="#c9ccd3" stroke="#7c808a" strokeWidth=".8" />
            <path d="M0 0V-16" stroke="#4a4d55" strokeWidth=".9" />
            <circle cx="0" cy="-17.5" r="1.6" fill="#4a4d55" />
            <path d="M-4.5-28H4.5" stroke="#9a9ea8" strokeWidth=".6" />
          </g>
        </svg>
      </div>
    </div>
  )
}
