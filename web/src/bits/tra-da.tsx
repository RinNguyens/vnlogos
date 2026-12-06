// TraDa: a glass of iced tea that fills to `value`. The ice cubes bob and knock at the surface and the glass sweats below the tea line. Use it as a progress bar or a water tracker.
// From vnlogos Studio (https://vnlogos.com/studio/tra-da/). MIT.
import { useId, useMemo, type CSSProperties } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// The cubes ride up and down out of step, and now and then two lean into each other. A bead of water
// grows on the glass, runs down and is gone. On first paint the tea is poured in, and the glass only
// fogs once it is cold.
const css = `
.vnl-trada-level { transition: transform 1s cubic-bezier(.3, .7, .3, 1); animation: vnl-trada-pour 1.5s cubic-bezier(.3, .7, .3, 1); }
.vnl-trada-sweat { animation: vnl-trada-fog 1.2s ease-out 1.1s backwards; }
@keyframes vnl-trada-pour { from { transform: translateY(150px); } }
@keyframes vnl-trada-fog { from { opacity: 0; } }
.vnl-trada-ice { transform-box: fill-box; transform-origin: 50% 50%; animation: vnl-trada-bob var(--d) ease-in-out var(--dl) infinite; }
.vnl-trada-run { animation: vnl-trada-run var(--d) ease-in var(--dl) infinite; }
@keyframes vnl-trada-bob {
  0%, 100% { transform: translate(0, 0) rotate(var(--r)); }
  30% { transform: translate(var(--x), -2.6px) rotate(calc(var(--r) + 7deg)); }
  38% { transform: translate(calc(var(--x) * .6), -2px) rotate(calc(var(--r) + 3deg)); }
  65% { transform: translate(calc(var(--x) * -.5), 1.8px) rotate(calc(var(--r) - 6deg)); }
}
@keyframes vnl-trada-run { 0%, 55% { transform: translateY(0); opacity: .75; } 92% { opacity: .6; } 100% { transform: translateY(26px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .vnl-trada-level { transition: none; animation: none; } .vnl-trada-ice, .vnl-trada-run, .vnl-trada-sweat { animation: none; } }
`

export type TraDaProps = {
  /** How full the glass is, 0 to 1. */
  value?: number
  /** Width in px. The glass is a third taller than it is wide. */
  size?: number
  /** Colour of the tea. */
  tea?: string
  /** How many ice cubes float in it. */
  ice?: number
  /** Beads of water on the outside of the glass. */
  sweat?: boolean
  /** What a screen reader calls it. */
  label?: string
  className?: string
  style?: CSSProperties
}

export function TraDa({ value = 0.7, size = 120, tea = "#c99436", ice = 3, sweat = true, label = "Ly trà đá", className, style }: TraDaProps) {
  const id = `vnl-trada-${useId().replace(/[^a-z0-9]/gi, "")}`
  const v = Math.max(0, Math.min(1, value))
  // Inside of the glass runs from y 18 (rim) to y 148 (bottom); the tea stops a little short of the rim.
  const surface = 146 - v * 118
  const beads = useMemo(() => { const rand = rng(11); return Array.from({ length: 16 }, () => ({ u: 0.08 + rand() * 0.84, y: 34 + rand() * 106, r: 0.9 + rand() * 1.1, d: 3 + rand() * 4, dl: -rand() * 6 })) }, [])
  // The glass narrows towards the bottom: half its width at height y.
  const half = (y: number) => 30 + ((148 - y) / 130) * 11
  const cubes = Math.max(0, Math.min(5, Math.round(ice)))
  return (
    <svg className={className} viewBox="0 0 120 160" width={size} height={(size * 160) / 120} style={{ display: "block", overflow: "visible", ...style }}
      role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)}>
      <style href="vnl-tra-da" precedence="default">{css}</style>
      <defs>
        <linearGradient id={`${id}-t`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`color-mix(in srgb, ${tea} 78%, #fff)`} /><stop offset=".45" stopColor={tea} /><stop offset="1" stopColor={`color-mix(in srgb, ${tea} 78%, #3a1c00)`} />
        </linearGradient>
        <clipPath id={`${id}-c`}><path d="M20.5 18H99.5L89.2 145.5Q89 148 86.5 148H33.5Q31 148 30.8 145.5Z" /></clipPath>
      </defs>
      <ellipse aria-hidden="true" cx="60" cy="151" rx="36" ry="3.5" fill="currentColor" opacity=".12" />
      <g clipPath={`url(#${id}-c)`}>
        <g className="vnl-trada-level" style={{ transform: `translateY(${surface.toFixed(1)}px)` }}>
          <rect x="14" y="0" width="92" height="140" fill={`url(#${id}-t)`} opacity=".92" />
          {/* Ice floats with most of each cube under the surface; on an almost empty glass it rests on the bottom. */}
          <g style={{ transform: `translateY(${Math.min(0, 148 - surface - 17).toFixed(1)}px)` }}>
            {Array.from({ length: cubes }, (_, i) => {
              const x = 60 + (i - (cubes - 1) / 2) * (cubes > 3 ? 15 : 19) - 8.5
              return (
                <g key={i} className="vnl-trada-ice" style={{ "--d": `${2.6 + (i % 3) * 0.7}s`, "--dl": `${-i * 0.9}s`, "--r": `${[-12, 9, -4, 16, -18][i]}deg`, "--x": `${i % 2 ? -2.2 : 2.2}px` } as CSSProperties}>
                  <rect x={x} y={-5 + (i % 2) * 3} width="17" height="17" rx="3.5" fill="#fff" opacity=".5" stroke="#fff" strokeOpacity=".85" strokeWidth=".9" />
                  <path d={`M${x + 3.5} ${-1 + (i % 2) * 3}h6`} stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity=".9" />
                </g>
              )
            })}
          </g>
          <rect x="14" y="-.6" width="92" height="1.8" fill="#fff" opacity=".4" />
        </g>
      </g>
      <g aria-hidden="true" fill="none">
        <path d="M18.5 16 28.8 146.2Q29.2 151 34 151H86Q90.8 151 91.2 146.2L101.5 16" stroke="currentColor" strokeWidth="1.7" opacity=".55" />
        {/* The flutes pressed into the lower half of a pavement-stall glass. */}
        <path d="M38.5 92 40.5 147M49 92 50 147M60 92V147M71 92 70 147M81.5 92 79.5 147" stroke="#fff" strokeWidth="1" opacity=".16" />
        <path d="M27 28 33.5 118" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".25" />
      </g>
      {/* Water only condenses where the cold tea is, so beads above the surface are left out. */}
      {sweat && (
        <g aria-hidden="true" className="vnl-trada-sweat">
          {beads.map((b, i) => b.y > surface + 4 && (
            <ellipse key={i} className={i % 4 === 0 ? "vnl-trada-run" : undefined} cx={(60 + (b.u * 2 - 1) * (half(b.y) - 3)).toFixed(1)} cy={b.y.toFixed(1)} rx={b.r.toFixed(2)} ry={(b.r * 1.35).toFixed(2)} fill="#fff" opacity=".6"
              style={{ "--d": `${b.d.toFixed(1)}s`, "--dl": `${b.dl.toFixed(1)}s` } as CSSProperties} />
          ))}
        </g>
      )}
    </svg>
  )
}
