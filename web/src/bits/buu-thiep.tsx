// BuuThiep: a postcard that turns over when you tap it. Your picture is on the front; the back has the message, the address lines, a stamp in its box and the rings of the postmark.
// From vnlogos Studio (https://vnlogos.com/studio/buu-thiep/). MIT.
import { useId, useState, type CSSProperties, type ReactNode } from "react"

// A stamp outline: a rectangle with half-circle bites taken out all round for the perforations.
function perf(w: number, h: number, r: number) {
  const side = (len: number) => { const n = Math.max(2, Math.floor(len / (r * 2.6))); return Array.from({ length: n }, (_, i) => ((i + 0.5) * len) / n) }
  let d = "M0 0"
  for (const x of side(w)) d += `L${x - r} 0A${r} ${r} 0 0 0 ${x + r} 0`
  d += `L${w} 0`
  for (const y of side(h)) d += `L${w} ${y - r}A${r} ${r} 0 0 0 ${w} ${y + r}`
  d += `L${w} ${h}`
  for (const x of side(w).reverse()) d += `L${x + r} ${h}A${r} ${r} 0 0 0 ${x - r} ${h}`
  d += `L0 ${h}`
  for (const y of side(h).reverse()) d += `L0 ${y + r}A${r} ${r} 0 0 0 0 ${y - r}`
  return d.replace(/(\.\d\d)\d+/g, "$1") + "Z"
}

const css = `
@keyframes vnl-buu-thiep-a { 50% { transform: translateY(-3%) scale(1.05); } }
@keyframes vnl-buu-thiep-b { 50% { transform: translateY(-3%) scale(1.05); } }
@keyframes vnl-buu-thiep-sa { 50% { transform: scale(.8); opacity: .4; } }
@keyframes vnl-buu-thiep-sb { 50% { transform: scale(.8); opacity: .4; } }
.vnl-buu-thiep-a { animation: vnl-buu-thiep-a .8s cubic-bezier(.35, .05, .2, 1); }
.vnl-buu-thiep-b { animation: vnl-buu-thiep-b .8s cubic-bezier(.35, .05, .2, 1); }
.vnl-buu-thiep-sa { animation: vnl-buu-thiep-sa .8s cubic-bezier(.35, .05, .2, 1); }
.vnl-buu-thiep-sb { animation: vnl-buu-thiep-sb .8s cubic-bezier(.35, .05, .2, 1); }
@media (prefers-reduced-motion: reduce) { .vnl-buu-thiep-move { transition: none !important; animation: none !important; } }
`

export type BuuThiepProps = {
  /** The front of the card: a picture, a drawing, anything. */
  children: ReactNode
  /** What is written on the left half of the back. */
  message?: ReactNode
  /** Who it is for, on the address lines. Use "\n" for more lines. */
  to?: string
  /** The town on the postmark. */
  from?: string
  /** The date on the postmark. */
  date?: string
  /** The heading printed across the top of the back. */
  title?: string
  /** Put a stamp in the stamp box and cancel it. Leave it off for an empty box. */
  stamped?: boolean
  /** Width in px. The card is 148 by 100, like a real postcard. */
  width?: number
  /** Colour of the card. */
  paper?: string
  /** Colour of the printing and the handwriting. */
  ink?: string
  /** Controlled state: true shows the back. Leave it out and the card keeps its own. */
  flipped?: boolean
  defaultFlipped?: boolean
  onFlip?: (flipped: boolean) => void
  /** What a screen reader says for the card. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function BuuThiep({ children, message, to = "Bạn Lan\n12 ngõ Hoa Sữa\nphường Thanh Bình", from = "HẠ LONG", date = "06.12.26", title = "BƯU THIẾP", stamped = true, width = 320, paper = "#f7f1e3", ink = "#2b3a67", flipped, defaultFlipped = false, onFlip, ariaLabel = "Lật bưu thiếp", className, style }: BuuThiepProps) {
  const id = `vnl-buu-thiep-${useId().replace(/[^a-z0-9]/gi, "")}`
  const [own, setOwn] = useState(defaultFlipped)
  // The lift only plays after a flip, not on the first paint.
  const [moved, setMoved] = useState(false)
  const isBack = flipped ?? own
  const toggle = () => { setOwn(!isBack); setMoved(true); onFlip?.(!isBack) }
  const W = width, H = Math.round(W / 1.48)
  const fill: CSSProperties = { position: "absolute", inset: 0 }
  const face: CSSProperties = { ...fill, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", borderRadius: W * 0.012, background: paper, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / .06)", overflow: "hidden" }
  const hand: CSSProperties = { fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic", color: ink }
  const line = `color-mix(in srgb, ${ink} 38%, transparent)`
  const lift = moved ? (isBack ? "a" : "b") : ""
  return (
    <div className={className} style={{ position: "relative", width: W, height: H, perspective: W * 4.5, ...style }}>
      <style href="vnl-buu-thiep" precedence="default">{css}</style>
      <div aria-hidden="true" className={`vnl-buu-thiep-move${lift && ` vnl-buu-thiep-s${lift}`}`} style={{ position: "absolute", left: "5%", right: "5%", bottom: -H * 0.07, height: H * 0.16, background: "radial-gradient(closest-side, rgb(0 0 0 / .42), rgb(0 0 0 / 0))" }} />
      <div className={`vnl-buu-thiep-move${lift && ` vnl-buu-thiep-${lift}`}`} style={{ ...fill, transformStyle: "preserve-3d" }}>
        <div className="vnl-buu-thiep-move" style={{ ...fill, transformStyle: "preserve-3d", transform: `rotateY(${isBack ? 180 : 0}deg)`, transition: "transform .8s cubic-bezier(.35, .05, .2, 1)" }}>
          <div inert={isBack} style={{ ...face, padding: W * 0.025, boxSizing: "border-box" }}>
            <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 2 }}>{children}</div>
          </div>
          <div inert={!isBack} style={{ ...face, transform: "rotateY(180deg)" }}>
            <div aria-hidden="true" style={{ position: "absolute", top: "6%", left: 0, right: 0, textAlign: "center", color: ink, font: `600 ${W * 0.034}px/1 Georgia, 'Times New Roman', serif`, letterSpacing: ".35em", opacity: 0.85 }}>{title}</div>
            <div aria-hidden="true" style={{ position: "absolute", left: "54.5%", top: "20%", bottom: "9%", width: 1, background: line }} />
            <div style={{ position: "absolute", left: "6%", right: "49%", top: "21%", bottom: "9%", overflow: "hidden", ...hand, fontSize: W * 0.042, lineHeight: 1.5 }}>{message}</div>
            <svg aria-hidden="true" viewBox="0 0 150 64" width={W * 0.47} style={{ position: "absolute", right: W * 0.035, top: W * 0.035, overflow: "visible" }}>
              <rect x="104.5" y="4.5" width="40" height="48" fill="none" stroke={ink} strokeOpacity=".45" strokeDasharray="2 1.6" />
              {!stamped && <text x="124.5" y="31" textAnchor="middle" fill={ink} opacity=".5" style={{ font: "600 5px system-ui, sans-serif", letterSpacing: ".4px" }}>DÁN TEM</text>}
              {stamped && (
                <>
                  <g transform="translate(107 7) rotate(-2 17 21)">
                    <path d={perf(35, 43, 1.5)} fill="#fbf6ea" style={{ filter: "drop-shadow(0 .6px .5px rgb(0 0 0 / .25))" }} />
                    <rect x="3" y="3" width="29" height="37" fill="#c8452f" />
                    {/* A conical hat on red, the kind of plain picture a stamp carries. */}
                    <path d="M17.5 12 6.5 30Q17.5 34 28.5 30Z" fill="#f3e4c0" />
                    <path d="M17.5 12 11 31M17.5 12 17.5 32.5M17.5 12 24 31" stroke="#c9a96a" strokeWidth=".5" fill="none" />
                    <path d="M6.5 30Q17.5 34 28.5 30" stroke="#8a6a3a" strokeWidth=".7" fill="none" />
                    <text x="5.5" y="9" fill="#fbefd6" style={{ font: "700 4.6px system-ui, sans-serif" }}>3500đ</text>
                  </g>
                  <g fill="none" stroke={ink} opacity=".7" style={{ mixBlendMode: "multiply" }} transform="rotate(-11 100 36)">
                    <circle cx="100" cy="36" r="16.5" strokeWidth="1.1" />
                    <circle cx="100" cy="36" r="11" strokeWidth=".8" />
                    <path id={`${id}-arc`} d="M86 36A14 14 0 0 1 114 36" stroke="none" />
                    <text fill={ink} stroke="none" textAnchor="middle" style={{ font: "700 4.4px system-ui, sans-serif", letterSpacing: ".5px" }}><textPath href={`#${id}-arc`} startOffset="50%">{from}</textPath></text>
                    <text x="100" y="38" fill={ink} stroke="none" textAnchor="middle" style={{ font: "700 5px ui-monospace, monospace" }}>{date}</text>
                    {[26, 32, 38, 44].map((y) => <path key={y} d={`M18 ${y}q5 -3 10 0t10 0 10 0 10 0 10 0 10 0 10 0`} strokeWidth="1" />)}
                  </g>
                </>
              )}
            </svg>
            <div style={{ position: "absolute", left: "58.5%", right: "5%", top: "48%", bottom: "11%", display: "grid", gridTemplateRows: "repeat(4, 1fr)", ...hand, fontSize: W * 0.036 }}>
              {[...to.split("\n"), "", "", ""].slice(0, 4).map((l, i) => <div key={i} style={{ display: "flex", alignItems: "flex-end", paddingBottom: 1, borderBottom: `1px solid ${line}`, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{l}</div>)}
            </div>
          </div>
        </div>
      </div>
      <button type="button" aria-pressed={isBack} aria-label={ariaLabel} onClick={toggle} style={{ ...fill, zIndex: 2, width: "100%", padding: 0, border: 0, borderRadius: W * 0.012, background: "transparent", cursor: "pointer" }} />
    </div>
  )
}
