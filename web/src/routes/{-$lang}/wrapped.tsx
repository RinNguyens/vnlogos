// Sao kê Wrapped: drop in a bank statement export and see the year in logos, then take a story
// card (1080 × 1920 PNG). Everything happens in this tab: the file is read with the File API, the
// lines go through the reader (lib/statement.ts, lib/xlsx.ts for Excel), the brand matcher
// (matchBrand) and the summary (lib/wrapped.ts), and nothing about it is sent, stored or counted.
//
// Hidden for now: noindex, out of the sitemap (scripts/web-assets.mjs), no link from the site,
// until real exports from each bank have been run through it.
import { useMemo, useRef, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ClipboardPasteIcon, DownloadIcon, FileUpIcon, RotateCcwIcon, SparklesIcon } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ALERT } from "@/components/site/sponsor-steps"
import { CARD, FOCUS, NOTE, PAGE, PILL, PILL_INK, PageTop, SectionTop, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { Seg } from "@/components/logo/parts"
import { saveFile } from "@/lib/actions"
import { svgPng } from "@/lib/cutout"
import { bankById, catName, matchBrand } from "@/lib/data"
import { useLang, useT, type T, duo } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import {
  GENERIC, NO_COLUMNS, columnLabels, decodeText, detect, parseCsv, readRows,
  type Columns, type Detected, type Table,
} from "@/lib/statement"
import { fullVnd, shortVnd, summarize, type Year } from "@/lib/wrapped"
import { CARD_W, cardSvg, monthName, standaloneCard } from "@/lib/wrapped-card"
import { sampleCsv } from "@/lib/wrapped-sample"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/wrapped")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "wrapped/", noindex: true,
      title: vi ? "Sao kê Wrapped: một năm của bạn qua logo · vnlogos" : "Sao kê Wrapped: your year in logos · vnlogos",
      description: vi
        ? "Thả file sao kê ngân hàng vào và xem một năm qua logo: thương hiệu bạn trả nhiều nhất, ly cà phê, chuyến Grab, tháng tiêu nhiều nhất. File không rời khỏi trình duyệt."
        : "Drop in your bank statement export and see your year in logos: the brands you paid most, cups of coffee, Grab rides, your biggest month. The file never leaves your browser.",
    })
  },
  component: Wrapped,
})

type Loaded = { name: string; table: Table; det: Detected }
const MAX_BYTES = 25 * 1024 * 1024

function Wrapped() {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const [file, setFile] = useState<Loaded | null>(null)
  const [cols, setCols] = useState<Columns>(NO_COLUMNS)
  const [confirmed, setConfirmed] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [year, setYear] = useState<number | undefined>(undefined)
  const [amounts, setAmounts] = useState(false)
  const [over, setOver] = useState(false)
  const [paste, setPaste] = useState("")
  const picker = useRef<HTMLInputElement>(null)

  const read = useMemo(() => (file ? readRows(file.table, cols) : null), [file, cols])
  const summary = useMemo(() => (read && read.txns.length ? summarize(read.txns, matchBrand, year) : null), [read, year])

  const start = (name: string, table: Table) => {
    const det = detect(table, name)
    setFile({ name, table, det })
    setCols(det.columns)
    setYear(undefined)
    // A bank's own reader goes straight to the year; the generic one asks to check the columns first.
    setConfirmed(det.adapter.id !== GENERIC.id && readRows(table, det.columns).txns.length > 0)
    setError(null)
  }

  async function open(f: File) {
    setError(null)
    const name = f.name.toLowerCase()
    if (name.endsWith(".pdf") || f.type === "application/pdf") return setError(t(
      "This is a PDF. PDF statements can't be read yet: export Excel (.xlsx) or CSV from your bank's app or internet banking instead.",
      "Đây là file PDF. Chưa đọc được sao kê PDF: hãy xuất file Excel (.xlsx) hoặc CSV từ app hay internet banking.",
    ))
    if (name.endsWith(".xls")) return setError(t(
      "This is an old Excel file (.xls). Open it in Excel, Numbers or Google Sheets, save it as .xlsx or CSV, and drop that in.",
      "Đây là file Excel đời cũ (.xls). Mở bằng Excel, Numbers hoặc Google Sheets, lưu lại thành .xlsx hoặc CSV rồi thả vào.",
    ))
    if (f.size > MAX_BYTES) return setError(t("This file is over 25 MB. A year of statement lines is far smaller: is it the right file?", "File này hơn 25 MB. Sao kê một năm nhỏ hơn nhiều: có đúng file không?"))
    setBusy(true)
    try {
      const buf = new Uint8Array(await f.arrayBuffer())
      // .xlsx is a ZIP ("PK"): its reader loads only now.
      if (buf[0] === 0x50 && buf[1] === 0x4b) {
        const { readXlsx } = await import("@/lib/xlsx")
        start(f.name, await readXlsx(buf))
      } else start(f.name, parseCsv(decodeText(buf)))
    } catch {
      setError(t("Couldn't read this file. Is it a CSV or .xlsx statement export?", "Không đọc được file này. Có phải file sao kê CSV hoặc .xlsx không?"))
    } finally {
      setBusy(false)
    }
  }

  const reset = () => { setFile(null); setCols(NO_COLUMNS); setConfirmed(false); setError(null); setPaste(""); setYear(undefined) }
  const readPaste = () => { if (paste.trim()) start("", parseCsv(paste)) }
  const loadSample = () => start("sample", parseCsv(sampleCsv(new Date().getFullYear())))

  return (
    <main id="main" className={PAGE}>
      <PageTop id="h-wrapped" label="Sao kê Wrapped" title={t("Your year, in logos", "Một năm của bạn, qua logo")}
        lead={t(
          "Drop in your bank's statement export and see where the money went: the brands you paid most, cups of coffee, Grab rides, your biggest month. Then take a story card to share.",
          "Thả file sao kê ngân hàng vào và xem tiền đã đi đâu: thương hiệu bạn trả nhiều nhất, bao nhiêu ly cà phê, bao nhiêu chuyến Grab, tháng tiêu nhiều nhất. Rồi tải thẻ story để khoe.",
        )} />

      <section aria-labelledby="h-private" className="mt-9 rounded-[34px] bg-primary px-6 py-8 text-primary-foreground sm:px-9 sm:py-9">
        <h2 id="h-private" className="max-w-[22em] text-[clamp(26px,3.2vw,34px)] leading-[1.15] font-bold tracking-[-.9px] text-balance">
          {t("Your statement never leaves this browser.", "Sao kê của bạn không rời khỏi trình duyệt này.")}
        </h2>
        <ul className="mt-5 grid gap-x-8 gap-y-3 text-base leading-6 sm:grid-cols-3">
          <li><b>{t("No upload.", "Không tải lên.")}</b> {t("The file is read here, on your device.", "File được đọc ngay trên máy bạn.")}</li>
          <li><b>{t("No server.", "Không máy chủ.")}</b> {t("Your lines and amounts are sent nowhere, vnlogos included.", "Các dòng và số tiền không được gửi đi đâu, kể cả tới vnlogos.")}</li>
          <li><b>{t("No analytics on it.", "Không đo đếm nội dung.")}</b> {t("Nothing is saved. Close the tab and it's gone.", "Không lưu lại gì. Đóng tab là mất.")}</li>
        </ul>
        <p className="mt-5 max-w-[80ch] text-[13px] leading-[19px] opacity-70">
          {t("The page itself is counted as one visit, like every page on vnlogos. Nothing from your file is. The logos of your bank and top brands load from vnlogos.com like any image, so its server sees which logos were asked for, never your lines or amounts. ",
            "Bản thân trang được đếm là một lượt xem, như mọi trang trên vnlogos. Không gì từ file của bạn bị đếm. Logo ngân hàng và các thương hiệu đứng đầu được tải từ vnlogos.com như mọi hình ảnh, nên máy chủ thấy logo nào được tải, nhưng không bao giờ thấy các dòng hay số tiền. ")}
          <SiteLink to="privacy/" className="underline underline-offset-3">{t("Privacy", "Quyền riêng tư")}</SiteLink>
        </p>
      </section>

      {!file && (
        <section aria-label={t("Your statement", "File sao kê")} className="mt-5">
          <div className={cn(TRAY, "grid gap-2")}>
          <div
            onDragOver={(e) => { e.preventDefault(); setOver(true) }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0] as File | undefined; if (f) void open(f) }}
            className={cn(CARD, "flex min-h-[320px] flex-col items-center justify-center gap-4 px-6 py-10 text-center transition-colors", over && "bg-accent ring-2 ring-foreground ring-inset")}
          >
            <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-muted"><FileUpIcon className="size-7" /></span>
            <p className="text-[24px] font-bold tracking-[-.6px]">{t("Drop your statement here", "Thả file sao kê vào đây")}</p>
            <p className="max-w-[38em] text-[15px] leading-6 text-muted-foreground">
              {t("CSV or Excel (.xlsx), exported from your bank's app or internet banking. PDF statements can't be read yet.",
                "CSV hoặc Excel (.xlsx), xuất từ app hay internet banking của ngân hàng. Chưa đọc được sao kê PDF.")}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => picker.current?.click()} disabled={busy} className={PILL_INK}><FileUpIcon aria-hidden="true" /> {busy ? t("Reading…", "Đang đọc…") : t("Choose a file", "Chọn file")}</button>
              <button type="button" onClick={loadSample} className={PILL}><SparklesIcon aria-hidden="true" /> {t("Try a made-up year", "Thử với một năm giả lập")}</button>
            </div>
            <input ref={picker} type="file" accept=".csv,.tsv,.txt,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="sr-only" tabIndex={-1} aria-hidden="true"
              onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void open(f) }} />
            {error && <p role="alert" className={cn(ALERT, "max-w-[44em]")}>{error}</p>}
          </div>
          <details className={cn(CARD, "px-6 py-2")}>
            <summary className={cn("flex min-h-11 cursor-pointer list-none items-center rounded-full text-[15px] font-semibold [&::-webkit-details-marker]:hidden", FOCUS)}><ClipboardPasteIcon className="mr-2 size-4" />{t("Or paste the rows", "Hoặc dán các dòng")}</summary>
            <p className="mt-1 text-[13.5px] leading-5 text-muted-foreground">{t("Select the rows in Excel or Google Sheets, copy, and paste them here. The header row helps but isn't needed.", "Bôi đen các dòng trong Excel hoặc Google Sheets, chép rồi dán vào đây. Có dòng tiêu đề thì tốt, không có cũng được.")}</p>
            <Textarea value={paste} onChange={(e) => setPaste(e.target.value)} rows={6} className="mt-3 font-mono text-[12.5px]" aria-label={t("Pasted statement rows", "Các dòng sao kê đã dán")}
              placeholder={"14/03/2026\tPOS GS25 NGUYEN TRAI HCM\t45.000"} />
            <button type="button" className={cn(PILL, "mt-3 mb-3")} disabled={!paste.trim()} onClick={readPaste}>{t("Read these rows", "Đọc các dòng này")}</button>
          </details>
          </div>
          <p className={cn(NOTE, "mt-3.5 max-w-[80ch] px-3")}>
            {t("Made for Vietcombank, Techcombank, MB, ACB and BIDV exports, and reads most other banks too: you check the columns. Transfers to people and cash withdrawals have no logo, so they show up as not matched.",
              "Làm cho file của Vietcombank, Techcombank, MB, ACB và BIDV, và đọc được phần lớn ngân hàng khác: bạn kiểm tra lại các cột. Chuyển khoản cho người và rút tiền mặt không có logo, nên sẽ hiện là chưa khớp.")}
          </p>
        </section>
      )}

      {file && read && (
        <>
          <ColumnsPanel t={t} file={file} cols={cols} setCols={setCols} read={read} confirmed={confirmed} vi={vi}
            onConfirm={() => setConfirmed(true)} onReset={reset} />
          {confirmed && summary && <YearView t={t} lang={duo(lang)} y={summary} setYear={setYear} amounts={amounts} setAmounts={setAmounts} sample={file.name === "sample"} />}
        </>
      )}
    </main>
  )
}

// ---- Columns: what was found, and the person's check
function ColumnsPanel({ t, file, cols, setCols, read, confirmed, vi, onConfirm, onReset }: {
  t: T; file: Loaded; cols: Columns; setCols: (c: Columns) => void; read: ReturnType<typeof readRows>; confirmed: boolean; vi: boolean
  onConfirm: () => void; onReset: () => void
}) {
  const { adapter, by } = file.det
  const bank = adapter.bank ? bankById.get(adapter.bank) : undefined
  const labels = useMemo(() => columnLabels(file.table, cols.header), [file.table, cols.header])
  const split = cols.debit >= 0 || cols.credit >= 0 || cols.amount < 0
  const set = (k: keyof Columns, v: number) => setCols({ ...cols, [k]: v })
  const setSplit = (two: boolean) => setCols(two
    ? { ...cols, amount: -1, dir: -1, debit: cols.debit >= 0 ? cols.debit : cols.amount, credit: cols.credit }
    : { ...cols, debit: -1, credit: -1, amount: cols.amount >= 0 ? cols.amount : cols.debit })
  const none = read.txns.length === 0
  return (
    <section aria-labelledby="h-cols" className={cn(TRAY, "mt-5")}>
      <details open={!confirmed || none} className={cn(CARD, "group")}>
        <summary className={cn("flex cursor-pointer list-none flex-wrap items-center gap-3 rounded-[27px] py-4 pr-4 pl-6 [&::-webkit-details-marker]:hidden", FOCUS)}>
          {bank?.logos.color
            ? <span className="grid h-11 w-20 flex-none place-items-center rounded-[14px] bg-white px-2 ring-1 ring-border"><img src={`/logos/${bank.logos.color.file}`} alt="" className="max-h-[70%] max-w-full" /></span>
            : null}
          <span className="min-w-0 flex-1 max-sm:order-last max-sm:basis-full">
            <h2 id="h-cols" className="text-[18px] font-bold tracking-[-.3px]">
              {file.name === "sample" ? t("A made-up year", "Một năm giả lập")
                : bank ? t(`Read as a ${adapter.name} export`, `Đọc theo mẫu ${adapter.name}`)
                : t("Check the columns", "Kiểm tra các cột")}
            </h2>
            <span className="block text-[13px] text-muted-foreground">
              {t(`${read.txns.length.toLocaleString("en-US")} lines read, ${read.skipped} skipped (totals, notes, blank lines).`,
                `Đọc được ${read.txns.length.toLocaleString("vi-VN")} dòng, bỏ qua ${read.skipped} (dòng tổng, ghi chú, dòng trống).`)}
              {confirmed && !none && <> {t("Columns look wrong? Open this.", "Cột sai? Mở ra xem.")}</>}
            </span>
          </span>
          <button type="button" className={cn(PILL, "max-sm:ml-auto")} onClick={(e) => { e.preventDefault(); onReset() }}><RotateCcwIcon aria-hidden="true" /> {t("Another file", "File khác")}</button>
        </summary>
        <div className="px-6 pt-2 pb-6">
          {adapter.needsRealExport && file.name !== "sample" && (
            <p className="mb-4 rounded-[14px] bg-well px-4 py-3 text-[13.5px] leading-5">
              {t(`This ${adapter.name} reader hasn't been checked on a real export yet. If the numbers look off, fix the columns here.`,
                `Bộ đọc ${adapter.name} chưa được thử trên file thật. Nếu số liệu trông sai, hãy chỉnh cột ở đây.`)}
            </p>
          )}
          {by === "values" && (
            <p className="mb-4 rounded-[14px] bg-well px-4 py-3 text-[13.5px] leading-5">
              {t("There was no header row, so the columns are a guess from the values. Check them.", "Không có dòng tiêu đề, nên các cột được đoán từ giá trị. Hãy kiểm tra lại.")}
            </p>
          )}
          <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            <Pick label={t("Date", "Ngày")} value={cols.date} labels={labels} onChange={(v) => set("date", v)} t={t} />
            <Pick label={t("Description", "Nội dung")} value={cols.text} labels={labels} onChange={(v) => set("text", v)} t={t} />
            <Pick label={t("Other side (optional)", "Đối tác (không bắt buộc)")} value={cols.party} labels={labels} onChange={(v) => set("party", v)} t={t} optional />
            <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
              <span className="text-[13.5px] font-semibold">{t("Money", "Số tiền")}</span>
              <Seg<"two" | "one"> label={t("Money columns", "Cột số tiền")} value={split ? "two" : "one"} onChange={(v) => setSplit(v === "two")}
                options={[["two", t("Debit and credit columns", "Cột ghi nợ và ghi có")], ["one", t("One amount column", "Một cột số tiền")]]} />
            </div>
            {split ? (
              <>
                <Pick label={t("Debit (money out)", "Ghi nợ (tiền ra)")} value={cols.debit} labels={labels} onChange={(v) => set("debit", v)} t={t} />
                <Pick label={t("Credit (money in)", "Ghi có (tiền vào)")} value={cols.credit} labels={labels} onChange={(v) => set("credit", v)} t={t} />
              </>
            ) : (
              <>
                <Pick label={t("Amount (minus is money out)", "Số tiền (âm là tiền ra)")} value={cols.amount} labels={labels} onChange={(v) => set("amount", v)} t={t} />
                <Pick label={t("Debit/credit marker (optional)", "Cột Nợ/Có (không bắt buộc)")} value={cols.dir} labels={labels} onChange={(v) => set("dir", v)} t={t} optional />
              </>
            )}
            <label className="flex flex-col gap-1.5">
              <span className="text-[13.5px] font-semibold">{t("Header row", "Dòng tiêu đề")}</span>
              <select value={cols.header} onChange={(e) => set("header", Number(e.target.value))} className={SELECT}>
                <option value={-1}>{t("None: data from the first row", "Không có: dữ liệu từ dòng đầu")}</option>
                {file.table.slice(0, 60).map((r, i) => <option key={i} value={i}>{t(`Row ${i + 1}`, `Dòng ${i + 1}`)}: {r.filter((c) => c !== null && c !== "").join(" · ").slice(0, 60)}</option>)}
              </select>
            </label>
          </div>

          <div className="mt-5 overflow-x-auto rounded-[19px] bg-well p-2">
            <table className="w-full text-left text-[13px]">
              <caption className="sr-only">{t("The first lines as read", "Các dòng đầu, như đã đọc")}</caption>
              <thead className="text-muted-foreground">
                <tr><th className="px-3 py-2 font-semibold">{t("Date", "Ngày")}</th><th className="px-3 py-2 font-semibold">{t("Description", "Nội dung")}</th><th className="px-3 py-2 text-right font-semibold">{t("Out", "Ra")}</th><th className="px-3 py-2 text-right font-semibold">{t("In", "Vào")}</th></tr>
              </thead>
              <tbody>
                {read.txns.slice(0, 6).map((x) => (
                  <tr key={x.row}>
                    <td className="px-3 py-1.5 whitespace-nowrap tabular-nums">{x.date}</td>
                    <td className="max-w-[420px] truncate px-3 py-1.5">{x.text || x.party}</td>
                    <td className="px-3 py-1.5 text-right whitespace-nowrap tabular-nums">{x.dir === "out" ? fullVnd(x.amount, vi) : ""}</td>
                    <td className="px-3 py-1.5 text-right whitespace-nowrap tabular-nums">{x.dir === "in" ? fullVnd(x.amount, vi) : ""}</td>
                  </tr>
                ))}
                {!read.txns.length && <tr><td colSpan={4} className="px-3 py-4 text-muted-foreground">{t("No lines with a date and an amount in these columns. Pick the columns above.", "Không có dòng nào có ngày và số tiền ở các cột này. Hãy chọn cột ở trên.")}</td></tr>}
              </tbody>
            </table>
          </div>
          {!confirmed && <button type="button" className={cn(PILL_INK, "mt-5")} disabled={none} onClick={onConfirm}>{t("Looks right: show my year", "Đúng rồi: xem năm của tôi")}</button>}
        </div>
      </details>
    </section>
  )
}

const SELECT = cn("h-11 w-full min-w-0 rounded-[14px] border-r-[10px] border-transparent bg-muted px-3 text-[14px] font-medium", FOCUS)
function Pick({ label, value, labels, onChange, t, optional }: { label: string; value: number; labels: string[]; onChange: (v: number) => void; t: T; optional?: boolean }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[13.5px] font-semibold">{label}</span>
      <select value={value} onChange={(e) => onChange(Number(e.target.value))} className={SELECT}>
        <option value={-1} disabled={!optional}>{optional ? t("None", "Không có") : t("Pick a column", "Chọn cột")}</option>
        {labels.map((l, i) => <option key={i} value={i}>{l}</option>)}
      </select>
    </label>
  )
}

// ---- The year
function YearView({ t, lang, y, setYear, amounts, setAmounts, sample }: {
  t: T; lang: "en" | "vi"; y: Year; setYear: (n: number) => void; amounts: boolean; setAmounts: (v: boolean) => void; sample: boolean
}) {
  const vi = lang === "vi"
  const num = (n: number) => n.toLocaleString(vi ? "vi-VN" : "en-US")
  const top = y.brands.slice(0, 10)
  const maxCat = y.categories[0]?.total || 1
  const maxMonth = Math.max(1, ...y.months)
  const preview = useMemo(() => cardSvg(y, { vi, amounts }), [y, vi, amounts])
  const [saving, setSaving] = useState(false)
  const savePng = () => {
    setSaving(true)
    standaloneCard(y, { vi, amounts }).then((s) => svgPng({ text: s }, CARD_W)).then((b) => saveFile(b, `sao-ke-wrapped-${y.year}.png`))
      .catch(() => { /* the preview still shows */ }).finally(() => setSaving(false))
  }
  const share = y.count ? Math.round((y.matched / y.count) * 100) : 0

  return (
    <>
      <section aria-labelledby="h-year" className="pt-[88px] max-md:pt-14">
        <div className="flex flex-wrap items-end gap-4">
          <h2 id="h-year" className="text-[clamp(40px,7vw,88px)] leading-none font-bold tracking-[-.04em] tabular-nums">{y.year}</h2>
          {y.years.length > 1 && <Seg<number> mono label={t("Year", "Năm")} value={y.year} onChange={setYear} options={y.years.map((n) => [n, String(n)])} />}
          {sample && <span className="rounded-full bg-muted px-3.5 py-1.5 text-[13px] font-semibold text-muted-foreground">{t("Made-up data", "Dữ liệu giả lập")}</span>}
        </div>
        <dl className={cn(TRAY, "mt-[26px] grid grid-cols-2 gap-2 sm:grid-cols-3")}>
          <Stat label={t("payments out", "lần chi tiền")} value={num(y.count)} />
          <Stat label={t("spent in all", "tổng đã chi")} value={shortVnd(y.spent, vi)} hint={fullVnd(y.spent, vi)} />
          <Stat label={t("matched a brand", "khớp thương hiệu")} value={`${share}%`} hint={t(`${num(y.matched)} payments`, `${num(y.matched)} lần`)} />
          <Stat label={t("cups of coffee & tea", "ly cà phê & trà")} value={num(y.cups)} />
          <Stat label={t("Grab rides", "chuyến Grab")} value={num(y.grabRides)} />
          <Stat label={t("biggest month", "tháng chi nhiều nhất")} value={monthName(y.biggestMonth, vi)} hint={shortVnd(y.months[y.biggestMonth], vi)} />
        </dl>
      </section>

      <section aria-labelledby="h-top">
        <SectionTop id="h-top" title={t("Your top 10 brands", "10 thương hiệu của bạn")} lead={t("By money spent.", "Theo số tiền đã chi.")} />
        {top.length ? (
          <ol className={cn(TRAY, "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5")}>
            {top.map((b, i) => (
              <li key={b.key.id} className={cn(CARD, "flex min-w-0 flex-col gap-2.5 p-4")}>
                <SiteLink to={`logo/${b.key.id}/`} className="relative block">
                  <img src={`/thumbs/brands/${b.key.id}.png`} alt={b.key.name} width={128} height={128} className="aspect-square w-full rounded-[22%] shadow-[0_0_0_1px_var(--border)]" style={{ background: b.key.background }} />
                  <span className="absolute top-1.5 left-1.5 rounded-full bg-background/90 px-2 py-0.5 text-[12px] font-semibold tabular-nums">#{i + 1}</span>
                </SiteLink>
                <span className="truncate text-[14.5px] font-semibold">{b.key.name}</span>
                <span className="-mt-2 text-[12.5px] text-muted-foreground tabular-nums">{t(`${num(b.count)} ${b.count === 1 ? "time" : "times"}`, `${num(b.count)} lần`)} · {shortVnd(b.total, vi)}</span>
              </li>
            ))}
          </ol>
        ) : <p className="text-muted-foreground">{t("No line matched a brand this year.", "Năm nay chưa dòng nào khớp thương hiệu.")}</p>}
      </section>

      <section aria-labelledby="h-cat" className={cn(TRAY, "mt-[88px] grid gap-2 max-md:mt-14 lg:grid-cols-2")}>
        <div className={cn(CARD, "min-w-0 p-6 sm:p-7")}>
          <h2 id="h-cat" className="text-[22px] font-bold tracking-[-.5px]">{t("Spent per category", "Chi theo nhóm")}</h2>
          <ul className="mt-5 grid gap-2.5">
            {y.categories.map((c) => (
              <li key={c.key} className="grid grid-cols-[minmax(0,10em)_minmax(40px,1fr)_auto] items-center gap-3 text-[13.5px]">
                <span className="truncate">{catName(lang, c.key)}</span>
                <span className="h-2.5 rounded-full bg-muted"><span className="block h-full rounded-full bg-foreground" style={{ width: `${Math.max(2, (c.total / maxCat) * 100)}%` }} /></span>
                <span className="text-[13px] text-muted-foreground tabular-nums">{shortVnd(c.total, vi)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(CARD, "min-w-0 p-6 sm:p-7")}>
          <h2 className="text-[22px] font-bold tracking-[-.5px]">{t("Month by month", "Theo tháng")}</h2>
          <div className="mt-5 flex h-[220px] items-end gap-1.5" role="img" aria-label={t(`Money out per month; the most in ${monthName(y.biggestMonth, false)}`, `Tiền chi mỗi tháng; nhiều nhất ${monthName(y.biggestMonth, true)}`)}>
            {y.months.map((m, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className={cn("w-full rounded-t-md", i === y.biggestMonth ? "bg-foreground" : "bg-muted-foreground/35")} style={{ height: `${Math.max(1.5, (m / maxMonth) * 100)}%` }} />
                <span className="text-[12px] text-muted-foreground tabular-nums">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="h-un">
        <SectionTop id="h-un" className="pb-0 max-md:pb-0" title={t(`${num(y.unmatched.count)} payments didn't match a brand`, `${num(y.unmatched.count)} lần chi chưa khớp thương hiệu`)} lead={<>
          {t(`${fullVnd(y.unmatched.total, vi)} in all. Transfers to people, cash and bills have no logo. A shop that should have one? `,
            `Tổng ${fullVnd(y.unmatched.total, vi)}. Chuyển khoản cho người, rút tiền mặt và hoá đơn không có logo. Có cửa hàng đáng có logo? `)}
          <SiteLink to="request/" className="underline underline-offset-3">{t("Ask for it", "Yêu cầu thêm")}</SiteLink>.
        </>} />
        {y.unmatched.top.length > 0 && (
          <div className={cn(TRAY, "mt-[26px]")}><details className={CARD}>
            <summary className={cn("flex min-h-[52px] cursor-pointer items-center rounded-[27px] px-6 text-[15px] font-semibold", FOCUS)}>{t("The most common ones (only you see this)", "Các dòng hay gặp nhất (chỉ bạn thấy)")}</summary>
            <ul className="px-2 pb-2">
              {y.unmatched.top.map((l) => (
                <li key={l.key} className="flex items-center gap-3 rounded-[14px] px-4 py-2.5 text-[13px] odd:bg-well">
                  <span className="min-w-0 flex-1 truncate font-mono">{l.example}</span>
                  <span className="text-muted-foreground tabular-nums">{t(`${num(l.count)}×`, `${num(l.count)} lần`)} · {shortVnd(l.total, vi)}</span>
                </li>
              ))}
            </ul>
          </details></div>
        )}
      </section>

      <section aria-labelledby="h-card" className={cn(TRAY, "mt-[88px] grid items-stretch gap-2 max-md:mt-14 md:grid-cols-[minmax(0,376px)_1fr]")}>
        <div className="overflow-hidden rounded-[27px] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: preview }} />
        <div className={cn(CARD, "flex flex-col items-start justify-center p-6 sm:p-10")}>
          <h2 id="h-card" className="text-[clamp(26px,3.2vw,34px)] leading-[1.15] font-bold tracking-[-.9px]">{t("Your story card", "Thẻ story của bạn")}</h2>
          <p className="mt-2.5 max-w-[40em] text-base leading-[26px] text-muted-foreground">
            {t("1080 × 1920, the size of an Instagram, Facebook or Zalo story. It is drawn here and saved from here, like everything else on this page.",
              "1080 × 1920, đúng cỡ story Instagram, Facebook, Zalo. Thẻ được vẽ và lưu ngay tại đây, như mọi thứ khác trên trang này.")}
          </p>
          <label className="mt-5 flex min-h-11 items-center gap-3 text-[15px] font-semibold">
            <Switch checked={amounts} onCheckedChange={setAmounts} />
            {t("Show amounts on the card", "Hiện số tiền trên thẻ")}
          </label>
          <p className="ml-[44px] text-[13px] text-muted-foreground">{t("Off by default: the card shows how often, not how much.", "Mặc định tắt: thẻ chỉ hiện bao nhiêu lần, không hiện bao nhiêu tiền.")}</p>
          <button type="button" className={cn(PILL_INK, "mt-6")} onClick={savePng} disabled={saving}><DownloadIcon aria-hidden="true" /> {saving ? t("Drawing…", "Đang vẽ…") : t("Download PNG", "Tải PNG")}</button>
          <p className="mt-6 max-w-[46em] text-[13px] text-muted-foreground">
            {t(<>Brand names and logos belong to their owners. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Trademark notes</SiteLink>.</>,
              <>Tên và logo thương hiệu thuộc về chủ sở hữu. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Ghi chú về nhãn hiệu</SiteLink>.</>)}
          </p>
        </div>
      </section>
    </>
  )
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className={cn(CARD, "flex flex-col gap-1.5 px-5 py-6 sm:px-6")}>
      <dt className="order-2 text-[13px] text-muted-foreground">{label}</dt>
      <dd className="order-1 text-[clamp(24px,2.6vw,32px)] leading-none font-bold tracking-tight tabular-nums">{value}</dd>
      {hint && <dd className="order-3 text-[13px] text-muted-foreground tabular-nums">{hint}</dd>}
    </div>
  )
}
