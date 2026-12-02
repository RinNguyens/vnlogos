// Footer on the Di sản pages: Muôn loài in dots, from forest to sea, in place of Ninh Bình and in
// its frame (.nb): one canvas, a point world seen from a slowly swaying camera that can be dragged round. On the land
// the tiger, the elephant, the buffalo, the cobra and the egret stand on dotted fields; past the shore
// the sea's surface ripples and under it the whale, dolphin, shark, manta, turtle, tuna, squid, carp
// and the rest swim, drift, pulse and scuttle. Each animal is one of the stippled plates, thinned to a
// few thousand dots (scripts/art-muon-loai.mjs → /art/muon-loai/dan.svg) and drawn as a flat sprite
// that always faces the camera. It only animates while it is on screen. Returns a cleanup function.

export type Names = Record<string, string>

type Group = { ink: string; lit: string; k: number; u: Float32Array; v: Float32Array; ph: Float32Array }
type Plate = { w: number; h: number; groups: Group[] }
// How an animal moves. face: which way the head points on its plate (-1 left, 1 right, 0 none).
type Mover = "still" | "breathe" | "sway" | "swim" | "leap" | "pulse" | "glide" | "crawl" | "bob"
type Sprite = { pl: Plate; ax: number; ay: number; zz: number; f: number; ww: number; hh: number; rot: number; sx0: number; sy0: number; shear: number; wave: number; alpha: number; flip: number; tt: number; face: number }
type Spec = { id: string; size: number; x: number; y: number; z: number; face: -1 | 0 | 1; move: Mover; speed?: number; amp?: number }

const SEA = [-6, 82] as const // x range of the sea; the land is west of it
const BED = -25
const SPECS: Spec[] = [
  { id: "voi", size: 36.0, x: -66, y: 0, z: 22, face: -1, move: "breathe" },
  { id: "trau", size: 25.2, x: -40, y: 0, z: 24, face: -1, move: "breathe" },
  { id: "ho", size: 27.6, x: -38, y: 0, z: -14, face: -1, move: "breathe" },
  { id: "ran", size: 14.4, x: -18, y: 0, z: 4, face: 1, move: "sway" },
  { id: "co-trang", size: 9.0, x: -9, y: 0, z: 14, face: 1, move: "sway" },
  { id: "ca-voi", size: 55.2, x: 30, y: -19, z: 26, face: 1, move: "swim", speed: 1.8, amp: 0.9 },
  { id: "ca-heo", size: 20.4, x: 0, y: -5, z: 6, face: 1, move: "leap", speed: 6 },
  { id: "ca-map", size: 22.8, x: 8, y: -13, z: 12, face: -1, move: "swim", speed: -3.2, amp: 0.7 },
  { id: "ca-duoi", size: 18.0, x: 70, y: -9, z: -4, face: 0, move: "glide", speed: -2.2 },
  { id: "vich", size: 13.2, x: 44, y: -17, z: -6, face: -1, move: "glide", speed: -1.6 },
  { id: "ca-ngu", size: 16.8, x: 62, y: -7, z: 20, face: -1, move: "swim", speed: -5.5, amp: 0.45 },
  { id: "muc-ong", size: 13.2, x: 40, y: -6, z: -14, face: -1, move: "swim", speed: -2.6, amp: 0.3 },
  { id: "ca-chep", size: 9.6, x: 4, y: -4.5, z: -12, face: -1, move: "swim", speed: -1.4, amp: 0.35 },
  { id: "bach-tuoc", size: 13.2, x: 66, y: BED, z: -12, face: 0, move: "crawl", speed: 0.5 },
  { id: "sua", size: 8.4, x: 50, y: -12, z: -18, face: 0, move: "pulse" },
  { id: "ca-ngua", size: 4.6, x: 10, y: -21, z: -18, face: -1, move: "bob" },
  { id: "cua", size: 8.4, x: 30, y: BED, z: -20, face: 0, move: "crawl", speed: 0.9 },
  { id: "tom-su", size: 9.6, x: 72, y: BED + 1.5, z: 2, face: -1, move: "crawl", speed: 0.6 },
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
      if (!d || !ink || !(size > 0)) continue
      const u: number[] = [], v: number[] = []
      for (const m of d.matchAll(/M(-?[\d.]+)[ ,](-?[\d.]+)/g)) { u.push(+m[1] / +w); v.push(+m[2] / +h) }
      const ph = new Float32Array(u.length)
      for (let i = 0; i < ph.length; i++) ph[i] = Math.random() * 6.283
      groups.push({ ink, lit: lift(ink), k: size, u: new Float32Array(u), v: new Float32Array(v), ph })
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

const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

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

    if (!plates) { ctx.globalAlpha = 1; return }

    // Animals, far ones first.
    const drawn: { id: string; sx: number; sy: number; zz: number }[] = []
    const sprites: Sprite[] = []
    for (const st of state) {
      const s = st.s, pl = plates.get(s.id)
      if (!pl) continue
      const ww = s.size, hh = (s.size * pl.h) / pl.w
      let x = st.x, y = s.y, rot = 0, sx0 = 1, sy0 = 1, shear = 0, wave = 0, alpha = 1, flip = 1
      const tt = t + st.ph
      if (s.move === "swim" || s.move === "glide" || s.move === "leap") {
        if (!calm) st.x += (s.speed || 0) * dt
        const lo = SEA[0] + ww * 0.45, hi = SEA[1] - ww * 0.45
        if (st.x > hi) st.x = lo
        if (st.x < lo) st.x = hi
        x = st.x
        alpha = sstep(lo, lo + 8, x) * (1 - sstep(hi - 8, hi, x))
        if (s.face) flip = Math.sign(s.speed || 1) === s.face ? 1 : -1
        if (s.move === "swim") { y += Math.sin(tt * 0.7) * 0.8; wave = s.amp || 0.5 }
        if (s.move === "glide") { y += Math.sin(tt * 0.5) * 0.9; sx0 = 1 + 0.05 * Math.sin(tt * 1.3) }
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
      else if (s.move === "sway") { shear = 0.035 * Math.sin(tt * 0.9) }
      else if (s.move === "pulse") { const p = Math.sin(tt * 1.6); sx0 = 1 + 0.07 * p; sy0 = 1 - 0.05 * p; y += Math.sin(tt * 0.4) * 2.2 + p * 0.4 }
      else if (s.move === "bob") { y += Math.sin(tt * 0.8) * 1.1 }
      else if (s.move === "crawl") { x = s.x + Math.sin(tt * 0.25 * (s.speed || 1)) * 3; y += Math.abs(Math.sin(tt * 2.4)) * 0.15 }
      if (alpha <= 0.01) continue
      const [ax, ay, zz, f] = proj(x, y, s.z)
      drawn.push({ id: s.id, sx: ax, sy: ay - hh * f * 0.5, zz })
      sprites.push({ pl, ax, ay, zz, f, ww, hh, rot, sx0, sy0, shear, wave, alpha, flip, tt, face: s.face })
    }
    sprites.sort((p, q) => q.zz - p.zz)
    for (const D of sprites) {
      const pl = D.pl
      const W = D.ww * D.f * D.sx0, H = D.hh * D.f * D.sy0, cr = Math.cos(D.rot), sr = Math.sin(D.rot)
      const base = D.alpha * fade(D.zz), r0 = Math.max(0.5, D.f * 0.075)
      const head = D.face * D.flip // which way the head points on screen
      for (const g of pl.groups) {
        ctx.fillStyle = dark ? g.lit : g.ink
        const r = r0 * g.k, { u, v, ph } = g
        for (let i = 0, n = u.length; i < n; i++) {
          let lx = (u[i] - 0.5) * W * D.flip, ly = (v[i] - 1) * H
          if (D.wave) {
            // A wave runs from head to tail, growing toward the tail.
            const tail = head > 0 ? 0.5 - lx / W : 0.5 + lx / W
            if (tail > 0) ly += Math.sin(tail * 7 - D.tt * 5) * tail * tail * D.wave * D.f
          }
          if (D.shear) lx += D.shear * -ly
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
        let n = pts.reduce((m, p) => m + p.length / 4, 0)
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
