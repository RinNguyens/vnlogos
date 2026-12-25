// The cat of the cat cursor (cat-walk.ts): a golden munchkin kitten with a round head, slate eyes, a
// pink nose and very short legs, in real fur. Its body is a set of ellipsoids placed in 3D and seen
// from a little above; every one grows thousands of hairs, combed, clumped and lit in WebGL, so the
// cat turns, sits, naps and rolls with its coat. No image files and no library.
// Units are the cat's own (about 52 tall sitting); f is forward, s to its side, u up.

type V3 = readonly [number, number, number]
/** A part's place and axes (forward, side, up) in the world: x right, y up, z to the viewer. */
type Frame = { o: V3; f: V3; s: V3; u: V3 }

export type Pose = {
  /** Heading on the ground: 0 faces right, π/2 faces the viewer. */
  yaw: number
  /** How much of each stance, 0 to 1: standing is all at 0. Rearing is up on its hind legs, bowing is
   * front down and rump up. */
  sit: number
  lie: number
  rear: number
  bow: number
  /** Turn about its own length: π is on its back; there its legs paddle by `paddle`. */
  roll: number
  paddle: number
  /** Off the ground, the back's extra slope (nose up), its stretch, and the lean into a turn. */
  hop: number
  slope: number
  stretch: number
  lean: number
  /** Each paw from its place, forward and up: front left and right, hind left and right. */
  feet: readonly (readonly [number, number])[]
  /** The head against the body: turn, nod, tilt. */
  headYaw: number
  headPitch: number
  headTilt: number
  /** 1 open, 0 shut. */
  eyes: number
  /** Shut eyes curve up (glad), not down (asleep). */
  glad: boolean
  /** Where the eyes look, -1 to 1 each way. */
  look: readonly [number, number]
  mouth: number
  /** The raised paw: how far (0 to 1), from drawn back (1) to landed (-1), and which side (1 or -1). */
  paw: number
  swing: number
  pawSide: number
  /** The other front paw goes up too, 0 to 1. */
  both: number
  /** The raised paw is at its mouth, to wash. */
  wash: number
  /** Tail sway in radians, how wide it swings, and its bend to a side from a turn. */
  tail: number
  wag: number
  tailBend: number
  breath: number
  /** An ear's twitch, and both laid back, 0 to 1. */
  ear: number
  earsBack: number
}

const STILL = [[0, 0], [0, 0], [0, 0], [0, 0]] as const
export const REST: Pose = {
  yaw: Math.PI / 2, sit: 1, lie: 0, rear: 0, bow: 0, roll: 0, paddle: 0, hop: 0, slope: 0, stretch: 0, lean: 0, feet: STILL,
  headYaw: 0, headPitch: 0, headTilt: 0, eyes: 1, glad: false, look: [0, 0], mouth: 0, paw: 0, swing: 0, pawSide: 1, both: 0, wash: 0,
  tail: 0, wag: 1, tailBend: 0, breath: 0, ear: 0, earsBack: 0,
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]
const scale = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const len = (a: V3) => Math.hypot(a[0], a[1], a[2])
const unit = (a: V3) => scale(a, 1 / (len(a) || 1))
const turn = (a: V3, b: V3, r: number): [V3, V3] => {
  const c = Math.cos(r), s = Math.sin(r)
  return [add(scale(a, c), scale(b, s)), add(scale(a, -s), scale(b, c))]
}
const at = (m: Frame, p: V3): V3 => add(m.o, add(scale(m.f, p[0]), add(scale(m.s, p[1]), scale(m.u, p[2]))))
/** A frame inside another: moved, then turned (yaw), nodded up (pitch) and tilted (roll). */
function inside(m: Frame, p: V3, yaw = 0, pitch = 0, roll = 0): Frame {
  let { f, s, u } = m;
  [f, s] = turn(f, s, yaw);
  [f, u] = turn(f, u, pitch);
  [s, u] = turn(s, u, roll)
  return { o: at(m, p), f, s, u }
}
/** A frame lying along a line, its u from a to b. */
function along(a: V3, b: V3, front: V3): Frame {
  const u = unit(sub(b, a))
  let s = cross(u, front)
  s = len(s) < 0.05 ? unit(cross(u, [0.3, 0.1, 1])) : unit(s)
  return { o: mix(a, b, 0.5), f: cross(s, u), s, u }
}

/** What a part is: its markings, and for the last ones its own surface instead of fur. */
const KIND = { body: 0, head: 1, muzzle: 2, leg: 3, paw: 4, tail: 5, ear: 6, eye: 10, lid: 11, nose: 12, mouth: 13, tongue: 14 } as const
type Part = {
  m: Frame
  /** Radii along f, s, u. */
  r: V3
  kind: number
  /** Hairs, their length, and the way they are combed, in the world. */
  hairs?: number
  long?: number
  comb?: V3
  /** Free for the kind: a place along the tail, the side of the head… */
  k?: number
}

/** The pose as parts in space, and the points the coat gives way to (eyes, nose). */
function build(pose: Pose) {
  const { sit, lie, rear, bow, hop } = pose
  const up = 1 - lie
  // The whole cat turns to its heading, then rolls about its middle; a turn at speed leans it in.
  const f: V3 = [Math.cos(pose.yaw), 0, Math.sin(pose.yaw)], side: V3 = [-Math.sin(pose.yaw), 0, Math.cos(pose.yaw)]
  const [s, u] = turn(side, [0, 1, 0], pose.roll + pose.lean)
  const over = (1 - Math.cos(pose.roll)) / 2
  const root: Frame = { o: add([0, 13, 0], scale(u, -13)), f, s, u }
  const parts: Part[] = []
  const way = (a: number, b: number, c: number) => unit(add(scale(f, a), add(scale(s, b), scale(u, c))))
  /** One place in the five stances. */
  const blend = (stand: V3, seat: V3, down: V3, bowed: V3, reared: V3) => mix(mix(mix(mix(stand, seat, sit), down, lie), bowed, bow), reared, rear)
  const blend1 = (a: number, b: number, c: number, d: number, e: number) => lerp(lerp(lerp(lerp(a, b, sit), c, lie), d, bow), e, rear)
  /** Lifted with the body; the front goes further with the back's slope and stretch. */
  const ride = (p: V3): V3 => [p[0] * (1 + pose.stretch), p[1], p[2] + hop + p[0] * Math.sin(pose.slope)]

  const pitch = blend1(0.05, 0.72, 0, -0.34, 1.12) + pose.slope
  const torso = inside(root, ride(blend([-2, 0, 14.5], [-4, 0, 14], [-3, 0, 10], [-3, 0, 13], [-3.5, 0, 19])), 0, pitch)
  parts.push({ m: torso, r: [lerp(16.5, 15.5, sit * up) * (1 + pose.stretch), (12.6 + lie * 1.6 + pose.breath * 0.35) * (1 - pose.stretch * 0.45), (11.4 - lie + pose.breath * 0.45) * (1 - pose.stretch * 0.45)], kind: KIND.body, hairs: 12000, long: 4.6, comb: way(-1, 0, lerp(lerp(-0.3, -1.1, sit), -1.6, rear)) })
  // The chest, full and pale.
  const chest = inside(root, ride(blend([8.5, 0, 14.5], [4.5, 0, 17.5], [8, 0, 9.5], [10, 0, 9.8], [2.5, 0, 26])))
  parts.push({ m: chest, r: [9.5, 11, lerp(10, 11, sit * up) - lie * 1.5], kind: KIND.body, hairs: 7500, long: 5.2, comb: way(0.25, 0, -1), k: 1 })

  const neck = add(ride(mix(blend([14, 0, 26], [6, 0, 33], [15, 0, 14.5], [18, 0, 18], [6, 0, 41]), [18, 0, 12.5], over)), [0, 0, pose.breath * 0.4 * up])
  const head = inside(root, neck, pose.headYaw, pose.headPitch, pose.headTilt)
  const hway = (a: number, b: number, c: number) => unit(add(scale(head.f, a), add(scale(head.s, b), scale(head.u, c))))
  parts.push({ m: head, r: [15.5, 19, 15.5], kind: KIND.head, hairs: 15000, long: 3, comb: hway(-1, 0, -0.1) })
  for (const sd of [1, -1]) {
    parts.push({ m: inside(head, [4.5, sd * 9.2, -5.5]), r: [9.6, 9.8, 8.6], kind: KIND.head, hairs: 5000, long: 3.6, comb: hway(-0.7, sd * 0.7, -0.6), k: sd })
    parts.push({ m: inside(head, [14.2, sd * 2.9, -5.9]), r: [4.1, 4.3, 3.4], kind: KIND.muzzle, hairs: 2200, long: 1.25, comb: hway(-0.2, sd, -0.5), k: sd })
    // The ear: a small rounded leaf leaning out, open to the front.
    const tw = pose.ear * (sd === 1 ? 1 : 0.15), back = pose.earsBack
    parts.push({ m: inside(head, [-0.5, sd * (14 + tw), 11.8 - tw], sd * (0.35 + back * 0.55), -0.1 - tw * 0.35 + back * 0.55, -sd * (0.74 + tw * 0.25 + back * 0.3)), r: [2.6, 6.2, 7.2], kind: KIND.ear, hairs: 3200, long: 2, comb: hway(-0.2, sd * 0.5, 0.9), k: sd })
  }
  parts.push({ m: inside(head, [12, 0, -9.6 - pose.mouth * 2.3]), r: [4, 4.6, 2.9], kind: KIND.muzzle, hairs: 1500, long: 1.7, comb: hway(-0.3, 0, -1), k: 0 })
  if (pose.mouth > 0.04) {
    parts.push({ m: inside(head, [14.6, 0, -8.3 - pose.mouth * 1.1]), r: [2.6, 3.1, 0.6 + pose.mouth * 2.2], kind: KIND.mouth })
    parts.push({ m: inside(head, [15.8, 0, -9.3 - pose.mouth * 1.5]), r: [2.4, 1.9, 0.4 + pose.mouth * 1.1], kind: KIND.tongue })
  }
  const nose = inside(head, [18.1, 0, -3.5], 0, 0.25)
  parts.push({ m: nose, r: [1.3, 2, 1.35], kind: KIND.nose })
  const eyes = [1, -1].map((sd) => {
    const m = inside(head, [12.3, sd * 7.9, 1.2], sd * 0.34, 0.1)
    parts.push({ m, r: [3.4, 4.4, 4.5], kind: KIND.eye })
    parts.push({ m, r: [3.7, 4.75, 4.85], kind: KIND.lid })
    return at(m, [3, 0, 0])
  })

  // Legs, very short: hip, paw. The walk places each paw (cat-walk.ts); the hips ride with the body.
  for (const [i, [fore, sd]] of [[1, 1], [1, -1], [-1, 1], [-1, -1]].entries()) {
    const [go, lift] = pose.feet[i]
    const kick = over * Math.sin(pose.paddle + fore + sd * 1.7) * 3.2
    const hip = ride(fore > 0
      ? blend([8, sd * 6.4, 11.5], [6, sd * 6.2, 14], [9, sd * 8, 7], [11, sd * 7, 8.5], [4.5, sd * 7.5, 26])
      : blend([-9.5, sd * 6.8, 11], [-5, sd * 9, 8.5], [-9, sd * 10, 6], [-10, sd * 7, 13.5], [-5, sd * 7.5, 10]))
    let paw: V3 = fore > 0
      ? blend([9.5, sd * 6.4, 3.2], [11, sd * 5.8, 3.2], [18, sd * 6.5, 3.2], [23, sd * 7, 3.2], [14, sd * 7.5, 24])
      : blend([-9, sd * 6.8, 3.2], [6, sd * 11.8, 3.2], [-2, sd * 13, 3.2], [-10, sd * 7.5, 3.2], [-1, sd * 9, 3.2])
    paw = add(paw, [go + kick, 0, lift + hop - over * 1.5])
    const raised = fore < 0 ? 0 : sd === pose.pawSide ? pose.paw : pose.both
    if (raised > 0) {
      // Drawn back over the shoulder, then down across the front; both up is a wave; or to the mouth.
      const k = (1 - pose.swing) / 2, high = rear * 9
      const hit: V3 = mix([9, sd * 17, 31 + high], [23, sd * 6, 18 + high * 0.6], k), wave: V3 = [9, sd * (20 + pose.swing * 3), 32 + high + pose.swing * 3]
      paw = mix(paw, mix(mix(hit, wave, pose.both), add(neck, [16.5, sd * 4.5, -9.5]), pose.wash), raised)
    }
    const a = at(root, hip), b = at(root, paw)
    const leg = along(b, a, f)
    parts.push({ m: leg, r: [5.6, 5.4, len(sub(a, b)) / 2 + 3], kind: KIND.leg, hairs: 2600, long: 2.8, comb: unit(sub(b, a)) })
    // The paw lies flat, or follows the leg when it is raised.
    const flat: Frame = { o: at(root, add(paw, [1.8, 0, -0.1])), f, s, u }
    const lifted: Frame = { o: add(b, scale(leg.u, -1.5)), f: scale(leg.u, -1), s: leg.s, u: leg.f }
    parts.push({ m: raised > 0.4 ? lifted : flat, r: [6, 5.2, 3.7], kind: KIND.paw, hairs: 2600, long: 1.1, comb: raised > 0.4 ? scale(leg.u, -1) : way(1, 0, -0.5) })
    // The haunch, round when it sits.
    if (fore < 0) parts.push({ m: inside(root, ride(blend([-8.5, sd * 5.5, 13], [-3, sd * 8, 9.5], [-8, sd * 8.5, 8.5], [-9, sd * 5.5, 15.5], [-4.5, sd * 6.5, 12]))), r: [lerp(8, 10, Math.max(sit, lie)), 6.5, lerp(8, 8.8, Math.max(sit, lie))], kind: KIND.body, hairs: 4200, long: 4, comb: way(-0.4, 0, -1), k: 2 })
  }

  // The tail: up and swaying on its feet, round the side when it sits or sleeps.
  const N = 10, tail: V3[] = []
  for (let i = 0; i <= N; i++) {
    const k = i / N, sway = Math.sin(pose.tail - k * 2.1) * pose.wag
    const stand: V3 = [-15 - 11 * Math.sin(k * 1.7), sway * 7 * k + pose.tailBend * 15 * k * k, 17 + 24 * k ** 1.15]
    const seat: V3 = [-13 - 10 * Math.sin(k * 2.7), 4 + k * 20 + sway * 2 * k, 5 + (k > 0.6 ? (k - 0.6) * 22 * (1 + sway * 0.4) : 0)]
    const a = -2.8 + k * 2.75
    const down: V3 = [-1 + 21 * Math.cos(a), -18.4 * Math.sin(a), 4.5], high: V3 = [stand[0], stand[1], stand[2] + 3], low: V3 = [-13 - 20 * k, sway * 9 * k, 9 - 5 * Math.sin(k * 2.2) + 7 * k * k]
    tail.push(at(root, ride(blend(stand, seat, down, high, low))))
  }
  for (let i = 0; i < N; i++) {
    const k = i / (N - 1), w = lerp(3, 4.1, Math.sin(k * 2.6)) - (k > 0.9 ? 0.5 : 0)
    parts.push({ m: along(tail[i], tail[i + 1], f), r: [w, w, len(sub(tail[i], tail[i + 1])) / 2 + 2], kind: KIND.tail, hairs: 1400, long: 3.6, comb: unit(sub(tail[i + 1], tail[i])), k })
  }
  return { parts, head, eyes, nose: at(nose, [0, 0, 0]) }
}

// ---- The coat. ----

const COMMON = `#version 300 es
precision highp float;
precision highp int;
uniform mat3 uAxes; uniform vec3 uAt; uniform int uKind; uniform float uK;
uniform vec3 uHead, uEyeA, uEyeB, uNose; uniform vec2 uLook; uniform vec3 uLid; uniform float uOver;
const vec3 LIGHT = normalize(vec3(-.45, .95, .75));
const vec3 VIEW = vec3(0., .4078, .9131);
float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(hash(i), hash(i+vec3(1,0,0)), f.x), mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x), mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z); }
// The surface: an ellipsoid; an ear is one drawn to a rounded point and cupped.
vec3 form(vec3 d){
  if (uKind != 6) return d;
  float h = d.z * .5 + .5;
  return vec3(d.x - .9 * (1. - d.y * d.y) * step(0., d.x) * (1. - h * .4), d.y * mix(1.06, .64, h * h), d.z);
}
vec3 place(vec3 d){ return uAt + uAxes * form(d); }
vec3 normalOf(vec3 d){ return normalize(uAxes[0]*d.x/dot(uAxes[0],uAxes[0]) + uAxes[1]*d.y/dot(uAxes[1],uAxes[1]) + uAxes[2]*d.z/dot(uAxes[2],uAxes[2])); }
vec4 project(vec3 p, vec4 box){ return vec4((p.x - box.x) * box.z, (p.y * VIEW.z - p.z * VIEW.y - box.y) * box.w, -dot(p, VIEW) / 160., 1.); }

// The markings, sampled from golden kittens: honey over the back, cream on the face, chest and paws.
const vec3 HONEY = vec3(.960, .725, .425), AMBER = vec3(.800, .505, .225), CREAM = vec3(1., .950, .870), PALE = vec3(1., .855, .640);
vec3 coat(vec3 d, vec3 p){
  float n = noise(d * 3.1 + uK * 7.) - .5;
  vec3 c = HONEY;
  if (uKind == 0) {
    float back = smoothstep(-.1, .85, d.z + n * .5);
    c = mix(PALE, HONEY, smoothstep(-.75, .1, d.z + n * .4));
    if (uK < .5) {
      c = mix(c, AMBER, back * .38);
      float band = sin(d.x * 11. + abs(d.y) * 2.2 + n * 2.);
      c = mix(c, AMBER, smoothstep(.35, .95, band) * smoothstep(-.35, .35, d.z) * .62);
    } else if (uK < 1.5) c = mix(c, CREAM, smoothstep(-.25, .5, d.x + n * .5));
    else c = mix(c, AMBER, smoothstep(.45, .95, sin(d.z * 8. + d.x * 3. + n * 2.)) * .4);
    if (uK < 1.5) c = mix(c, CREAM, smoothstep(.35, .95, -d.z));
  } else if (uKind == 1) {
    vec3 q = vec3(dot(p - uHead, uAxes[0]) / length(uAxes[0]), dot(p - uHead, uAxes[1]) / length(uAxes[1]), dot(p - uHead, uAxes[2]) / length(uAxes[2])) / vec3(16., 20., 16.);
    float s = abs(q.y);
    c = mix(HONEY, AMBER, smoothstep(.2, 1., q.z) * .3);
    // The tabby M over the brow, a line from the eye to the cheek.
    float brow = smoothstep(.36, .55, q.z) * smoothstep(-.35, .1, q.x);
    float m = max(1. - smoothstep(.035, .085, abs(s - .13 - q.z * .08)), 1. - smoothstep(.03, .08, abs(s - .36 - (q.z - .5) * .1)));
    c = mix(c, AMBER, m * brow * .72);
    float line = 1. - smoothstep(.03, .09, abs(q.z + .03 - (s - .6) * .2)); line = max(line, 1. - smoothstep(.03, .09, abs(q.z + .3 - (s - .6) * .25)));
    c = mix(c, AMBER, line * smoothstep(.62, .78, s) * .5);
    // Cream round the mouth, down the cheeks and the inner corners of the eyes.
    float low = smoothstep(.02, -.42, q.z - q.x * .16 + n * .14) * smoothstep(-.3, .35, q.x);
    c = mix(c, CREAM, low);
    float eye = min(distance(p, uEyeA), distance(p, uEyeB));
    c = mix(c, CREAM, smoothstep(8.2, 5.2, eye) * .8);
    c = mix(c, PALE, smoothstep(.2, .0, s) * smoothstep(.4, .0, abs(q.z - .08)) * step(0., q.x) * .8);
  } else if (uKind == 2) {
    c = mix(CREAM, vec3(1., .965, .9), .5);
    // The cleft and the lips.
    if (uK != 0.) { c = mix(c, vec3(.80, .43, .37), smoothstep(-.55, -.92, d.y * uK) * smoothstep(.1, .5, d.x)); c = mix(c, vec3(.72, .40, .33), smoothstep(-.52, -.8, d.z) * smoothstep(.25, .6, d.x) * .8); }
  } else if (uKind == 3) c = mix(CREAM, mix(HONEY, PALE, .35), smoothstep(-.7, .35, d.z + n * .4));
  else if (uKind == 4) {
    c = CREAM;
    float toe = abs(fract(d.y * 1.9 + .5 + .5) - .5);
    c = mix(c, vec3(.66, .43, .28), smoothstep(.13, .02, toe) * smoothstep(.35, .7, d.x) * step(abs(d.y), .72) * .85);
  } else if (uKind == 5) c = mix(mix(HONEY, AMBER, smoothstep(.3, .9, sin(uK * 26. + d.z * 1.4)) * .7), AMBER * .82, smoothstep(.78, 1., uK));
  else if (uKind == 6) c = d.x > .12 ? mix(CREAM, vec3(.98, .80, .72), .45) : mix(HONEY, AMBER, .15 + d.z * .15);
  return c;
}
// Light from above, softly wrapped; darker under the chin, between the legs and near the ground.
vec3 lit(vec3 p, vec3 n){
  float day = .74 + .37 * clamp(dot(n, LIGHT) * .62 + .38, 0., 1.);
  float air = 1.;
  if (uKind == 0 || uKind == 3) { vec3 q = p - uHead + vec3(0., 6., 0.); air *= mix(.76, 1., smoothstep(11., 24., length(q))); }
  air *= mix(.84, 1., smoothstep(0., 9., p.y));
  // Fur shades to warm brown, not grey.
  float k = day * air;
  return pow(vec3(k), vec3(.78, 1.05, 1.42));
}
`
const HAIR_VS = `${COMMON}
layout(location=0) in vec2 aTip; layout(location=1) in vec3 aDir; layout(location=2) in vec4 aRnd;
uniform vec4 uBox; uniform float uLong; uniform vec3 uComb;
out vec3 vColor;
void main(){
  vec3 d = aDir, root = place(d), n = normalOf(d);
  float len = uLong * (.72 + .42 * aRnd.x);
  // Locks: neighbours lean together and share a tone.
  float lock = noise(d * (uKind == 1 ? 9. : 7.) + uK * 3.);
  vec3 stray = (aRnd.yzw - .5) * .42 + (vec3(noise(d * 5. + 3.), noise(d * 5. + 11.), noise(d * 5. + 23.)) - .5) * .7;
  float face = smoothstep(0., .8, d.x);
  float lay = uKind == 1 ? mix(1.25, .95, face) : uKind == 4 || uKind == 2 ? 1.5 : 1.1;
  len *= .84 + .32 * lock;
  if (uKind == 1 || uKind == 2) {
    float eye = min(distance(root, uEyeA), distance(root, uEyeB)), snout = distance(root, uNose);
    len *= mix(1., .55, face) * (.16 + .84 * smoothstep(4., 10., eye)) * (.2 + .8 * smoothstep(1.6, 6., snout));
    if (snout < 1.5) len = 0.;
    // On the face the coat runs away from the nose.
    if (uKind == 1) stray += normalize(root - uNose) * 1.2 * face + normalize(root - (distance(root, uEyeA) < distance(root, uEyeB) ? uEyeA : uEyeB)) * 1.4 * smoothstep(9., 4., eye);
  }
  if (uKind == 6) {
    // Inside the ear: bare skin with a few long pale hairs from its foot.
    if (d.x > .12) { if (aRnd.y > .34 || d.z > .1) len = 0.; else { len *= 1.7; lay = 1.6; } }
    else len *= .8;
  }
  vec3 grow = normalize(n * .62 + uComb * lay * .75 + stray * .55);
  // The side of the comb that would run into the skin lies along it.
  grow = normalize(grow + n * max(0., .16 - dot(grow, n)));
  float t = aTip.x;
  vec3 p = root + grow * len * t + (uComb * .28 + vec3(0., -.22, 0.) * (1. - uOver)) * len * t * t;
  vec3 across = normalize(cross(grow, VIEW));
  float w = (uKind == 1 || uKind == 2 || uKind == 4 ? .135 : .175) * (.7 + .6 * aRnd.z);
  p += across * aTip.y * w * (1. - t * .92);
  gl_Position = len < .05 ? vec4(2., 2., 2., 1.) : project(p, uBox);
  vec3 c = coat(d, root);
  float sheen = pow(clamp(1. - abs(dot(grow, normalize(LIGHT + VIEW))), 0., 1.), 2.);
  float tone = (.94 + .12 * aRnd.w) * mix(.94, 1.06, lock);
  float depth = mix(mix(.95, .74, smoothstep(.4, 2.2, len)), 1.08, smoothstep(0., .8, t));
  c = c * lit(root, normalize(n + grow * .35)) * tone * depth;
  // Dark roots stay warm, never grey.
  c = mix(c * vec3(1.02, .96, .89), c, smoothstep(0., .7, t));
  // Light comes through the thin hairs at the edge.
  float rim = pow(1. - clamp(dot(n, VIEW), 0., 1.), 3.);
  vColor = c + vec3(1., .86, .64) * (sheen * .07 + rim * t * .10);
}`
const HAIR_FS = `#version 300 es
precision mediump float;
in vec3 vColor; out vec4 o;
void main(){ o = vec4(vColor, 1.); }`
const SKIN_VS = `${COMMON}
layout(location=0) in vec3 aDir;
uniform vec4 uBox;
out vec3 vDir; out vec3 vPos; out vec3 vN;
void main(){ vDir = aDir; vPos = place(aDir); vN = normalOf(aDir); gl_Position = project(vPos, uBox); }`
const SKIN_FS = `${COMMON}
in vec3 vDir; in vec3 vPos; in vec3 vN; out vec4 o;
float spot(vec2 p, vec2 at, vec2 r){ return 1. - smoothstep(.75, 1.15, length((p - at) / r)); }
void main(){
  vec3 d = normalize(vDir), n = normalize(vN), c;
  float gloss = pow(max(0., dot(n, normalize(LIGHT + VIEW))), 40.);
  if (uKind == 10) {
    if (d.x < 0.) discard;
    // Across the eye as the viewer sees it, so the lights stay where the window is.
    vec2 e = d.yz - uLook * .13;
    float r = length(e);
    vec3 iris = mix(vec3(.50, .575, .575), vec3(.20, .27, .29), smoothstep(-.6, .5, d.z));
    float ray = noise(vec3(atan(e.y, e.x) * 7., r * 3., 1.));
    iris *= .82 + .34 * ray;
    iris = mix(iris, vec3(.56, .56, .43), smoothstep(.66, .48, r) * .35);
    c = mix(iris, vec3(.035, .030, .035), smoothstep(.53, .46, r));
    c = mix(c, vec3(.075, .055, .055), smoothstep(.72, .88, r));
    vec2 v = vec2(dot(n, vec3(1., 0., 0.)), dot(n, vec3(0., VIEW.z, -VIEW.y)));
    c += vec3(.92, .97, 1.) * spot(v, vec2(-.24, .34), vec2(.17, .20));
    c += vec3(.75, .85, .9) * spot(v, vec2(.24, -.26), vec2(.10, .08)) * .55;
    c += vec3(.35, .45, .5) * smoothstep(.2, .9, v.y) * .28;
  } else if (uKind == 11) {
    // Two lids that meet on a curve: down for sleep, up when it is glad.
    if (d.x < -.1) discard;
    float bend = uLid.z * (.5 - d.y * d.y) * .55;
    float hi = d.z - (uLid.x + bend), lo = (uLid.y + bend) - d.z;
    if (hi < 0. && lo < 0.) discard;
    float edge = min(abs(hi), abs(lo));
    c = mix(CREAM, HONEY, .28) * lit(vPos, n) * (.92 + .16 * noise(d * vec3(4., 26., 9.)));
    c = mix(vec3(.23, .13, .09), c, smoothstep(.06, .17, edge));
  } else if (uKind == 12) {
    c = vec3(.93, .50, .49) * (.78 + .34 * clamp(n.y * .6 + .5, 0., 1.));
    c = mix(c, vec3(.45, .16, .17), spot(vec2(abs(d.y), d.z), vec2(.56, -.34), vec2(.24, .26)) * .85);
    c += gloss * .4;
  } else if (uKind == 13) c = mix(vec3(.30, .07, .09), vec3(.52, .17, .18), d.z * .5 + .5);
  else if (uKind == 14) c = vec3(.96, .52, .55) * (.86 + .2 * n.y) * (1. - .16 * smoothstep(.16, 0., abs(d.y))) + gloss * .25;
  else {
    c = coat(d, vPos) * lit(vPos, n) * vec3(.88, .83, .76);
    if (uKind == 6 && d.x > .05) c = mix(vec3(.99, .80, .74), vec3(.90, .58, .53), smoothstep(.95, .1, length(d.yz))) * (.82 + .2 * d.z);
    if (uKind == 1) c = mix(coat(d, vPos) * lit(vPos, n), c, smoothstep(5., 10., min(distance(vPos, uEyeA), distance(vPos, uEyeB))));
    if (uKind == 4 || uKind == 2) c = coat(d, vPos) * lit(vPos, n) * .9;
  }
  o = vec4(c, 1.);
}`
const WHISKER_VS = `${COMMON}
layout(location=0) in vec2 aAt;
uniform vec4 uBox; uniform vec3 uFrom, uMid, uTo;
void main(){
  float t = aAt.x;
  vec3 p = mix(mix(uFrom, uMid, t), mix(uMid, uTo, t), t), way = mix(uMid - uFrom, uTo - uMid, t);
  gl_Position = project(p + normalize(cross(way, VIEW)) * aAt.y * .17 * (1. - t * .8), uBox);
}`
const WHISKER_FS = `#version 300 es
precision mediump float;
out vec4 o;
void main(){ o = vec4(1., .975, .93, 1.) * .85; }`

/** The square of the world the picture shows: its middle and half its size, in the cat's units. */
const SEEN = { x: 0, y: 22, half: 52 }
const HAIRS = 15000, STEPS = 12

export type CatPainter = {
  /** Draws the cat on a 2D canvas, its feet at the origin, `k` pixels of that canvas's units per unit. */
  draw: (ctx: CanvasRenderingContext2D, pose: Pose, k: number, ratio: number) => void
  stop: () => void
}

/** Sets the coat up on a hidden WebGL canvas; null where the device has no graphics to spare for it. */
export function catPainter(): CatPainter | null {
  const cv = document.createElement("canvas")
  const gl = cv.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true })
  if (!gl) return null
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src); gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) console.warn("cat:", gl.getShaderInfoLog(sh))
      gl.attachShader(p, sh)
    }
    gl.linkProgram(p)
    const at_ = new Map<string, WebGLUniformLocation | null>()
    return { p, ok: () => !!gl.getProgramParameter(p, gl.LINK_STATUS), u: (name: string) => { if (!at_.has(name)) at_.set(name, gl.getUniformLocation(p, name)); return at_.get(name)! } }
  }
  type Program = ReturnType<typeof program>
  const hair = program(HAIR_VS, HAIR_FS), skin = program(SKIN_VS, SKIN_FS), whisker = program(WHISKER_VS, WHISKER_FS)
  const stop = () => { gl.getExtension("WEBGL_lose_context")?.loseContext() }
  if (!hair.ok() || !skin.ok() || !whisker.ok()) { stop(); return null }

  const attrib = (i: number, size: number, stride = 0, offset = 0, each = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride, offset); gl.vertexAttribDivisor(i, each) }
  const buffer = (data: Float32Array<ArrayBuffer> | Uint16Array<ArrayBuffer>, target: number = gl.ARRAY_BUFFER) => { gl.bindBuffer(target, gl.createBuffer()); gl.bufferData(target, data, gl.STATIC_DRAW) }

  // Hair roots spread evenly over a ball, in a shuffled order: any first n of them are even too.
  let seed = 7
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296 }
  const order = Array.from({ length: HAIRS }, (_, i) => i)
  for (let i = HAIRS - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] }
  const roots = new Float32Array(HAIRS * 7)
  order.forEach((k, i) => {
    const z = 1 - (2 * k + 1) / HAIRS, r = Math.sqrt(1 - z * z), a = k * 2.399963
    roots.set([r * Math.cos(a), r * Math.sin(a), z, rnd(), rnd(), rnd(), rnd()], i * 7)
  })
  const hairs = gl.createVertexArray()
  gl.bindVertexArray(hairs)
  buffer(new Float32Array([0, -1, 0, 1, 0.45, -1, 0.45, 1, 1, 0]))
  attrib(0, 2)
  buffer(roots)
  attrib(1, 3, 28, 0, 1); attrib(2, 4, 28, 12, 1)

  const ball: number[] = [], faces: number[] = [], A = 40, B = 26
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) {
    const t = (j / B) * Math.PI, a = (i / A) * Math.PI * 2
    ball.push(Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t))
    if (j < B && i < A) { const q = j * (A + 1) + i; faces.push(q, q + A + 1, q + 1, q + 1, q + A + 1, q + A + 2) }
  }
  const skins = gl.createVertexArray()
  gl.bindVertexArray(skins)
  buffer(new Float32Array(ball)); attrib(0, 3)
  buffer(new Uint16Array(faces), gl.ELEMENT_ARRAY_BUFFER)

  const strip = gl.createVertexArray()
  gl.bindVertexArray(strip)
  buffer(new Float32Array(Array.from({ length: STEPS + 1 }, (_, i) => [i / STEPS, -1, i / STEPS, 1]).flat())); attrib(0, 2)
  gl.bindVertexArray(null)

  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0, 0, 0, 0)

  function draw(ctx: CanvasRenderingContext2D, pose: Pose, k: number, ratio: number) {
    if (!gl || gl.isContextLost()) return
    // Twice the size it is shown at: a hair is thinner than a pixel.
    const side = Math.min(1024, Math.round(SEEN.half * 2 * k * ratio * 2))
    if (cv.width !== side) cv.width = cv.height = side
    gl.viewport(0, 0, side, side)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

    const cat = build(pose), over = (1 - Math.cos(pose.roll)) / 2
    const shut = 1 - pose.eyes
    const start = (g: Program) => {
      gl.useProgram(g.p)
      gl.uniform4f(g.u("uBox"), SEEN.x, SEEN.y, 1 / SEEN.half, 1 / SEEN.half)
      gl.uniform3fv(g.u("uHead"), cat.head.o); gl.uniform3fv(g.u("uEyeA"), cat.eyes[0]); gl.uniform3fv(g.u("uEyeB"), cat.eyes[1]); gl.uniform3fv(g.u("uNose"), cat.nose)
      gl.uniform1f(g.u("uOver"), over)
    }
    const part = (g: Program, p: Part) => {
      const { m, r } = p
      gl.uniformMatrix3fv(g.u("uAxes"), false, [...scale(m.f, r[0]), ...scale(m.s, r[1]), ...scale(m.u, r[2])])
      gl.uniform3fv(g.u("uAt"), m.o)
      gl.uniform1i(g.u("uKind"), p.kind); gl.uniform1f(g.u("uK"), p.k ?? 0)
    }
    start(skin)
    // The side axis of the head points to the viewer's left when it faces out.
    gl.uniform2f(skin.u("uLook"), pose.look[0] * (cat.head.s[0] > 0 ? 1 : -1), pose.look[1])
    gl.uniform3f(skin.u("uLid"), lerp(1.3, pose.glad ? 0.05 : -0.3, shut), lerp(-1.3, pose.glad ? 0.05 : -0.3, shut), (pose.glad ? 1 : -1) * shut)
    gl.bindVertexArray(skins)
    for (const p of cat.parts) {
      if (p.kind === KIND.lid && shut < 0.03) continue
      part(skin, p)
      gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0)
    }
    start(hair)
    gl.bindVertexArray(hairs)
    for (const p of cat.parts) if (p.hairs) {
      part(hair, p)
      gl.uniform1f(hair.u("uLong"), p.long ?? 3)
      gl.uniform3fv(hair.u("uComb"), p.comb ?? [0, -1, 0])
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 5, p.hairs)
    }
    start(whisker)
    gl.bindVertexArray(strip)
    const h = cat.head
    for (const sd of [1, -1]) for (const [a, b] of [[-4.6, -1.5], [-5.4, -5.5], [-6.3, -9.5], [-5, -3.6]]) {
      gl.uniform3fv(whisker.u("uFrom"), at(h, [17, sd * 5, a]))
      gl.uniform3fv(whisker.u("uMid"), at(h, [17, sd * 14, (a + b) / 2 + 1.6]))
      gl.uniform3fv(whisker.u("uTo"), at(h, [10, sd * 25, b]))
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (STEPS + 1) * 2)
    }
    const w = SEEN.half * 2 * k
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(cv, -w / 2, -w / 2 - SEEN.y * k, w, w)
  }
  return { draw, stop }
}
