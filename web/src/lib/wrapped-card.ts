// The Sao kê Wrapped story card: 1080 × 1920, one SVG, the way the payment strip is made
// (lib/strip.ts). The preview points at the site's logo files; the download swaps them for data
// URIs so the SVG stands alone and draws on a canvas for the PNG. Nothing about the statement is in
// it beyond what the card shows, and amounts only when the person turns them on.
import { brandById } from "@/lib/data"
import { dataUri } from "@/lib/strip"
import { logoFile } from "@/lib/tech-file"
import { shortVnd, type Year } from "@/lib/wrapped"

export const CARD_W = 1080
export const CARD_H = 1920
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** Cuts a name to fit `px` at font size `size` (a fair guess at system-ui's widths). */
function fit(s: string, px: number, size: number) {
  const max = Math.floor(px / (size * 0.56))
  return s.length <= max ? s : `${s.slice(0, Math.max(1, max - 1)).trimEnd()}…`
}

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  vi: Array.from({ length: 12 }, (_, i) => `Tháng ${i + 1}`),
}
export const monthName = (i: number, vi: boolean) => MONTHS[vi ? "vi" : "en"][i]

export type CardOpts = { vi: boolean; amounts: boolean }

/** The logo file of a brand, where the site loads it. */
export const logoSrc = (id: string) => logoFile(brandById.get(id)?.logo.file ?? `brands/${id}.png`)

/** The card as SVG. `href` maps a logo file to the picture's address (a site path, or a data URI). */
export function cardSvg(y: Year, o: CardOpts, href: (src: string) => string = (s) => s): string {
  const t = <TValue>(en: TValue, vi: TValue) => (o.vi ? vi : en)
  const top = y.brands.slice(0, 7)
  const accent = top[0]?.key.background ?? "#3f3f46"
  const times = (n: number) => t(`${n.toLocaleString("en-US")} ${n === 1 ? "time" : "times"}`, `${n.toLocaleString("vi-VN")} lần`)
  const money = (n: number) => (o.amounts ? ` · ${shortVnd(n, o.vi)}` : "")
  const out: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_W}" height="${CARD_H}" viewBox="0 0 ${CARD_W} ${CARD_H}" role="img" aria-label="${esc(t(`My ${y.year} in logos`, `Năm ${y.year} của tôi qua logo`))}">`,
    `<defs><radialGradient id="w-glow" cx="88%" cy="6%" r="80%"><stop offset="0" stop-color="${accent}" stop-opacity="0.6"/><stop offset="0.55" stop-color="${accent}" stop-opacity="0.08"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>`,
    ...top.map((_, i) => {
      const s = i === 0 ? TILE1 : TILE
      const [x, yy] = tilePos(i)
      return `<clipPath id="w-c${i}"><rect x="${x}" y="${yy}" width="${s}" height="${s}" rx="${Math.round(s * 0.22)}"/></clipPath>`
    }),
    `</defs>`,
    `<rect width="${CARD_W}" height="${CARD_H}" fill="#0a0a0b"/>`,
    `<rect width="${CARD_W}" height="${CARD_H}" fill="url(#w-glow)"/>`,
    text(90, 150, "SAO KÊ WRAPPED", 32, 600, "#a1a1aa", 'letter-spacing="6"'),
    text(84, 400, String(y.year), 290, 800, "#ffffff", 'letter-spacing="-8"'),
    text(90, 490, t("My year in logos", "Một năm qua logo"), 58, 600, "#e4e4e7"),
  ]
  if (!top.length) out.push(text(90, 700, t("No brands matched this year.", "Năm nay chưa khớp thương hiệu nào."), 44, 500, "#a1a1aa"))
  top.forEach((b, i) => {
    const s = i === 0 ? TILE1 : TILE
    const [x, yy] = tilePos(i)
    out.push(`<rect x="${x}" y="${yy}" width="${s}" height="${s}" rx="${Math.round(s * 0.22)}" fill="${b.key.background}"/>`)
    out.push(`<image href="${esc(href(logoSrc(b.key.id)))}" x="${x}" y="${yy}" width="${s}" height="${s}" preserveAspectRatio="xMidYMid meet" clip-path="url(#w-c${i})"/>`)
    if (light(b.key.background)) out.push(`<rect x="${x + 1}" y="${yy + 1}" width="${s - 2}" height="${s - 2}" rx="${Math.round(s * 0.22)}" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>`)
    if (i === 0) {
      out.push(text(x + s + 48, yy + 70, "#1", 40, 700, "#a1a1aa"))
      const room = CARD_W - (x + s + 48) - 70
      const size = Math.max(52, Math.min(76, Math.floor(room / (b.key.name.length * 0.56))))
      out.push(text(x + s + 48, yy + 160, fit(b.key.name, room, size), size, 800, "#ffffff"))
      out.push(text(x + s + 48, yy + 232, times(b.count) + money(b.total), 42, 500, "#d4d4d8"))
    } else {
      const size = Math.max(27, Math.min(36, Math.floor(280 / (b.key.name.length * 0.56))))
      out.push(text(x, yy + s + 46, fit(b.key.name, 280, size), size, 700, "#ffffff"))
      out.push(text(x, yy + s + 86, times(b.count) + money(b.total), 28, 500, "#a1a1aa"))
    }
  })
  // Three numbers along the bottom.
  const stats: [string, string][] = [
    [y.cups.toLocaleString(o.vi ? "vi-VN" : "en-US"), t("cups of coffee & tea", "ly cà phê & trà")],
    [y.grabRides.toLocaleString(o.vi ? "vi-VN" : "en-US"), t("Grab rides", "chuyến Grab")],
    [monthName(y.biggestMonth, o.vi), t("spent the most", "tiêu nhiều nhất")],
  ]
  out.push(`<line x1="90" y1="1575" x2="${CARD_W - 90}" y2="1575" stroke="#ffffff" stroke-opacity="0.14" stroke-width="2"/>`)
  stats.forEach(([big, label], i) => {
    const x = 90 + i * 310
    const size = big.length > 6 ? 58 : 88
    out.push(text(x, 1695, fit(big, 290, size), size, 800, "#ffffff"))
    out.push(text(x, 1745, label, 30, 500, "#a1a1aa"))
  })
  out.push(text(CARD_W / 2, 1858, "vnlogos.com", 30, 600, "#71717a", 'text-anchor="middle" letter-spacing="1"'))
  out.push("</svg>")
  return out.join("\n")
}

const TILE1 = 300
const TILE = 200
/** Where tile i sits: the first one large, the next six in a 3 × 2 grid. */
function tilePos(i: number): [number, number] {
  if (i === 0) return [90, 560]
  const k = i - 1
  return [90 + (k % 3) * 310, 910 + Math.floor(k / 3) * 325]
}
function text(x: number, y: number, s: string, size: number, weight: number, fill: string, extra = "") {
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}"${extra ? ` ${extra}` : ""}>${esc(s)}</text>`
}
function light(hex: string) {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16)
  return 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 200
}

/** The card with every logo inside it, for the PNG. */
export async function standaloneCard(y: Year, o: CardOpts): Promise<string> {
  const map = new Map<string, string>()
  await Promise.all(y.brands.slice(0, 7).map(async (b) => { const src = logoSrc(b.key.id); map.set(src, await dataUri(src)) }))
  return cardSvg(y, o, (src) => map.get(src) ?? src)
}
