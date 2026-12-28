// The moving light of a gift (gift.tsx), on one canvas over the whole screen: the 500-dot star, what
// flies out when a gift opens, and the glints that stay around the card. And where things stand: the
// wide board is scaled to fit, the tall one puts the card over the offer.
export type Mode = "confetti" | "streak" | "glint" | "star"
type Part = { s: "bit" | "star" | "line"; x: number; y: number; vx: number; vy: number; g: number; d: number; z: number; r: number; w: number; l: number; c: string }
type Dot = { x: number; y: number; z: number; a: number; k: number }

const FOIL = ["#f7dc8a", "#f3a6c8", "#a9c8ff", "#a8f0d4", "#fff3b8", "#e9b4ff", "#ffffff"]
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n))
const ease = (k: number) => { k = clamp(k); return k * k * (3 - 2 * k) }

/** Where the gift stands closed (x, y, size c) and open (moved by dx, dy, size s), in board pixels; the board is scaled by k at ox, oy. */
export function layout(vw: number, vh: number) {
  if (vw >= 900) {
    const k = clamp(Math.min(vw / 1120, vh / 760), 0.8, 1.3), h = Math.max(vh, 760 * k)
    return { tall: false, w: vw, h, k, ox: (vw - 1120 * k) / 2, oy: (h - 760 * k) / 2, x: 560, y: 300, c: 1, s: 1, dx: -246, dy: 86, of: 0 }
  }
  const c = clamp(Math.min(vw / 478, (vh - 236) / 500), 0.4, 0.95), s = vh < 740 ? 0.5 : 0.62
  const y = Math.max(260 * c, (vh - 216) / 2 + 6), top = 26 + 186 * s
  return { tall: true, w: vw, h: vh, k: 1, ox: 0, oy: 0, x: vw / 2, y, c, s, dx: 0, dy: top + 12 * s - y, of: Math.round(top + 186 * s + 26) }
}
export type Layout = ReturnType<typeof layout>

/** 500 dots spread evenly inside a five-pointed star, on a gently domed face. */
function starDots(): Dot[] {
  const out: [number, number][] = [], P: [number, number][] = [], N = 500
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.47 : 1, a = -Math.PI / 2 + (i * Math.PI) / 5; P.push([r * Math.cos(a), r * Math.sin(a)]) }
  const inside = (x: number, y: number) => {
    let c = false
    for (let i = 0, j = 9; i < 10; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c }
    return c
  }
  let g = 0.1
  for (let tries = 0; tries < 400; tries++) {
    out.length = 0
    for (let j = -18; j <= 18; j++) for (let i = -18; i <= 18; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * g, y = j * g * 0.866; if (inside(x, y)) out.push([x, y]) }
    if (out.length >= N) break
    g *= 0.998
  }
  while (out.length > N) out.splice(Math.floor(out.length * 0.618) % out.length, 1)
  return out.map(([x, y], i) => ({ x, y, z: 0.3 * (1 - Math.hypot(x, y)), a: i * 2.39996, k: (i * 0.618) % 1 }))
}

function spark(c: CanvasRenderingContext2D, x: number, y: number, z: number) {
  c.beginPath(); c.moveTo(x, y - z); c.quadraticCurveTo(x, y, x + z, y); c.quadraticCurveTo(x, y, x, y + z)
  c.quadraticCurveTo(x, y, x - z, y); c.quadraticCurveTo(x, y, x, y - z); c.fill()
}

export class GiftStage {
  private raf = 0
  private parts: Part[] = []
  private opened = 0
  private burst = false
  private last = 0
  private dots: Dot[]
  private g: Layout
  /** `at`: seconds from opening to the moment the card comes out. `still`: reduced motion. */
  constructor(private el: HTMLCanvasElement, private mode: Mode, private at: number, g: Layout, private still: boolean) {
    this.dots = mode === "star" ? starDots() : []
    this.g = g
    this.resize(g)
  }

  resize(g: Layout) {
    this.g = g
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    this.el.width = g.w * dpr
    this.el.height = g.h * dpr
    this.el.style.width = `${g.w}px`
    this.el.style.height = `${g.h}px`
    this.run()
  }
  open() { this.opened = performance.now(); this.parts = []; this.burst = false; this.run() }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0 }

  private run() { if (!this.raf) this.raf = requestAnimationFrame((t) => this.frame(t)) }

  private frame(now: number) {
    this.raf = 0
    const c = this.el.getContext("2d")
    if (!c) return
    const { g, still, mode, at } = this, dpr = this.el.width / g.w
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, this.el.width, this.el.height)
    c.setTransform(dpr * g.k, 0, 0, dpr * g.k, g.ox * dpr, g.oy * dpr)
    const open = this.opened > 0, t = open ? (still ? 9 : (now - this.opened) / 1000) : 0
    if (mode === "star") this.star(c, still ? 0 : now / 1000, t, open)
    if (open) {
      if (t > at + 0.05 && !this.burst && !still) { this.burst = true; this.blast() }
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000)
      this.parts = this.parts.filter((p) => (p.l -= dt) > 0)
      for (const p of this.parts) {
        p.vx *= Math.pow(p.d, dt * 60); p.vy = p.vy * Math.pow(p.d, dt * 60) + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.w * dt
        // Faint where the offer is read.
        const over = g.tall ? p.y > g.of - 10 : p.x > 580
        c.globalAlpha = Math.min(1, p.l * 1.6) * (over && t > 1.7 ? 0.22 : 1)
        c.fillStyle = p.c
        if (p.s === "bit") { c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, Math.cos(p.r * 2.3)); c.fillRect(-p.z, -p.z * 0.5, p.z * 2, p.z); c.restore() }
        else if (p.s === "line") { c.strokeStyle = p.c; c.lineWidth = p.z; c.lineCap = "round"; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * 0.07, p.y - p.vy * 0.07); c.stroke() }
        else spark(c, p.x, p.y, p.z)
      }
      // The shimmer that stays: four-point glints around the card, each on its own clock.
      if (t > at) for (let i = 0; i < 46; i++) {
        const slide = clamp(t - 1.75), size = g.c + (g.s - g.c) * slide
        const a = i * 2.39996, r = (170 + ((i * 73) % 330)) * size, cx = g.x + g.dx * slide, cy = g.y + (g.tall ? g.dy : 60) * slide
        const x = cx + Math.cos(a + t * 0.03) * r * 1.02, y = cy + Math.sin(a + t * 0.03) * r * 0.92, b = Math.pow(Math.max(0, Math.sin(t * (0.7 + (i % 5) * 0.16) + i * 1.7)), 5)
        if (b < 0.03 || (g.tall ? y > g.of - 14 : x > 590)) continue
        c.globalAlpha = b * Math.min(1, (t - at) * 1.5); c.fillStyle = FOIL[i % 7]
        spark(c, x, y, (5 + (i % 4) * 4.5 * b) * (g.tall ? 0.75 : 1))
      }
      c.globalAlpha = 1
    }
    this.last = now
    if (!still && (open || mode === "star")) this.run()
  }

  private blast() {
    const { mode, g } = this, n = mode === "confetti" ? 190 : mode === "streak" ? 80 : 70, R = Math.random, x = g.x, y = g.y, f = g.tall ? 0.72 : 1
    for (let i = 0; i < n; i++) {
      const c = FOIL[i % 7]
      if (mode === "confetti") {
        const a = -Math.PI / 2 + (R() - 0.5) * 2.5, v = (500 + R() * 1150) * f
        this.parts.push({ s: i % 5 ? "bit" : "star", x, y: y + 40, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 420, d: 0.965, z: (4 + R() * 6) * f, r: R() * 6, w: (R() - 0.5) * 9, l: 2.6 + R() * 2.6, c })
      } else if (mode === "streak") {
        const a = -Math.PI / 2 + (R() - 0.5) * 1.1, v = (600 + R() * 1100) * f
        this.parts.push({ s: i % 4 ? "line" : "star", x: x + (R() - 0.5) * 190 * f, y: y + 40, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 160, d: 0.975, z: i % 4 ? 2 + R() * 2.5 : 9, r: 0, w: 0, l: 0.7 + R() * 1.5, c })
      } else {
        const a = R() * 6.283, v = (260 + R() * 900) * f
        this.parts.push({ s: i % 3 ? "line" : "star", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0, d: 0.955, z: i % 3 ? 2 : 10, r: 0, w: 0, l: 0.8 + R() * 1.3, c })
      }
    }
  }

  private star(c: CanvasRenderingContext2D, s: number, t: number, open: boolean) {
    const { g } = this, slide = ease(t - 1.75), size = g.c + (g.s - g.c) * slide
    const S = 208 * g.c, ry = open ? 0 : Math.sin(s * 0.8) * 0.62, cy = Math.cos(ry), sy = Math.sin(ry)
    const ox = g.x + g.dx * slide, oy = g.y - 4 + (open ? (g.tall ? g.dy + 4 : 78) * slide : 0)
    this.dots.forEach((d, i) => {
      const w = 1 + 0.035 * Math.sin(s * 2.2 + d.a), X = (d.x * cy + d.z * sy) * w, Z = d.z * cy - d.x * sy, p = 1 / (1 - Z * 0.28)
      let x = X * S * p, y = d.y * S * p * w, r = 3.5 * g.c * p * (1 + 0.18 * Math.sin(s * 3 + i))
      if (open) {
        const suck = ease(t / 0.6), out = ease((t - 0.62) / 0.75 - d.k * 0.2), a = Math.atan2(y, x), q = Math.hypot(x, y) * (1 - 0.72 * suck)
        const h = (i * 0.7548777) % 1, ring = (232 + h * h * 170 + 7 * Math.sin(s * 1.3 + i * 5)) * size, n = Math.sin(i * 12.9898 + 4.1) * 43758.5453
        const b = (n - Math.floor(n)) * 6.2832 + t * (0.2 - h * 0.1) + suck * 1.4
        x = q * Math.cos(a + suck * 2.4) * (1 - out) + Math.cos(b) * ring * out
        y = q * Math.sin(a + suck * 2.4) * (1 - out) + Math.sin(b) * ring * 0.96 * out
        r = r * (1 - 0.35 * out) * (1 + 0.5 * Math.max(0, Math.sin(s * 2 + i * 1.7)) * out)
        c.globalAlpha = (1 - 0.5 * out * d.k) * (1 - slide * clamp(g.tall ? (oy + y - g.of + 44) / 40 : (ox + x - 520) / 60))
      } else c.globalAlpha = 0.55 + 0.45 * clamp(0.6 + Z)
      c.fillStyle = open ? FOIL[i % 7] : "#171717"
      c.beginPath(); c.arc(ox + x, oy + y, r, 0, 6.2832); c.fill()
    })
    c.globalAlpha = 1
  }
}
