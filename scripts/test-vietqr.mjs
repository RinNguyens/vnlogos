// Tests for the VietQR text behind the shop QR stand maker (web/src/lib/vietqr.ts, page /qr/).
// The two expected strings were decoded from codes made by img.vietqr.io for the same inputs.
// Run: node --test scripts/test-vietqr.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { BIN, crc16, crcOk, parseVietqr, plain, readTlv, vietqr } from "../web/src/lib/vietqr.ts"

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
})

test("note is folded to ASCII and cut to 25 characters", () => {
  assert.equal(plain("Đồ uống – Quán Mộc #2"), "Do uong Quan Moc 2")
  const tags = readTlv(vietqr({ bank: "tcb", account: "1903", note: "Thanh toán đơn hàng số 123456789 tại quán" }))
  assert.equal(readTlv(tags["62"])["08"], "Thanh toan don hang so 12")
})

test("every bank in data/banks.json has a BIN", () => {
  const banks = JSON.parse(readFileSync(new URL("../data/banks.json", import.meta.url), "utf8"))
  const missing = banks.filter((b) => !/^\d{6}$/.test(BIN[b.id] ?? "")).map((b) => b.id)
  assert.deepEqual(missing, [])
})

test("reads a bank app's code back: bank, account, amount, note", () => {
  const s = "00020101021238570010A00000072701270006970422011397042299123450208QRIBFTTA53037045405450005802VN62140810Ca phe sua63049CB6"
  assert.equal(crcOk(s), true)
  assert.deepEqual(parseVietqr(s), { bin: "970422", bank: "mbb", account: "9704229912345", amount: 45000, note: "Ca phe sua" })
})

test("reading: wallets have no bank, other codes and damage are caught", () => {
  const momo = vietqr({ bank: "vcb", account: "0912345678" }).replace("970436", "971025")
  assert.equal(parseVietqr(momo).bank, null)
  assert.equal(crcOk(momo), false, "changed after the CRC")
  assert.equal(parseVietqr("https://vnlogos.com/"), null)
  assert.equal(parseVietqr("000201010211"), null)
  assert.equal(parseVietqr("0002010102xx38"), null)
})
