// OanTuTi: oẳn tù tì, the Vietnamese rock paper scissors. Click the fist: it shakes three times to the chant and opens into búa, bao or kéo.
// From vnlogos Studio (https://vnlogos.com/studio/oan-tu-ti/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

export type OanTuTiHand = "rock" | "paper" | "scissors"
const HANDS: OanTuTiHand[] = ["rock", "paper", "scissors"]

/** Who wins: 1 if a beats b, -1 if b beats a, 0 for a draw. */
export const oanTuTi = (a: OanTuTiHand, b: OanTuTiHand) => (a === b ? 0 : (HANDS.indexOf(a) - HANDS.indexOf(b) + 3) % 3 === 1 ? 1 : -1)

const css = `
.vnl-oan-tu-ti-f { transition: transform .22s cubic-bezier(.3, 1.5, .5, 1); }
.vnl-oan-tu-ti-shake { animation: vnl-oan-tu-ti-shake .36s cubic-bezier(.4, 0, .6, 1) 3; transform-origin: 50% 100%; }
@keyframes vnl-oan-tu-ti-shake { 35% { transform: translateY(-13%) rotate(-7deg); } 70% { transform: translateY(3%) rotate(2deg); } }
@media (prefers-reduced-motion: reduce) { .vnl-oan-tu-ti-f { transition: none; } .vnl-oan-tu-ti-shake { animation: none; } }
`
// Index, middle, ring, little: where each finger starts, how long it is, and how far it fans out in an open hand.
const FINGERS = [{ x: 33, len: 40, fan: -13 }, { x: 45, len: 46, fan: -4 }, { x: 57, len: 42, fan: 5 }, { x: 68.5, len: 33, fan: 14 }]

export type OanTuTiProps = {
  /** Width in px. */
  size?: number
  /** Always throw this hand. Left out, each round is drawn at random. */
  pick?: OanTuTiHand
  /** Called with the hand when it opens. */
  onResult?: (hand: OanTuTiHand) => void
  /** Colour of the skin. */
  color?: string
  /** Colour of the cuff. */
  sleeve?: string
  /** The three beats of the chant. */
  chant?: [string, string, string]
  /** What each hand is called, in the order rock, paper, scissors. */
  names?: [string, string, string]
  /** Show the chant and the name of the hand under it. */
  caption?: boolean
  className?: string
  style?: CSSProperties
}

export function OanTuTi({ size = 120, pick, onResult, color = "#f0c9a0", sleeve = "#c8201a", chant = ["Oẳn", "tù", "tì"], names = ["Búa", "Bao", "Kéo"], caption = true, className, style }: OanTuTiProps) {
  const [hand, setHand] = useState<OanTuTiHand>("rock")
  // 0 waits for a click, 1 to 3 are the beats of the chant, 4 is the hand shown.
  const [beat, setBeat] = useState(0)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const play = () => {
    if (beat >= 1 && beat <= 3) return
    const show = () => { const h = pick ?? HANDS[Math.floor(Math.random() * 3)]; setHand(h); setBeat(4); onResult?.(h) }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show()
    setHand("rock"); setBeat(1)
    timers.current = [window.setTimeout(() => setBeat(2), 360), window.setTimeout(() => setBeat(3), 720), window.setTimeout(show, 1080)]
  }

  const out = (i: number) => hand === "paper" || (hand === "scissors" && i < 2)
  const edge = "rgb(70 30 10 / .45)"
  const word = beat === 0 ? chant.join(" ") : beat < 4 ? chant[beat - 1] : names[HANDS.indexOf(hand)]
  return (
    <button type="button" className={className} onClick={play} aria-label={`${chant.join(" ")}${beat === 4 ? `: ${names[HANDS.indexOf(hand)]}` : ""}`}
      style={{ display: "inline-grid", justifyItems: "center", gap: size * 0.04, width: size, padding: 0, border: 0, background: "none", color: "inherit", font: "inherit", cursor: "pointer", ...style }}>
      <style href="vnl-oan-tu-ti" precedence="default">{css}</style>
      <svg aria-hidden="true" viewBox="0 0 100 122" width={size} height={size * 1.22} style={{ display: "block", overflow: "visible" }}>
        <g className={beat >= 1 && beat <= 3 ? "vnl-oan-tu-ti-shake" : undefined} style={{ transformBox: "fill-box" }} stroke={edge} strokeWidth="2" strokeLinejoin="round">
          {/* Fingers are capsules that shrink to knuckles when folded; the palm is drawn over their roots. */}
          {FINGERS.map((f, i) => {
            const open = out(i), turn = hand === "scissors" ? (i === 0 ? -11 : 9) : f.fan
            return <rect key={i} className="vnl-oan-tu-ti-f" x={f.x - 5.6} y={66 - f.len} width="11.2" height={f.len} rx="5.6" fill={color}
              style={{ transformOrigin: `${f.x}px 66px`, transform: `rotate(${open ? turn : 0}deg) scaleY(${open ? 1 : 0.4})` }} />
          })}
          <rect className="vnl-oan-tu-ti-f" x="15" y="58" width="12.5" height="32" rx="6.2" fill={color}
            style={{ transformOrigin: "24px 88px", transform: hand === "paper" ? "rotate(-42deg)" : "rotate(8deg) scaleY(.72)" }} />
          <rect x="25" y="58" width="50" height="50" rx="16" fill={color} />
          <path d="M34 104H66V122H34Z" fill={sleeve} />
          {hand !== "paper" && <path d="M38.5 68v7M50.5 67v8M62 68v7" fill="none" strokeWidth="1.5" strokeLinecap="round" opacity=".7" />}
        </g>
      </svg>
      {caption && <span aria-live="polite" style={{ fontSize: Math.max(11, size * 0.13), fontWeight: 700, lineHeight: 1.2, minHeight: "1.2em", letterSpacing: ".02em" }}>{word}</span>}
    </button>
  )
}
