// The pit of the closing call: small logos fall into a box and pile up. Each is a disc that feels
// gravity, the two walls, the floor and the other discs. One requestAnimationFrame loop moves them
// and writes a transform on each logo; it stops as soon as everything is at rest (or after seven
// seconds), and whenever the pit leaves the screen. React only knows which logos are in the pit.
// Under reduced motion nothing moves: a drop is worked out to its resting place and drawn there.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { reducedMotion } from "./section"

type Body = { x: number; y: number; vx: number; vy: number; tilt: number; spin: number }
/** A logo in the pit: its place in the pool, and a serial so a slot that is reused draws a new logo. */
export type Dropped = { p: number; k: number }

/** A logo is drawn at 24px and collides as a disc of this radius. */
const R = 13
/** Frames a drop may take to settle: seven seconds at 60 a second. */
const FRAMES = 420

const place = (b: Body) => `translate(${(b.x - 12).toFixed(1)}px,${(b.y - 12).toFixed(1)}px) rotate(${(b.tilt + b.spin).toFixed(1)}deg)`

export function usePit(pool: number) {
  const el = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<Dropped[]>([])
  const sim = useRef({ bodies: [] as Body[], items: [] as Dropped[], bag: [] as number[], next: 0, serial: 0, left: 0, raf: 0, seen: false, rained: false })

  const paint = useCallback(() => {
    const nodes = el.current?.children
    if (nodes) sim.current.bodies.forEach((b, i) => { const n = nodes[i] as HTMLElement | undefined; if (n) n.style.transform = place(b) })
  }, [])

  /** One step of the pile. Returns how fast the fastest disc still moves. */
  const tick = useCallback(() => {
    const box = el.current
    if (!box) return 0
    const W = box.clientWidth, H = box.clientHeight, B = sim.current.bodies
    for (const b of B) { b.vy += 0.42; b.vx *= 0.992; b.x += b.vx; b.y += b.vy; b.spin *= 0.95 }
    for (let pass = 0; pass < 5; pass++) {
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const p = B[i], q = B[j]
        let dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy)
        if (d >= 2 * R) continue
        // Two discs on the very same spot have no direction to part in: give them one.
        if (d < 0.01) { dx = 0.1; dy = 0.01 * (i - j); d = Math.hypot(dx, dy) }
        const nx = dx / d, ny = dy / d, o = (2 * R - d) / 2
        p.x -= nx * o; p.y -= ny * o; q.x += nx * o; q.y += ny * o
        const v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
        if (v < 0) { const m = v * 0.58; p.vx += m * nx; p.vy += m * ny; q.vx -= m * nx; q.vy -= m * ny }
      }
      for (const b of B) {
        if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx) * 0.4 }
        if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx) * 0.4 }
        if (b.y > H - R) { b.y = H - R; b.vy = b.vy > 1.4 ? -b.vy * 0.36 : 0; b.vx *= 0.9 }
      }
    }
    let fast = 0
    for (const b of B) fast = Math.max(fast, Math.abs(b.vx) + Math.abs(b.vy), Math.abs(b.spin) / 40)
    return fast
  }, [])

  const run = useCallback(() => {
    const s = sim.current
    if (reducedMotion()) { for (let k = 0; k < s.left; k++) tick(); s.left = 0; paint(); return }
    if (s.raf || !s.seen || s.left <= 0) return
    const go = () => {
      const fast = tick()
      paint()
      if (--s.left <= 0 || fast <= 0.5) s.left = 0
      s.raf = s.left > 0 && s.seen ? requestAnimationFrame(go) : 0
    }
    s.raf = requestAnimationFrame(go)
  }, [paint, tick])

  /** Lets `n` logos go, each where `make` says. Past the cap the oldest ones are replaced. */
  const drop = useCallback((n: number, make: (k: number) => Pick<Body, "x" | "y" | "vx" | "vy">) => {
    const box = el.current, s = sim.current
    if (!box || !pool) return
    // 90 on a wide screen, about 40 on a phone: three rows' worth of the floor.
    const cap = Math.min(90, Math.floor((box.clientWidth / 26) * 3))
    // Worked out here, not in a state updater: the discs live outside React and must change once.
    const out = s.items.slice()
    for (let k = 0; k < n; k++) {
      const at = s.bodies.length < cap ? s.bodies.length : s.next++ % cap
      s.bodies[at] = { tilt: Math.random() * 36 - 18, spin: Math.random() * 300 - 150, ...make(k) }
      // Logos are drawn from a shuffled bag, so none comes twice before all have come once.
      if (!s.bag.length) { s.bag = Array.from({ length: pool }, (_, i) => i); for (let i = pool - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [s.bag[i], s.bag[j]] = [s.bag[j], s.bag[i]] } }
      out[at] = { p: s.bag.pop()!, k: s.serial++ }
    }
    s.items = out
    setItems(out)
    s.left = FRAMES
  }, [pool])

  /** Three or four more, from a point: thrown up from a logo, let fall from the drum. */
  const burst = useCallback((x: number, y: number, up: boolean) => {
    drop(3 + Math.floor(Math.random() * 2), (k) => ({ x: x + (k - 1.5) * 5, y, vx: (k - 1.5) * 1.9 + Math.random() - 0.5, vy: up ? -7 - Math.random() * 3 : 1 + Math.random() }))
  }, [drop])
  const pop = useCallback((i: number) => {
    const b = sim.current.bodies[i] as Body | undefined
    if (!b) return
    b.vy = -5; b.spin = 200
    burst(b.x, b.y - 8, true)
  }, [burst])
  const seed = useCallback(() => { if (el.current) burst(el.current.clientWidth / 2, 34, false) }, [burst])

  // New logos are in the page: put them where their discs are, then let the pile move.
  useLayoutEffect(() => { paint(); run() }, [items, paint, run])

  useEffect(() => {
    const box = el.current, s = sim.current
    if (!box) return
    // The first logos fall when the pit is well on screen; after that it only moves while it is seen.
    const rain = () => {
      if (s.rained) return
      s.rained = true
      const W = box.clientWidth, n = Math.max(12, Math.min(28, Math.floor(W / 38)))
      drop(n, (k) => ({ x: 20 + ((W - 40) * (k + 0.5)) / n + Math.random() * 8 - 4, y: box.clientHeight - 190 - Math.random() * 130, vx: Math.random() * 2 - 1, vy: 0 }))
    }
    const io = new IntersectionObserver(([e]) => {
      s.seen = e.isIntersecting
      if (!s.seen) { cancelAnimationFrame(s.raf); s.raf = 0; return }
      if (e.intersectionRatio >= 0.35) rain()
      run()
    }, { threshold: [0, 0.35] })
    io.observe(box)
    // A narrower box would leave discs outside its wall: let the pile settle again.
    const ro = new ResizeObserver(() => { if (s.bodies.length) { s.left = Math.max(s.left, 120); run() } })
    ro.observe(box)
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(s.raf); s.raf = 0 }
  }, [drop, run])

  /** Where disc `i` is now, for a logo's first frame. */
  const at = (i: number) => { const b = sim.current.bodies[i] as Body | undefined; return b ? place(b) : undefined }
  return { el, items, pop, seed, at }
}
