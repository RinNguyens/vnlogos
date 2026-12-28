// An ecosystem (data/groups.json) as it shows on the pages: the Family chip under a logo's name, which
// opens the group's page, and the map on that page, drawn on a <canvas>: the parent in the middle and
// its logos on circles round it, each a link to its own page. A member is a brand, a bank or a tech
// logo (tech:<id>), so the same map draws Masan and Google.
import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowRightIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { groupHref, groupIds, memberCount, memberHex, memberHref, memberOf, parentRef, type Group } from "@/lib/data"
import { logoFile, techUrl } from "@/lib/tech-file"
import { tFor, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * The picture a member is drawn from and how it fills its square: a brand's tile fills it ("tile"), a
 * bank's wordmark is a wide plate on white ("plate"), a tech logo a mark in the middle of white ("icon").
 */
type Art = { src: string; thumb: string; fit: "tile" | "plate" | "icon"; bg: string }
const artOf = (id: string): Art => {
  const m = memberOf(id)
  if (m.kind === "brand") return { src: logoFile(m.e.logo.file), thumb: `/thumbs/brands/${id}.png`, fit: "tile", bg: m.e.background }
  if (m.kind === "tech") { const src = techUrl(m.e); return { src, thumb: src, fit: "icon", bg: "#FFFFFF" } }
  const src = m.e.logos.color ? `/logos/${m.e.logos.color.file}` : ""
  return { src, thumb: src, fit: "plate", bg: "#FFFFFF" }
}

/** Under a logo's name: the family it belongs to, a few of its logos stacked, and the way to all of them. */
export function FamilyChip({ group, current }: { group: Group; current: string }) {
  const t = useT()
  // An app on a blockchain is not of its family: Uniswap is "on Monad".
  const word = !group.network ? "Family" : current === parentRef(group) ? "Ecosystem" : t("On", "Trên")
  const ids = groupIds(group).filter((id) => id !== current).slice(0, 5)
  return (
    <SiteLink to={groupHref(group)} title={group.network ? t(`Every logo of the ${group.name} ecosystem`, `Mọi logo trong hệ sinh thái ${group.name}`) : t(`Every logo of the ${group.name} family`, `Mọi logo trong gia đình ${group.name}`)}
      className="group/fam inline-flex h-9 max-w-full items-center gap-2.5 rounded-full bg-muted py-1 pr-2 pl-1.5 transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
      <span className="flex flex-none items-center" aria-hidden="true">
        {ids.map((id, i) => {
          const a = artOf(id)
          return (
            <span key={id} className="-ml-2 grid size-6 place-items-center overflow-hidden rounded-[7px] shadow-[0_0_0_2px_var(--muted)] transition-[margin] duration-300 first:ml-0 group-hover/fam:-ml-1 group-hover/fam:first:ml-0" style={{ zIndex: ids.length - i, background: a.bg }}>
              <img src={a.thumb} alt="" width={24} height={24} loading="lazy" className={a.fit === "tile" ? "size-full" : a.fit === "icon" ? "size-4 object-contain" : "max-h-3 max-w-5 object-contain"} />
            </span>
          )
        })}
      </span>
      <span className="flex min-w-0 items-baseline gap-1.5 text-[13px]">
        <span className="font-mono text-[10.5px] tracking-[.08em] text-muted-foreground uppercase">{word}</span>
        <span className="truncate font-medium text-foreground">{group.name}</span>
      </span>
      <span className="flex-none rounded-full bg-card px-1.5 py-0.5 font-mono text-[11px] leading-none text-secondary-foreground">{memberCount(group) + 1}</span>
      <ArrowRightIcon className="size-3.5 flex-none text-muted-foreground transition-transform group-hover/fam:translate-x-0.5 group-hover/fam:text-foreground" aria-hidden="true" />
    </SiteLink>
  )
}

// ---- The map

type RGB = [number, number, number]
type RGBA = [number, number, number, number]
let probe: CanvasRenderingContext2D | null = null
/** A colour as [r, g, b, a], read by painting it, so hex, rgb() and oklch() all work. */
const rgbaOf = (css: string): RGBA => {
  probe ||= document.createElement("canvas").getContext("2d", { willReadFrequently: true })!
  probe.clearRect(0, 0, 1, 1); probe.fillStyle = "#000"; probe.fillStyle = css; probe.fillRect(0, 0, 1, 1)
  const d = probe.getImageData(0, 0, 1, 1).data
  return [d[0], d[1], d[2], d[3] / 255]
}
const over = ([r, g, b, a]: RGBA, [R, G, B]: RGB): RGB => [R + (r - R) * a, G + (g - G) * a, B + (b - B) * a]
const lum = (c: RGB) => {
  const f = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])
}
const rgba = (c: RGB, a = 1) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0} / ${Math.max(0, Math.min(1, a))})`

/** The page's colours and fonts, read from the CSS so the map follows the light and dark themes. */
type Col = { fg: RGB; muted: RGB; line: RGB; card: RGB; pop: RGB; gold: RGB; sans: string; mono: string; dark: boolean }
function palette(el: HTMLElement): Col {
  const read = (v: string) => { el.style.color = `var(${v})`; const c = getComputedStyle(el).color; el.style.color = ""; return rgbaOf(c) }
  const c = read("--card"), card: RGB = [c[0], c[1], c[2]]
  return {
    card, fg: over(read("--foreground"), card), muted: over(read("--muted-foreground"), card), line: over(read("--border"), card),
    pop: over(read("--popover"), card), gold: over(read("--gold"), card),
    sans: getComputedStyle(el).fontFamily, mono: getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace",
    dark: lum(card) < 0.2,
  }
}
/** A logo's own colour, for its dot in the key. */
const hexOf = (id: string) => memberHex(memberOf(id))

/** A logo on a circle of radius `r`, at angle `a0` before the circles turn; `dir` is which way and how fast its circle turns. */
type Node = { id: string; name: string; x: number; y: number; r: number; a0: number; dir: number; size: number; part: number; k: number; art: Art }
type Part = { full: string; label: string; hex: string; count: number }
/** `rings`: the dashed circles inside the outer one. */
type Layout = { w: number; h: number; cx: number; cy: number; outer: number; rings: number[]; dots: number; parent: Node; parts: Part[]; nodes: Node[] }

const NAME = (f: string) => `600 12.5px ${f}`, SUB = (f: string) => `500 10.5px ${f}`
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))
const clamp01 = (x: number) => clamp(x, 0, 1)
const easeBack = (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2
const easeOut = (x: number) => 1 - (1 - x) ** 3

function fitText(c: CanvasRenderingContext2D, s: string, max: number) {
  if (c.measureText(s).width <= max) return s
  while (s.length > 1 && c.measureText(`${s}…`).width > max) s = s.slice(0, -1)
  return `${s.trimEnd()}…`
}

/**
 * Circles round the parent, as many logos on the outer one as fit and some on the inner, dashed one,
 * in the order of their businesses, so a family's logos stay side by side. Past CROWD logos (the 134
 * apps on Monad) there are four circles. `poster` takes the whole width, for a PNG with every name.
 */
const CROWD = 64
function layout(g: Group, w: number, names: string[], poster = false): Layout {
  const D = poster ? w : Math.round(Math.min(w, clamp(w * 0.72, 420, 720)))
  const h = D, cx = w / 2, cy = h / 2
  const outer = D * 0.4, inner = D * 0.245, dots = D * 0.19
  const sOuter = Math.round(clamp(D * 0.12, 46, 86)), sInner = Math.round(clamp(D * 0.1, 40, 72))
  const node = (id: string, a0: number, r: number, dir: number, size: number, part: number, k: number): Node =>
    ({ id, name: memberOf(id).e.name, x: cx + Math.cos(a0) * r, y: cy + Math.sin(a0) * r, r, a0, dir, size, part, k, art: artOf(id) })
  const parent = node(parentRef(g), 0, 0, 0, Math.round(clamp(D * 0.19, 66, poster ? 260 : 136)), -1, 0)
  const parts: Part[] = g.sections.map((s, i) => ({ full: names[i], label: names[i].split(" · ")[0], hex: hexOf(s.members[0]), count: s.members.length }))
  const nodes: Node[] = []
  // Every logo in turn round the circle, a business's logos together with a little room between
  // businesses; from five logos up, every third steps in to the inner circle.
  // A big family (Google's 38) puts every other logo on the inner circle instead, and the tiles
  // shrink to the room between neighbours on their circle, so none overlap.
  const order = g.sections.flatMap((s, i) => s.members.map((id, j) => ({ id, part: i, first: j === 0 })))
  if (order.length > CROWD) {
    const radii = [0.462, 0.386, 0.31, 0.234].map((k) => k * D), turn = [1, -1.15, 1.3, -1.45]
    const total = radii.reduce((x, y) => x + y, 0), pitch = (total * Math.PI * 2) / order.length
    const size = Math.round(poster ? Math.min(pitch * 0.62, D * 0.04) : Math.min(sOuter, pitch * 0.84))
    // Each logo goes to the circle furthest behind its share of the room, then every circle is spaced evenly.
    const on: (typeof order[number] & { k: number })[][] = radii.map(() => [])
    order.forEach((m, k) => {
      const owed = radii.map((r, i) => ((k + 1) * r) / total - on[i].length)
      on[owed.indexOf(Math.max(...owed))].push({ ...m, k })
    })
    on.forEach((list, i) => list.forEach((m, j) => nodes.push(node(m.id, -Math.PI / 2 + ((j + 0.5) / list.length) * Math.PI * 2, radii[i], turn[i], size, m.part, m.k))))
    return { w, h, cx, cy, outer: radii[0], rings: radii.slice(1), dots: D * 0.155, parent, parts, nodes }
  }
  const gap = 0.35, unit = (Math.PI * 2) / (order.length + gap * g.sections.length)
  const step = order.length > 24 ? 2 : 3
  const fitOuter = Math.round(Math.min(sOuter, unit * outer * (step === 2 ? 2 : 1) * 0.86))
  const fitInner = Math.round(Math.min(sInner, unit * inner * step * 0.86))
  let a = -Math.PI / 2 + 0.42
  order.forEach((m, i) => {
    if (m.first && i > 0) a += gap * unit
    const onInner = order.length >= 5 && i % step === 1, r = onInner ? inner : outer
    nodes.push(node(m.id, a, r, onInner ? -1.35 : 1, onInner ? fitInner : fitOuter, m.part, i))
    a += unit
  })
  return { w, h, cx, cy, outer, rings: [inner], dots, parent, parts, nodes }
}

/** How lit each piece is, from -1 (faded) through 0 to 1 (lit), eased toward where it is going. */
type Em = { map: Map<string, number>; instant: boolean; moving: boolean }
const toward = (e: Em, key: string, target: number) => {
  if (e.instant) return target
  let v = e.map.get(key) ?? 0
  v += (target - v) * 0.2
  if (Math.abs(target - v) < 0.01) v = target
  else e.moving = true
  e.map.set(key, v)
  return v
}
const solidA = (e: number) => (e < 0 ? 1 + e * 0.62 : 1)

/** One frame: `p` is the entrance (0 → 1), `hot` a logo id or "part:<i>"; `names` writes every name (the PNG). */
type Frame = { p: number; hot: string | null; em: Em; solid: boolean; names: boolean; caption: string; parts: string[] }

function draw(c: CanvasRenderingContext2D, L: Layout, imgs: Map<string, HTMLImageElement>, col: Col, f: Frame) {
  const { w, h, cx, cy, parent, nodes } = L, p = f.p
  f.em.moving = false
  if (f.solid) { c.fillStyle = rgba(col.card); c.fillRect(0, 0, w, h) } else c.clearRect(0, 0, w, h)

  // The circles, drawn round from the top: solid outside, dashed in the middle, dotted inside.
  const circle = (r: number, g: number, dash: number[], width: number, alpha: number) => {
    if (g <= 0) return
    c.save(); c.setLineDash(dash); c.lineCap = "round"; c.lineWidth = width; c.strokeStyle = rgba(col.line, alpha)
    c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * easeOut(g)); c.stroke(); c.restore()
  }
  circle(L.outer, clamp01(p / 0.55), [], 1.2, 1)
  for (const r of L.rings) circle(r, clamp01((p - 0.08) / 0.55), [5, 6], 1.2, 1)
  circle(L.dots, clamp01((p - 0.16) / 0.55), [0.1, 9], 3, col.dark ? 0.9 : 0.75)

  // What is lit: a logo, a whole business from the key, or the parent.
  const hotNode = [parent, ...nodes].find((n) => n.id === f.hot) ?? null
  const hotPart = f.hot?.startsWith("part:") ? Number(f.hot.slice(5)) : -1
  const e = new Map([parent, ...nodes].map((n) => [n.id, toward(f.em, n.id,
    hotNode ? (n === hotNode ? 1 : 0) : hotPart >= 0 ? (n.part === hotPart ? 1 : n === parent ? 0 : -1) : 0)]))

  const tile = (n: Node, t: number, en: number) => {
    if (t <= 0) return
    const a = solidA(en), lift = Math.max(0, en)
    const s = n.size * easeBack(t) * (1 + lift * 0.05), r = s * 0.27, x = n.x - s / 2, y = n.y - s / 2 - lift * 3
    c.save()
    c.shadowColor = `rgb(0 0 0 / ${(col.dark ? 0.55 : 0.11 + lift * 0.05) * a})`; c.shadowBlur = s * 0.4 + lift * 10; c.shadowOffsetY = s * 0.13 + lift * 4
    c.fillStyle = n.art.bg; c.beginPath(); c.roundRect(x, y, s, s, r); c.fill()
    c.restore()
    c.save(); c.beginPath(); c.roundRect(x, y, s, s, r); c.clip()
    const img = imgs.get(n.art.src)
    // An SVG with only a viewBox may report no size of its own: it is drawn square then.
    if (img?.complete && (img.naturalWidth || n.art.fit === "icon")) {
      if (n.art.fit === "tile") c.drawImage(img, x, y, s, s)
      else if (n.art.fit === "icon") {
        // A mark fills 60% of the square; a wordmark (Oracle, IBM) may run to 78% of its width.
        const ar = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1
        const k = Math.min((s * (ar > 1.3 ? 0.78 : 0.6)) / ar, s * 0.6), iw = k * ar, ih = k
        c.drawImage(img, n.x - iw / 2, y + s / 2 - ih / 2, iw, ih)
      } else {
        const k = Math.min((s * 0.74) / img.naturalWidth, (s * 0.46) / img.naturalHeight)
        c.drawImage(img, n.x - (img.naturalWidth * k) / 2, y + s / 2 - (img.naturalHeight * k) / 2, img.naturalWidth * k, img.naturalHeight * k)
      }
    }
    c.restore()
    c.strokeStyle = col.dark ? "rgb(255 255 255 / .1)" : "rgb(0 0 0 / .06)"; c.lineWidth = 1
    c.beginPath(); c.roundRect(x + 0.5, y + 0.5, s - 1, s - 1, r); c.stroke()
    if (a < 1) { c.fillStyle = rgba(col.card, 1 - a); c.beginPath(); c.roundRect(x - 1, y - 1, s + 2, s + 2, r); c.fill() }
    if (lift > 0.01) { c.strokeStyle = rgba(col.gold, lift); c.lineWidth = 3; c.beginPath(); c.roundRect(x - 1.5, y - 1.5, s + 3, s + 3, r + 1.5); c.stroke() }
  }
  tile(parent, clamp01(p / 0.35), e.get(parent.id)!)
  const st = nodes.length > 1 ? Math.min(0.05, 0.3 / (nodes.length - 1)) : 0
  nodes.forEach((n) => tile(n, clamp01((p - 0.3 - n.k * st) / 0.35), e.get(n.id)!))

  // Names: every one under its tile in the PNG, else the lit logo's in a pill.
  const sub = (n: Node) => (n === parent ? f.caption : f.parts[n.part])
  if (f.names) {
    c.textAlign = "center"; c.textBaseline = "top"; c.lineJoin = "round"; c.lineWidth = 4; c.strokeStyle = rgba(col.card, 0.9)
    for (const n of [parent, ...nodes]) {
      c.font = NAME(col.sans); c.fillStyle = rgba(col.fg)
      const name = fitText(c, n.name, n === parent ? 180 : L.nodes.length > CROWD ? 104 : 130), y = n.y + n.size / 2 + 10
      c.strokeText(name, n.x, y); c.fillText(name, n.x, y)
      if (n === parent) { c.font = `500 10.5px ${col.mono}`; c.fillStyle = rgba(col.muted); c.strokeText(f.caption, n.x, y + 17); c.fillText(f.caption, n.x, y + 17) }
    }
  } else if (hotNode) {
    const en = e.get(hotNode.id)!
    if (en > 0.02) {
      c.font = NAME(col.sans)
      const name = fitText(c, hotNode.name, 220), nw = c.measureText(name).width
      c.font = SUB(col.sans)
      const line2 = fitText(c, sub(hotNode), 220), sw = c.measureText(line2).width
      const bw = Math.max(nw, sw) + 24, bh = 40
      const bx = clamp(hotNode.x - bw / 2, 6, w - bw - 6)
      let by = hotNode.y + hotNode.size / 2 + 12
      if (by + bh > h - 6) by = hotNode.y - hotNode.size / 2 - 12 - bh
      c.save(); c.globalAlpha = en; c.translate(0, (1 - en) * -4)
      c.shadowColor = `rgb(0 0 0 / ${col.dark ? 0.45 : 0.12})`; c.shadowBlur = 16; c.shadowOffsetY = 4
      c.fillStyle = rgba(col.pop); c.beginPath(); c.roundRect(bx, by, bw, bh, 12); c.fill()
      c.shadowColor = "transparent"; c.strokeStyle = rgba(col.line); c.lineWidth = 1; c.stroke()
      c.textAlign = "center"; c.textBaseline = "middle"
      c.font = NAME(col.sans); c.fillStyle = rgba(col.fg); c.fillText(name, bx + bw / 2, by + 14)
      c.font = SUB(col.sans); c.fillStyle = rgba(col.muted); c.fillText(line2, bx + bw / 2, by + 28)
      c.restore()
    }
  }
}

/**
 * The ecosystem map. Every logo on it is a real link, laid over the canvas, so it opens with a click,
 * a middle click or the keyboard; pointing at one shows its name, pointing at a business in the key
 * under the map lights its logos. `onReady` gets a PNG maker.
 */
export function EcosystemMap({ group, onReady, className }: { group: Group; onReady?: (png: () => Promise<Blob | null>) => void; className?: string }) {
  const t = useT()
  const lang = useLang()
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  const [L, setL] = useState<Layout | null>(null)
  const [hover, setHover] = useState<string | null>(null)
  const [pin, setPin] = useState<number | null>(null)
  const hot = hover ?? (pin !== null ? `part:${pin}` : null)
  const caption = t(`${memberCount(group)} logos · ${group.sections.length} parts`, `${memberCount(group)} logo · ${group.sections.length} mảng`)
  const partNames = group.sections.map((s) => t(s.english, s.name))
  const S = useRef({
    L: null as Layout | null, hot: null as string | null, start: 0, raf: 0, reduced: false, col: null as Col | null,
    visible: false, rot: 0, speed: 0, last: 0, links: new Map<string, HTMLElement>(),
    em: { map: new Map<string, number>(), instant: false, moving: false }, imgs: new Map<string, HTMLImageElement>(), caption, partNames,
  })
  S.current.caption = caption; S.current.partNames = partNames

  const frame = useCallback(() => {
    const s = S.current, c = cv.current
    s.raf = 0
    if (!c || !s.L) return
    const now = performance.now()
    const p = s.reduced ? 1 : s.start ? Math.min(1, (now - s.start) / 1300) : 0
    // The circles turn while the map is on screen, easing to a stop under the pointer so a logo holds still to be read and clicked.
    const dt = s.last ? Math.min(64, now - s.last) : 16, want = s.visible && !s.hot && !s.reduced && s.start ? 1 : 0
    s.speed += (want - s.speed) * (1 - (want ? 0.97 : 0.7) ** (dt / 16.7))
    if (Math.abs(want - s.speed) < 0.002) s.speed = want
    s.rot += (dt * s.speed * Math.PI * 2) / 90000
    for (const n of s.L.nodes) {
      const a = n.a0 + s.rot * n.dir
      n.x = s.L.cx + Math.cos(a) * n.r; n.y = s.L.cy + Math.sin(a) * n.r
      const el = s.links.get(n.id)
      if (el) el.style.transform = `translate(${n.x - n.size / 2}px, ${n.y - n.size / 2}px)`
    }
    s.col ||= palette(c)
    const ctx = c.getContext("2d")!, dpr = c.width / s.L.w
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    draw(ctx, s.L, s.imgs, s.col, { p, hot: s.hot, em: s.em, solid: false, names: false, caption: s.caption, parts: s.partNames })
    if ((s.start && p < 1) || s.em.moving || s.speed > 0 || want) { s.last = now; s.raf = requestAnimationFrame(frame) } else s.last = 0
  }, [])
  const kick = useCallback(() => { if (!S.current.raf) S.current.raf = requestAnimationFrame(frame) }, [frame])
  useEffect(() => () => { cancelAnimationFrame(S.current.raf); S.current.raf = 0 }, [])

  // Size: the box's width, laid out again when it changes.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const tl = tFor(lang), names = group.sections.map((s) => tl(s.english, s.name))
    const ro = new ResizeObserver(() => setL(layout(group, Math.round(el.clientWidth), names)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [group, lang])
  useEffect(() => {
    const c = cv.current
    if (!c || !L) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    c.width = Math.round(L.w * dpr); c.height = Math.round(L.h * dpr)
    S.current.L = L
    kick()
  }, [L, kick])
  useEffect(() => { S.current.hot = hot; kick() }, [hot, kick])

  // Pictures, then the entrance once the map scrolls into view (all at once without motion).
  useEffect(() => {
    const s = S.current
    for (const id of groupIds(group)) {
      const { src } = artOf(id)
      if (!src || s.imgs.has(src)) continue
      const img = new Image()
      // Tech logos and brand tiles come from jsDelivr: asked for with CORS, so the PNG of the map can still be read back.
      img.crossOrigin = "anonymous"
      img.onload = kick
      img.src = src
      s.imgs.set(src, img)
    }
    s.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (s.reduced) { kick(); return }
    s.start = 0
    const io = new IntersectionObserver(([en]) => {
      s.visible = en.isIntersecting
      if (s.visible && !s.start) s.start = performance.now()
      kick()
    }, { threshold: 0.15 })
    if (box.current) io.observe(box.current)
    return () => io.disconnect()
  }, [group, kick])

  // The theme toggles a class on <html>: read its colours again.
  useEffect(() => {
    const mo = new MutationObserver(() => { S.current.col = null; kick() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    return () => mo.disconnect()
  }, [kick])

  // The PNG: every name written under its logo, and a footer with the family and where it lives.
  const png = useCallback(async () => {
    const s = S.current, c = cv.current
    if (!c || !s.L) return null
    // A crowded map has no room for names at the page's size: its picture is laid out anew, larger.
    const lay = s.L.nodes.length > CROWD ? layout(group, 1800, s.partNames, true) : s.L
    const foot = 48, k = lay === s.L ? 2 : 1.5, col = palette(c)
    const out = document.createElement("canvas")
    out.width = lay.w * k; out.height = (lay.h + 24 + foot) * k
    const ctx = out.getContext("2d")!
    ctx.setTransform(k, 0, 0, k, 0, 0)
    ctx.fillStyle = rgba(col.card); ctx.fillRect(0, 0, lay.w, lay.h + 24 + foot)
    ctx.translate(0, 12)
    draw(ctx, lay, s.imgs, col, { p: 1, hot: null, em: { map: new Map(), instant: true, moving: false }, solid: true, names: true, caption: s.caption, parts: s.partNames })
    ctx.translate(0, 12)
    ctx.fillStyle = rgba(col.line); ctx.fillRect(20, lay.h, lay.w - 40, 1)
    ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.fillStyle = rgba(col.fg); ctx.font = `600 13px ${col.sans}`
    ctx.fillText(t(`${group.name} ecosystem`, `Hệ sinh thái ${group.name}`), 22, lay.h + foot / 2)
    ctx.textAlign = "right"; ctx.fillStyle = rgba(col.muted); ctx.font = `500 11px ${col.mono}`
    ctx.fillText(`vnlogos.com/${groupHref(group)}`, lay.w - 22, lay.h + foot / 2)
    return new Promise<Blob | null>((ok) => out.toBlob(ok, "image/png"))
  }, [group, t])
  useEffect(() => { onReady?.(png) }, [onReady, png])

  const on = (id: string) => ({ onPointerEnter: () => setHover(id), onPointerLeave: () => setHover(null), onFocus: () => setHover(id), onBlur: () => setHover(null) })

  return (
    <div className={cn("w-full", className)}>
      <div ref={box} className="relative w-full">
        <canvas ref={cv} role="img" className="block w-full" style={{ height: L?.h ?? 520 }}
          aria-label={t(`Map of the ${group.name} ecosystem: ${group.sections.map((s) => `${s.english}: ${s.members.map((m) => memberOf(m).e.name).join(", ")}`).join("; ")}`,
            `Sơ đồ hệ sinh thái ${group.name}: ${group.sections.map((s) => `${s.name}: ${s.members.map((m) => memberOf(m).e.name).join(", ")}`).join("; ")}`)} />
        {L && [L.parent, ...L.nodes].map((n) => (
          <span key={n.id} ref={(el) => { if (el) S.current.links.set(n.id, el); else S.current.links.delete(n.id) }}
            className="absolute top-0 left-0" style={{ width: n.size, height: n.size, transform: `translate(${n.x - n.size / 2}px, ${n.y - n.size / 2}px)` }}>
            <SiteLink to={memberHref(n.id)} {...on(n.id)} className="block size-full rounded-[28%] outline-none focus-visible:ring-3 focus-visible:ring-ring/60">
              <span className="sr-only">{n.name}</span>
            </SiteLink>
          </span>
        ))}
      </div>
      {L && (
        <div className="flex flex-wrap items-center gap-1.5 border-t px-3 py-3 sm:px-4" role="group" aria-label={t("Light a part on the map", "Soi từng mảng trên sơ đồ")}>
          {L.parts.map((s, i) => (
            <button key={i} type="button" aria-pressed={pin === i} title={s.full} {...on(`part:${i}`)} onClick={() => setPin(pin === i ? null : i)}
              className={cn("inline-flex h-7 max-w-full min-w-0 items-center gap-1.5 rounded-full border px-2.5 text-[12px] transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                pin === i ? "border-foreground/50 bg-secondary text-foreground" : "text-secondary-foreground hover:border-muted-foreground hover:text-foreground")}>
              <i className="size-2 flex-none rounded-full shadow-[0_0_0_1px_var(--border)]" style={{ background: s.hex }} aria-hidden="true" />
              <span className="truncate">{s.label}</span>
              <span className="font-mono text-[10.5px] text-muted-foreground">{s.count}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
