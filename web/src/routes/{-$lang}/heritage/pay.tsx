// /heritage/pay/: the Di sản cart, paid by VietQR or on Polar. Lists what is in the cart (Personal provinces, or one
// tier that opens every province; @/lib/heritage-cart), asks the buyer's name and email, makes one order
// for all of it (one payment code and QR) and sends the buyer to the order page (/order/), which shows
// the QR and waits for the owner to confirm the transfer on /stats/orders/; with Polar picked, the buyer
// goes straight to its checkout and comes back to the order page. Once paid, this page lists
// the zips to download.
//   ?tier=personal&e=<id>[,<id>…], ?tier=commercial   links from before the cart, and "start over" on the
//                                              order page: put that in the cart, then show it
//   ?code=VNH…&t=…                             an order (an unpaid one opens on its order page): that link
//                                              is the only key, no email carries it
// Prerendered empty and noindex; everything happens in the browser. Server: worker/heritage.js.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowRightIcon, CheckCircle2Icon, CheckIcon, DownloadIcon, LoaderIcon, XIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { CARD, FOCUS, PAGE, PILL, PILL_INK, PageTop, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { ALERT, BackPill, NOTICE, StepRow } from "@/components/site/sponsor-steps"
import { BuyerFields, NO_BUYER, buyerProblem, useBuyerMessage, type Buyer } from "@/components/site/buyer-fields"
import { PayMethodNote, PayMethodPicker, usePayMethod, usePolar, type PayMethod } from "@/components/site/pay-method"
import { openSignIn } from "@/components/site/account"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { EDITIONS, TIERS, allTiers, coverSrc, editionById, fullPrice, offOf, personalTier, priceNow, tierName, tierUse, vnd } from "@/content/heritage"
import { priceIn, type Price } from "@/content/sponsor"
import {
  ApiError, createHeritageOrder, forgetHeritage, heritageStatus, saveHeritage, savedHeritage, zipUrl, type HeritageStatus,
} from "@/lib/heritage-api"
import { owns, refreshLibrary, useLibrary, useMe } from "@/lib/account"
import { cart, count, gapOf, linesOf, total, useCart } from "@/lib/heritage-cart"
import { useSale } from "@/lib/heritage-sale"
import { goToPolar } from "@/lib/order-api"
import { href, longDate, useLang, useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/heritage/pay")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "heritage/pay/", noindex: true,
      title: vi ? "Giỏ Di sản và thanh toán · vnlogos" : "Heritage cart and payment · vnlogos",
      description: vi ? "Thanh toán một lần cho cả giỏ bộ icon Di sản, bằng VietQR hoặc Polar." : "Pay once for the whole cart of Heritage packs, by VietQR or on Polar.",
    })
  },
  component: Pay,
})

type Key = { code: string; token: string }

function Steps({ at }: { at: 1 | 2 | 3 }) {
  const t = useT()
  return <StepRow at={at} steps={[t("Cart", "Giỏ hàng"), t("Payment", "Thanh toán"), t("Download", "Tải về")]} />
}

/** A link from before the cart (?tier=…&e=…, or e=a,b,c from "start over") goes into the cart. True when it asked for something. */
function fromOldLink(q: URLSearchParams) {
  const tier = TIERS.find((x) => x.id === q.get("tier") && x.price > 0)
  if (!tier) return false
  if (tier !== personalTier) cart.setAll(tier.id)
  else (q.get("e") || "").split(",").forEach((e) => cart.add(e))
  return true
}

function Pay() {
  const t = useT()
  const lang = useLang()
  const c = useCart()
  const [key, setKey] = useState<Key | null>(null)
  const [st, setSt] = useState<HeritageStatus | null>(null)
  // This browser's last order, paid: a way back to its downloads under the cart.
  const [earlier, setEarlier] = useState<(Key & { st: HeritageStatus }) | null>(null)
  const [state, setState] = useState<"loading" | "ready">("loading")
  const [who, setWho] = useState<Buyer>(NO_BUYER)
  const [badField, setBadField] = useState<"name" | "email" | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  // The provinces picked before switching to a tier for every province, to bring back when switching back.
  const kept = useRef<string[]>([])
  const me = useMe()
  const lib = useLibrary()
  // Signed in: the buyer fields start from the account.
  useEffect(() => {
    if (me?.user) setWho((w) => (w.name || w.email ? w : { name: me.user!.name, email: me.user!.email }))
  }, [me?.user])
  // Provinces the account already has leave the cart, with a word on why.
  const [dropped, setDropped] = useState<string[]>([])
  useEffect(() => {
    if (!lib) return
    const have = c.editions.filter((e) => owns(lib, e))
    if (!have.length) return
    have.forEach((e) => cart.remove(e))
    setDropped((d) => [...new Set([...d, ...have])])
  }, [lib, c.editions])
  const buyerMessage = useBuyerMessage()
  const polar = usePolar("heritage")
  const [method, setMethod] = usePayMethod(polar)
  const navigate = useNavigate()
  // An unpaid order is paid on the order page: the QR, the bank details and the wait live there.
  const toOrder = (k: Key, pay?: PayMethod) => navigate({ to: href(lang, "order/") as never, search: { code: k.code, t: k.token, ...(pay ? { pay } : {}) } as never, replace: true })

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const fromLink = q.get("code") && q.get("t") ? { code: q.get("code")!, token: q.get("t")! } : null
    if (!fromLink && fromOldLink(q)) history.replaceState(history.state, "", location.pathname)
    const k = fromLink ?? savedHeritage()
    if (!k) return setState("ready")
    heritageStatus(k.code, k.token).then(
      (s) => {
        if (fromLink) {
          if (s.status !== "paid") return toOrder(k)
          setKey(k); setSt(s)
        } else if (s.status === "paid") setEarlier({ ...k, st: s })
        setState("ready")
      },
      () => { if (!fromLink) forgetHeritage(); setState("ready") },
    )
  }, [])

  const sale = useSale()
  const lines = linesOf(c, sale)
  const off = lines.length === 1 ? offOf(lines[0].tier, sale) : 0
  const sum = total(lines)
  const n = count(c)

  function pickAll(tier: string | null) {
    if (tier) {
      if (!c.all) kept.current = c.editions
      cart.setAll(tier)
    } else {
      cart.setAll(null)
      kept.current.forEach((e) => cart.add(e))
    }
    setError("")
  }

  async function start(e: React.FormEvent) {
    e.preventDefault()
    if (!lines.length) return
    const bad = buyerProblem(who)
    setBadField(bad)
    if (bad) { setError(buyerMessage(bad)); document.getElementById(`ds-${bad}`)?.focus(); return }
    setBusy(true)
    setError("")
    try {
      const { token, ...o } = await createHeritageOrder(lines.map((l) => ({ tier: l.tier.id, edition: l.edition })), lang, who)
      saveHeritage(o.code, token)
      cart.clear()
      // Without a checkout to go to, the order page has the button to try again, and the QR.
      if (method === "polar") await goToPolar(o.code, token).catch(() => toOrder({ code: o.code, token }, method))
      else toOrder({ code: o.code, token }, method)
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "server"
      if (code === "name" || code === "email") setBadField(code)
      if (code === "owned") void refreshLibrary()
      setError(code === "name" || code === "email" ? buyerMessage(code)
        : code === "network" ? t("Can't reach the server. Check your connection.", "Không kết nối được máy chủ. Kiểm tra mạng.")
        : code === "owned" ? t("Your account already has some of this. It's been taken out of the cart; check it and try again.", "Tài khoản của bạn đã có một phần trong giỏ. Phần đó đã được bỏ ra; xem lại rồi thử lại.")
        : code === "tier" || code === "edition" || code === "mix" || code === "items" ? t("Something in the cart isn't on sale any more. Check it and try again.", "Có món trong giỏ không còn bán. Xem lại giỏ rồi thử lại.")
        : t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."))
    } finally {
      setBusy(false)
    }
  }

  const paid = st?.status === "paid"
  const one = lines.length === 1 && lines[0].edition ? editionById.get(lines[0].edition) : undefined
  const title = paid ? t("Payment received", "Đã nhận thanh toán") : t("Your cart", "Giỏ của bạn")

  return (
    <main id="main" className={cn(PAGE, "min-h-[70vh]")}>
      <BackPill to={one ? `heritage/${one.id}/` : "heritage/#provinces"}>{one ? <span lang="vi">{one.short}</span> : t("Heritage", "Di sản")}</BackPill>
      <PageTop className="pt-5" title={title} />
      <Steps at={paid ? 3 : 1} />

      {state === "loading" && <p className="mt-7 flex items-center gap-2 text-[15px] text-muted-foreground"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Loading…", "Đang tải…")}</p>}
      {state === "ready" && (st && key ? <Downloads st={st} k={key} /> : (
        <div className="mt-[26px] grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
          <section aria-label={t("In the cart", "Trong giỏ")} className={cn(TRAY, "grid gap-2")}>
            {personalTier && allTiers.length > 0 && (
              <div role="radiogroup" aria-label={t("What to buy", "Mua theo")} className="flex flex-wrap gap-0.5">
                {[{ id: null as string | null, label: t("Province by province", "Từng tỉnh"), price: priceNow(personalTier, sale), each: true },
                  ...allTiers.map((x) => ({ id: x.id, label: tierName(lang, x), price: priceNow(x, sale), each: false }))].map((o) => {
                  const on = (c.all ?? null) === o.id
                  return (
                    <button key={o.id ?? "one"} type="button" role="radio" aria-checked={on} onClick={() => pickAll(o.id)}
                      className={cn("ds-press flex min-h-[62px] flex-[1_1_150px] flex-col items-start justify-center rounded-[27px] px-5 py-2.5 text-left", FOCUS, on ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>
                      <span className="text-[14.5px] font-semibold">{o.label}</span>
                      <span className={cn("text-[12.5px] tabular-nums", on ? "opacity-80" : "text-muted-foreground")}>{o.each ? t(`${priceIn(lang, o.price)} a province`, `${priceIn(lang, o.price)} mỗi tỉnh`) : t(`${priceIn(lang, o.price)}, every province`, `${priceIn(lang, o.price)}, mọi tỉnh`)}</span>
                    </button>
                  )
                })}
              </div>
            )}

            {dropped.length > 0 && (
              <p role="status" className={cn(CARD, "ds-fade px-5 py-4 text-[14px] leading-relaxed")}>
                {t("Taken out of the cart, already in your account: ", "Đã bỏ khỏi giỏ vì tài khoản đã có: ")}
                <span lang="vi" className="font-medium">{dropped.map((e) => editionById.get(e)?.short ?? e).join(", ")}</span>.{" "}
                <SiteLink to="account/" className="underline underline-offset-3">{t("Download them", "Tải về")}</SiteLink>
              </p>
            )}
            {lines.length === 0 ? (
              <div className={cn(CARD, "ds-fade px-6 py-14 text-center")}>
                <p className="text-[22px] font-bold tracking-[-.5px]">{t("The cart is empty", "Giỏ đang trống")}</p>
                <p className="mx-auto mt-1.5 max-w-[34em] text-[15px] text-muted-foreground">{t("Add provinces from the shop, or pick a pack for every province above.", "Thêm tỉnh từ trang Di sản, hoặc chọn một gói cho mọi tỉnh ở trên.")}</p>
                <SiteLink to="heritage/#provinces" className={cn(PILL_INK, "ds-press mt-5")}>
                  {t("Pick provinces", "Chọn tỉnh")} <ArrowRightIcon className="size-4" aria-hidden="true" />
                </SiteLink>
              </div>
            ) : (
              <ul className="grid gap-2">
                {lines.map((l, i) => {
                  const e = l.edition ? editionById.get(l.edition) : undefined
                  return (
                    <li key={l.edition ?? l.tier.id} className={cn(CARD, "ds-rise flex items-center gap-4 p-3 pr-4 max-sm:gap-3")} style={{ "--i": i } as React.CSSProperties}>
                      {e ? <img src={coverSrc(e)} alt="" width={64} height={64} className="size-16 shrink-0 rounded-[17px] bg-well object-cover" />
                        : <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-[17px] bg-well text-[20px] font-bold tabular-nums">{EDITIONS.length}</span>}
                      <div className="min-w-0 flex-1">
                        <p lang={e ? "vi" : undefined} className="truncate text-[15.5px] font-semibold">{e ? e.name : t(`Every province: ${EDITIONS.length} today, and those to come`, `Mọi tỉnh: ${EDITIONS.length} tỉnh hiện có và các tỉnh ra sau`)}</p>
                        <p className="text-[12.5px] text-muted-foreground">
                          {tierName(lang, l.tier)} · {e ? t(`${e.icons.length} icons, ${e.seals.length} seals`, `${e.icons.length} icon, ${e.seals.length} con dấu`) : tierUse(lang, l.tier)}
                        </p>
                      </div>
                      <span className="shrink-0 text-[15px] font-semibold tabular-nums">{priceIn(lang, l.price)}</span>
                      {e && (
                        <button type="button" onClick={() => cart.remove(e.id)} aria-label={t(`Take ${e.short} out`, `Bỏ ${e.short} khỏi giỏ`)}
                          className="ds-press -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground">
                          <XIcon className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            {lines.length > 0 && !c.all && (
              <SiteLink to="heritage/#provinces" className={cn(PILL, "w-fit bg-card hover:bg-card/60")}>
                {t("Add another province", "Thêm tỉnh khác")}
              </SiteLink>
            )}
          </section>

          <form onSubmit={start} className={cn(TRAY, "lg:sticky lg:top-20")}><div className={cn(CARD, "grid gap-5 p-6")}>
            <div>
              <span className="text-[13.5px] font-semibold text-muted-foreground">{c.all ? t("One pack", "Một gói") : t(`${n} ${n === 1 ? "province" : "provinces"}`, `${n} tỉnh`)}</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span key={sum.vnd} className={`ds-b${n % 2} inline-block text-[40px] leading-none font-bold tracking-tight tabular-nums`}>{priceIn(lang, sum)}</span>
                {off > 0 && <s className="text-sm text-muted-foreground">{priceIn(lang, fullPrice(lines[0].tier))}</s>}
              </div>
              {off > 0 && sale && <p className="mt-2 text-[13.5px] font-semibold">{t(`New Year price: ${off}% off until ${longDate(sale.to, lang)}.`, `Giá Năm mới: giảm ${off}% đến hết ${longDate(sale.to, lang)}.`)}</p>}
              {/* A Vietnamese bank app sends đồng, whatever the language. */}
              {lang !== "vi" && method === "qr" && lines.length > 0 && <p className="mt-2 text-[13px] text-muted-foreground">{t(`${vnd(sum.vnd)} by bank QR`, `${vnd(sum.vnd)} khi quét mã QR`)}</p>}
              <Nudge sum={sum} n={n} all={Boolean(c.all)} onPick={pickAll} />
            </div>
            <ul className="grid gap-1.5 text-[13.5px]">
              {[t("SVG and transparent PNG, with React components", "SVG, PNG nền trong suốt, kèm component React"),
                t("The license is in every zip", "Giấy phép nằm trong mỗi file zip"),
                t("One payment for the whole cart", "Thanh toán một lần cho cả giỏ")].map((x) => <li key={x} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{x}</li>)}
            </ul>
            {me?.user ? (
              <p className="flex items-center gap-2 rounded-[14px] bg-well px-3.5 py-2.5 text-[13.5px] text-muted-foreground">
                <CheckIcon className="size-4 shrink-0" aria-hidden="true" />
                <span>{t("Kept in your account", "Đơn được lưu vào tài khoản")} <b className="font-medium text-foreground">{me.user.email || me.user.name}</b></span>
              </p>
            ) : me && me.providers.length > 0 ? (
              <p className="text-[13px] text-muted-foreground">
                {t("Want it in an account, to download again anywhere? ", "Muốn giữ đơn trong tài khoản, tải lại ở đâu cũng được? ")}
                <button type="button" onClick={openSignIn} className="font-medium text-foreground underline underline-offset-3">{t("Sign in", "Đăng nhập")}</button>
                {t(" (the cart stays).", " (giỏ vẫn giữ nguyên).")}
              </p>
            ) : null}
            <BuyerFields id="ds" value={who} onChange={(b) => { setWho(b); setBadField(null); setError("") }} invalid={badField} />
            <PayMethodPicker value={method} onChange={(m) => { setMethod(m); setError("") }} polar={polar} />
            <PayMethodNote method={method} />
            {error && <p id="ds-err" role="alert" className={ALERT}>{error}</p>}
            <button disabled={busy || !lines.length} className={cn(PILL_INK, "ds-press ds-shine")}>
              {busy ? <LoaderIcon className="size-4 animate-spin" aria-hidden="true" /> : null}
              {method === "polar" ? t("Continue to Polar", "Tiếp tục với Polar") : t("Show the QR code", "Hiện mã QR")} <ArrowRightIcon className="size-4" aria-hidden="true" />
            </button>
            <p className="text-[12.5px] text-muted-foreground">
              {t(<>Not MIT: each pack allows its own range of uses. See the <SiteLink to="license/" className="underline underline-offset-2">license</SiteLink>.</>,
                <>Không theo giấy phép MIT: mỗi gói cho một phạm vi dùng riêng. Xem <SiteLink to="license/" className="underline underline-offset-2">giấy phép</SiteLink>.</>)}
            </p>
            {earlier && (
              <p className="rounded-[14px] bg-well px-3.5 py-3 text-[13px] text-muted-foreground">
                {t("You paid for ", "Bạn đã trả tiền đơn ")}<span className="font-mono">{earlier.st.code}</span>
                {t(" on this browser before. ", " trên trình duyệt này. ")}
                <a href={`${href(lang, "heritage/pay/")}?code=${earlier.code}&t=${earlier.token}`} className="text-foreground underline underline-offset-3">{t("Open its downloads", "Mở trang tải của đơn đó")}</a>
              </p>
            )}
          </div></form>
        </div>
      ))}
    </main>
  )
}

/** From three provinces up, a word on the tier for every province; only words, the buyer switches. */
function Nudge({ sum, n, all, onPick }: { sum: Price; n: number; all: boolean; onPick: (tier: string) => void }) {
  const t = useT()
  const lang = useLang()
  const sale = useSale()
  const commercial = TIERS.find((x) => x.id === "commercial")
  if (all || !commercial || n < 3) return null
  const whole = priceNow(commercial, sale)
  const gap = gapOf(whole, sum)
  return (
    <p className="ds-fade mt-3 rounded-[14px] bg-well px-3.5 py-2.5 text-[13.5px] leading-relaxed">
      {(lang === "vi" ? gap.vnd : gap.usd) > 0 ? t(`${priceIn(lang, gap)} more is ${tierName(lang, commercial)}: every province, for work too. `, `Thêm ${priceIn(lang, gap)} là có gói ${tierName(lang, commercial)}: mọi tỉnh, dùng cả cho việc thương mại. `)
        : t(`That is more than ${tierName(lang, commercial)} (${priceIn(lang, whole)}), which has every province and allows work use. `, `Đã quá giá gói ${tierName(lang, commercial)} (${priceIn(lang, whole)}): có mọi tỉnh và dùng được cho việc thương mại. `)}
      <button type="button" onClick={() => onPick(commercial.id)} className="font-medium underline underline-offset-3">{t("Switch", "Đổi sang gói này")}</button>
    </p>
  )
}

function Downloads({ st, k }: { st: HeritageStatus; k: Key }) {
  const t = useT()
  const lang = useLang()
  const tier = TIERS.find((x) => x.id === st.tier)
  const packs = st.packs ?? []
  return (
    <div className={cn(TRAY, "mt-[26px] grid gap-2")}>
      <p className={cn(NOTICE, CARD, "ds-pop px-5 py-5")}>
        <CheckCircle2Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <span>
          {t(`${vnd(st.paid)} arrived for ${st.code}${tier ? ` (${tierName(lang, tier)})` : ""}. Thank you. Download below; the license is in each zip.`,
            `Đơn ${st.code}${tier ? ` (gói ${tierName(lang, tier)})` : ""} đã nhận ${vnd(st.paid)}. Cảm ơn bạn. Tải file ở dưới; giấy phép nằm trong mỗi file zip.`)}
        </span>
      </p>
      <ul className={cn(CARD, "grid gap-1 p-2")}>
        {packs.map((p, i) => (
          <li key={p.id} className="ds-rise flex items-center justify-between gap-3 rounded-[19px] py-1.5 pr-1.5 pl-4 odd:bg-well" style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>
            <span className="min-w-0">
              <span lang="vi" className="font-semibold">{p.name}</span>
              <span className="ml-2 text-[13px] tabular-nums text-muted-foreground">v{p.version}</span>
            </span>
            <a href={zipUrl(k.code, k.token, p.id)} download className={cn(PILL, "shrink-0")}>
              <DownloadIcon aria-hidden="true" /> {t("Zip", "Tải zip")}
            </a>
          </li>
        ))}
      </ul>
      {tier && tier !== personalTier && <p className="px-4 py-1.5 text-[13.5px] text-muted-foreground">{t("New provinces appear in this list when they come out. Come back with the same link.", "Tỉnh mới ra sẽ hiện thêm trong danh sách này. Quay lại bằng đúng link này.")}</p>}
      <div className={cn(CARD, "p-2")}><KeepLink code={k.code} token={k.token} path="heritage/pay/"
        note={t("This link is your key to the files: save it to download them again later, on any device. No email is sent with it.",
          "Link này là chìa khoá tải file: lưu lại để tải lại về sau, trên máy nào cũng được. Không có email nào gửi kèm link này.")} /></div>
    </div>
  )
}
