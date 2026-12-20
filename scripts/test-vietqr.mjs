// Tests for vnlogos/vietqr (src/vietqr.js, built into dist/), the VietQR text behind the shop QR
// stand maker (/qr/, through web/src/lib/vietqr.ts). The two expected strings were decoded from codes
// made by img.vietqr.io for the same inputs; python/tests/test_vietqr.py checks the same strings.
// Run: npm run test:qr (builds dist/ first)
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { BIN, bankByBin, bankForVietqr, crc16, crcOk, parseVietqr, plain, readTlv, vietqr, vietqrBanks } from "../dist/vietqr.js"
import * as site from "../web/src/lib/vietqr.ts"

test("CRC-16/CCITT-FALSE check value", () => {
  assert.equal(crc16("123456789"), "29B1")
})

test("static code, no amount: same as vietqr.io", () => {
  assert.equal(vietqr({ bank: "vcb", account: "0123456789" }),
    "00020101021138540010A00000072701240006970436011001234567890208QRIBFTTA53037045802VN63046A15")
})

test("amount and note: same as vietqr.io", () => {
  assert.equal(vietqr({ bank: "mbb", account: "9704229912345", amount: 45000, note: "Cà phê sữa" }),
    "00020101021238570010A00000072701270006970422011397042299123450208QRIBFTTA53037045405450005802VN62140810Ca phe sua63049CB6")
})

test("account is cleaned, bad input gives null", () => {
  assert.equal(vietqr({ bank: "vcb", account: "0123 456-789" }), vietqr({ bank: "vcb", account: "0123456789" }))
  assert.equal(vietqr({ bank: "vcb", account: "12" }), null)
  assert.equal(vietqr({ bank: "vcb", account: "0123456789012345678901" }), null)
  assert.equal(vietqr({ bank: "nope", account: "0123456789" }), null)
  for (const bank of ["toString", "constructor", "__proto__", "hasOwnProperty"]) assert.equal(vietqr({ bank, account: "0123456789" }), null, bank)
})

test("amount: whole đồng up to 13 digits; nothing below 1, no code above", () => {
  const amount = (a) => { const s = vietqr({ bank: "vcb", account: "0123456789", amount: a }); return s && (readTlv(s)["54"] ?? "") }
  assert.equal(amount(2.5), "3")
  assert.equal(amount(9_999_999_999_999), "9999999999999")
  for (const a of [undefined, 0, 0.4, -5, NaN, -Infinity]) assert.equal(amount(a), "", String(a))
  for (const a of [Infinity, 1e13, 1e21]) assert.equal(amount(a), null, String(a))
})

test("note is folded to ASCII and cut to 25 characters", () => {
  assert.equal(plain("Đồ uống – Quán Mộc #2"), "Do uong Quan Moc 2")
  const tags = readTlv(vietqr({ bank: "tcb", account: "1903", note: "Thanh toán đơn hàng số 123456789 tại quán" }))
  assert.equal(readTlv(tags["62"])["08"], "Thanh toan don hang so 12")
})

const banks = JSON.parse(readFileSync(new URL("../data/banks.json", import.meta.url), "utf8"))

test("every bank in data/banks.json has a BIN, and BIN is read from there", () => {
  const missing = banks.filter((b) => !/^\d{6}$/.test(BIN[b.id] ?? "")).map((b) => b.id)
  assert.deepEqual(missing, [])
  assert.deepEqual(BIN, Object.fromEntries(banks.map((b) => [b.id, b.bin])))
  assert.equal(Object.keys(bankByBin).length, banks.filter((b) => !b.binOf).length, "one bank per BIN, but for a wallet on its owner's")
  assert.equal(bankByBin["971022"], "baokim", "a shared BIN gives the owner, not ViCasso")
  assert.equal(bankByBin["971025"], "momo-wallet", "wallets on the VietQR list have their BIN")
})

test("reads a bank app's code back: bank, account, amount, note", () => {
  const s = "00020101021238570010A00000072701270006970422011397042299123450208QRIBFTTA53037045405450005802VN62140810Ca phe sua63049CB6"
  assert.equal(crcOk(s), true)
  assert.deepEqual(parseVietqr(s), { bin: "970422", bank: "mbb", account: "9704229912345", amount: 45000, note: "Ca phe sua" })
})

test("reading: an unknown BIN has no bank, other codes and damage are caught", () => {
  const other = vietqr({ bank: "vcb", account: "0912345678" }).replace("970436", "970499")
  assert.equal(parseVietqr(other).bank, null)
  assert.equal(crcOk(other), false, "changed after the CRC")
  assert.equal(parseVietqr("https://vnlogos.com/"), null)
  assert.equal(parseVietqr("000201010211"), null)
  assert.equal(parseVietqr("0002010102xx38"), null)
})

test("a six-digit BIN works in place of a vnlogos id", () => {
  assert.equal(vietqr({ bank: "970436", account: "0123456789" }), vietqr({ bank: "vcb", account: "0123456789" }))
  assert.equal(parseVietqr(vietqr({ bank: "970499", account: "0912345678" })).bank, null)
  assert.equal(parseVietqr(vietqr({ bank: "971025", account: "0912345678" })).bank, "momo-wallet")
  assert.equal(vietqr({ bank: "97043", account: "0123456789" }), null)
})

test("a broken length stops the reading", () => {
  assert.deepEqual(readTlv("00020110-4xxxx"), { "00": "01" })
  assert.deepEqual(readTlv("00 2010"), {})
})

test("bankForVietqr: by id, BIN or name, with the logo file", () => {
  const vcb = { id: "vcb", name: "Vietcombank", bin: "970436", logo: "banks/vcb.svg" }
  for (const key of ["vcb", "VCB", "970436", "Vietcombank", " vietcombank "]) assert.deepEqual(bankForVietqr(key), vcb, key)
  assert.equal(bankForVietqr("MBBank").id, "mbb")
  assert.equal(bankForVietqr("Nam A Bank").id, "nab")
  assert.equal(bankForVietqr("namabank").id, "nab")
  assert.equal(bankForVietqr("Co-opBank").id, "coopbank")
  assert.equal(bankForVietqr("970499"), null)
  assert.equal(bankForVietqr("971025").id, "momo-wallet")
  assert.equal(bankForVietqr(""), null)
  assert.equal(bankForVietqr("nope"), null)
  bankForVietqr("vcb").name = "changed"
  assert.equal(bankForVietqr("vcb").name, "Vietcombank", "returns a copy")
})

test("bankForVietqr finds every bank by its id, BIN and name, and each logo is a file", () => {
  assert.deepEqual(vietqrBanks.map((b) => b.id), banks.map((b) => b.id))
  for (const b of banks) {
    for (const key of [b.id, b.bin, b.name]) assert.equal(bankForVietqr(key)?.id, key === b.bin && b.binOf ? b.binOf : b.id, `${b.id} by ${key}`)
    const { logo } = bankForVietqr(b.id)
    assert.match(logo, new RegExp(`^banks/${b.id}\\.(svg|png)$`))
    readFileSync(new URL(`../logos/${logo}`, import.meta.url))
  }
})

test("the package exports it as vnlogos/vietqr, ESM and CommonJS, and the site uses the same build", async () => {
  const esm = await import("vnlogos/vietqr")
  const cjs = createRequire(import.meta.url)("vnlogos/vietqr")
  const names = ["BIN", "NOTE_MAX", "accountOk", "bankByBin", "bankForVietqr", "cleanAccount", "crc16", "crcOk", "parseVietqr", "plain", "readTlv", "vietqr", "vietqrBanks"]
  assert.deepEqual(Object.keys(esm).sort(), names)
  assert.deepEqual(Object.keys(cjs).sort(), names)
  assert.deepEqual(Object.keys(site).sort(), names)
  assert.equal(site.vietqr, esm.vietqr, "web/src/lib/vietqr.ts re-exports dist/vietqr.js")
  const t = { bank: "mbb", account: "9704229912345", amount: 45000, note: "Cà phê sữa" }
  assert.equal(cjs.vietqr(t), esm.vietqr(t))
  assert.equal(cjs.NOTE_MAX, 25)
  const types = readFileSync(new URL("../dist/vietqr.d.ts", import.meta.url), "utf8")
  for (const n of names) assert.match(types, new RegExp(`export declare (const|function) ${n}\\b`), n)
})
