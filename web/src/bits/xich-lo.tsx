// XichLo: a cyclo in side view rides along a track as progress goes from 0 to 1. The wheels turn by exactly the distance covered and the driver's legs follow the pedals. Leave progress out and it follows the page scroll.
// From vnlogos Studio (https://vnlogos.com/studio/xich-lo/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

/** How far an element has come through the viewport: 0 as it enters at the bottom, 1 as it leaves at the top. */
export function scrollProgress(el: Element) {
  const r = el.getBoundingClientRect(), vh = window.innerHeight
  return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
}

const HIP = [76, 52], CRANK = [82, 102], LINK = 31
const SPOKES = [0, 45, 90, 135]

export type XichLoProps = {
  /** 0 is the start of the track, 1 the end. Leave it out to follow the page scroll. */
  progress?: number
  /** Height of the strip in px. */
  height?: number
  /** Colour of the frame, the wheels and the driver. Defaults to the text colour. */
  color?: string
  /** Colour of the seat and the hood. */
  accent?: string
  /** Draw the driver. */
  driver?: boolean
  /** Draw the line it rides on. */
  ground?: boolean
  /** What a screen reader says. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function XichLo({ progress, height = 120, color = "currentColor", accent = "#b3261e", driver = true, ground = true, ariaLabel = "Xích lô chạy dọc đường", className, style }: XichLoProps) {
  const root = useRef<HTMLDivElement>(null)
  const [own, setOwn] = useState(0.3)
  const [track, setTrack] = useState(640)
  const [calm, setCalm] = useState(false)
  useEffect(() => {
    const el = root.current
    if (!el) return
    setCalm(matchMedia("(prefers-reduced-motion: reduce)").matches)
    const ro = new ResizeObserver(() => setTrack(el.getBoundingClientRect().width))
    ro.observe(el)
    if (progress !== undefined) return () => ro.disconnect()
    let raf = 0
    const read = () => { raf = 0; setOwn(scrollProgress(el)) }
    const queue = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    addEventListener("scroll", queue, { passive: true })
    addEventListener("resize", queue)
    return () => { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", queue); removeEventListener("resize", queue) }
  }, [progress])

  const p = Math.min(1, Math.max(0, progress ?? own))
  const k = height / 130, fw = 240 * k
  // The wheel has a radius of 24 units, so the distance in px over that radius is the angle it has rolled.
  const turn = calm ? 0.7 : (p * Math.max(0, track - fw)) / (24 * k)
  const deg = (turn * 180) / Math.PI, pedal = turn * 0.55
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy="100" r="23" fill="none" strokeWidth="3" />
      <g transform={`rotate(${deg.toFixed(1)} ${cx} 100)`} strokeWidth=".9">
        {SPOKES.map((a) => <path key={a} d={`M${cx - 22} 100H${cx + 22}`} transform={`rotate(${a} ${cx} 100)`} />)}
      </g>
      <circle cx={cx} cy="100" r="3.5" stroke="none" />
    </g>
  )
  // Two-link leg: from the hip to wherever the pedal is, with the knee bending forward.
  const leg = (a: number, o: number) => {
    const px = CRANK[0] + 9 * Math.cos(a), py = CRANK[1] + 9 * Math.sin(a)
    const dx = px - HIP[0], dy = py - HIP[1], d = Math.hypot(dx, dy)
    const at = Math.atan2(dy, dx) - Math.acos(Math.min(1, d / (2 * LINK)))
    const kx = HIP[0] + LINK * Math.cos(at), ky = HIP[1] + LINK * Math.sin(at)
    return (
      <g opacity={o} fill="none">
        <path d={`M${CRANK[0]} ${CRANK[1]}L${px.toFixed(1)} ${py.toFixed(1)}`} strokeWidth="2.5" />
        {driver && <path d={`M${HIP[0]} ${HIP[1]}L${kx.toFixed(1)} ${ky.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}`} strokeWidth="6" />}
        <path d={`M${(px - 5).toFixed(1)} ${py.toFixed(1)}h10`} strokeWidth="3" />
      </g>
    )
  }
  return (
    <div ref={root} role="img" aria-label={ariaLabel} className={className} style={{ position: "relative", height, overflow: "hidden", color, ...style }}>
      {ground && <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 6 * k - 1, borderTop: "1px solid currentColor", opacity: 0.3 }} />}
      <svg aria-hidden="true" viewBox="0 0 240 130" width={fw} height={height} fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
        style={{ position: "absolute", bottom: 0, left: `calc(${p.toFixed(4)} * (100% - ${fw.toFixed(1)}px))`, overflow: "visible" }}>
        {leg(pedal + Math.PI, 0.5)}
        {wheel(46)}
        {/* The frame: the rear triangle under the saddle, then two beams forward to the seat. */}
        <path d="M46 100L82 102L72 52ZM74 62L126 72M82 102L132 96M124 52L106 47" fill="none" strokeWidth="3.2" />
        <path d="M60 51Q72 45 85 51" fill="none" strokeWidth="5.5" />
        <circle cx="82" cy="102" r="6" fill="none" strokeWidth="2" />
        {/* The passenger rides in front: a chair with a footboard, under a folding hood. */}
        <path d="M122 44Q126 40 131 44L137 76H178Q186 76 190 84L204 104H222Q226 104 226 108V110H196L184 94H134Q126 94 125 86Z" fill={accent} stroke="none" />
        <path d="M122 46C116 18 140 8 164 8C182 8 194 18 198 30L192 32C180 22 150 20 131 47Z" fill={accent} stroke="none" />
        <path d="M127 46L141 12M128 46L166 9M129 46L187 17" fill="none" stroke="#000" strokeOpacity=".28" strokeWidth="1" />
        <path d="M132 61Q152 57 177 67" fill="none" strokeWidth="2.5" />
        {wheel(170)}
        <path d="M143 96A27.5 27.5 0 0 1 197 96" fill="none" strokeWidth="2.5" />
        {driver && (
          <g>
            <path d="M75 49L92 25" fill="none" strokeWidth="10" />
            <path d="M92 26Q103 40 107 47" fill="none" strokeWidth="4.5" />
            <circle cx="97" cy="14" r="6.5" stroke="none" />
            {/* A pith helmet (mũ cối), the cyclo driver's usual hat. */}
            <path d="M88 13Q97 0 106 11L110 14H86Z" stroke="none" />
          </g>
        )}
        {leg(pedal, 1)}
      </svg>
    </div>
  )
}
