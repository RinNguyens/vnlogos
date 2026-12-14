// The moving backgrounds of the Di sản pages, one for what each page does (classes in
// web/src/styles/heritage.css; all of them stand still under prefers-reduced-motion):
//   DrumFace  the shop and a province: the face of a Đông Sơn bronze drum, each band turning at its own pace
//   CartFlow  the cart: rows of dots streaming toward the summary, faster the fuller the cart
//   Ripples   an order waiting for its transfer: rings spreading from where the QR is
//   WaveBand  the account: a band of sóng nước scales drifting behind the profile
//   Orbits    signing in: two providers circling the dialog, racing while their window is open
// Each one is aria-hidden and sits behind the content of an `isolate` parent (class ds-bg, z-index -1).
import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

const at = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`
// The sun: 14 rays, as on the Ngọc Lũ drum.
const SUN = Array.from({ length: 28 }, (_, k) => at(k % 2 ? 52 : 150, (Math.PI * 2 * k) / 28 - Math.PI / 2)).join(" ")
// A band of 40 teeth.
const TEETH = Array.from({ length: 40 }, (_, k) => {
  const a = (i: number) => (Math.PI * 2 * (k + i)) / 40
  return `M${at(242, a(0))}L${at(268, a(0.5))}L${at(242, a(1))}`
}).join("")

/** The drum face. `pulse` restarts a small bump of the sun each time it changes (the cart's size). */
export function DrumFace({ size, pulse, className, style }: { size: number; pulse?: number; className?: string; style?: CSSProperties }) {
  return (
    <div aria-hidden="true" className={cn("ds-bg ds-faint", className)} style={{ ...style, maskImage: "radial-gradient(closest-side, #000 55%, transparent)", WebkitMaskImage: "radial-gradient(closest-side, #000 55%, transparent)" }}>
      <svg className="ds-drum" viewBox="-450 -450 900 900" width={size} height={size} fill="none" stroke="var(--gold)">
        <g className="ds-turn"><circle r="436" strokeWidth="1" /><circle r="420" strokeWidth="5" strokeDasharray="1.5 11" /></g>
        <g className="ds-turn r2"><circle r="388" strokeWidth="1" /><circle r="356" strokeWidth="22" strokeDasharray="26 10" opacity=".55" /><circle r="324" strokeWidth="1" /></g>
        <g className="ds-turn r3"><circle r="300" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 14" /><path d={TEETH} strokeWidth="1.4" /><circle r="232" strokeWidth="1" /></g>
        <g className="ds-turn r4"><circle r="206" strokeWidth="3" strokeDasharray="1 6" /><circle r="186" strokeWidth="1" /><circle r="172" strokeWidth="1" /></g>
        <g className="ds-turn r5"><polygon points={SUN} strokeWidth="1.4" fill="var(--gold)" fillOpacity=".12" /></g>
        {pulse !== undefined && <circle className={`ds-b${pulse % 2}`} r="64" fill="var(--gold)" fillOpacity=".18" stroke="none" />}
        <circle className="ds-glow" r="40" fill="var(--gold)" fillOpacity=".35" stroke="none" />
      </svg>
    </div>
  )
}

const ROWS = [[8, 1, 1], [15, .5, 1.4], [23, .8, .8], [31, .4, 1.7], [40, 1, 1.1], [52, .6, .9], [63, .9, 1.3], [75, .45, 1.6], [88, .7, 1]] as const

/** `pace` is seconds for one step of the slowest row: smaller is faster. */
export function CartFlow({ pace }: { pace: number }) {
  const mask = "linear-gradient(90deg, transparent 5%, #000 60%, #000 78%, transparent 98%)"
  return (
    <div aria-hidden="true" className="ds-bg ds-faint inset-0 overflow-hidden" style={{ maskImage: mask, WebkitMaskImage: mask }}>
      {ROWS.map(([top, o, k]) => (
        <span key={top} className="ds-flow" style={{ top: `${top}%`, opacity: o, "--d": `${(pace * k).toFixed(2)}s` } as CSSProperties} />
      ))}
    </div>
  )
}

/** Rings from a point, given from the top right of the parent. */
export function Ripples({ right, top }: { right: number | string; top: number | string }) {
  return (
    <div aria-hidden="true" className="ds-bg size-0" style={{ right, top }}>
      {[0, 1.8, 3.6, 5.4].map((d) => <span key={d} className="ds-rip" style={{ animationDelay: `${d}s` }} />)}
    </div>
  )
}

// Rows of half circles, every other row shifted half a scale; 1280 px is a whole number of scales, so the loop has no seam.
const WAVES = (() => {
  const p = 40, w = 2560, h = 210, d: string[] = []
  for (let r = 0; r * (p / 2) < h + p; r++) {
    const y = r * (p / 2)
    for (let x = -p + (r % 2) * (p / 2); x < w + p; x += p) d.push(`M${x},${y}a${p / 2},${p / 2} 0 0 1 ${p},0`)
  }
  return d.join("")
})()

export function WaveBand({ height = 210 }: { height?: number }) {
  const mask = "linear-gradient(180deg, #000 10%, transparent 95%)"
  return (
    <div aria-hidden="true" className="ds-bg ds-faint inset-x-0 top-0 overflow-hidden" style={{ height, maskImage: mask, WebkitMaskImage: mask }}>
      <svg className="ds-waves block" width="2560" height="210" viewBox="0 0 2560 210" fill="none" stroke="var(--gold)" strokeWidth="1.1"><path d={WAVES} /></svg>
    </div>
  )
}

/** Two orbits around the middle of the parent; `fast` while a provider's window is open. */
export function Orbits({ fast }: { fast?: boolean }) {
  return (
    <div aria-hidden="true" className={cn("ds-bg inset-0 overflow-hidden", fast && "ds-fast")}>
      <div className="ds-glow absolute top-1/2 left-1/2 size-[640px] -translate-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--gold) 22%, transparent), transparent)" }} />
      <svg viewBox="-400 -400 800 800" className="absolute top-1/2 left-1/2 size-[800px] -translate-1/2" fill="none">
        <circle r="250" stroke="var(--border)" strokeDasharray="2 8" />
        <circle r="330" stroke="var(--border)" strokeDasharray="1 10" />
        <g className="ds-orb"><circle cx="250" r="7" fill="#4285F4" /><circle cx="250" r="16" stroke="#4285F4" strokeOpacity=".35" /><circle cx="-250" r="4" fill="var(--gold)" /></g>
        <g className="ds-orb o2"><circle cx="-330" r="7" fill="var(--foreground)" /><circle cx="-330" r="16" stroke="var(--foreground)" strokeOpacity=".3" /><circle cy="330" r="4" fill="var(--gold)" /></g>
      </svg>
    </div>
  )
}
