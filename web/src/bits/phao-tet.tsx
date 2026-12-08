// PhaoTet: a string of firecrackers. Lit from the bottom, the spark climbs the fuse and each cracker pops in turn with a flash, and the red paper falls and stays on the ground. Click to light a new string.
// From vnlogos Studio (https://vnlogos.com/studio/phao-tet/). MIT.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"

// A small seeded generator (mulberry32), so the server and the browser scatter the paper the same way.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

const css = `
.vnl-phao-tet { display: inline-block; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; line-height: 0; }
.vnl-phao-tet svg { display: block; overflow: visible; }
.vnl-phao-tet-part, .vnl-phao-tet-fuse { transform-box: fill-box; transform-origin: center; }
.vnl-phao-tet-fuse { transform-origin: 50% 0; }
.vnl-phao-tet-scrap, .vnl-phao-tet-flash, .vnl-phao-tet-spark { opacity: 0; }
.vnl-phao-tet[data-on] .vnl-phao-tet-cracker { animation: vnl-phao-tet-pop .2s linear var(--d) both; }
.vnl-phao-tet[data-on] .vnl-phao-tet-flash { animation: vnl-phao-tet-flash .3s ease-out var(--d) forwards; }
.vnl-phao-tet[data-on] .vnl-phao-tet-scrap { animation: vnl-phao-tet-fall var(--t) linear var(--d) forwards; }
.vnl-phao-tet[data-on] .vnl-phao-tet-fuse { animation: vnl-phao-tet-burn var(--all) linear both; }
.vnl-phao-tet[data-on] .vnl-phao-tet-spark { animation: vnl-phao-tet-climb var(--all) linear forwards; }
@keyframes vnl-phao-tet-pop { 0% { opacity: 1; transform: scale(1); } 45% { opacity: 1; transform: scale(1.5); filter: brightness(4); } 100% { opacity: 0; transform: scale(2); } }
@keyframes vnl-phao-tet-flash { 0% { opacity: 0; transform: scale(.2); } 30% { opacity: 1; } 100% { opacity: 0; transform: scale(1.5); } }
@keyframes vnl-phao-tet-fall {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  24% { opacity: 1; transform: translate(var(--bx), var(--by)) rotate(var(--r)); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  100% { opacity: 1; transform: translate(var(--ex), var(--ey)) rotate(calc(var(--r) * 3)); }
}
@keyframes vnl-phao-tet-burn { to { transform: scaleY(0); } }
@keyframes vnl-phao-tet-climb { 0% { opacity: 1; transform: none; } 96% { opacity: 1; } 100% { opacity: 0; transform: translateY(var(--up)); } }
@media (prefers-reduced-motion: reduce) { .vnl-phao-tet * { animation: none !important; } }
`

export type PhaoTetProps = {
  /** How many firecrackers on the string. */
  count?: number
  /** Width in px. The height follows the number of crackers. */
  width?: number
  /** Colour of the crackers and of their paper. */
  color?: string
  /** Colour of the bands at both ends of each cracker. */
  gold?: string
  /** 1 pops about nine crackers a second. */
  speed?: number
  /** Light it by itself when it scrolls into view. */
  autoPlay?: boolean
  /** Called when the last cracker has gone off. */
  onDone?: () => void
  /** What a screen reader says for the button. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

const STEP = 12, TOP = 14

export function PhaoTet({ count = 14, width = 120, color = "#d6281f", gold = "#f2c462", speed = 1, autoPlay = true, onDone, ariaLabel = "Đốt pháo", className, style }: PhaoTetProps) {
  const ref = useRef<HTMLButtonElement>(null)
  // 0 is an unlit string; every click after that hangs a new one and lights it.
  const [run, setRun] = useState(0)
  const done = useRef(onDone)
  done.current = onDone
  const all = (count * 0.11) / speed
  const foot = TOP + count * STEP, ground = foot + 52, H = ground + 5

  const crackers = useMemo(() => {
    const rand = rng(count * 31 + 5)
    return Array.from({ length: count }, (_, i) => {
      // Number 0 hangs lowest and goes first; they alternate left and right like a fishbone.
      const side = i % 2 ? -1 : 1, y = foot - 4 - i * STEP
      const cx = 60 + side * 9.4, cy = y + 10.4
      const scraps = Array.from({ length: 5 }, () => {
        const bx = (rand() - 0.5) * 46, ex = Math.max(5 - cx, Math.min(115 - cx, bx * 1.35 + (rand() - 0.5) * 12))
        return { bx, by: -4 - rand() * 18, ex, ey: ground - cy - rand() * 5, r: (rand() - 0.5) * 500, t: 0.75 + rand() * 0.5 + (ground - cy) / 380, w: 2.4 + rand() * 1.6, tone: rand() }
      })
      return { side, y, cx, cy, d: ((4 + i * STEP) / (foot - TOP)) * all, scraps }
    })
  }, [count, foot, ground, all])

  useEffect(() => {
    const el = ref.current
    if (!el || !autoPlay) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun((n) => n || 1); io.disconnect() } }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [autoPlay])
  useEffect(() => {
    if (!run) return
    const id = setTimeout(() => done.current?.(), all * 1000 + 250)
    return () => clearTimeout(id)
  }, [run, all])

  return (
    <button ref={ref} type="button" aria-label={ariaLabel} onClick={() => setRun((n) => n + 1)} data-on={run ? "" : undefined}
      className={`vnl-phao-tet${className ? ` ${className}` : ""}`} style={{ "--all": `${all}s`, ...style } as CSSProperties}>
      <style href="vnl-phao-tet" precedence="default">{css}</style>
      <svg key={run} aria-hidden="true" width={width} height={(width * H) / 120} viewBox={`0 0 120 ${H}`}>
        <circle cx={60} cy={8} r={4} fill="none" stroke={gold} strokeWidth={1.6} />
        <path d={`M60 ${TOP}V${foot}`} stroke="#3b2a22" strokeWidth={1} opacity={0.35} />
        <path className="vnl-phao-tet-fuse" d={`M60 ${TOP}V${foot}`} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
        {crackers.map((c, i) => (
          <g key={i} style={{ "--d": `${c.d.toFixed(3)}s` } as CSSProperties}>
            {c.scraps.map((s, n) => (
              <rect key={n} className="vnl-phao-tet-part vnl-phao-tet-scrap" x={c.cx - s.w / 2} y={c.cy - 1} width={s.w} height={2}
                fill={s.tone < 0.12 ? gold : color} fillOpacity={s.tone < 0.12 ? 1 : 0.72 + s.tone * 0.28}
                style={{ "--bx": `${s.bx.toFixed(1)}px`, "--by": `${s.by.toFixed(1)}px`, "--ex": `${s.ex.toFixed(1)}px`, "--ey": `${s.ey.toFixed(1)}px`, "--r": `${s.r.toFixed(0)}deg`, "--t": `${s.t.toFixed(2)}s` } as CSSProperties} />
            ))}
            <g transform={`translate(60 ${c.y}) rotate(${c.side * -42})`}>
              <g className="vnl-phao-tet-part vnl-phao-tet-cracker">
                <path d="M0 0V4" stroke="#3b2a22" strokeWidth={0.8} />
                <rect x={-3.6} y={3} width={7.2} height={22} rx={1.3} fill={color} />
                <rect x={-3.6} y={4.6} width={7.2} height={2.3} fill={gold} />
                <rect x={-3.6} y={21} width={7.2} height={2.3} fill={gold} />
                <rect x={-2.4} y={7.6} width={1.3} height={12.6} rx={0.6} fill="#fff" opacity={0.28} />
              </g>
            </g>
            <circle className="vnl-phao-tet-part vnl-phao-tet-flash" cx={c.cx} cy={c.cy} r={15} fill="#fff6c8" />
          </g>
        ))}
        <circle className="vnl-phao-tet-part vnl-phao-tet-spark" cx={60} cy={foot} r={2.6} fill="#fff3b0" style={{ "--up": `${TOP - foot}px`, filter: "drop-shadow(0 0 3px #ffb347)" } as CSSProperties} />
      </svg>
    </button>
  )
}
