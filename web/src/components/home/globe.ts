// The globe of the "countries" section: world-atlas 110m (Natural Earth) on d3-geo, drawn on one
// canvas. It is a globe that turns by itself and follows a drag, and it unrolls into a flat map and
// back (the idea is bklit's globe chart: https://bklit.com/docs/components/globe-chart). A country is
// filled by its shade, 1 to 10. No React here: the page (countries-map.tsx) hands in the canvas.
import { geoCentroid, geoClipAntimeridian, geoClipCircle, geoEqualEarthRaw, geoGraticule10, geoOrthographicRaw, geoPath, geoProjection, type GeoProjection } from "d3-geo"
import { feature } from "topojson-client"
import type { FeatureCollection, Geometry } from "geojson"
import type { GeometryCollection, Topology } from "topojson-specification"
import atlas from "world-atlas/countries-110m.json"
import { A2, SMALL } from "@/components/stats/world"

export type Ink = {
  sea: string; line: string; none: string; edge: string
  /** The fill of shade 1 and of shade 10; the rest lie between. */
  low: [number, number, number]; high: [number, number, number]
  mark: string
}
export type Picked = { code: string; x: number; y: number } | null
export type Globe = { view: (flat: boolean) => void; focus: (code: string | null) => void; ink: (c: Ink) => void; play: (on: boolean) => void; stop: () => void }

const RAD = Math.PI / 180
/** Degrees a second, when nobody touches it. */
const SPIN = 7
/** Where it starts: Vietnam a little under the middle. */
const START: [number, number] = [-100, -14]
// Vietnam's two archipelagos, which the 110m atlas leaves out.
const ISLES: [number, number][] = [[112, 16.5], [114.2, 9.6]]

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
export const shadeOf = (s: number, c: Pick<Ink, "low" | "high">) => {
  const t = ((s - 1) / 9) ** 0.85
  return `rgb(${c.low.map((v, i) => Math.round(v + (c.high[i] - v) * t)).join(" ")})`
}

/** The globe (t = 0), the flat map (t = 1) and every state between: both projections' points, blended. */
function blend(t: number): GeoProjection {
  const raw = (l: number, f: number): [number, number] => {
    const a = geoOrthographicRaw(l, f), b = geoEqualEarthRaw(l, f)
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  }
  const p = geoProjection(raw).precision(0.5)
  if (t <= 0) return p.clipAngle(90)
  if (t >= 1) return p
  // On the way, the far side comes round from the rim: a circle that opens from 90° to 180°.
  const circle = geoClipCircle((90 + 89.9 * t) * RAD)
  return p.preclip((s) => circle(geoClipAntimeridian(s)))
}

export function startGlobe(canvas: HTMLCanvasElement, o: { shades: Map<string, number>; ink: Ink; still: boolean; flat?: boolean; onPick: (p: Picked) => void }): Globe {
  const topo = atlas as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>
  const all = (feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>).features.filter((f) => f.id !== "010")
  const lands = all.map((f) => ({ f, code: f.properties.name === "Kosovo" ? "XK" : A2.get(String(f.id)) }))
  // The middle of a country is the middle of its largest piece (France is in Europe).
  const middle = new Map<string, [number, number]>()
  for (const { f, code } of lands) {
    if (!code) continue
    const g = f.geometry
    const main = g.type === "MultiPolygon" ? g.coordinates.reduce((a, b) => (span(b) > span(a) ? b : a)) : null
    middle.set(code, geoCentroid(main ? ({ type: "Polygon", coordinates: main }) : f))
  }
  const dots = Object.entries(SMALL).filter(([k]) => o.shades.has(k))
  for (const [k, ll] of dots) middle.set(k, ll)

  const ctx = canvas.getContext("2d")!
  const grid = geoGraticule10()
  const mix = { t: o.flat ? 1 : 0 }
  let ink = o.ink, W = 0, H = 0, raf = 0, last = 0, on = false, held = false, over = false, dead = false
  let rot: [number, number] = [...START]
  let turn: { from: [number, number]; to: [number, number]; t0: number } | null = null
  let fold: { from: number; to: number; t0: number } | null = null
  let picked: string | null = null, asked = false, speed = 0
  let shapes: { code?: string; path: Path2D }[] = []

  const size = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1)
    W = canvas.clientWidth || r.width; H = canvas.clientHeight || r.height
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d)
    ctx.setTransform(d, 0, 0, d, 0, 0)
    draw()
  }

  /** On a phone the whole flat map would be a thin strip: it is drawn larger and pulled sideways, round and round. */
  const tall = () => W < H * 1.3

  function draw() {
    if (!W || !H) return
    const t = mix.t
    const p = blend(t)
    const globe = Math.min(W, H) / 2 - 6, whole = Math.min((W - 16) / 5.41, (H - 16) / 2.63), flat = tall() ? Math.min(whole * 1.8, (H * 0.75) / 2.63) : whole
    p.scale(globe + (flat - globe) * t).translate([W / 2, H / 2]).rotate([tall() ? rot[0] : rot[0] * (1 - t) - 11 * t, rot[1] * (1 - t)])
    const path = geoPath(p, ctx)
    ctx.clearRect(0, 0, W, H)
    if (t < 1) {
      ctx.globalAlpha = 1 - t
      ctx.beginPath(); ctx.arc(W / 2, H / 2, p.scale(), 0, 7); ctx.fillStyle = ink.sea; ctx.fill()
      ctx.globalAlpha = 1
    }
    ctx.beginPath(); path(grid); ctx.strokeStyle = ink.line; ctx.lineWidth = 0.6; ctx.stroke()
    shapes = []
    ctx.lineJoin = "round"
    let top: Path2D | null = null
    for (const { f, code } of lands) {
      const d = new Path2D()
      geoPath(p, d as unknown as CanvasRenderingContext2D)(f)
      const s = code ? o.shades.get(code) : undefined
      ctx.fillStyle = s ? shadeOf(s, ink) : ink.none
      ctx.fill(d); ctx.strokeStyle = ink.edge; ctx.lineWidth = 0.7; ctx.stroke(d)
      if (s) shapes.push({ code, path: d })
      if (code && code === picked) top = d
    }
    if (top) { ctx.strokeStyle = ink.mark; ctx.lineWidth = 1.6; ctx.stroke(top) }
    const seen = (ll: [number, number]) => (t >= 1 || far(ll, p.rotate()) < 90 + 89 * t ? p(ll) : null)
    for (const [k, ll] of dots) {
      const q = seen(ll); if (!q) continue
      const r = 3.2, d = new Path2D(); d.arc(q[0], q[1], r, 0, 7)
      ctx.fillStyle = shadeOf(o.shades.get(k)!, ink); ctx.fill(d); ctx.strokeStyle = k === picked ? ink.mark : ink.edge; ctx.lineWidth = 1.2; ctx.stroke(d)
      const hit = new Path2D(); hit.arc(q[0], q[1], 7, 0, 7); shapes.push({ code: k, path: hit })
    }
    if (o.shades.has("VN")) for (const ll of ISLES) {
      const q = seen(ll); if (!q) continue
      ctx.fillStyle = shadeOf(o.shades.get("VN")!, ink)
      for (const [dx, dy] of [[-2.2, 0.6], [0.6, -1.6], [2.2, 1.4]]) { ctx.beginPath(); ctx.arc(q[0] + dx, q[1] + dy, 0.95, 0, 7); ctx.fill() }
    }
    const m = picked ? middle.get(picked) : null, q = m ? seen(m) : null
    if (q) {
      ctx.beginPath(); ctx.arc(q[0], q[1], 4.2, 0, 7); ctx.fillStyle = ink.mark; ctx.fill(); ctx.strokeStyle = ink.edge; ctx.lineWidth = 2; ctx.stroke()
    }
    o.onPick(q && picked ? { code: picked, x: q[0], y: q[1] } : null)
  }

  const step = (now: number) => {
    raf = 0
    if (dead || !on) return
    const dt = Math.min(60, now - (last || now)) / 1000
    last = now
    let go = false
    if (fold) {
      const k = Math.min(1, (now - fold.t0) / 1400)
      mix.t = fold.from + (fold.to - fold.from) * ease(k); go = true
      if (k >= 1) fold = null
    }
    if (turn) {
      const k = Math.min(1, (now - turn.t0) / 900), e = ease(k)
      rot = [turn.from[0] + (turn.to[0] - turn.from[0]) * e, turn.from[1] + (turn.to[1] - turn.from[1]) * e]; go = true
      if (k >= 1) turn = null
    } else if (!held && Math.abs(speed) > 2) { rot[0] += speed * dt; speed *= 0.94; go = true }
    else if (!held && !over && !asked && !o.still && mix.t < 1) { speed = 0; rot[0] += SPIN * dt; rot[1] += (START[1] - rot[1]) * Math.min(1, dt); go = true }
    if (go) draw()
    if (go || held || over) wake()
  }
  const wake = () => { if (!raf && on && !dead) raf = requestAnimationFrame(step) }
  const kick = () => { last = 0; wake() }

  const spot = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)] as const }
  const under = (e: PointerEvent) => {
    const [x, y] = spot(e), d = ctx.getTransform().a
    // The small territories are drawn last and win over the country behind them.
    for (let i = shapes.length - 1; i >= 0; i--) if (ctx.isPointInPath(shapes[i].path, x * d, y * d)) return shapes[i].code ?? null
    return null
  }
  let from: { x: number; y: number; rot: [number, number]; far: boolean; at: number; lx: number } | null = null
  const down = (e: PointerEvent) => {
    if (e.button) return
    from = { x: e.clientX, y: e.clientY, rot: [...rot], far: false, at: e.timeStamp, lx: e.clientX }
    speed = 0
  }
  const move = (e: PointerEvent) => {
    if (from && (mix.t < 0.01 || (mix.t > 0.99 && tall()))) {
      const dx = e.clientX - from.x, dy = e.clientY - from.y
      if (!from.far && Math.hypot(dx, dy) > 4) { from.far = true; held = true; turn = null; canvas.setPointerCapture(e.pointerId); canvas.dataset.grab = "" }
      if (from.far) {
        const k = mix.t < 0.5 ? 57.3 / (Math.min(W, H) / 2) : 57.3 / 85
        rot = [from.rot[0] + dx * k, Math.max(-60, Math.min(60, from.rot[1] - dy * k))]
        const ms = e.timeStamp - from.at
        if (ms > 0) speed = Math.max(-240, Math.min(240, ((e.clientX - from.lx) * k * 1000) / ms))
        from.at = e.timeStamp; from.lx = e.clientX
        draw(); return
      }
    }
    if (e.pointerType !== "mouse") return
    over = true
    const c = under(e)
    canvas.style.cursor = c ? "pointer" : ""
    if (c && c !== picked) { picked = c; asked = false; draw() }
  }
  const up = (e: PointerEvent) => {
    const tap = from && !from.far
    if (from && e.timeStamp - from.at > 80) speed = 0
    from = null; held = false; delete canvas.dataset.grab
    if (tap) { const c = under(e); if (c) { picked = c; draw() } }
    kick()
  }
  const leave = () => { over = false; canvas.style.cursor = ""; kick() }
  canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move)
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up); canvas.addEventListener("pointerleave", leave)
  const ro = new ResizeObserver(size); ro.observe(canvas)
  picked = o.shades.has("VN") ? "VN" : [...o.shades.keys()][0] ?? null

  return {
    view(flat) {
      const to = flat ? 1 : 0
      if (o.still || !on) { mix.t = to; draw(); return }
      rot[0] = (((rot[0] % 360) + 540) % 360) - 180
      fold = { from: mix.t, to, t0: performance.now() }; kick()
    },
    focus(code) {
      asked = code !== null
      if (!code) { kick(); return }
      picked = code; speed = 0
      const m = middle.get(code)
      if (m) {
        // The short way round.
        const to: [number, number] = [rot[0] + ((((-m[0] - rot[0]) % 360) + 540) % 360) - 180, Math.max(-50, Math.min(50, -m[1] * 0.8))]
        if (o.still || !on) rot = to
        else turn = { from: [...rot], to, t0: performance.now() }
      }
      draw(); kick()
    },
    ink(c) { ink = c; draw() },
    play(v) { on = v; if (v) kick(); else { cancelAnimationFrame(raf); raf = 0 } },
    stop() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect()
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up); canvas.removeEventListener("pointerleave", leave)
    },
  }
}

/** How big a polygon is, roughly: the box of its outer ring in degrees. Only used to compare a country's own pieces. */
function span(poly: number[][][]) {
  let a = 180, b = -180, c = 90, d = -90
  for (const [x, y] of poly[0]) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y) }
  return (b - a) * (d - c)
}
/** Degrees between a place and the middle of the view. */
function far([x, y]: [number, number], r: [number, number, number]) {
  const a = y * RAD, b = -r[1] * RAD, d = (x + r[0]) * RAD
  return Math.acos(Math.max(-1, Math.min(1, Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(d)))) / RAD
}
