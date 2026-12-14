// The lì xì card (/lucky-money/): a Tết card with a bank-transfer VietQR inside, red and gold, framed
// with the 16 free Tết line icons. Two sizes from one layout: a phone card (1080 × 1920, 9:16, to
// send on Zalo or Messenger) and a print insert (70 × 140 mm at 10 units a millimetre) that slides
// into a standard 8 × 16 cm lì xì envelope, or sticks on its front. Pictures arrive as data URIs,
// so the same SVG is the preview, the downloaded file, the PNG and the print.
// Run-time imports are uqr and ./vietqr.ts only, so scripts/test-lixi.mjs runs this file in Node.
import { encode } from "uqr"
import { NOTE_MAX, cleanAccount, plain } from "./vietqr.ts"

export type LixiFormat = "phone" | "insert"
export type LixiPaper = "one" | "a4x6"

export type LixiOpts = {
  bank: string; account: string; holder: string
  greeting: string; amount: number; note: string
  /** Who the card is to and from; either can be left empty. */
  to: string; from: string
  credit: boolean
}

export const DEFAULT_NOTE = "Li xi Tet"
export const GREETINGS = ["An khang thịnh vượng", "Vạn sự như ý", "Năm mới bình an", "Sức khoẻ dồi dào", "Tấn tài tấn lộc", "Học hành tấn tới"]
export const AMOUNTS = [50_000, 100_000, 200_000, 500_000]

export const DEFAULT_LIXI: LixiOpts = {
  bank: "vcb", account: "", holder: "", greeting: GREETINGS[0], amount: 0, note: DEFAULT_NOTE, to: "", from: "", credit: true,
}

/** Card sizes in SVG units. The insert is 10 units a millimetre: 70 × 140 mm. */
export const SIZES: Record<LixiFormat, { w: number; h: number }> = {
  phone: { w: 1080, h: 1920 },
  insert: { w: 700, h: 1400 },
}

/** Print sheets in millimetres: one insert on its own page, or six on A4 with cut lines. */
export const LIXI_PAPERS: Record<LixiPaper, { w: number; h: number; cols: number; rows: number }> = {
  one: { w: 70, h: 140, cols: 1, rows: 1 },
  a4x6: { w: 210, h: 297, cols: 3, rows: 2 },
}

/** Everything drawn that isn't text: the bank's logo and the Tết icons (already tinted), as data URIs. */
export type LixiArt = {
  bankName: string
  logo: { uri: string; ratio: number } | null
  icons: string[]
}

/** Text width in SVG units; the page passes a canvas measure, a guess works in Node. */
export type Measure = (s: string, size: number, weight: number) => number
const guess: Measure = (s, size) => s.length * size * 0.56

export const RED = "#b3121d"
export const GOLD = "#f3c35b"
const CREAM = "#fbe7b5"
const DARK = "#141414", SOFT = "#5c5c5c"
const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const r1 = (n: number) => Math.round(n * 10) / 10

export const groupAccount = (s: string) => cleanAccount(s).replace(/(.{4})(?=.)/g, "$1 ")
export const dong = (n: number) => `${n.toLocaleString("vi-VN")} đ`

/** One line of text centred on x, shrunk until it fits `max` wide. */
function line(s: string, x: number, y: number, o: { size: number; weight?: number; fill: string; max: number; measure: Measure; spacing?: number }) {
  const weight = o.weight ?? 400
  let size = o.size
  while (size > 10 && o.measure(s, size, weight) > o.max) size -= 1
  const ls = o.spacing ? ` letter-spacing="${r1(o.spacing)}"` : ""
  return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" font-family='${FONT}' font-size="${r1(size)}" font-weight="${weight}" fill="${o.fill}"${ls}>${esc(s)}</text>`
}

/** Words broken into at most `n` lines that fit `max` wide at `size`; the last line takes the rest. */
function wrap(s: string, size: number, weight: number, max: number, measure: Measure, n = 2): string[] {
  const words = s.split(/\s+/).filter(Boolean)
  if (measure(words.join(" "), size, weight) <= max || words.length < 2) return [words.join(" ")]
  const out: string[] = []
  let cur = ""
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w
    if (cur && measure(next, size, weight) > max && out.length < n - 1) { out.push(cur); cur = w } else cur = next
  }
  if (cur) out.push(cur)
  return out
}

/**
 * The QR modules as one path, about `size` units square, centred in the square at (x, y). Each
 * module is a whole number of units, so the code is crisp and reads back exactly (the test does).
 */
export function qrPath(data: string, x: number, y: number, size: number, fill: string) {
  const qr = encode(data, { ecc: "M", border: 0 })
  const n = qr.size, m = Math.max(1, Math.floor(size / n))
  const ox = Math.round(x + (size - n * m) / 2), oy = Math.round(y + (size - n * m) / 2)
  let d = ""
  for (let row = 0; row < n; row++) {
    let col = 0
    while (col < n) {
      if (!qr.data[row][col]) { col++; continue }
      const start = col
      while (col < n && qr.data[row][col]) col++
      d += `M${ox + start * m} ${oy + row * m}h${(col - start) * m}v${m}h${-(col - start) * m}z`
    }
  }
  return `<path class="qr" d="${d}" fill="${fill}" shape-rendering="crispEdges"/>`
}

const image = (uri: string, x: number, y: number, w: number, h: number) => `<image href="${uri}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="xMidYMid meet"/>`

/** Icons laid along the four edges, `size` square, about `gap` apart, starting at the corners. */
function frame(icons: string[], W: number, H: number, inset: number, size: number, gap: number) {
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

/** The words the card prints that the page can translate: only the sample stamp. */
export type LixiWords = { sample: string }

/**
 * The card as an SVG document. `qr` is the VietQR text (lib/vietqr.ts); with `sample` the card
 * says so across the code, for the preview before a real account is typed.
 */
export function lixiSvg(format: LixiFormat, o: LixiOpts, art: LixiArt, qr: string, words: LixiWords, measure: Measure = guess, sample = false): string {
  const { w: W, h: H } = SIZES[format]
  const s = W / 1080
  const icon = format === "phone" ? 78 : 58, inset = format === "phone" ? 36 : 22
  const border = inset + icon + (format === "phone" ? 22 : 16)
  const inner = W - border * 2
  const parts: string[] = []

  parts.push(`<rect width="${W}" height="${H}" fill="${RED}"/>`)
  parts.push(frame(art.icons, W, H, inset, icon, format === "phone" ? 22 : 14))
  parts.push(`<rect x="${border}" y="${border}" width="${inner}" height="${H - border * 2}" rx="${r1(30 * s + 6)}" fill="none" stroke="${GOLD}" stroke-width="${r1(Math.max(2, 3 * s))}"/>`)

  // The content as a stack of rows, measured first, then centred in the inner frame.
  type Row = { h: number; draw: (top: number) => string }
  const rows: Row[] = []
  const max = inner - 60 * s
  const cx = W / 2
  const z = (n: number) => n * s
  const textRow = (str: string, size: number, h: number, fill: string, weight = 400, spacing = 0): Row =>
    ({ h: z(h), draw: (top) => line(str, cx, top + z(h) * 0.72, { size: z(size), weight, fill, max, measure, spacing: z(spacing) }) })
  const gap = (h: number): Row => ({ h: z(h), draw: () => "" })

  rows.push(textRow("CHÚC MỪNG NĂM MỚI", 50, 62, GOLD, 800, 4))
  rows.push(textRow("Xuân Đinh Mùi 2027", 32, 46, CREAM, 500))
  const greeting = o.greeting.trim()
  if (greeting) {
    rows.push(gap(34))
    for (const g of wrap(greeting, z(92), 800, max, measure)) rows.push(textRow(g, 92, 108, GOLD, 800))
  }
  const to = o.to.trim(), from = o.from.trim()
  if (to) { rows.push(gap(10)); rows.push(textRow(`Gửi: ${to}`, 36, 52, CREAM, 500)) }
  rows.push(gap(40))

  // The white card: the bank, the code, who gets the money.
  const cardW = Math.min(inner - z(60), z(680))
  const box = cardW - z(120)
  const holder = plain(o.holder).toUpperCase()
  const acct = groupAccount(o.account)
  const cardRows: [number, (top: number) => string][] = []
  if (art.logo) {
    cardRows.push([z(86), (top) => {
      const lg = art.logo!
      let h = z(58), w = h * lg.ratio
      if (w > cardW - z(160)) { w = cardW - z(160); h = w / lg.ratio }
      return image(lg.uri, cx - w / 2, top + z(52) - h / 2, w, h)
    }])
  }
  cardRows.push([box + z(20), (top) => {
    const bx = cx - box / 2
    let out = qrPath(qr, bx, top, box, DARK)
    if (sample) {
      out += `<rect x="${r1(bx + z(20))}" y="${r1(top + box / 2 - z(46))}" width="${r1(box - z(40))}" height="${r1(z(92))}" rx="${r1(z(18))}" fill="#ffffff" stroke="${DARK}" stroke-width="${r1(z(4))}"/>`
      out += line(words.sample, cx, top + box / 2 + z(14), { size: z(38), weight: 800, fill: DARK, max: box - z(80), measure })
    }
    return out
  }])
  const cardText = (str: string, size: number, h: number, fill: string, weight: number, spacing = 0): [number, (top: number) => string] =>
    [z(h), (top) => line(str, cx, top + z(h) * 0.74, { size: z(size), weight, fill, max: cardW - z(70), measure, spacing: z(spacing) })]
  if (holder) cardRows.push(cardText(holder, 40, 54, DARK, 800))
  if (acct) cardRows.push(cardText(acct, 38, 50, DARK, 600, 2))
  cardRows.push(cardText(art.bankName, 28, 42, SOFT, 400))
  const cardPad = z(30)
  const cardH = cardPad * 2 + cardRows.reduce((a, [h]) => a + h, 0) + (art.logo ? 0 : z(20))
  rows.push({
    h: cardH, draw: (top) => {
      let y = top + cardPad + (art.logo ? 0 : z(20))
      let out = `<rect x="${r1(cx - cardW / 2)}" y="${r1(top)}" width="${r1(cardW)}" height="${r1(cardH)}" rx="${r1(z(34))}" fill="#ffffff"/>`
      for (const [h, draw] of cardRows) { out += draw(y); y += h }
      return out
    },
  })

  rows.push(gap(44))
  rows.push(textRow(o.amount > 0 ? `Quét mã để lì xì · ${dong(o.amount)}` : "Quét mã để lì xì", 40, 56, GOLD, 700))
  const note = plain(o.note).slice(0, NOTE_MAX)
  if (note) rows.push(textRow(`Nội dung: ${note}`, 28, 44, CREAM, 400))
  if (from) { rows.push(gap(14)); rows.push(textRow(`Từ: ${from}`, 36, 52, CREAM, 500)) }

  // Centre the stack in the frame. A stack taller than the frame (two-line greeting, both names,
  // a long note) is drawn at full size and scaled down as one group to fit.
  const room = H - border * 2 - z(80)
  const total = rows.reduce((a, r) => a + r.h, 0)
  const top = border + z(40) + Math.max(0, (room - total) / 2)
  let y = top
  const body = rows.map((r) => { const out = r.draw(y); y += r.h; return out }).join("")
  const k = total > room ? room / total : 1
  parts.push(k < 1 ? `<g transform="translate(${r1(cx)} ${r1(top)}) scale(${k.toFixed(4)}) translate(${r1(-cx)} ${r1(-top)})">${body}</g>` : body)

  if (o.credit) {
    parts.push(`<text x="${r1(W - border - z(26))}" y="${r1(H - border - z(22))}" text-anchor="end" font-family='${FONT}' font-size="${r1(Math.max(14, z(20)))}" fill="#f19aa0">vnlogos.com</text>`)
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${parts.join("")}</svg>`
}
