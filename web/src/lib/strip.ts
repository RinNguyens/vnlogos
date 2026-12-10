// The payment strip maker (/payments/): a row of bank, wallet and card logos laid out once, then
// written as an SVG (the preview, and the file), an HTML snippet and a React snippet. The SVG
// points at the site's files for the preview; the download swaps them for data URIs so the file
// stands alone and draws on a canvas for the PNG.
import { CDN, bankById, brandById } from "@/lib/data"
import { techById, techFile } from "@/lib/tech"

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

/** Ready-made sets. Ids are unique across banks, brands and tech, so a plain id is enough. */
export const PRESETS: { key: string; en: string; vi: string; ids: string[] }[] = [
  { key: "checkout", en: "Online checkout", vi: "Thanh toán online", ids: ["momo", "zalopay", "vnpay", "visa", "mastercard", "jcb"] },
  { key: "wallets", en: "E-wallets", vi: "Ví điện tử", ids: ["momo", "zalopay", "vnpay"] },
  { key: "cards", en: "Cards", vi: "Thẻ quốc tế", ids: ["visa", "mastercard", "jcb", "amex", "unionpay"] },
  { key: "banks", en: "Big banks", vi: "Ngân hàng lớn", ids: ["vcb", "bidv", "ctg", "agribank", "tcb", "mbb", "acb", "vpb"] },
  { key: "global", en: "Apple Pay, Google Pay, PayPal", vi: "Apple Pay, Google Pay, PayPal", ids: ["apple-pay", "google-pay", "paypal"] },
  { key: "delivery", en: "Order on", vi: "Đặt món qua", ids: ["grab", "shopee"] },
]

/**
 * A pick by id: a bank, then a brand, then a tech logo. `ratios` holds tech logos' measured shapes.
 * `dark`: plain logos on a dark ground, so card marks take their dark-ground file and one-colour
 * bank wordmarks turn white.
 */
export function partOf(id: string, ratios: Map<string, number>, dark = false): Part | null {
  const bank = bankById.get(id)
  if (bank?.logos.color) return { kind: "bank", id, name: bank.name, src: `/logos/${bank.logos.color.file}`, ratio: bank.logos.color.width / bank.logos.color.height, white: dark && bank.oneColour }
  const brand = brandById.get(id)
  if (brand) return { kind: "brand", id, name: brand.name, src: `/logos/${brand.logo.file}`, ratio: 1, bg: brand.background }
  const tech = techById.get(id)
  if (tech) return { kind: "tech", id, name: tech.name, src: techFile(tech, dark && tech.dark ? "dark" : "icon"), ratio: ratios.get(id) ?? 1 }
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

const r2 = (n: number) => Math.round(n * 100) / 100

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
export function layout(parts: Part[], o: StripOpts, measure: (text: string, size: number) => number): Layout {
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

// ---- Writers
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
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

/** The picture as a data URI, fetched once. */
const uris = new Map<string, Promise<string>>()
export function dataUri(src: string): Promise<string> {
  if (!uris.has(src)) {
    uris.set(src, fetch(src).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob() }).then((b) => new Promise<string>((ok, no) => {
      const fr = new FileReader()
      fr.onload = () => ok(String(fr.result))
      fr.onerror = () => no(fr.error)
      fr.readAsDataURL(b)
    })))
  }
  return uris.get(src)!
}

/** A light brand tile next to badges, or on a white ground, needs a hairline to keep its edge. */
function needsRing(p: Part, o: StripOpts) {
  if (p.kind !== "brand" || !p.bg) return false
  const n = parseInt(p.bg.slice(1), 16)
  const light = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 200
  return light && (o.style === "badge" || o.bg !== "dark")
}

/** The SVG with every picture inside it, for the download and the PNG. */
export async function standaloneSvg(L: Layout, o: StripOpts): Promise<string> {
  const map = new Map<string, string>()
  await Promise.all(L.boxes.map(async (b) => { map.set(b.part.src, await dataUri(b.part.src)) }))
  return stripSvg(L, o, (p) => map.get(p.src)!)
}

const UNITLESS = new Set(["opacity"])
const css = (o: Record<string, string | number>) => Object.entries(o).map(([k, v]) => `${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${typeof v === "number" && !UNITLESS.has(k) ? `${v}px` : v}`).join(";")

/** An HTML snippet with the files from the CDN. */
export function stripHtml(L: Layout, o: StripOpts): string {
  const H = o.h
  const lines: string[] = []
  const wrap: Record<string, string | number> = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: o.gap }
  if (o.align === "center") wrap.justifyContent = "center"
  if (o.perRow > 0) wrap.maxWidth = Math.ceil(L.w - L.pad * 2) + 1
  if (o.tone === "gray") { wrap.filter = "grayscale(1)"; wrap.opacity = 0.8 }
  if (o.title) lines.push(`<p style="${css({ margin: `0 0 ${Math.round(titleSize(H) * 0.6)}px`, font: `600 ${titleSize(H)}px system-ui, sans-serif`, color: o.bg === "dark" ? "#a1a1aa" : "#52525b", ...(o.align === "center" ? { textAlign: "center" } : {}) })}">${esc(o.title)}</p>`)
  lines.push(`<div style="${css(wrap)}">`)
  for (const b of L.boxes) {
    const src = `${CDN}${b.part.src}`
    if (b.part.kind === "brand") {
      lines.push(`  <img src="${src}" alt="${esc(b.part.name)}" width="${H}" height="${H}" style="${css({ boxSizing: "border-box", borderRadius: Math.round(b.round), background: b.part.bg!, ...(needsRing(b.part, o) ? { border: "1px solid #e4e4e7" } : {}) })}">`)
      continue
    }
    const img = `<img src="${src}" alt="${esc(b.part.name)}" height="${Math.round(b.img.h)}" style="display:block${b.part.white ? ";filter:brightness(0) invert(1)" : ""}">`
    if (b.badge) lines.push(`  <span style="${css({ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", height: H, minWidth: Math.round(H * 1.5), padding: `0 ${Math.round(H * 0.3)}px`, background: "#fff", border: "1px solid #e4e4e7", borderRadius: Math.round(b.round) })}">${img}</span>`)
    else lines.push(`  ${img}`)
  }
  lines.push("</div>")
  return lines.join("\n")
}

/** A React snippet with the package's components. */
export function stripReact(L: Layout, o: StripOpts): string {
  const H = o.h
  const used = new Set(L.boxes.map((b) => b.part.kind))
  const names = [used.has("bank") && "BankLogo", used.has("brand") && "BrandTile", used.has("tech") && "TechLogo"].filter(Boolean).join(", ")
  const wrap = [`display: "flex"`, `flexWrap: "wrap"`, `alignItems: "center"`, `gap: ${o.gap}`]
  if (o.align === "center") wrap.push(`justifyContent: "center"`)
  if (o.perRow > 0) wrap.push(`maxWidth: ${Math.ceil(L.w - L.pad * 2) + 1}`)
  if (o.tone === "gray") wrap.push(`filter: "grayscale(1)"`, `opacity: 0.8`)
  const badged = o.style === "badge" && L.boxes.some((b) => b.badge)
  const out = [`import { ${names || "BankLogo"} } from "vnlogos/react"`, ""]
  if (badged) out.push(`const badge = { display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", height: ${H}, minWidth: ${Math.round(H * 1.5)}, padding: "0 ${Math.round(H * 0.3)}px", background: "#fff", border: "1px solid #e4e4e7", borderRadius: ${Math.round(H * 0.22)} }`, "")
  out.push("export function PaymentStrip() {", "  return (")
  const ind = o.title ? "      " : "    "
  if (o.title) out.push("    <div>", `      <p style={{ margin: "0 0 ${Math.round(titleSize(H) * 0.6)}px", fontSize: ${titleSize(H)}, fontWeight: 600, color: "${o.bg === "dark" ? "#a1a1aa" : "#52525b"}"${o.align === "center" ? `, textAlign: "center"` : ""} }}>${esc(o.title)}</p>`)
  out.push(`${ind}<div style={{ ${wrap.join(", ")} }}>`)
  for (const b of L.boxes) {
    const el = b.part.kind === "brand" ? `<BrandTile brand="${b.part.id}" size={${H}} radius={${Math.round(b.round)}} />`
      : b.part.kind === "bank" ? `<BankLogo bank="${b.part.id}" height={${Math.round(b.img.h)}}${b.part.white ? ` variant="mono" color="#fff"` : ""} />`
      : `<TechLogo tech="${b.part.id}" size={${Math.round(Math.max(b.img.w, b.img.h))}}${b.part.src.endsWith("-dark.svg") ? ` variant="dark"` : ""} />`
    out.push(b.badge ? `${ind}  <span style={badge}>${el}</span>` : `${ind}  ${el}`)
  }
  out.push(`${ind}</div>`)
  if (o.title) out.push("    </div>")
  out.push("  )", "}")
  return out.join("\n")
}

// ---- The address bar: ?l=momo,visa&h=36&s=plain&t=gray&bg=dark&g=16&r=4&a=start&title=…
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
    title: (q.get("title") || "").slice(0, 60),
  }
  const l = q.get("l")
  return { ids: l === null ? null : l.split(",").filter(Boolean).slice(0, 40), o }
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
