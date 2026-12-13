// Vẽ tay: plays the drawings back the way an artisan makes them, a north-to-south trip in eight scenes.
// A line icon is blocked in on its keyline with a blue pencil, sketched in graphite, inked with a dip
// pen and then cleaned up into a vector (the hand's wobble settles, the anchor points show). A dish is
// blocked in, under-drawn in pencil, then painted shape by shape with a brush that carries the colour
// it is laying, light washes first and highlights last. Each drawing ends with the workshop's seal.
// Everything on screen is a function of the time t, so chapters and the track can seek anywhere.
// The stage is built by hand on the client (lengths need the nodes in the page); React draws the
// frame, the chapters and the controls around it.
import { useEffect, useRef, useState } from "react"
import { PauseIcon, PlayIcon } from "lucide-react"
import { Sec, SecHead } from "@/components/home/section"
import { Button } from "@/components/ui/button"
import { dishes, dishById, shortProvince } from "@/lib/data"
import { lineById, lines } from "@/lib/lines"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Scene = { kind: "line" | "dish"; id: string; name: string; place: string; file: string }
const SCENES: Scene[] = ([["line", "chua-mot-cot"], ["dish", "pho-bo"], ["line", "ao-dai-hue"], ["dish", "bun-bo-hue"], ["line", "chua-cau-hoi-an"], ["dish", "banh-mi-hoi-an"], ["line", "cho-ben-thanh"], ["dish", "com-tam"]] as const)
  .flatMap(([kind, id]): Scene[] => {
    if (kind === "line") { const l = lineById.get(id); return l ? [{ kind, id, name: l.name, place: shortProvince(l), file: l.logo.file }] : [] }
    const d = dishById.get(id)
    return d ? [{ kind, id, name: d.name, place: d.place, file: d.logos.icon.file }] : []
  })

// How each line icon is blocked in before the first real stroke: its keyline frame from the set's
// rules (upright 4–20 × 2–22, wide 2–22 × 4–20, square 3–21), then the few guides an artisan draws
// to find the shape: the axis, the ground, the pitch of a roof, the flare of a sleeve. Each subpath is
// one stroke of the blue pencil; lines run a little past their ends, as they do on paper.
const BLOCK_IN: Record<string, string> = {
  "chua-mot-cot": "M4 2.6V21.4 M20 2.6V21.4 M3.4 2H20.6 M3.4 22H20.6 M12 3.2V21.4 M1.6 20H22.4 M3.2 9L12 4.5L20.8 9 M4.8 12.4H19.2 M7.4 7.6V13 M16.6 7.6V13 M12 15.6L7.4 11.5 M12 15.6L16.6 11.5",
  "ao-dai-hue": "M4 2.6V21.4 M20 2.6V21.4 M12 2.2V22 M4.2 5.6H19.8 M5.6 21H18.4 M5.2 5.4L2.6 13.9 M18.8 5.4L21.4 13.9 M7 7.4V21.6 M17 7.4V21.6 M9.6 3.4L12 1.9L14.4 3.4",
  "chua-cau-hoi-an": "M2 3.4V20.6 M22 3.4V20.6 M1.4 4H22.6 M1.2 21H22.8 M12 6.2V21.6 M1.6 16.6Q12 12.4 22.4 16.6 M1.8 13Q12 8 22.2 13 M4 10.6V21.6 M20 10.6V21.6 M6 15V21.4 M18 15V21.4",
  "cho-ben-thanh": "M3 2.4V21.6 M21 2.4V21.6 M2.4 3H21.6 M1.2 21H22.8 M12 3.4V21.8 M1.4 14H22.6 M9.5 4.4V21.8 M14.5 4.4V21.8 M1.8 11.8H22.2 M9.6 10.5H14.4 M12 8.2V12.8",
}

const LEAD = 0.35, HOLD = 1.5
const NS = "http://www.w3.org/2000/svg"
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const pad2 = (n: number) => String(n).padStart(2, "0")
const mmss = (s: number) => `${Math.floor(s / 60)}:${pad2(Math.floor(s % 60))}`
// A hand starts a stroke slowly, runs through the middle and settles at the end.
const hand = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : p - (Math.sin(2 * Math.PI * p) / (2 * Math.PI)) * 0.85)
const smooth = (p: number) => { const q = clamp(p); return q * q * (3 - 2 * q) }
const el = <TTag extends keyof SVGElementTagNameMap>(tag: TTag, attrs: Record<string, string | number> = {}) => {
  const n = document.createElementNS(NS, tag)
  for (const k in attrs) n.setAttribute(k, String(attrs[k]))
  return n
}

type Tool = "pencil" | "blue" | "pen" | "brush"
type Phase = "block" | "sketch" | "ink" | "paint" | "clean"
type Item = { el: SVGGeometryElement; space: SVGGraphicsElement; tool: Tool; color?: string; weight?: number }
type Stroke = { el: SVGGeometryElement; space: SVGGraphicsElement; len: number; start: number; dur: number; tool: Tool; color?: string; last: number }
type Built = Scene & { i: number; node: SVGSVGElement; strokes: Stroke[]; phases: [Phase, number][]; end: number; start: number; dur: number; extra: (local: number) => void }

/** The file as an inline SVG element, without its title and role. */
function parse(text: string): SVGSVGElement | null {
  const clean = text.trim().replace(/<\?xml[^>]*>/, "").replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "")
  const doc = new DOMParser().parseFromString(clean, "image/svg+xml")
  const svg = doc.documentElement as unknown as SVGSVGElement
  if (svg.nodeName !== "svg") return null
  return document.importNode(svg, true)
}

/** Graphite: a slight wobble, a doubled edge and the grain of the paper showing through. */
function pencilFilter(id: string, u: number, seed: number) {
  const f = el("filter", { id, x: "-10%", y: "-10%", width: "120%", height: "120%" })
  f.innerHTML = `<feTurbulence type="fractalNoise" baseFrequency="${(1 / u).toFixed(4)}" numOctaves="2" seed="${seed}" result="n"/>`
    + `<feDisplacementMap in="SourceGraphic" in2="n" scale="${(0.42 * u).toFixed(3)}" xChannelSelector="R" yChannelSelector="G" result="d"/>`
    + `<feOffset in="d" dx="${(0.09 * u).toFixed(3)}" dy="${(-0.07 * u).toFixed(3)}" result="o"/>`
    + `<feMerge result="m"><feMergeNode in="d"/><feMergeNode in="o"/></feMerge>`
    + `<feTurbulence type="fractalNoise" baseFrequency="${(7 / u).toFixed(4)}" numOctaves="1" seed="${seed + 9}" result="g"/>`
    + `<feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.4 -0.55" result="ga"/>`
    + `<feComposite in="m" in2="ga" operator="in"/>`
  return f
}

/** Ink from a dip pen: the line wanders a little with the hand until it is cleaned up. */
function inkFilter(id: string, u: number, seed: number) {
  const f = el("filter", { id, x: "-10%", y: "-10%", width: "120%", height: "120%" })
  f.innerHTML = `<feTurbulence type="fractalNoise" baseFrequency="${(0.8 / u).toFixed(4)}" numOctaves="2" seed="${seed}" result="n"/>`
    + `<feDisplacementMap in="SourceGraphic" in2="n" scale="${(0.5 * u).toFixed(3)}" xChannelSelector="R" yChannelSelector="G"/>`
  return f
}

/** The points a path is built on, read off its `d`: the anchors a vector editor would show. */
function anchorsOf(node: Element): [number, number][] {
  const tag = node.tagName
  const n = (a: string) => Number(node.getAttribute(a) ?? 0)
  if (tag === "circle") { const [x, y, r] = [n("cx"), n("cy"), n("r")]; return [[x, y - r], [x + r, y], [x, y + r], [x - r, y]] }
  if (tag === "ellipse") { const [x, y, rx, ry] = [n("cx"), n("cy"), n("rx"), n("ry")]; return [[x, y - ry], [x + rx, y], [x, y + ry], [x - rx, y]] }
  if (tag === "line") return [[n("x1"), n("y1")], [n("x2"), n("y2")]]
  if (tag !== "path") return []
  const tok = (node.getAttribute("d") ?? "").match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/g) ?? []
  const size: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 }
  const out: [number, number][] = []
  let x = 0, y = 0, sx = 0, sy = 0, cmd = "", i = 0
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) cmd = tok[i++]
    const lc = cmd.toLowerCase(), rel = cmd !== cmd.toUpperCase()
    if (!(lc in size)) break
    const k = size[lc]
    if (lc === "z") { x = sx; y = sy; continue }
    const a = tok.slice(i, i + k).map(Number)
    if (a.length < k) break
    i += k
    if (lc === "h") x = rel ? x + a[0] : a[0]
    else if (lc === "v") y = rel ? y + a[0] : a[0]
    else { x = rel ? x + a[k - 2] : a[k - 2]; y = rel ? y + a[k - 1] : a[k - 1] }
    if (lc === "m") { sx = x; sy = y; cmd = rel ? "l" : "L" }
    out.push([x, y])
  }
  return out.filter(([px, py], j) => out.findIndex(([qx, qy]) => Math.hypot(px - qx, py - qy) < 0.4) === j)
}

/** An ellipse drawn the way a hand draws one: it starts somewhere, goes round, and runs on a little. */
function looseEllipse(cx: number, cy: number, rx: number, ry: number, from: number) {
  let d = ""
  for (let k = 0; k <= 44; k++) {
    const a = from + (k / 40) * Math.PI * 2, wob = 1 + 0.012 * Math.sin(a * 3 + from)
    d += `${k ? "L" : "M"}${(cx + rx * wob * Math.cos(a)).toFixed(2)} ${(cy + ry * wob * Math.sin(a)).toFixed(2)}`
  }
  return d
}

/** A brush path that covers a box: strokes back and forth along its long side. */
function brushPath(x: number, y: number, w: number, h: number, seed: number) {
  const across = w >= h * 0.7
  const [L, S] = across ? [w, h] : [h, w]
  if (L < 9) return { d: `M${(x + w * 0.3).toFixed(2)} ${(y + h * 0.55).toFixed(2)}L${(x + w * 0.7).toFixed(2)} ${(y + h * 0.45).toFixed(2)}`, width: Math.max(w, h) * 1.5 }
  const rows = Math.max(1, Math.ceil(S / 22)), gap = S / rows, width = Math.max(gap * 1.45, Math.min(S, 10))
  let d = ""
  for (let r = 0; r < rows; r++) {
    const c = (r + 0.5) * gap, tilt = (((seed * 7 + r * 3) % 5) - 2) * 0.6
    const a = r % 2 ? L + 2 : -2, b = r % 2 ? -2 : L + 2
    const p = (s: number, t: number) => (across ? `${(x + s).toFixed(2)} ${(y + t).toFixed(2)}` : `${(x + t).toFixed(2)} ${(y + s).toFixed(2)}`)
    d += `${r ? "L" : "M"}${p(a, c - tilt)}L${p(b, c + tilt)}`
  }
  return { d, width }
}

/** Lays strokes one after another (overlapping, for a brush), then fits the run into a span of time. */
function lay(items: Item[], from: number, span: [number, number], gap: number, overlap = 0) {
  const lens = items.map((it) => it.el.getTotalLength() || 0.01)
  const w = items.map((it, k) => it.weight ?? lens[k])
  const W = w.reduce((a, b) => a + b, 0) || 1
  const durs = w.map((x) => Math.max(0.05, x / W))
  let at = 0
  const starts = durs.map((d) => { const s = at; at += d * (1 - overlap) + gap; return s })
  const run = Math.max(...starts.map((s, k) => s + durs[k]), 0.01)
  const f = clamp(W / (items[0]?.tool === "brush" ? 9000 : 30), span[0], span[1]) / run
  return items.map((it, k): Stroke => {
    it.el.style.strokeDasharray = `${lens[k]} ${lens[k]}`
    it.el.style.strokeDashoffset = String(lens[k])
    it.el.style.visibility = "hidden"
    return { ...it, len: lens[k], start: from + starts[k] * f, dur: durs[k] * f, last: -1 }
  })
}
const endOf = (s: Stroke[], from: number) => s.reduce((m, x) => Math.max(m, x.start + x.dur), from)

/** A line icon: blue-pencil block-in, graphite sketch, ink, clean-up. */
function buildLine(sc: Scene, i: number, art: SVGSVGElement, st: HTMLElement) {
  const vb = art.getAttribute("viewBox") ?? "0 0 24 24", u = Number(vb.split(/\s+/)[2]) / 24
  const node = el("svg", { viewBox: vb, "aria-hidden": "true", class: "hx-rl-line" })
  const defs = el("defs")
  defs.append(pencilFilter(`rl-pc-${i}`, u, 3 + i), inkFilter(`rl-ink-${i}`, u, 11 + i))
  const block = el("g", { class: "hx-rl-block", filter: `url(#rl-pc-${i})` })
  const sketch = el("g", { class: "hx-rl-sketch", filter: `url(#rl-pc-${i})`, transform: "translate(.12 .1) rotate(-.6 12 12)" })
  const ink = el("g", { class: "hx-rl-ink", filter: `url(#rl-ink-${i})` })
  const marks = el("g", { class: "hx-rl-anchors" })
  node.append(defs, block, sketch, ink, marks)
  st.append(node)

  const shapes = [...art.children].filter((c): c is SVGGeometryElement => c instanceof SVGGeometryElement)
  const blocks = (BLOCK_IN[sc.id] ?? "M12 2.6V21.4 M1.6 20H22.4").split(/(?=M)/).map((d) => block.appendChild(el("path", { d: d.trim() })))
  const sketches = shapes.map((s) => sketch.appendChild(s.cloneNode(true) as SVGGeometryElement))
  const inks = shapes.map((s) => ink.appendChild(s.cloneNode(true) as SVGGeometryElement))
  const pts = shapes.flatMap((s) => anchorsOf(s))
  const dots = pts.map(([x, y]) => marks.appendChild(el("rect", { x: (x - 0.42).toFixed(2), y: (y - 0.42).toFixed(2), width: 0.84, height: 0.84 })))

  const sp = node as unknown as SVGGraphicsElement
  const a = lay(blocks.map((e) => ({ el: e, space: sp, tool: "blue" })), LEAD, [0.9, 1.2], 0.05)
  const b = lay(sketches.map((e) => ({ el: e, space: sp, tool: "pencil" })), endOf(a, LEAD) + 0.2, [1.3, 1.7], 0.06)
  const c = lay(inks.map((e) => ({ el: e, space: sp, tool: "pen" })), endOf(b, 0) + 0.3, [2.4, 3], 0.15)
  const inkEnd = endOf(c, 0), clean = 1, end = inkEnd + 0.2 + clean
  const disp = node.querySelector(`#rl-ink-${i} feDisplacementMap`)!
  let lastK = -1
  const extra = (t: number) => {
    // Clean-up: the wobble settles, the pencil fades, the anchors come up and go again.
    const q = clamp((t - inkEnd - 0.2) / clean)
    const k = Math.round((1 - smooth(q * 1.4)) * 1000) / 1000
    if (k !== lastK) {
      lastK = k
      disp.setAttribute("scale", String(0.5 * u * k))
      ink.setAttribute("filter", k > 0 ? `url(#rl-ink-${i})` : "none")
    }
    const fade = String(1 - smooth(q * 1.6))
    block.style.opacity = fade
    sketch.style.opacity = fade
    dots.forEach((d, j) => {
      const on = smooth((q - (j / Math.max(1, dots.length)) * 0.35) / 0.12), off = smooth((q - 0.72) / 0.25)
      d.style.opacity = String(on * (1 - off))
    })
  }
  return { node, strokes: [...a, ...b, ...c], end, extra, phases: [["block", LEAD], ["sketch", b[0]?.start ?? 0], ["ink", c[0]?.start ?? 0], ["clean", inkEnd + 0.2]] as [Phase, number][] }
}

/** A dish: block-in on its main ellipses, pencil under-drawing, then painted shape by shape. */
function buildDish(_sc: Scene, i: number, art: SVGSVGElement, st: HTMLElement) {
  art.setAttribute("width", "200"); art.setAttribute("height", "200")
  const node = el("svg", { viewBox: "0 0 200 200", "aria-hidden": "true", class: "hx-rl-dish" })
  const defs = el("defs")
  defs.append(pencilFilter(`rl-pc-${i}`, 200 / 24, 5 + i))
  const block = el("g", { class: "hx-rl-block", filter: `url(#rl-pc-${i})` })
  const under = el("g", { class: "hx-rl-under", filter: `url(#rl-pc-${i})` })
  node.append(defs, block, art, under)
  st.append(node)
  const box = node.getBoundingClientRect(), area = box.width * box.height || 1
  const sp = node as unknown as SVGGraphicsElement

  // The leaves of the drawing, in paint order.
  const SKIP = new Set(["defs", "title", "clipPath", "mask", "linearGradient", "radialGradient", "filter", "pattern", "symbol", "style"])
  const leaves: SVGGraphicsElement[] = []
  const walk = (p: Element) => { for (const c of [...p.children]) { if (SKIP.has(c.tagName)) continue; if (c.tagName === "g") walk(c); else if (c instanceof SVGGraphicsElement) leaves.push(c) } }
  walk(art)
  // A dish has hundreds of leaves. Measure each once, up front: a read after a DOM write forces a
  // fresh style and layout pass, and reading inside the loops (and the sorts) below cost ~150 ms.
  const areaOf = (e: Element) => { const r = e.getBoundingClientRect(); return (r.width * r.height) / area }
  const sizes = new Map(leaves.map((e) => [e, areaOf(e)]))
  const rel = (e: Element) => sizes.get(e as SVGGraphicsElement) ?? areaOf(e)
  const order = new Map(leaves.map((e, k) => [e, k]))

  // Pencil under-drawing: the outline of every shape big enough to matter.
  const big = leaves.filter((e) => e instanceof SVGGeometryElement && rel(e) > 0.005)
    .sort((x, y) => rel(y) - rel(x)).slice(0, 36).sort((x, y) => (order.get(x) ?? 0) - (order.get(y) ?? 0)) as SVGGeometryElement[]
  const outlines = big.map((e) => {
    const m = e.getCTM(), c = e.cloneNode(false) as SVGGeometryElement
    for (const a of ["fill", "stroke", "style", "filter", "mask", "clip-path", "class", "id", "opacity", "stroke-dasharray"]) c.removeAttribute(a)
    if (m) c.setAttribute("transform", `matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`)
    return under.appendChild(c)
  })

  // Block-in: the main ellipses (bowl rim, plate, shadow), the axis through the biggest one, its level.
  const ells = leaves.filter((e) => e.tagName === "ellipse" || e.tagName === "circle").map((e) => {
    const r = e.getBoundingClientRect(), m = node.getScreenCTM()!.inverse()
    const p0 = new DOMPoint(r.left, r.top).matrixTransform(m), p1 = new DOMPoint(r.right, r.bottom).matrixTransform(m)
    return { cx: (p0.x + p1.x) / 2, cy: (p0.y + p1.y) / 2, rx: (p1.x - p0.x) / 2, ry: (p1.y - p0.y) / 2 }
  }).filter((e) => e.rx > 26).sort((x, y) => y.rx - x.rx)
  const keep: typeof ells = []
  for (const e of ells) if (keep.length < 3 && !keep.some((k) => Math.abs(k.rx - e.rx) < k.rx * 0.12 && Math.abs(k.cy - e.cy) < 8)) keep.push(e)
  const guides: string[] = keep.map((e, k) => looseEllipse(e.cx, e.cy, e.rx * 1.02, e.ry * 1.03, 2.2 + k * 1.7))
  const bb = art.getBBox()
  if (!keep.length && big[0]) {
    const r = big[0].getBBox()
    guides.push(`M${r.x - 6} ${r.y}H${r.x + r.width + 6}`, `M${r.x + r.width} ${r.y - 6}V${r.y + r.height + 6}`, `M${r.x + r.width + 6} ${r.y + r.height}H${r.x - 6}`, `M${r.x} ${r.y + r.height + 6}V${r.y - 6}`)
  }
  const ax = keep[0]?.cx ?? bb.x + bb.width / 2
  guides.push(`M${ax.toFixed(1)} ${(bb.y - 8).toFixed(1)}V${(bb.y + bb.height + 8).toFixed(1)}`)
  if (keep[0]) guides.push(`M${(keep[0].cx - keep[0].rx - 12).toFixed(1)} ${keep[0].cy.toFixed(1)}H${(keep[0].cx + keep[0].rx + 12).toFixed(1)}`)
  const blocks = guides.map((d) => block.appendChild(el("path", { d })))

  // Paint units: each sizeable shape on its own; runs of small ones (grains, herbs) share a brush.
  type Unit = { els: SVGGraphicsElement[] }
  const units: Unit[] = []
  let run: Unit | null = null
  for (const e of leaves) {
    const small = rel(e) < 0.004
    if (small && run && run.els[0].parentNode === e.parentNode && run.els.length < 60) { run.els.push(e); continue }
    const u: Unit = { els: [e] }
    units.push(u)
    run = small ? u : null
  }
  // Reads, then writes, then reads again: each unit's colour first, then every wrap at once, then
  // every wrap's box in one layout pass.
  const looks = units.map((u) => {
    const first = u.els[0], cs = getComputedStyle(first)
    const fill = cs.fill.startsWith("rgb") ? cs.fill : cs.stroke.startsWith("rgb") ? cs.stroke : "rgb(138 90 58)"
    const lineOnly = u.els.length === 1 && first instanceof SVGGeometryElement && cs.fill === "none" && cs.stroke !== "none" && (cs.strokeDasharray === "none" || cs.strokeDasharray === "")
    return { fill, lineOnly }
  })
  const wraps = units.map((u, k) => {
    if (looks[k].lineOnly) return null
    const wrap = el("g")
    u.els[0].before(wrap)
    wrap.append(...u.els)
    return wrap
  })
  const boxes = wraps.map((w) => (w ? { r: w.getBBox(), rel: areaOf(w) } : null))
  let mk = 0
  const items = units.map((u, k): Item => {
    const first = u.els[0], { fill } = looks[k], wrap = wraps[k], bx = boxes[k]
    if (!wrap || !bx) return { el: first as SVGGeometryElement, space: first, tool: "brush", color: fill, weight: Math.max(400, rel(first) * 40000) }
    const r = bx.r, id = `rl-m-${i}-${mk++}`
    const { d, width } = brushPath(r.x, r.y, r.width, r.height, k)
    const mask = el("mask", { id, maskUnits: "userSpaceOnUse", x: r.x - width, y: r.y - width, width: r.width + width * 2, height: r.height + width * 2 })
    const path = el("path", { d, fill: "none", stroke: "#fff", "stroke-width": width.toFixed(2), "stroke-linecap": "round", "stroke-linejoin": "round" })
    mask.append(path)
    defs.append(mask)
    wrap.setAttribute("mask", `url(#${id})`)
    return { el: path, space: wrap, tool: "brush", color: fill, weight: 260 + Math.sqrt(bx.rel) * 9000 }
  })

  const a = lay(blocks.map((e) => ({ el: e, space: sp, tool: "blue" })), LEAD, [0.9, 1.2], 0.06)
  const b = lay(outlines.map((e) => ({ el: e, space: sp, tool: "pencil" })), endOf(a, LEAD) + 0.2, [1.5, 1.9], 0.03)
  const c = lay(items, endOf(b, 0) + 0.25, [3.8, 4.6], 0, 0.42)
  const paintEnd = endOf(c, 0), clean = 0.7, end = paintEnd + 0.15 + clean
  const extra = (t: number) => {
    const p = clamp((t - (c[0]?.start ?? 0)) / Math.max(0.1, paintEnd - (c[0]?.start ?? 0)))
    const q = clamp((t - paintEnd - 0.15) / clean)
    // Pencil stays faintly under the first washes, then is lifted off with the block-in.
    under.style.opacity = String((1 - 0.75 * smooth(p * 1.6)) * (1 - smooth(q)))
    block.style.opacity = String((1 - 0.5 * smooth(p * 3)) * (1 - smooth(q)))
  }
  return { node, strokes: [...a, ...b, ...c], end, extra, phases: [["block", LEAD], ["sketch", b[0]?.start ?? 0], ["paint", c[0]?.start ?? 0], ["clean", paintEnd + 0.15]] as [Phase, number][] }
}

// The tools, each 48 × 48 with the working tip at (3, 45).
function ToolArt({ tool }: { tool: Tool }) {
  if (tool === "pen") return (
    <>
      <path d="M17 31L41 7a3.6 3.6 0 0 1 5 5L22 36z" fill="#3a2a1e" />
      <path d="M41 7l5 5" stroke="#c9a067" strokeWidth="2.4" />
      <path d="M19 33l5 5" stroke="#1d1510" strokeWidth="1.4" opacity=".6" />
      <path d="M3 45l7.4-16.2 8.8 8.8z" fill="#c8c2b6" />
      <path d="M3 45l7.4-16.2 3.2 3.2z" fill="#e9e4da" />
      <path d="M3 45l8.6-11.6" stroke="#5b544a" strokeWidth=".9" />
      <circle cx="11.9" cy="33.2" r="1.1" fill="#5b544a" />
    </>
  )
  if (tool === "brush") return (
    <>
      <path d="M20 28L41.5 6.5a3 3 0 0 1 4.2 4.2L24.2 32.2z" fill="#c9a067" />
      <path d="M27.5 20.5l4.2 4.2M35 13l4.2 4.2" stroke="#8a6a3e" strokeWidth="1.2" />
      <path d="M41.5 6.5l4.2 4.2" stroke="#7a5a32" strokeWidth="1.6" />
      <path d="M17.6 30.4l4-4 4.4 4.4-4 4z" fill="#3a2a1e" />
      <path d="M3 45c1.6-6.2 6.8-13.3 14.6-14.6l4.4 4.4C20.7 42.6 13.6 46.6 3 45z" fill="#2b2119" />
      <path className="hx-tip" d="M3 45c1.4-4 4.6-8.4 9-10.2l3.4 3.4C13.8 42.6 9 45.3 3 45z" />
    </>
  )
  const blue = tool === "blue"
  return (
    <>
      <path d="M15 33L40.5 7.5a3.5 3.5 0 0 1 5 5L20 38z" fill={blue ? "#4f7fb0" : "#d8b26a"} />
      <path d="M17.5 35.5L43 10" stroke={blue ? "#3d6a98" : "#b88f45"} strokeWidth="1.6" />
      <path d="M40.5 7.5l5 5" stroke="#9aa0a6" strokeWidth="2.6" />
      <path d="M3 45l12-12 5 5z" fill="#ecd3a8" />
      <path d="M3 45l4.6-9.6 5 5z" fill={blue ? "#5d8fc4" : "#3b3631"} />
    </>
  )
}
const TOOLS: Tool[] = ["blue", "pencil", "pen", "brush"]

export function DrawnReel() {
  const t = useT()
  const fig = useRef<HTMLElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const toolEls = useRef<Partial<Record<Tool, SVGSVGElement | null>>>({})
  const seal = useRef<HTMLDivElement>(null)
  const phaseEl = useRef<HTMLSpanElement>(null)
  const fill = useRef<HTMLElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLElement | null)[]>([])
  const ctl = useRef<{ seek: (to: number, go?: boolean) => void; toggle: () => void; at: () => number; total: number; startOf: (i: number) => number; playing: () => boolean } | null>(null)
  const [scene, setScene] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const labels = useRef<Record<Phase | "done", string>>({} as Record<Phase | "done", string>)
  labels.current = {
    done: t("Finished", "Hoàn thành"),
    block: t("Blocking in", "Dựng hình"),
    sketch: t("Pencil sketch", "Phác chì"),
    ink: t("Inking", "Đi nét mực"),
    paint: t("Painting", "Tô màu"),
    clean: t("Cleaning up", "Làm sạch nét"),
  }

  useEffect(() => {
    let dead = false, raf = 0
    const cleanups: (() => void)[] = []
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches

    // Building the stage is heavy (parse eight SVGs, measure every stroke: ~0.6 s in one go), and
    // the reel sits far down the home page. So wait until it comes within a screen or so, and
    // build one scene per task, letting the browser paint in between, so nothing on the page stalls.
    const pause = () => new Promise<void>((r) => setTimeout(r, 0))
    const gone = () => dead // read through a call: the unmount flips it while a build awaits
    const near = new Promise<void>((r) => {
      if (!fig.current) return r()
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); r() } }, { rootMargin: "100% 0px" })
      io.observe(fig.current)
      cleanups.push(() => io.disconnect())
    })
    near.then(() => dead ? Promise.reject(new Error("gone")) : Promise.all(SCENES.map((sc) => fetch(`/logos/${sc.file}`).then((r) => (r.ok ? r.text() : Promise.reject(r.status)))))).then(async (texts) => {
      if (dead || !stage.current || !screen.current || !fig.current) return
      const st = stage.current, scr = screen.current, root = fig.current

      // Build each scene once and measure it, a scene per task.
      const built: Built[] = []
      let total = 0
      for (const [i, sc] of SCENES.entries()) {
        await pause()
        if (gone()) return
        const art = parse(texts[i])
        if (!art) continue
        const b = sc.kind === "line" ? buildLine(sc, i, art, st) : buildDish(sc, i, art, st)
        b.node.remove()
        const dur = b.end + HOLD
        built.push({ ...sc, i, ...b, start: total, dur })
        total += dur
      }
      if (!built.length) return

      // ---- The tool: on the tip of whatever is being drawn, lifted and carried between strokes.
      let toolOn: Tool | null = null
      const showTool = (tool: Tool | null) => {
        if (tool === toolOn) return
        toolOn = tool
        TOOLS.forEach((k) => { const n = toolEls.current[k]; if (n) { n.classList.toggle("off", k !== tool); n.style.opacity = "" } })
      }
      const at = (s: Stroke, p: number, r: DOMRect) => {
        const len = s.len * clamp(p), pt = s.el.getPointAtLength(len), m = s.space.getScreenCTM()
        if (!m) return null
        const q = new DOMPoint(pt.x, pt.y).matrixTransform(m)
        const pt2 = s.el.getPointAtLength(Math.min(s.len, len + 0.5)), q2 = new DOMPoint(pt2.x, pt2.y).matrixTransform(m)
        return { x: q.x - r.left, y: q.y - r.top, dx: q2.x - q.x, dy: q2.y - q.y }
      }
      function placeTool(sc: Built, local: number) {
        const ss = sc.strokes
        let k = -1
        for (let j = 0; j < ss.length; j++) if (ss[j].start <= local) k = j
        if (k < 0) { showTool(null); return }
        const s = ss[k], r = scr.getBoundingClientRect()
        let pos: ReturnType<typeof at>, lift = 0, tool = s.tool, fade = 1
        const done = local >= s.start + s.dur
        // While painting, the brush is on whichever shape it started last.
        const live = ss.slice(0, k + 1).reverse().find((x) => local < x.start + x.dur)
        if (!done || live) pos = at(live ?? s, hand((local - (live ?? s).start) / (live ?? s).dur), r)
        else {
          const next = k + 1 < ss.length ? ss[k + 1] : null, a = at(s, 1, r)
          const b = next && at(next, 0, r)
          if (!a) { showTool(null); return }
          if (!next) {
            // Done: the hand lifts the tool and takes it off the paper.
            const g = (local - s.start - s.dur) / 0.7
            if (g >= 1) { showTool(null); return }
            const e = smooth(g)
            pos = { x: a.x + e * 70, y: a.y + e * 40, dx: 1, dy: 0 }
            lift = e * 14
            fade = 1 - smooth((g - 0.35) / 0.65)
          } else if (b) {
            const g = smooth((local - s.start - s.dur) / Math.max(0.01, next.start - s.start - s.dur))
            pos = { x: a.x + (b.x - a.x) * g, y: a.y + (b.y - a.y) * g, dx: b.x - a.x, dy: b.y - a.y }
            lift = Math.sin(Math.PI * g) * Math.min(14, 4 + Math.hypot(b.x - a.x, b.y - a.y) * 0.12)
            if (g > 0.5) tool = next.tool
          } else pos = a
        }
        if (!pos) { showTool(null); return }
        showTool(tool)
        const te = toolEls.current[tool]
        if (!te) return
        const tilt = clamp((pos.dx || 0) * 2.2 - (pos.dy || 0) * 1.2, -7, 7)
        te.style.transform = `translate(${(pos.x - 2.75).toFixed(1)}px, ${(pos.y - 41.25 - lift).toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`
        te.style.setProperty("--lift", String(lift / 14))
        te.style.opacity = fade < 1 ? fade.toFixed(3) : ""
        if (tool === "brush") { const c = (live ?? s).color; if (c) te.style.setProperty("--paint", c) }
      }

      // ---- One frame.
      let shown = -1, phaseShown = ""
      function render(tt: number) {
        let k = built.findIndex((s) => tt < s.start + s.dur)
        if (k < 0) k = built.length - 1
        const sc = built[k], local = tt - sc.start
        if (shown !== sc.i) {
          shown = sc.i
          st.replaceChildren(sc.node)
          setScene(sc.i)
          bars.current.forEach((b, j) => { if (b && j !== sc.i) b.style.width = "0" })
        }
        for (const s of sc.strokes) {
          const p = Math.round(hand((local - s.start) / s.dur) * 1000) / 1000
          if (p === s.last) continue
          s.last = p
          s.el.style.strokeDashoffset = String(s.len * (1 - p))
          // A round cap would show a dot where a stroke has not started yet.
          s.el.style.visibility = p > 0 ? "" : "hidden"
        }
        sc.extra(local)
        placeTool(sc, local)
        let ph: Phase = sc.phases[0][0]
        for (const [name, from] of sc.phases) if (local >= from) ph = name
        const label = local >= sc.end ? "done" : ph
        if (label !== phaseShown && phaseEl.current) {
          phaseShown = label
          phaseEl.current.textContent = label === "done" ? labels.current.done : labels.current[ph]
        }
        // The seal goes down once the drawing is finished.
        if (seal.current) {
          const q = clamp((local - sc.end - 0.1) / 0.22)
          seal.current.style.opacity = String(q > 0 ? 0.92 * Math.min(1, q * 2) : 0)
          seal.current.style.transform = `rotate(-4deg) scale(${(1.35 - 0.35 * smooth(q)).toFixed(3)})`
        }
        const bar = bars.current[sc.i]
        if (bar) bar.style.width = `${clamp(local / sc.end) * 100}%`
        const pc = (tt / total) * 100
        if (fill.current) fill.current.style.width = `${pc}%`
        track.current?.setAttribute("aria-valuenow", String(Math.round(pc)))
        track.current?.setAttribute("aria-valuetext", `${mmss(tt)} / ${mmss(total)}, ${pad2(sc.i + 1)} ${sc.name}`)
        if (clock.current) clock.current.textContent = `${mmss(tt)} / ${mmss(total)}`
      }

      // ---- Playback.
      let tt = calm ? built[0].end + 0.5 : 0, on = false, wanted = !calm, visible = false, last = 0
      const loop = (now: number) => {
        raf = 0
        if (!on || dead) return
        tt = (tt + Math.min(0.1, (now - last) / 1000)) % total
        last = now
        render(tt)
        raf = requestAnimationFrame(loop)
      }
      const setOn = (v: boolean) => {
        if (v === on) return
        on = v
        setPlaying(v)
        if (v) { last = performance.now(); if (!raf) raf = requestAnimationFrame(loop) }
      }
      const settle = () => setOn(wanted && visible && !document.hidden)
      const seek = (to: number, go = true) => { tt = clamp(to, 0, total - 0.01); render(tt); if (go) { wanted = true; visible = true; settle() } }
      ctl.current = {
        seek, total,
        toggle: () => { wanted = !on; setOn(wanted) },
        at: () => tt,
        startOf: (i) => built.find((b) => b.i === i)?.start ?? 0,
        playing: () => on,
      }
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; settle() }, { threshold: 0.35 })
      io.observe(root)
      const onVis = () => settle()
      document.addEventListener("visibilitychange", onVis)
      cleanups.push(() => { io.disconnect(); document.removeEventListener("visibilitychange", onVis) })
      // Without motion, open on the first drawing finished.
      render(tt)
      setReady(true)
    }).catch(() => {})

    return () => {
      dead = true
      if (raf) cancelAnimationFrame(raf)
      cleanups.forEach((f) => f())
      ctl.current = null
      stage.current?.replaceChildren()
    }
  }, [])

  // ---- The track: click or drag to seek, arrows to step.
  const seekAt = (x: number) => {
    const c = ctl.current, r = track.current?.getBoundingClientRect()
    if (c && r) c.seek(((x - r.left) / r.width) * c.total, c.playing())
  }
  const onKey = (e: React.KeyboardEvent) => {
    const c = ctl.current
    if (!c) return
    const step = ({ ArrowRight: 2, ArrowUp: 2, ArrowLeft: -2, ArrowDown: -2, PageUp: 10, PageDown: -10, Home: -c.total, End: c.total } as Partial<Record<string, number>>)[e.key]
    if (step === undefined) return
    e.preventDefault()
    c.seek(c.at() + step, c.playing())
  }

  const sc = SCENES[scene]
  const count = `${pad2(scene + 1)} / ${pad2(SCENES.length)}`

  return (
    <Sec id="drawn" aria-labelledby="drawn-title" className="grid items-center gap-7 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[900px]:gap-12">
      <div>
        <SecHead
          id="drawn-title" eyebrow={t("Behind the icons", "Hậu trường")} className="mb-[22px]"
          title={t("Every dish and line icon is drawn by hand", "Từng món ăn, từng line icon đều được vẽ tay")}
          lead={t(
            `The ${dishes.length} dishes and ${lines.length} line icons were drawn for vnlogos the way an artisan works: blocked in, sketched in pencil, inked or painted shape by shape, then cleaned up into SVGs that stay sharp at any size. Watch eight of them being drawn, from Hà Nội to Sài Gòn.`,
            `${dishes.length} món ăn và ${lines.length} line icon được vẽ riêng cho vnlogos theo cách của người thợ vẽ: dựng hình, phác chì, đi nét mực hay tô màu từng mảng, rồi làm sạch thành SVG sắc nét ở mọi kích thước. Xem tám hình trong số đó được vẽ ra, từ Hà Nội vào Sài Gòn.`,
          )}
        />
        <ol id="dr-chapters" className="m-0 grid list-none grid-cols-2 gap-1.5 p-0">
          {SCENES.map((s, i) => (
            <li key={s.id}>
              <button
                type="button" data-scene={i} aria-current={i === scene ? "step" : undefined} data-current={i === scene || undefined}
                onClick={() => ctl.current?.seek(ctl.current.startOf(i))}
                className="group relative flex w-full items-center gap-2 overflow-hidden rounded-[10px] border bg-card px-2.5 py-2 text-left text-secondary-foreground transition-colors outline-none hover:border-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-current:border-[color-mix(in_srgb,var(--gold)_55%,var(--border))] data-current:text-foreground sm:gap-2.5 sm:px-3 sm:py-[9px]"
              >
                <b className="font-mono text-[11px] leading-none font-medium text-muted-foreground group-data-current:text-gold">{pad2(i + 1)}</b>
                <span className="grid min-w-0 text-[13px] font-semibold">
                  <span className="truncate">{s.name}</span>
                  <small className="hidden truncate font-mono text-[11px] leading-[1.4] font-normal text-muted-foreground sm:block">{s.place}</small>
                </span>
                <i ref={(n) => { bars.current[i] = n }} className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>

      <figure
        ref={fig} id="reel" aria-label={t("Animation: icons and dishes being drawn by hand", "Hoạt ảnh: icon và món ăn đang được vẽ tay")}
        className="m-0 overflow-hidden rounded-2xl border bg-black shadow-[0_0_0_1px_rgb(231_177_76/.08),0_20px_44px_-20px_rgb(0_0_0/.85)]"
      >
        <div ref={screen} className="hx-reel-screen relative aspect-[4/3] overflow-hidden text-[#231a13]">
          <span className="absolute top-3.5 left-4 z-[3] inline-flex items-center gap-[7px] font-mono text-[11px] leading-none font-medium tracking-[.08em] text-[#6b5a45] uppercase">
            <i className={cn("size-2 rounded-full bg-[#d8402c]", playing ? "hx-rec" : "opacity-40")} aria-hidden="true" />
            <span ref={phaseEl}>{t("Blocking in", "Dựng hình")}</span>
          </span>
          <span className="absolute top-3.5 right-4 z-[3] font-mono text-[11px] leading-none font-medium tracking-[.08em] text-[#6b5a45] tabular-nums">{count}</span>
          <div ref={stage} className="hx-reel-stage absolute inset-[13%_10%_17%]" data-kind={sc.kind} />
          {!ready && <div className="absolute inset-[13%_10%_17%] grid place-items-center" aria-hidden="true"><span className="size-[38%] animate-pulse rounded-full bg-[#231a13]/5" /></div>}
          {TOOLS.map((k) => (
            <svg key={k} ref={(n) => { toolEls.current[k] = n }} className={cn("hx-tool off pointer-events-none absolute top-0 left-0 z-[2] size-11", k === "brush" && "hx-brush")} viewBox="0 0 48 48" aria-hidden="true">
              <ToolArt tool={k} />
            </svg>
          ))}
          <div ref={seal} className="hx-seal absolute right-4 bottom-3 z-[2] opacity-0" aria-hidden="true">
            <svg viewBox="0 0 40 40" className="size-10">
              <defs>
                <filter id="rl-seal-ink" x="-5%" y="-5%" width="110%" height="110%">
                  <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" />
                  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3 -.9" result="a" />
                  <feComposite in="SourceGraphic" in2="a" operator="in" result="c" />
                  <feTurbulence type="fractalNoise" baseFrequency=".18" numOctaves="1" seed="2" result="w" />
                  <feDisplacementMap in="c" in2="w" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
              <g filter="url(#rl-seal-ink)">
                <rect x="1.5" y="1.5" width="37" height="37" rx="3" fill="#b8322a" />
                <rect x="4.5" y="4.5" width="31" height="31" rx="1.5" fill="none" stroke="#f6eedf" strokeWidth="1.3" />
                <text x="20" y="18.2" textAnchor="middle" fill="#f6eedf" fontFamily="Georgia, 'Times New Roman', serif" fontSize="11" fontWeight="700">VẼ</text>
                <text x="20" y="30.4" textAnchor="middle" fill="#f6eedf" fontFamily="Georgia, 'Times New Roman', serif" fontSize="9.4" fontWeight="700">TAY</text>
              </g>
            </svg>
          </div>
          <figcaption className="absolute bottom-3.5 left-4 z-[2] flex items-baseline gap-2 text-[15px] font-semibold text-[#231a13]">
            <b className="font-mono text-[11px] leading-none font-medium text-[#b04a17]">{pad2(scene + 1)}</b> {sc.name}
            <small className="font-mono text-[11.5px] leading-none font-normal text-[#6b5a45]">{sc.place}</small>
          </figcaption>
        </div>
        <div className="flex h-12 items-center gap-3 pr-3.5 pl-2 text-[#ffffff]">
          <Button
            variant="ghost" size="icon" disabled={!ready}
            aria-label={playing ? t("Pause", "Tạm dừng") : t("Play", "Phát")}
            onClick={() => ctl.current?.toggle()}
            className="size-[34px] text-inherit hover:bg-white/10 hover:text-white dark:hover:bg-white/10 [&_svg]:size-[18px]"
          >
            {playing ? <PauseIcon fill="currentColor" strokeWidth={0} /> : <PlayIcon fill="currentColor" strokeWidth={0} />}
          </Button>
          <div
            ref={track} id="reel-track" role="slider" tabIndex={0}
            aria-label={t("Position", "Vị trí")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
            onKeyDown={onKey}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); seekAt(e.clientX) }}
            onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) seekAt(e.clientX) }}
            className="group/track relative h-[18px] flex-1 cursor-pointer touch-none rounded outline-none before:absolute before:inset-x-0 before:top-[7px] before:h-1 before:rounded-sm before:bg-[#ffffff]/20 before:content-[''] focus-visible:ring-2 focus-visible:ring-[#e7b14c] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <i ref={fill} className="absolute top-[7px] left-0 h-1 w-0 rounded-sm bg-[#e7b14c] after:absolute after:-top-1 after:-right-1.5 after:size-3 after:rounded-full after:bg-[#ffffff] after:shadow-[0_1px_4px_rgb(0_0_0/.5)] after:transition-transform after:content-[''] group-hover/track:after:scale-125" />
          </div>
          <span ref={clock} className="font-mono text-xs leading-none whitespace-nowrap text-[#ffffff]/70 tabular-nums">0:00</span>
        </div>
      </figure>
    </Sec>
  )
}
