// What the cat of the cat cursor does: it runs to the pointer and sits down beside it, swats at a
// click (the other paw for the right button, both for the middle one), meows at three quick ones,
// crouches while the page scrolls, purrs when the pointer rests on it or shakes gently, falls over
// dizzy when it shakes hard, rolls over now and then and naps when the mouse stops. Over a link, a button or a field it steps aside, so it never hides what is
// about to be clicked. The drawing is cat-draw.ts; this moves one small fixed canvas about the window.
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

type Act = { kind: "meow" | "roll"; from: number; till: number }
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
  let act: Act | null = null, rollTo = 0, clicks: number[] = []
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

  function step(dt: number) {
    const near = (rate: number) => 1 - Math.exp(-dt * rate)
    const to = (key: "sit" | "lie" | "headYaw" | "headPitch" | "headTilt" | "eyes" | "mouth" | "paw" | "both" | "stride" | "ear", v: number, rate = 10) => { p[key] += (v - p[key]) * near(rate) }
    const dx = mx - x, dy = my - (y - MID), d = Math.hypot(dx, dy) || 1
    const idle = now - moved
    if (y <= innerHeight - 8) entering = false
    if (!entering) { x = clamp(x, 24, Math.max(24, innerWidth - 24)); y = clamp(y, 60, Math.max(60, innerHeight - 6)) }

    // Too far: run after it. On top of something to click: step aside.
    const inWay = onClick && Math.abs(dx) < 42 && Math.abs(dy) < 50
    if (goal || d > REACH + 26 || inWay) goal = beside()
    const dizzy = now < dizzyTill
    if (dizzy) goal = null
    if (goal) {
      const gx = goal.x - x, gy = goal.y - y, g = Math.hypot(gx, gy)
      if (g < 3) goal = null
      else {
        // Up on its feet first, if it was on its back.
        const speed = p.roll > 0.4 && p.roll < TAU - 0.4 ? 0 : Math.min(clamp(g * 5.5, 70, 1150), g / Math.max(dt, 0.001))
        vx += ((gx / g) * speed - vx) * near(14); vy += ((gy / g) * speed - vy) * near(14)
        x += vx * dt; y += vy * dt
      }
    }
    if (!goal) { vx *= 1 - near(16); vy *= 1 - near(16) }
    const speed = Math.hypot(vx, vy), going = !!goal

    // Something to do while it waits; the mouse moving off ends it.
    const asleep = !going && idle > 11
    if (going || asleep || dizzy) {
      if (act?.kind === "roll" || going) act = null
      actAt = now + 3.5 + Math.random() * 3
    } else if (!act && idle > 2.5 && now > actAt) act = Math.random() < 0.5 ? { kind: "meow", from: now, till: now + 1.3 } : { kind: "roll", from: now, till: now + 2.6 }
    if (act && now > act.till) { act = null; actAt = now + 4 + Math.random() * 3 }
    const rolling = act?.kind === "roll", meow = act?.kind === "meow"

    // On its back for a while, then on round to its feet.
    rollTo = dizzy || (rolling && now < act!.till - 0.7) ? Math.PI : p.roll > (going ? Math.PI * 0.9 : 1.2) ? TAU : 0
    p.roll += clamp(rollTo - p.roll, -dt * 9, dt * (going || dizzy ? 14 : 6))
    if (p.roll > TAU - 0.02) p.roll = 0
    const down = p.roll > 0.15

    const petted = !going && !asleep && !down && (now < purrTill || (!onClick && idle > 0.2 && Math.abs(dx) < 32 && dy < 16 && dy > -48))
    const crouch = !going && !asleep && !down && !petted && now - wheelAt < 0.35
    const swat = now - swatAt
    const swinging = swat < 0.34

    // Heading: along its run; once there it faces out of the page, turned to the pointer.
    const side = clamp(dx / Math.max(d, 30), -1, 1)
    const yaw = going && speed > 30 ? Math.atan2(vy, vx) : asleep || down ? (Math.sin(p.yaw) > 0.3 ? p.yaw : Math.PI / 2 - side * 0.7) : Math.PI / 2 - side * 0.75
    p.yaw = wrap(p.yaw + wrap(yaw - p.yaw) * near(going ? 13 : 8))
    // The face keeps to the viewer a little, even running sideways.
    const out = wrap(Math.PI / 2 - p.yaw)
    to("headYaw", going ? (Math.abs(out) < 2.2 ? clamp(out * 0.36, -0.55, 0.55) : 0) : asleep || down ? 0 : -side * 0.2 * Math.sin(p.yaw))
    to("headPitch", asleep ? -0.1 : going ? 0.04 : petted ? 0.16 : meow ? 0.2 : clamp(-dy / Math.max(d, 40), -0.7, 1) * 0.24)
    to("headTilt", petted ? Math.sin(now * 3.4) * 0.16 : down ? Math.sin(now * 5) * 0.12 : asleep ? 0.06 : 0, 7)
    to("sit", going || asleep || down || crouch ? 0 : 1, 9)
    to("lie", asleep ? 1 : crouch ? 0.75 : 0, asleep ? 4 : 11)
    to("stride", going ? clamp(speed / 190, 0.45, 1) : 0, 14)
    p.gait += dt * (going ? clamp(speed / 17, 9, 24) : down ? 7 : 0)
    p.tail += dt * (going ? 7 : petted ? 3.2 : asleep ? 0.6 : 2)
    p.breath = Math.sin(now * (asleep ? 1.7 : 3)) * (asleep ? 1.5 : 0.7)
    p.look = [clamp(dx / 60, -1, 1), clamp(-dy / 60, -1, 1)]

    // The paw on the pointer's side for a plain click, the other one for the right button.
    if (p.paw < 0.05 && swinging) p.pawSide = (dx * -Math.sin(p.yaw) >= 0 ? 1 : -1) * (swatBy === 2 ? -1 : 1)
    to("both", swinging && swatBy === 1 ? 1 : 0, swinging ? 34 : 13)
    to("paw", swinging ? 1 : 0, swinging ? 34 : 13)
    p.swing = Math.cos(clamp(swat / 0.3, 0, 1) * Math.PI)

    // Each wait ends in a blink; now and then two come close together.
    if (now > blinkAt) blinkAt = now + (Math.random() < 0.2 ? 0.3 : 2 + Math.random() * 3.5)
    const blink = blinkAt - now < 0.13
    p.glad = petted || meow || down
    to("eyes", asleep || petted || meow || blink || (down && p.roll > 2) ? 0 : 1, asleep ? 5 : 30)
    to("mouth", meow && now - act!.from < 0.95 ? 1 : 0, 18)
    if (now > earAt) earAt = now + 2.5 + Math.random() * 4
    to("ear", earAt - now < 0.16 ? 1 : 0, 26)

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
    ctx.beginPath(); ctx.ellipse(0, 0, 33 + p.lie * 7, 11 + p.lie * 3, 0, 0, TAU); ctx.fill()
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
  const onWheel = () => { wake(); wheelAt = now }
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button > 2) return
    wake()
    swatAt = now; swatBy = e.button
    if (e.button) return
    clicks = [...clicks.filter((t) => now - t < 1.1), now]
    if (clicks.length >= 3 && act?.kind !== "meow") { clicks = []; act = { kind: "meow", from: now, till: now + 1.3 } }
  }
  addEventListener("pointermove", onMove, { passive: true })
  addEventListener("pointerdown", onDown, { passive: true, capture: true })
  addEventListener("wheel", onWheel, { passive: true })
  raf = requestAnimationFrame(frame)
  return () => {
    cancelAnimationFrame(raf); clearTimeout(timer)
    removeEventListener("pointermove", onMove)
    removeEventListener("wheel", onWheel)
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
