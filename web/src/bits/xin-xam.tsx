// XinXam: fortune sticks. Press the bamboo cup and it shakes, one stick works its way up, tips over the rim and lands beside it, and its fortune is read out.
// From vnlogos Studio (https://vnlogos.com/studio/xin-xam/). MIT.
import { useId, useMemo, useRef, useState, type CSSProperties } from "react"

// A small seeded generator (mulberry32), so the sticks stand the same way on the server and in the browser.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

/** A few made-up fortunes in the usual order, from the best stick to the worst. */
export const XIN_XAM_FORTUNES = [
  "Thượng thượng. Việc lớn hanh thông, cứ mạnh dạn mà làm.",
  "Thượng cát. Có quý nhân giúp, đi xa gặp may.",
  "Thượng cát. Gieo từ đầu năm, cuối năm gặt đủ.",
  "Trung cát. Chậm mà chắc, qua mùa hạ mới thấy lộc.",
  "Trung bình. Giữ nếp cũ thì yên, chớ vội đổi thay.",
  "Trung bình. Tiền vào cửa trước, nhớ đóng cửa sau.",
  "Hạ. Nói ít làm nhiều, tránh chuyện thị phi.",
  "Hạ hạ. Lùi một bước, đợi qua tháng rồi hãy tính.",
]

export type XinXamProps = {
  /** The fortunes, one per stick number. */
  fortunes?: string[]
  /** Called with the fortune and its place in the list once the stick has landed. */
  onDraw?: (fortune: string, index: number) => void
  /** Width in px. The height is about two thirds of it. */
  width?: number
  /** How many sticks stand in the cup. */
  sticks?: number
  /** Colour of the bamboo cup. */
  bamboo?: string
  /** Colour of the painted stick tips and of the label on the cup. */
  accent?: string
  /** Shown before the first draw. */
  hint?: string
  /** The words before the stick number. */
  label?: string
  /** What a screen reader says for the cup. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

const FOOT = 140, GROUND = 181

export function XinXam({ fortunes = XIN_XAM_FORTUNES, onDraw, width = 290, sticks = 15, bamboo = "#d7b06a", accent = "#c8201a", hint = "Bấm vào ống xăm để xin một quẻ", label = "Quẻ số", ariaLabel = "Xin xăm", className, style }: XinXamProps) {
  const id = `vnl-xin-xam-${useId().replace(/[^a-z0-9]/gi, "")}`
  const svg = useRef<SVGSVGElement>(null)
  const busy = useRef(false)
  const [drawn, setDrawn] = useState<number | null>(null)
  const lay = useMemo(() => {
    const rand = rng(sticks + 6), mid = (sticks - 1) / 2
    return Array.from({ length: sticks }, (_, i) => ({ x: 70 + ((i - mid) * 40) / sticks + (rand() - 0.5) * 2, top: 32 + rand() * 14, lean: ((i - mid) * 24) / sticks + (rand() - 0.5) * 4 }))
  }, [sticks])

  const draw = () => {
    const el = svg.current
    if (!el || busy.current || fortunes.length === 0) return
    const index = Math.floor(Math.random() * fortunes.length)
    const done = () => { busy.current = false; setDrawn(index); onDraw?.(fortunes[index], index) }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return done()
    busy.current = true
    setDrawn(null)
    // The last stick goes back into the cup before the next shake.
    el.getAnimations({ subtree: true }).forEach((a) => a.cancel())
    const all = el.querySelectorAll<SVGGElement>("[data-stick]"), pick = Math.floor(Math.random() * all.length), s = lay[pick]
    el.querySelector("[data-cup]")?.animate([0, -9, 8, -8, 7, -6, 5, -3, 0].map((r, i) => ({ transform: `rotate(${r}deg) translateY(${i % 2 ? -4 : 0}px)` })), { duration: 1450, easing: "ease-in-out" })
    // The stick stands at a lean, so the way to the ground is turned back by that much.
    const a = (-s.lean * Math.PI) / 180, dx = 106 - s.x, dy = GROUND - FOOT
    const to = `translate(${(dx * Math.cos(a) - dy * Math.sin(a)).toFixed(1)}px, ${(dx * Math.sin(a) + dy * Math.cos(a)).toFixed(1)}px)`
    all[pick].animate([
      { transform: "translate(0, 0)" },
      { transform: "translate(0, -5px)", offset: 0.14 },
      { transform: "translate(0, -11px)", offset: 0.3 },
      { transform: "translate(0, -21px)", offset: 0.46 },
      { transform: "translate(0, -34px)", offset: 0.62, easing: "ease-out" },
      { transform: `translate(${(dx * 0.3).toFixed(1)}px, -58px) rotate(${28 - s.lean}deg)`, offset: 0.74, easing: "ease-in" },
      { transform: `${to} rotate(${91 - s.lean}deg)`, offset: 0.9 },
      { transform: `${to} rotate(${85 - s.lean}deg)`, offset: 0.95 },
      { transform: `${to} rotate(${89 - s.lean}deg)` },
    ], { duration: 2300, fill: "forwards" }).finished.then(done, () => { busy.current = false })
  }

  const cup = "M40 84V176A30 8 0 0 0 100 176V84A30 8 0 0 1 40 84Z"
  return (
    <div className={className} style={{ position: "relative", width, maxWidth: "100%", aspectRatio: "250 / 190", fontFamily: "system-ui, sans-serif", ...style }}>
      <button type="button" aria-label={ariaLabel} onClick={draw} style={{ position: "absolute", inset: 0, width: "100%", padding: 0, border: 0, background: "none", color: "inherit", cursor: "pointer" }}>
        <svg ref={svg} aria-hidden="true" viewBox="0 0 250 190" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
          <defs>
            <linearGradient id={id}>
              <stop offset="0" stopColor="#000" stopOpacity=".3" /><stop offset=".3" stopColor="#fff" stopOpacity=".16" /><stop offset=".62" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".36" />
            </linearGradient>
          </defs>
          <ellipse cx={70} cy={183} rx={38} ry={4.5} fill="#000" opacity={0.16} />
          <g data-cup="" style={{ transformOrigin: "70px 180px" }}>
            <ellipse cx={70} cy={84} rx={30} ry={8} fill="#4a371f" />
            {lay.map((s, i) => (
              <g key={i} transform={`rotate(${s.lean.toFixed(1)} ${s.x.toFixed(1)} ${FOOT})`}>
                <g data-stick="" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
                  <rect x={s.x - 1.9} y={s.top} width={3.8} height={FOOT - s.top} rx={1.2} fill="#ecd9a8" stroke="#a98952" strokeWidth={0.5} />
                  <rect x={s.x - 1.9} y={s.top} width={3.8} height={11} rx={1.2} fill={accent} />
                </g>
              </g>
            ))}
            <path d={cup} fill={bamboo} />
            <path d={cup} fill={`url(#${id})`} />
            {/* The joints of the bamboo, the rim, and a strip of red paper pasted on the front. */}
            <path d="M40 116A30 8 0 0 0 100 116M40 119A30 8 0 0 0 100 119M40 158A30 8 0 0 0 100 158" fill="none" stroke="#000" strokeOpacity={0.28} strokeWidth={1.2} />
            <path d="M40 84A30 8 0 0 0 100 84" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.4} />
            <rect x={60} y={124} width={20} height={30} rx={1.5} fill={accent} />
            <rect x={62} y={126} width={16} height={26} rx={1} fill="none" stroke="#f2c462" strokeWidth={0.8} />
            <path d="M70 131l5.5 8-5.5 8-5.5-8Z" fill="#f2c462" />
          </g>
        </svg>
      </button>
      <p aria-live="polite" style={{ position: "absolute", left: "46%", right: 0, top: "6%", bottom: "16%", margin: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.35em", pointerEvents: "none", fontSize: Math.max(11, width * 0.048), lineHeight: 1.4, textAlign: "left" }}>
        {drawn === null ? <span style={{ opacity: 0.55 }}>{hint}</span> : (
          <>
            <span style={{ color: accent, fontWeight: 700, fontSize: "0.82em", letterSpacing: ".1em", textTransform: "uppercase" }}>{label} {drawn + 1}</span>
            <span>{fortunes[drawn]}</span>
          </>
        )}
      </p>
    </div>
  )
}
