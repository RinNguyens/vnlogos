// The payment strip maker (/payments/): a row of bank, wallet and card logos laid out once, then
// written as an SVG (the preview, the file, and the image at /strip.svg), an HTML snippet and a React
// snippet. Layout and the SVG writer are in lib/strip-core.ts, shared with the Worker; this file adds
// the site's data and what only the browser does. The SVG points at the site's files for the
// preview; the download swaps them for data URIs so the file stands alone and draws on a canvas for
// the PNG.
import { CDN, SITE, bankById, brandById } from "@/lib/data"
import { siteFile, techById, techFile } from "@/lib/tech"
import { esc, guessWidth, layout, needsRing, partFrom, stripSvg, titleSize, writeQuery, type Catalog, type Layout, type Part, type StripOpts } from "@/lib/strip-core"

export * from "@/lib/strip-core"

/** Ready-made sets. Ids are unique across banks, brands and tech, so a plain id is enough. */
// i18n
export const PRESETS: { key: string; en: string; vi: string; ids: string[] }[] = [
  { key: "checkout", en: "Online checkout", vi: "Thanh toán online", ids: ["momo", "zalopay", "vnpay", "visa", "mastercard", "jcb"] },
  { key: "wallets", en: "E-wallets", vi: "Ví điện tử", ids: ["momo", "zalopay", "vnpay"] },
  { key: "cards", en: "Cards", vi: "Thẻ quốc tế", ids: ["visa", "mastercard", "jcb", "amex", "unionpay"] },
  { key: "banks", en: "Big banks", vi: "Ngân hàng lớn", ids: ["vcb", "bidv", "ctg", "agribank", "tcb", "mbb", "acb", "vpb"] },
  { key: "global", en: "Apple Pay, Google Pay, PayPal", vi: "Apple Pay, Google Pay, PayPal", ids: ["apple-pay", "google-pay", "paypal"] },
  { key: "delivery", en: "Order on", vi: "Đặt món qua", ids: ["grab", "shopee"] },
]

/** The site's logos, for partFrom. */
const SITE_CATALOG: Catalog = {
  bank: (id) => bankById.get(id),
  brand: (id) => brandById.get(id),
  tech: (id, dark) => { const t = techById.get(id); return t && { name: t.name, src: techFile(t, dark && t.dark ? "dark" : "icon") } },
}

/** A pick by id (see partFrom), from the site's data. */
export const partOf = (id: string, ratios: Map<string, number>, dark = false): Part | null => partFrom(id, SITE_CATALOG, ratios, dark)

/** The picture as a data URI, from its address or its path in the package, fetched once. */
const uris = new Map<string, Promise<string>>()
export function dataUri(path: string): Promise<string> {
  const src = siteFile(path)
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

/** Where the Worker draws a strip as one self-contained image (worker/strip.js). */
export const STRIP_IMAGE = `${SITE}strip.svg`

/**
 * The strip as one image from /strip.svg, in a link back to the maker: HTML and Markdown for shops
 * that can't install a package (Haravan, Sapo, WordPress, Shopify). Sized with the Worker's own
 * title guess, so the width and height match the image it sends. `lead` heads the alt text when the
 * strip has no title; `page` is the maker's address.
 */
export function stripEmbed(parts: Part[], o: StripOpts, lead: string, page: string) {
  const L = layout(parts, o, guessWidth)
  const src = `${STRIP_IMAGE}${writeQuery(parts.map((p) => p.id), o)}`
  const alt = `${o.title.trim() || lead}: ${parts.map((p) => p.name).join(", ")}`
  const html = `<a href="${page}"><img src="${esc(src)}" alt="${esc(alt)}" width="${L.w}" height="${L.h}"></a>`
  const md = `[![${alt.replace(/[[\]\\]/g, "\\$&")}](${src})](${page})`
  return { src, html, md, w: L.w, h: L.h }
}
