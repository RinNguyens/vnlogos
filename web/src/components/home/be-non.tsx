// Bé Nón: a kid from the Mekong delta who lives on the top edge of the install box. The outfit is
// one Nam Bộ set, not a pile of "Vietnam" stamps: a nón lá with a soft quai, an áo bà ba (side
// slits, a placket of cloth buttons, two low pockets), a black-and-white khăn rằn knotted at the
// neck, indigo trousers rolled at the shin and dép kẹp. Light comes from the top left.
// Drawn on a canvas each frame. Walks (dust when running), blinks, glances around, sits with legs
// dangling and nods off, takes the hat off to fan (and sweats), follows the pointer and waves when
// it comes close. Copying the command makes it jump (gold dots burst, the hat pops, it lands with
// a squash); picking a package manager sends it running to that tab; clicking it gets a bow with
// the hat. The label above the box is a step: walking to it, the kid climbs up and walks along
// the top of the words, and hops back down to the box. Reduced motion: it stands still.
import { useEffect, useRef, type ReactNode } from "react"
import { useT } from "@/lib/i18n"

const W = 156, H = 152, SINK = 18 // canvas size; SINK px of it hang below the box's top edge
const S = 1.3 // drawing scale: the kid is ~56 units tall
const INK = "#2a1d14"
const SKIN = "#f6d1a4", SKIN_SH = "#e2ac7e", CHEEK = "#ff9478"
const SHIRT = "#d8452e", SHIRT_SH = "#a9301c", SHIRT_HI = "#ef7556", BUTTON = "#f6e2c0"
const PANTS = "#3f4f8f", PANTS_SH = "#334178", PANTS_IN = "#6575b8"
const STRAW = "#edc979", STRAW_SH = "#cf9f52", STRAW_HI = "#fbe7b0", RIB = "#a87638", UNDER = "#b8873f"
const HAIR_HI = "#6a5241", STRAP = "#9c2a1e", SOLE = "#efe6d2", DEP = "#3b78c4", SWEAT = "#9fd0f2", DUST = "#cdbb98"
const DOTS = ["#e7b14c", "#e7b14c", "#d8452e", "#f2cf7e"]

type Pt = [number, number]
type Mode = "idle" | "walk" | "sit" | "fan" | "wave" | "jump" | "bow" | "hop" | "climb" | "drop"
type Face = "open" | "blink" | "happy" | "wince" | "o" | "sleep"
type Fill = string | CanvasPattern

const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const f2 = (n: number) => +n.toFixed(2)
const ease = (v: number) => v * v * (3 - 2 * v)

// A point on, and the tangent of, a quadratic curve; and the curve cut at t.
const qAt = (a: Pt, b: Pt, c: Pt, t: number): Pt => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]]
const qTan = (a: Pt, b: Pt, c: Pt, t: number): Pt => [2 * (1 - t) * (b[0] - a[0]) + 2 * t * (c[0] - b[0]), 2 * (1 - t) * (b[1] - a[1]) + 2 * t * (c[1] - b[1])]

function curve(c: CanvasRenderingContext2D, a: Pt, ctrl: Pt, b: Pt, col: Fill, w: number, line = 2.6) {
  c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(ctrl[0], ctrl[1], b[0], b[1])
  if (line) { c.strokeStyle = INK; c.lineWidth = w + line; c.stroke() }
  c.strokeStyle = col; c.lineWidth = w; c.stroke()
}
/** A limb from a to b, cut at t: cloth up to the cut, a cuff band across it, then what shows below. */
function limb(c: CanvasRenderingContext2D, a: Pt, ctrl: Pt, b: Pt, cloth: string, w: number, cut: number, cuff: string, below: string | null) {
  const m = qAt(a, ctrl, b, cut), tan = qTan(a, ctrl, b, cut)
  if (below) curve(c, m, qAt(a, ctrl, b, (1 + cut) / 2), b, below, w * 0.62, 2.2)
  curve(c, a, [lerp(a[0], ctrl[0], cut), lerp(a[1], ctrl[1], cut)], m, cloth, w)
  c.save(); c.translate(m[0], m[1]); c.rotate(Math.atan2(tan[1], tan[0]))
  c.beginPath(); c.roundRect(-1.1, -(w + 1.6) / 2, 2.2, w + 1.6, 0.8)
  c.fillStyle = cuff; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.1; c.stroke()
  c.restore()
}
function blob(c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: Fill, line = 1.4) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill()
  if (line) { c.strokeStyle = INK; c.lineWidth = line; c.stroke() }
}
function shape(c: CanvasRenderingContext2D, d: string, fill: Fill | null, line = 1.5, stroke: string = INK, alpha = 1) {
  const p = new Path2D(d)
  c.globalAlpha = alpha
  if (fill) { c.fillStyle = fill; c.fill(p) }
  if (line) { c.strokeStyle = stroke; c.lineWidth = line; c.stroke(p) }
  c.globalAlpha = 1
}

/** Khăn rằn: a small black-and-white check, as a fill pattern. */
function checks(): CanvasPattern | string {
  const p = document.createElement("canvas")
  p.width = p.height = 6
  const g = p.getContext("2d")
  if (!g) return "#555"
  g.fillStyle = "#f3ecdc"; g.fillRect(0, 0, 6, 6)
  g.fillStyle = "rgba(42,29,20,.55)"; g.fillRect(0, 0, 3, 6); g.fillRect(0, 0, 6, 3)
  g.fillStyle = INK; g.fillRect(0, 0, 3, 3)
  const pat = g.createPattern(p, "repeat")
  if (!pat) return "#555"
  pat.setTransform(new DOMMatrix().scale(0.42))
  return pat
}

// The nón lá, rim centre at 0,0, tip up. Underside showing below the rim (lòng nón), a shaded right
// flank and a lit left edge, ribs that start at staggered heights, two rings (more reads as a
// tower), a thicker rim hoop. The quai, when the hat is off, hangs from the rim by gravity.
const HAT = "M-17.5 0Q0 3 17.5 0L0.8 -14.2Q0 -15 -0.8 -14.2Z"
const RIBS: [number, number][] = [[-12.5, 0.2], [-8, 0.34], [-3.6, 0.1], [0.8, 0.28], [5.2, 0.14], [9.6, 0.36], [13.6, 0.22]]
function hat(c: CanvasRenderingContext2D, rot: number, strap: number) {
  shape(c, "M-17.5 0Q0 3 17.5 0Q0 5.2 -17.5 0Z", UNDER, 1.2)
  const p = new Path2D(HAT)
  c.fillStyle = STRAW; c.fill(p)
  c.save(); c.clip(p)
  shape(c, "M0 -15L17.5 0Q9 2.8 1.5 3Z", STRAW_SH, 0, INK, 0.75)
  shape(c, "M-1.6 -12.6L-14.4 -1.2", null, 1.5, STRAW_HI, 0.9)
  c.strokeStyle = RIB; c.lineWidth = 0.7; c.globalAlpha = 0.5
  for (const [bx, k] of RIBS) { const s = qAt([0, -14.6], [bx / 2, -6], [bx, 2.6], k); c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(bx, 2.6); c.stroke() }
  c.globalAlpha = 0.65; c.lineWidth = 0.8
  for (const k of [0.36, 0.68]) {
    const y = -14.2 * k + 1.5 * (1 - k), hw = 17.5 * (1 - k)
    c.beginPath(); c.moveTo(-hw, y); c.quadraticCurveTo(0, y + 3 * (1 - k), hw, y); c.stroke()
  }
  c.globalAlpha = 1
  c.restore()
  c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke(p)
  shape(c, "M-17.3 0.1Q0 3.1 17.3 0.1", null, 2.3)
  if (strap > 0.05) {
    // Gravity (0,1) in the hat's turned frame, so the quai sags down whatever the hat's angle.
    const g: Pt = [Math.sin(rot), Math.cos(rot)]
    const a: Pt = [-8, 1.8], b: Pt = [8, 1.8]
    const m: Pt = [g[0] * 15 - g[1] * 2.5, 1.8 + g[1] * 15 + g[0] * 2.5]
    c.globalAlpha = strap
    shape(c, `M${a[0]} ${a[1]}Q${f2(m[0])} ${f2(m[1])} ${b[0]} ${b[1]}`, null, 1, STRAP)
    c.globalAlpha = 1
  }
}

type Pose = {
  dir: number; jump: number; body: number; lean: number; sit: number; squash: number; now: number
  legs: [Pt, Pt]; arms: [Pt, Pt]; face: Face; look: Pt; scarf: number; sweat: number; check: Fill
  hat: { x: number; y: number; rot: number; on: number; loose: number }
}

function drawKid(c: CanvasRenderingContext2D, P: Pose) {
  c.lineCap = "round"; c.lineJoin = "round"
  // Ground shadow on the box's edge; it shrinks as the kid leaves the ground.
  const lift = clamp(1 - P.jump / 24, 0.35, 1)
  c.globalAlpha = 0.18 * lift; blob(c, 0, 0.4, 11 * lift, 1.9 * lift, INK, 0); c.globalAlpha = 1

  c.save(); c.translate(0, -P.jump); c.scale(1 + P.squash, 1 - P.squash)
  // Legs: indigo trousers rolled up at the shin, bare ankles, dép kẹp with a blue thong.
  const hipY = -12 + P.body
  P.legs.forEach(([fx, fy], i) => {
    const hx = i ? 3.6 : -3.6
    const mid: Pt = [(hx + fx) / 2, (hipY + fy) / 2]
    const ctrl: Pt = [lerp(mid[0], fx, P.sit), lerp(mid[1], hipY + 1, P.sit)]
    const toe = fx + P.dir * 0.9
    blob(c, toe + P.dir * 0.2, fy - 0.2, 3.4, 1.15, SOLE, 1.1)
    limb(c, [hx, hipY], ctrl, [fx, fy - 1.8], i ? PANTS_SH : PANTS, 3.9, 0.72, PANTS_IN, SKIN)
    blob(c, toe, fy - 1.3, 2.5, 1.5, SKIN, 1.2)
    shape(c, `M${f2(toe - 1.9)} ${f2(fy - 0.4)}Q${f2(toe + P.dir * 0.4)} ${f2(fy - 3.1)} ${f2(toe + 2)} ${f2(fy - 0.5)}`, null, 1.3, DEP)
  })

  // Upper body, in body space.
  c.save(); c.translate(0, P.body); c.rotate(P.lean)
  // Sleeves first, so the shoulders tuck under the áo; a cuff at the wrist.
  P.arms.forEach(([ax, ay], i) => {
    const s = i ? 1 : -1, sh: Pt = [s * 6.2, -23.4]
    limb(c, sh, [sh[0] + s * 3 + (ax - sh[0]) * 0.4, (sh[1] + ay) / 2 + 1.5], [ax, ay], i ? "#c63c26" : SHIRT, 3.3, 0.84, SHIRT_SH, null)
  })
  // Áo bà ba: flared a little, slit at both sides of the hem.
  const AO = "M-6.5 -25Q0 -27 6.5 -25L8 -16.6L7.1 -15.7L8.6 -13.4Q0 -10.5 -8.6 -13.4L-7.1 -15.7L-8 -16.6Z"
  const ao = new Path2D(AO)
  c.fillStyle = SHIRT; c.fill(ao)
  c.save(); c.clip(ao)
  shape(c, "M3.4 -27Q5.6 -19 4.4 -10L12 -10V-27Z", SHIRT_SH, 0, INK, 0.5)
  shape(c, "M-5.1 -23.7Q-6.5 -19 -6.7 -14.8", null, 1.1, SHIRT_HI, 0.9)
  shape(c, "M0 -24.6V-11.8", null, 0.8, SHIRT_SH)
  shape(c, "M-5.9 -16.7h3.5v2.7h-3.5zM2.6 -16.7h3.5v2.7h-3.5z", null, 0.75, SHIRT_SH)
  shape(c, "M-5.6 -21.4Q-4.4 -20.6 -3.6 -21.5M5.6 -21.4Q4.4 -20.6 3.6 -21.5M-3 -12.6Q0 -13.4 2.4 -12.4", null, 0.7, INK, 0.35)
  c.restore()
  c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke(ao)
  for (const y of [-21.4, -18.4, -15.4]) blob(c, 0, y, 0.72, 0.72, BUTTON, 0.5)
  P.arms.forEach(([ax, ay]) => blob(c, ax, ay, 2.2, 2.2, SKIN, 1.3))
  // Khăn rằn around the neck (the knot and tails go on after the head).
  shape(c, "M-5.9 -26.6Q0 -23.4 5.9 -26.6L6.3 -24.2Q0 -20.8 -6.3 -24.2Z", P.check, 1.2)

  // Head: ears behind it, a shaded right cheek, the hat's shadow on the brow.
  const [lx, ly] = P.look
  for (const s of [-1, 1]) {
    blob(c, s * 8.7 - lx * 0.3, -32.4, 1.9, 2.1, SKIN, 1.2)
    shape(c, `M${s * 8.9 - lx * 0.3} -33.4Q${s * 8} -32.4 ${s * 8.9 - lx * 0.3} -31.4`, null, 0.6, SKIN_SH)
  }
  blob(c, 0, -34, 9, 9, SKIN, 0)
  c.save()
  c.beginPath(); c.arc(0, -34, 9, 0, Math.PI * 2); c.clip()
  c.beginPath(); c.arc(0, -34, 9.2, 0, Math.PI * 2); c.arc(-2, -35.4, 9.2, 0, Math.PI * 2)
  c.globalAlpha = 0.5; c.fillStyle = SKIN_SH; c.fill("evenodd")
  c.globalAlpha = 0.16 * P.hat.on; blob(c, 0, -37.6, 10.5, 2.8, INK, 0)
  c.restore(); c.globalAlpha = 1
  blob(c, 0, -34, 9, 9, "rgba(0,0,0,0)", 1.6)
  // Hair: a bowl cut with sideburns, a sheen on the lit side and a cowlick (seen with the hat off).
  shape(c, "M-9.1 -33.4A9.2 9.2 0 0 1 9.1 -33.4L7.8 -35.9Q6.1 -34.3 4.3 -36.3Q2.2 -34.4 0 -36.4Q-2.2 -34.4 -4.3 -36.3Q-6.1 -34.3 -7.8 -35.9Z", INK, 0)
  shape(c, "M-9 -33.6L-8.3 -30.4L-7.3 -33.4ZM9 -33.6L8.3 -30.4L7.3 -33.4Z", INK, 0)
  shape(c, "M-6.6 -39.6Q-3.4 -42.2 0.6 -42.4", null, 1, HAIR_HI)
  shape(c, "M0.4 -42.9Q1.6 -45.8 4 -44.4", null, 1.3)
  // Face.
  c.globalAlpha = 0.5
  blob(c, -5.7 + lx * 0.8, -29.5, 2.1, 1.25, CHEEK, 0); blob(c, 5.7 + lx * 0.8, -29.5, 2.1, 1.25, CHEEK, 0)
  c.globalAlpha = 1
  for (const s of [-1, 1]) shape(c, `M${f2(s * 5.1 + lx * 0.8)} -29.1l0.7 -0.9M${f2(s * 6.2 + lx * 0.8)} -29.1l0.7 -0.9`, null, 0.55, "#e0614a")
  const ey = -32.4 + ly * 1.1, mx = lx * 1.2
  for (const s of [-1, 1]) {
    const ex = s * 3.3 + lx * 1.6
    const by = P.face === "o" ? ey - 4.1 : P.face === "happy" ? ey - 3.5 : ey - 3.1
    if (P.face === "wince") shape(c, `M${ex - s * 1.6} ${by - 0.4}L${ex + s * 1.1} ${by + 0.5}`, null, 0.9)
    else if (P.face === "sleep") shape(c, `M${ex - 1.3} ${by + 0.2}Q${ex} ${by - 0.3} ${ex + 1.3} ${by + 0.2}`, null, 0.8)
    else shape(c, `M${ex - 1.4} ${by}Q${ex} ${by - 0.9} ${ex + 1.4} ${by}`, null, 0.9)
    if (P.face === "blink") shape(c, `M${ex - 1.5} ${ey}H${ex + 1.5}`, null, 1.4)
    else if (P.face === "happy") shape(c, `M${ex - 1.8} ${ey + 0.9}Q${ex} ${ey - 1.9} ${ex + 1.8} ${ey + 0.9}`, null, 1.4)
    else if (P.face === "sleep") shape(c, `M${ex - 1.6} ${ey - 0.2}Q${ex} ${ey + 1.3} ${ex + 1.6} ${ey - 0.2}`, null, 1.2)
    else if (P.face === "wince") shape(c, `M${ex - s * 1.6} ${ey - 1.5}L${ex + s * 1.2} ${ey}L${ex - s * 1.6} ${ey + 1.5}`, null, 1.4)
    else {
      blob(c, ex, ey, P.face === "o" ? 1.45 : 1.25, P.face === "o" ? 2 : 1.75, INK, 0)
      blob(c, ex - 0.45, ey - 0.7, 0.45, 0.45, "#fff", 0)
    }
  }
  shape(c, `M${f2(mx - 0.6)} -30.3Q${f2(mx + 0.2)} -29.6 ${f2(mx + 0.8)} -30.3`, null, 0.8, SKIN_SH)
  if (P.face === "happy") {
    shape(c, `M${mx - 2.6} -28.6Q${mx} -24.9 ${mx + 2.6} -28.6Z`, "#8a2b1c", 1.2)
    blob(c, mx + 0.4, -26.6, 1.1, 0.6, "#ff8a7a", 0)
  } else if (P.face === "o") blob(c, mx, -27.7, 1.2, 1.4, "#8a2b1c", 1.1)
  else if (P.face === "sleep") blob(c, mx + 0.3, -27.9, 0.7, 0.8, "#8a2b1c", 0.9)
  else if (P.face === "wince") shape(c, `M${mx - 2.4} -27.5Q${mx - 1.2} -28.7 ${mx} -27.5Q${mx + 1.2} -26.3 ${mx + 2.4} -27.5`, null, 1.2)
  else shape(c, `M${mx - 2.2} -28.4Q${mx} -26.5 ${mx + 2.2} -28.4`, null, 1.3)
  // Sweat, on the temple away from the fanning hand.
  if (P.sweat > 0.05) {
    const sx = -P.dir * 7.6, sy = -36 + ((P.now * 0.004) % 1) * 4
    c.globalAlpha = P.sweat
    shape(c, `M${sx} ${f2(sy - 2.2)}Q${sx + 1.5} ${f2(sy)} ${sx} ${f2(sy + 1)}Q${sx - 1.5} ${f2(sy)} ${sx} ${f2(sy - 2.2)}Z`, SWEAT, 0.8)
    c.globalAlpha = 1
  }
  // The quai, when the hat sits on the head: a soft ribbon that drops below the chin, slack and a
  // little off-centre (hugging the jaw it framed the face), tucked behind the scarf's knot.
  if (P.hat.on > 0.5) shape(c, `M-8.1 -36.4Q${f2(-6.8 + P.dir * 0.4)} -23.2 ${f2(P.dir * 1.4)} -23.4Q${f2(6.6 + P.dir * 0.4)} -24 8.1 -36.4`, null, 0.75, STRAP, 0.85 * P.hat.on)
  // The khăn rằn's knot sits off-centre; its two tails hang from it and trail behind the walk.
  const K: Pt = [P.dir * 2.6, -23.2]
  for (const [dx, dy, w] of [[0.6, 6.6, 2.3], [3.2, 5.2, 2]] as const) {
    const end: Pt = [K[0] + P.dir * dx + P.scarf * (1 + dx * 0.25), K[1] + dy]
    curve(c, K, [K[0] + P.dir * dx * 0.4 + P.scarf * 0.3, K[1] + dy * 0.5], end, P.check, w, 2.4)
  }
  blob(c, K[0], K[1], 1.7, 1.5, P.check, 1.1)
  // The quai, when the hat sits on the head: a soft ribbon along the jaw, a little slack on one side.
  c.save(); c.translate(P.hat.x, P.hat.y); c.rotate(P.hat.rot); hat(c, P.hat.rot + P.lean, P.hat.loose); c.restore()
  c.restore()
  c.restore()
}

type Bit = { kind: "dot" | "puff" | "z"; x: number; y: number; vx: number; vy: number; r: number; col: string; t: number; life: number }

/** `step`: the id of an element just above the box (its label) that the kid can climb onto. */
export function BeNon({ children, step }: { children: ReactNode; step?: string }) {
  const t = useT()
  const tRef = useRef(t)
  tRef.current = t
  const wrap = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const hit = useRef<HTMLSpanElement>(null)
  const bub = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const box = wrap.current, canvas = cv.current, hitEl = hit.current, bubEl = bub.current
    if (!box || !canvas || !hitEl || !bubEl) return
    const c = canvas.getContext("2d")
    if (!c) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1))
    canvas.width = W * dpr; canvas.height = H * dpr
    const check = checks()

    // Two floors, in px from the box's top left: the box's top edge (y 0), and the top of the step
    // (stepY, above it), which runs from its left edge to `ledge`. Climbing starts UP px right of
    // the ledge; the hop down starts DOWN px left of it. Nobody stands in between.
    const UP = 9, DOWN = 6
    let width = box.clientWidth, minX = 18, maxX = width - 18, ledge = -1, stepY = 0
    const measure = () => {
      width = box.clientWidth
      const r = box.getBoundingClientRect()
      const a = step ? document.getElementById(step)?.getBoundingClientRect() : undefined
      maxX = width - 18
      if (a && a.width > 30 && a.bottom <= r.top + 2 && a.right - r.left < maxX - 60) {
        ledge = a.right - r.left; stepY = a.top - r.top; minX = Math.max(a.left - r.left + 12, 12)
      } else { ledge = -1; stepY = 0; minX = 18 }
    }
    measure()
    const fix = (tx: number) => {
      tx = clamp(tx, minX, maxX)
      if (ledge > 0 && tx > ledge - DOWN - 4 && tx < ledge + UP + 4) tx = tx < ledge ? ledge - DOWN - 4 : ledge + UP + 4
      return tx
    }

    let now = performance.now()
    let x = fix(lerp(Math.max(minX, ledge), maxX, 0.62)), dir = -1, prevDir = -1, speed = 34, target = x
    let mode: Mode = "idle", t0 = now, dur = 900, last: Mode = "idle"
    let phase = 0, walkK = 0, sitK = 0, fanK = 0, bowK = 0
    let arms: [Pt, Pt] = [[-10, -14.5], [10, -14.5]]
    let look: Pt = [0, 0]
    let blinkAt = now + rand(1800, 4200), blink2 = 0, faceSet: Face | null = null, faceUntil = 0
    let mouse: { x: number; y: number; at: number } | null = null
    let waved = 0, clicks: number[] = []
    let onArrive: (() => void) | null = null
    // Springs: the hat and the scarf lag behind turns and landings.
    let wob = 0, wobV = 0, landAt = -1e9, dustAt = 0, zAt = 0
    // Which floor it is on, the ground's height in px, and where a climb or a hop runs from and to.
    let onStep = false, gY = 0, cx0 = 0, cx1 = 0
    const bits: Bit[] = []
    let bubbleUntil = 0

    const say = (text: string, ms = 1500) => {
      bubEl.textContent = text
      bubEl.dataset.on = "1"
      bubbleUntil = now + ms
    }
    const face = (f: Face, ms: number) => { faceSet = f; faceUntil = now + ms }
    const set = (m: Mode, ms: number) => {
      if ((mode === "jump" || mode === "hop" || mode === "drop") && m !== mode) { landAt = now; wobV += mode === "hop" ? 5 : 9; puffs(mode === "hop" ? 3 : 5) }
      last = mode; mode = m; t0 = now; dur = ms
    }
    const walkTo = (tx: number, sp = 34, then: (() => void) | null = null) => {
      target = fix(tx); speed = sp; onArrive = then
      if (Math.abs(target - x) < 3) { then?.(); if (!then) next(); return }
      set("walk", 1e9)
    }
    function next() {
      onArrive = null
      const r = Math.random()
      if (last === "sit" || last === "fan" || r < 0.46) {
        let tx = rand(minX, maxX)
        if (Math.abs(tx - x) < 50) tx = x < (minX + maxX) / 2 ? Math.min(maxX, x + rand(60, 140)) : Math.max(minX, x - rand(60, 140))
        walkTo(tx)
      } else if (r < 0.64) set("idle", rand(1000, 2800))
      // No sitting on the step: the legs would dangle over the label's words.
      else if (r < 0.84 && !onStep) set("sit", rand(3600, 8000))
      else set("fan", rand(2800, 4200))
    }

    const burst = () => {
      for (let i = 0; i < 14; i++) {
        const a = -Math.PI / 2 + rand(-1.3, 1.3), v = rand(60, 135)
        bits.push({ kind: "dot", x: x / S, y: -52 + gY / S, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(1.2, 2.5), col: DOTS[i % DOTS.length], t: now, life: 1.1 })
      }
    }
    function puffs(n: number, back = 0) {
      for (let i = 0; i < n; i++) {
        const side = back || (i % 2 ? 1 : -1)
        bits.push({ kind: "puff", x: x / S + side * rand(2, 6), y: -0.8 + gY / S, vx: side * rand(8, 22), vy: -rand(3, 9), r: rand(1.3, 2), col: DUST, t: now, life: rand(0.35, 0.55) })
      }
    }

    const frame = (time: number) => {
      const dt = Math.min(0.05, (time - now) / 1000)
      now = time
      const u = clamp((now - t0) / dur, 0, 1)
      const k = (rate: number) => Math.min(1, dt * rate)
      const asleep = mode === "sit" && now - t0 > 2600

      // Pointer: eyes follow it; close by, the kid turns and waves (or wakes with a start).
      const r = box.getBoundingClientRect()
      const head: Pt = [r.left + x, r.top + gY + (-34 + sitK * 11) * S]
      let lookGoal: Pt = mode === "walk" ? [dir * 0.6, 0] : asleep ? [0, 0.6] : [0, 0]
      let near = false
      if (mouse && now - mouse.at < 4000) {
        const dx = mouse.x - head[0], dy = mouse.y - head[1], d = Math.hypot(dx, dy)
        if (d < 320 && !asleep) {
          near = true
          lookGoal = [clamp(dx / 90, -1, 1), clamp(dy / 90, -1, 1)]
          if (mode !== "walk" && Math.abs(dx) > 8) dir = Math.sign(dx)
          if (d < 70 && now - waved > 6000 && (mode === "idle" || mode === "walk" || mode === "sit")) {
            waved = now; set("wave", 1500); face("happy", 1500)
          }
        } else if (asleep && d < 90) {
          set("hop", 460); face("o", 900); say(tRef.current("Huh?", "Hả?"), 900); waved = now
        }
      }
      // Alone and idle, it glances the other way now and then.
      if (mode === "idle" && !near && Math.random() < dt * 0.5) dir = -dir
      look = [lerp(look[0], lookGoal[0], k(8)), lerp(look[1], lookGoal[1], k(8))]

      if (ledge < 0) onStep = false
      const arrive = () => { const f = onArrive; onArrive = null; if (f) f(); else next() }
      if (mode === "walk") {
        const d = target - x
        if (ledge > 0 && !onStep && target < ledge && x <= ledge + UP + 0.5) { cx0 = x; cx1 = ledge - DOWN - 6; dir = -1; set("climb", speed > 50 ? 760 : 1050) }
        else if (ledge > 0 && onStep && target > ledge && x >= ledge - DOWN - 0.5) { cx0 = x; cx1 = ledge + UP + 7; dir = 1; set("drop", 460) }
        else if (Math.abs(d) < 1.5) { x = target; arrive() }
        else {
          dir = Math.sign(d); const st = Math.min(Math.abs(d), speed * dt); x += dir * st; phase += st * (speed > 50 ? 0.2 : 0.17)
          if (ledge > 0) x = onStep ? Math.min(x, ledge - DOWN) : Math.max(x, ledge + UP)
          if (speed > 50 && now - dustAt > 85) { dustAt = now; puffs(1, -dir) }
        }
      } else if (mode === "climb" || mode === "drop") {
        // A climb eases x over and the ground up; a hop down arcs over the gap.
        // Climb: grab the edge, pull up to it (0.2–0.62), knee over and stand (0.62–0.95).
        x = mode === "drop" ? lerp(cx0, cx1, u) : u < 0.62 ? lerp(cx0, ledge + 4, ease(clamp((u - 0.2) / 0.42, 0, 1))) : lerp(ledge + 4, cx1, ease(clamp((u - 0.62) / 0.33, 0, 1)))
        if (u >= 1) {
          onStep = mode === "climb"; x = cx1
          if (onStep) face("happy", 700)
          if (Math.abs(target - x) > 2) set("walk", 1e9)
          else { set("idle", 300); arrive() }
        }
      } else if (u >= 1) {
        if (mode === "jump" || mode === "bow" || mode === "hop" || mode === "wave") set("idle", rand(500, 1400))
        else next()
      }
      x = clamp(x, minX, maxX)
      const climbing = mode === "climb"
      const lift = !climbing ? 0 : u < 0.62 ? ease(clamp((u - 0.2) / 0.42, 0, 1)) * 0.65 : 0.65 + ease(clamp((u - 0.62) / 0.33, 0, 1)) * 0.35
      gY = climbing ? lerp(0, stepY, lift) : mode === "drop" ? lerp(stepY, 0, ease(u)) : onStep ? stepY : 0
      if (dir !== prevDir) { wobV += dir * 6; prevDir = dir }
      wobV += (-wob * 140 - wobV * 9) * dt; wob += wobV * dt

      walkK = lerp(walkK, mode === "walk" ? 1 : 0, k(10))
      sitK = lerp(sitK, mode === "sit" ? 1 : 0, k(7))
      fanK = lerp(fanK, mode === "fan" ? 1 : 0, k(6))
      bowK = lerp(bowK, mode === "bow" ? 1 : 0, k(9))
      if (walkK < 0.02) phase = 0

      // Face: a set face wins, then sleep and fanning, else blink now and then (twice, sometimes).
      if (now > blinkAt) { blinkAt = now + rand(2200, 5200); blink2 = Math.random() < 0.3 ? now + 230 : 0 }
      let f: Face = now > blinkAt - 120 || (blink2 && now > blink2 && now < blink2 + 110) ? "blink" : "open"
      if (climbing && u > 0.25 && u < 0.78) f = "wince"
      else if (mode === "drop" && u < 0.6) f = "o"
      else if (faceSet && now < faceUntil) f = faceSet
      else if (asleep) f = "sleep"
      else if (mode === "fan") f = "happy"
      if (asleep && now - zAt > 1100) { zAt = now; bits.push({ kind: "z", x: x / S + dir * 6, y: -40 + gY / S, vx: dir * 5, vy: -14, r: rand(1.6, 2.3), col: INK, t: now, life: 1.6 }) }

      const jump = mode === "jump" ? Math.sin(Math.PI * u) * 17 : mode === "hop" ? Math.sin(Math.PI * u) * 7 : mode === "drop" ? Math.sin(Math.PI * u) * 9 : 0
      const nod = asleep ? (Math.sin(now * 0.0021) * 0.5 + 0.5) * 1.4 : 0
      const bob = -Math.abs(Math.sin(phase)) * 1.4 * walkK + Math.sin(now * 0.003) * 0.35 * (1 - walkK)
      const body = bob + sitK * 11 + nod + (climbing ? Math.sin(Math.PI * u) * 2.4 : 0)
      const sinceLand = (now - landAt) / 1000
      const squash = (mode === "jump" ? -0.07 * Math.sin(Math.PI * u) : 0) + (sinceLand < 0.24 ? 0.13 * (1 - sinceLand / 0.24) * Math.cos(sinceLand * 26) : 0)

      const legs = [0, 1].map((i) => {
        const s = i ? 1 : -1, o = Math.sin(phase + i * Math.PI)
        const wx = s * lerp(4.2, 3.4, walkK) + o * 4.4 * dir * walkK
        const wy = -Math.max(0, Math.cos(phase + i * Math.PI)) * 2.8 * walkK + (mode === "jump" ? -Math.sin(Math.PI * u) * 3 : 0)
        const swing = asleep ? 0.6 : 1.8
        const sx = s * 4.4 + dir * 6.5, sy = 9 + Math.sin(now * 0.005 + i * 2.1) * swing
        return [lerp(wx, sx, sitK), lerp(wy, sy, sitK)] as Pt
      }) as [Pt, Pt]
      // World px (box space) → the kid's own units, for feet and hands that hold onto the step.
      const local = (wx: number, wy: number): Pt => [(wx - x) / S, (wy - gY) / S]
      if (climbing) {
        // The step is above the hips (short chibi legs), so this is a real climb: feet leave the
        // box as the arms pull, kick in the air, then the front knee goes over the edge.
        const fi = dir < 0 ? 0 : 1
        const stand = ease(clamp((u - 0.8) / 0.15, 0, 1)), air = clamp((u - 0.2) / 0.12, 0, 1)
        const kick = (i: number): Pt => { const w = now * 0.035 + i * Math.PI; return [(i ? 2.6 : -2.6) + Math.sin(w) * 1.3, -1.2 - Math.max(0, Math.sin(w)) * 2.6] }
        const home = (i: number): Pt => [(i ? 1 : -1) * 4.2, 0]
        for (const i of [0, 1]) {
          const floor = local(cx0 + (i ? 1 : -1) * 4.2 * S, 0), k2 = kick(i)
          let p: Pt = [lerp(floor[0], k2[0], air), lerp(floor[1], k2[1], air)]
          if (i === fi) {
            const kn = ease(clamp((u - 0.55) / 0.25, 0, 1)), top = local(ledge - 4, stepY)
            p = [lerp(p[0], top[0], kn), lerp(p[1], top[1], kn) - Math.sin(Math.PI * kn) * 3]
          }
          legs[i] = [lerp(p[0], home(i)[0], stand), lerp(p[1], home(i)[1], stand)]
        }
      }
      if (mode === "drop") {
        const tuck = Math.sin(Math.PI * u) * 2.8
        legs[0] = [-3.6, -tuck]; legs[1] = [3.6, -tuck * 0.7]
      }

      // Arms: each mode sets a goal for each hand; the hands ease to it.
      const goal: [Pt, Pt] = [0, 1].map((i) => {
        const s = i ? 1 : -1, o = Math.sin(phase + i * Math.PI)
        return [s * 10 - o * 2.6 * dir * walkK, -14.5 + Math.abs(o) * 0.6 * walkK] as Pt
      }) as [Pt, Pt]
      const front = dir > 0 ? 1 : 0
      if (sitK > 0.3) { goal[0] = [-6.5 + dir * 2, -13]; goal[1] = [6.5 + dir * 2, -13] }
      if (mode === "wave") goal[front] = [dir * 12.5 + Math.sin(now * 0.024) * 2.2, -37]
      if (mode === "jump") { goal[0] = [-12.5, -37]; goal[1] = [12.5, -37] }
      if (mode === "hop") { goal[0] = [-11, -22]; goal[1] = [11, -22] }
      if (mode === "bow") goal[front] = [dir * 7, -42.5]
      const fanSwing = Math.sin(now * 0.017)
      if (mode === "fan") goal[front] = [dir * 12.5, -26 + fanSwing * 1.6]
      // Climbing, both hands grip the step's edge and push the body up past it.
      if (climbing && u > 0.06 && u < 0.66) {
        const g1 = local(ledge - 2, stepY), g2 = local(ledge - 8, stepY)
        goal[0] = [g2[0], g2[1] - body]; goal[1] = [g1[0], g1[1] - body]
      }
      if (mode === "drop") { goal[0] = [-11.5, -31]; goal[1] = [11.5, -31] }
      arms = [0, 1].map((i) => [lerp(arms[i][0], goal[i][0], k(14)), lerp(arms[i][1], goal[i][1], k(14))] as Pt) as [Pt, Pt]

      // The hat: on the head, lifted for a bow, popped off by a jump, or in the hand as a fan.
      const pop = mode === "jump" ? Math.max(0, Math.sin(Math.PI * clamp(u * 1.12 - 0.06, 0, 1))) * 8 : 0
      const onHead = { x: 0, y: -38.9 - pop - bowK * 4, rot: -dir * (0.05 * walkK + 0.22 * bowK) + (mode === "jump" ? Math.sin(2 * Math.PI * u) * 0.35 : 0) + wob * 0.06 + (asleep ? 0.08 * dir : 0) }
      const hand = arms[front]
      const inHand = { x: hand[0] + dir * 1.5, y: hand[1] - 2, rot: dir * (1.25 + fanSwing * 0.38) }
      const hatOn = clamp(1 - fanK * 1.6 - bowK - pop / 3, 0, 1)
      if (climbing) onHead.rot += Math.sin(Math.PI * u) * -0.12
      const H2 = { x: lerp(onHead.x, inHand.x, fanK), y: lerp(onHead.y, inHand.y, fanK), rot: lerp(onHead.rot, inHand.rot, fanK), on: hatOn, loose: clamp(fanK * 1.4 - 0.4, 0, 1) }
      const scarf = -dir * 2.2 * walkK * (speed > 50 ? 1.5 : 1) + wob * 0.45 + Math.sin(now * 0.006) * 0.35 + (mode === "jump" ? Math.sin(Math.PI * u) * 1.5 : 0)

      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.clearRect(0, 0, W, H)
      c.save(); c.translate(W / 2, H - SINK); c.scale(S, S)
      const lean = dir * (0.05 * walkK + 0.12 * bowK) + (asleep ? dir * 0.05 : 0) + (climbing ? dir * 0.3 * Math.sin(Math.PI * clamp(u / 0.85, 0, 1)) : 0)
      drawKid(c, { dir, jump, body, lean, sit: climbing ? 0.55 : sitK, squash, now, legs, arms, face: f, look, scarf, sweat: fanK, check, hat: H2 })
      // Dots, dust and z's live in the box's space, so they stay put when the kid walks on.
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i], age = (now - b.t) / 1000, a = 1 - age / b.life
        if (a <= 0) { bits.splice(i, 1); continue }
        const bx = b.x - x / S, by = b.y - gY / S
        if (b.kind === "dot") { b.vy += 260 * dt; b.x += b.vx * dt; b.y += b.vy * dt; c.globalAlpha = a; blob(c, bx, by, b.r, b.r, b.col, 0) }
        else if (b.kind === "puff") { b.vx *= 1 - dt * 3; b.x += b.vx * dt; b.y += b.vy * dt; c.globalAlpha = a * 0.7; blob(c, bx, by, b.r * (1 + age * 3.5), b.r * (1 + age * 3.5), b.col, 0) }
        else {
          b.x += (b.vx + Math.sin(age * 5) * 6) * dt; b.y += b.vy * dt
          const z = b.r * (0.7 + age * 0.4)
          c.globalAlpha = Math.min(1, a * 1.6) * 0.75
          shape(c, `M${f2(bx - z)} ${f2(by - z)}H${f2(bx + z)}L${f2(bx - z)} ${f2(by + z)}H${f2(bx + z)}`, null, 0.9)
        }
      }
      c.globalAlpha = 1
      c.restore()

      canvas.style.transform = `translate3d(${(x - W / 2).toFixed(1)}px,${gY.toFixed(1)}px,0)`
      hitEl.style.transform = `translate3d(${(x - 15).toFixed(1)}px,${(gY + (-56 + body - jump) * S).toFixed(1)}px,0)`
      bubEl.style.transform = `translate3d(${x.toFixed(1)}px,${(gY + (-70 + body - jump) * S - 22).toFixed(1)}px,0) translateX(-50%)`
      if (bubEl.dataset.on && now > bubbleUntil) delete bubEl.dataset.on
    }

    // Loop only while the box is on screen and the tab is visible.
    // The kid's clock runs at `pace` (1, or slower from the dev hook to study a move).
    let raf = 0, seen = false, pace = 1, lt = now
    const loop = (time: number) => { frame(now + Math.min(100, time - lt) * pace); lt = time; raf = requestAnimationFrame(loop) }
    const run = () => {
      cancelAnimationFrame(raf)
      if (calm) { frame(now + 16); return }
      if (seen && !document.hidden) { lt = performance.now(); raf = requestAnimationFrame(loop) }
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run() })
    io.observe(box)
    const ro = new ResizeObserver(() => { measure(); if (calm) frame(performance.now()) })
    ro.observe(box)
    document.addEventListener("visibilitychange", run)
    const onMove = (e: PointerEvent) => { mouse = { x: e.clientX, y: e.clientY, at: now } }
    window.addEventListener("pointermove", onMove, { passive: true })

    // Clicks in the box: a tab sends the kid running there; the copy button makes it jump.
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      const tab = el.closest<HTMLElement>("[role=tab]")
      if (tab) {
        const tr = tab.getBoundingClientRect(), br = box.getBoundingClientRect()
        const name = (tab.textContent || "").trim()
        if (calm) { say(name); frame(performance.now()); return }
        walkTo(tr.left - br.left + tr.width / 2, 95, () => { set("hop", 420); face("happy", 900); say(name, 1200) })
        return
      }
      const btn = el.closest("button")
      if (btn && !el.closest("[data-be-non]")) {
        // Cheer only once the copy went through: the button swaps its icon for a check.
        let tries = 0
        const wait = () => {
          if (!btn.querySelector(".lucide-check")) { if (++tries < 12) setTimeout(wait, 60); return }
          say(tRef.current("Copied!", "Chép rồi!"))
          if (calm) { face("happy", 1400); frame(performance.now()); setTimeout(() => frame(performance.now()), 1500); return }
          onArrive = null; set("jump", 760); face("happy", 1400); burst()
        }
        wait()
      }
    }
    box.addEventListener("click", onClick)
    const onHit = () => {
      clicks = clicks.filter((c0) => now - c0 < 1800); clicks.push(now)
      if (clicks.length >= 3) { set("hop", 460); face("wince", 900); say(tRef.current("Hey!", "Ối!"), 1000) }
      else { set("bow", 1100); face("happy", 1100); say(tRef.current("Hi there!", "Chào bạn!"), 1300) }
      if (calm) { frame(performance.now()); setTimeout(() => frame(performance.now()), 1400) }
    }
    hitEl.addEventListener("click", onHit)
    // Dev only: drive the kid from the console (window.__beNon.set("sit", 5000)).
    if (import.meta.env.DEV) Object.assign(window, { __beNon: { set, face, burst, walkTo, drawKid, checks, pace: (k: number) => { pace = k } } })

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      document.removeEventListener("visibilitychange", run)
      window.removeEventListener("pointermove", onMove)
      box.removeEventListener("click", onClick)
      hitEl.removeEventListener("click", onHit)
    }
  }, [step])

  return (
    <div ref={wrap} className="relative">
      {children}
      <canvas ref={cv} width={W} height={H} aria-hidden="true" className="pointer-events-none absolute left-0 z-[2]" style={{ top: SINK - H, width: W, height: H }} />
      <span ref={hit} data-be-non="" aria-hidden="true" className="absolute top-0 left-0 z-[3] h-[72px] w-[30px] cursor-pointer" />
      <span ref={bub} data-be-non="" aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-[3] rounded-full border bg-panel px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-foreground opacity-0 shadow-sm transition-opacity duration-200 after:absolute after:top-full after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:-translate-y-[3px] after:rotate-45 after:border-r after:border-b after:bg-panel data-[on]:opacity-100" />
    </div>
  )
}
