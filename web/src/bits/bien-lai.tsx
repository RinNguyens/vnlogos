// BienLai: a receipt printing. The paper feeds out of the printer's slot one line at a time, the way a thermal printer jerks it forward, and stops at its serrated edge.
// From vnlogos Studio (https://vnlogos.com/studio/bien-lai/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

/** 45000 → "45.000". */
export const formatVnd = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")

export type BienLaiItem = { name: string; qty?: number; price: number }

const css = `
.vnl-bien-lai-paper { transition: transform var(--vnl-bl-step) cubic-bezier(.3, 0, .2, 1); }
.vnl-bien-lai-feed { cursor: pointer; }
.vnl-bien-lai-feed:active { transform: translateY(1px); }
.vnl-bien-lai-led[data-on] { animation: vnl-bien-lai-blink .5s steps(2, jump-none) infinite; }
@keyframes vnl-bien-lai-blink { from { opacity: 1; } to { opacity: .25; } }
@media (prefers-reduced-motion: reduce) { .vnl-bien-lai-paper { transition: none; } .vnl-bien-lai-led[data-on] { animation: none; } }
`

export type BienLaiProps = {
  /** The lines of the bill. `qty` defaults to 1; `price` is for one. */
  items: BienLaiItem[]
  /** Shop name, printed large at the top. */
  title?: string
  /** One line under the name: an address, a table number. */
  subtitle?: string
  /** One line with the date and the bill number, printed as given. */
  stamp?: string
  /** The last line. */
  footer?: string
  /** Label of the total. */
  totalLabel?: string
  /** Width of the paper in px. */
  width?: number
  /** Milliseconds per printed line. */
  speed?: number
  /** Start when it scrolls into view (default) or straight away. */
  inView?: boolean
  /** Colour of the paper. */
  paper?: string
  /** Colour of the print. */
  ink?: string
  /** Colour of the printer's housing. */
  body?: string
  /** Label of the feed button, which prints the receipt again. */
  feedLabel?: string
  /** Called when the last line is out. */
  onDone?: () => void
  className?: string
  style?: CSSProperties
}

export function BienLai({ items, title = "QUÁN CƠM MẪU", subtitle, stamp, footer = "Cảm ơn quý khách!", totalLabel = "TỔNG CỘNG", width = 240, speed = 170, inView = true, paper = "#fbf9f2", ink = "#26221d", body = "#2a2724", feedLabel = "In lại", onDone, className, style }: BienLaiProps) {
  const root = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0)
  const [run, setRun] = useState(0)
  const done = useRef(onDone)
  done.current = onDone

  const fs = width * 0.05, lh = Math.round(fs * 1.7), pad = Math.round(width * 0.07), teeth = Math.round(width / 9)
  const total = items.reduce((s, it) => s + it.price * (it.qty ?? 1), 0)
  // Every printed line is the same height, so "one line" is always the same distance of paper.
  type Line = { l?: string; r?: string; c?: string; rule?: boolean; big?: boolean; bold?: boolean }
  const lines: Line[] = [
    { c: title, big: true }, ...(subtitle ? [{ c: subtitle }] : []), ...(stamp ? [{ c: stamp }] : []), { rule: true },
    ...items.map((it) => ({ l: `${it.qty ?? 1} × ${it.name}`, r: formatVnd(it.price * (it.qty ?? 1)) })),
    { rule: true }, { l: totalLabel, r: `${formatVnd(total)} đ`, bold: true }, {}, { c: footer },
  ]
  const n = lines.length
  const H = pad * 2 + n * lh + 8

  useEffect(() => {
    const el = root.current
    if (!el) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setK(n); done.current?.(); return }
    setK(0)
    let timer = 0, at = 0
    const start = () => {
      timer = window.setInterval(() => {
        at++; setK(at)
        if (at >= n) { clearInterval(timer); done.current?.() }
      }, speed)
    }
    if (!inView) { start(); return () => clearInterval(timer) }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start() } }, { threshold: 0.3 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [n, speed, inView, run])

  // How much paper is out: nothing, then the bottom margin with the first line, then a line at a time.
  const out = k === 0 ? 0 : k >= n ? H : 8 + pad + k * lh
  // The edge the cutter left on the last receipt: a row of small teeth.
  const edge = `polygon(0 0, 100% 0, 100% calc(100% - 6px), ${Array.from({ length: teeth * 2 + 1 }, (_, i) => `${100 - (i / (teeth * 2)) * 100}% ${i % 2 ? "100%" : "calc(100% - 6px)"}`).join(", ")})`
  const printing = k > 0 && k < n
  return (
    <div ref={root} className={className} style={{ "--vnl-bl-step": `${Math.round(speed * 0.55)}ms`, position: "relative", width: width + 36, maxWidth: "100%", ...style } as CSSProperties}>
      <style href="vnl-bien-lai" precedence="default">{css}</style>
      {/* The printer: a dark housing with a slot, a status light and the FEED key. */}
      <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", height: 30, padding: "0 12px", borderRadius: "10px 10px 5px 5px", background: `linear-gradient(${body}, color-mix(in srgb, ${body} 78%, #000))`, boxShadow: "inset 0 1px 0 rgb(255 255 255 / .14), 0 3px 6px rgb(0 0 0 / .3)" }}>
        <span aria-hidden="true" className="vnl-bien-lai-led" data-on={printing || undefined} style={{ width: 6, height: 6, borderRadius: "50%", background: "#58d68d", boxShadow: "0 0 5px #58d68d" }} />
        <button type="button" className="vnl-bien-lai-feed" onClick={() => setRun((r) => r + 1)} style={{ padding: "3px 9px", border: "1px solid rgb(255 255 255 / .22)", borderRadius: 4, background: "rgb(255 255 255 / .06)", color: "rgb(255 255 255 / .8)", font: "600 9px/1.2 system-ui, sans-serif", letterSpacing: ".08em", textTransform: "uppercase" }}>{feedLabel}</button>
        <span aria-hidden="true" style={{ position: "absolute", left: 14, right: 14, bottom: 0, height: 4, borderRadius: "3px 3px 0 0", background: "#0b0a09" }} />
      </div>
      <div style={{ position: "relative", height: H, margin: "-2px 18px 0", overflow: "hidden" }}>
        <div className="vnl-bien-lai-paper" role="img" aria-label={`${title}. ${totalLabel}: ${formatVnd(total)} đ`}
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: H, boxSizing: "border-box", padding: `${pad}px ${pad}px ${pad + 8}px`, background: paper, color: ink, clipPath: edge, transform: `translateY(${out - H}px)`, font: `${fs}px/${lh}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` }}>
          {lines.map((ln, i) => (
            <div key={i} aria-hidden="true" style={{ display: "flex", justifyContent: ln.c !== undefined ? "center" : "space-between", gap: 8, height: lh, whiteSpace: "nowrap", fontWeight: ln.bold || ln.big ? 700 : 400, fontSize: ln.big ? "1.25em" : undefined, letterSpacing: ln.big ? ".04em" : undefined }}>
              {ln.rule ? <span style={{ flex: 1, alignSelf: "center", borderTop: `1px dashed ${ink}`, opacity: 0.55 }} /> : ln.c !== undefined ? <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{ln.c}</span> : (
                <><span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{ln.l}</span><span style={{ flex: "none", fontVariantNumeric: "tabular-nums" }}>{ln.r}</span></>
              )}
            </div>
          ))}
        </div>
        {/* The shadow of the housing stays at the slot while the paper moves under it. */}
        <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 12, background: "linear-gradient(rgb(0 0 0 / .16), transparent)", opacity: k === 0 ? 0 : 1 }} />
      </div>
    </div>
  )
}
