// Tests for the lì xì card (web/src/lib/lixi.ts, page /lucky-money/): the QR drawn on the card is read
// back with jsQR and must be the same transfer (bank, account, amount, note) that was typed.
// Needs the web dependencies (uqr, jsqr): pnpm --dir web install. Run: npm run test:lixi
// (Node 22.18 or later: it runs the .ts files as they are, with type stripping).
import { test } from "node:test"
import assert from "node:assert/strict"
import { createRequire } from "node:module"

const root = new URL("../", import.meta.url)
const lib = (f) => import(new URL(`web/src/lib/${f}`, root))
const { DEFAULT_LIXI, SIZES, lixiSvg } = await lib("lixi.ts")
const { parseVietqr, vietqr, crcOk } = await lib("vietqr.ts")
const jsQR = createRequire(new URL("web/package.json", root))("jsqr")

const art = { bankName: "Vietcombank", logo: null, icons: [] }
const words = { sample: "MẪU" }

/** The card's QR path (whole-unit modules, see qrPath) painted into pixels and read with jsQR. */
function readCardQr(svg) {
  const d = svg.match(/<path class="qr" d="([^"]+)"/)?.[1]
  assert.ok(d, "the card has a QR path")
  const rects = [...d.matchAll(/M(\d+) (\d+)h(\d+)v(\d+)h-\d+z/g)].map((m) => m.slice(1).map(Number))
  const m = rects[0][3]
  const x0 = Math.min(...rects.map((r) => r[0])), y0 = Math.min(...rects.map((r) => r[1]))
  const n = Math.max(...rects.map((r) => (r[0] + r[2] - x0) / m))
  const px = 4, quiet = 4, size = (n + quiet * 2) * px
  const data = new Uint8ClampedArray(size * size * 4).fill(255)
  for (const [x, y, w] of rects) {
    const row = (y - y0) / m, c0 = (x - x0) / m
    for (let c = c0; c < c0 + w / m; c++) {
      for (let dy = 0; dy < px; dy++) for (let dx = 0; dx < px; dx++) {
        const i = (((row + quiet) * px + dy) * size + (c + quiet) * px + dx) * 4
        data[i] = data[i + 1] = data[i + 2] = 0
      }
    }
  }
  return jsQR(data, size, size)?.data ?? null
}

for (const format of ["phone", "insert"]) {
  test(`${format}: the QR on the card reads back as the same transfer`, () => {
    const o = { ...DEFAULT_LIXI, bank: "mbb", account: "9704229912345", holder: "Nguyễn Văn A", amount: 200000, note: "Lì xì Tết", to: "Bé Na", from: "Cô Hai" }
    const qr = vietqr(o)
    const svg = lixiSvg(format, o, art, qr, words)
    assert.ok(svg.startsWith(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZES[format].w} ${SIZES[format].h}"`))
    const text = readCardQr(svg)
    assert.equal(text, qr)
    assert.equal(crcOk(text), true)
    assert.deepEqual(parseVietqr(text), { bin: "970422", bank: "mbb", account: "9704229912345", amount: 200000, note: "Li xi Tet" })
    for (const s of ["NGUYEN VAN A", "9704 2299 1234 5", "Gửi: Bé Na", "Từ: Cô Hai", "200.000 đ", "Xuân Đinh Mùi 2027", "vnlogos.com"]) assert.ok(svg.includes(s), `prints ${s}`)
  })
}

test("no amount: the payer types it, and the code says so", () => {
  const o = { ...DEFAULT_LIXI, bank: "vcb", account: "0123456789" }
  const text = readCardQr(lixiSvg("phone", o, art, vietqr(o), words))
  assert.deepEqual(parseVietqr(text), { bin: "970436", bank: "vcb", account: "0123456789", amount: 0, note: "Li xi Tet" })
  assert.equal(text.slice(6, 12), "010211", "static code (11) when there is no amount")
})

test("credit off, sample stamp on, markup escaped", () => {
  const o = { ...DEFAULT_LIXI, account: "0123456789", greeting: "Năm mới <bình an> & vui", credit: false }
  const svg = lixiSvg("insert", o, art, vietqr(o), words, undefined, true)
  assert.ok(!svg.includes("vnlogos.com"))
  assert.ok(svg.includes(">MẪU<"))
  assert.ok(svg.includes("&lt;bình"), "greeting is escaped")
  assert.ok(!svg.includes("<bình"))
})
