// The shop QR stand (/qr/): one A6 card, drawn as SVG at 10 units a millimetre (1050 × 1480).
// Three looks: "clean" (bank colour band), "province" (a frame of that province's line icons) and
// "tet" (red and gold, with the Tết line icons). Pictures arrive as data URIs, so the same SVG is
// the preview, the downloaded file, the PNG and the print.
import { encode } from "uqr"
import { NOTE_MAX, cleanAccount, plain } from "@/lib/vietqr"

export const W = 1050
export const H = 1480

export type Look = "clean" | "province" | "tet"
export type Ink = "bank" | "black"
export type StandLang = "vi" | "both"
export type Paper = "a6" | "a5" | "a4x4"

export type StandOpts = {
  bank: string; account: string; holder: string; shop: string; amount: number; note: string
  look: Look; ink: Ink; province: string; lang: StandLang; credit: boolean
  /** An uploaded QR printed as it is, when it isn't a transfer to one of the banks here (a wallet, a shop's VNPAY code). */
  raw: string
  /** Draw the bank's logo and name; off for an uploaded code from somewhere else. */
  logo: boolean
}

export const DEFAULT_STAND: StandOpts = {
  bank: "vcb", account: "", holder: "", shop: "", amount: 0, note: "",
  look: "clean", ink: "bank", province: "ha-noi", lang: "vi", credit: true, raw: "", logo: true,
}

/** Everything drawn that isn't text: the bank's logo and the line icons, as data URIs. */
export type StandArt = {
  bankName: string; bankColor: string
  logo: { uri: string; ratio: number } | null
  icons: string[]
  provinceName: string
}

/** Text width in SVG units; the page passes a canvas measure, a guess works on the server. */
export type Measure = (s: string, size: number, weight: number) => number
const guess: Measure = (s, size) => s.length * size * 0.56

const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const r1 = (n: number) => Math.round(n * 10) / 10

/** "1903123456789" → "1903 1234 5678 9": easier to read out loud and check. */
export const groupAccount = (s: string) => cleanAccount(s).replace(/(.{4})(?=.)/g, "$1 ")
export const dong = (n: number) => `${n.toLocaleString("vi-VN")} đ`

/** One line of text, shrunk until it fits `max` wide. */
function text(s: string, x: number, y: number, o: { size: number; weight?: number; fill: string; max: number; measure: Measure; spacing?: number }) {
  const weight = o.weight ?? 400
  let size = o.size
  while (size > 18 && o.measure(s, size, weight) > o.max) size -= 2
  const ls = o.spacing ? ` letter-spacing="${o.spacing}"` : ""
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family='${FONT}' font-size="${size}" font-weight="${weight}" fill="${o.fill}"${ls}>${esc(s)}</text>`
}

/** The QR modules as one path, `size` units square, top left at (x, y). */
function qrPath(data: string, x: number, y: number, size: number, fill: string) {
  const qr = encode(data, { ecc: "M", border: 0 })
  const n = qr.size, m = size / n
  let d = ""
  for (let row = 0; row < n; row++) {
    let col = 0
    while (col < n) {
      if (!qr.data[row][col]) { col++; continue }
      const start = col
      while (col < n && qr.data[row][col]) col++
      d += `M${r1(x + start * m)} ${r1(y + row * m)}h${r1((col - start) * m)}v${r1(m)}h${r1(-(col - start) * m)}z`
    }
  }
  return `<path d="${d}" fill="${fill}" shape-rendering="crispEdges"/>`
}

const image = (uri: string, x: number, y: number, w: number, h: number) => `<image href="${uri}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="xMidYMid meet"/>`

/** The bank logo fitted into a box, centred. */
function logoIn(art: StandArt, cx: number, cy: number, maxW: number, maxH: number) {
  if (!art.logo) return ""
  let h = maxH, w = h * art.logo.ratio
  if (w > maxW) { w = maxW; h = w / art.logo.ratio }
  return image(art.logo.uri, cx - w / 2, cy - h / 2, w, h)
}

/** Icons laid along the four edges of a frame, `size` square, `gap` apart, starting at the corners. */
function frame(icons: string[], inset: number, size: number, gap: number) {
  if (!icons.length) return ""
  const out: string[] = []
  let k = 0
  const put = (x: number, y: number) => out.push(image(icons[k++ % icons.length], x, y, size, size))
  const along = (len: number) => Math.max(2, Math.floor((len + gap) / (size + gap)))
  const nx = along(W - inset * 2), ny = along(H - inset * 2)
  const sx = (W - inset * 2 - size) / (nx - 1), sy = (H - inset * 2 - size) / (ny - 1)
  for (let i = 0; i < nx; i++) put(inset + i * sx, inset)
  for (let i = 1; i < ny; i++) put(W - inset - size, inset + i * sy)
  for (let i = nx - 2; i >= 0; i--) put(inset + i * sx, H - inset - size)
  for (let i = ny - 2; i > 0; i--) put(inset, inset + i * sy)
  return out.join("")
}

export type StandWords = { scan: string; scanEn: string; any: string; sample: string }

/**
 * The stand as an SVG document. `qr` is the VietQR text (lib/vietqr.ts); with `sample` the card
 * says so across the code, for the preview before a real account is typed.
 */
export function standSvg(o: StandOpts, pictures: StandArt, qr: string, w: StandWords, measure: Measure = guess, sample = false): string {
  const art = o.logo ? pictures : { ...pictures, logo: null }
  const tet = o.look === "tet"
  const ink = o.ink === "bank" ? art.bankColor : "#111111"
  const red = "#b3121d"
  const paper = tet ? red : "#ffffff"
  const dark = "#141414", soft = "#5c5c5c"
  const parts: string[] = []

  parts.push(`<rect width="${W}" height="${H}" fill="${paper}"/>`)

  // Top: the bank and the shop.
  let y: number
  if (o.look === "clean") {
    parts.push(`<rect width="${W}" height="250" fill="${ink}"/>`)
    parts.push(`<rect x="${(W - 560) / 2}" y="55" width="560" height="140" rx="70" fill="#ffffff"/>`)
    parts.push(logoIn(art, W / 2, 125, 430, 72))
    parts.push(`<rect y="${H - 26}" width="${W}" height="26" fill="${ink}"/>`)
    y = 250
  } else if (o.look === "province") {
    parts.push(frame(art.icons, 34, 66, 22))
    parts.push(`<rect x="124" y="124" width="${W - 248}" height="${H - 248}" rx="28" fill="none" stroke="${ink}" stroke-width="4"/>`)
    parts.push(logoIn(art, W / 2, 205, 400, 66))
    y = 250
  } else {
    parts.push(frame(art.icons, 30, 72, 20))
    parts.push(`<rect x="122" y="122" width="${W - 244}" height="${H - 244}" rx="30" fill="#ffffff"/>`)
    parts.push(text("Chúc Mừng Năm Mới", W / 2, 200, { size: 50, weight: 700, fill: red, max: 760, measure, spacing: 1 }))
    parts.push(logoIn(art, W / 2, 262, 360, 64))
    y = 300
  }

  const shop = o.shop.trim()
  if (shop) parts.push(text(shop, W / 2, y + 112, { size: 76, weight: 800, fill: dark, max: 760, measure }))
  const scan = o.amount > 0 ? `${w.scan} · ${dong(o.amount)}` : w.scan
  const promptY = y + (shop ? 172 : 90)
  parts.push(text(scan, W / 2, promptY, { size: 38, weight: 600, fill: tet ? red : ink, max: 760, measure }))
  if (o.lang === "both") parts.push(text(w.scanEn, W / 2, promptY + 46, { size: 30, fill: soft, max: 760, measure }))

  // The code, in a white square with its quiet zone.
  const box = o.look === "clean" ? 660 : 600
  const top = promptY + (o.lang === "both" ? 80 : 44)
  const bx = (W - box) / 2
  if (o.look === "clean") parts.push(`<rect x="${bx - 6}" y="${top - 6}" width="${box + 12}" height="${box + 12}" rx="34" fill="none" stroke="#e6e6e6" stroke-width="3"/>`)
  parts.push(`<rect x="${bx}" y="${top}" width="${box}" height="${box}" rx="28" fill="#ffffff"/>`)
  const pad = Math.round(box * 0.085)
  parts.push(qrPath(qr, bx + pad, top + pad, box - pad * 2, dark))
  if (sample) {
    parts.push(`<rect x="${bx + 40}" y="${top + box / 2 - 46}" width="${box - 80}" height="92" rx="18" fill="#ffffff" stroke="${dark}" stroke-width="4"/>`)
    parts.push(text(w.sample, W / 2, top + box / 2 + 15, { size: 40, weight: 800, fill: dark, max: box - 120, measure }))
  }

  // Under the code: who gets the money.
  let ty = top + box + 70
  const holder = plain(o.holder).toUpperCase()
  if (holder) { parts.push(text(holder, W / 2, ty, { size: 42, weight: 800, fill: dark, max: 760, measure })); ty += 56 }
  const acct = groupAccount(o.account)
  if (acct) { parts.push(text(acct, W / 2, ty, { size: 40, weight: 600, fill: dark, max: 760, measure, spacing: 2 })); ty += 50 }
  if (o.logo) { parts.push(text(art.bankName, W / 2, ty, { size: 30, fill: soft, max: 760, measure })); ty += 44 }
  const note = plain(o.note).slice(0, NOTE_MAX)
  if (note) { parts.push(text(`“${note}”`, W / 2, ty, { size: 28, fill: soft, max: 760, measure })); ty += 40 }

  // Foot.
  const footY = o.look === "clean" ? H - 62 : H - 152
  const foot = [o.look === "province" ? art.provinceName : "", tet ? "Đinh Mùi 2027" : "", w.any].filter(Boolean).join(" · ")
  if (ty < footY - 30) parts.push(text(foot, W / 2, footY, { size: 26, fill: soft, max: 760, measure }))
  if (o.credit) {
    const cy = o.look === "clean" ? H - 36 : H - 96
    parts.push(`<text x="${W - (o.look === "clean" ? 36 : 150)}" y="${cy}" text-anchor="end" font-family='${FONT}' font-size="20" fill="${tet ? "#c9c9c9" : "#9a9a9a"}">vnlogos.com</text>`)
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${parts.join("")}</svg>`
}

/** Line icons drawn in one colour: their `currentColor` set to `color`. */
export const tintIcon = (svg: string, color: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/<title>[\s\S]*?<\/title>/, "").replace(/currentColor/g, color))}`

export const TET_GOLD = "#f3c35b"

/** Print sizes in millimetres, and how many stands go on the sheet. */
export const PAPERS: Record<Paper, { w: number; h: number; cols: number; rows: number }> = {
  a6: { w: 105, h: 148, cols: 1, rows: 1 },
  a5: { w: 148, h: 210, cols: 1, rows: 1 },
  a4x4: { w: 210, h: 297, cols: 2, rows: 2 },
}
