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
import { ArrowLeftIcon, ArrowRightIcon, CheckCircle2Icon, CheckIcon, DownloadIcon, LoaderIcon, XIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { BuyerFields, NO_BUYER, buyerProblem, useBuyerMessage, type Buyer } from "@/components/site/buyer-fields"
import { PayMethodNote, PayMethodPicker, usePolar, type PayMethod } from "@/components/site/pay-method"
import { CartFlow } from "@/components/site/heritage-motion"
import { openSignIn } from "@/components/site/account"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { EDITIONS, TIERS, USD, allTiers, coverSrc, editionById, personalTier, tierName, tierUse, vnd } from "@/content/heritage"
import {
  ApiError, createHeritageOrder, forgetHeritage, heritageStatus, saveHeritage, savedHeritage, zipUrl, type HeritageStatus,
} from "@/lib/heritage-api"
import { owns, refreshLibrary, useLibrary, useMe } from "@/lib/account"
import { cart, count, linesOf, total, useCart } from "@/lib/heritage-cart"
import { goToPolar } from "@/lib/order-api"
import { href, useLang, useT } from "@/lib/i18n"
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
  const steps = [t("Cart", "Giỏ hàng"), t("Payment", "Thanh toán"), t("Download", "Tải về")]
  return (
    <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
      {steps.map((s, i) => (
        <li key={s} aria-current={i + 1 === at ? "step" : undefined} className={i + 1 === at ? "font-semibold text-foreground" : "text-muted-foreground"}>
          <span className="mr-1.5 font-mono">{i + 1 < at ? "✓" : i + 1}</span>{s}
        </li>
      ))}
    </ol>
  )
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
  const [method, setMethod] = useState<PayMethod>("qr")
  const navigate = useNavigate()
  // An unpaid order is paid on the order page: the QR, the bank details and the wait live there.
  const toOrder = (k: Key, pay?: PayMethod) => navigate({ to: href(lang, "order/") as never, search: { code: k.code, t: k.token, ...(pay === "polar" ? { pay } : {}) } as never, replace: true })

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

  const lines = linesOf(c)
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
      else toOrder({ code: o.code, token })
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
  // The dots run faster the fuller the cart: 7 s a step when empty, down to 2 s.
  const pace = Math.max(2, 7 - n * 0.8)

  return (
    <main id="main" className="relative isolate frame mx-auto max-w-frame overflow-clip border-x px-5 py-12 sm:px-8 lg:px-12">
      {!paid && <CartFlow pace={pace} />}
      <SiteLink to={one ? `heritage/${one.id}/` : "heritage/#provinces"} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeftIcon className="size-4" aria-hidden="true" /> {one ? <span lang="vi">{one.short}</span> : t("Heritage", "Di sản")}
      </SiteLink>
      <h1 className="mt-4 text-[clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-tight">{title}</h1>
      <Steps at={paid ? 3 : 1} />

      {state === "loading" && <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Loading…", "Đang tải…")}</p>}
      {state === "ready" && (st && key ? <Downloads st={st} k={key} /> : (
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
          <section aria-label={t("In the cart", "Trong giỏ")} className="grid gap-4">
            {personalTier && allTiers.length > 0 && (
              <div role="radiogroup" aria-label={t("What to buy", "Mua theo")} className="flex flex-wrap gap-1 rounded-xl border bg-card/80 p-1 backdrop-blur">
                {[{ id: null as string | null, label: t("Province by province", "Từng tỉnh"), price: personalTier.price, each: true },
                  ...allTiers.map((x) => ({ id: x.id, label: tierName(lang, x), price: x.price, each: false }))].map((o) => {
                  const on = (c.all ?? null) === o.id
                  return (
                    <button key={o.id ?? "one"} type="button" role="radio" aria-checked={on} onClick={() => pickAll(o.id)}
                      className={cn("ds-press flex flex-[1_1_140px] flex-col items-start rounded-lg px-3 py-2 text-left", on ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>
                      <span className="text-[13.5px] font-semibold">{o.label}</span>
                      <span className={cn("text-[12px] tabular-nums", on ? "opacity-80" : "text-muted-foreground")}>{o.each ? t(`${vnd(o.price)} a province`, `${vnd(o.price)} mỗi tỉnh`) : t(`${vnd(o.price)}, every province`, `${vnd(o.price)}, mọi tỉnh`)}</span>
                    </button>
                  )
                })}
              </div>
            )}

            {dropped.length > 0 && (
              <p role="status" className="ds-fade rounded-xl border border-gold/50 bg-gold/[.06] px-4 py-3 text-[13.5px] leading-relaxed">
                {t("Taken out of the cart, already in your account: ", "Đã bỏ khỏi giỏ vì tài khoản đã có: ")}
                <span lang="vi" className="font-medium">{dropped.map((e) => editionById.get(e)?.short ?? e).join(", ")}</span>.{" "}
                <SiteLink to="account/" className="underline underline-offset-3">{t("Download them", "Tải về")}</SiteLink>
              </p>
            )}
            {lines.length === 0 ? (
              <div className="ds-fade rounded-2xl border border-dashed bg-card/70 p-8 text-center backdrop-blur">
                <p className="text-[16px] font-semibold">{t("The cart is empty", "Giỏ đang trống")}</p>
                <p className="mx-auto mt-1.5 max-w-[30em] text-[14px] text-muted-foreground">{t("Add provinces from the shop, or pick a pack for every province above.", "Thêm tỉnh từ trang Di sản, hoặc chọn một gói cho mọi tỉnh ở trên.")}</p>
                <SiteLink to="heritage/#provinces" className="ds-press mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/85">
                  {t("Pick provinces", "Chọn tỉnh")} <ArrowRightIcon className="size-4" aria-hidden="true" />
                </SiteLink>
              </div>
            ) : (
              <ul className="grid gap-2">
                {lines.map((l, i) => {
                  const e = l.edition ? editionById.get(l.edition) : undefined
                  return (
                    <li key={l.edition ?? l.tier.id} className="ds-rise flex items-center gap-4 rounded-2xl border bg-card/85 p-3 pr-4 backdrop-blur" style={{ "--i": i } as React.CSSProperties}>
                      {e ? <img src={coverSrc(e)} alt="" width={64} height={64} className="size-16 shrink-0 rounded-xl bg-muted/40 object-cover" />
                        : <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-gold/[.08] font-mono text-[18px] font-bold text-gold">{EDITIONS.length}</span>}
                      <div className="min-w-0 flex-1">
                        <p lang={e ? "vi" : undefined} className="truncate text-[15.5px] font-semibold">{e ? e.name : t(`Every province: ${EDITIONS.length} today, and those to come`, `Mọi tỉnh: ${EDITIONS.length} tỉnh hiện có và các tỉnh ra sau`)}</p>
                        <p className="text-[12.5px] text-muted-foreground">
                          {tierName(lang, l.tier)} · {e ? t(`${e.icons.length} icons, ${e.seals.length} seals`, `${e.icons.length} icon, ${e.seals.length} con dấu`) : tierUse(lang, l.tier)}
                        </p>
                      </div>
                      <span className="shrink-0 text-[15px] font-semibold tabular-nums">{vnd(l.price)}</span>
                      {e && (
                        <button type="button" onClick={() => cart.remove(e.id)} aria-label={t(`Take ${e.short} out`, `Bỏ ${e.short} khỏi giỏ`)}
                          className="ds-press -mr-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground">
                          <XIcon className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            {lines.length > 0 && !c.all && (
              <SiteLink to="heritage/#provinces" className="inline-flex w-fit items-center gap-1.5 text-[13.5px] text-muted-foreground underline underline-offset-3 hover:text-foreground">
                {t("Add another province", "Thêm tỉnh khác")}
              </SiteLink>
            )}
          </section>

          <form onSubmit={start} className="ds-ring grid gap-5 rounded-2xl border bg-card p-6 lg:sticky lg:top-20">
            <div>
              <span className="text-[13px] text-muted-foreground">{c.all ? t("One pack", "Một gói") : t(`${n} ${n === 1 ? "province" : "provinces"}`, `${n} tỉnh`)}</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span key={sum} className={`ds-b${n % 2} inline-block text-[34px] leading-none font-bold tracking-tight tabular-nums`}>{vnd(sum)}</span>
                {lang === "en" && lines.length > 0 && <span className="font-mono text-[12px] text-muted-foreground">≈ US${lines.reduce((x, l) => x + (USD[l.tier.id] ?? 0), 0)}</span>}
              </div>
              <Nudge sum={sum} n={n} all={Boolean(c.all)} onPick={pickAll} />
            </div>
            <ul className="grid gap-1.5 text-[13.5px]">
              {[t("SVG and transparent PNG, with React components", "SVG, PNG nền trong suốt, kèm component React"),
                t("The license is in every zip", "Giấy phép nằm trong mỗi file zip"),
                t("One payment for the whole cart", "Thanh toán một lần cho cả giỏ")].map((x) => <li key={x} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{x}</li>)}
            </ul>
            {me?.user ? (
              <p className="flex items-center gap-2 rounded-lg border px-3 py-2 text-[13px] text-muted-foreground">
                <CheckIcon className="size-4 shrink-0 text-gold" aria-hidden="true" />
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
            {error && <p id="ds-err" role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{error}</p>}
            <button disabled={busy || !lines.length} className="ds-press ds-shine flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/85 disabled:opacity-50">
              {busy ? <LoaderIcon className="size-4 animate-spin" aria-hidden="true" /> : null}
              {method === "polar" ? t("Continue to Polar", "Tiếp tục với Polar") : t("Show the QR code", "Hiện mã QR")} <ArrowRightIcon className="size-4" aria-hidden="true" />
            </button>
            <p className="text-[12.5px] text-muted-foreground">
              {t(<>Not MIT: each pack allows its own range of uses. See the <SiteLink to="license/" className="underline underline-offset-2">license</SiteLink>.</>,
                <>Không theo giấy phép MIT: mỗi gói cho một phạm vi dùng riêng. Xem <SiteLink to="license/" className="underline underline-offset-2">giấy phép</SiteLink>.</>)}
            </p>
            {earlier && (
              <p className="border-t pt-4 text-[13px] text-muted-foreground">
                {t("You paid for ", "Bạn đã trả tiền đơn ")}<span className="font-mono">{earlier.st.code}</span>
                {t(" on this browser before. ", " trên trình duyệt này. ")}
                <a href={`${href(lang, "heritage/pay/")}?code=${earlier.code}&t=${earlier.token}`} className="text-foreground underline underline-offset-3">{t("Open its downloads", "Mở trang tải của đơn đó")}</a>
              </p>
            )}
          </form>
        </div>
      ))}
    </main>
  )
}

/** From three provinces up, a word on the tier for every province; only words, the buyer switches. */
function Nudge({ sum, n, all, onPick }: { sum: number; n: number; all: boolean; onPick: (tier: string) => void }) {
  const t = useT()
  const lang = useLang()
  const commercial = TIERS.find((x) => x.id === "commercial")
  if (all || !commercial || n < 3) return null
  const gap = commercial.price - sum
  return (
    <p className="ds-fade mt-3 rounded-lg border border-gold/50 bg-gold/[.06] px-3 py-2 text-[13px] leading-relaxed">
      {gap > 0 ? t(`${vnd(gap)} more is ${tierName(lang, commercial)}: every province, for work too. `, `Thêm ${vnd(gap)} là có gói ${tierName(lang, commercial)}: mọi tỉnh, dùng cả cho việc thương mại. `)
        : t(`That is more than ${tierName(lang, commercial)} (${vnd(commercial.price)}), which has every province and allows work use. `, `Đã quá giá gói ${tierName(lang, commercial)} (${vnd(commercial.price)}): có mọi tỉnh và dùng được cho việc thương mại. `)}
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
    <div className="mt-8 grid max-w-[40em] gap-5">
      <p className="ds-pop flex items-start gap-2.5 rounded-xl border border-gold/60 bg-gold/[.06] px-4 py-3.5 text-[14.5px] leading-relaxed">
        <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
        <span>
          {t(`${vnd(st.paid)} arrived for ${st.code}${tier ? ` (${tierName(lang, tier)})` : ""}. Thank you. Download below; the license is in each zip.`,
            `Đơn ${st.code}${tier ? ` (gói ${tierName(lang, tier)})` : ""} đã nhận ${vnd(st.paid)}. Cảm ơn bạn. Tải file ở dưới; giấy phép nằm trong mỗi file zip.`)}
        </span>
      </p>
      <ul className="grid gap-px overflow-hidden rounded-xl border bg-border">
        {packs.map((p, i) => (
          <li key={p.id} className="ds-rise flex items-center justify-between gap-3 bg-card px-4 py-2.5" style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>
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
      {tier && tier !== personalTier && <p className="text-[13px] text-muted-foreground">{t("New provinces appear in this list when they come out. Come back with the same link.", "Tỉnh mới ra sẽ hiện thêm trong danh sách này. Quay lại bằng đúng link này.")}</p>}
      <KeepLink code={k.code} token={k.token} path="heritage/pay/"
        note={t("This link is your key to the files: save it to download them again later, on any device. No email is sent with it.",
          "Link này là chìa khoá tải file: lưu lại để tải lại về sau, trên máy nào cũng được. Không có email nào gửi kèm link này.")} />
    </div>
  )
}
