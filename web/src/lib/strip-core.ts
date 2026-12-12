// The payment strip's layout and SVG writer, with no imports and no DOM, so the same code draws the
// strip on /payments/ (lib/strip.ts adds the site's data and the browser-only writers) and in the
// Worker at /strip.svg (worker/strip.js, with the package's data). Keep it that way: plain
// TypeScript that Node and wrangler both run as is.

export type PickKind = "bank" | "brand" | "tech"
/** `white`: a one-colour bank wordmark drawn white, for plain logos on a dark ground. */
export type Part = { kind: PickKind; id: string; name: string; src: string; ratio: number; bg?: string; white?: boolean }

export type StripStyle = "badge" | "plain"
export type StripTone = "color" | "gray"
export type StripBg = "none" | "light" | "dark"
export type StripAlign = "start" | "center"
export type StripOpts = { h: number; style: StripStyle; tone: StripTone; bg: StripBg; gap: number; perRow: number; align: StripAlign; title: string }

export const DEFAULT_OPTS: StripOpts = { h: 36, style: "badge", tone: "color", bg: "light", gap: 10, perRow: 0, align: "center", title: "" }
export const SIZES = [24, 30, 36, 44, 56] as const
export const GAPS = [6, 10, 16, 24] as const
export const PER_ROW = [0, 3, 4, 5, 6, 8] as const
/** The most logos in one strip, and the longest title. */
export const MAX_LOGOS = 40
export const MAX_TITLE = 60

/**
 * Where a strip finds its logos: the site's maps on the page, the npm package's in the Worker.
 * `tech` gives the file to draw, `dark` asking for the dark-ground file where there is one.
 */
export type Catalog = {
  bank: (id: string) => { name: string; logos: { color?: { file: string; width: number; height: number } }; oneColour?: boolean } | undefined
  brand: (id: string) => { name: string; logo: { file: string }; background: string } | undefined
  tech: (id: string, dark: boolean) => { name: string; src: string } | undefined
}

/**
 * A pick by id: a bank, then a brand, then a tech logo. `ratios` holds tech logos' measured shapes.
 * `dark`: plain logos on a dark ground, so card marks take their dark-ground file and one-colour
 * bank wordmarks turn white.
 */
export function partFrom(id: string, cat: Catalog, ratios: Map<string, number>, dark = false): Part | null {
  const bank = cat.bank(id)
  if (bank?.logos.color) return { kind: "bank", id, name: bank.name, src: `/logos/${bank.logos.color.file}`, ratio: bank.logos.color.width / bank.logos.color.height, white: dark && !!bank.oneColour }
  const brand = cat.brand(id)
  if (brand) return { kind: "brand", id, name: brand.name, src: `/logos/${brand.logo.file}`, ratio: 1, bg: brand.background }
  const tech = cat.tech(id, dark)
  if (tech) return { kind: "tech", id, name: tech.name, src: tech.src, ratio: ratios.get(id) ?? 1 }
  return null
}

/** The width-to-height of an SVG file, from its viewBox (or width and height). */
export function svgRatio(text: string): number | null {
  const vb = text.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/)
  if (vb) return Number(vb[1]) / Number(vb[2])
  const w = text.match(/<svg[^>]*\swidth="([\d.]+)/), h = text.match(/<svg[^>]*\sheight="([\d.]+)/)
  return w && h ? Number(w[1]) / Number(h[1]) : null
}

// ---- Layout
type Box = { part: Part; x: number; y: number; w: number; img: { x: number; y: number; w: number; h: number }; badge: boolean; round: number }
export type Layout = { w: number; h: number; pad: number; boxes: Box[]; title: { x: number; y: number; size: number; anchor: "start" | "middle" } | null }
export type Measure = (text: string, size: number) => number

const r2 = (n: number) => Math.round(n * 100) / 100

/** The title's width without a canvas to measure it: what the Worker uses, and the page before it can measure. */
export const guessWidth: Measure = (text, size) => [...text.normalize("NFC")].length * size * 0.56

/** One logo's box: its width, and where the picture sits in it. */
function box(part: Part, o: StripOpts): Omit<Box, "x" | "y"> {
  const H = o.h
  const round = H * 0.22
  // A brand tile is a square picture with its own ground: it is its own badge.
  if (part.kind === "brand") return { part, w: H, img: { x: 0, y: 0, w: H, h: H }, badge: false, round }
  const badge = o.style === "badge"
  const pad = badge ? H * 0.3 : 0
  // Wordmarks are wide and thin, so they get less height than the square card marks.
  let ih = H * (part.kind === "bank" ? (badge ? 0.46 : 0.62) : badge ? 0.58 : 0.8)
  let iw = ih * part.ratio
  const maxW = H * (badge ? 3.4 : 4) - pad * 2
  if (iw > maxW) { iw = maxW; ih = iw / part.ratio }
  const w = Math.max(badge ? H * 1.5 : 0, iw + pad * 2)
  return { part, w, img: { x: (w - iw) / 2, y: (H - ih) / 2, w: iw, h: ih }, badge, round }
}

/** Title size in px for a strip of height h. */
export const titleSize = (h: number) => Math.max(11, Math.round(h * 0.36))

/** Lays the parts out in rows. `measure` gives the title's width (canvas text metrics in the browser). */
export function layout(parts: Part[], o: StripOpts, measure: Measure = guessWidth): Layout {
  const H = o.h
  const pad = o.bg === "none" ? 1 : Math.round(H * 0.5)
  const per = o.perRow > 0 ? o.perRow : parts.length || 1
  const rows: Omit<Box, "x" | "y">[][] = []
  parts.forEach((p, i) => { (rows[Math.floor(i / per)] ??= []).push(box(p, o)) })
  const rowW = rows.map((r) => r.reduce((s, b) => s + b.w, 0) + o.gap * (r.length - 1))
  const size = titleSize(H)
  const titleW = o.title ? measure(o.title, size) : 0
  const inner = Math.max(0, titleW, ...rowW)
  const titleH = o.title ? Math.round(size * 1.9) : 0
  const boxes: Box[] = []
  rows.forEach((r, ri) => {
    let x = pad + (o.align === "center" ? (inner - rowW[ri]) / 2 : 0)
    const y = pad + titleH + ri * (H + o.gap)
    for (const b of r) { boxes.push({ ...b, x, y }); x += b.w + o.gap }
  })
  const h = pad * 2 + titleH + rows.length * H + Math.max(0, rows.length - 1) * o.gap
  const title = o.title ? { x: o.align === "center" ? pad + inner / 2 : pad, y: pad + size, size, anchor: o.align === "center" ? "middle" as const : "start" as const } : null
  return { w: Math.ceil(inner + pad * 2), h: Math.ceil(h), pad, boxes, title }
}

// ---- The SVG
export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
const GROUND = { light: "#ffffff", dark: "#111114" } as const

/** The strip as an SVG. `href` maps a part to the picture's address (a site path, or a data URI). */
export function stripSvg(L: Layout, o: StripOpts, href: (p: Part) => string): string {
  const names = L.boxes.map((b) => b.part.name).join(", ")
  const label = o.title ? `${o.title}: ${names}` : names
  const clips = L.boxes.map((b, i) => b.part.kind === "brand" ? `<clipPath id="vnl-c${i}"><rect x="${r2(b.x)}" y="${r2(b.y)}" width="${r2(b.w)}" height="${o.h}" rx="${r2(b.round)}"/></clipPath>` : "").join("")
  const gray = (o.tone === "gray" ? `<filter id="vnl-gray"><feColorMatrix type="saturate" values="0"/></filter>` : "")
    + (L.boxes.some((b) => b.part.white) ? `<filter id="vnl-white"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter>` : "")
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${L.w}" height="${L.h}" viewBox="0 0 ${L.w} ${L.h}" role="img" aria-label="${esc(label)}">`,
    clips || gray ? `<defs>${clips}${gray}</defs>` : "",
    o.bg !== "none" ? `<rect width="${L.w}" height="${L.h}" rx="${r2(o.h * 0.35)}" fill="${GROUND[o.bg]}"/>` : "",
    L.title ? `<text x="${r2(L.title.x)}" y="${r2(L.title.y)}" text-anchor="${L.title.anchor}" font-family="${FONT}" font-size="${L.title.size}" font-weight="600" fill="${o.bg === "dark" ? "#a1a1aa" : "#52525b"}">${esc(o.title)}</text>` : "",
    o.tone === "gray" ? `<g filter="url(#vnl-gray)" opacity="0.8">` : "<g>",
  ]
  L.boxes.forEach((b, i) => {
    if (b.badge) out.push(`<rect x="${r2(b.x + 0.5)}" y="${r2(b.y + 0.5)}" width="${r2(b.w - 1)}" height="${o.h - 1}" rx="${r2(b.round)}" fill="#ffffff" stroke="${o.bg === "dark" ? "#ffffff" : "#e4e4e7"}"/>`)
    if (b.part.kind === "brand") out.push(`<rect x="${r2(b.x)}" y="${r2(b.y)}" width="${r2(b.w)}" height="${o.h}" rx="${r2(b.round)}" fill="${b.part.bg}"/>`)
    out.push(`<image href="${esc(href(b.part))}" x="${r2(b.x + b.img.x)}" y="${r2(b.y + b.img.y)}" width="${r2(b.img.w)}" height="${r2(b.img.h)}" preserveAspectRatio="xMidYMid meet"${b.part.kind === "brand" ? ` clip-path="url(#vnl-c${i})"` : ""}${b.part.white ? ` filter="url(#vnl-white)"` : ""}/>`)
    if (needsRing(b.part, o)) out.push(`<rect x="${r2(b.x + 0.5)}" y="${r2(b.y + 0.5)}" width="${r2(b.w - 1)}" height="${o.h - 1}" rx="${r2(b.round)}" fill="none" stroke="#e4e4e7"/>`)
  })
  out.push("</g></svg>")
  return out.filter(Boolean).join("\n")
}

/** A light brand tile next to badges, or on a white ground, needs a hairline to keep its edge. */
export function needsRing(p: Part, o: StripOpts) {
  if (p.kind !== "brand" || !p.bg) return false
  const n = parseInt(p.bg.slice(1), 16)
  const light = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 200
  return light && (o.style === "badge" || o.bg !== "dark")
}

// ---- The address: ?l=momo,visa&h=36&s=plain&t=gray&bg=dark&g=16&r=4&a=start&title=…
// The page's address bar and the image at /strip.svg take the same query. readQuery forgives (a
// link typed by hand still opens); the Worker checks every value strictly instead.
export function readQuery(search: string): { ids: string[] | null; o: StripOpts } {
  const q = new URLSearchParams(search)
  const num = (k: string, list: readonly number[], d: number) => { const n = Number(q.get(k)); return list.includes(n) ? n : d }
  const o: StripOpts = {
    h: num("h", SIZES, DEFAULT_OPTS.h),
    style: q.get("s") === "plain" ? "plain" : "badge",
    tone: q.get("t") === "gray" ? "gray" : "color",
    bg: q.get("bg") === "none" || q.get("bg") === "dark" ? (q.get("bg") as StripBg) : "light",
    gap: num("g", GAPS, DEFAULT_OPTS.gap),
    perRow: num("r", PER_ROW, 0),
    align: q.get("a") === "start" ? "start" : "center",
    title: (q.get("title") || "").slice(0, MAX_TITLE),
  }
  const l = q.get("l")
  return { ids: l === null ? null : l.split(",").filter(Boolean).slice(0, MAX_LOGOS), o }
}

export function writeQuery(ids: string[], o: StripOpts): string {
  const q = new URLSearchParams()
  q.set("l", ids.join(","))
  if (o.h !== DEFAULT_OPTS.h) q.set("h", String(o.h))
  if (o.style !== DEFAULT_OPTS.style) q.set("s", o.style)
  if (o.tone !== DEFAULT_OPTS.tone) q.set("t", o.tone)
  if (o.bg !== DEFAULT_OPTS.bg) q.set("bg", o.bg)
  if (o.gap !== DEFAULT_OPTS.gap) q.set("g", String(o.gap))
  if (o.perRow) q.set("r", String(o.perRow))
  if (o.align !== DEFAULT_OPTS.align) q.set("a", o.align)
  if (o.title) q.set("title", o.title)
  return `?${q.toString().replace(/%2C/g, ",")}`
}
