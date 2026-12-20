// VietQR: the text inside a bank-transfer QR code, as NAPAS publishes it (EMVCo merchant-presented
// QR, merchant account tag 38). Any Vietnamese bank app reads it and fills in bank, account, and
// amount and note when given. `vietqrBanks` ({ id, name, bin, logo } per bank, with the NAPAS BIN
// from data/banks.json) is injected by scripts/build.mjs into dist/vietqr.js and dist/vietqr.cjs.
// python/src/vnlogos/vietqr.py does the same in Python: keep the two in step.

/** NAPAS bank ids (BIN), by vnlogos bank id: `BIN.vcb` → "970436". */
export const BIN = Object.fromEntries(vietqrBanks.map((b) => [b.id, b.bin]));

/** vnlogos bank id by NAPAS BIN: `bankByBin["970436"]` → "vcb". A BIN two entries share gives the first (Bảo Kim, not ViCasso). */
export const bankByBin = Object.fromEntries(vietqrBanks.map((b) => [b.bin, b.id]).reverse());

/** Longest transfer note, in characters, that the code carries. */
export const NOTE_MAX = 25;

// Largest amount the code carries: its amount tag holds at most 13 characters.
const AMOUNT_MAX = 9_999_999_999_999;

const tlv = (id, value) => `${id}${String(value.length).padStart(2, "0")}${value}`;

/** CRC-16/CCITT-FALSE (poly 0x1021, start 0xFFFF) of the UTF-8 bytes, as four upper-case hex digits. */
export function crc16(s) {
  let crc = 0xffff;
  for (const byte of new TextEncoder().encode(s)) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/** "Cà phê Mộc" → "Ca phe Moc": what bank apps accept in a transfer note. */
export function plain(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
    .replace(/[^A-Za-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
}

/** "0123 456-789" → "0123456789". */
export function cleanAccount(s) {
  return s.replace(/[\s.-]+/g, "").toUpperCase();
}

/** 4 to 19 letters and digits once cleaned. */
export function accountOk(s) {
  return /^[0-9A-Z]{4,19}$/.test(cleanAccount(s));
}

/** The QR text for a transfer, or null when the bank, account or amount can't make one. */
export function vietqr(t) {
  // Own keys only: "toString" is no bank.
  const bin = (Object.hasOwn(BIN, t.bank) ? BIN[t.bank] : undefined) ?? (/^\d{6}$/.test(t.bank) ? t.bank : undefined);
  const account = cleanAccount(t.account);
  if (!bin || !accountOk(account)) return null;
  // Whole đồng. Nothing, zero or less (after rounding) leaves the amount to the payer; more than the
  // code holds (Infinity, 1e21) makes no code rather than a wrong one.
  const n = Math.round(Number(t.amount) || 0);
  if (n > AMOUNT_MAX) return null;
  const amount = n >= 1 ? String(n) : "";
  const note = plain(t.note ?? "").slice(0, NOTE_MAX).trim();
  const merchant = tlv("00", "A000000727") + tlv("01", tlv("00", bin) + tlv("01", account)) + tlv("02", "QRIBFTTA");
  const body = [
    tlv("00", "01"),
    tlv("01", amount ? "12" : "11"),
    tlv("38", merchant),
    tlv("53", "704"),
    amount && tlv("54", amount),
    tlv("58", "VN"),
    note && tlv("62", tlv("08", note)),
  ].join("") + "6304";
  return body + crc16(body);
}

/** Reads QR text into its tags: { "00": "01", "38": "...", ... }. Stops at the first broken tag. */
export function readTlv(s) {
  const out = {};
  for (let i = 0; i + 4 <= s.length;) {
    const id = s.slice(i, i + 2), len = s.slice(i + 2, i + 4), n = Number(len);
    if (!/^\d\d$/.test(id) || !/^\d\d$/.test(len) || i + 4 + n > s.length) break;
    out[id] = s.slice(i + 4, i + 4 + n);
    i += 4 + n;
  }
  return out;
}

/** The text ends in a CRC tag (6304…) that matches the rest. */
export function crcOk(s) {
  return /6304[0-9A-Fa-f]{4}$/.test(s) && crc16(s.slice(0, -4)) === s.slice(-4).toUpperCase();
}

/**
 * A transfer read back out of VietQR text (from a bank app's own QR, say), or null when the text
 * is not a VietQR transfer. `bank` is null for a BIN vnlogos has no logo for (e-wallets, branches).
 */
export function parseVietqr(s) {
  const top = readTlv(s.trim());
  if (!top["38"]) return null;
  const m = readTlv(top["38"]);
  if (m["00"] !== "A000000727" || !m["01"]) return null;
  const b = readTlv(m["01"]);
  if (!/^\d{6}$/.test(b["00"] ?? "") || !b["01"]) return null;
  const extra = top["62"] ? readTlv(top["62"]) : {};
  return { bin: b["00"], bank: bankByBin[b["00"]] ?? null, account: b["01"], amount: Number(top["54"]) || 0, note: extra["08"] ?? "" };
}

const fold = (s) => plain(String(s)).replace(/ /g, "").toLowerCase();
const byKey = new Map();
for (const b of vietqrBanks) for (const k of [b.id, b.bin, fold(b.name)]) if (!byKey.has(k)) byKey.set(k, b);

/**
 * The bank behind a VietQR code: by vnlogos id ("vcb"), NAPAS BIN ("970436") or name, any case,
 * spaces and accents ("Vietcombank", "MBBank"). Gives { id, name, bin, logo } with `logo` the
 * file under logos/ ("banks/vcb.svg"), or null for a bank vnlogos does not have.
 */
export function bankForVietqr(key) {
  if (key == null) return null;
  const s = String(key).trim();
  const b = byKey.get(s.toLowerCase()) ?? byKey.get(s) ?? byKey.get(fold(s));
  return b ? { ...b } : null;
}
