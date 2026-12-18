// A small flag for each language in the language menu, drawn at 3:2 on a 30×20 box with rounded
// corners and a hairline, so white fields (Japan, Korea) still read on a white menu. English is the
// Union Jack, Chinese the flag of China (simplified script), Hindi the flag of India.
import { useId } from "react"
import type { Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** A five-pointed star of radius r at (x, y), one point turned toward `rot` degrees (0 = up). */
function star(x: number, y: number, r: number, rot = 0) {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = ((rot + i * 36) * Math.PI) / 180, k = i % 2 ? r * 0.382 : r
    pts.push(`${(x + Math.sin(a) * k).toFixed(2)},${(y - Math.cos(a) * k).toFixed(2)}`)
  }
  return pts.join(" ")
}

/** The angle from (x, y) toward the big star of China's flag at (5, 5), for its four small stars. */
const toward = (x: number, y: number) => (Math.atan2(5 - x, -(5 - y)) * 180) / Math.PI

function Field({ lang }: { lang: Lang }) {
  const clip = useId()
  switch (lang) {
    case "vi":
      return <><rect width="30" height="20" fill="#DA251D" /><polygon points={star(15, 10.4, 6)} fill="#FFFF00" /></>
    case "ja":
      return <><rect width="30" height="20" fill="#fff" /><circle cx="15" cy="10" r="6" fill="#BC002D" /></>
    case "fr":
      return <><rect width="10" height="20" fill="#002654" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#CE1126" /></>
    case "zh":
      return (
        <>
          <rect width="30" height="20" fill="#EE1C25" />
          <polygon points={star(5, 5, 3)} fill="#FFFF00" />
          {([[10, 2], [12, 4], [12, 7], [10, 9]] as const).map(([x, y]) => <polygon key={x * 10 + y} points={star(x, y, 1, toward(x, y))} fill="#FFFF00" />)}
        </>
      )
    case "hi":
      // India: saffron, white and green, the navy Ashoka Chakra of 24 spokes in the white band.
      return (
        <>
          <rect width="30" height="20" fill="#fff" />
          <rect width="30" height="6.67" fill="#FF9933" />
          <rect y="13.33" width="30" height="6.67" fill="#138808" />
          <g transform="translate(15 10)" stroke="#000080" fill="none">
            <circle r="2.9" strokeWidth=".45" />
            <path d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 12, x = Math.cos(a) * 2.7, y = Math.sin(a) * 2.7; return `M${x.toFixed(2)} ${y.toFixed(2)}L${(-x).toFixed(2)} ${(-y).toFixed(2)}` }).join("")} strokeWidth=".22" />
            <circle r=".55" fill="#000080" stroke="none" />
          </g>
        </>
      )
    case "ko": {
      // The taegeuk at the centre, its line tilted like the flag's diagonal, and the four trigrams on
      // the diagonals: geon (☰) top left, gon (☷) bottom right, gam (☵) top right, ri (☲) bottom left.
      const bars = (cx: number, cy: number, rot: number, broken: boolean[]) => (
        <g transform={`translate(${cx} ${cy}) rotate(${rot})`} fill="#000">
          {broken.map((b, i) => b
            ? <g key={i}><rect x="-2.5" y={-2.2 + i * 1.6} width="2.2" height="1" /><rect x="0.3" y={-2.2 + i * 1.6} width="2.2" height="1" /></g>
            : <rect key={i} x="-2.5" y={-2.2 + i * 1.6} width="5" height="1" />)}
        </g>
      )
      return (
        <>
          <rect width="30" height="20" fill="#fff" />
          <g transform="translate(15 10) rotate(33.7)">
            <circle r="5" fill="#0047A0" />
            {/* Red above, dipping into the blue on the left; the blue rises into it on the right. */}
            <path d="M-5 0a5 5 0 0 1 10 0a2.5 2.5 0 0 0-5 0a2.5 2.5 0 0 1-5 0Z" fill="#CD2E3A" />
          </g>
          {bars(6.2, 4.2, -56.3, [false, false, false])}
          {bars(23.8, 15.8, -56.3, [true, true, true])}
          {bars(23.8, 4.2, 56.3, [true, false, true])}
          {bars(6.2, 15.8, 56.3, [false, true, false])}
        </>
      )
    }
    default:
      // The Union Jack, on the usual 60×30 drawing scaled to the box.
      return (
        <g transform="scale(0.5 0.667)">
          <clipPath id={clip}><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
          <path d="M0 0l60 30m0-30L0 30" clipPath={`url(#${clip})`} stroke="#C8102E" strokeWidth="4" />
          <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
        </g>
      )
  }
}

export function LangFlag({ lang, className }: { lang: Lang; className?: string }) {
  const round = useId()
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className={cn("h-3 w-[18px] shrink-0", className)}>
      <clipPath id={round}><rect width="30" height="20" rx="3" /></clipPath>
      <g clipPath={`url(#${round})`}><Field lang={lang} /></g>
      <rect x=".5" y=".5" width="29" height="19" rx="2.6" fill="none" stroke="currentColor" strokeOpacity=".18" />
    </svg>
  )
}
