// VietQR: the text inside a bank-transfer QR code, as NAPAS publishes it (EMVCo merchant-presented
// QR, merchant account tag 38). Any Vietnamese bank app reads it and fills in bank, account, and
// amount and note when given. No imports, so scripts/test-vietqr.mjs runs it straight in Node.

/** NAPAS bank ids (BIN), by vnlogos bank id. From the public bank list at api.vietqr.io/v2/banks. */
export const BIN: Record<string, string> = {
  vcb: "970436", tcb: "970407", vpb: "970432", vib: "970441", bidv: "970418", ctg: "970415", mbb: "970422", acb: "970416",
  tpb: "970423", stb: "970403", hsbc: "458761", sc: "970410", agribank: "970405", shb: "970443", hdb: "970437", ocb: "970448",
  seab: "970440", msb: "970426", eib: "970431", lpb: "970449", nab: "970428", scb: "970429", shinhan: "970424", uob: "970458",
  woori: "970457", pbvn: "970439", cimb: "422589", ivb: "970434", klb: "970452", abb: "970425", bab: "970409", pvcb: "970412",
  vbb: "970433", vab: "970427", ncb: "970419", bvb: "970454", bvbh: "970438", vikki: "970406", cake: "546034", coopbank: "970446",
  gpb: "970408", mbv: "970414", vrb: "970421", pgb: "970430", sgb: "970400", vcbneo: "970444", hlb: "970442", kbank: "668888",
}

export type Transfer = {
  /** vnlogos bank id, e.g. "vcb". */
  bank: string
  /** Account number: letters and digits, up to 19. */
  account: string
  /** Whole đồng; leave out for a stand where the payer types the amount. */
  amount?: number
  /** Transfer note, shown to the payer and the receiver. Folded to plain ASCII, up to 25 characters. */
  note?: string
}

const tlv = (id: string, value: string) => `${id}${String(value.length).padStart(2, "0")}${value}`

/** CRC-16/CCITT-FALSE (poly 0x1021, start 0xFFFF), as four upper-case hex digits. */
export function crc16(s: string): string {
  let crc = 0xffff
  for (const byte of new TextEncoder().encode(s)) {
    crc ^= byte << 8
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
  }
  return crc.toString(16).toUpperCase().padStart(4, "0")
}

/** "Cà phê Mộc" → "Ca phe Moc": what bank apps accept in a transfer note. */
export const plain = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim()

export const cleanAccount = (s: string) => s.replace(/[\s.-]+/g, "").toUpperCase()
export const accountOk = (s: string) => /^[0-9A-Z]{4,19}$/.test(cleanAccount(s))
export const NOTE_MAX = 25

/** The QR text for a transfer, or null when the bank or account can't make one. */
export function vietqr(t: Transfer): string | null {
  const bin = BIN[t.bank]
  const account = cleanAccount(t.account)
  if (!bin || !accountOk(account)) return null
  const amount = t.amount && t.amount > 0 ? String(Math.round(t.amount)) : ""
  const note = plain(t.note ?? "").slice(0, NOTE_MAX).trim()
  const merchant = tlv("00", "A000000727") + tlv("01", tlv("00", bin) + tlv("01", account)) + tlv("02", "QRIBFTTA")
  const body = [
    tlv("00", "01"),
    tlv("01", amount ? "12" : "11"),
    tlv("38", merchant),
    tlv("53", "704"),
    amount && tlv("54", amount),
    tlv("58", "VN"),
    note && tlv("62", tlv("08", note)),
  ].join("") + "6304"
  return body + crc16(body)
}

/** Reads QR text into its tags: { "00": "01", "38": "...", ... }. Stops at the first broken tag. */
export function readTlv(s: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (let i = 0; i + 4 <= s.length;) {
    const id = s.slice(i, i + 2), n = Number(s.slice(i + 2, i + 4))
    if (!/^\d\d$/.test(id) || !Number.isInteger(n) || i + 4 + n > s.length) break
    out[id] = s.slice(i + 4, i + 4 + n)
    i += 4 + n
  }
  return out
}

/** vnlogos bank id by NAPAS BIN. */
export const bankByBin: Record<string, string> = Object.fromEntries(Object.entries(BIN).map(([id, bin]) => [bin, id]))

/** The text ends in a CRC tag (6304…) that matches the rest. */
export const crcOk = (s: string) => /6304[0-9A-Fa-f]{4}$/.test(s) && crc16(s.slice(0, -4)) === s.slice(-4).toUpperCase()

export type Parsed = { bin: string; bank: string | null; account: string; amount: number; note: string }

/**
 * A transfer read back out of VietQR text (from a bank app's own QR, say), or null when the text
 * is not a VietQR transfer. `bank` is null for a BIN vnlogos has no logo for (e-wallets, branches).
 */
export function parseVietqr(s: string): Parsed | null {
  const top = readTlv(s.trim())
  if (!top["38"]) return null
  const m = readTlv(top["38"])
  if (m["00"] !== "A000000727" || !m["01"]) return null
  const b = readTlv(m["01"])
  if (!/^\d{6}$/.test(b["00"] ?? "") || !b["01"]) return null
  const extra = top["62"] ? readTlv(top["62"]) : {}
  return { bin: b["00"], bank: bankByBin[b["00"]] ?? null, account: b["01"], amount: Number(top["54"]) || 0, note: extra["08"] ?? "" }
}
