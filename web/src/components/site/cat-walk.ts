// What the cat of the cat cursor does: it runs to the pointer (a walk, a trot, then a gallop, each paw
// planted while the body passes over it), stands, then sits beside it. It rears up and swats at a click
// (the other paw for the right button, both for the middle one), gets ready to pounce while the button
// is held, meows at three quick clicks, crouches while the page scrolls, kneads when the pointer rests
// on it, dances when it shakes gently and falls over dizzy when it shakes hard. Left alone it washes,
// stretches, rolls over and naps. Over a link, a button or a field it steps aside, so it never hides
// what is about to be clicked. The drawing is cat-draw.ts; this moves one small fixed canvas about.
import { REST, catPainter, type Pose } from "@/components/site/cat-draw"

/** Screen pixels per unit of the drawing: about 80px tall sitting. */
const K = 1.5
/** The canvas in CSS pixels, and where the feet stand on it. */
const W = 300, H = 270, FX = 150, FY = 205
/** The cat's middle above its feet, and how far from the pointer it sits. */
const MID = 34, REACH = 66
const TAU = Math.PI * 2
const CLICKS = "a,button,input,textarea,select,label,summary,[role=button],[role=tab],[role=option],[role=slider],[role=switch],[contenteditable=true]"

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const wrap = (a: number) => a - TAU * Math.round(a / TAU)
const ease = (k: number) => k * k * (3 - 2 * k)

type Act = { kind: "meow" | "roll" | "wash" | "stretch"; from: number; till: number }
type Bit = { x: number; y: number; from: number; size: number; drift: number }

/** Starts the cat on a canvas at the mouse's place; `say` is its meow. Returns the way to stop it. */
export function startCat(cv: HTMLCanvasElement, mouse: { x: number; y: number }, say: () => string): () => void {
  const ctx = cv.getContext("2d")
  const painter = ctx && catPainter()
  if (!ctx || !painter) return () => {}
  const uncursor = paintCursors()
  cv.style.width = `${W}px`
  cv.style.height = `${H}px`

  const p: Pose = { ...REST, sit: 0 }
  let mx = mouse.x, my = mouse.y, onClick = false
  // It comes in from the bottom edge, a little to one side of the mouse.
  let x = clamp(mx + (mx > innerWidth / 2 ? -170 : 170), 40, innerWidth - 40), y = innerHeight + 90, entering = true
  let goal: { x: number; y: number } | null = null
  let vx = 0, vy = 0
  let now = performance.now() / 1000, moved = now, swatAt = -9, swatBy = 0, wheelAt = -9, purrTill = 0, dizzyTill = 0, blinkAt = now + 2, earAt = now + 4, actAt = now + 5, bitAt = 0
  let act: Act | null = null, clicks: number[] = []
  const hearts: Bit[] = [], zeds: Bit[] = []
  // The shakes: when the pointer last turned back, how far it had gone, and which way it goes.
  let turns: { at: number; gone: number }[] = [], shakeWay = 0, shakeGone = 0
  let raf = 0, timer = 0, dpr = 0

  /** Where to stand by the pointer, coming from the side the cat is on now. */
  function beside(): { x: number; y: number } {
    const inX = (v: number) => clamp(v, 38, innerWidth - 38), inY = (v: number) => clamp(v, 88, innerHeight - 8)
    let ax = x - mx, ay = y - MID - my
    const d = Math.hypot(ax, ay)
    if (d < 6) { ax = 0.8; ay = 0.6 } else { ax /= d; ay /= d }
    const spot = (a: number, b: number) => ({ x: inX(mx + a * REACH), y: inY(my + b * REACH + MID) })
    const free = (s: { x: number; y: number }) => Math.hypot(s.x - mx, s.y - MID - my) > REACH * 0.8
    // Against the window's edge that side has no room: take the first other side that has.
    return [spot(ax, ay), spot(-ax, ay), spot(ax, -ay), spot(1, 0), spot(-1, 0), spot(0, -1)].find(free) ?? spot(ax, ay)
  }

  // Everything that moves is on a spring: it leans into a change, runs past it a little and settles.
  type Sprung = "sit" | "lie" | "rear" | "bow" | "roll" | "hop" | "slope" | "stretch" | "lean" | "headYaw" | "headPitch" | "headTilt" | "eyes" | "mouth" | "paw" | "both" | "wash" | "tailBend" | "wag" | "ear" | "earsBack"
  const rate: Partial<Record<Sprung, number>> = {}
  /** Pulls a value to `goal`: `pace` in radians a second, `calm` 1 for no overshoot, less for bounce. */
  function spring(key: Sprung, aim: number, pace: number, calm: number, dt: number) {
    let v = rate[key] ?? 0
    for (let i = 0, h = dt / 4; i < 4; i++) { v += (pace * pace * (aim - p[key]) - 2 * calm * pace * v) * h; p[key] += v * h }
    rate[key] = v
  }
  const kick = (key: Sprung, by: number) => { rate[key] = (rate[key] ?? 0) + by }

  // The step: how far through it is, and how much of it is trot and gallop.
  let phase = 0, stride = 0, yawRate = 0, stoodAt = 0, wasGoing = false, wasAsleep = false, wokeAt = -9, held = false
  /** When each leg lands, in turns of the step: a walk, a trot, a gallop. */
  const BEATS = [[0.75, 0.5, 0.52], [0.25, 0, 0.64], [0.5, 0, 0], [0, 0.5, 0.1]]
  /** The paws of a real step: down, each stays where it is on the ground while the body goes over it. */
  function walk(ground: number, dt: number) {
    const trot = ease(clamp((ground - 45) / 80, 0, 1)), run = ease(clamp((ground - 190) / 190, 0, 1))
    const of = (a: number, b: number, c: number) => a + (b - a) * trot + (c - b) * run
    const down = of(0.64, 0.5, 0.3), reach = of(4.2, 6.6, 9), high = of(2.6, 4, 6.5)
    phase += Math.min(6.2, (ground * down) / (2 * reach)) * dt
    p.feet = BEATS.map(([a, b, c]) => {
      let beat = a + wrapTurn(b - a) * trot
      beat += wrapTurn(c - beat) * run
      const k = (((phase - beat) % 1) + 1) % 1
      if (k < down) return [reach * (1 - (2 * k) / down) * stride, 0] as const
      const air = (k - down) / (1 - down)
      return [reach * (2 * ease(air) - 1) * stride, Math.sin(Math.PI * air) * high * stride] as const
    })
    // A gallop folds and stretches the back and leaves the ground twice; a trot only bobs.
    const t = phase * TAU, g = run * stride, b = (1 - run) * stride
    return {
      hop: g * (2.6 + 2.6 * Math.cos(2 * (t - 0.42 * TAU))) + b * (0.7 + trot * 0.9) * (0.5 + 0.5 * Math.cos(2 * t)),
      slope: g * 0.2 * Math.cos(t - 0.27 * TAU) + b * 0.025 * Math.sin(2 * t),
      stretch: g * 0.13 * Math.cos(t - 0.42 * TAU),
      run: g,
    }
  }
  const wrapTurn = (a: number) => a - Math.round(a)

  function step(dt: number) {
    const near = (r: number) => 1 - Math.exp(-dt * r)
    const dx = mx - x, dy = my - (y - MID), d = Math.hypot(dx, dy) || 1
    const idle = now - moved
    if (y <= innerHeight - 8) entering = false
    if (!entering) { x = clamp(x, 24, Math.max(24, innerWidth - 24)); y = clamp(y, 60, Math.max(60, innerHeight - 6)) }

    // Too far: run after it. On top of something to click: step aside.
    const inWay = onClick && Math.abs(dx) < 42 && Math.abs(dy) < 50
    if (goal || d > REACH + 22 || inWay) goal = beside()
    const dizzy = now < dizzyTill, swat = now - swatAt, waking = now - wokeAt < 0.42
    if (dizzy) goal = null
    // Off its back, out of its stretch and through with its swat before it runs on.
    const ready = !(p.roll > 0.5 && p.roll < TAU - 0.5) && !waking && (swat > 0.3 || d > 260)
    if (goal && ready) {
      const gx = goal.x - x, gy = goal.y - y, g = Math.hypot(gx, gy)
      if (g < 3) goal = null
      else {
        const top = Math.min(clamp(g * 9, 60, 1700), g / Math.max(dt, 0.001))
        vx += ((gx / g) * top - vx) * near(15); vy += ((gy / g) * top - vy) * near(15)
        x += vx * dt; y += vy * dt
      }
    } else { vx *= 1 - near(18); vy *= 1 - near(18) }
    const speed = Math.hypot(vx, vy), going = !!goal && ready
    // Down the page is away over the ground, which is seen from low: more steps for the same pixels.
    const ground = Math.hypot(vx, vy / 0.55) / K
    stride += ((going ? 1 : 0) - stride) * near(going ? 18 : 12)
    const gait = walk(going ? ground : 0, dt)

    // It pulls up short: the weight goes forward, the back springs.
    if (wasGoing && !going) { stoodAt = now; kick("slope", -clamp(speed / 260, 0.3, 2.6)); kick("stretch", -clamp(speed / 420, 0.2, 1.4)); kick("tailBend", (Math.random() - 0.5) * 5) }
    if (!wasGoing && going) kick("slope", 1.5)
    wasGoing = going

    const asleep = !going && !goal && idle > 11
    if (wasAsleep && !asleep && !dizzy) wokeAt = now
    wasAsleep = asleep

    // Something to do while it waits; the mouse moving off ends it.
    if (going || asleep || dizzy) {
      if (act?.kind !== "meow" || going) act = null
      actAt = now + 3 + Math.random() * 2
    } else if (!act && idle > 2.2 && now > actAt) {
      const kind = (["meow", "wash", "wash", "roll", "stretch"] as const)[Math.floor(Math.random() * 5)]
      act = { kind, from: now, till: now + { meow: 1.3, wash: 3, roll: 2.8, stretch: 1.5 }[kind] }
    }
    if (act && now > act.till) { act = null; actAt = now + 3 + Math.random() * 3 }
    const kind = act?.kind, rolling = kind === "roll", meow = kind === "meow", washing = kind === "wash"

    // Over on its back with a bump, then on round to its feet.
    const onBack = dizzy || (rolling && now < act!.till - 0.8)
    const rollTo = onBack ? Math.PI : p.roll > 1.2 ? TAU : 0
    if (onBack && p.roll < 0.05 && (rate.roll ?? 0) < 1) kick("hop", dizzy ? 60 : 26)
    spring("roll", rollTo, dizzy ? 11 : going || goal ? 15 : 7.5, onBack ? (dizzy ? 0.42 : 0.62) : 0.85, dt)
    if (rollTo === TAU && Math.abs(p.roll - TAU) < 0.05) { p.roll = 0; rate.roll = 0 }
    const down = p.roll > 0.2 && p.roll < TAU - 0.2

    const free = !going && !asleep && !down && !waking
    const dancing = free && now < purrTill
    const petted = free && (dancing || (!onClick && idle > 0.2 && Math.abs(dx) < 32 && dy < 16 && dy > -48))
    const crouch = free && !petted && now - wheelAt < 0.4
    // The button held down: it gets ready to pounce, rump up and wiggling.
    const stalk = free && held && swat > 0.45

    // The swat: a dip, up on its hind legs, the blow, and down again.
    const swinging = swat < 0.42 && !down && !asleep
    const reared = swinging && swat > 0.06 ? (swatBy === 1 ? 1 : 0.85) : dancing ? 0.45 : 0

    const side = clamp(dx / Math.max(d, 30), -1, 1)
    // Along its run; once there it faces out of the page, turned to the pointer.
    const yaw = going && speed > 30 ? Math.atan2(vy, vx) : asleep || down ? (Math.sin(p.yaw) > 0.3 ? p.yaw : Math.PI / 2 - side * 0.7) : Math.PI / 2 - side * (washing ? 0.4 : 0.85)
    const turned = wrap(yaw - p.yaw) * near(going ? 15 : 9)
    p.yaw = wrap(p.yaw + turned)
    yawRate += ((dt > 0 ? turned / dt : 0) - yawRate) * near(16)

    const seated = free && !crouch && !stalk && !swinging && !dancing && kind !== "stretch" && (now - stoodAt > 0.7 || petted || washing)
    spring("sit", seated ? 1 : 0, going ? 22 : 12, going ? 1 : 0.72, dt)
    spring("lie", asleep ? 1 : crouch ? 0.72 : 0, asleep ? 3.6 : 16, asleep ? 1 : 0.7, dt)
    const wake = clamp((now - wokeAt) / 0.42, 0, 1), long = kind === "stretch" ? Math.sin(Math.PI * clamp((now - act!.from) / 1.5, 0, 1)) : 0
    spring("bow", waking ? Math.sin(Math.PI * wake) * 0.9 : long ? long : stalk ? 0.8 : swinging && swat < 0.06 ? 0.4 : 0, 20, 0.8, dt)
    spring("rear", reared, swinging ? 27 : 15, 0.62, dt)
    spring("hop", gait.hop + (dancing ? Math.abs(Math.sin(now * 8.5)) * 6 : 0), going ? 60 : 24, going ? 1 : 0.55, dt)
    if (p.hop < 0) { p.hop = 0; if ((rate.hop ?? 0) < 0) rate.hop = -(rate.hop ?? 0) * 0.35 }
    spring("slope", gait.slope + (dancing ? Math.sin(now * 8.5) * 0.06 : 0), going ? 60 : 17, going ? 1 : 0.42, dt)
    spring("stretch", gait.stretch + long * 0.1, going ? 60 : 19, going ? 1 : 0.4, dt)
    spring("lean", going ? clamp(-yawRate * 0.028 * gait.run, -0.3, 0.3) : stalk ? Math.sin(now * 21) * 0.06 : dancing ? Math.sin(now * 8.5) * 0.14 : 0, 22, 0.7, dt)

    // Paws on the spot: kneading while it is stroked.
    if (petted && !dancing && stride < 0.1) { const k = Math.sin(now * 6.5); p.feet = [[0, Math.max(0, k) * 3.4], [0, Math.max(0, -k) * 3.4], [0, 0], [0, 0]] }

    // The paw on the pointer's side for a plain click, the other one for the right button.
    if (p.paw < 0.05 && (swinging || washing)) p.pawSide = (dx * -Math.sin(p.yaw) >= 0 ? 1 : -1) * (swinging && swatBy === 2 ? -1 : 1)
    const lick = washing ? clamp(Math.min(now - act!.from - 0.25, act!.till - now - 0.25) * 6, 0, 1) : 0
    spring("paw", swinging && swat > 0.03 ? 1 : lick, swinging ? 42 : 13, 0.75, dt)
    spring("both", swinging && swatBy === 1 ? 1 : 0, 34, 0.7, dt)
    spring("wash", swinging ? 0 : lick, 20, 0.9, dt)
    p.swing = swatBy === 1 && swinging ? Math.sin(swat * 26) : lick ? 0 : 1 - 2 * ease(clamp((swat - 0.12) / 0.11, 0, 1))

    // The head leads: it turns first, stays level at a run, and nods along with the washing.
    const out = wrap(Math.PI / 2 - p.yaw), licks = lick * Math.sin(now * 11)
    spring("headYaw", going ? (Math.abs(out) < 2.2 ? clamp(out * 0.36, -0.55, 0.55) : 0) : asleep || down ? 0 : -side * 0.26 * Math.sin(p.yaw), 14, 0.65, dt)
    spring("headPitch", asleep ? -0.12 : going ? 0.02 - gait.slope * 0.35 : washing ? -0.16 + licks * 0.13 : petted ? 0.18 : meow ? 0.26 : stalk ? 0.1 : clamp(-dy / Math.max(d, 40), -0.7, 1) * 0.26, washing ? 26 : 13, 0.6, dt)
    spring("headTilt", petted ? Math.sin(now * 3.4) * 0.2 : down ? Math.sin(now * 5) * 0.16 : washing ? 0.12 * p.pawSide + licks * 0.04 : asleep ? 0.07 : 0, 10, 0.6, dt)

    // The tail trails behind a turn, stands up glad, and only its tip moves when it sits still.
    p.tail += dt * (going ? 9 : stalk ? 11 : petted ? 4 : asleep ? 0.6 : 2.3)
    spring("wag", going ? 0.55 : asleep ? 0.3 : stalk ? 1.5 : 1, 8, 0.8, dt)
    spring("tailBend", clamp(-yawRate * 0.16, -1.3, 1.3), 9, 0.32, dt)
    p.paddle += dt * (dizzy ? 9 : 5)
    p.breath = Math.sin(now * (asleep ? 1.7 : 3)) * (asleep ? 1.5 : 0.7)
    p.look = [clamp(dx / 60, -1, 1), clamp(-dy / 60, -1, 1)]

    // Each wait ends in a blink; now and then two come close together.
    if (now > blinkAt) blinkAt = now + (Math.random() < 0.2 ? 0.3 : 2 + Math.random() * 3.5)
    const shut = asleep || petted || meow || lick > 0.5 || waking || long > 0.4 || blinkAt - now < 0.13 || (down && p.roll > 2)
    p.glad = petted || meow || down || washing || long > 0
    p.eyes += ((shut ? 0 : 1) - p.eyes) * near(asleep ? 5 : 30)
    spring("mouth", meow && now - act!.from < 0.95 ? 1 : waking || long > 0.6 ? 0.8 : 0, 24, 0.7, dt)
    p.mouth = clamp(p.mouth, 0, 1.2)
    if (now > earAt) earAt = now + 2.2 + Math.random() * 3.5
    spring("ear", earAt - now < 0.1 ? 1 : 0, 34, 0.4, dt)
    spring("earsBack", gait.run * 0.8 + (stalk || crouch ? 0.6 : 0) + (dizzy ? 0.5 : 0), 14, 0.7, dt)

    // Hearts over a petted cat, z's over a sleeping one.
    if (now > bitAt && (petted || (asleep && p.lie > 0.9))) {
      if (petted) { hearts.push({ x: (Math.random() - 0.5) * 34, y: -78, from: now, size: 5 + Math.random() * 2, drift: Math.random() * TAU }); bitAt = now + 0.55 }
      else { zeds.push({ x: Math.cos(p.yaw) * 28 + 12, y: -44, from: now, size: 9 + (zeds.length % 3) * 2, drift: Math.random() * TAU }); bitAt = now + 1.5 }
    }
    return { asleep, meow, dizzy: dizzy && down }
  }
  function paint(meow: boolean, dizzy: boolean) {
    if (!ctx) return
    const ratio = Math.min(3, devicePixelRatio || 1)
    if (ratio !== dpr) { dpr = ratio; cv.width = W * dpr; cv.height = H * dpr }
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, cv.width, cv.height)
    ctx.setTransform(dpr, 0, 0, dpr, FX * dpr, FY * dpr)
    ctx.fillStyle = "rgba(0,0,0,.13)"
    ctx.beginPath(); { const s = 1 - Math.min(0.4, p.hop * 0.025); ctx.ellipse(0, 0, (33 + p.lie * 7 - p.rear * 6) * s, (11 + p.lie * 3) * s, 0, 0, TAU) }; ctx.fill()
    painter!.draw(ctx, p, K, dpr)

    bits(hearts, 1.3, (b, k) => {
      const r = b.size * (0.6 + 0.4 * Math.min(1, k * 5))
      ctx.beginPath(); ctx.moveTo(0, r * 0.9)
      ctx.bezierCurveTo(-r * 1.5, -r * 0.1, -r * 0.8, -r * 1.2, 0, -r * 0.4)
      ctx.bezierCurveTo(r * 0.8, -r * 1.2, r * 1.5, -r * 0.1, 0, r * 0.9)
      ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.stroke(); ctx.fillStyle = "#e8477f"; ctx.fill()
    })
    bits(zeds, 2.6, (b) => {
      ctx.font = `700 ${b.size}px "Be Vietnam Pro", sans-serif`
      ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.strokeText("z", 0, 0); ctx.fillStyle = "#171717"; ctx.fillText("z", 0, 0)
    })
    if (dizzy) stars()
    if (meow && act) bubble(Math.min(1, (now - act.from) / 0.14, (act.till - now) / 0.14))
  }
  function bits(list: Bit[], life: number, draw: (b: Bit, k: number) => void) {
    if (!ctx) return
    for (let i = list.length - 1; i >= 0; i--) {
      const b = list[i], k = (now - b.from) / life
      if (k >= 1) { list.splice(i, 1); continue }
      ctx.save()
      ctx.globalAlpha = Math.min(1, k * 6, (1 - k) * 2.5)
      ctx.translate(b.x + Math.sin(b.drift + k * 5) * 4 + (life > 2 ? k * 14 : 0), b.y - k * 38)
      draw(b, k)
      ctx.restore()
    }
  }
  /** Stars going round over a dizzy cat. */
  function stars() {
    if (!ctx) return
    ctx.lineJoin = "round"
    for (let i = 0; i < 4; i++) {
      const a = now * 4.5 + (i * TAU) / 4, r = 5 + Math.sin(a) * 1.4
      ctx.beginPath()
      for (let j = 0; j < 10; j++) { const b = (j * Math.PI) / 5 - Math.PI / 2 + now, q = j % 2 ? r * 0.45 : r; ctx.lineTo(Math.cos(a) * 34 + Math.cos(b) * q, -74 + Math.sin(a) * 9 + Math.sin(b) * q) }
      ctx.closePath()
      ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.stroke(); ctx.fillStyle = "#f0a92e"; ctx.fill()
    }
  }
  function bubble(k: number) {
    if (!ctx || k <= 0) return
    const text = say()
    ctx.save()
    // Under the window's top edge there is no room over its head: the bubble goes beside it.
    const top = y < 142, dir = x > innerWidth - 130 ? -1 : 1
    ctx.translate(top ? dir * 76 : dir * 18, top ? -60 : -108)
    ctx.scale(0.6 + 0.4 * ease(k), 0.6 + 0.4 * ease(k))
    ctx.globalAlpha = k
    ctx.font = '700 15px "Be Vietnam Pro", sans-serif'
    ctx.textAlign = "center"; ctx.textBaseline = "middle"
    const w = ctx.measureText(text).width / 2 + 13
    ctx.beginPath(); ctx.roundRect(-w, -15, w * 2, 30, 15)
    if (!top) { ctx.moveTo(-dir * 12 - 5, 13); ctx.lineTo(-dir * 13, 22); ctx.lineTo(-dir * 12 + 6, 13) }
    ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = "#171717"; ctx.stroke(); ctx.fillStyle = "#fff"; ctx.fill()
    ctx.fillStyle = "#171717"; ctx.fillText(text, 0, 1)
    ctx.restore()
  }

  function frame(ms: number) {
    const t = ms / 1000, dt = clamp(t - now, 0, 0.05)
    now = Math.max(now, t)
    const s = step(dt)
    paint(s.meow, s.dizzy)
    cv.style.transform = `translate3d(${(x - FX).toFixed(1)}px,${(y - FY).toFixed(1)}px,0)`
    // Asleep it only breathes: a few frames a second are enough.
    if (s.asleep && p.lie > 0.98) timer = window.setTimeout(() => { raf = requestAnimationFrame(frame) }, 90)
    else raf = requestAnimationFrame(frame)
  }
  function wake() {
    moved = Math.max(now, performance.now() / 1000)
    if (timer) { clearTimeout(timer); timer = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame) }
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    if (Math.hypot(e.clientX - mx, e.clientY - my) > 1) wake()
    shake(e.clientX - mx)
    mx = e.clientX; my = e.clientY
    onClick = e.target instanceof Element && !!e.target.closest(CLICKS)
  }
  /** Five turns back and forth in under a second are a shake: short sweeps are gentle, long ones hard. */
  function shake(by: number) {
    if (!by) return
    if (Math.sign(by) !== shakeWay) {
      if (shakeGone > 14) turns.push({ at: now, gone: shakeGone })
      shakeWay = Math.sign(by); shakeGone = 0
    }
    shakeGone += Math.abs(by)
    turns = turns.filter((t) => now - t.at < 0.9)
    if (turns.length < 5 || now < dizzyTill) return
    const sweep = turns.reduce((n, t) => n + t.gone, 0) / turns.length
    if (sweep > 130) { dizzyTill = now + 2.4; purrTill = 0 } else purrTill = now + 1.8
    turns = []
  }
  const onUp = () => { held = false }
  const onWheel = () => { wake(); wheelAt = now }
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button > 2) return
    wake()
    // Clicks in a row strike again from up there, without the dip.
    swatAt = now - swatAt < 0.45 ? now - 0.07 : now
    swatBy = e.button; held = !e.button
    if (e.button) return
    clicks = [...clicks.filter((t) => now - t < 1.1), now]
    if (clicks.length >= 3 && act?.kind !== "meow") { clicks = []; act = { kind: "meow", from: now, till: now + 1.3 } }
  }
  addEventListener("pointermove", onMove, { passive: true })
  addEventListener("pointerdown", onDown, { passive: true, capture: true })
  addEventListener("wheel", onWheel, { passive: true })
  addEventListener("pointerup", onUp, { passive: true, capture: true })
  addEventListener("pointercancel", onUp, { passive: true, capture: true })
  raf = requestAnimationFrame(frame)
  return () => {
    cancelAnimationFrame(raf); clearTimeout(timer)
    removeEventListener("pointermove", onMove)
    removeEventListener("wheel", onWheel)
    removeEventListener("pointerup", onUp, { capture: true })
    removeEventListener("pointercancel", onUp, { capture: true })
    removeEventListener("pointerdown", onDown, { capture: true })
    uncursor()
    painter.stop()
  }
}

/**
 * The pointer itself turns into the cat's ball of wool, and into a paw over what can be clicked. They
 * are real CSS cursors, so they never trail behind the hand; text fields, the grab hands and the
 * resize arrows stay the system's own.
 */
function paintCursors(): () => void {
  const draw = (size: number, art: (c: CanvasRenderingContext2D) => void) => (ratio: number) => {
    const c = document.createElement("canvas")
    c.width = c.height = size * ratio
    const g = c.getContext("2d")
    if (g) { g.scale(ratio, ratio); g.lineCap = "round"; art(g) }
    return `url(${c.toDataURL()})`
  }
  const wool = draw(22, (c) => {
    const disc = (r: number, fill: string) => { c.beginPath(); c.arc(11, 11, r, 0, TAU); c.fillStyle = fill; c.fill() }
    disc(9.5, "#8f4c12"); disc(8.6, "#fff"); disc(6.6, "#f2a03a")
    c.strokeStyle = "#a85c14"; c.lineWidth = 1.1
    c.beginPath(); c.arc(4, 9, 6.6, -0.5, 0.95); c.stroke()
    c.beginPath(); c.arc(4.5, 6.5, 9.3, 0.05, 0.95); c.stroke()
    c.beginPath(); c.arc(17, 18, 8.6, -2.75, -1.75); c.stroke()
  })
  const paw = draw(30, (c) => {
    const pads = (grow: number, fill: string) => {
      c.fillStyle = fill
      for (const [x, y, rx, ry, a] of [[6.6, 13, 2.5, 3.3, -0.45], [11.6, 7.8, 2.7, 3.7, -0.15], [18.4, 7.8, 2.7, 3.7, 0.15], [23.4, 13, 2.5, 3.3, 0.45]]) { c.beginPath(); c.ellipse(x, y, rx + grow, ry + grow, a, 0, TAU); c.fill() }
      c.beginPath(); c.moveTo(15, 13.6 - grow)
      c.bezierCurveTo(19.4 + grow, 13.6 - grow, 22.6 + grow, 18.4, 21.8 + grow, 21.4 + grow * 0.6)
      c.bezierCurveTo(21 + grow, 24.4 + grow, 17.6, 23.2 + grow, 15, 23.2 + grow)
      c.bezierCurveTo(12.4, 23.2 + grow, 9 - grow, 24.4 + grow, 8.2 - grow, 21.4 + grow * 0.6)
      c.bezierCurveTo(7.4 - grow, 18.4, 10.6 - grow, 13.6 - grow, 15, 13.6 - grow)
      c.fill()
    }
    pads(3, "#8f4c12"); pads(2.1, "#fff"); pads(0, "#f2a03a")
  })
  const rule = (sel: string, img: (r: number) => string, hot: string, or: string) =>
    `${sel}{cursor:${img(1)} ${hot},${or}!important;cursor:image-set(${img(1)} 1x,${img(2)} 2x) ${hot},${or}!important}`
  const root = "html.cat-on"
  const press = ":is(a[href],button,summary,select,label[for],label:has(input),[role=button],[role=tab],[role=option],[role=menuitem],[role=menuitemradio],[role=checkbox],[role=radio],[role=switch],input:is([type=checkbox],[type=radio],[type=button],[type=submit],[type=color],[type=file])):not(:disabled,[aria-disabled=true])"
  const el = document.createElement("style")
  el.textContent = `${rule(`${root},${root} body`, wool, "11 11", "auto")}${rule(`${root} ${press},${root} ${press} :not(input,textarea)`, paw, "15 11", "pointer")}`
  document.head.append(el)
  document.documentElement.classList.add("cat-on")
  return () => { el.remove(); document.documentElement.classList.remove("cat-on") }
}
