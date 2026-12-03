// /sponsor/done/?code=VNL…&t=…: after payment. The buyer fills in the card (name, link, one line,
// email) and either picks their logo from the library, which puts the card up right away, or
// uploads it, which mails it to the owner to redraw; they come back to the same link to pick the
// redrawn logo. The link is also how they edit the card later. Server: worker/sponsor.js.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckCircle2Icon, CheckIcon, CopyIcon, LoaderIcon, UploadIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { LogoPicker } from "@/components/site/logo-picker"
import { SiteLink } from "@/components/site/site-link"
import { SponsorTile } from "@/components/site/sponsor-card"
import { Steps } from "@/components/site/sponsor-steps"
import { Input } from "@/components/ui/input"
import { promoDate, type Sponsor } from "@/content/sponsor"
import { copyText } from "@/lib/actions"
import { useLang, useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { ApiError, forgetOrder, orderStatus, savedOrder, submitCard, type Status } from "@/lib/sponsor-api"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/sponsor_/done")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "sponsor/done/", noindex: true,
      title: vi ? "Thông tin thẻ tài trợ · vnlogos" : "Your sponsor card · vnlogos",
      description: vi ? "Điền thông tin và chọn logo cho thẻ tài trợ vnlogos." : "Fill in your vnlogos sponsor card and pick its logo.",
    })
  },
  component: Done,
})

const ACCEPT = "image/svg+xml,image/png,image/jpeg,image/webp,application/pdf"
const MAX_UPLOAD = 5 * 1024 * 1024 // the same checks as worker/sponsor.js

function Done() {
  const t = useT()
  const lang = useLang()
  const [key, setKey] = useState<{ code: string; token: string } | null>(null)
  const [st, setSt] = useState<Status | null>(null)
  const [state, setState] = useState<"loading" | "missing" | "ready">("loading")
  const [mode, setMode] = useState<"library" | "upload">("library")
  const [f, setF] = useState({ name: "", url: "https://", tagline: "", email: "", logo: "" })
  const [file, setFile] = useState<File | null>(null)
  const [fileUrl, setFileUrl] = useState("")
  const [over, setOver] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<{ status: "live" | "waiting"; card: Sponsor } | null>(null)

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const k = q.get("code") && q.get("t") ? { code: q.get("code")!, token: q.get("t")! } : savedOrder()
    if (!k) return setState("missing")
    setKey(k)
    orderStatus(k.code, k.token).then((s) => {
      setSt(s)
      setState("ready")
      if (s.status === "paid") forgetOrder()
      const c = s.sponsor
      if (c) setF({ name: c.name, url: c.url, tagline: c.tagline.vi || c.tagline.en, email: c.email, logo: c.logo })
    }, () => setState("missing"))
  }, [])

  // The chosen image, for the preview card and the drop zone (a PDF has no picture to show).
  useEffect(() => {
    if (!file?.type.startsWith("image/")) return setFileUrl("")
    const u = URL.createObjectURL(file)
    setFileUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [file])

  /** A file from the picker or a drop: checked here first, so a wrong one never gets as far as the server. */
  function take(next: File | null | undefined) {
    if (!next) return
    if (!ACCEPT.split(",").includes(next.type)) return setError(t("Upload SVG, PNG, JPG, WebP or PDF.", "Tải lên SVG, PNG, JPG, WebP hoặc PDF."))
    if (next.size > MAX_UPLOAD) return setError(t("Keep the file under 5 MB.", "File cần nhỏ hơn 5 MB."))
    setFile(next)
    setError("")
  }

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!key) return
    setError("")
    if (mode === "library" && !f.logo) return setError(t("Pick your logo from the library, or upload it.", "Chọn logo trong thư viện, hoặc tải logo lên."))
    if (mode === "upload" && !file && !st?.sponsor?.upload) return setError(t("Choose a file to upload.", "Chọn file để tải lên."))
    const form = new FormData()
    form.set("code", key.code)
    form.set("t", key.token)
    for (const k of ["name", "url", "tagline", "email"] as const) form.set(k, f[k])
    if (mode === "library") form.set("logo", f.logo)
    else if (file) form.set("file", file)
    setBusy(true)
    try {
      const r = await submitCard(form)
      setResult(r)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch (err) {
      const c = err instanceof ApiError ? err.code : "server"
      const msg: Record<string, string> = {
        url: t("The link must start with https://", "Link phải bắt đầu bằng https://"),
        email: t("That email doesn't look right.", "Email chưa đúng."),
        name: t("Add your product's name.", "Thêm tên sản phẩm."),
        filetype: t("Upload SVG, PNG, JPG, WebP or PDF.", "Tải lên SVG, PNG, JPG, WebP hoặc PDF."),
        filesize: t("Keep the file under 5 MB.", "File cần nhỏ hơn 5 MB."),
        logo: t("That logo isn't in the library.", "Logo này không có trong thư viện."),
        off: t("This card was turned off. Write to vnlogos to sort it out.", "Thẻ này đã bị tắt. Liên hệ vnlogos để trao đổi."),
      }
      setError(msg[c] ?? t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."))
    } finally {
      setBusy(false)
    }
  }

  if (state === "loading")
    return <Shell><p className="mt-8 flex items-center gap-2 text-muted-foreground"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Loading your order…", "Đang tải đơn của bạn…")}</p></Shell>
  if (state === "missing" || !st)
    return <Shell><p className="mt-8 max-w-[34em] text-muted-foreground">{t("This link has no order behind it. Open the link you saved after paying, or start a new payment.", "Link này không có đơn nào. Mở link bạn đã lưu sau khi thanh toán, hoặc bắt đầu thanh toán mới.")}</p><SiteLink to="sponsor/pay/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">{t("Pay for a card", "Thanh toán thẻ")} <ArrowRightIcon className="size-4" aria-hidden="true" /></SiteLink></Shell>
  if (st.status !== "paid")
    return <Shell><p className="mt-8 text-muted-foreground">{t("We haven't received the payment for this order yet.", "Đơn này chưa nhận được tiền.")}</p><SiteLink to="sponsor/pay/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">{t("Back to the QR code", "Quay lại mã QR")} <ArrowRightIcon className="size-4" aria-hidden="true" /></SiteLink></Shell>

  if (result)
    return (
      <Shell>
        <div className="mt-8 grid items-start gap-6 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8">
          <div className="w-[160px]"><SponsorTile s={{ ...result.card, logo: result.card.logo || fileUrl }} preview /></div>
          <div className="max-w-[34em]">
            <p className="flex items-center gap-2 text-lg font-semibold"><CheckCircle2Icon className="size-5 text-gold" aria-hidden="true" />
              {result.status === "live" ? t("Your card is live", "Thẻ của bạn đã lên") : t("Got it: we'll redraw your logo", "Đã nhận: mình sẽ vẽ lại logo của bạn")}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
              {result.status === "live"
                ? t(`It runs until ${promoDate(result.card.to, false)}, first in the logo grids and beside every logo page. It may take a minute to show everywhere.`, `Thẻ chạy đến ${promoDate(result.card.to, true)}, đứng đầu lưới logo và cạnh mọi trang logo. Có thể mất một phút để hiện ở mọi nơi.`)
                : t("Your file went to vnlogos. Once the redrawn logo is in the library, you'll get an email: come back to this page and pick it, and the card goes up for its full time.", "File đã gửi tới vnlogos. Khi logo vẽ lại có trong thư viện, bạn sẽ nhận email: quay lại trang này chọn logo đó, thẻ lên và chạy đủ thời gian.")}
            </p>
            {key && <KeepLink code={key.code} token={key.token} className="mt-4" />}
            <button type="button" onClick={() => setResult(null)} className="mt-4 text-[13px] underline underline-offset-2">{t("Edit the card", "Sửa thẻ")}</button>
          </div>
        </div>
      </Shell>
    )

  const preview: Sponsor = { id: "preview", name: f.name || t("Your product", "Sản phẩm của bạn"), kind: "paid", url: "", logo: mode === "library" ? f.logo : fileUrl, tagline: { en: f.tagline, vi: f.tagline }, from: "", to: "" }
  const field = (k: keyof typeof f, label: string, props: React.ComponentProps<"input"> = {}) => (
    <label className="grid gap-1.5">
      <span className="text-[13.5px] font-medium">{label}</span>
      <Input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="h-10" {...props} />
    </label>
  )

  return (
    <Shell>
      <p className="mt-3 max-w-[40em] text-[15px] text-muted-foreground">
        {st.sponsor?.status === "live"
          ? t(`Your card is live until ${promoDate(st.sponsor.to, false)}. Change anything below.`, `Thẻ đang chạy đến ${promoDate(st.sponsor.to, true)}. Sửa bất cứ gì bên dưới.`)
          : st.sponsor?.status === "waiting"
            ? t(`Your logo is being redrawn. Once it's in the library, find it below and pick it: your ${st.days} days start then.`, `Logo của bạn đang được vẽ lại. Khi đã có trong thư viện, tìm và chọn nó bên dưới: ${st.days} ngày của bạn bắt đầu từ lúc đó.`)
            : t(`Payment received: ${st.days} days. Fill in your card and it goes up.`, `Đã nhận thanh toán: ${st.days} ngày. Điền thông tin là thẻ lên.`)}
      </p>
      {key && <KeepLink code={key.code} token={key.token} className="mt-5 max-w-[40em]" />}
      <form onSubmit={send} className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="grid max-w-[40em] gap-5">
          {field("name", t("Product name", "Tên sản phẩm"), { required: true, maxLength: 60 })}
          {field("url", t("Link", "Link"), { required: true, type: "url", maxLength: 200 })}
          {field("tagline", t("One line about it", "Một dòng giới thiệu"), { maxLength: 90, placeholder: t("Deploy in one command", "Deploy bằng một lệnh") })}
          {field("email", t("Your email (not shown on the site)", "Email của bạn (không hiện trên site)"), { required: true, type: "email", maxLength: 120 })}

          <fieldset className="grid gap-3">
            <legend className="text-[13.5px] font-medium">{t("Logo", "Logo")}</legend>
            <div role="tablist" className="inline-flex w-fit rounded-lg border p-0.5 text-[13px]">
              {([["library", t("In the library", "Có trong thư viện")], ["upload", t("Not yet: upload it", "Chưa có: tải lên")]] as const).map(([m, label]) => (
                <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}
                  className={cn("rounded-md px-3 py-1.5 transition-colors", mode === m ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}>{label}</button>
              ))}
            </div>
            {mode === "library" ? (
              <LogoPicker value={f.logo} onChange={(logo) => { setF({ ...f, logo }); setError("") }} />
            ) : (
              <div className="grid gap-2">
                <label
                  onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; setOver(true) }}
                  onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false) }}
                  onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]) }}
                  className={cn("flex cursor-pointer items-center gap-3 rounded-xl border border-dashed p-4 text-[13.5px] transition-colors hover:border-gold has-[:focus-visible]:border-gold",
                    over && "border-gold bg-gold/5")}>
                  {fileUrl
                    ? <img src={fileUrl} alt="" className="size-10 shrink-0 rounded-lg bg-plate object-contain p-1" />
                    : <UploadIcon className={cn("size-5 shrink-0 text-muted-foreground", over && "text-gold")} aria-hidden="true" />}
                  <span className="grid min-w-0 gap-0.5">
                    <span className="truncate">
                      {over ? t("Drop it here", "Thả vào đây")
                        : file ? file.name
                        : st.sponsor?.upload ? t("File received. Drop or choose another to replace it.", "Đã nhận file. Kéo thả hoặc chọn file khác để thay.")
                        : t("Drag your logo here, or click to choose", "Kéo thả logo vào đây, hoặc bấm để chọn")}
                    </span>
                    <span className="text-[12px] text-muted-foreground">
                      {file && !over ? t("Drop or click to pick another", "Kéo thả hoặc bấm để đổi file") : t("SVG, PNG, JPG, WebP or PDF, up to 5 MB", "SVG, PNG, JPG, WebP hoặc PDF, tối đa 5 MB")}
                    </span>
                  </span>
                  <input type="file" accept={ACCEPT} className="sr-only" onChange={(e) => { take(e.target.files?.[0]); e.target.value = "" }} />
                </label>
                <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                  {t("vnlogos redraws it by hand to match the library, so it stays sharp on every page. Your card's time starts when it goes up, not today.",
                    "vnlogos vẽ lại bằng tay cho đồng bộ với thư viện, để logo luôn sắc nét. Thời gian của thẻ tính từ ngày thẻ lên, không phải hôm nay.")}
                </p>
              </div>
            )}
          </fieldset>

          {error && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{error}</p>}
          <button disabled={busy} className="flex h-10 max-w-[20em] items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
            {busy && <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />}
            {mode === "library" ? t("Put my card up", "Bật thẻ của tôi") : t("Send my logo", "Gửi logo")}
          </button>
        </div>
        <aside className="grid gap-2 lg:sticky lg:top-24">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{t("Preview", "Xem trước")}</span>
          <div className="w-[160px]"><SponsorTile s={preview} preview /></div>
          {f.tagline && <p className="text-[12.5px] text-muted-foreground">{f.tagline}</p>}
          <p className="text-[11.5px] text-muted-foreground">{lang === "vi" ? "Mã đơn" : "Order"} <span className="font-mono">{st.code}</span></p>
        </aside>
      </form>
    </Shell>
  )
}

/**
 * The card's manage link with a copy button. No email carries it (worker/sponsor.js), so this page
 * is the only place the buyer gets it: both after paying and after sending the card.
 */
function KeepLink({ code, token, className }: { code: string; token: string; className?: string }) {
  const t = useT()
  const [done, setDone] = useState(false)
  const link = `${location.origin}${location.pathname}?code=${code}&t=${token}`
  async function copy() {
    if (!(await copyText(link, t("Link copied", "Đã chép link"), t("Couldn't copy. Select the link instead.", "Không chép được. Hãy bôi đen link để chép.")))) return
    setDone(true)
    setTimeout(() => setDone(false), 1600)
  }
  return (
    <div className={cn("grid gap-2 rounded-xl border border-dashed p-3 text-[13px]", className)}>
      <p className="text-muted-foreground">
        {t("This link is the key to your card: save it to edit the card or pick your logo later. No email is sent with it.",
          "Link này là chìa khoá của thẻ: lưu lại để sửa thẻ hoặc chọn logo sau. Không có email nào gửi kèm link này.")}
      </p>
      <div className="flex min-w-0 items-center gap-2">
        <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} aria-label={t("Manage link", "Link quản lý")}
          className="h-9 min-w-0 flex-1 rounded-lg border bg-muted/40 px-2.5 font-mono text-[12px] text-muted-foreground outline-none focus-visible:border-gold" />
        <button type="button" onClick={copy}
          className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 font-medium transition-colors hover:border-gold">
          {done ? <CheckIcon className="size-4 text-gold" aria-hidden="true" /> : <CopyIcon className="size-4" aria-hidden="true" />}
          {done ? t("Copied", "Đã chép") : t("Copy link", "Chép link")}
        </button>
      </div>
    </div>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  const t = useT()
  return (
    <main id="main" className="mx-auto min-h-[60vh] max-w-[1180px] border-x px-5 py-12 sm:px-8 lg:px-12">
      <h1 className="text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">{t("Your sponsor card", "Thẻ tài trợ của bạn")}</h1>
      <Steps at={3} />
      {children}
    </main>
  )
}
