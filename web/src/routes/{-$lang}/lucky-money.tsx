// Lì xì QR (/lucky-money/): a Tết card with a bank-transfer VietQR inside, for Tết Đinh Mùi. Anyone puts
// their own account on it so family and friends can send lì xì by transfer, or prints it small for
// an envelope. Two outputs: a 9:16 phone card (PNG, for Zalo or Messenger) and a 70 × 140 mm insert
// for a standard 8 × 16 cm envelope (PNG, or print one or six on A4). Nothing typed leaves the page:
// the inputs stay in this browser (localStorage), as on /qr/. The card is lib/lixi.ts.
import { useEffect, useMemo, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { DownloadIcon, PrinterIcon, ShieldCheckIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { BankPicker } from "@/components/site/bank-picker"
import { SiteLink } from "@/components/site/site-link"
import { FRAME, SEC, Seg } from "@/components/logo/parts"
import { count, fileText, saveFile } from "@/lib/actions"
import { svgPng } from "@/lib/cutout"
import { bankById } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { dataUri } from "@/lib/strip"
import { tintIcon } from "@/lib/stand"
import { AMOUNTS, DEFAULT_LIXI, GOLD, GREETINGS, LIXI_PAPERS, SIZES, dong, lixiSvg, type LixiArt, type LixiFormat, type LixiOpts, type LixiPaper, type Measure } from "@/lib/lixi"
import { NOTE_MAX, accountOk, cleanAccount, vietqr } from "@/lib/vietqr"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/lucky-money")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "lucky-money/",
      title: t("Lì xì QR: a Tết card with a bank-transfer QR · vnlogos", "Thiệp lì xì có mã QR chuyển khoản, Tết Đinh Mùi 2027 · vnlogos"),
      description: t("Make a red and gold Tết lì xì card with a VietQR transfer code for your own bank account: a 9:16 picture for Zalo or Messenger, or a 7 × 14 cm insert to print for an 8 × 16 cm envelope. Free, and nothing you type leaves the page.", "Tạo thiệp lì xì đỏ vàng có mã VietQR chuyển khoản vào tài khoản của bạn: ảnh 9:16 gửi qua Zalo, Messenger, hoặc tấm 7 × 14 cm in bỏ vào bao lì xì 8 × 16 cm. Miễn phí, không gửi dữ liệu đi đâu."),
    })
  },
  component: LixiCard,
})

const KEY = "vnlogos-li-xi-v1"
/** Shown before a real account is typed; the card says SAMPLE across the code. */
const SAMPLE = { account: "0123456789", holder: "NGUYEN VAN A" }
const TET_ICONS = lines.filter((l) => l.province === "tet-dinh-mui").map((l) => l.id)

let ctx: CanvasRenderingContext2D | null = null
const measure: Measure = (text, size, weight) => {
  if (typeof document === "undefined") return text.length * size * 0.56
  ctx ??= document.createElement("canvas").getContext("2d")
  if (!ctx) return text.length * size * 0.56
  ctx.font = `${weight} ${size}px system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
  return ctx.measureText(text).width
}

function load(): LixiOpts {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<LixiOpts> | null
    if (saved && typeof saved === "object") return { ...DEFAULT_LIXI, ...saved, bank: bankById.has(saved.bank ?? "") ? saved.bank! : DEFAULT_LIXI.bank }
  } catch { /* private mode or old data */ }
  return DEFAULT_LIXI
}

function LixiCard() {
  const t = useT()
  const [o, setO] = useState<LixiOpts>(DEFAULT_LIXI)
  const [ready, setReady] = useState(false)
  const [format, setFormat] = useState<LixiFormat>("phone")
  const [paper, setPaper] = useState<LixiPaper>("a4x6")
  const [art, setArt] = useState<LixiArt | null>(null)
  const set = <TKey extends keyof LixiOpts>(k: TKey, v: LixiOpts[TKey]) => setO((prev) => ({ ...prev, [k]: v }))

  useEffect(() => { setO(load()); setReady(true) }, [])
  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(KEY, JSON.stringify(o)) } catch { /* not kept, still works */ }
  }, [o, ready])

  // The pictures: the bank's logo and the 16 Tết line icons in gold. Site files only.
  const bank = bankById.get(o.bank)!
  useEffect(() => {
    let live = true
    const file = bank.logos.color!
    Promise.all([
      dataUri(`/logos/${file.file}`).then((uri) => ({ uri, ratio: file.width / file.height })).catch(() => null),
      Promise.all(TET_ICONS.map((id) => fileText(`/logos/lines/${id}.svg`).then((s) => tintIcon(s, GOLD)).catch(() => ""))),
    ]).then(([logo, icons]) => {
      if (live) setArt({ bankName: bank.name, logo, icons: icons.filter(Boolean) })
    })
    return () => { live = false }
  }, [bank])

  const real = accountOk(o.account)
  const shown: LixiOpts = real ? o : { ...o, account: SAMPLE.account, holder: o.holder || SAMPLE.holder }
  const qr = vietqr({ bank: o.bank, account: shown.account, amount: o.amount, note: o.note }) ?? ""
  const sample = t("SAMPLE · type your account", "MẪU · nhập số tài khoản")
  const svg = useMemo(() => (art ? lixiSvg(format, shown, art, qr, { sample }, measure, !real) : ""), [art, format, JSON.stringify(shown), qr, real, sample])
  const { w: W, h: H } = SIZES[format]

  const name = `li-xi-${o.bank}-${cleanAccount(o.account).slice(-4) || "card"}-${format === "phone" ? "9x16" : "7x14cm"}`
  const savePng = () => svgPng({ text: svg }, format === "phone" ? W : W * 2).then((b) => saveFile(b, `${name}.png`, ["download", "li-xi"])).catch(() => { /* the SVG still works */ })
  const saveSvg = () => saveFile(new Blob([svg], { type: "image/svg+xml" }), `${name}.svg`, ["download", "li-xi"])
  const print = () => { printInsert(lixiSvg("insert", shown, art!, qr, { sample }, measure, false), paper); count("download", "li-xi-print") }
  const chip = "h-8 rounded-lg border px-2.5 text-[13px] transition-colors hover:border-foreground/40 aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"

  return (
    <main id="main" className={FRAME}>
      <section aria-labelledby="h-lixi" className="px-5 pt-14 pb-10 sm:px-8 lg:px-12">
        <span className="eyebrow">{t("Tết Đinh Mùi · 6 February 2027", "Tết Đinh Mùi · 6/2/2027")}</span>
        <h1 id="h-lixi" className="mt-3 max-w-[16em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
          {t("A lì xì card with a transfer QR", "Thiệp lì xì có mã QR chuyển khoản")}
        </h1>
        <p className="mt-4 max-w-[38em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
          {t(
            "Lì xì goes by bank transfer now. Put your own account on a red and gold card framed with the Tết line icons, then send it to family and friends on Zalo or Messenger, or print it small to slip into an envelope. Any banking app scans it.",
            "Giờ lì xì cũng chuyển khoản. Đưa tài khoản của bạn lên tấm thiệp đỏ vàng viền line icon Tết, rồi gửi cho người thân, bạn bè qua Zalo, Messenger, hoặc in nhỏ bỏ vào bao lì xì. App ngân hàng nào cũng quét được.",
          )}
        </p>
      </section>

      <section aria-label={t("Card maker", "Trình tạo thiệp")} className="grid gap-3.5 border-t px-4 py-8 sm:px-8 2xl:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* Preview and downloads */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card lg:sticky lg:top-[76px] lg:self-start">
          <div className="flex flex-wrap items-center gap-2 border-b px-4 py-3">
            <Seg<LixiFormat> label={t("Size", "Cỡ")} value={format} onChange={setFormat}
              options={[["phone", t("Phone 9:16", "Điện thoại 9:16")], ["insert", t("Envelope 7 × 14 cm", "Bao lì xì 7 × 14 cm")]]} />
          </div>
          <div className="lg-canvas relative flex items-center justify-center p-6 sm:p-8" data-bg="grid">
            <div className={cn("w-full overflow-hidden rounded-[10px] shadow-[0_18px_40px_-18px_rgba(0,0,0,.45)] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full", format === "phone" ? "max-w-[320px]" : "max-w-[260px]")}
              style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label={t(`Lì xì card for ${bank.name}`, `Thiệp lì xì ${bank.name}`)}
              dangerouslySetInnerHTML={{ __html: svg }} />
          </div>
          <div className="grid gap-2.5 border-t px-4 py-3">
            {!real && <p className="text-[13px] text-muted-foreground">{t("Type your account number to download or print.", "Nhập số tài khoản để tải hoặc in.")}</p>}
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" className="h-[34px] gap-[7px] px-3 text-[13px]" disabled={!real || !svg} onClick={savePng}><DownloadIcon className="size-[15px]" /> PNG</Button>
              <Button variant="outline" className="h-[34px] gap-[7px] px-3 text-[13px]" disabled={!real || !svg} onClick={saveSvg}><DownloadIcon className="size-[15px]" /> SVG</Button>
              {format === "insert" && (
                <span className="flex flex-wrap items-center gap-2 sm:ml-auto">
                  <Seg<LixiPaper> label={t("Paper", "Khổ giấy")} value={paper} onChange={setPaper} options={[["one", t("One card", "1 tấm")], ["a4x6", t("6 on A4", "6 tấm A4")]]} />
                  <Button className="h-[34px] gap-[7px] px-3 text-[13px]" disabled={!real || !svg} onClick={print}><PrinterIcon className="size-[15px]" /> {t("Print", "In")}</Button>
                </span>
              )}
            </div>
            {format === "insert" && (
              <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                {t("7 × 14 cm fits the common 8 × 16 cm envelope, and the bigger 8.5 × 17 and 9 × 17 cm ones. Six fit on A4: print at 100%, then cut on the dashed lines.",
                  "Tấm 7 × 14 cm vừa bao lì xì phổ biến 8 × 16 cm, và cả bao lớn 8,5 × 17, 9 × 17 cm. Một tờ A4 in được 6 tấm: in đúng 100%, rồi cắt theo đường nét đứt.")}
              </p>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex min-w-0 flex-col gap-3">
          <Panel title={t("Bank", "Ngân hàng")}>
            <BankPicker value={o.bank} onChange={(id) => set("bank", id)} />
          </Panel>
          <Panel title={t("Account the lì xì goes to", "Tài khoản nhận lì xì")}>
            <div className="grid gap-2.5">
              <Field id="lx-account" label={t("Account number", "Số tài khoản")}
                hint={o.account && !real ? t("4 to 19 letters or digits.", "Từ 4 đến 19 chữ số hoặc chữ cái.") : undefined}>
                <Input id="lx-account" inputMode="numeric" autoComplete="off" value={o.account} maxLength={24} onChange={(e) => set("account", e.target.value)}
                  placeholder="0123456789" aria-invalid={Boolean(o.account) && !real} className="h-10 font-mono text-[16px] tracking-wide" />
              </Field>
              <Field id="lx-holder" label={t("Account holder, as the bank shows it", "Tên chủ tài khoản, như ngân hàng hiện")}>
                <Input id="lx-holder" autoComplete="off" value={o.holder} maxLength={50} onChange={(e) => set("holder", e.target.value)} placeholder="NGUYEN VAN A" className="h-10 text-[16px] uppercase" />
              </Field>
            </div>
          </Panel>
          <Panel title={t("On the card", "Trên thiệp")}>
            <div className="grid gap-3">
              <Field id="lx-greeting" label={t("Wish", "Lời chúc")}>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("Tết wishes", "Lời chúc Tết")}>
                  {GREETINGS.map((g) => (
                    <button key={g} type="button" lang="vi" aria-pressed={o.greeting === g} onClick={() => set("greeting", g)} className={chip}>{g}</button>
                  ))}
                </div>
                <Input id="lx-greeting" value={o.greeting} maxLength={48} onChange={(e) => set("greeting", e.target.value)} placeholder={GREETINGS[0]} className="h-10 text-[16px]" />
              </Field>
              <Field id="lx-amount" label={t("Fixed amount, đồng (optional)", "Số tiền cố định, đồng (không bắt buộc)")}>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("Quick amounts", "Chọn nhanh số tiền")}>
                  <button type="button" aria-pressed={!o.amount} onClick={() => set("amount", 0)} className={chip}>{t("Sender types it", "Người gửi tự nhập")}</button>
                  {AMOUNTS.map((a) => (
                    <button key={a} type="button" aria-pressed={o.amount === a} onClick={() => set("amount", a)} className={cn(chip, "font-mono tabular-nums")}>{dong(a)}</button>
                  ))}
                </div>
                <Input id="lx-amount" inputMode="numeric" value={o.amount ? o.amount.toLocaleString("vi-VN") : ""} onChange={(e) => set("amount", Math.min(999_999_999, Number(e.target.value.replace(/\D/g, "")) || 0))}
                  placeholder={t("Or type an amount", "Hoặc nhập số khác")} className="h-10 font-mono text-[16px]" />
              </Field>
              <Field id="lx-note" label={t("Transfer note", "Nội dung chuyển khoản")}>
                <Input id="lx-note" value={o.note} maxLength={NOTE_MAX + 10} onChange={(e) => set("note", e.target.value)} placeholder="Li xi Tet" className="h-10 text-[16px]" />
              </Field>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <Field id="lx-to" label={t("To (optional)", "Gửi (không bắt buộc)")}>
                  <Input id="lx-to" value={o.to} maxLength={40} onChange={(e) => set("to", e.target.value)} placeholder={t("e.g. Ông bà nội", "vd. Ông bà nội")} className="h-10 text-[16px]" />
                </Field>
                <Field id="lx-from" label={t("From (optional)", "Từ (không bắt buộc)")}>
                  <Input id="lx-from" value={o.from} maxLength={40} onChange={(e) => set("from", e.target.value)} placeholder={t("e.g. Bé Na", "vd. Bé Na")} className="h-10 text-[16px]" />
                </Field>
              </div>
              <Row label="vnlogos.com">
                <label className="inline-flex items-center gap-2 text-[13px] text-muted-foreground">
                  <Switch id="lx-credit" checked={o.credit} onCheckedChange={(v) => set("credit", v)} />
                  {t("Small credit in the corner", "Ghi nhỏ ở góc")}
                </label>
              </Row>
            </div>
          </Panel>
          <p className="flex gap-2 px-1 text-[13px] leading-relaxed text-muted-foreground">
            <ShieldCheckIcon className="mt-0.5 size-4 flex-none" aria-hidden="true" />
            {t("Nothing you type leaves this page. It's kept in this browser so the card is still here next time.", "Những gì bạn nhập không rời khỏi trang này. Trình duyệt nhớ lại để lần sau thiệp vẫn còn đây.")}
          </p>
        </div>
      </section>

      <section aria-labelledby="h-check" className={SEC}>
        <h2 id="h-check" className="text-[clamp(24px,3vw,32px)] font-semibold tracking-tight">{t("Scan it before you send it", "Quét thử trước khi gửi")}</h2>
        <ol className="mt-5 grid max-w-[60em] gap-3 sm:grid-cols-3">
          {[
            t("Open your own banking app and scan the card on screen.", "Mở app ngân hàng của bạn và quét thiệp trên màn hình."),
            t("Check the bank, the account number and the name the app shows.", "Xem app hiện đúng ngân hàng, số tài khoản và tên chủ tài khoản."),
            t("Send the picture, or print and cut the 7 × 14 cm card for an envelope.", "Gửi ảnh đi, hoặc in và cắt tấm 7 × 14 cm bỏ vào bao lì xì."),
          ].map((s, i) => (
            <li key={i} className="flex gap-3 rounded-xl border bg-card p-4 text-[14.5px] leading-relaxed">
              <span className="grid size-6 flex-none place-items-center rounded-full bg-foreground text-[12px] font-semibold text-background">{i + 1}</span>{s}
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-[42em] text-[14.5px] text-muted-foreground">
          {t(<>The frame is the 16 free <SiteLink to="icons/" className="underline underline-offset-3">Tết line icons</SiteLink>. Want full-colour Tết art for your own cards? The <SiteLink to="tet/" className="underline underline-offset-3">Tết Đinh Mùi pack</SiteLink> has it.</>,
            <>Viền là 16 <SiteLink to="icons/" className="underline underline-offset-3">line icon Tết</SiteLink> miễn phí. Muốn tranh Tết màu đầy đủ cho thiệp của mình? Có trong <SiteLink to="tet/" className="underline underline-offset-3">Bộ Tết Đinh Mùi</SiteLink>.</>)}
        </p>
        <p className="mt-3 max-w-[42em] text-[13px] text-muted-foreground">
          {t(<>For a shop counter, make a <SiteLink to="qr/" className="underline underline-offset-3">QR stand</SiteLink> instead. Bank names and logos belong to the banks: use your own bank's logo, for your own account. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Trademark notes</SiteLink>.</>,
            <>Cho quầy thu ngân, hãy tạo <SiteLink to="qr/" className="underline underline-offset-3">bảng QR cho quán</SiteLink>. Tên và logo ngân hàng thuộc về ngân hàng: chỉ dùng logo ngân hàng của bạn, cho tài khoản của bạn. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Ghi chú về nhãn hiệu</SiteLink>.</>)}
        </p>
      </section>
    </main>
  )
}

/** Prints the 70 × 140 mm insert: one on its own page, or six on A4 with dashed cut lines. */
function printInsert(svg: string, paper: LixiPaper) {
  const p = LIXI_PAPERS[paper]
  const n = p.cols * p.rows
  const sheet = Object.assign(document.createElement("div"), { id: "lx-print" })
  sheet.innerHTML = Array.from({ length: n }, () => `<div>${svg}</div>`).join("")
  const style = document.createElement("style")
  style.textContent = `#lx-print{display:none}
@page{size:${p.w}mm ${p.h}mm;margin:0}
@media print{html,body{margin:0!important;padding:0!important;background:#fff!important}body>*:not(#lx-print){display:none!important}
#lx-print{display:grid!important;grid-template-columns:repeat(${p.cols},70mm);grid-template-rows:repeat(${p.rows},140mm);place-content:center;width:${p.w}mm;height:${p.h}mm;break-inside:avoid}
#lx-print>div{overflow:hidden${n > 1 ? ";outline:0.2mm dashed #bbb;outline-offset:-0.1mm" : ""}}
#lx-print svg{display:block;width:70mm;height:140mm}}`
  document.head.append(style)
  document.body.append(sheet)
  const done = () => { sheet.remove(); style.remove(); window.removeEventListener("afterprint", done) }
  window.addEventListener("afterprint", done)
  // Let the browser lay the sheet out (and decode its pictures) before the dialog opens.
  requestAnimationFrame(() => setTimeout(() => window.print(), 50))
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <h2 className="mb-3 font-mono text-xs text-muted-foreground">{title}</h2>
      {children}
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1.5">
      <span className="w-[84px] flex-none text-[12.5px] text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[12.5px] text-muted-foreground">{label}</label>
      {children}
      {hint && <p className="text-[12.5px] text-destructive">{hint}</p>}
    </div>
  )
}
