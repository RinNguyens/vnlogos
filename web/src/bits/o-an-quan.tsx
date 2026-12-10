// OAnQuan: the ô ăn quan board chalked on the yard, ten squares and two rounded ends with pebbles in them. Click a square and its pebbles are sown one by one around the board.
// From vnlogos Studio (https://vnlogos.com/studio/o-an-quan/). MIT.
import { useEffect, useRef, useState, type CSSProperties } from "react"

const css = `
.vnl-o-an-quan-cell { position: absolute; box-sizing: border-box; margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; box-shadow: 0 0 0 1px var(--vnl-oaq-line); transition: background-color .2s; }
button.vnl-o-an-quan-cell { cursor: pointer; }
button.vnl-o-an-quan-cell:hover { background: color-mix(in srgb, var(--vnl-oaq-line) 9%, transparent); }
.vnl-o-an-quan-cell[data-at] { background: color-mix(in srgb, var(--vnl-oaq-line) 20%, transparent) !important; }
.vnl-o-an-quan-peb { position: absolute; aspect-ratio: 1; border-radius: 50%; transform: translate(-50%, -50%); box-shadow: 0 1px 1.5px rgb(0 0 0 / .45); animation: vnl-o-an-quan-drop .24s cubic-bezier(.3, 1.4, .5, 1) both; }
.vnl-o-an-quan-n { position: absolute; right: 7%; bottom: 4%; font: 600 10px/1 ui-monospace, monospace; opacity: .5; }
@keyframes vnl-o-an-quan-drop { from { opacity: 0; transform: translate(-50%, -130%) scale(1.5); } }
@media (prefers-reduced-motion: reduce) { .vnl-o-an-quan-peb { animation: none; } .vnl-o-an-quan-cell { transition: none; } }
`

/** The usual start: five pebbles in each square, the ends empty but for their quan. */
export const O_AN_QUAN_START = [5, 5, 5, 5, 5, 0, 5, 5, 5, 5, 5, 0]

/** Where pebble number k lies in its cell, as shares of the cell's width from its centre. The spot never moves when more arrive. */
export function pebbleSpot(cell: number, k: number) {
  const a = k * 2.39996 + cell * 1.7, r = 0.35 * Math.sqrt((k + 0.5) / (k + 3.5))
  return { x: Math.cos(a) * r, y: Math.sin(a) * r }
}

export type OAnQuanProps = {
  /** Pebbles at the start: twelve numbers going clockwise from the top left square. The 6th and the 12th are the two ends. */
  counts?: number[]
  /** Called with the new counts when a sowing ends. */
  onChange?: (counts: number[]) => void
  /** Sow clockwise (default) or the other way round. */
  clockwise?: boolean
  /** Milliseconds between two pebbles. */
  delay?: number
  /** Draw the big quan stone in each end. */
  quan?: boolean
  /** Colour of the chalk lines. Defaults to the text colour. */
  color?: string
  /** Colour of the pebbles. */
  pebble?: string
  /** The widest the board gets, in px. It shrinks with its container. */
  width?: number
  className?: string
  style?: CSSProperties
}

const U = 100 / 7

export function OAnQuan({ counts = O_AN_QUAN_START, onChange, clockwise = true, delay = 170, quan = true, color = "currentColor", pebble = "#b9b2a3", width = 420, className, style }: OAnQuanProps) {
  const [cells, setCells] = useState(() => Array.from({ length: 12 }, (_, i) => Math.max(0, Math.round(counts[i] ?? 0))))
  const [at, setAt] = useState(-1)
  const [hand, setHand] = useState(0)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const sow = (from: number) => {
    if (hand > 0 || cells[from] === 0) return
    const board = [...cells]
    let left = board[from], pos = from
    board[from] = 0
    const drop = () => { pos = (pos + (clockwise ? 1 : 11)) % 12; board[pos]++; left-- }
    const end = () => { setCells([...board]); setHand(0); setAt(-1); onChange?.([...board]) }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { while (left > 0) drop(); end(); return }
    setCells([...board]); setHand(left); setAt(from)
    const step = () => {
      drop()
      if (left === 0) { setCells([...board]); setAt(pos); timer.current = window.setTimeout(end, delay * 1.6); return }
      setCells([...board]); setHand(left); setAt(pos)
      timer.current = window.setTimeout(step, delay)
    }
    timer.current = window.setTimeout(step, delay)
  }

  const stone = (cell: number, k: number, tall: boolean, cx: number, cy: number) => {
    const p = pebbleSpot(cell, k)
    // A few shades of the same stone, so a pile does not read as one blob.
    const tone = `color-mix(in srgb, ${pebble} ${100 - ((k * 7 + cell * 3) % 4) * 9}%, #3a3530)`
    return <span key={k} aria-hidden="true" className="vnl-o-an-quan-peb" style={{ left: `${cx + p.x * 100}%`, top: `${cy + p.y * (tall ? 50 : 100)}%`, width: "17%", background: `radial-gradient(circle at 35% 30%, rgb(255 255 255 / .55), transparent 55%), ${tone}` }} />
  }

  return (
    <div className={className} role="group" aria-label="Ô ăn quan" style={{ "--vnl-oaq-line": color, position: "relative", width: "calc(100% - 2px)", maxWidth: width, aspectRatio: "7 / 2", margin: 1, ...style } as CSSProperties}>
      <style href="vnl-o-an-quan" precedence="default">{css}</style>
      {cells.map((n, i) => {
        const data = { "data-at": at === i ? "" : undefined }
        if (i % 6 === 5) {
          const right = i === 5
          return (
            <div key={i} {...data} role="img" aria-label={`Ô quan, ${n} dân`} className="vnl-o-an-quan-cell"
              style={{ left: right ? `${6 * U}%` : 0, top: 0, width: `${U}%`, height: "100%", borderRadius: right ? "0 100% 100% 0 / 0 50% 50% 0" : "100% 0 0 100% / 50% 0 0 50%" }}>
              {quan && <span aria-hidden="true" style={{ position: "absolute", left: right ? "40%" : "60%", top: "33%", width: "40%", aspectRatio: "1.25", borderRadius: "50%", transform: "translate(-50%, -50%) rotate(-18deg)", background: `radial-gradient(circle at 35% 28%, rgb(255 255 255 / .5), transparent 60%), color-mix(in srgb, ${pebble} 62%, #3a3530)`, boxShadow: "0 1.5px 2px rgb(0 0 0 / .5)" }} />}
              {Array.from({ length: n }, (_, k) => stone(i, k, true, right ? 42 : 58, quan ? 64 : 50))}
              {n > 0 && <span aria-hidden="true" className="vnl-o-an-quan-n" style={right ? { right: "30%" } : { right: "auto", left: "30%" }}>{n}</span>}
            </div>
          )
        }
        const col = i < 5 ? i : 10 - i
        return (
          <button key={i} {...data} type="button" aria-label={`Ô dân, ${n} quân`} aria-disabled={hand > 0 || n === 0} onClick={() => sow(i)} className="vnl-o-an-quan-cell"
            style={{ left: `${(col + 1) * U}%`, top: i < 5 ? 0 : "50%", width: `${U}%`, height: "50%" }}>
            {Array.from({ length: n }, (_, k) => stone(i, k, false, 50, 50))}
            {n > 0 && <span aria-hidden="true" className="vnl-o-an-quan-n">{n}</span>}
          </button>
        )
      })}
      {/* What is still in the hand, for screen readers. */}
      <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{hand > 0 ? `Còn ${hand} quân trên tay` : ""}</span>
    </div>
  )
}
