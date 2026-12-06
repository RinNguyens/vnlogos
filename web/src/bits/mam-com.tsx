// MamCom: the round family tray. The dishes sit as bowls around an aluminium tray; drag it and it turns with inertia, then settles so one bowl is at the front. That bowl is the selected one.
// From vnlogos Studio (https://vnlogos.com/studio/mam-com/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react"

export type MamComItem = { label: string; color: string }

/** A weekday dinner. */
export const MAM_COM: MamComItem[] = [
  { label: "Canh chua", color: "#d9a03a" },
  { label: "Cá kho tộ", color: "#6a3a1d" },
  { label: "Rau muống luộc", color: "#4c8a37" },
  { label: "Trứng chiên", color: "#ecc54b" },
  { label: "Cà pháo", color: "#e6dfc0" },
  { label: "Nước mắm", color: "#a4551c" },
]

const mod = (i: number, n: number) => ((i % n) + n) % n
// Where bowl i sits when the tray is turned by rot. Angle 0 is the front, nearest the person eating, and the bowl grows as it gets there.
function seat(rot: number, i: number, n: number, r: number) {
  const a = rot + (i / n) * Math.PI * 2, k = ((1 + Math.cos(a)) / 2) ** 3
  return `translate(calc(-50% + ${(r * Math.sin(a)).toFixed(1)}px), calc(-50% + ${(r * Math.cos(a)).toFixed(1)}px)) scale(${(0.84 + 0.3 * k).toFixed(3)})`
}

export type MamComProps = {
  /** The dishes. Three to eight read best. */
  items?: MamComItem[]
  /** Index of the bowl at the front. Set it to turn the tray from outside. */
  value?: number
  /** The bowl at the front to begin with. */
  defaultValue?: number
  /** Called when the tray settles on another bowl. */
  onChange?: (index: number, item: MamComItem) => void
  /** Diameter of the tray in px. */
  size?: number
  /** Colour of the line around each bowl's rim. */
  rim?: string
  /** What a screen reader calls the tray. */
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export function MamCom({ items = MAM_COM, value, defaultValue = 0, onChange, size = 260, rim = "#2d5da6", ariaLabel = "Mâm cơm", className, style }: MamComProps) {
  const n = Math.max(1, items.length), step = (Math.PI * 2) / n, r = size * 0.3
  const [sel, setSel] = useState(mod(value ?? defaultValue, n))
  // React only writes the first position; after that the turning is done straight on the DOM.
  const [rot0] = useState(-sel * step)
  const root = useRef<HTMLDivElement>(null)
  const live = useRef({ rot: rot0, v: 0, raf: 0, target: null as number | null, moved: false, told: sel, stop: () => {} })
  const api = useRef({ wake: () => {}, draw: () => {} })

  useEffect(() => {
    const el = root.current, L = live.current
    if (!el) return
    const bowls = [...el.querySelectorAll<HTMLElement>("[data-bowl]")]
    const draw = () => {
      bowls.forEach((b, i) => { b.style.transform = seat(L.rot, i, n, r); b.style.zIndex = String(Math.round(10 + 10 * Math.cos(L.rot + i * step))) })
      setSel(mod(Math.round(-L.rot / step), n))
    }
    const settle = () => {
      const front = mod(Math.round(-L.rot / step), n)
      if (front !== L.told) { L.told = front; onChange?.(front, items[front]) }
    }
    const wake = () => {
      cancelAnimationFrame(L.raf)
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { L.rot = L.target ?? Math.round(L.rot / step) * step; L.target = null; L.v = 0; draw(); settle(); return }
      let last = performance.now()
      const tick = (now: number) => {
        const dt = Math.min(40, now - last); last = now
        if (L.target === null && Math.abs(L.v) > 0.0005) { L.rot += L.v * dt; L.v *= 0.996 ** dt }
        else {
          // Coasting is over: ease onto the nearest bowl, or onto the one that was asked for.
          L.target ??= Math.round(L.rot / step) * step
          const d = L.target - L.rot
          if (Math.abs(d) < 0.003) { L.rot = L.target; L.target = null; L.v = 0; draw(); settle(); return }
          L.rot += d * (1 - 0.86 ** (dt / 16))
        }
        draw()
        L.raf = requestAnimationFrame(tick)
      }
      L.raf = requestAnimationFrame(tick)
    }
    api.current = { wake, draw }
    draw()
    return () => { cancelAnimationFrame(L.raf); L.stop() }
  }, [n, step, r, items, onChange])

  // Turn the short way round to bowl i.
  const turnTo = (i: number) => {
    const L = live.current, want = -mod(i, n) * step
    L.target = want + Math.round((L.rot - want) / (Math.PI * 2)) * Math.PI * 2
    L.v = 0
    api.current.wake()
  }
  const turn = useRef(turnTo)
  useEffect(() => { turn.current = turnTo })
  useEffect(() => { if (value !== undefined) turn.current(value) }, [value])

  const grab = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = root.current, L = live.current
    if (!el || e.button !== 0) return
    const box = el.getBoundingClientRect(), cx = box.left + box.width / 2, cy = box.top + size / 2
    let a = Math.atan2(e.clientY - cy, e.clientX - cx), t = performance.now(), turned = 0
    L.stop(); cancelAnimationFrame(L.raf); L.v = 0; L.target = null; L.moved = false
    const move = (ev: PointerEvent) => {
      const b = Math.atan2(ev.clientY - cy, ev.clientX - cx), now = performance.now()
      const d = Math.atan2(Math.sin(b - a), Math.cos(b - a))
      a = b; turned += Math.abs(d)
      if (turned > 0.04) L.moved = true
      // On screen a bowl at angle x sits at 90° − x, so the tray turns against the pointer's angle.
      L.rot -= d
      L.v = 0.6 * L.v + 0.4 * (-d / Math.max(1, now - t)); t = now
      api.current.draw()
    }
    const up = () => {
      L.stop()
      // A pointer that stopped before letting go throws nothing.
      if (performance.now() - t > 90) L.v = 0
      if (L.moved) api.current.wake()
    }
    L.stop = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); L.stop = () => {} }
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up)
  }
  const keys = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0
    if (!d) return
    e.preventDefault(); turnTo(sel + d)
  }

  const bowl = size * 0.25
  return (
    <div ref={root} role="group" aria-label={ariaLabel} className={className} onPointerDown={grab} onKeyDown={keys}
      style={{ position: "relative", width: size, height: size + size * 0.06, touchAction: "none", userSelect: "none", cursor: "grab", fontFamily: "system-ui, sans-serif", ...style }}>
      <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: size, height: size, borderRadius: "50%", background: "radial-gradient(circle at 34% 28%, #f4f5f6, #c9cdd1 52%, #a2a7ad)", boxShadow: `inset 0 0 0 ${size * 0.028}px #d9dcdf, inset 0 0 0 ${size * 0.034}px rgb(0 0 0 / .14), inset 0 ${size * 0.03}px ${size * 0.06}px rgb(0 0 0 / .22), 0 ${size * 0.05}px ${size * 0.08}px ${-size * 0.04}px rgb(0 0 0 / .55)` }}>
        <span style={{ position: "absolute", inset: "33%", borderRadius: "50%", boxShadow: "inset 0 1px 1px rgb(0 0 0 / .18), 0 1px 0 rgb(255 255 255 / .6)" }} />
      </div>
      <div aria-live="polite" style={{ position: "absolute", left: "33%", right: "33%", top: size * 0.5, transform: "translateY(-50%)", textAlign: "center", color: "#33373b", fontSize: Math.max(9, size * 0.052), fontWeight: 700, lineHeight: 1.15, pointerEvents: "none" }}>{items[sel]?.label}</div>
      {items.map((it, i) => (
        <button key={i} type="button" data-bowl="" aria-label={it.label} aria-pressed={i === sel} onClick={() => { if (!live.current.moved) turnTo(i) }}
          style={{ position: "absolute", left: "50%", top: size / 2, width: bowl, height: bowl, padding: 0, border: 0, borderRadius: "50%", cursor: "inherit", transform: seat(rot0, i, n, r), background: "radial-gradient(circle at 34% 28%, #fff, #e8e4da)", boxShadow: `inset 0 0 0 ${bowl * 0.045}px #fff, inset 0 0 0 ${bowl * 0.075}px ${rim}, 0 ${bowl * 0.08}px ${bowl * 0.14}px rgb(0 0 0 / .32)${i === sel ? `, 0 0 0 ${bowl * 0.05}px rgb(255 255 255 / .85)` : ""}` }}>
          <span aria-hidden="true" style={{ position: "absolute", inset: "17%", borderRadius: "50%", background: `radial-gradient(circle at 38% 32%, color-mix(in srgb, ${it.color} 72%, #fff), ${it.color} 58%, color-mix(in srgb, ${it.color} 74%, #000))`, boxShadow: "inset 0 1px 3px rgb(0 0 0 / .35)" }} />
        </button>
      ))}
      {/* The notch marks the seat the front bowl faces. */}
      <span aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: 0, width: 0, height: 0, marginLeft: -size * 0.025, borderLeft: `${size * 0.025}px solid transparent`, borderRight: `${size * 0.025}px solid transparent`, borderBottom: `${size * 0.035}px solid currentColor`, opacity: 0.7 }} />
    </div>
  )
}
