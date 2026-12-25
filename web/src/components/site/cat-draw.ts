// The cat of the cat cursor (cat-cursor.tsx): a golden kitten with short legs, a round head and olive
// eyes, drawn on a canvas. Its parts are ellipsoids, lines and patches placed in 3D and seen from a
// little above, so one drawing turns to every heading, sits, naps and rolls over. No image files.
// Units are the cat's own (about 52 tall sitting); f is forward, s to its side, u up.

type V3 = readonly [number, number, number]
type P2 = readonly [number, number]
/** A part's place and axes (forward, side, up) in the world. */
type Frame = { o: V3; f: V3; s: V3; u: V3 }
type Ctx = CanvasRenderingContext2D
/** Draws a silhouette grown by `grow` on every side, for the white rim, the contour and the fill. */
type Shape = (c: Ctx, grow: number, paint: string | CanvasGradient) => void

export type Pose = {
  /** Heading on the ground: 0 faces right, π/2 faces the viewer. */
  yaw: number
  /** 0 standing, 1 sitting; 0 up, 1 lying down. */
  sit: number
  lie: number
  /** Turn about its own length: π is on its back. */
  roll: number
  /** The step (radians) and how much of it shows, 0 to 1. */
  gait: number
  stride: number
  /** The head against the body: turn, nod, tilt. */
  headYaw: number
  headPitch: number
  headTilt: number
  /** 1 open, 0 shut. */
  eyes: number
  /** Shut eyes curve up (glad), not down (asleep). */
  glad: boolean
  /** Where the eyes look, -1 to 1 each way. */
  look: P2
  mouth: number
  /** The raised paw: how far (0 to 1), its swing (-1 to 1) and which side (1 or -1). */
  paw: number
  swing: number
  pawSide: number
  /** Tail sway, radians, and breath, -1 to 1. */
  tail: number
  breath: number
  /** An ear's twitch, 0 to 1. */
  ear: number
}

export const REST: Pose = {
  yaw: Math.PI / 2, sit: 1, lie: 0, roll: 0, gait: 0, stride: 0, headYaw: 0, headPitch: 0, headTilt: 0, eyes: 1, glad: false,
  look: [0, 0], mouth: 0, paw: 0, swing: 0, pawSide: 1, tail: 0, breath: 0, ear: 0,
}

// Fur, sampled from a golden kitten.
const RIM = "#ffffff", LINE = "#8f4c12", STRIPE = "#d9801f", CREAM = "#ffeccb", FAR = "#dc8a2c"
const EAR = "#f6b39c", NOSE = "#ec7a80", MOUTH = "#7c2430", TONGUE = "#f58a93", INK = "#2a1a0c"

const TILT = 0.42, CP = Math.cos(TILT), SP = Math.sin(TILT)
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]
const scale = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3) => scale(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1))
const turn = (a: V3, b: V3, r: number): [V3, V3] => {
  const c = Math.cos(r), s = Math.sin(r)
  return [add(scale(a, c), scale(b, s)), add(scale(a, -s), scale(b, c))]
}

/** World to screen, and how near the viewer. */
const flat = (p: V3): P2 => [p[0], -p[1] * CP + p[2] * SP]
const near = (p: V3) => p[2] * CP + p[1] * SP
const at = (m: Frame, f: number, s: number, u: number): V3 => add(m.o, add(scale(m.f, f), add(scale(m.s, s), scale(m.u, u))))

/** A frame inside another: moved, then turned (yaw), nodded up (pitch) and tilted (roll). */
function inside(m: Frame, p: V3, yaw: number, pitch: number, roll: number): Frame {
  let { f, s, u } = m;
  [f, s] = turn(f, s, yaw);
  [f, u] = turn(f, u, pitch);
  [s, u] = turn(s, u, roll)
  return { o: at(m, p[0], p[1], p[2]), f, s, u }
}

/** An ellipsoid's outline: always an ellipse; `tufts` ruffles it like fur. */
function ball(m: Frame, rf: number, rs: number, ru: number, tufts = 0, ruffle = 0.05): Shape {
  const a = flat(scale(m.f, rf)), b = flat(scale(m.s, rs)), c = flat(scale(m.u, ru)), o = flat(m.o)
  const xx = a[0] ** 2 + b[0] ** 2 + c[0] ** 2, xy = a[0] * a[1] + b[0] * b[1] + c[0] * c[1], yy = a[1] ** 2 + b[1] ** 2 + c[1] ** 2
  const l = Math.sqrt(xx), k = xy / l, h = Math.sqrt(Math.max(0, yy - k * k))
  const on = (t: number, r: number): P2 => [o[0] + l * Math.cos(t) * r, o[1] + (k * Math.cos(t) + h * Math.sin(t)) * r]
  return (ctx, grow, paint) => {
    ctx.beginPath()
    const n = tufts || 28, step = (Math.PI * 2) / n
    for (let i = 0; i <= n; i++) {
      const p = on(i * step, 1)
      if (!i) { ctx.moveTo(p[0], p[1]); continue }
      // Between two points: a round arc, or a lock of fur leaning to one side.
      const q = tufts ? on((i - 0.35) * step, 1 + ruffle * (i % 3 ? 1.7 : 2.6)) : on((i - 0.5) * step, 1 / Math.cos(step / 2))
      ctx.quadraticCurveTo(q[0], q[1], p[0], p[1])
    }
    ctx.closePath()
    paintShape(ctx, grow, paint)
  }
}
function paintShape(ctx: Ctx, grow: number, paint: string | CanvasGradient) {
  ctx.fillStyle = paint
  ctx.fill()
  if (grow > 0) { ctx.strokeStyle = paint; ctx.lineWidth = grow * 2; ctx.stroke() }
}
/** A limb: a round line through points, each with its own width. */
function limb(pts: V3[], widths: number[]): Shape {
  const p = pts.map(flat)
  return (ctx, grow, paint) => {
    ctx.strokeStyle = paint
    for (let i = 1; i < p.length; i++) {
      ctx.lineWidth = (widths[i - 1] + widths[i]) / 2 + grow * 2
      ctx.beginPath(); ctx.moveTo(p[i - 1][0], p[i - 1][1]); ctx.lineTo(p[i][0], p[i][1]); ctx.stroke()
    }
  }
}
/** A closed shape through points in space, its corners rounded by the line around it. */
function leaf(pts: V3[]): Shape {
  const p = pts.map(flat)
  return (ctx, grow, paint) => {
    ctx.beginPath()
    ctx.moveTo(p[0][0], p[0][1])
    for (let i = 1; i < p.length; i += 2) { const q = p[(i + 1) % p.length]; ctx.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]) }
    ctx.closePath()
    paintShape(ctx, grow, paint)
  }
}

/** The surface of an ellipsoid: a point on it, and how squarely it faces the viewer. */
type Skin = { m: Frame; r: V3 }
const dir = (az: number, el: number): V3 => [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)]
function onSkin({ m, r }: Skin, d: V3, lift = 1) {
  const p = at(m, d[0] * r[0] * lift, d[1] * r[1] * lift, d[2] * r[2] * lift)
  const n = unit(add(scale(m.f, d[0] / r[0]), add(scale(m.s, d[1] / r[1]), scale(m.u, d[2] / r[2]))))
  return { p, n, face: near(n) }
}
/** Draws flat art on the skin at `d`, foreshortened with it: x to the viewer's right, y up. */
function patch(ctx: Ctx, skin: Skin, d: V3, draw: (face: number) => void, lift = 1, min = 0.08, wide = 0) {
  const { p, n, face } = onSkin(skin, d, lift)
  if (face < min) return
  const y = unit(add(skin.m.u, scale(n, -dot(skin.m.u, n)))), x = cross(y, n)
  const a = flat(x), b = flat(y), o = flat(p)
  // `wide` keeps art that turns away from thinning to a line (an eye seen from the side).
  const w = Math.max(1, wide / (Math.hypot(a[0], a[1]) || 1))
  ctx.save()
  ctx.transform(a[0] * w, a[1] * w, b[0], b[1], o[0], o[1])
  draw(face)
  ctx.restore()
}
/** A tabby stripe along the skin, thick in the middle, hidden where the skin turns away. */
function stripe(ctx: Ctx, skin: Skin, way: (k: number) => V3, w: number, taper: (k: number) => number = (k) => Math.sin(Math.PI * k)) {
  const N = 12
  let last: P2 | null = null
  ctx.strokeStyle = STRIPE
  for (let i = 0; i <= N; i++) {
    const { p, face } = onSkin(skin, unit(way(i / N)), 0.985)
    const q = flat(p)
    if (face > 0.03 && last) {
      ctx.lineWidth = Math.max(0.35, w * taper((i - 0.5) / N)) * Math.min(1, 0.45 + face)
      ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(q[0], q[1]); ctx.stroke()
    }
    last = face > 0.03 ? q : null
  }
}
const oval = (ctx: Ctx, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, rot = 0) => {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill()
}

/** Draws the cat with its feet's middle at the canvas origin. */
export function drawCat(ctx: Ctx, pose: Pose) {
  const { sit, lie, stride, gait } = pose
  const up = 1 - lie
  // The whole cat turns to its heading, then rolls about its middle.
  const f: V3 = [Math.cos(pose.yaw), 0, Math.sin(pose.yaw)], side: V3 = [-Math.sin(pose.yaw), 0, Math.cos(pose.yaw)]
  const [s, u] = turn(side, [0, 1, 0], pose.roll)
  const over = (1 - Math.cos(pose.roll)) / 2
  const root: Frame = { o: add([0, 13, 0], scale(u, -13)), f, s, u }

  const bob = Math.abs(Math.sin(gait)) * 1.8 * stride
  const blend = (stand: V3, seat: V3, down: V3) => mix(mix(stand, seat, sit), down, lie)

  const torso = inside(root, add(blend([-1, 0, 15.5], [-4, 0, 14.5], [-3, 0, 10.5]), [0, 0, bob]), 0, lerp(lerp(0.06, 0.82, sit), 0, lie), Math.sin(gait) * 0.05 * stride)
  const size: V3 = [lerp(17.5, 16, sit * up) , 13.2 + lie * 1.6 + pose.breath * 0.35, 12.2 - lie * 1 + pose.breath * 0.45]
  const body: Skin = { m: torso, r: size }
  const bodyShape = ball(torso, size[0], size[1], size[2], 22, 0.028)

  // On its back the head comes down level with the body, so it rests on the ground.
  const neck = add(mix(blend([15, 0, 27.5], [6.5, 0, 33], [15.5, 0, 13.5]), [19, 0, 11.5], over), [0, 0, bob * 0.7 + pose.breath * 0.4 * up])
  const head = inside(root, neck, pose.headYaw, pose.headPitch, pose.headTilt)
  const skull: Skin = { m: head, r: [17, 20.5, 16.5] }
  const skullShape = ball(head, 17, 20.5, 16.5, 26, 0.03)

  // Legs: hip, paw. A trot: opposite corners step together.
  const legs = ([[1, 1], [1, -1], [-1, 1], [-1, -1]] as const).map(([fore, sd]) => {
    const t = gait + (fore * sd > 0 ? 0 : Math.PI)
    const step = Math.sin(t) * 7 * stride, lift = Math.max(0, Math.cos(t)) * 5 * stride
    const kick = over * Math.sin(pose.gait * 1.3 + fore + sd) * 2.5
    const hip = fore > 0 ? blend([8, sd * 6.5, 12], [5.5, sd * 6, 17], [9, sd * 8, 7]) : blend([-9, sd * 7, 12], [-6, sd * 9.5, 9], [-9, sd * 10.5, 6])
    let paw: V3 = fore > 0 ? blend([9 + step, sd * 6.5, 3.4 + lift], [10, sd * 5.2, 3.4], [17, sd * 7, 3.4]) : blend([-9 + step, sd * 7, 3.4 + lift], [6, sd * 11.5, 3.4], [-1, sd * 13.5, 3.4])
    paw = add(paw, [kick, 0, -over * 1.5])
    if (fore > 0 && sd === pose.pawSide && pose.paw > 0) paw = mix(paw, [17, sd * (13 + pose.swing * 8), 26 - pose.swing * 6], pose.paw)
    const mid = add(mix(hip, paw, 0.55), [fore > 0 ? -0.6 : -1.6 * (1 - sit), 0, 0])
    const [a, b, c] = [hip, mid, paw].map((p) => at(root, p[0], p[1], p[2]))
    const toe = at(root, paw[0] + 2.2, paw[1], paw[2] - (fore > 0 && pose.paw > 0.5 && sd === pose.pawSide ? -0.6 : 0.4))
    return { fore, sd, depth: near(at(root, paw[0], paw[1], 8)), shape: limb([a, b, c, toe], fore > 0 ? [9, 8.6, 8.8, 8.4] : [11, 9.4, 9, 8.6]), c, toe, raised: fore > 0 && sd === pose.pawSide && pose.paw > 0.3, mid: b }
  })
  // Haunches, which show when it sits or lies down.
  const haunches = ([1, -1] as const).map((sd) => {
    const m = inside(root, blend([-8, sd * 6, 13], [-3.5, sd * 9, 9.5], [-8, sd * 9.5, 8.5]), 0, 0, 0)
    return { sd, depth: near(m.o), shape: ball(m, lerp(7.5, 9.5, Math.max(sit, lie)), 6, lerp(7.5, 8.6, Math.max(sit, lie))), m }
  })

  // The tail: up and swaying on its feet, round the side when it sits or sleeps.
  const TAIL = 11, tail: V3[] = [], tailW: number[] = []
  for (let i = 0; i < TAIL; i++) {
    const k = i / (TAIL - 1), sway = Math.sin(pose.tail + k * 1.6)
    const stand: V3 = [-15 - 11 * Math.sin(k * 1.7), sway * 7 * k, 19 + 25 * k ** 1.15]
    const seat: V3 = [-13 - 10 * Math.sin(k * 2.7), 4 + k * 19 + sway * 3 * k, 5 + (k > 0.6 ? (k - 0.6) * 24 * (1 + sway * 0.4) : 0)]
    const a = -2.8 + k * 2.75
    const down: V3 = [-1 + 21 * Math.cos(a), -20 * Math.sin(a) * 0.92, 4.5]
    const p = blend(stand, seat, down)
    tail.push(at(root, p[0], p[1], p[2]))
    tailW.push(lerp(6.4, 9, Math.sin(Math.min(1, k * 1.15) * Math.PI * 0.75)) - (k > 0.85 ? (k - 0.85) * 18 : 0))
  }
  const tailShape = limb(tail, tailW)

  // Ears: two small leaves that lean out, their inside pink, with a second leaf across for the side
  // view. The one on the viewer's side goes over the skull, the other behind it.
  const ears = ([1, -1] as const).map((sd) => {
    const tw = pose.ear * (sd === 1 ? 1 : 0.15) * 3
    const P = (a: number, b: number, c: number) => at(head, a, sd * b, c)
    const tip = P(2 - tw, 17.5 + tw, 21.5 - tw), out = P(0, 18.5, 8), inn = P(1, 5.5, 14.5)
    const wide = leaf([inn, P(1.5, 10.5, 20), tip, P(1, 20, 16), out, P(0, 11, 9)])
    const deep = leaf([P(-6.5, 12, 11), P(-3.5, 15.5, 18), tip, P(6, 16, 17), P(7.5, 12, 11), P(0, 12, 9)])
    const shape: Shape = (c, grow, paint) => { deep(c, grow, paint); wide(c, grow, paint) }
    const pink = leaf([P(3, 9, 14.5), P(3, 12.5, 18), P(3 - tw, 16.6 + tw, 19 - tw), P(3, 18, 15), P(3, 17, 10), P(3, 12, 11)])
    const along = limb([P(0, 5.5, 13), P(2, 11.5, 10.5), P(0, 18.5, 6.5)], [4.4, 5.4, 4.4]), across = limb([P(-7, 12, 9.8), P(8, 12.5, 9.8)], [4.6, 4.6])
    const foot: Shape = (c, grow, paint) => { along(c, grow, paint); across(c, grow, paint) }
    return { shape, pink, foot, over: tip[2] - head.o[2] > 5 && over < 0.5 }
  })
  const muzzle = ([1, -1] as const).map((sd) => ball(inside(head, [14.2, sd * 3.7, -5.4], 0, 0, 0), 4.6, 5.2, 4.2))
  const chin = ball(inside(head, [12.8, 0, -9 - pose.mouth * 2], 0, 0, 0), 4, 4.6, 3)

  ctx.lineCap = "round"
  ctx.lineJoin = "round"

  // The white rim round everything, like a sticker: the cat reads on any ground.
  const all: Shape[] = [tailShape, bodyShape, ...haunches.map((h) => h.shape), ...legs.map((l) => l.shape), ...ears.map((e) => e.shape), skullShape]
  for (const sh of all) sh(ctx, 3.4, RIM)

  // Light from above: one gradient over every golden part, so parts melt into each other.
  const gold = ctx.createLinearGradient(-6, -58 * CP, 6, 6)
  gold.addColorStop(0, "#ffcb74"); gold.addColorStop(0.5, "#f7ab45"); gold.addColorStop(1, "#ee9a35")

  const bodyDepth = near(torso.o), headDepth = near(head.o), tailDepth = near(tail[6])

  // A tabby ring round a limb, from a towards b.
  const ring = (a: V3, b: V3, k: number, w: number) => {
    ctx.lineCap = "butt"
    limb([a, mix(a, b, k)], [w, w])(ctx, 0, STRIPE)
    ctx.lineCap = "round"
  }
  const drawTail = () => {
    tailShape(ctx, 1, LINE)
    tailShape(ctx, 0, gold)
    for (const i of [2, 4, 6, 8]) ring(tail[i], tail[i + 1], 0.42, tailW[i])
    limb([tail[9], tail[10]], [tailW[9] - 0.4, tailW[10]])(ctx, 0, CREAM)
  }
  const drawPaw = (l: (typeof legs)[number]) => {
    // A ring on the leg, a cream sock and its toes.
    if (over < 0.5 && lie < 0.5 && l.fore > 0) ring(mix(l.mid, l.c, -0.1), l.c, 0.28, 8.6)
    limb([mix(l.c, l.toe, 0.2), l.toe], [8, 7.9])(ctx, 0, CREAM)
    const face = near(unit(add(l.toe, scale(l.c, -1))))
    if (face > -0.2 || l.raised) {
      const t = flat(l.toe)
      ctx.strokeStyle = LINE; ctx.lineWidth = 0.75
      const lean = f[0] * 1.6
      for (const x of [-1.6, 1.6]) { ctx.beginPath(); ctx.moveTo(t[0] + x + lean, t[1] + 1.2); ctx.lineTo(t[0] + x * 1.15 + lean, t[1] + 3.6); ctx.stroke() }
    }
  }
  const drawBody = () => {
    const parts = [...haunches.map((h) => ({ d: h.depth, run: () => { h.shape(ctx, 0, gold) }, far: h.depth < bodyDepth, line: h.shape, rim: h })), ...legs.filter((l) => !l.raised).map((l) => ({ d: l.depth, run: () => { l.shape(ctx, 0, l.depth < bodyDepth - 2 && over < 0.5 ? FAR : gold); drawPaw(l) }, far: over < 0.5 && l.depth < bodyDepth && !(sit > 0.5 && l.fore > 0 && near(f) > 0), line: l.shape, rim: null }))].sort((a, b) => a.d - b.d)
    bodyShape(ctx, 1, LINE)
    for (const p of parts) p.line(ctx, 1, LINE)
    for (const p of parts) if (p.far) p.run()
    bodyShape(ctx, 0, gold)
    // The belly and chest in cream, then the tabby stripes over the back.
    const cream = (d: V3, rx: number, ry: number) => patch(ctx, body, unit(d), () => oval(ctx, 0, 0, rx, ry, CREAM), 0.94)
    cream([0.9, 0, -0.35], 8, 8.5)
    if (over > 0.2 || sit < 0.5) cream([0.1, 0, -1], 7.5, 11)
    for (const q of [-0.62, -0.22, 0.18, 0.55])
      for (const sd of [1, -1])
        stripe(ctx, body, (k) => { const a = sd * (0.12 + k * 1.25); return [Math.sin(q - k * 0.12), Math.cos(q) * Math.sin(a), Math.cos(q) * Math.cos(a)] }, 3.1, (k) => (1 - k) ** 0.6)
    for (const p of parts) if (!p.far) {
      p.run()
      // A soft line where a haunch lies on the body.
      if (p.rim && Math.max(sit, lie) > 0.5) {
        const o = flat(p.rim.m.o)
        ctx.save(); ctx.globalAlpha = 0.55 * Math.max(sit, lie); ctx.strokeStyle = STRIPE; ctx.lineWidth = 1.2
        const way = Math.sign(near(f)) * Math.sign(flat(f)[0] || 1)
        ctx.beginPath(); ctx.arc(o[0], o[1], 7.6, way > 0 ? -2.4 : -1.9, way > 0 ? -0.9 : -0.6); ctx.stroke(); ctx.restore()
      }
    }
  }

  const drawHead = () => {
    const face = near(head.f)
    for (const e of ears) e.shape(ctx, 1, LINE)
    skullShape(ctx, 1, LINE)
    const front = face > -0.15
    if (!front) for (const m of muzzle) m(ctx, 0.8, LINE)
    for (const e of ears) { e.shape(ctx, 0, gold); if (face > 0.2 && !e.over) e.pink(ctx, 0.4, EAR) }
    skullShape(ctx, 0, gold)
    for (const e of ears) if (e.over) {
      e.shape(ctx, 1, LINE)
      // Its foot melts into the skull.
      e.foot(ctx, 0, gold)
      e.shape(ctx, 0, gold)
      if (face > 0.2) e.pink(ctx, 0.2, EAR)
    }

    // The tabby M on the brow, lines at the cheeks, and pale fur round the eyes.
    if (front) for (const sd of [1, -1]) patch(ctx, skull, dir(sd * 0.78, -0.42), () => oval(ctx, 0, 0, 7.5, 6, CREAM), 0.96)
    if (front) for (const sd of [1, -1]) patch(ctx, skull, dir(sd * 0.3, 0.4), () => oval(ctx, 0, 0, 2.6, 2.3, "#ffdc9f"), 0.98)
    for (const a of [0, 0.34, -0.34]) stripe(ctx, skull, (k) => dir(a * (1 + k * 0.5), 0.62 + k * (a ? 0.72 : 0.95)), a ? 2.7 : 3)
    for (const sd of [1, -1]) {
      for (const e of [-0.06, -0.36]) stripe(ctx, skull, (k) => dir(sd * (1.12 + k * 0.7), e - k * 0.12), 2)
      stripe(ctx, skull, (k) => dir(sd * (2.2 + k * 0.6), 0.5 - k * 0.7), 2.8)
    }
    if (!front) return

    // Eyes: a dark ring, an olive iris, a wide pupil and two lights.
    for (const sd of [1, -1]) patch(ctx, skull, dir(sd * 0.54, 0.04), () => {
      if (pose.eyes < 0.22) {
        ctx.strokeStyle = INK; ctx.lineWidth = 1.5
        ctx.beginPath()
        if (pose.glad) ctx.arc(0, -1.6, 3.7, Math.PI * 0.12, Math.PI * 0.88)
        else ctx.arc(0, 1.8, 3.9, -Math.PI * 0.86, -Math.PI * 0.14)
        ctx.stroke()
        return
      }
      ctx.save()
      ctx.scale(1, 0.3 + 0.7 * pose.eyes)
      oval(ctx, 0, 0, 5.5, 5.7, INK)
      const iris = ctx.createRadialGradient(0, -2, 1, 0, 0, 5)
      iris.addColorStop(0, "#d8cf74"); iris.addColorStop(1, "#8d8c3a")
      oval(ctx, 0, 0, 4.7, 4.9, iris)
      const [x, y] = [pose.look[0] * 1.1, pose.look[1] * 1]
      oval(ctx, x, y, 3.1, 3.5, "#120b05")
      oval(ctx, x + 1.2, y + 1.6, 1.25, 1.35, "#fff")
      oval(ctx, x - 1.3, y - 1.5, 0.6, 0.6, "rgba(255,255,255,.85)")
      ctx.restore()
    }, 1, 0.1, 0.62)

    // Mouth and chin, then the two cream cheeks of the muzzle over them, and the nose.
    const mouthSkin: Skin = { m: inside(head, [13, 0, -6], 0, 0, 0), r: [6, 6, 5] }
    chin(ctx, 0.5, "#e9bd85")
    chin(ctx, 0, CREAM)
    if (pose.mouth > 0.05) patch(ctx, mouthSkin, dir(0, -0.35), () => {
      const h = 1 + pose.mouth * 4.8
      oval(ctx, 0, -h * 0.55, 3.8, h, MOUTH)
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, -h * 0.55, 3.8, h, 0, 0, Math.PI * 2); ctx.clip()
      oval(ctx, 0, -h * 1.2, 2.7, h * 0.72, TONGUE); ctx.restore()
    }, 1, 0.02)
    for (const m of muzzle) m(ctx, 0, CREAM)
    const lip = (sd: number): V3[] => [at(head, 19, 0, -3.6), at(head, 19, sd * 0.4, -6.4), at(head, 17.6, sd * 3.2, -8), at(head, 15.6, sd * 5.6, -7)]
    ctx.strokeStyle = LINE; ctx.lineWidth = 0.95
    for (const sd of [1, -1]) {
      const q = lip(sd).map(flat)
      ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[1][0], q[1][1]); ctx.quadraticCurveTo(q[2][0], q[2][1], q[3][0], q[3][1]); ctx.stroke()
    }
    const noseSkin: Skin = { m: inside(head, [14.5, 0, -2.6], 0, 0, 0), r: [4.6, 4, 3] }
    patch(ctx, noseSkin, dir(0, 0.2), () => {
      ctx.beginPath(); ctx.moveTo(-2, 0.9); ctx.quadraticCurveTo(0, 1.8, 2, 0.9); ctx.quadraticCurveTo(1.7, -0.9, 0, -1.6); ctx.quadraticCurveTo(-1.7, -0.9, -2, 0.9)
      ctx.closePath(); ctx.fillStyle = NOSE; ctx.fill(); ctx.strokeStyle = NOSE; ctx.lineWidth = 0.7; ctx.stroke()
    }, 1, -0.1)
    // Whiskers.
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 0.7
    for (const sd of [1, -1]) for (const [y0, y1] of [[-4.5, -2], [-5.5, -6.5], [-6.5, -11]]) {
      const a = flat(at(head, 15.5, sd * 7, y0)), b = flat(at(head, 13, sd * 15, (y0 + y1) / 2 + 0.8)), c = flat(at(head, 8, sd * 24, y1))
      if (near(at(head, 15.5, sd * 7, y0)) < headDepth - 2) continue
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1], c[0], c[1]); ctx.stroke()
    }
  }
  const drawRaised = () => { for (const l of legs) if (l.raised) { l.shape(ctx, 1, LINE); l.shape(ctx, 0, gold); drawPaw(l) } }

  const order: [number, () => void][] = [[bodyDepth, drawBody], [headDepth + (headDepth > bodyDepth ? 4 : -2), drawHead], [tailDepth, drawTail], [near(f) > -0.3 ? headDepth + 9 : bodyDepth - 9, drawRaised]]
  order.sort((a, b) => a[0] - b[0]).forEach(([, run]) => run())
}
