// /di-san/pay/?tier=personal&e=<id> (or ?tier=commercial, ?tier=extended): buy a Di sản pack by
// VietQR. Shows what is bought, asks the buyer's name and email, makes an order (a payment code and its
// QR), checks every few seconds until the owner confirms the transfer on /stats/orders/, then lists the
// zips to download. ?code=VNH…&t=… opens an order
// again: that link is the only key, no email carries it. Prerendered empty and noindex; everything
// happens in the browser. Server: worker/heritage.js.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowLeftIcon, ArrowRightIcon, CheckCircle2Icon, CheckIcon, DownloadIcon, LoaderIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { BuyerFields, NO_BUYER, buyerProblem, useBuyerMessage, type Buyer } from "@/components/site/buyer-fields"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { VietQrBox } from "@/components/site/vietqr-box"
import { EDITIONS, TIERS, USD, coverSrc, editionById, personalTier, tierName, tierUse, vnd, type Tier } from "@/content/heritage"
import {
  ApiError, createHeritageOrder, forgetHeritage, heritageStatus, saveHeritage, savedHeritage, zipUrl, type HeritageStatus,
} from "@/lib/heritage-api"
import { href, useLang, useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/di-san/pay")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "di-san/pay/", noindex: true,
      title: vi ? "Thanh toán bộ Di sản · vnlogos" : "Pay for a Heritage pack · vnlogos",
      description: vi ? "Quét VietQR để mua bộ icon Di sản, tải về khi khoản chuyển được xác nhận." : "Scan the VietQR code to buy a Heritage pack, and download it once the transfer is confirmed.",
    })
  },
  component: Pay,
})

type Key = { code: string; token: string }
type Want = { tier: Tier; edition: string | null }

function Steps({ at }: { at: 1 | 2 | 3 }) {
  const t = useT()
  const steps = [t("Pack", "Chọn gói"), t("Transfer", "Chuyển khoản"), t("Download", "Tải về")]
  return (
    <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
      {steps.map((s, i) => (
        <li key={s} className={i + 1 === at ? "font-semibold text-foreground" : i + 1 < at ? "text-muted-foreground" : "text-muted-foreground/60"}>
          <span className="mr-1.5 font-mono">{i + 1 < at ? "✓" : i + 1}</span>{s}
        </li>
      ))}
    </ol>
  )
}

/** What the link asks for: a tier on sale, and for Personal a province on sale. Null when it asks for nothing valid. */
function wanted(q: URLSearchParams): Want | null {
  const tier = TIERS.find((x) => x.id === q.get("tier") && x.price > 0)
  if (!tier) return null
  if (tier !== personalTier) return { tier, edition: null }
  const e = q.get("e") || ""
  return editionById.has(e) ? { tier, edition: e } : null
}
const sameAs = (st: HeritageStatus, w: Want) => st.tier === w.tier.id && (st.edition ?? null) === w.edition

function Pay() {
  const t = useT()
  const lang = useLang()
  const [want, setWant] = useState<Want | null>(null)
  const [key, setKey] = useState<Key | null>(null)
  const [st, setSt] = useState<HeritageStatus | null>(null)
  // An earlier order of this browser, paid, for something other than what the link asks for.
  const [earlier, setEarlier] = useState<(Key & { st: HeritageStatus }) | null>(null)
  const [state, setState] = useState<"loading" | "missing" | "ready">("loading")
  const [who, setWho] = useState<Buyer>(NO_BUYER)
  const [badField, setBadField] = useState<"name" | "email" | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const buyerMessage = useBuyerMessage()

  // The order from the link; else this browser's last order, if it is for the same pack; else a new one to start.
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const w = wanted(q)
    setWant(w)
    const fromLink = q.get("code") && q.get("t") ? { code: q.get("code")!, token: q.get("t")! } : null
    const k = fromLink ?? savedHeritage()
    if (!k) return setState(w ? "ready" : "missing")
    heritageStatus(k.code, k.token).then(
      (s) => {
        if (fromLink || !w || sameAs(s, w)) { setKey(k); setSt(s) }
        else if (s.status === "paid") setEarlier({ ...k, st: s })
        setState("ready")
      },
      () => { if (!fromLink) forgetHeritage(); setState(w ? "ready" : "missing") },
    )
  }, [])

  // While unpaid, ask every 4 seconds whether the money came in.
  useEffect(() => {
    if (!key || !st || st.status === "paid") return
    const id = setInterval(async () => {
      const s = await heritageStatus(key.code, key.token).catch(() => null)
      if (s && (s.status !== st.status || s.paid !== st.paid)) setSt(s)
    }, 4000)
    return () => clearInterval(id)
  }, [key, st])

  async function start(e: React.FormEvent) {
    e.preventDefault()
    if (!want) return
    const bad = buyerProblem(who)
    setBadField(bad)
    if (bad) { setError(buyerMessage(bad)); document.getElementById(`ds-${bad}`)?.focus(); return }
    setBusy(true)
    setError("")
    try {
      const { token, ...o } = await createHeritageOrder(want.tier.id, want.edition, lang, who)
      saveHeritage(o.code, token)
      setKey({ code: o.code, token })
      setSt(o)
    } catch (err) {
      const c = err instanceof ApiError ? err.code : "server"
      if (c === "name" || c === "email") setBadField(c)
      setError(c === "name" || c === "email" ? buyerMessage(c)
        : c === "network" ? t("Can't reach the server. Check your connection.", "Không kết nối được máy chủ. Kiểm tra mạng.")
        : c === "tier" || c === "edition" ? t("That pack isn't on sale. Pick one again.", "Gói này không bán. Hãy chọn lại.")
        : t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."))
    } finally {
      setBusy(false)
    }
  }

  // What is shown as bought: the order's own tier and province once there is one, else the link's.
  const tier = TIERS.find((x) => x.id === (st?.tier ?? want?.tier.id))
  const edition = editionById.get((st ? st.edition : want?.edition) ?? "")
  const paid = st?.status === "paid"
  const title = paid ? t("Payment received", "Đã nhận thanh toán")
    : edition ? t(`Buy the ${edition.short} pack`, `Mua bộ ${edition.short}`)
    : tier ? t(`Buy ${tierName(lang, tier)}`, `Mua gói ${tierName(lang, tier)}`) : t("Buy a Heritage pack", "Mua bộ Di sản")

  return (
    <main id="main" className="mx-auto max-w-[1180px] border-x px-5 py-12 sm:px-8 lg:px-12">
      <SiteLink to={edition ? `di-san/${edition.id}/` : "di-san/#goi"} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeftIcon className="size-4" aria-hidden="true" /> {edition ? <span lang="vi">{edition.short}</span> : t("Heritage", "Di sản")}
      </SiteLink>
      <h1 className="mt-4 text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">{title}</h1>
      <Steps at={paid ? 3 : st ? 2 : 1} />

      {state === "loading" && <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Loading…", "Đang tải…")}</p>}
      {state === "missing" && (
        <p className="mt-8 max-w-[34em] text-[14.5px] leading-relaxed text-muted-foreground">
          {t(<>No order here. Open the link you saved, or <SiteLink to="di-san/#tinh" className="text-foreground underline underline-offset-3">pick a province</SiteLink>.</>,
            <>Không có đơn nào ở đây. Mở link bạn đã lưu, hoặc <SiteLink to="di-san/#tinh" className="text-foreground underline underline-offset-3">chọn một tỉnh</SiteLink>.</>)}
        </p>
      )}
      {state === "ready" && (st && key ? (paid ? <Downloads st={st} k={key} /> : (
        <VietQrBox o={st} notes={[t("Once Rin confirms the transfer, the download buttons show up right here.", "Rin xác nhận khoản chuyển là nút tải hiện ngay trên trang này.")]}>
          <KeepLink code={key.code} token={key.token} path="di-san/pay/"
            note={t("Save this link: once the transfer is confirmed, it opens your downloads, on this or any other device, now or later. No email is sent with it.",
              "Lưu link này lại: khi tiền được xác nhận, nó mở trang tải file, trên máy này hay máy khác, bây giờ hay về sau. Không có email nào gửi kèm link này.")} />
          <button type="button" onClick={() => { forgetHeritage(); setWant(tier ? { tier, edition: st.edition } : null); setKey(null); setSt(null) }} className="justify-self-start text-[13px] text-muted-foreground underline underline-offset-2 hover:text-foreground">
            {t("Start over with a new code", "Làm lại với mã mới")}
          </button>
        </VietQrBox>
      )) : want ? (
        <form onSubmit={start} className="mt-8 grid max-w-[36em] gap-5 rounded-2xl border bg-card p-6">
          <div className="flex items-start gap-4">
            {edition && <img src={coverSrc(edition)} alt="" width={96} height={96} className="size-24 shrink-0 rounded-xl bg-muted/40" />}
            <div className="min-w-0">
              <span className="text-[13px] text-muted-foreground">{tierName(lang, want.tier)}</span>
              <p lang={edition ? "vi" : undefined} className="text-[18px] leading-tight font-semibold tracking-tight">
                {edition ? edition.name : t(`Every province: ${EDITIONS.length} today, and those still to come`, `Mọi tỉnh: ${EDITIONS.length} tỉnh, thành hiện có và các tỉnh ra sau`)}
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[30px] leading-none font-bold tracking-tight">{vnd(want.tier.price)}</span>
                {lang === "en" && USD[want.tier.id] && <span className="font-mono text-[12px] text-muted-foreground">≈ US${USD[want.tier.id]}</span>}
              </div>
            </div>
          </div>
          <p className="text-[13.5px] leading-relaxed text-muted-foreground">{tierUse(lang, want.tier)}</p>
          <ul className="grid gap-1.5 text-[13.5px]">
            {(edition ? [
              t(`${edition.icons.length} illustrated icons, SVG and PNG, with small versions`, `${edition.icons.length} icon minh hoạ, SVG và PNG, kèm bản nhỏ`),
              t(`${edition.seals.length} seals in 3 styles`, `${edition.seals.length} con dấu, 3 kiểu`),
              t("React components and a manifest", "Component React và file manifest"),
            ] : [
              t(`One zip per province, ${EDITIONS.length} today; new provinces show up on the same link`, `Mỗi tỉnh một file zip, hiện có ${EDITIONS.length}; tỉnh mới ra sẽ hiện ở cùng link`),
              t("Icons, seals, PNGs and React components in each", "Mỗi zip có icon, con dấu, PNG và component React"),
              t("The license is in every zip", "Giấy phép nằm trong mỗi file zip"),
            ]).map((x) => <li key={x} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{x}</li>)}
          </ul>
          <BuyerFields id="ds" value={who} onChange={(b) => { setWho(b); setBadField(null); setError("") }} invalid={badField} />
          <p className="text-[13.5px] leading-relaxed text-muted-foreground">
            {t("You get a VietQR code with the amount and a payment code filled in. Scan it with any Vietnamese bank app. Rin checks the account and confirms by hand, usually within a few hours (8am–10pm, Vietnam time); the downloads then show up on this page by themselves.",
              "Bạn nhận một mã VietQR đã điền sẵn số tiền và mã thanh toán. Quét bằng app ngân hàng nào cũng được. Rin kiểm tra tài khoản và xác nhận bằng tay, thường trong vài giờ (8h–22h); xác nhận xong là nút tải tự hiện trên trang này.")}
          </p>
          {error && <p id="ds-err" role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{error}</p>}
          <button disabled={busy} className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
            {busy ? <LoaderIcon className="size-4 animate-spin" aria-hidden="true" /> : null}
            {t("Get the payment code", "Lấy mã thanh toán")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
          <p className="text-[12.5px] text-muted-foreground">
            {t(<>Not MIT: each pack allows its own range of uses. Questions first? See the <SiteLink to="license/" className="underline underline-offset-2">license</SiteLink>.</>,
              <>Không theo giấy phép MIT: mỗi gói cho một phạm vi dùng riêng. Cần hỏi trước? Xem <SiteLink to="license/" className="underline underline-offset-2">giấy phép</SiteLink>.</>)}
          </p>
          {earlier && (
            <p className="border-t pt-4 text-[13px] text-muted-foreground">
              {t("You paid for ", "Bạn đã trả tiền đơn ")}<span className="font-mono">{earlier.st.code}</span>
              {t(" on this browser before. ", " trên trình duyệt này. ")}
              <a href={`${href(lang, "di-san/pay/")}?code=${earlier.code}&t=${earlier.token}`} className="text-foreground underline underline-offset-3">{t("Open its downloads", "Mở trang tải của đơn đó")}</a>
            </p>
          )}
        </form>
      ) : (
        <p className="mt-8 max-w-[34em] text-[14.5px] leading-relaxed text-muted-foreground">
          {t(<>That pack isn't on sale. <SiteLink to="di-san/#goi" className="text-foreground underline underline-offset-3">Pick one</SiteLink>.</>,
            <>Gói này không bán. <SiteLink to="di-san/#goi" className="text-foreground underline underline-offset-3">Chọn lại</SiteLink>.</>)}
        </p>
      ))}
    </main>
  )
}

function Downloads({ st, k }: { st: HeritageStatus; k: Key }) {
  const t = useT()
  const lang = useLang()
  const tier = TIERS.find((x) => x.id === st.tier)
  const packs = st.packs ?? []
  return (
    <div className="mt-8 grid max-w-[40em] gap-5">
      <p className="flex items-start gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-4 py-3.5 text-[14.5px] leading-relaxed">
        <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
        <span>
          {t(`${vnd(st.paid)} arrived for ${st.code}${tier ? ` (${tierName(lang, tier)})` : ""}. Thank you. Download below; the license is in each zip.`,
            `Đơn ${st.code}${tier ? ` (gói ${tierName(lang, tier)})` : ""} đã nhận ${vnd(st.paid)}. Cảm ơn bạn. Tải file ở dưới; giấy phép nằm trong mỗi file zip.`)}
        </span>
      </p>
      <ul className="grid gap-px overflow-hidden rounded-xl border bg-border">
        {packs.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 bg-card px-4 py-2.5">
            <span className="min-w-0">
              <span lang="vi" className="font-medium">{p.name}</span>
              <span className="ml-2 font-mono text-[11.5px] text-muted-foreground">v{p.version}</span>
            </span>
            <a href={zipUrl(k.code, k.token, p.id)} download
              className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border bg-background px-3 text-[13px] font-medium transition-colors hover:border-gold">
              <DownloadIcon className="size-3.5" aria-hidden="true" /> {t("Zip", "Tải zip")}
            </a>
          </li>
        ))}
      </ul>
      {packs.length > 1 && <p className="text-[13px] text-muted-foreground">{t("New provinces appear in this list when they come out. Come back with the same link.", "Tỉnh mới ra sẽ hiện thêm trong danh sách này. Quay lại bằng đúng link này.")}</p>}
      <KeepLink code={k.code} token={k.token} path="di-san/pay/"
        note={t("This link is your key to the files: save it to download them again later, on any device. No email is sent with it.",
          "Link này là chìa khoá tải file: lưu lại để tải lại về sau, trên máy nào cũng được. Không có email nào gửi kèm link này.")} />
    </div>
  )
}
