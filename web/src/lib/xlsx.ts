// A small .xlsx reader for Sao kê Wrapped: the cells of one sheet as a table, nothing else (no
// formulas, no formatting beyond knowing which numbers are dates). An .xlsx is a ZIP of XML files;
// the ZIP is unpacked with the browser's own DecompressionStream and the XML read with regular
// expressions, so there is no dependency and Node runs it as it is in the tests. The page loads
// this file only when an .xlsx is dropped.
//
// Old binary .xls files (Excel 97-2003) are a different format and are not read: the page asks to
// save them as .xlsx or CSV.

type Cell = string | number | null

const td = new TextDecoder()

/** The files in a ZIP archive, by name, read lazily. */
function unzip(buf: Uint8Array): Map<string, () => Promise<Uint8Array>> {
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  // The end-of-central-directory record is in the last 64 KB (it may carry a comment).
  let eocd = -1
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break }
  if (eocd < 0) throw new Error("not a zip")
  const count = v.getUint16(eocd + 10, true)
  let p = v.getUint32(eocd + 16, true)
  const files = new Map<string, () => Promise<Uint8Array>>()
  for (let n = 0; n < count; n++) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error("bad zip directory")
    const method = v.getUint16(p + 10, true)
    const size = v.getUint32(p + 20, true)
    const nameLen = v.getUint16(p + 28, true), extraLen = v.getUint16(p + 30, true), commentLen = v.getUint16(p + 32, true)
    const local = v.getUint32(p + 42, true)
    const name = td.decode(buf.subarray(p + 46, p + 46 + nameLen))
    p += 46 + nameLen + extraLen + commentLen
    files.set(name, async () => {
      const start = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true)
      const data = buf.subarray(start, start + size)
      if (method === 0) return data
      if (method !== 8) throw new Error(`zip method ${method}`)
      const out = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw"))
      return new Uint8Array(await new Response(out).arrayBuffer())
    })
  }
  return files
}

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }
/** A character reference as its character; one past U+10FFFF (no such character) as U+FFFD. */
const char = (n: number) => (n <= 0x10ffff ? String.fromCodePoint(n) : "\ufffd")
const unxml = (s: string) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e: string) =>
  e[0] === "#" ? char(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ENT[e] ?? m)
/** The text of every <t> in a piece of XML (rich text has several runs), without phonetic guides. */
const texts = (xml: string) => [...xml.replace(/<rPh\b[\s\S]*?<\/rPh>/g, "").matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((m) => unxml(m[1])).join("")
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]

/** Built-in number formats that are dates (14–22, 45–47), plus any custom format with d, m or y outside quotes. */
function dateStyles(styles: string): Set<number> {
  const custom = new Map<number, string>()
  for (const m of styles.matchAll(/<numFmt\b[^>]*>/g)) custom.set(Number(attr(m[0], "numFmtId")), unxml(attr(m[0], "formatCode") ?? ""))
  const isDate = (id: number) => (id >= 14 && id <= 22) || (id >= 45 && id <= 47) || /[dmy]/i.test((custom.get(id) ?? "").replace(/"[^"]*"|\[[^\]]*\]/g, ""))
  const xfs = styles.match(/<cellXfs\b[\s\S]*?<\/cellXfs>/)?.[0] ?? ""
  const out = new Set<number>()
  ;[...xfs.matchAll(/<xf\b[^>]*>/g)].forEach((m, i) => { if (isDate(Number(attr(m[0], "numFmtId") ?? 0))) out.add(i) })
  return out
}

const pad = (n: number) => String(n).padStart(2, "0")
/** An Excel day number as yyyy-mm-dd (the 1900 system). */
function excelDate(n: number) {
  const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(n) * 864e5)
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
}
const colIndex = (ref: string) => [...(ref.match(/^[A-Z]+/)?.[0] ?? "A")].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1

/** One sheet's XML → rows of cells. Date-formatted numbers become yyyy-mm-dd text. */
function sheetRows(xml: string, shared: string[], dates: Set<number>): Cell[][] {
  const rows: Cell[][] = []
  for (const rm of xml.matchAll(/<row\b([^>]*)>([\s\S]*?)<\/row>|<row\b([^>]*)\/>/g)) {
    const groups = rm as (string | undefined)[]
    const r = Number(attr(groups[1] ?? groups[3] ?? "", "r") ?? rows.length + 1) - 1
    const row: Cell[] = []
    let next = 0
    for (const cm of (groups[2] ?? "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const a = cm[1], body = (cm as (string | undefined)[])[2] ?? ""
      // r is optional: a cell without one is the column after the cell before it.
      const ref = attr(a, "r")
      const i = ref ? colIndex(ref) : next
      next = i + 1
      const type = attr(a, "t") ?? "n"
      const raw = body.match(/<v\b[^>]*>([\s\S]*?)<\/v>/)?.[1]
      let val: Cell = null
      if (type === "s") val = raw == null ? null : shared[Number(raw)] ?? null
      else if (type === "inlineStr") val = texts(body)
      else if (type === "str" || type === "e") val = raw == null ? null : unxml(raw)
      else if (type === "b") val = raw === "1" ? "TRUE" : "FALSE"
      else if (raw != null) {
        const n = Number(raw)
        val = dates.has(Number(attr(a, "s") ?? 0)) && n > 0 && n < 2958466 ? excelDate(n) : n
      }
      row[i] = val
    }
    rows[r] = Array.from(row, (c: Cell | undefined) => c ?? null)
  }
  return Array.from(rows, (r: Cell[] | undefined) => r ?? [])
}

/** The sheet with the most rows (statements have one; some add a cover sheet) as a table. */
export async function readXlsx(data: ArrayBuffer | Uint8Array): Promise<Cell[][]> {
  const files = unzip(data instanceof Uint8Array ? data : new Uint8Array(data))
  const text = async (name: string) => { const f = files.get(name); return f ? td.decode(await f()) : "" }
  const shared = [...(await text("xl/sharedStrings.xml")).matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g)].map((m) => texts(m[1]))
  const dates = dateStyles(await text("xl/styles.xml"))
  const sheets = [...files.keys()].filter((n) => /^xl\/worksheets\/[^/]+\.xml$/.test(n)).sort()
  if (!sheets.length) throw new Error("no sheets")
  let best: Cell[][] = []
  for (const name of sheets) {
    const rows = sheetRows(await text(name), shared, dates)
    if (rows.filter((r) => r.length).length > best.filter((r) => r.length).length) best = rows
  }
  return best
}
