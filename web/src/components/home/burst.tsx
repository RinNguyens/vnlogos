// What a click on "npm i vnlogos" shows: the copy icon turns into a tick while a dozen brand logos
// shoot out of it and fall (home.css, .hp-burst). It takes the place of the toast there.
import type { CSSProperties } from "react"
import { PickArt } from "./pick-art"
import type { Pick } from "./picks"

/** Each logo's flight from the icon: how far it goes sideways, how high, how much it turns, and its wait in ms. */
const FLIGHTS: [x: number, up: number, turn: number, wait: number][] = [
  [-178, 46, 158, 0], [-146, 72, 286, 48], [-118, 88, -138, 96], [-92, 64, -213, 24], [-66, 92, -249, 120], [-40, 74, -129, 72],
  [-14, 90, -231, 12], [8, 66, 137, 60], [30, 84, -143, 108], [52, 58, 135, 36], [74, 40, -177, 84], [-160, 22, -267, 132],
]

/** `room`: how far right a logo may go before it would leave the window and make the page scroll sideways. */
export function Burst({ logos, room }: { logos: Pick[]; room: number }) {
  return (
    <span className="hp-burst" aria-hidden="true">
      {logos.slice(0, FLIGHTS.length).map((p, i) => {
        const [x, up, turn, wait] = FLIGHTS[i]
        return (
          <span key={p.id} style={{ "--x": `${Math.min(x, room)}px`, "--up": `${-up}px`, "--turn": `${turn}deg`, "--wait": `${wait}ms` } as CSSProperties}>
            <span><PickArt p={p} size={28} className="size-7 rounded-[8px]" /></span>
          </span>
        )
      })}
    </span>
  )
}

/** Lucide's copy icon with a tick under it; `on` plays the change from one to the other and back. */
export function CopyTick({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="hp-tick size-4 flex-none overflow-visible" data-on={on || undefined} aria-hidden="true">
      <rect x="8" y="8" width="14" height="14" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <path pathLength={1} d="M4 12l5 5L20 6" />
    </svg>
  )
}
