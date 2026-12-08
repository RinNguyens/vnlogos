// ThuTay: an airmail letter. Tap the envelope with its red and blue border, stamp and postmark: it turns over, the flap lifts and your letter slides out.
// From vnlogos Studio (https://vnlogos.com/studio/thu-tay/). MIT.
import { useId, useState, type CSSProperties, type ReactNode } from "react"

/** A stamp outline with perforated edges: a rectangle with half-circle bites taken out all round. */
export function perforated(w: number, h: number, r: number) {
  const side = (len: number) => { const n = Math.max(2, Math.floor(len / (r * 2.6))); return Array.from({ length: n }, (_, i) => ((i + 0.5) * len) / n) }
  let d = `M0 0`
  for (const x of side(w)) d += `L${x - r} 0A${r} ${r} 0 0 0 ${x + r} 0`
  d += `L${w} 0`
  for (const y of side(h)) d += `L${w} ${y - r}A${r} ${r} 0 0 0 ${w} ${y + r}`
  d += `L${w} ${h}`
  for (const x of side(w).reverse()) d += `L${x + r} ${h}A${r} ${r} 0 0 0 ${x - r} ${h}`
  d += `L0 ${h}`
  for (const y of side(h).reverse()) d += `L0 ${y + r}A${r} ${r} 0 0 0 0 ${y - r}`
  return d.replace(/(\.\d\d)\d+/g, "$1") + "Z"
}

export type ThuTayProps = {
  /** The letter inside. */
  children: ReactNode
  /** Who it is for, written on the front. Use "\n" for more lines. */
  to?: string
  /** The town on the postmark. */
  from?: string
  /** The date on the postmark. */
  date?: string
  /** Width in px. The envelope is six tenths as tall. */
  width?: number
  /** Colour of the envelope paper. */
  paper?: string
  /** The red of the airmail border. */
  red?: string
  /** The blue of the airmail border, the label and the ink. */
  blue?: string
  /** Controlled state. Leave it out and the envelope keeps its own. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** What a screen reader says for the envelope. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function ThuTay({ children, to = "Gửi Mẹ\nxóm Bến, làng Yên Hà", from = "HÀ NỘI", date = "06.12.26", width = 300, paper = "#f5efe1", red = "#c8312b", blue = "#26499a", open, defaultOpen = false, onOpenChange, ariaLabel = "Mở thư", className, style }: ThuTayProps) {
  const id = `vnl-thu-tay-${useId().replace(/[^a-z0-9]/gi, "")}`
  const [own, setOwn] = useState(defaultOpen)
  const isOpen = open ?? own
  const toggle = () => { setOwn(!isOpen); onOpenChange?.(!isOpen) }
  const W = width, H = Math.round(W * 0.6), b = W * 0.034, p = W * 0.03, rise = Math.round(H * 0.8)
  const ease = "cubic-bezier(.3, .8, .3, 1)"
  // The airmail border: red, paper, blue, paper, on the diagonal.
  const stripes = `repeating-linear-gradient(135deg, ${red} 0 ${p}px, ${paper} ${p}px ${2 * p}px, ${blue} ${2 * p}px ${3 * p}px, ${paper} ${3 * p}px ${4 * p}px)`
  const fill: CSSProperties = { position: "absolute", inset: 0 }
  const face: CSSProperties = { ...fill, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", borderRadius: 3 }
  // The back is striped only round its outer edge; the V of the pocket and the flap are plain paper.
  const k = (1.04 * H) / W, F = H * 0.56
  const hand: CSSProperties = { fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic", color: blue }
  return (
    <div className={className} style={{ position: "relative", width: W, height: H, marginTop: rise, perspective: 1300, ...style }}>
      <style href="vnl-thu-tay" precedence="default">{`@media (prefers-reduced-motion: reduce) { .vnl-thu-tay-move { transition: none !important; } }`}</style>
      <div className="vnl-thu-tay-move" style={{ ...fill, transformStyle: "preserve-3d", transform: `rotateY(${isOpen ? 180 : 0}deg)`, transition: `transform .6s cubic-bezier(.45, 0, .2, 1) ${isOpen ? "0s" : ".85s"}` }}>
        {/* The front: border, airmail label, stamp, postmark and address. */}
        <div aria-hidden="true" style={{ ...face, background: stripes, boxShadow: "0 14px 26px -14px rgb(0 0 0 / .55)" }}>
          <div style={{ position: "absolute", inset: b, background: paper, borderRadius: 1 }} />
          <div style={{ position: "absolute", left: b * 2, top: b * 2, padding: `${W * 0.008}px ${W * 0.02}px`, border: `1.5px solid ${blue}`, color: blue, font: `800 ${W * 0.034}px/1.15 system-ui, sans-serif`, letterSpacing: ".08em", transform: "rotate(-1.5deg)" }}>
            MÁY BAY<div style={{ fontWeight: 600, fontSize: "0.72em", letterSpacing: ".14em" }}>PAR AVION</div>
          </div>
          <svg viewBox="0 0 130 64" width={W * 0.46} style={{ position: "absolute", right: b * 1.6, top: b * 1.6, overflow: "visible" }}>
            <g transform="translate(84 6) rotate(2 20 24)">
              <path d={perforated(40, 48, 1.6)} fill="#fbf6ea" style={{ filter: "drop-shadow(0 .6px .5px rgb(0 0 0 / .25))" }} />
              <rect x="3.5" y="3.5" width="33" height="41" fill="#2f6f73" />
              <ellipse cx="13" cy="39" rx="9" ry="3.4" fill="#7fb069" />
              <path d="M20 40Q19 34 20 28" stroke="#7fb069" strokeWidth="1.2" fill="none" />
              <path d="M20 13C24 17 24 24 20 28 16 24 16 17 20 13Z" fill="#f3a6b8" />
              <path d="M20 28C14 27 11 22 12 18 16 19 19 23 20 28ZM20 28C26 27 29 22 28 18 24 19 21 23 20 28Z" fill="#e98aa2" />
              <text x="6" y="10" fill="#f6eedd" style={{ font: "700 5px system-ui, sans-serif" }}>4000đ</text>
              <rect x="3.5" y="3.5" width="33" height="41" fill="none" stroke="#f6eedd" strokeWidth=".6" />
            </g>
            {/* The postmark: a dated ring over the stamp's edge and the wavy cancel lines. */}
            <g fill="none" stroke="#2b2840" opacity=".72" style={{ mixBlendMode: "multiply" }} transform="rotate(-9 80 34)">
              <circle cx="80" cy="34" r="17" strokeWidth="1.1" />
              <circle cx="80" cy="34" r="11.5" strokeWidth=".8" />
              <path id={`${id}-arc`} d="M65.6 34A14.4 14.4 0 0 1 94.4 34" stroke="none" />
              <text fill="#2b2840" stroke="none" textAnchor="middle" style={{ font: "700 4.6px system-ui, sans-serif", letterSpacing: ".5px" }}><textPath href={`#${id}-arc`} startOffset="50%">{from}</textPath></text>
              <text x="80" y="36" fill="#2b2840" stroke="none" textAnchor="middle" style={{ font: "700 5.2px ui-monospace, monospace" }}>{date}</text>
              <text x="80" y="46" fill="#2b2840" stroke="none" textAnchor="middle" style={{ font: "5px system-ui" }}>★</text>
              {[24, 30, 36, 42].map((y) => <path key={y} d={`M4 ${y}q5 -3 10 0t10 0 10 0 10 0 10 0 10 0`} strokeWidth="1" />)}
            </g>
          </svg>
          <div style={{ position: "absolute", left: "40%", right: b * 2.2, bottom: b * 2.6, ...hand, fontSize: W * 0.05, lineHeight: 1.55 }}>
            {[...to.split("\n"), "", ""].slice(0, 3).map((line, i) => <div key={i} style={{ borderBottom: `1px dashed color-mix(in srgb, ${blue} 40%, transparent)`, minHeight: "1.55em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{line}</div>)}
          </div>
        </div>
        {/* The back: the inside of the envelope, the letter, the pocket and the flap. */}
        <div style={{ ...face, transform: "rotateY(180deg)", perspective: 900 }}>
          <div style={{ ...fill, borderRadius: 3, background: `color-mix(in srgb, ${paper} 84%, #000)`, boxShadow: "0 14px 26px -14px rgb(0 0 0 / .55)" }} />
          <div inert={!isOpen} aria-hidden={!isOpen} className="vnl-thu-tay-move" style={{ position: "absolute", left: "5%", right: "5%", top: "4%", height: H * 0.92, zIndex: 1, boxSizing: "border-box", padding: `${W * 0.05}px ${W * 0.06}px`, overflow: "hidden", borderRadius: 2, background: `repeating-linear-gradient(to bottom, #fdfaf1 0 ${W * 0.07 - 1}px, color-mix(in srgb, ${blue} 18%, #fdfaf1) ${W * 0.07 - 1}px ${W * 0.07}px)`, backgroundPosition: `0 ${W * 0.05}px`, boxShadow: "0 1px 3px rgb(0 0 0 / .18)", ...hand, color: "#23305e", fontSize: W * 0.048, lineHeight: `${W * 0.07}px`, transform: `translateY(${isOpen ? -rise : 0}px)`, transition: `transform .65s ${ease} ${isOpen ? ".9s" : "0s"}` }}>
            {children}
          </div>
          <div style={{ ...fill, zIndex: 2, borderRadius: 3, background: stripes, clipPath: "polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)" }}>
            <div style={{ position: "absolute", inset: b, background: paper, clipPath: `polygon(0 ${b * k - b}px, 50% ${H * 0.52 - b}px, 100% ${b * k - b}px, 100% 100%, 0 100%)` }} />
          </div>
          <div className="vnl-thu-tay-move" style={{ position: "absolute", left: 0, right: 0, top: 0, height: F, zIndex: isOpen ? 0 : 3, transformOrigin: "top", transform: `rotateX(${isOpen ? 180 : 0}deg)`, filter: "drop-shadow(0 1.5px 1.5px rgb(0 0 0 / .22))", transition: `transform .45s ${ease} ${isOpen ? ".55s" : ".4s"}, z-index 0s ${isOpen ? ".78s" : ".62s"}` }}>
            <div style={{ ...fill, borderRadius: 3, background: `linear-gradient(${paper}, color-mix(in srgb, ${paper} 94%, #000))`, clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
          </div>
        </div>
      </div>
      <button type="button" aria-expanded={isOpen} aria-label={ariaLabel} onClick={toggle} style={{ ...fill, zIndex: 5, width: "100%", padding: 0, border: 0, borderRadius: 3, background: "transparent", cursor: "pointer" }} />
    </div>
  )
}
