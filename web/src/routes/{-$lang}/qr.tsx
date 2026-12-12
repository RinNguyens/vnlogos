// Shop QR stand maker (/qr/): pick a bank, type the account, and get a printable A6 stand with the
// bank's logo and a VietQR code any bank app can scan. Nothing typed leaves the page: the inputs
// stay in this browser (localStorage), never in the address. The card is lib/stand.ts, the code
// inside the QR is lib/vietqr.ts.
import { useEffect, useMemo, useRef, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { CheckIcon, DownloadIcon, LoaderCircleIcon, PrinterIcon, SearchIcon, ShieldCheckIcon, UploadIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Switch } from "@/components/ui/switch"
import { SiteLink } from "@/components/site/site-link"
import { FRAME, SEC, Seg } from "@/components/logo/parts"
import { count, fileText, saveFile } from "@/lib/actions"
import { svgPng } from "@/lib/cutout"
import { bankById, banks, fold } from "@/lib/data"
import { lines, provinces } from "@/lib/lines"
import { useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { dataUri } from "@/lib/strip"
import { DEFAULT_STAND, H, PAPERS, TET_GOLD, W, standSvg, tintIcon, type Ink, type Look, type Measure, type Paper, type StandArt, type StandLang, type StandOpts } from "@/lib/stand"
import { NOTE_MAX, accountOk, cleanAccount, crcOk, parseVietqr, vietqr } from "@/lib/vietqr"
import { readQr } from "@/lib/read-qr"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/qr")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "qr/",
      title: vi ? "Tạo bảng QR chuyển khoản cho quán, in A6 · vnlogos" : "Shop QR stand maker: VietQR for any Vietnamese bank · vnlogos",
      description: vi
        ? `Chọn 1 trong ${banks.length} ngân hàng, nhập số tài khoản và tên quán, rồi in bảng QR chuyển khoản khổ A6 có logo ngân hàng, viền line icon tỉnh bạn hoặc kiểu Tết. Miễn phí, không gửi dữ liệu đi đâu.`
        : `Pick one of ${banks.length} Vietnamese banks, type the account number and shop name, and print an A6 transfer QR stand with the bank's logo, a frame of your province's line icons or a Tết look. Free, and nothing you type leaves the page.`,
    })
  },
  component: QrStand,
})

const KEY = "vnlogos-qr-v1"
/** Shown before a real account is typed; the card says SAMPLE across the code. */
const SAMPLE = { account: "0123456789", holder: "NGUYEN VAN A", shop: "Quán Cà Phê Mộc" }
const PROVINCES = provinces.filter((p) => p.region !== "ca-nuoc")
const TET_ICONS = lines.filter((l) => l.province.startsWith("tet-")).map((l) => l.id)

let ctx: CanvasRenderingContext2D | null = null
const measure: Measure = (text, size, weight) => {
  if (typeof document === "undefined") return text.length * size * 0.56
  ctx ??= document.createElement("canvas").getContext("2d")
  if (!ctx) return text.length * size * 0.56
  ctx.font = `${weight} ${size}px system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
  return ctx.measureText(text).width
}

function load(): StandOpts {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<StandOpts> | null
    if (saved && typeof saved === "object") return { ...DEFAULT_STAND, ...saved, bank: bankById.has(saved.bank ?? "") ? saved.bank! : DEFAULT_STAND.bank }
  } catch { /* private mode or old data */ }
  return DEFAULT_STAND
}

function QrStand() {
  const t = useT()
  const [o, setO] = useState<StandOpts>(DEFAULT_STAND)
  const [ready, setReady] = useState(false)
  const [art, setArt] = useState<StandArt | null>(null)
  const [paper, setPaper] = useState<Paper>("a6")
  const set = <TKey extends keyof StandOpts>(k: TKey, v: StandOpts[TKey]) => setO((prev) => ({ ...prev, [k]: v }))

  useEffect(() => { setO(load()); setReady(true) }, [])
  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(KEY, JSON.stringify(o)) } catch { /* not kept, still works */ }
  }, [o, ready])

  // The pictures: the bank's logo, and the line icons for the frame in the frame's colour.
  const bank = bankById.get(o.bank)!
  const iconIds = useMemo(() => (o.look === "tet" ? TET_ICONS : o.look === "province" ? lines.filter((l) => l.province === o.province).map((l) => l.id) : []), [o.look, o.province])
  const iconColor = o.look === "tet" ? TET_GOLD : o.ink === "bank" ? bank.color : "#111111"
  useEffect(() => {
    let live = true
    const file = bank.logos.color!
    Promise.all([
      dataUri(`/logos/${file.file}`).then((uri) => ({ uri, ratio: file.width / file.height })).catch(() => null),
      Promise.all(iconIds.map((id) => fileText(`/logos/lines/${id}.svg`).then((s) => tintIcon(s, iconColor)).catch(() => ""))),
    ]).then(([logo, icons]) => {
      if (!live) return
      setArt({ bankName: bank.name, bankColor: bank.color, logo, icons: icons.filter(Boolean), provinceName: PROVINCES.find((p) => p.id === o.province)?.name.replace(/ mới$/, "") ?? "" })
    })
    return () => { live = false }
  }, [bank, iconIds, iconColor, o.province])

  // An uploaded code that isn't a transfer to one of our banks is printed as it is (o.raw).
  const real = Boolean(o.raw) || accountOk(o.account)
  const shown: StandOpts = real ? o : { ...o, account: SAMPLE.account, holder: o.holder || SAMPLE.holder, shop: o.shop || SAMPLE.shop }
  const qr = o.raw || (vietqr({ bank: o.bank, account: shown.account, amount: o.amount, note: o.note }) ?? "")

  /** A QR read from an upload: a transfer to one of our banks fills the form, anything else prints as is. */
  const fromQr = (found: string) => {
    const text = found.trim()
    const p = parseVietqr(text)
    if (p && !crcOk(text)) { toast.error(t("That QR looks damaged. Try another picture.", "Mã QR này có vẻ bị lỗi. Thử ảnh khác.")); return }
    if (p?.bank && accountOk(p.account)) {
      const bankId = p.bank
      setO((prev) => ({ ...prev, bank: bankId, account: p.account, amount: p.amount, note: p.note, raw: "", logo: true }))
      toast(t(`Read it: ${bankById.get(bankId)!.name}, account ${p.account}`, `Đã đọc: ${bankById.get(bankId)!.name}, tài khoản ${p.account}`))
      return
    }
    if (text.length > 900) { toast.error(t("That QR holds too much to print clearly.", "Mã QR này chứa quá nhiều dữ liệu để in rõ.")); return }
    setO((prev) => ({ ...prev, raw: text, amount: 0, note: "", account: p?.account ?? prev.account, logo: false }))
    toast(t("Not a transfer to one of our banks, so the card prints your QR exactly as it is.", "Không phải mã chuyển khoản của ngân hàng trong danh sách, nên bảng in đúng mã QR của bạn."))
  }
  const words = { scan: "Quét mã để chuyển khoản", scanEn: "Scan with any banking app to pay", any: "Mọi app ngân hàng đều quét được", sample: t("SAMPLE · type your account", "MẪU · nhập số tài khoản") }
  const svg = useMemo(() => (art ? standSvg(shown, art, qr, words, measure, !real) : ""), [art, JSON.stringify(shown), qr, real, words.sample])

  const name = `qr-${o.bank}-${cleanAccount(o.account).slice(-4) || "stand"}`
  const savePng = () => svgPng({ text: svg }, W * 2).then((b) => saveFile(b, `${name}.png`, ["download", "qr"])).catch(() => { /* the SVG still works */ })
  const saveSvg = () => saveFile(new Blob([svg], { type: "image/svg+xml" }), `${name}.svg`, ["download", "qr"])
  const print = () => { printStand(svg, paper); count("download", "qr-print") }

  return (
    <main id="main" className={FRAME}>
      <section aria-labelledby="h-qr" className="px-5 pt-14 pb-10 sm:px-8 lg:px-12">
        <span className="eyebrow">{t("For shops, cafés and street stalls", "Cho quán, tiệm và gánh hàng")}</span>
        <h1 id="h-qr" className="mt-3 max-w-[16em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
          {t("Make a QR stand for your shop", "Tạo bảng QR chuyển khoản cho quán")}
        </h1>
        <p className="mt-4 max-w-[44em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
          {t(
            `Pick your bank from ${banks.length}, type the account number, and print a card customers scan with any banking app. Your bank's logo on top, and a frame drawn from your province's line icons, or red and gold for Tết.`,
            `Chọn ngân hàng trong ${banks.length} ngân hàng, nhập số tài khoản, rồi in tấm bảng khách quét bằng app ngân hàng nào cũng được. Logo ngân hàng ở trên, viền vẽ từ line icon tỉnh bạn, hoặc đỏ vàng cho Tết.`,
          )}
        </p>
      </section>

      <section aria-label={t("Stand maker", "Trình tạo bảng QR")} className="grid gap-3.5 border-t px-4 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* Preview and downloads */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card lg:sticky lg:top-[76px] lg:self-start">
          <div className="lg-canvas relative flex items-center justify-center p-6 sm:p-8" data-bg="grid">
            <div className="w-full max-w-[380px] overflow-hidden rounded-[10px] shadow-[0_18px_40px_-18px_rgba(0,0,0,.45)] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
              style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label={t(`QR stand for ${bank.name}`, `Bảng QR ${bank.name}`)}
              dangerouslySetInnerHTML={{ __html: svg }} />
          </div>
          <div className="grid gap-2.5 border-t px-4 py-3">
            {!real && <p className="text-[13px] text-muted-foreground">{t("Type your account number to download or print.", "Nhập số tài khoản để tải hoặc in.")}</p>}
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" className="h-[34px] gap-[7px] px-3 text-[13px]" disabled={!real || !svg} onClick={savePng}><DownloadIcon className="size-[15px]" /> PNG</Button>
              <Button variant="outline" className="h-[34px] gap-[7px] px-3 text-[13px]" disabled={!real || !svg} onClick={saveSvg}><DownloadIcon className="size-[15px]" /> SVG</Button>
              <span className="flex flex-wrap items-center gap-2 sm:ml-auto">
                <Seg<Paper> label={t("Paper", "Khổ giấy")} value={paper} onChange={setPaper} options={[["a6", "A6"], ["a5", "A5"], ["a4x4", t("4 on A4", "4 tấm A4")]]} />
                <Button className="h-[34px] gap-[7px] px-3 text-[13px]" disabled={!real || !svg} onClick={print}><PrinterIcon className="size-[15px]" /> {t("Print", "In")}</Button>
              </span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex min-w-0 flex-col gap-3">
          <Panel title={t("Bank", "Ngân hàng")}>
            <BankPicker value={o.bank} onChange={(id) => setO((prev) => ({ ...prev, bank: id, logo: true }))} />
          </Panel>
          <Panel title={t("Account", "Tài khoản")}>
            <div className="grid gap-2.5">
              <UploadQr onText={fromQr} />
              {o.raw && (
                <div className="flex flex-wrap items-start gap-x-3 gap-y-1 rounded-lg bg-accent/60 p-3 text-[13px] leading-relaxed">
                  <span className="min-w-0 flex-1 basis-[16em]">{t("Printing the QR you uploaded, exactly as it is. The fields below are only the words on the card.", "Đang in đúng mã QR bạn tải lên. Các ô bên dưới chỉ là chữ in trên bảng.")}</span>
                  <button type="button" className="underline underline-offset-3 hover:text-foreground" onClick={() => setO((prev) => ({ ...prev, raw: "", logo: true }))}>
                    {t("Use an account number instead", "Dùng số tài khoản thay thế")}
                  </button>
                </div>
              )}
              <Field id="qr-account" label={t("Account number", "Số tài khoản")}
                hint={o.account && !accountOk(o.account) && !o.raw ? t("4 to 19 letters or digits.", "Từ 4 đến 19 chữ số hoặc chữ cái.") : undefined}>
                <Input id="qr-account" inputMode="numeric" autoComplete="off" value={o.account} maxLength={24} onChange={(e) => set("account", e.target.value)}
                  placeholder="0123456789" aria-invalid={Boolean(o.account) && !accountOk(o.account) && !o.raw} className="h-10 font-mono text-[16px] tracking-wide" />
              </Field>
              <Field id="qr-holder" label={t("Account holder, as the bank shows it", "Tên chủ tài khoản, như ngân hàng hiện")}>
                <Input id="qr-holder" autoComplete="off" value={o.holder} maxLength={50} onChange={(e) => set("holder", e.target.value)} placeholder="NGUYEN VAN A" className="h-10 text-[16px] uppercase" />
              </Field>
            </div>
          </Panel>
          <Panel title={t("On the card", "Trên bảng")}>
            <div className="grid gap-2.5">
              <Field id="qr-shop" label={t("Shop name", "Tên quán")}>
                <Input id="qr-shop" value={o.shop} maxLength={40} onChange={(e) => set("shop", e.target.value)} placeholder={SAMPLE.shop} className="h-10 text-[16px]" />
              </Field>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <Field id="qr-amount" label={t("Fixed amount, đồng (optional)", "Số tiền cố định, đồng (không bắt buộc)")}>
                  <Input id="qr-amount" inputMode="numeric" disabled={Boolean(o.raw)} value={o.amount ? o.amount.toLocaleString("vi-VN") : ""} onChange={(e) => set("amount", Math.min(999_999_999, Number(e.target.value.replace(/\D/g, "")) || 0))}
                    placeholder={t("Customer types it", "Khách tự nhập")} className="h-10 font-mono text-[16px]" />
                </Field>
                <Field id="qr-note" label={t("Transfer note (optional)", "Nội dung chuyển khoản (không bắt buộc)")}>
                  <Input id="qr-note" disabled={Boolean(o.raw)} value={o.note} maxLength={NOTE_MAX + 10} onChange={(e) => set("note", e.target.value)} placeholder={t("e.g. Ca phe", "vd. Ca phe")} className="h-10 text-[16px]" />
                </Field>
              </div>
              <Row label={t("Words", "Chữ")}><Seg<StandLang> label={t("Language on the card", "Ngôn ngữ trên bảng")} value={o.lang} onChange={(v) => set("lang", v)} options={[["vi", "Tiếng Việt"], ["both", t("+ English", "+ English")]]} /></Row>
            </div>
          </Panel>
          <Panel title={t("Look", "Kiểu")}>
            <div className="grid gap-2.5">
              <Row label={t("Design", "Mẫu")}><Seg<Look> label={t("Design", "Mẫu")} value={o.look} onChange={(v) => set("look", v)} options={[["clean", t("Clean", "Gọn")], ["province", t("Province", "Viền tỉnh")], ["tet", "Tết"]]} /></Row>
              {o.look !== "tet" && <Row label={t("Colour", "Màu")}><Seg<Ink> label={t("Colour", "Màu")} value={o.ink} onChange={(v) => set("ink", v)} options={[["bank", t("Bank colour", "Màu ngân hàng")], ["black", t("Black", "Đen")]]} /></Row>}
              {o.look === "province" && (
                <Row label={t("Province", "Tỉnh")}>
                  <select id="qr-province" value={o.province} onChange={(e) => set("province", e.target.value)} aria-label={t("Province for the frame", "Tỉnh cho viền")}
                    className="h-9 max-w-[240px] rounded-lg border bg-background px-2.5 text-[16px] sm:text-[14px]">
                    {PROVINCES.map((p) => <option key={p.id} value={p.id}>{p.name.replace(/ mới$/, "")}</option>)}
                  </select>
                </Row>
              )}
              {o.raw && (
                <Row label={t("Bank logo", "Logo")}>
                  <label className="inline-flex items-center gap-2 text-[13px] text-muted-foreground">
                    <Switch id="qr-logo" checked={o.logo} onCheckedChange={(v) => set("logo", v)} />
                    {t(`Show ${bank.name}`, `Hiện ${bank.name}`)}
                  </label>
                </Row>
              )}
              <Row label="vnlogos.com">
                <label className="inline-flex items-center gap-2 text-[13px] text-muted-foreground">
                  <Switch id="qr-credit" checked={o.credit} onCheckedChange={(v) => set("credit", v)} />
                  {t("Small credit in the corner", "Ghi nhỏ ở góc")}
                </label>
              </Row>
            </div>
          </Panel>
          <p className="flex gap-2 px-1 text-[13px] leading-relaxed text-muted-foreground">
            <ShieldCheckIcon className="mt-0.5 size-4 flex-none" aria-hidden="true" />
            {t("Nothing you type leaves this page. It's kept in this browser so the card is still here next time.", "Những gì bạn nhập không rời khỏi trang này. Trình duyệt nhớ lại để lần sau bảng vẫn còn đây.")}
          </p>
        </div>
      </section>

      <section aria-labelledby="h-check" className={SEC}>
        <h2 id="h-check" className="text-[clamp(24px,3vw,32px)] font-semibold tracking-tight">{t("Scan it before you print", "Quét thử trước khi in")}</h2>
        <ol className="mt-5 grid max-w-[60em] gap-3 sm:grid-cols-3">
          {[
            t("Open your own banking app and scan the card on screen.", "Mở app ngân hàng của bạn và quét bảng trên màn hình."),
            t("Check the bank, the account number and the name the app shows.", "Xem app hiện đúng ngân hàng, số tài khoản và tên chủ tài khoản."),
            t("Print, and stick it where customers pay. A copy shop prints 4 on A4 for a few thousand đồng.", "In ra và đặt ở chỗ khách trả tiền. Tiệm photo in 4 tấm trên A4 chỉ vài nghìn đồng."),
          ].map((s, i) => (
            <li key={i} className="flex gap-3 rounded-xl border bg-card p-4 text-[14.5px] leading-relaxed">
              <span className="grid size-6 flex-none place-items-center rounded-full bg-foreground text-[12px] font-semibold text-background">{i + 1}</span>{s}
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-[52em] text-[14.5px] text-muted-foreground">
          {t(<>The code is a standard VietQR transfer code, so every Vietnamese banking app reads it. Want more for Tết? The <SiteLink to="tet/" className="underline underline-offset-3">Tết Đinh Mùi pack</SiteLink> has the full-colour art.</>,
            <>Mã là mã VietQR chuyển khoản chuẩn, app ngân hàng Việt Nam nào cũng đọc được. Muốn đẹp hơn cho Tết? <SiteLink to="tet/" className="underline underline-offset-3">Bộ Tết Đinh Mùi</SiteLink> có tranh màu đầy đủ.</>)}
        </p>
        <p className="mt-3 max-w-[52em] text-[13px] text-muted-foreground">
          {t(<>Bank names and logos belong to the banks. Use your own bank's logo, for your own account. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Trademark notes</SiteLink>.</>,
            <>Tên và logo ngân hàng thuộc về ngân hàng. Chỉ dùng logo ngân hàng của bạn, cho tài khoản của bạn. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Ghi chú về nhãn hiệu</SiteLink>.</>)}
        </p>
      </section>
    </main>
  )
}

/** Prints the stand on its own page: A6, A5, or four A6 cards on A4 with light cut lines. */
function printStand(svg: string, paper: Paper) {
  const p = PAPERS[paper]
  const n = p.cols * p.rows
  const sheet = Object.assign(document.createElement("div"), { id: "qr-print" })
  sheet.innerHTML = Array.from({ length: n }, () => `<div>${svg}</div>`).join("")
  const style = document.createElement("style")
  style.textContent = `#qr-print{display:none}
@page{size:${p.w}mm ${p.h}mm;margin:0}
@media print{html,body{margin:0!important;padding:0!important;background:#fff!important}body>*:not(#qr-print){display:none!important}
#qr-print{display:grid!important;grid-template-columns:repeat(${p.cols},1fr);grid-template-rows:repeat(${p.rows},1fr);width:${p.w}mm;height:${p.h}mm;break-inside:avoid}
#qr-print>div{display:flex;align-items:center;justify-content:center;overflow:hidden${n > 1 ? ";outline:0.2mm dashed #bbb;outline-offset:-0.1mm" : ""}}
#qr-print svg{width:100%;height:100%}}`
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

/**
 * Upload, drop or paste a picture of a QR code (a screenshot from a bank app). The picture is read
 * in the browser and goes nowhere.
 */
function UploadQr({ onText }: { onText: (text: string) => void }) {
  const t = useT()
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [over, setOver] = useState(false)
  const read = async (file: File | undefined) => {
    if (!file?.type.startsWith("image/")) return
    setBusy(true)
    try {
      const text = await readQr(file)
      if (text) onText(text)
      else toast.error(t("No QR code found in that picture. Try a sharper screenshot.", "Không thấy mã QR trong ảnh. Thử ảnh chụp màn hình rõ hơn."))
    } catch {
      toast.error(t("Couldn't open that picture.", "Không mở được ảnh này."))
    } finally {
      setBusy(false)
    }
  }
  const latest = useRef(read)
  latest.current = read
  // A screenshot pasted anywhere on the page counts as an upload; pasted text is left alone.
  useEffect(() => {
    const paste = (e: ClipboardEvent) => {
      const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"))
      if (file) { e.preventDefault(); void latest.current(file) }
    }
    window.addEventListener("paste", paste)
    return () => window.removeEventListener("paste", paste)
  }, [])
  return (
    <div onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); void read(e.dataTransfer.files[0]) }}
      className={cn("rounded-lg border border-dashed p-3 transition-colors", over && "border-foreground bg-accent")}>
      <input ref={input} id="qr-upload" type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden="true"
        onChange={(e) => { void read(e.target.files?.[0]); e.target.value = "" }} />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Button type="button" variant="outline" className="h-9 gap-2 text-[13px]" disabled={busy} onClick={() => input.current?.click()}>
          {busy ? <LoaderCircleIcon className="size-4 animate-spin" /> : <UploadIcon className="size-4" />}
          {t("Upload your QR", "Tải ảnh QR lên")}
        </Button>
        <span className="min-w-0 flex-1 basis-[14em] text-[12.5px] leading-snug text-muted-foreground">
          {t("A screenshot of the QR in your bank app fills this in. You can drop or paste it too.", "Ảnh chụp mã QR trong app ngân hàng sẽ tự điền các ô. Kéo thả hoặc dán ảnh cũng được.")}
        </span>
      </div>
    </div>
  )
}

/** The banks as logo buttons, with a search box. The picked bank stays first in view. */
function BankPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const t = useT()
  const [q, setQ] = useState("")
  const list = useRef<HTMLUListElement>(null)
  const shown = useMemo(() => {
    const f = fold(q).trim()
    return f ? banks.filter((b) => fold(`${b.id} ${b.name}`).includes(f)) : banks
  }, [q])
  useEffect(() => { list.current?.querySelector("[aria-pressed=true]")?.scrollIntoView({ block: "nearest" }) }, [])
  return (
    <div>
      <InputGroup className="h-9">
        <InputGroupAddon><SearchIcon /></InputGroupAddon>
        <InputGroupInput value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Find your bank…", "Tìm ngân hàng…")} aria-label={t("Find your bank", "Tìm ngân hàng")}
          onKeyDown={(e) => { if (e.key === "Enter" && shown[0]) { e.preventDefault(); onChange(shown[0].id); setQ("") } }} />
      </InputGroup>
      <ul ref={list} className="mt-2 grid max-h-[212px] grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-1.5 overflow-y-auto pr-1" aria-label={t("Banks", "Ngân hàng")}>
        {shown.map((b) => (
          <li key={b.id}>
            <button type="button" aria-pressed={b.id === value} onClick={() => onChange(b.id)} title={b.name}
              className={cn("relative grid h-11 w-full place-items-center rounded-lg border bg-white px-2 transition-colors hover:border-foreground/40", b.id === value && "border-foreground ring-2 ring-foreground/15")}>
              <img src={`/logos/${b.logos.color!.file}`} alt={b.name} loading="lazy" className="max-h-[18px] max-w-full" />
              {b.id === value && <CheckIcon className="absolute top-1 right-1 size-3 text-black" aria-hidden="true" />}
            </button>
          </li>
        ))}
        {!shown.length && <li className="col-span-full text-[13px] text-muted-foreground">{t(`No bank called “${q}”.`, `Không có ngân hàng “${q}”.`)}</li>}
      </ul>
    </div>
  )
}
