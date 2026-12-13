// Bank statement exports → transactions, for Sao kê Wrapped (/wrapped/). Everything here runs in
// the browser on the file the person dropped; nothing is sent anywhere.
//
// A file becomes a table (CSV here, .xlsx in lib/xlsx.ts), then an adapter finds the header row and
// the columns: the date, the description, and either one signed amount or separate debit and
// credit columns. Each bank has a small adapter (its name in the lines above the header, and the
// header words its export uses); the generic one knows every bank's words and, when there is no
// header at all, guesses the columns from the values. The page shows what was guessed and lets the
// person change it.
//
// No imports, so Node runs this file as it is in the tests (scripts/test-wrapped.mjs).

export type Cell = string | number | null
export type Table = Cell[][]
export type Dir = "out" | "in"
/** One statement line. `date` is yyyy-mm-dd; `amount` is in VND and always positive; `row` is its row in the table. */
export type Txn = { date: string; amount: number; dir: Dir; text: string; party: string; row: number }

/**
 * Column numbers, or -1. Money is either `amount` (signed, or with `dir` saying which way) or
 * `debit` and `credit`. `party` is the other side of the payment (Techcombank's "Đối tác"), matched
 * when the description names no brand.
 */
export type Columns = { header: number; date: number; text: number; amount: number; debit: number; credit: number; dir: number; party: number }
export const NO_COLUMNS: Columns = { header: -1, date: -1, text: -1, amount: -1, debit: -1, credit: -1, dir: -1, party: -1 }

type Words = { date: string[]; text: string[]; amount: string[]; debit: string[]; credit: string[]; dir: string[]; party: string[] }
export type Adapter = {
  id: string
  /** The bank's id in the data (bankById), for its logo; "" for the generic reader. */
  bank: string
  name: string
  /**
   * True while the adapter is built from public descriptions only: no real export of this bank
   * has been run through it yet. The page says so, and scripts/fixtures/wrapped/ marks its fixture.
   */
  needsRealExport: boolean
  /** Matches the bank's name in the folded lines above the header (or the file name). */
  signature: RegExp | null
  /** Header words this bank uses, folded (no accents, lower case), tried before the generic ones. */
  words: Partial<Words>
}

// ---- Folding and cells
export const fold = (s: string) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d").replace(/\s+/g, " ").trim()
/** An item that may be past the end (index access is typed as always there). */
const at = <TItem>(list: TItem[], i: number): TItem | undefined => list[i]
const str = (c: Cell | undefined) => (c == null ? "" : typeof c === "number" ? String(c) : c.trim())

// ---- CSV
/** The separator that gives the most rows with the same number of cells (comma, semicolon or tab). */
function sniff(text: string): string {
  const lines = text.split(/\r?\n/).filter((l) => l.trim()).slice(0, 60)
  let best = ",", bestScore = -1
  for (const sep of [",", ";", "\t", "|"]) {
    const counts = new Map<number, number>()
    for (const l of lines) {
      let n = 1, q = false
      for (const ch of l) { if (ch === '"') q = !q; else if (ch === sep && !q) n++ }
      if (n > 1) counts.set(n, (counts.get(n) ?? 0) + 1)
    }
    const top = Math.max(0, ...counts.values())
    const score = top * 10 + Math.max(0, ...[...counts.entries()].filter(([, v]) => v === top).map(([k]) => k)) / 100
    if (score > bestScore) { best = sep; bestScore = score }
  }
  return best
}

/** RFC 4180 CSV (quotes, doubled quotes, line breaks in quotes), with the separator sniffed. Pasted Excel cells are tab-separated. */
export function parseCsv(text: string, sep = sniff(text)): Table {
  const s = text.replace(/^\uFEFF/, "")
  const rows: Table = []
  let row: Cell[] = [], cell = "", q = false
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (q) {
      if (ch === '"') { if (s[i + 1] === '"') { cell += '"'; i++ } else q = false }
      else cell += ch
    } else if (ch === '"' && cell.trim() === "") { q = true; cell = "" }
    else if (ch === sep) { row.push(cell); cell = "" }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && s[i + 1] === "\n") i++
      row.push(cell); rows.push(row); row = []; cell = ""
    } else cell += ch
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row) }
  return rows.map((r) => r.map((c) => (typeof c === "string" ? c.trim() : c)))
}

/** Bytes of a text export → text: UTF-8 (with or without BOM), UTF-16 with a BOM, else Windows-1258 (Vietnamese Windows). */
export function decodeText(buf: ArrayBuffer | Uint8Array): string {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b)
  if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b)
  try { return new TextDecoder("utf-8", { fatal: true }).decode(b) } catch { /* not UTF-8 */ }
  try { return new TextDecoder("windows-1258").decode(b) } catch { return new TextDecoder("latin1").decode(b) }
}

// ---- Values
const AMOUNT = /^[\s+\-−(]*(?:vnd|đ|₫)?\s*\d[\d.,\s]*(?:\s*(?:vnd|vnđ|đ|d|₫))?[\s)\-−]*$/i

/**
 * "1.234.567" / "1,234,567" / "1,234,567.00" / "1.234.567,00" / "-50.000 VND" / "(50,000)" → a
 * number. VND has no decimals in practice, so one separator followed by exactly three digits is a
 * thousands separator. Anything that isn't plainly an amount (a reference number in a sentence) is null.
 */
export function parseAmount(c: Cell | undefined): number | null {
  if (typeof c === "number") return Number.isFinite(c) ? c : null
  const s = str(c)
  if (!s || !AMOUNT.test(s)) return null
  const neg = /^[\s+]*[-−(]/.test(s) || /[-−)]\s*$/.test(s)
  let d = s.replace(/[^\d.,]/g, "")
  const dots = (d.match(/\./g) ?? []).length, commas = (d.match(/,/g) ?? []).length
  if (dots && commas) {
    const dec = d.lastIndexOf(".") > d.lastIndexOf(",") ? "." : ","
    d = d.split(dec === "." ? "," : ".").join("").replace(dec, ".")
  } else if (dots || commas) {
    const sep = dots ? "." : ","
    const n = dots || commas
    const tail = d.length - d.lastIndexOf(sep) - 1
    d = n > 1 || tail === 3 ? d.split(sep).join("") : d.replace(sep, ".")
  }
  const v = Number(d)
  if (!Number.isFinite(v) || d === "") return null
  return neg ? -v : v
}

export type DateOrder = "dmy" | "mdy"
const DATE = /^(\d{1,4})[/\-.](\d{1,2})[/\-.](\d{2,4})(?!\d)/
const pad = (n: number) => String(n).padStart(2, "0")

/** "14/03/2026", "14-03-2026 10:22", "2026-03-14", an Excel day number → "2026-03-14", or null. */
export function parseDate(c: Cell | undefined, order: DateOrder = "dmy"): string | null {
  if (typeof c === "number") {
    // An Excel day number (1900 system): 1 Jan 1990 is 32874, 31 Dec 2099 is 73050.
    if (c < 32874 || c > 73050) return null
    const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(c) * 864e5)
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
  }
  const m = str(c).match(DATE)
  if (!m) return null
  const [a, b, c3] = [Number(m[1]), Number(m[2]), Number(m[3])]
  let day: number, month: number, y: number
  if (m[1].length === 4) [y, month, day] = [a, b, c3]
  else {
    y = m[3].length === 2 ? 2000 + c3 : c3
    ;[day, month] = order === "mdy" ? [b, a] : [a, b]
    if (month > 12 && day <= 12) [day, month] = [month, day]
  }
  if (month < 1 || month > 12 || day < 1 || day > 31 || y < 1990 || y > 2099) return null
  if (new Date(Date.UTC(y, month - 1, day)).getUTCDate() !== day) return null
  return `${y}-${pad(month)}-${pad(day)}`
}

/** dd/mm unless some value only makes sense as mm/dd (a second number over 12, and no first number over 12). */
export function dateOrder(values: Cell[]): DateOrder {
  let firstBig = false, secondBig = false
  for (const v of values) {
    const m = str(v).match(DATE)
    if (!m || m[1].length === 4) continue
    if (Number(m[1]) > 12) firstBig = true
    if (Number(m[2]) > 12) secondBig = true
  }
  return secondBig && !firstBig ? "mdy" : "dmy"
}

// ---- Header words
/**
 * Every bank's header words, folded, most telling first. Bilingual headers ("Ngày GD / Transaction
 * date") are split on slashes, line breaks and brackets, and each part is tried. Words of three
 * letters or fewer ("no", "co", "chi") must be a whole part; longer ones may sit inside one.
 */
export const GENERIC_WORDS: Words = {
  date: ["ngay giao dich", "ngay gd", "ngay hach toan", "ngay thuc hien", "ngay hieu luc", "transaction date", "posting date", "trans date", "value date", "effective date", "ngay", "thoi gian", "date", "time"],
  text: ["noi dung giao dich", "noi dung chi tiet", "noi dung", "mo ta giao dich", "mo ta", "dien giai", "chi tiet giao dich", "chi tiet", "transaction details", "transaction description", "description", "details", "narrative", "remarks", "remark", "particulars", "content"],
  debit: ["so tien ghi no", "ghi no", "phat sinh no", "so tien rut", "tien ra", "rut ra", "debit amount", "debit", "withdrawal", "withdrawals", "money out", "chi", "no", "dr"],
  credit: ["so tien ghi co", "ghi co", "phat sinh co", "so tien gui", "tien vao", "gui vao", "credit amount", "credit", "deposit", "deposits", "money in", "thu", "co", "cr"],
  amount: ["so tien giao dich", "so tien", "gia tri giao dich", "gia tri", "transaction amount", "amount"],
  dir: ["loai giao dich", "loai gd", "no/co", "dr/cr", "d/c", "loai", "type"],
  party: ["doi tac", "ten doi tac", "remitter", "beneficiary", "counterparty", "nguoi thu huong", "ten nguoi nhan", "don vi thu huong"],
}

const parts = (cell: string) => [fold(cell), ...cell.split(/[/\n|()[\]:]+/).map(fold).filter(Boolean)]
function hits(cell: string, word: string) {
  return parts(cell).some((p) => (word.length <= 3 ? p === word : p === word || ` ${p} `.includes(` ${word} `)))
}
/** Words that mark a balance or a running total: never the money column. */
const NOT_MONEY = ["so du", "balance", "luy ke", "tong cong", "total"]
const NOT_TEXT = ["so tham chieu", "ma giao dich", "so but toan", "reference", "ref no", "so ct", "stt", "so tai khoan"]

function mergeWords(own: Partial<Words>): Words {
  const out = {} as Words
  for (const k of Object.keys(GENERIC_WORDS) as (keyof Words)[]) out[k] = [...new Set([...(own[k] ?? []), ...GENERIC_WORDS[k]])]
  return out
}

/** Columns from one header row (its cells as text). Each column serves one role at most. */
function fromHeader(cells: string[], w: Words): Omit<Columns, "header"> {
  const used = new Set<number>()
  const find = (list: string[], skip: string[] = []) => {
    for (const word of list) for (let i = 0; i < cells.length; i++) {
      if (used.has(i) || !cells[i] || skip.some((s) => hits(cells[i], s))) continue
      if (hits(cells[i], word)) { used.add(i); return i }
    }
    return -1
  }
  const debit = find(w.debit, NOT_MONEY)
  const credit = find(w.credit, NOT_MONEY)
  const both = debit >= 0 && credit >= 0
  if (!both) { if (debit >= 0) used.delete(debit); if (credit >= 0) used.delete(credit) }
  const amount = both ? -1 : find(w.amount, NOT_MONEY)
  const date = find(w.date)
  const text = find(w.text, NOT_TEXT)
  const dir = amount >= 0 ? find(w.dir) : -1
  const party = find(w.party, ["ngan hang", "bank", "nh doi tac", "so tai khoan", "account"])
  return { date, text, amount, debit: both ? debit : -1, credit: both ? credit : -1, dir, party }
}
const complete = (c: Omit<Columns, "header">) => c.date >= 0 && c.text >= 0 && (c.amount >= 0 || (c.debit >= 0 && c.credit >= 0))

/**
 * The header row and its columns. Also tries two rows read as one, for exports whose header is two
 * lines tall with merged cells ("Số tiền" over "Nợ" | "Có").
 */
export function findHeader(table: Table, words: Words = GENERIC_WORDS): Columns | null {
  const limit = Math.min(table.length, 60)
  for (let r = 0; r < limit; r++) {
    const one = table[r].map(str)
    if (one.filter(Boolean).length < 2) continue
    const c1 = fromHeader(one, words)
    if (complete(c1)) {
      // A two-row header whose first row already names date and description but whose money
      // sits in the second row: prefer the pair when it finds debit and credit.
      const next = at(table, r + 1)?.map(str)
      if (next && c1.debit < 0) {
        const c2 = fromHeader(one.map((v, i) => [v, next[i] ?? ""].filter(Boolean).join(" / ")), words)
        if (complete(c2) && c2.debit >= 0 && !isData(table[r + 1])) return { header: r + 1, ...c2 }
      }
      return { header: r, ...c1 }
    }
    const next = at(table, r + 1)?.map(str)
    if (!next) continue
    const width = Math.max(one.length, next.length)
    const joined = Array.from({ length: width }, (_, i) => [one[i] ?? "", next[i] ?? ""].filter(Boolean).join(" / "))
    const c2 = fromHeader(joined, words)
    if (complete(c2)) return { header: r + 1, ...c2 }
  }
  return null
}
/** A row that already holds a transaction (a date and an amount), not a header line. */
const isData = (row: Cell[] | undefined) => !!row && row.some((c) => parseDate(c) !== null) && row.some((c) => { const a = parseAmount(c); return a !== null && Math.abs(a) >= 1000 })

/**
 * Columns from the values, for a table with no header words (pasted lines, an unknown export):
 * the column that reads as dates most often, the longest text, and the money. Two money columns
 * that are filled in turn (one or the other on each line) are debit and credit; a column with
 * minus signs is a signed amount. The page asks the person to check.
 */
export function guessFromValues(table: Table): Columns {
  const rows = table.filter((r) => r.filter((c) => str(c)).length >= 2)
  // A reduce, not Math.max(...rows): spreading a long statement overflows the call stack.
  const width = rows.reduce((w, r) => Math.max(w, r.length), 0)
  const n = rows.length || 1
  const share = (i: number, ok: (c: Cell | undefined) => boolean) => rows.filter((r) => ok(r[i])).length / n
  const cols = Array.from({ length: width }, (_, i) => ({
    i,
    date: share(i, (c) => parseDate(c) !== null),
    money: share(i, (c) => { const a = parseAmount(c); return a !== null && Math.abs(a) >= 1000 && parseDate(c) === null }),
    blank: share(i, (c) => !str(c)),
    neg: share(i, (c) => (parseAmount(c) ?? 0) < 0),
    len: rows.reduce((s, r) => s + (parseAmount(r[i]) === null && parseDate(r[i]) === null ? str(r[i]).length : 0), 0) / n,
  }))
  const date = at([...cols].sort((a, b) => b.date - a.date), 0)
  const text = at([...cols].filter((c) => c.i !== date?.i).sort((a, b) => b.len - a.len), 0)
  const money = cols.filter((c) => c.i !== date?.i && c.i !== text?.i && c.money + c.blank > 0.9 && c.money > 0.05)
  const header = table.findIndex((r) => isData(r)) - 1
  const out: Columns = { ...NO_COLUMNS, header: Math.max(-1, header), date: date && date.date > 0.3 ? date.i : -1, text: text?.i ?? -1 }
  // Filled in turn: on lines where one has a value the other is blank.
  for (let a = 0; a < money.length; a++) for (let b = a + 1; b < money.length; b++) {
    const x = money[a].i, y = money[b].i
    const turns = rows.filter((r) => (parseAmount(r[x]) ? 1 : 0) + (parseAmount(r[y]) ? 1 : 0) === 1).length
    const any = rows.filter((r) => parseAmount(r[x]) || parseAmount(r[y])).length
    if (any && turns / any > 0.9 && out.debit < 0) { out.debit = x; out.credit = y }
  }
  if (out.debit < 0) {
    const signed = money.find((c) => c.neg > 0) ?? money.find((c) => c.blank < 0.1)
    out.amount = (signed ?? at(money, 0))?.i ?? -1
  }
  return out
}

// ---- Adapters
// Built from public descriptions of each bank's export (where there are any), not from real files: until someone runs a
// real export through it, each one is "needs a real export" (needsRealExport), and its fixture in
// scripts/fixtures/wrapped/ says so. The header words are what these exports are described as
// printing; every adapter also knows the generic words, so a renamed column still reads.
export const ADAPTERS: Adapter[] = [
  {
    id: "vcb", bank: "vcb", name: "Vietcombank", needsRealExport: true,
    signature: /vietcombank|ngoai thuong viet nam|\bvcb\b/,
    // needs a real export. VCB Digibank's .xlsx is described (guides, not files) as a title block,
    // then "Ngày giao dịch", a reference ("Số tham chiếu" / "Số CT"), "Số tiền ghi nợ", "Số tiền ghi
    // có", "Số dư" (only once a day, so often blank) and the description, "Mô tả" or "Nội dung chi
    // tiết". The order and number format are guesses.
    words: { date: ["ngay giao dich"], text: ["mo ta", "noi dung chi tiet", "noi dung"], debit: ["so tien ghi no", "ghi no"], credit: ["so tien ghi co", "ghi co"] },
  },
  {
    id: "tcb", bank: "tcb", name: "Techcombank", needsRealExport: true,
    signature: /techcombank|ky thuong viet nam|\btcb\b/,
    // needs a real export. Two open-source importers read it the same way (an .xlsx with about 35
    // title rows, then bilingual merged-cell headers): "Ngày giao dịch / Transaction Date",
    // "Đối tác / Remitter", "NH đối tác / Remitter Bank", "Diễn giải / Details", "Số bút toán /
    // Transaction No", "Nợ / Debit", "Có / Credit", "Số dư / Balance"; dd/mm/yyyy text dates, unsigned
    // amounts with comma thousands, and "Số dư đầu kỳ" / "Tổng cộng" lines to skip.
    words: { date: ["ngay giao dich", "transaction date"], text: ["dien giai", "details"], debit: ["no", "debit"], credit: ["co", "credit"], party: ["doi tac", "remitter"] },
  },
  {
    id: "mbb", bank: "mbb", name: "MB Bank", needsRealExport: true,
    signature: /\bmb ?bank\b|quan doi|military commercial|\bmbb\b/,
    // needs a real export: no public description found. Built on the generic words, with the
    // headers most Vietnamese banks print ("Ngày giao dịch", "Số tiền ghi nợ / ghi có", "Nội dung").
    words: { date: ["ngay giao dich", "ngay gd"], text: ["noi dung", "mo ta"], debit: ["so tien ghi no", "ghi no", "phat sinh no"], credit: ["so tien ghi co", "ghi co", "phat sinh co"] },
  },
  {
    id: "acb", bank: "acb", name: "ACB", needsRealExport: true,
    signature: /\bacb\b|a chau|asia commercial/,
    // needs a real export: ACB ONE exports Excel, but no public description of its columns was
    // found. Built on the generic words, plus "Rút ra" / "Gửi vào", which ACB uses in its app.
    words: { date: ["ngay giao dich", "ngay hieu luc"], text: ["dien giai", "noi dung"], debit: ["rut ra", "ghi no"], credit: ["gui vao", "ghi co"] },
  },
  {
    id: "bidv", bank: "bidv", name: "BIDV", needsRealExport: true,
    signature: /\bbidv\b|dau tu va phat trien/,
    // needs a real export: no public description of the columns found. Built on the generic
    // words, with "Ngày hiệu lực" and "Mô tả" put first.
    words: { date: ["ngay giao dich", "ngay hach toan"], text: ["mo ta giao dich", "noi dung", "mo ta"], debit: ["so tien ghi no", "ghi no", "phat sinh no"], credit: ["so tien ghi co", "ghi co", "phat sinh co"] },
  },
]
export const GENERIC: Adapter = { id: "generic", bank: "", name: "Generic", needsRealExport: false, signature: null, words: {} }
export const adapterById = new Map([...ADAPTERS, GENERIC].map((a) => [a.id, a]))

export type Detected = {
  adapter: Adapter
  columns: Columns
  /** How the columns were found: header words, or values only (the page asks to check). */
  by: "header" | "values"
}

/** Which bank, and which columns. `fileName` helps when the export has no title block. */
export function detect(table: Table, fileName = ""): Detected {
  const head = findHeader(table)
  const top = fold([fileName, ...table.slice(0, head ? head.header + 1 : 15).flat().map(str)].join(" \n "))
  const adapter = ADAPTERS.find((a) => a.signature?.test(top)) ?? GENERIC
  const own = adapter === GENERIC ? head : findHeader(table, mergeWords(adapter.words)) ?? head
  if (own) return { adapter, columns: own, by: "header" }
  return { adapter, columns: guessFromValues(table), by: "values" }
}

export type Read = { txns: Txn[]; skipped: number; order: DateOrder }
/** Opening and closing balances and totals: lines that carry money but are not a payment. */
const FOOTER = /\b(so du dau ky|so du cuoi ky|tong cong|tong phat sinh|opening balance|closing balance|grand total)\b/

/** The transactions under the header, with the given columns. Lines without a date or an amount (totals, notes, blanks) are skipped. */
export function readRows(table: Table, c: Columns): Read {
  const body = table.slice(c.header + 1)
  const order = c.date >= 0 ? dateOrder(body.map((r) => r[c.date])) : "dmy"
  // One amount column with no minus sign anywhere and nothing saying which way is a list of
  // payments (pasted from a spending export, say): every line is money going out.
  const signed = c.amount >= 0 && body.some((r) => (parseAmount(r[c.amount]) ?? 0) < 0)
  const txns: Txn[] = []
  let skipped = 0
  body.forEach((r, k) => {
    if (!r.some((v) => str(v))) return
    const date = c.date >= 0 ? parseDate(r[c.date], order) : null
    let amount: number | null = null, dir: Dir = "out"
    // Debit and credit columns, or only one of them (the other left unpicked); else the amount column.
    const money = (i: number) => (i >= 0 ? Math.abs(parseAmount(r[i]) ?? 0) : 0)
    if ((c.debit >= 0 && c.credit >= 0) || (c.amount < 0 && (c.debit >= 0 || c.credit >= 0))) {
      const d = money(c.debit), cr = money(c.credit)
      if (d > 0) { amount = d; dir = "out" } else if (cr > 0) { amount = cr; dir = "in" }
    } else if (c.amount >= 0) {
      const a = parseAmount(r[c.amount])
      if (a) {
        amount = Math.abs(a)
        const way = c.dir >= 0 ? dirOf(r[c.dir]) : null
        dir = way ?? (a < 0 || !signed ? "out" : "in")
      }
    }
    const text = c.text >= 0 ? str(r[c.text]).replace(/\s+/g, " ") : ""
    if (!date || !amount || FOOTER.test(fold(r.map(str).join(" ")))) { skipped++; return }
    const party = c.party >= 0 ? str(r[c.party]).replace(/\s+/g, " ") : ""
    txns.push({ date, amount, dir, text, party, row: c.header + 1 + k })
  })
  return { txns, skipped, order }
}

/** "D", "Nợ", "Ghi nợ", "Debit", "-" → out; "C", "Có", "Credit", "+" → in. */
export function dirOf(c: Cell | undefined): Dir | null {
  const f = fold(str(c))
  if (f === "-" || /^(d|dr|no|ghi no|debit|chi|rut)\b/.test(f)) return "out"
  if (f === "+" || /^(c|cr|co|ghi co|credit|thu|gui)\b/.test(f)) return "in"
  return null
}

/** The table's column labels for the column picker: letter and header name, or letter and first value. */
export function columnLabels(table: Table, header: number): string[] {
  const width = Math.max(0, ...table.slice(Math.max(0, header), header + 30).map((r) => r.length))
  const h = header >= 0 ? table[header] : []
  const letter = (i: number) => (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : "") + String.fromCharCode(65 + (i % 26))
  const cut = (v: string) => (v.length > 32 ? `${v.slice(0, 31)}…` : v)
  return Array.from({ length: width }, (_, i) => {
    const name = str(at(h, i)).replace(/\s+/g, " ")
    if (name) return `${letter(i)} · ${cut(name)}`
    // No header name: show the column's first value, e.g. "C · “45.000”".
    const first = table.slice(header + 1, header + 30).map((r) => str(at(r, i))).find(Boolean)
    return first ? `${letter(i)} · “${cut(first.replace(/\s+/g, " "))}”` : letter(i)
  })
}
