// CheBaMau: a three-colour dessert glass as a proportion chart. Each part (label, value, colour) is poured in as a layer, one after another, with a legend beside the glass.
// From vnlogos Studio (https://vnlogos.com/studio/che-ba-mau/). MIT.
import { useId, type CSSProperties } from "react"

export type ChePart = {
  label: string
  value: number
  color: string
  /** What the layer is made of: whole beans, jelly strands, or a smooth paste. */
  look?: "beans" | "strands" | "plain"
}

/** The classic glass, bottom to top: red beans, mung bean paste, pandan jelly. */
export const CHE_BA_MAU: ChePart[] = [
  { label: "Đậu đỏ", value: 35, color: "#8f2f2b", look: "beans" },
  { label: "Đậu xanh", value: 30, color: "#e9c651", look: "plain" },
  { label: "Bánh lọt", value: 35, color: "#58a94a", look: "strands" },
]

/** Each part as a whole percentage. The rounding is settled so they add up to exactly 100 (or all 0 for an empty glass). */
export function shares(parts: { value: number }[]) {
  const sum = parts.reduce((a, p) => a + Math.max(0, p.value), 0)
  if (!sum) return parts.map(() => 0)
  const raw = parts.map((p) => (Math.max(0, p.value) / sum) * 100), out = raw.map(Math.floor)
  const order = raw.map((r, i) => [r - out[i], i]).sort((a, b) => b[0] - a[0])
  for (let k = 0, left = 100 - out.reduce((a, b) => a + b, 0); k < left && k < order.length; k++) out[order[k][1]]++
  return out
}

// Each layer grows from its own floor, and waits for the ones under it. The ice goes on last.
const css = `
.vnl-che-l { transform-box: fill-box; transform-origin: 50% 100%; animation: vnl-che-pour var(--t) cubic-bezier(.3, .6, .4, 1) var(--dl) both; }
.vnl-che-ice { animation: vnl-che-ice .5s ease-out var(--dl) both; }
@keyframes vnl-che-pour { from { transform: scaleY(0); } }
@keyframes vnl-che-ice { from { opacity: 0; transform: translateY(-8px); } }
@media (prefers-reduced-motion: reduce) { .vnl-che-l, .vnl-che-ice { animation: none; } }
`

export type CheBaMauProps = {
  /** The layers, bottom to top. */
  parts?: ChePart[]
  /** Width of the glass in px. It is one and a half times as tall. */
  size?: number
  /** Show the legend beside the glass. */
  legend?: boolean
  /** Top the glass with shaved ice, coconut milk and a spoon. Decoration only, it is not part of the chart. */
  ice?: boolean
  /** Seconds the whole pour takes. */
  duration?: number
  /** What a screen reader calls the chart. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function CheBaMau({ parts = CHE_BA_MAU, size = 110, legend = true, ice = true, duration = 1.6, ariaLabel = "Chè ba màu", className, style }: CheBaMauProps) {
  const id = `vnl-che-${useId().replace(/[^a-z0-9]/gi, "")}`
  const pct = shares(parts)
  const sum = parts.reduce((a, p) => a + Math.max(0, p.value), 0) || 1
  // The layers share the stretch from y 139 (bottom of the glass) up to y 45, just under the ice.
  let floor = 139, wait = 0
  const font = Math.max(11, size * 0.12)
  return (
    <div className={className} style={{ display: "inline-flex", alignItems: "center", gap: size * 0.16, fontFamily: "system-ui, sans-serif", ...style }}>
      <style href="vnl-che-ba-mau" precedence="default">{css}</style>
      <svg viewBox="0 0 100 150" width={size} height={size * 1.5} style={{ display: "block", flex: "none", overflow: "visible" }} role="img" aria-label={`${ariaLabel}: ${parts.map((p, i) => `${p.label} ${pct[i]}%`).join(", ")}`}>
        <defs>
          <clipPath id={`${id}-c`}><path d="M17.5 26H82.5L72.6 136.6Q72.4 139 70 139H30Q27.6 139 27.4 136.6Z" /></clipPath>
          <pattern id={`${id}-beans`} width="13" height="9" patternUnits="userSpaceOnUse">
            <ellipse cx="3.6" cy="2.6" rx="2.9" ry="1.9" fill="#000" opacity=".22" /><ellipse cx="10" cy="7" rx="2.9" ry="1.9" fill="#000" opacity=".22" transform="rotate(-18 10 7)" />
            <path d="M2.2 2h2M8.6 6.4h2" stroke="#fff" strokeWidth=".7" strokeLinecap="round" opacity=".35" />
          </pattern>
          <pattern id={`${id}-strands`} width="16" height="11" patternUnits="userSpaceOnUse">
            <path d="M1 3q3-3 6 0M9 8.5q3-3 6 0M10 2.5q2 2 4 .5M1.5 9q2-2 4 .5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity=".38" />
          </pattern>
        </defs>
        <g clipPath={`url(#${id}-c)`}>
          {parts.map((p, i) => {
            const h = (Math.max(0, p.value) / sum) * 94, t = (Math.max(0, p.value) / sum) * duration
            floor -= h
            const dl = wait
            wait += t
            return (
              <g key={i} className="vnl-che-l" style={{ "--t": `${t.toFixed(2)}s`, "--dl": `${dl.toFixed(2)}s` } as CSSProperties}>
                <rect x="14" y={floor.toFixed(1)} width="72" height={(h + 0.4).toFixed(1)} fill={p.color} />
                {p.look && p.look !== "plain" && <rect x="14" y={floor.toFixed(1)} width="72" height={(h + 0.4).toFixed(1)} fill={`url(#${id}-${p.look})`} />}
                <rect x="14" y={floor.toFixed(1)} width="72" height="1.2" fill="#fff" opacity=".28" />
              </g>
            )
          })}
        </g>
        {ice && (
          <g aria-hidden="true" className="vnl-che-ice" style={{ "--dl": `${duration.toFixed(2)}s` } as CSSProperties}>
            {/* Coconut milk poured over the ice runs down into the top layer in a few slow drips. */}
            <path clipPath={`url(#${id}-c)`} d="M14 44H86V48Q77 48.5 75.5 53 74.5 57.5 72.5 53.5 70 48.8 63 49.6 57.5 50.4 56 55.5 54.6 60.5 52.8 55 51 49.4 44 49.8 37.5 50.2 35.6 54 34 57.4 32.4 53 30.6 48.8 23 48.6 17 48.4 14 49Z" fill="#fbf4e2" opacity=".9" />
            <path d="M19 45Q16 28 30 22 36 9 52 12 68 8 73 23 85 30 81 45Z" fill="#fdfcf7" opacity=".93" />
            <path d="M30 27l4 3M46 18l5 2M62 24l4-2M40 34l5 1M58 36l5-2M70 34l3 3" stroke="#b9c9d6" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
            <path d="M64 40 86 4" stroke="#aab0b6" strokeWidth="3" strokeLinecap="round" /><path d="M64.5 38.5 85.5 4.5" stroke="#fff" strokeWidth=".8" strokeLinecap="round" opacity=".7" />
          </g>
        )}
        <g aria-hidden="true" fill="none">
          <path d="M15.5 24 25.4 137.4Q25.8 142 30.4 142H69.6Q74.2 142 74.6 137.4L84.5 24" stroke="currentColor" strokeWidth="1.6" opacity=".55" />
          <path d="M34 146H66" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity=".4" />
          <path d="M23.5 36 30 120" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".26" />
        </g>
      </svg>
      {legend && (
        // Listed top layer first, the way the glass reads.
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: font * 0.5, fontSize: font, lineHeight: 1.2 }}>
          {parts.map((p, i) => (
            <li key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: font * 0.55 }}>
              <span aria-hidden="true" style={{ width: font * 0.85, height: font * 0.85, borderRadius: font * 0.2, background: p.color }} />
              <span>{p.label}</span>
              <span style={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{pct[i]}%</span>
            </li>
          )).reverse()}
        </ul>
      )}
    </div>
  )
}
