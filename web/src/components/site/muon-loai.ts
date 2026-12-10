// Footer on the Di sản pages: Muôn loài in dots, from forest to sea, in place of Ninh Bình and in
// its frame (.nb): one canvas, a point world seen from a slowly swaying camera that can be dragged round. On the land
// the elephant swings its trunk, the buffalo grazes, the tiger flicks its tail, the cobra sways, the egret
// pecks, and in a tree the douc swings its tail while a bulbul looks about; overhead a sarus crane rows
// across on slow wingbeats and a swallow darts and swoops; past the shore the sea
// ripples and under it the whale, dolphin, shark, manta, turtle, tuna, squid, carp and the rest swim,
// leap, flap, jet, pulse and scuttle, each the way that animal does. Each animal is one of the stippled plates, thinned to a
// few thousand dots (scripts/art-muon-loai.mjs → /art/muon-loai/dan.svg) and drawn as a flat sprite
// that always faces the camera. It only animates while it is on screen. Returns a cleanup function.

export type Names = Record<string, string>

type Group = { ink: string; lit: string; k: number; part: string; u: Float32Array; v: Float32Array; ph: Float32Array; pw: Float32Array[] }
type Plate = { w: number; h: number; groups: Group[] }
// How an animal moves as a whole. face: which way the head points on its plate (-1 left, 1 right, 0 none).
type Mover = "still" | "breathe" | "swim" | "leap" | "pulse" | "glide" | "crawl" | "bob" | "jet" | "fly" | "swoop"
// How a part of it moves: a region of the plate (u, v from its top left, 0–1, with soft edges) that
// turns about a pivot, shifts, or carries a wave; driven by a sine, a one-sided pulse, or a "look"
// (quick turns held between). Weights per dot are worked out once, when the plate is read.
type Part = {
  at: (u: number, v: number, part: string) => number // part: the plate's named part the dot is in, if any
  piv?: [number, number]; rot?: number // turn about piv by up to rot radians
  dx?: number; dy?: number // shift by a share of the plate's width / height
  wave?: { amp: number; k: number; along: "u" | "v"; to: "x" | "y" } // amp as a share of the plate
  squash?: { a: [number, number]; b: [number, number]; amt: number } // pull toward the line a–b (a wing beating, seen from below)
  f: number; ph?: number; pulse?: number; look?: boolean; half?: boolean // half: drive runs 0..1, not −1..1
}
type Sprite = { pl: Plate; parts: Part[]; ax: number; ay: number; zz: number; f: number; ww: number; hh: number; rot: number; sx0: number; sy0: number; wave: number; alpha: number; flip: number; tt: number; face: number }
type Spec = { id: string; size: number; x: number; y: number; z: number; face: -1 | 0 | 1; move: Mover; speed?: number; amp?: number; parts?: Part[] }

const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
/** Soft box: 1 inside u0..u1 × v0..v1, fading over e outside. */
const box = (u0: number, u1: number, v0: number, v1: number, e = 0.04) => (u: number, v: number) => sstep(u0 - e, u0 + e, u) * (1 - sstep(u1 - e, u1 + e, u)) * sstep(v0 - e, v0 + e, v) * (1 - sstep(v1 - e, v1 + e, v))

const SEA = [-6, 82] as const // x range of the sea; the land is west of it
const BED = -25
const TREE = { x: -26, z: 14, h: 30 }
const SPECS: Spec[] = [
  // The elephant swings its trunk, fans an ear and swishes its tail.
  { id: "voi", size: 36.0, x: -68, y: 0, z: 20, face: -1, move: "breathe", parts: [
    { at: (u, v) => box(0, 0.24, 0.36, 1)(u, v) * sstep(0.38, 0.8, v), piv: [0.21, 0.38], rot: 0.07, f: 0.55 },
    { at: box(0.39, 0.5, 0.16, 0.35, 0.02), dx: -0.018, f: 1.1, ph: 1 },
    { at: (u, v) => box(0.89, 1, 0.2, 0.62)(u, v) * sstep(0.24, 0.5, v), piv: [0.925, 0.23], rot: 0.18, f: 0.9 },
  ] },
  // The buffalo lowers its head to graze and flicks its tail at flies.
  { id: "trau", size: 25.2, x: -48, y: 0, z: 26, face: -1, move: "breathe", parts: [
    { at: box(0.06, 0.36, 0.05, 0.6, 0.05), piv: [0.36, 0.3], rot: -0.16, f: 0.35, pulse: 1 },
    { at: (u, v) => box(0.93, 1, 0.14, 0.75)(u, v) * sstep(0.16, 0.5, v), piv: [0.955, 0.16], rot: 0.22, f: 1.4, pulse: 2 },
  ] },
  // The tiger swings the end of its tail and turns its head a little.
  { id: "ho", size: 27.6, x: -46, y: 0, z: -14, face: -1, move: "breathe", parts: [
    { at: (u, v) => box(0.76, 1, 0.38, 0.92)(u, v) * sstep(0.4, 0.75, v), piv: [0.78, 0.4], rot: 0.1, f: 0.8 },
    { at: box(0, 0.23, 0, 0.45, 0.05), piv: [0.22, 0.35], rot: 0.03, f: 0.3, look: true },
  ] },
  // The cobra's raised hood sways from its coils.
  { id: "ran", size: 14.4, x: -20, y: 0, z: -6, face: 1, move: "still", parts: [
    { at: (u, v) => box(0.38, 0.68, 0, 0.7)(u, v) * sstep(0.68, 0.25, v), piv: [0.52, 0.68], rot: 0.07, f: 0.75 },
  ] },
  // The egret dips its head to peck now and then.
  { id: "co-trang", size: 9.0, x: -9, y: 0, z: 4, face: 1, move: "still", parts: [
    { at: (u, v) => box(0.42, 0.8, 0, 0.42)(u, v) * sstep(0.42, 0.2, v), piv: [0.55, 0.42], rot: 0.5, f: 0.55, pulse: 6 },
  ] },
  // In the tree: the douc swings its tail and turns its head; the bulbul looks about and flicks its tail.
  { id: "khi", size: 6.6, x: TREE.x + 3, y: 17 - 0.55 * 6.6 * (1500 / 620), z: TREE.z - 2.5, face: 0, move: "breathe", parts: [
    { at: (u, v) => box(0.3, 0.6, 0.45, 1)(u, v) * sstep(0.46, 0.8, v), piv: [0.42, 0.44], rot: 0.09, f: 0.45 },
    { at: box(0.4, 0.82, 0, 0.17, 0.03), piv: [0.6, 0.17], rot: 0.08, f: 0.25, look: true },
  ] },
  { id: "chim", size: 8.4, x: TREE.x - 7.5, y: 26 - 0.28 * 8.4 * (1310 / 1500), z: TREE.z - 1, face: -1, move: "still", parts: [
    { at: box(0.13, 0.43, 0, 0.36, 0.04), piv: [0.36, 0.36], rot: 0.16, f: 0.45, look: true },
    { at: box(0.75, 1, 0.52, 0.74, 0.03), piv: [0.77, 0.6], rot: -0.14, f: 0.9, pulse: 4, ph: 2 },
  ] },
  // Overhead: the sarus crane rows slowly across on long beats, neck and legs stretched out.
  { id: "seu", size: 21, x: -40, y: 27, z: -12, face: 1, move: "fly", speed: 3.2, parts: [
    { at: (_u, _v, p) => (p === "canh-gan" ? 1 : 0), piv: [0.567, 0.561], rot: 0.2, f: 2.1 },
    { at: (_u, _v, p) => (p === "canh-xa" ? 1 : 0), piv: [0.464, 0.494], rot: 0.17, f: 2.1, ph: 0.3 },
  ] },
  // The swallow, seen from below, darts and swoops, its sickle wings beating fast in bursts.
  { id: "en", size: 10, x: 30, y: 30, z: -16, face: -1, move: "swoop", speed: -9, parts: [
    { at: (u, v) => { const c = 0.162 * (v - 0.439) - 0.134 * (u - 0.372); return sstep(0, 0.012, c) * (1 - box(0.66, 1, 0.6, 1, 0.02)(u, v)) }, squash: { a: [0.372, 0.439], b: [0.534, 0.573], amt: 0.55 }, f: 9, half: true },
    { at: (u, v) => { const c = 0.149 * (v - 0.34) - 0.145 * (u - 0.471); return sstep(0, 0.012, -c) * (1 - box(0.66, 1, 0.6, 1, 0.02)(u, v)) }, squash: { a: [0.471, 0.34], b: [0.62, 0.485], amt: 0.55 }, f: 9, half: true },
  ] },
  // Fish beat their tails as they swim; the whale's flukes too.
  { id: "ca-voi", size: 55.2, x: 30, y: -19, z: 26, face: 1, move: "swim", speed: 1.8, amp: 0.9 },
  { id: "ca-heo", size: 20.4, x: 0, y: -5, z: 6, face: 1, move: "leap", speed: 6 },
  { id: "ca-map", size: 22.8, x: 8, y: -13, z: 12, face: -1, move: "swim", speed: -3.2, amp: 0.7 },
  // The manta beats its wings; seen from above, they rise and fall.
  { id: "ca-duoi", size: 18.0, x: 70, y: -9, z: -4, face: 0, move: "glide", speed: -2.2, parts: [
    { at: (u) => sstep(0.16, 0.5, Math.abs(u - 0.5)), wave: { amp: 0.09, k: 4, along: "u", to: "y" }, f: 1.5 },
  ] },
  // The turtle rows with its flippers.
  { id: "vich", size: 13.2, x: 44, y: -17, z: -6, face: -1, move: "glide", speed: -1.6, parts: [
    { at: (u, v) => sstep(0.26, 0.48, Math.abs(v - 0.5)) * (1 - sstep(0.55, 0.7, u)), dx: 0.05, f: 1.6 },
    { at: (u, v) => sstep(0.22, 0.45, Math.abs(v - 0.5)) * sstep(0.7, 0.8, u), dx: 0.03, f: 1.6, ph: 3.1 },
  ] },
  { id: "ca-ngu", size: 16.8, x: 62, y: -7, z: 20, face: -1, move: "swim", speed: -5.5, amp: 0.45 },
  // The squid goes in spurts, mantle first, its arms trailing in a wave.
  { id: "muc-ong", size: 13.2, x: 40, y: -6, z: -14, face: -1, move: "jet", speed: -3.2, parts: [
    { at: (u) => sstep(0.6, 1, u), wave: { amp: 0.07, k: 14, along: "u", to: "y" }, f: 4 },
  ] },
  { id: "ca-chep", size: 9.6, x: 4, y: -4.5, z: -12, face: -1, move: "swim", speed: -1.4, amp: 0.35 },
  // The octopus creeps along the bed, its arms curling.
  { id: "bach-tuoc", size: 13.2, x: 66, y: BED, z: -12, face: 0, move: "crawl", speed: 0.5, parts: [
    { at: (_u, v) => sstep(0.35, 0.95, v), wave: { amp: 0.05, k: 7, along: "v", to: "x" }, f: 1.2 },
  ] },
  // The jellyfish pulses; its arms ripple behind.
  { id: "sua", size: 8.4, x: 50, y: -12, z: -18, face: 0, move: "pulse", parts: [
    { at: (_u, v) => sstep(0.4, 1, v), wave: { amp: 0.05, k: 10, along: "v", to: "x" }, f: 1.3 },
  ] },
  // The seahorse rocks upright and curls its tail.
  { id: "ca-ngua", size: 4.6, x: 10, y: -21, z: -18, face: -1, move: "bob", parts: [
    { at: (_u, v) => sstep(0.6, 0.9, v), piv: [0.55, 0.62], rot: 0.14, f: 0.7 },
  ] },
  // The crab scuttles sideways on busy legs, snapping its claws.
  { id: "cua", size: 8.4, x: 30, y: BED, z: -20, face: 0, move: "crawl", speed: 1.6, parts: [
    { at: (u, v) => sstep(0.26, 0.4, Math.abs(u - 0.5)) * sstep(0.35, 0.5, v), wave: { amp: 0.02, k: 20, along: "u", to: "y" }, f: 9 },
    { at: (u, v) => box(0.12, 0.88, 0, 0.32)(u, v) * sstep(0.1, 0.3, Math.abs(u - 0.5)), dy: -0.03, f: 1.3, pulse: 4 },
  ] },
  // The prawn paddles its legs and now and then flicks its tail.
  { id: "tom-su", size: 9.6, x: 72, y: BED + 1.5, z: 2, face: -1, move: "crawl", speed: 0.6, parts: [
    { at: box(0.15, 0.7, 0.55, 1, 0.04), wave: { amp: 0.03, k: 30, along: "u", to: "y" }, f: 10 },
    { at: (u) => sstep(0.8, 0.95, u), piv: [0.82, 0.5], rot: 0.35, f: 0.8, pulse: 8 },
  ] },
]
export const ANIMALS = SPECS.map((s) => s.id)
export const FEATURED = ["ho", "ca-voi", "bach-tuoc"]

// ---- Reading the dots.
function parse(svg: string): Map<string, Plate> {
  const plates = new Map<string, Plate>()
  for (const [, id, w, h, body] of svg.matchAll(/<g data-id="([^"]+)" data-w="([\d.]+)" data-h="([\d.]+)">([\s\S]*?)<\/g>/g)) {
    const groups: Group[] = []
    for (const [tag] of body.matchAll(/<path\b[^>]*>/g)) {
      const d = / d="([^"]+)"/.exec(tag)?.[1], ink = / stroke="([^"]+)"/.exec(tag)?.[1], size = parseFloat(/ stroke-width="([^"]+)"/.exec(tag)?.[1] || "")
      const part = / data-p="([^"]+)"/.exec(tag)?.[1] || ""
      if (!d || !ink || !(size > 0)) continue
      const u: number[] = [], v: number[] = []
      for (const m of d.matchAll(/M(-?[\d.]+)[ ,](-?[\d.]+)/g)) { u.push(+m[1] / +w); v.push(+m[2] / +h) }
      const ph = new Float32Array(u.length)
      for (let i = 0; i < ph.length; i++) ph[i] = Math.random() * 6.283
      const parts = SPECS.find((p) => p.id === id)?.parts || []
      const pw = parts.map((p) => Float32Array.from(u, (uu, i) => p.at(uu, v[i], part)))
      groups.push({ ink, lit: lift(ink), k: size, part, u: new Float32Array(u), v: new Float32Array(v), ph, pw })
    }
    const ks = groups.map((g) => g.k).sort((a, b) => a - b), mid = ks[ks.length >> 1] || 1
    for (const g of groups) g.k = Math.sqrt(g.k / mid)
    plates.set(id, { w: +w, h: +h, groups })
  }
  return plates
}

// Inks are dark on ivory; on the dark page each dot carries light instead, in a lighter tone of its ink.
function lift(hex: string): string {
  const n = parseInt(hex.slice(1), 16), r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn
  let h = 0, s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
  h = (h * 60 + 360) % 360
  let L: number
  if (s < 0.2) { L = 0.9 - l * 0.3; s = Math.min(s, 0.25) } // charcoal and greys: cream
  else { L = Math.min(0.8, Math.max(0.6, l + 0.28)); s = Math.min(0.85, s * 1.1 + 0.05) }
  return `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(L * 100).toFixed(0)}%)`
}

export function startMuonLoai(host: HTMLElement, src: string, onCount: (n: number) => void): () => void {
  const cv = host.querySelector("canvas")!, ctx = cv.getContext("2d")!
  const tags = new Map([...host.querySelectorAll<HTMLElement>("[data-tag]")].map((el) => [el.dataset.tag!, el]))
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
  let dead = false, plates: Map<string, Plate> | null = null

  // Seeded scenery, the same on every visit.
  let seed = 1202
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const SLOTS = ["--nb-rock", "--nb-leaf", "--nb-rice", "--nb-rice-2", "--nb-water"]
  const [ROCK, LEAF, RICE, RICE2, WATER] = SLOTS.map((_, i) => i)
  let colors: string[] = [], dark = true
  const readColors = () => {
    const cs = getComputedStyle(document.documentElement)
    colors = SLOTS.map((v) => cs.getPropertyValue(v).trim() || "#e7b14c")
    dark = document.documentElement.classList.contains("dark")
  }
  readColors()

  // Scenery points per colour: x, y, z, brightness.
  const pts: number[][] = SLOTS.map(() => [])
  const add = (c: number, x: number, y: number, z: number, b = 0.45 + rnd() * 0.45) => pts[c].push(x, y, z, b)
  const shore = (z: number) => SEA[0] + 2.5 * Math.sin(z * 0.15)
  for (let x = -86; x <= 86; x += 1.3) for (let z = -30; z <= 30; z += 1.3) {
    const jx = x + (rnd() - 0.5) * 0.7, jz = z + (rnd() - 0.5) * 0.7, s = shore(jz)
    if (jx < s - 2) { const field = (Math.floor((jx + 200) / 10) + Math.floor((jz + 200) / 7)) % 2; add(field ? RICE : RICE2, jx, 0, jz, 0.3 + rnd() * 0.4) }
    else if (jx < s + 0.6) add(ROCK, jx, 0, jz, 0.5 + rnd() * 0.3)
    else { add(WATER, jx, 0, jz, 0.7); if (rnd() < 0.3) add(ROCK, jx, BED, jz, 0.18 + rnd() * 0.15) }
  }
  // Tufts of grass on the land and weed on the sea floor (both sway).
  const weeds: [number, number, number, number][] = [] // x, z, height, phase
  for (let i = 0; i < 46; i++) {
    const z = (rnd() * 2 - 1) * 30, x = shore(z) + 3 + rnd() * (SEA[1] - shore(z) - 3)
    if (SPECS.some((s) => s.y <= BED + 2 && Math.abs(s.x - x) < s.size * 0.6 && Math.abs(s.z - z) < 4)) continue
    weeds.push([x, z, 3 + rnd() * 7, rnd() * 6])
  }
  // A tree on the land for the douc and the bulbul: a trunk, a branch for each (at their heights), and a
  // crown of leaf clusters that moves in the wind. x, y, z, brightness, colour, how much it sways.
  const tree: number[] = []
  const twig = (c: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, r0: number, r1: number) => {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 0.22)
    for (let i = 0; i <= n; i++) {
      const k = i / n, r = r0 + (r1 - r0) * k
      for (let j = 0; j < 3; j++) { const a = rnd() * 6.283; tree.push(x0 + (x1 - x0) * k + Math.cos(a) * r, y0 + (y1 - y0) * k + Math.sin(a) * r * 0.6, z0 + (z1 - z0) * k + Math.sin(a) * r, 0.45 + rnd() * 0.35, c, (y0 + (y1 - y0) * k) / 60) }
    }
  }
  twig(ROCK, TREE.x, 0, TREE.z, TREE.x + 0.6, TREE.h, TREE.z, 1.7, 0.7)
  twig(ROCK, TREE.x + 0.3, 16, TREE.z, TREE.x + 9, 17.6, TREE.z - 2.5, 0.6, 0.25) // the douc's branch
  twig(ROCK, TREE.x + 0.5, 23, TREE.z, TREE.x - 10, 26.2, TREE.z - 1, 0.55, 0.2) // the bulbul's branch
  twig(ROCK, TREE.x + 0.5, 27, TREE.z, TREE.x + 7, 32.5, TREE.z + 2, 0.5, 0.2)
  twig(ROCK, TREE.x + 0.5, 29, TREE.z, TREE.x - 6, 33.5, TREE.z + 3, 0.5, 0.2)
  for (const [cx, cy, cz, r] of [[0, 36, 1, 7], [7, 33.5, 2, 5.5], [-7, 34, 3, 5.5], [3, 39.5, -1, 5], [-4, 39, 0, 5], [10, 29.5, 4, 4]]) {
    for (let i = 0, n = Math.round(r * r * 14); i < n; i++) {
      const a = rnd() * 6.283, b = Math.acos(2 * rnd() - 1), rr = r * Math.cbrt(rnd()) * (0.85 + rnd() * 0.15)
      tree.push(TREE.x + cx + rr * Math.sin(b) * Math.cos(a), cy + rr * Math.cos(b) * 0.8, TREE.z + cz + rr * Math.sin(b) * Math.sin(a), 0.35 + rnd() * 0.5, rnd() < 0.8 ? LEAF : RICE, 1)
    }
  }
  const tufts: [number, number][] = []
  for (let i = 0; i < 70; i++) { const z = (rnd() * 2 - 1) * 28, x = -84 + rnd() * (shore(z) + 80); tufts.push([x, z]) }

  // ---- Camera and drawing.
  let w = 0, h = 0, dpr = 1
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr) }
  const yaw = 0.04, t0 = performance.now()
  let pitch = 0.34, drag = 0, last = t0
  let hoverX = -1, hoverY = -1, near = ""
  const state = SPECS.map((s, i) => ({ s, x: s.x, dir: Math.sign(s.speed || 1), ph: i * 1.7 }))

  function draw(now: number) {
    const t = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const a = yaw + drag + (calm ? 0 : Math.sin(t * 0.06) * 0.18)
    const ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(pitch), sp = Math.sin(pitch)
    const F = Math.max(Math.min(w * 0.8, h * 1.95), 300), DIST = 150, cx = w / 2, cy = h * (w < 600 ? 0.62 : 0.64)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const proj = (x: number, y: number, z: number) => {
      const xr = x * ca - z * sa, zr = x * sa + z * ca
      // The camera stands above the scene and looks down: farther points sit higher on screen.
      const yr = y * cp + zr * sp, zz = zr * cp - y * sp + DIST
      const f = F / zz
      return [cx + xr * f, cy - yr * f, zz, f]
    }
    const fade = (zz: number) => Math.min(1, Math.max(0.3, (215 - zz) / 85))
    const dot = (x: number, y: number, z: number, b: number) => {
      const [sx, sy, zz, f] = proj(x, y, z)
      if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) return
      const r = Math.max(0.5, f * 0.09)
      ctx.globalAlpha = b * fade(zz)
      ctx.fillRect(sx - r, sy - r, r * 2, r * 2)
    }

    // Scenery.
    for (let c = 0; c < pts.length; c++) {
      ctx.fillStyle = colors[c]
      const p = pts[c]
      if (c === WATER) for (let i = 0; i < p.length; i += 4) dot(p[i], 0.22 * Math.sin(t * 1.5 + p[i] * 0.4 + p[i + 2] * 0.3), p[i + 2], p[i + 3] * (0.55 + 0.45 * Math.sin(t * 1.9 + p[i] * 0.7)))
      else for (let i = 0; i < p.length; i += 4) dot(p[i], p[i + 1], p[i + 2], p[i + 3])
    }
    ctx.fillStyle = colors[LEAF]
    for (const [x, z, hh, ph] of weeds) for (let k = 0; k <= hh * 2.2; k++) { const y = k / 2.2, bend = Math.sin(t * 0.9 + ph + y * 0.35) * y * 0.12; dot(x + bend, BED + y, z, 0.55) }
    for (const [x, z] of tufts) for (let k = 0; k < 5; k++) dot(x + (k - 2) * 0.25, 0.3 + (k % 2) * 0.35, z, 0.5)
    for (let i = 0; i < tree.length; i += 6) {
      const sw = tree[i + 5], wind = calm ? 0 : sw * (Math.sin(t * 0.8 + tree[i + 1] * 0.15) * 0.45 + Math.sin(t * 2.3 + tree[i] * 0.9) * 0.12)
      ctx.fillStyle = colors[tree[i + 4]]
      dot(tree[i] + wind, tree[i + 1], tree[i + 2] + wind * 0.4, tree[i + 3])
    }

    if (!plates) { ctx.globalAlpha = 1; return }

    // Animals, far ones first.
    const drawn: { id: string; sx: number; sy: number; zz: number }[] = []
    const sprites: Sprite[] = []
    for (const st of state) {
      const s = st.s, pl = plates.get(s.id)
      if (!pl) continue
      const ww = s.size, hh = (s.size * pl.h) / pl.w
      let x = st.x, y = s.y, rot = 0, sx0 = 1, sy0 = 1, wave = 0, alpha = 1, flip = 1
      const tt = t + st.ph
      if (s.move === "fly" || s.move === "swoop") {
        // Birds cross the whole sky, land and sea, and come round again; the swallow dives and climbs.
        if (!calm) st.x += (s.speed || 0) * dt
        const lo = -84, hi = 84
        if (st.x > hi) st.x = lo
        if (st.x < lo) st.x = hi
        x = st.x
        alpha = sstep(lo, lo + 10, x) * (1 - sstep(hi - 10, hi, x))
        if (s.face) flip = Math.sign(s.speed || 1) === s.face ? 1 : -1
        if (s.move === "fly") { y += Math.sin(tt * 0.35) * 2.5; rot = Math.cos(tt * 0.35) * 0.04 * flip }
        else { const sw = Math.sin(tt * 0.9 + x * 0.05); y += sw * 5; rot = -Math.cos(tt * 0.9 + x * 0.05) * 0.25 * Math.sign(s.speed || 1) }
      } else if (s.move === "swim" || s.move === "glide" || s.move === "leap" || s.move === "jet") {
        // A squid goes in spurts: a quick push from the mantle, then a coast.
        const push = s.move === "jet" ? 0.25 + 2.2 * Math.max(0, Math.sin(tt * 1.4)) ** 3 : 1
        if (!calm) st.x += (s.speed || 0) * push * dt
        const lo = SEA[0] + ww * 0.45, hi = SEA[1] - ww * 0.45
        if (st.x > hi) st.x = lo
        if (st.x < lo) st.x = hi
        x = st.x
        alpha = sstep(lo, lo + 8, x) * (1 - sstep(hi - 8, hi, x))
        if (s.face) flip = Math.sign(s.speed || 1) === s.face ? 1 : -1
        if (s.move === "swim") { y += Math.sin(tt * 0.7) * 0.8; wave = s.amp || 0.5 }
        if (s.move === "glide") y += Math.sin(tt * 0.5) * 0.9
        if (s.move === "jet") { const p = Math.max(0, Math.sin(tt * 1.4)) ** 3; sy0 = 1 - 0.08 * p; y += Math.sin(tt * 0.6) * 0.6 }
        if (s.move === "leap") {
          // Swims shallow, then every few seconds breaks the surface in an arc.
          const c = (x - lo) / (hi - lo), arc = Math.sin(c * Math.PI * 3)
          const up = Math.max(0, arc) ** 1.4
          y = s.y + up * 11 - (1 - up) * 1.5
          const dy = Math.cos(c * Math.PI * 3) * (up > 0 ? 1 : 0)
          rot = -Math.atan(dy * 0.55) * Math.sign(s.speed || 1)
          wave = 0.4
        }
      } else if (s.move === "breathe") { sy0 = 1 + 0.012 * Math.sin(tt * 1.4) }
      else if (s.move === "pulse") { const p = Math.sin(tt * 1.6); sx0 = 1 + 0.07 * p; sy0 = 1 - 0.05 * p; y += Math.sin(tt * 0.4) * 2.2 + p * 0.4 }
      else if (s.move === "bob") { y += Math.sin(tt * 0.8) * 1.1 }
      else if (s.move === "crawl") { x = s.x + Math.sin(tt * 0.25 * (s.speed || 1)) * 3; y += Math.abs(Math.sin(tt * 2.4)) * 0.15 }
      if (alpha <= 0.01) continue
      const [ax, ay, zz, f] = proj(x, y, s.z)
      drawn.push({ id: s.id, sx: ax, sy: ay - hh * f * 0.5, zz })
      sprites.push({ pl, parts: s.parts || [], ax, ay, zz, f, ww, hh, rot, sx0, sy0, wave, alpha, flip, tt, face: s.face })
    }
    sprites.sort((p, q) => q.zz - p.zz)
    for (const D of sprites) {
      const pl = D.pl
      const W = D.ww * D.f * D.sx0, H = D.hh * D.f * D.sy0, cr = Math.cos(D.rot), sr = Math.sin(D.rot)
      const base = D.alpha * fade(D.zz), r0 = Math.max(0.5, D.f * 0.075)
      const head = D.face * D.flip // which way the head points on screen
      // Each part's drive this frame.
      const drive = D.parts.map((p) => {
        const s0 = Math.sin(D.tt * p.f + (p.ph || 0))
        return calm ? 0 : p.pulse ? Math.max(0, s0) ** p.pulse : p.look ? Math.tanh(3 * s0) : p.half ? 0.5 + 0.5 * s0 : s0
      })
      for (const g of pl.groups) {
        ctx.fillStyle = dark ? g.lit : g.ink
        const r = r0 * g.k, { u, v, ph, pw } = g
        for (let i = 0, n = u.length; i < n; i++) {
          let lx = (u[i] - 0.5) * W, ly = (v[i] - 1) * H
          for (let k = 0; k < D.parts.length; k++) {
            const wk = pw[k][i]
            if (wk <= 0.001) continue
            const p = D.parts[k], m = drive[k] * wk
            if (p.rot && p.piv) {
              const qx = (p.piv[0] - 0.5) * W, qy = (p.piv[1] - 1) * H, c = Math.cos(p.rot * m), sn = Math.sin(p.rot * m), ex = lx - qx, ey = ly - qy
              lx = qx + ex * c - ey * sn
              ly = qy + ex * sn + ey * c
            }
            if (p.squash) {
              const ax = (p.squash.a[0] - 0.5) * W, ay = (p.squash.a[1] - 1) * H, bx = (p.squash.b[0] - 0.5) * W, by = (p.squash.b[1] - 1) * H
              const ll = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / ll, ny = (bx - ax) / ll, dd = (lx - ax) * nx + (ly - ay) * ny
              lx -= nx * dd * p.squash.amt * m
              ly -= ny * dd * p.squash.amt * m
            }
            if (p.dx) lx += p.dx * W * m
            if (p.dy) ly += p.dy * H * m
            if (p.wave && !calm) {
              const c = p.wave.along === "u" ? Math.abs(u[i] - 0.5) : v[i]
              const off = p.wave.amp * Math.sin(D.tt * p.f - c * p.wave.k + (p.ph || 0)) * wk
              if (p.wave.to === "x") lx += off * W
              else ly += off * H
            }
          }
          lx *= D.flip
          if (D.wave) {
            // A wave runs from head to tail, growing toward the tail.
            const tail = head > 0 ? 0.5 - lx / W : 0.5 + lx / W
            if (tail > 0) ly += Math.sin(tail * 7 - D.tt * 5) * tail * tail * D.wave * D.f
          }
          const px = D.ax + lx * cr - ly * sr, py = D.ay + lx * sr + ly * cr
          ctx.globalAlpha = base * (calm ? 0.85 : 0.7 + 0.3 * Math.sin(D.tt * 2.2 + ph[i]))
          ctx.fillRect(px - r, py - r, r * 2, r * 2)
        }
      }
    }
    ctx.globalAlpha = 1

    // Name tags: the four featured animals, or the one nearest the pointer.
    let best = "", bd = 70 * 70
    if (hoverX >= 0) for (const d of drawn) { const dd = (d.sx - hoverX) ** 2 + (d.sy - hoverY) ** 2; if (dd < bd) { bd = dd; best = d.id } }
    near = best
    for (const [id, el] of tags) {
      const d = drawn.find((q) => q.id === id)
      const show = d && (near ? id === near : w >= 600 && FEATURED.includes(id))
      el.style.opacity = show ? "1" : "0"
      if (d) {
        const pl = plates.get(id)!, s = SPECS.find((q) => q.id === id)!, top = d.sy - ((s.size * pl.h) / pl.w) * (F / d.zz) * 0.42
        el.style.transform = `translate(${d.sx.toFixed(1)}px, ${top.toFixed(1)}px)`
      }
    }
  }

  // Runs only while it is on screen.
  let on = false, raf = 0
  const loop = (now: number) => { draw(now); if (on && !calm) raf = requestAnimationFrame(loop) }
  const start = () => { if (on) return; on = true; last = performance.now(); raf = requestAnimationFrame(loop) }
  const stop = () => { on = false; cancelAnimationFrame(raf) }
  size()
  draw(performance.now())
  const ro = new ResizeObserver(() => { size(); draw(performance.now()) })
  ro.observe(cv)
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !plates) {
      fetch(src).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status))))).then((txt) => {
        if (dead) return
        plates = parse(txt)
        let n = pts.reduce((m, p) => m + p.length / 4, 0) + tree.length / 6
        for (const p of plates.values()) for (const g of p.groups) n += g.u.length
        onCount(n)
        draw(performance.now())
      }, () => {})
    }
    if (e.isIntersecting) start()
    else stop()
  }, { rootMargin: "200px" })
  io.observe(host)
  const mo = new MutationObserver(() => { readColors(); draw(performance.now()) })
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

  // Drag sideways to turn the scene, up and down to tilt it; hover to name an animal.
  let px: number | null = null, py = 0
  const onDown = (e: PointerEvent) => { px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); host.classList.add("grab") }
  const onMove = (e: PointerEvent) => {
    const rc = cv.getBoundingClientRect()
    if (e.pointerType !== "touch") { hoverX = e.clientX - rc.left; hoverY = e.clientY - rc.top }
    if (px === null) return
    drag += (e.clientX - px) * 0.006
    pitch = Math.min(0.85, Math.max(0.08, pitch + (e.clientY - py) * 0.003))
    px = e.clientX; py = e.clientY
    if (calm || !on) draw(performance.now())
  }
  const onLeave = () => { hoverX = hoverY = -1 }
  const end = () => { px = null; host.classList.remove("grab") }
  cv.addEventListener("pointerdown", onDown)
  cv.addEventListener("pointermove", onMove)
  cv.addEventListener("pointerleave", onLeave)
  cv.addEventListener("pointerup", end)
  cv.addEventListener("pointercancel", end)

  return () => {
    dead = true
    stop(); ro.disconnect(); io.disconnect(); mo.disconnect()
    cv.removeEventListener("pointerdown", onDown); cv.removeEventListener("pointermove", onMove)
    cv.removeEventListener("pointerleave", onLeave); cv.removeEventListener("pointerup", end); cv.removeEventListener("pointercancel", end)
  }
}
