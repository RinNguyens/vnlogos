// MatNa: a hát bội face. A symmetric painted opera face generated from a seed, in the role colours: red for the loyal, white for the cunning, black for the upright. An avatar.
// From vnlogos Studio (https://vnlogos.com/studio/mat-na/). MIT.
import { useId, type CSSProperties } from "react"

// A small seeded generator (mulberry32): the same seed always paints the same face.
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

/** Turn a name or an email into a seed. */
export const hashSeed = (text: string) => {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

export type MatNaCharacter = "loyal" | "cunning" | "upright"
const ROLES: MatNaCharacter[] = ["loyal", "cunning", "upright"]
const INK = "#161210", CREAM = "#f3ecdd", RED = "#c4281c", GOLD = "#f2c462"
// base: the ground of the face. mark: brows and eye patches. accent: the sign on the forehead.
const PAINT = {
  loyal: { base: RED, mark: INK, accent: CREAM, lips: "#6e100b", name: "vai trung, mặt đỏ" },
  cunning: { base: CREAM, mark: INK, accent: RED, lips: RED, name: "vai gian, mặt trắng" },
  upright: { base: "#1f1b1a", mark: CREAM, accent: RED, lips: RED, name: "vai cương trực, mặt đen" },
}
const FACE = "M50 12C74 12 84 31 83 51C82 72 68 90 50 92C32 90 18 72 17 51C16 31 26 12 50 12Z"
const FOREHEAD = ["M50 45C46 41 49 38 50 32.5C51 38 54 41 50 45Z", "M50 35.7a2.8 2.8 0 1 0 .01 0Z", "M45 35.5Q50 43 55 35.5Q50 39.5 45 35.5Z", ""]
const CHEEK = ["", "M68 61c5-4 10 0 8 4.5c-1.8 3.8-7 2.8-5.6-1", "M61 60Q71 61 79 55M61 65.5Q71 68.5 77 63", "M57 58Q63.5 64 60 73.5"]

export type MatNaProps = {
  /** A number, or any text (a name, an email): the same seed always gives the same face. */
  seed?: number | string
  /** The role. Leave it out and the seed chooses. */
  character?: MatNaCharacter
  /** Width and height in px. */
  size?: number
  /** Colour of a round ground behind the face. Leave it out for none. */
  ground?: string
  /** What a screen reader says. Defaults to the name of the role. */
  label?: string
  className?: string
  style?: CSSProperties
}

export function MatNa({ seed = 1, character, size = 96, ground, label, className, style }: MatNaProps) {
  const id = `vnl-mat-na-${useId().replace(/[^a-z0-9]/gi, "")}`
  const rand = rng(typeof seed === "string" ? hashSeed(seed) : seed)
  const pick = (n: number) => Math.floor(rand() * n)
  const role = character ?? ROLES[pick(3)]
  const p = PAINT[role]
  // Everything a painter would vary from one character to the next.
  const lift = rand() * 6, weight = 3.2 + rand() * 2.6, brow = pick(3), sweep = rand() * 7
  const forehead = pick(4), cheek = pick(4), beard = pick(3), grey = rand() < 0.2
  const hair = grey ? "#e6e0d4" : INK
  const eye = p.mark === INK ? "#fff" : INK, pupil = p.mark === INK ? INK : "#fff"
  // One side of the face; the other is its mirror image, as the paint always is.
  const half = (
    <>
      <path fill={p.mark} d={`M55 48.5C60 43 70 42 82.5 ${36 - sweep}C80 ${46 - sweep * 0.3} 72 54 62 54.5C58 54.5 55.5 52 55 48.5Z`} />
      <path fill={eye} d="M58.5 49Q64.5 44.6 72 46.2Q66 51.8 58.5 49Z" />
      <circle cx={65.2} cy={47.9} r={1.9} fill={pupil} />
      <path fill={p.mark} d={`M53 ${40 - weight / 2}C62 ${36 - lift} 72 ${33 - lift} 84 ${25 - lift * 1.6}C74 ${36 - lift + weight * 0.5} 63 ${40 - lift * 0.4 + weight * 0.6} 53 ${40 + weight / 2}Z`} />
      {brow === 1 && <path fill={p.mark} d={`M61 ${37.5 - lift * 0.5}l2.5-7 2 6ZM68.5 ${35 - lift * 0.8}l3.5-7 1 6.5Z`} />}
      {brow === 2 && <circle cx={54} cy={40} r={weight * 0.62} fill={p.mark} />}
      {cheek > 0 && <path d={CHEEK[cheek]} fill="none" stroke={role === "cunning" ? "#8d857a" : p.mark} strokeWidth={1.8} strokeLinecap="round" />}
      {beard === 1 && <path fill={hair} stroke={p.base} strokeWidth={0.5} d="M50.5 66.3Q60 62.5 71 71.5Q60 68.5 50.5 68.9Z" />}
    </>
  )
  return (
    <svg role="img" aria-label={label ?? `Mặt nạ hát bội: ${p.name}`} className={className} viewBox="-4 0 108 108" width={size} height={size} style={{ display: "block", ...style }}>
      <clipPath id={id}><path d={FACE} /></clipPath>
      {ground !== undefined && <circle cx={50} cy={54} r={54} fill={ground} />}
      <path d={FACE} fill={p.base} />
      <g clipPath={`url(#${id})`}>
        {/* A lighter jaw on the white face, the way the powder is laid on thicker there. */}
        {role === "cunning" && <path d="M17 60Q50 78 83 60V95H17Z" fill="#fff" opacity={0.5} />}
        {half}
        <g transform="translate(100 0) scale(-1 1)">{half}</g>
        {forehead < 3
          ? <path d={FOREHEAD[forehead]} fill={p.accent} />
          : <path d="M50 33.5V44M46.6 36.5V43M53.4 36.5V43" stroke={p.accent} strokeWidth={1.7} strokeLinecap="round" />}
        <path d="M50 46V56M46.3 58.5Q50 62 53.7 58.5" fill="none" stroke={p.mark} strokeWidth={1.3} strokeLinecap="round" opacity={0.8} />
        <path d="M43.5 69.8Q47 67 50 68.7Q53 67 56.5 69.8Q50 75.5 43.5 69.8Z" fill={p.lips} stroke={INK} strokeWidth={0.5} />
      </g>
      <path d={FACE} fill="none" stroke={p.mark} strokeOpacity={0.45} strokeWidth={0.9} />
      {/* The long beard hangs from the lip, past the chin and off the face. */}
      {beard === 2 && (
        <g>
          <path d="M39.5 71.5Q50 66.5 60.5 71.5L57 102Q50 108 43 102Z" fill={hair} stroke={grey ? "#8d857a" : "#6b625a"} strokeWidth={0.6} />
          <path d="M46 75V101M50 74V104M54 75V101" stroke={grey ? INK : "#fff"} strokeOpacity={0.28} strokeWidth={0.7} fill="none" />
        </g>
      )}
      {/* The cap with its gold band and the jewel over the brow. */}
      <path d="M17.5 40C14 3 86 3 82.5 40C74 24 26 24 17.5 40Z" fill={INK} />
      <path d="M17.5 40C26 24 74 24 82.5 40" fill="none" stroke={GOLD} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={50} cy={17.5} r={4.2} fill={RED} stroke={GOLD} strokeWidth={1.5} />
      <path d="M33 16.5Q50 4 67 16.5" fill="none" stroke={GOLD} strokeWidth={1} strokeDasharray="1 3.2" strokeLinecap="round" />
    </svg>
  )
}
