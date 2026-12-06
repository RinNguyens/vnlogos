// BangCatXet: a cassette. The reels turn, the tape moves from the left reel to the right one as `progress` goes from 0 to 1, and the label carries your text.
// From vnlogos Studio (https://vnlogos.com/studio/bang-cat-xet/). MIT.
import { useEffect, useId, useRef, type CSSProperties } from "react"

const HUB = 8.5, FULL = 25

/** The radius of a reel holding a share of the tape (0 to 1). The tape's area is what is shared out, so the radius follows a square root. */
export const reelRadius = (share: number) => Math.sqrt(HUB * HUB + (FULL * FULL - HUB * HUB) * Math.min(1, Math.max(0, share)))

export type BangCatXetProps = {
  /** What is written on the label. */
  title?: string
  /** The small line under the title. */
  note?: string
  /** The side, in the box at the left of the label. */
  side?: string
  /** How much of the tape has played, from 0 to 1. */
  progress?: number
  /** Whether the reels are turning. */
  playing?: boolean
  /** Width in px. The height is a little under two thirds of it. */
  width?: number
  /** Colour of the shell. */
  color?: string
  /** Colour of the paper label. */
  paper?: string
  /** Colour of the stripes on the label. */
  accent?: string
  /** What a screen reader says. Defaults to the title, the side and the percentage. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function BangCatXet({ title = "Nhạc tuyển", note = "Thu tại nhà", side = "A", progress = 0, playing = true, width = 260, color = "#26262b", paper = "#f1e7d0", accent = "#d4372c", ariaLabel, className, style }: BangCatXetProps) {
  const id = `vnl-bcx-${useId().replace(/[^a-z0-9]/gi, "")}`
  const svg = useRef<SVGSVGElement>(null)
  const f = Math.min(1, Math.max(0, progress))
  const left = reelRadius(1 - f), right = reelRadius(f)

  useEffect(() => {
    const el = svg.current
    if (!el || !playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const hubs = [...el.querySelectorAll<SVGGElement>("[data-hub]")]
    const turn = hubs.map(() => 0)
    let raf = 0, last = 0, seen = true
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      // The tape passes at one speed, so a fat reel turns slowly and a thin one hurries: each hub reads its own radius.
      hubs.forEach((g, i) => { turn[i] = (turn[i] - (dt * 1500) / Number(g.dataset.r)) % 360; g.setAttribute("transform", `rotate(${turn[i].toFixed(1)} ${g.dataset.x} 57)`) })
      if (seen) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [playing])

  const edge = `color-mix(in srgb, ${color} 80%, #fff)`, pit = `color-mix(in srgb, ${color} 60%, #000)`
  const reel = (x: number, r: number) => (
    <g>
      <circle cx={x} cy={57} r={r} fill="#3a2a22" />
      {r > HUB + 5 && <circle cx={x} cy={57} r={(r + HUB) / 2} fill="none" stroke="#fff" strokeOpacity={0.07} strokeWidth={(r - HUB) * 0.5} />}
      <g data-hub="" data-r={r.toFixed(2)} data-x={x}>
        <circle cx={x} cy={57} r={HUB} fill="#ece8df" />
        <circle cx={x} cy={57} r={5.4} fill="#0d0d0f" />
        {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={x - 1.1} y={57 - 5.8} width={2.2} height={2.6} fill="#ece8df" transform={`rotate(${a} ${x} 57)`} />)}
      </g>
    </g>
  )
  return (
    <svg ref={svg} role="img" aria-label={ariaLabel ?? `${title}, mặt ${side}, ${Math.round(f * 100)}%`} className={className} viewBox="0 0 200 126" width={width} height={width * 0.63} style={{ display: "block", ...style }}>
      <clipPath id={`${id}w`}><rect x={46} y={41} width={108} height={32} rx={16} /></clipPath>
      <clipPath id={`${id}t`}><rect x={36} y={12} width={136} height={26} /></clipPath>
      <rect width={200} height={126} rx={7} fill={color} />
      <rect x={0.7} y={0.7} width={198.6} height={124.6} rx={6.4} fill="none" stroke={edge} strokeOpacity={0.5} strokeWidth={1} />
      {/* The paper label: side box, a title in the owner's hand, ruled lines, and the stripes every blank tape had. */}
      <rect x={11} y={9} width={178} height={78} rx={4} fill={paper} />
      {[0, 1, 2].map((i) => <rect key={i} x={11} y={74.4 + i * 3.2} width={178} height={2.4} fill={accent} opacity={1 - i * 0.28} />)}
      <path d="M36 28.5H182M19 37.5H182" stroke="#1b1b1f" strokeOpacity={0.3} strokeWidth={0.5} />
      <rect x={17} y={14} width={14} height={14} rx={2} fill="none" stroke="#1b1b1f" strokeWidth={1} />
      <text x={24} y={25} textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize={10.5} fontWeight={800} fill="#1b1b1f">{side}</text>
      <g clipPath={`url(#${id}t)`} fill="#1d2b5a" fontFamily='Georgia, "Times New Roman", serif' fontStyle="italic">
        <text x={38} y={26} fontSize={11.5}>{title}</text>
        <text x={38} y={35.5} fontSize={6.2} opacity={0.75}>{note}</text>
      </g>
      <text x={182} y={35.5} textAnchor="end" fontFamily="system-ui, sans-serif" fontSize={6} fontWeight={700} fill="#1b1b1f" opacity={0.6}>C60</text>
      {/* The window: both reels behind smoked plastic. */}
      <rect x={46} y={41} width={108} height={32} rx={16} fill="#101012" />
      <g clipPath={`url(#${id}w)`}>{reel(72, left)}{reel(128, right)}</g>
      <rect x={46} y={41} width={108} height={32} rx={16} fill="none" stroke="#000" strokeOpacity={0.55} strokeWidth={1.4} />
      <path d="M58 44.5H142" stroke="#fff" strokeOpacity={0.14} strokeWidth={1} strokeLinecap="round" />
      {/* The raised foot with the holes the deck's pins and head come through. */}
      <path d="M38 126 46 93H154L162 126Z" fill={pit} stroke={edge} strokeOpacity={0.35} strokeWidth={0.8} />
      {[66, 134].map((x) => <circle key={x} cx={x} cy={110} r={3.6} fill="#08080a" />)}
      {[84, 116].map((x) => <circle key={x} cx={x} cy={116} r={2.1} fill="#08080a" />)}
      <rect x={92} y={119} width={16} height={7} rx={1} fill="#08080a" />
      {[[8, 8], [192, 8], [8, 118], [192, 118], [100, 100]].map(([x, y]) => (
        <g key={`${x}-${y}`}><circle cx={x} cy={y} r={2.6} fill={edge} opacity={0.75} /><path d={`M${x - 1.6} ${y - 1}l3.2 2`} stroke="#000" strokeOpacity={0.6} strokeWidth={0.8} /></g>
      ))}
    </svg>
  )
}
