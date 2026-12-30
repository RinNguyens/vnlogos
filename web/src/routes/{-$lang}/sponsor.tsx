// /sponsor/ and /vi/sponsor/: the sponsor card first (who sees it, where it shows, how to book, the
// price), then the two other ways to help (Di sản packs, VietQR), then the details as questions.
// Settings: web/src/content/sponsor.ts. Motion: "Sponsor page" (.sp-*) in styles.css. The hero comes
// in once and the example card lands in its grid; numbers count up; the rest rises with the scroll
// where the browser can tie an animation to it, and is simply there where it can't.
import { useGifts } from "@/lib/gifts"
import { createFileRoute } from "@tanstack/react-router"
import { GiftIcon, ArrowRightIcon, CheckIcon, ExternalLinkIcon, PlusIcon, SearchIcon, TicketPercentIcon } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { LogoCard, LogoGrid, type Entry } from "@/components/site/logo-card"
import { CARD, FOCUS, NOTE, PAGE, PILL, PILL_INK, PageTop, SectionTop, TRAY, WELL } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { IconCoin, KindBadge, SponsorSlot, SponsorTile, usePromo, useSponsors } from "@/components/site/sponsor-card"
import { PREVIEWS, SAMPLES, SPONSOR, priceIn, promoDate, sponsorUrl } from "@/content/sponsor"
import { fromPrice, personalTier, priceNow, vnd } from "@/content/heritage"
import { useSale } from "@/lib/heritage-sale"
import { ALL, REPO, bankById, brandById, dishById, site } from "@/lib/data"
import { lineById } from "@/lib/lines"
import { useLang, useT, duo, tFor, toLang, LOCALE } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/sponsor")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "sponsor/",
      title: t("Sponsor and support vnlogos", "Tài trợ và ủng hộ vnlogos"),
      description: t("Book a sponsor card in the logo library Vietnamese developers open every day, buy the Heritage icon packs, or give any amount by VietQR. Everything else on vnlogos stays free.", "Đặt thẻ tài trợ trong thư viện logo mà dev Việt mở mỗi ngày, mua bộ icon Di sản, hoặc ủng hộ tuỳ tâm qua VietQR. Mọi thứ khác trên vnlogos vẫn miễn phí."),
    })
  },
  component: Sponsor,
})

const PAGES = ALL // one page per bank, brand, dish and line icon
const H3 = "text-[17px] font-bold tracking-[-.3px]"
const PRIMARY = cn(PILL_INK, "group")
const ARROW = "size-4 transition-transform duration-300 group-hover:translate-x-1"
const LINK = "text-foreground underline decoration-muted-foreground/50 underline-offset-3 transition-colors hover:decoration-foreground"

function Ticks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((x, i) => (
        <li key={i} className="grid grid-cols-[18px_minmax(0,1fr)] gap-2 text-[14px] leading-snug">
          <CheckIcon className="mt-0.5 size-4 text-foreground" aria-hidden="true" />
          <span className="text-muted-foreground">{x}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * A number that counts up the first time it scrolls into view. The page is rendered with the final
 * number, and one already on screen when the page opens keeps it, so nothing flickers.
 */
function CountUp({ to, fmt }: { to: number; fmt: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(to)
  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const r = el.getBoundingClientRect()
    if (r.top < innerHeight && r.bottom > 0) return
    setN(0)
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / 1200)
        setN(p === 1 ? to : Math.round(to * (1 - 2 ** (-10 * p))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref} className="tabular-nums">{fmt(n)}</span>
}

function Question({ id, q, children }: { id?: string; q: ReactNode; children: ReactNode }) {
  return (
    <details id={id} className="sp-q group scroll-mt-24 rounded-[18px] bg-muted">
      <summary className="flex min-h-[50px] cursor-pointer items-center justify-between gap-3 rounded-[18px] py-2 pr-2.5 pl-[18px] text-[15px] font-semibold">
        {q}
        <span aria-hidden="true" className="grid size-[30px] flex-none place-items-center rounded-[10px] bg-card transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"><PlusIcon className="size-4" /></span>
      </summary>
      <div className="sp-q-a max-w-[46em] pr-14 pb-[18px] pl-[18px] text-[15px] leading-6 max-sm:pr-[18px] text-muted-foreground">{children}</div>
    </details>
  )
}

function Sponsor() {
  const t = useT()
  const lang = useLang()
  const locale = LOCALE[lang]
  const { card, qr, audience } = SPONSOR
  const running = useSponsors()
  const promo = usePromo()
  const sale = useSale()
  const gift = useGifts().at(0)
  const until = promo ? promoDate(promo.to, lang) : ""
  const free = Math.max(0, card.slots - running.length)

  const sample: Entry[] = [
    { kind: "bank", e: bankById.get("vcb")! },
    { kind: "brand", e: brandById.get("highlands")! },
    { kind: "dish", e: dishById.get("pho-bo")! },
    { kind: "line", e: lineById.get("khue-van-cac")! },
    { kind: "brand", e: brandById.get("grab")! },
  ]

  const subject = t("Sponsor card on vnlogos", "Đặt thẻ tài trợ vnlogos")
  const brief = t(
    "Product name:\nLink:\nLogo (SVG or a square PNG of at least 512 px):\nOne line about it:\nPreferred start date:\n",
    "Tên sản phẩm:\nLink:\nLogo (SVG hoặc PNG vuông từ 512 px):\nMột dòng giới thiệu:\nNgày muốn bắt đầu:\n",
  ) + (gift ?? promo ? t(`Offer code: ${(gift ?? promo)!.code}\n`, `Mã ưu đãi: ${(gift ?? promo)!.code}\n`) : "")
  const book = SPONSOR.contact
    ? `mailto:${SPONSOR.contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`
    : `${REPO}/issues/new?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`
  const pay = gift ?? promo ? `sponsor/pay/?promo=${(gift ?? promo)!.code}` : "sponsor/pay/"

  const stats: [ReactNode, string][] = [
    [<CountUp key="v" to={audience.views} fmt={(n) => n.toLocaleString(locale)} />, t(`page views in ${audience.days} days`, `lượt xem trong ${audience.days} ngày`)],
    [<CountUp key="n" to={audience.countries} fmt={(n) => `${n}`} />, t("countries and territories", "quốc gia và vùng lãnh thổ")],
    [<CountUp key="a" to={audience.acted} fmt={(n) => `${n}%`} />, t("of views end in a copy or download", "lượt xem có copy hoặc tải file")],
    site.stars
      ? [<CountUp key="s" to={site.stars} fmt={(n) => `${n.toLocaleString(locale)}★`} />, t("stars on GitHub", "sao trên GitHub")]
      : [<CountUp key="p" to={PAGES} fmt={(n) => n.toLocaleString(locale)} />, t("logo and icon pages", "trang logo và icon")],
  ]

  const fan = [PREVIEWS[0], PREVIEWS[3], PREVIEWS[5]]

  return (
    <main id="main" className={cn(PAGE, "sp")}>
      {/* Hero: the pitch, and the card where it would sit. */}
      <PageTop id="h-sp" className="items-start"
        label={gift ? (
          <a href="#offer"
            className={cn("group mb-3 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-muted py-1.5 pr-4 pl-1.5 leading-snug text-foreground transition-colors hover:bg-accent", FOCUS)}>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-card"><GiftIcon className="size-4 transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" /></span>
            <span>
              {t(<><b className="font-bold">A gift for sponsors</b>: {gift.off}% off, {gift.days} days. Until {promoDate(gift.to, lang)}.</>,
                <><b className="font-bold">Quà cho nhà tài trợ</b>: giảm {gift.off}%, thẻ hiện {gift.days} ngày. Đến hết {promoDate(gift.to, lang)}.</>)}
            </span>
          </a>
        ) : promo && (
          <a href="#offer" style={{ "--i": 0 } as React.CSSProperties}
            className={cn("sp-up group mb-3 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-muted py-1.5 pr-4 pl-1.5 leading-snug text-foreground transition-colors hover:bg-accent", FOCUS)}>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-card"><TicketPercentIcon className="size-4 transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" /></span>
            <span>
              {t(<><b className="font-bold">Launch offer</b>: pay for one month, stay up {promo.months}. Until {until}.</>,
                <><b className="font-bold">Ưu đãi ra mắt</b>: trả 1 tháng, thẻ ở {promo.months} tháng. Đến hết {until}.</>)}
            </span>
          </a>
        )}
        title={<span style={{ "--i": 1 } as React.CSSProperties} className="sp-up block">{t("Sponsor the logo library Vietnamese developers open every day", "Tài trợ thư viện logo mà dev Việt mở mỗi ngày")}</span>}
        lead={<p style={{ "--i": 2 } as React.CSSProperties} className="sp-up">
          {t(
            "vnlogos is free and sets no cookies of its own. A few banner ads, one sponsor card, a paid icon pack and gifts keep it that way, and pay for the next province to be drawn.",
            "vnlogos miễn phí và không tự đặt cookie. Vài banner quảng cáo, một thẻ tài trợ, một bộ icon trả phí và những phần ủng hộ giữ nó như vậy, và trả cho tỉnh tiếp theo được vẽ.",
          )}
        </p>}
        actions={<div style={{ "--i": 3 } as React.CSSProperties} className="sp-up flex flex-wrap gap-2">
          <SiteLink to={pay} className={PRIMARY}>
            {t("Book a sponsor card", "Đặt thẻ tài trợ")} <ArrowRightIcon className={ARROW} aria-hidden="true" />
          </SiteLink>
          <a href="#support" className={PILL}>{t("Or give any amount", "Hoặc ủng hộ tuỳ tâm")}</a>
        </div>}
        aside={(
          <figure style={{ "--i": 2 } as React.CSSProperties} className={cn("sp-up", TRAY)}>
            <div aria-hidden="true" className="flex h-11 items-center gap-2 rounded-[27px] bg-card pr-1.5 pl-4">
              <span className="flex min-w-0 flex-1 items-center gap-2 text-[13px] text-muted-foreground">
                <SearchIcon className="size-3.5 shrink-0" />
                <span className="truncate">{t(`Search ${ALL} logos and icons…`, `Tìm trong ${ALL} logo và icon…`)}</span>
              </span>
              <span className="rounded-full bg-primary px-3 py-1.5 text-[12.5px] font-semibold text-primary-foreground">{t("All", "Tất cả")}</span>
            </div>
            <div className="sp-demo pt-2">
              <LogoGrid className="grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2 max-sm:[&>*:nth-child(n+5)]:hidden">
                <SponsorTile preview s={{
                  id: "example", name: t("Your product", "Sản phẩm của bạn"), kind: "paid", url: "", logo: "",
                  tagline: { en: t("One line about it, and a direct link", "Một dòng giới thiệu, kèm link thẳng"), vi: "Một dòng giới thiệu, kèm link thẳng" }, from: "", to: "",
                }} />
                {sample.map((entry) => <LogoCard key={entry.e.id} entry={entry} className="bg-card hover:bg-card/60" />)}
              </LogoGrid>
              <figcaption className="flex items-start gap-2 px-3 pt-3 pb-2 text-[13px] leading-snug text-muted-foreground">
                <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-foreground" />
                {t("Your card comes first in the grid, the same size as every logo, with its label always on.", "Thẻ của bạn đứng đầu lưới, cùng cỡ với mọi logo, và luôn có nhãn đi kèm.")}
              </figcaption>
            </div>
          </figure>
        )} />

      {/* Who sees it: real numbers, dated. */}
      <section id="audience" aria-labelledby="h-audience" className="scroll-mt-4">
        <SectionTop id="h-audience" title={t("Developers in Vietnam and abroad, while they build", "Dev ở Việt Nam và nước ngoài, đúng lúc họ đang làm sản phẩm")}
          lead={t(
            "People come for a bank logo for a payment screen, a brand tile for a delivery app, or a place icon for a travel site. Most arrive from Facebook groups, GitHub and search, and many copy or download something before they leave.",
            "Người ta đến để lấy logo ngân hàng cho màn hình thanh toán, tile thương hiệu cho app giao hàng, hay icon địa danh cho web du lịch. Phần lớn đến từ các nhóm Facebook, GitHub và Google, và nhiều người copy hoặc tải file trước khi đi.",
          )} />
        <dl className={cn(TRAY, "grid grid-cols-2 gap-2 lg:grid-cols-4")}>
          {stats.map(([n, label]) => (
            <div key={label} className={cn(CARD, "flex flex-col px-5 py-6 sm:px-6")}>
              <dt className="sr-only">{label}</dt>
              <dd className="text-[clamp(28px,3vw,36px)] leading-none font-bold tracking-tight">{n}</dd>
              <dd className="mt-2 text-[13.5px] leading-snug text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
        <p className={cn(NOTE, "mt-3.5 px-3")}>
          {t(<>Counted without cookies, {promoDate(audience.from, lang)} – {promoDate(audience.to, lang)}. What is counted: <SiteLink to="privacy/">privacy</SiteLink>.</>,
            <>Đếm không cookie, {promoDate(audience.from, lang)} – {promoDate(audience.to, lang)}. Đếm những gì: xem <SiteLink to="privacy/">quyền riêng tư</SiteLink>.</>)}
        </p>
      </section>

      {/* The sponsor card: where, how to book, the price; then who is on now. */}
      <section id="card" aria-labelledby="h-card" className="scroll-mt-4">
        <SectionTop id="h-card" title={t("One card, two places people already look", "Một thẻ, ở hai nơi người ta đang nhìn")} />
        <div className={cn(TRAY, "grid gap-2 lg:grid-cols-[minmax(0,1fr)_420px]")}>
          <div className="grid gap-2 lg:grid-rows-[auto_1fr]">
            <div className={cn(CARD, "sp-rv p-6 sm:p-7")}>
              <h3 className={H3}>{t("Where it shows", "Hiện ở đâu")}</h3>
              <div className="mt-3.5">
                <Ticks items={[
                  t("First in the logo grid on the home page and the Icons page, whenever no search or filter is on. Never inside search results.", "Ô đầu tiên trong lưới logo ở trang chủ và trang Icon, khi chưa tìm hay lọc gì. Không bao giờ chen vào kết quả tìm kiếm."),
                  t("In the sponsor column in the right margin of every page, on wide screens.", "Trong cột nhà tài trợ ở lề phải mọi trang, trên màn hình rộng."),
                  t("In the Getting started example on the Docs: the command, the import and the component use your logo.", "Trong ví dụ Bắt đầu nhanh ở trang Tài liệu: lệnh, dòng import và component đều dùng logo của bạn."),
                  t("In English and in Vietnamese, light and dark.", "Cả bản tiếng Việt và tiếng Anh, giao diện sáng và tối."),
                ]} />
              </div>
            </div>
            <div className={cn(CARD, "sp-rv p-6 sm:p-7")}>
              <h3 className={H3}>{t("How to book", "Cách đặt")}</h3>
              <ol className="relative mt-4 grid gap-6">
                <span aria-hidden="true" className="sp-line absolute top-4 bottom-4 left-[15px] w-px bg-input" />
                {[
                  [t("Pay", "Thanh toán"), t("By international card on Polar, or with a VietQR code from any Vietnamese bank app.", "Quét mã VietQR đã điền sẵn số tiền bằng app ngân hàng, hoặc trả bằng thẻ quốc tế qua Polar.")],
                  [t("Fill in your card", "Điền thông tin thẻ"), t("Once the payment is confirmed, the page moves on by itself: name, link, one line, and your logo.", "Rin xác nhận khoản chuyển là trang tự chuyển tiếp: tên, link, một dòng giới thiệu và logo.")],
                  [t("Go live", "Lên sóng"), t(`Logo already in the library? Pick it and the card is up at once, for ${card.days} full days. If not, upload it: vnlogos redraws it, and your days start when it goes up.`, `Logo đã có trong thư viện? Chọn là thẻ lên ngay, đủ ${card.days} ngày. Chưa có thì tải lên: vnlogos vẽ lại, và ngày của bạn tính từ lúc thẻ lên.`)],
                ].map(([b, s], i) => (
                  <li key={b} className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 gap-y-1">
                    <span aria-hidden="true" className="row-span-2 relative grid size-8 place-items-center rounded-full bg-muted text-[13.5px] font-bold tabular-nums">{i + 1}</span>
                    <b className="pt-1 text-[14.5px] font-semibold">{b}</b>
                    <span className="text-[14px] leading-relaxed text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className={cn(CARD, "flex flex-col p-6 sm:p-7")}>
            <div className="flex items-baseline gap-2">
              <span className="text-[40px] leading-none font-bold tracking-tight">{priceIn(lang, gift ?? card)}</span>
              {gift && <s className="text-sm text-muted-foreground">{priceIn(lang, card)}</s>}
              <span className="text-sm text-muted-foreground">/ {gift?.days ?? card.days} {t("days", "ngày")}</span>
            </div>
            <p className="mt-2 text-[13px] text-muted-foreground">
              {t(`or ${vnd((gift ?? card).vnd)} by VietQR · ${card.slots} cards at a time`, `khoảng ${priceIn("en", gift ?? card)} · ${card.slots} thẻ cùng lúc · VietQR`)}
            </p>
            {gift && (
              <div id="offer" className="mt-5 scroll-mt-24 rounded-[19px] bg-well p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold"><GiftIcon className="size-4" aria-hidden="true" />{t("A gift for sponsors", "Quà cho nhà tài trợ")}</span>
                  <code className="rounded-full bg-card px-3 py-1 font-mono text-[13px] font-bold tracking-wider select-all">{gift.code}</code>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  {t(<>Book by <b className="text-foreground">{promoDate(gift.to, lang)}</b> with the code (it is filled in for you): <b className="text-foreground">{gift.off}% off</b>, and the card stays up {gift.days} days.</>,
                    <>Đặt chỗ trước hết ngày <b className="text-foreground">{promoDate(gift.to, lang)}</b> với mã này (đã điền sẵn): <b className="text-foreground">giảm {gift.off}%</b>, thẻ hiện {gift.days} ngày.</>)}
                </p>
              </div>
            )}
            {!gift && promo && (
              <div id="offer" className="mt-5 scroll-mt-24 rounded-[19px] bg-well p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold"><TicketPercentIcon className="size-4" aria-hidden="true" />{t("Launch offer", "Ưu đãi ra mắt")}</span>
                  <code className="rounded-full bg-card px-3 py-1 font-mono text-[13px] font-bold tracking-wider select-all">{promo.code}</code>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  {t(<>Book by <b className="text-foreground">{until}</b> with the code (it is filled in for you): pay ${card.usd} ({vnd(card.vnd)}) once, and the card stays up <b className="text-foreground">{promo.months} months</b> instead of {card.days} days.</>,
                    <>Đặt chỗ trước hết ngày <b className="text-foreground">{until}</b> với mã này (đã điền sẵn): chuyển {vnd(card.vnd)} một lần, thẻ ở <b className="text-foreground">{promo.months} tháng</b> thay vì {card.days} ngày.</>)}
                </p>
                <p className="mt-1.5 text-[13px] text-muted-foreground">{t(`Only for vnlogos's launch · while the ${card.slots} slots last`, `Chỉ trong dịp vnlogos ra mắt · đến khi hết ${card.slots} chỗ`)}</p>
              </div>
            )}
            <div className="mt-6">
              <Ticks items={[
                t(<>Your logo, one line and a direct link to your site<ExternalLinkIcon className="ml-1 inline size-3.5 -translate-y-px" aria-hidden="true" /></>, <>Logo, một dòng giới thiệu và link thẳng tới trang của bạn<ExternalLinkIcon className="ml-1 inline size-3.5 -translate-y-px" aria-hidden="true" /></>),
                t("Labelled “Sponsor” or “In kind”, the same size as a logo card", "Ghi rõ “Tài trợ” hoặc “Hiện vật”, cùng cỡ với một thẻ logo"),
                t(`${card.days} full days from the day it goes live`, `${card.days} ngày tính từ ngày thẻ lên`),
                t(<><b className="font-semibold text-foreground">{card.packs} Di sản packs</b> of your choice to keep: illustrations and seals made with AI, Personal licence</>, <><b className="font-semibold text-foreground">{card.packs} bộ Di sản</b> tự chọn, giữ luôn: minh hoạ và con dấu vẽ bằng AI, giấy phép Cá nhân</>),
                t("A manage page: views and clicks per day, renew in one tap, edit or take the card down any time", "Trang quản lý: lượt xem và lượt bấm từng ngày, gia hạn một chạm, sửa hoặc gỡ thẻ bất cứ lúc nào"),
                t("A “Sponsor of vnlogos” badge for your site or README, and your logo in the vnlogos README on GitHub", "Huy hiệu “Nhà tài trợ vnlogos” cho web hoặc README của bạn, và logo của bạn trong README vnlogos trên GitHub"),
                t(<>Your logo in <SiteLink to="docs/#getting-started" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Getting started</SiteLink> on the Docs, the first command developers copy: <code className="font-mono text-[12.5px] text-foreground">npx vnlogos add your-brand</code></>,
                  <>Logo của bạn trong <SiteLink to="docs/#getting-started" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Bắt đầu nhanh</SiteLink> ở trang Tài liệu, lệnh đầu tiên dev chép về: <code className="font-mono text-[12.5px] text-foreground">npx vnlogos add thuong-hieu-cua-ban</code></>),
              ]} />
            </div>
            <div className="mt-auto pt-7">
            <SiteLink to={pay} className={cn(PRIMARY, "w-full")}>
              {t("Book a sponsor card", "Đặt thẻ tài trợ")} <ArrowRightIcon className={ARROW} aria-hidden="true" />
            </SiteLink>
            <p className="mt-3 text-center text-[13px] text-muted-foreground">
              {t(<>Questions first, or paying from abroad? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className="underline underline-offset-2">{SPONSOR.contact ? "Email" : "GitHub"}</a></>,
                <>Muốn hỏi trước, hoặc trả từ nước ngoài? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className="underline underline-offset-2">{SPONSOR.contact ? "Email" : "GitHub"}</a></>)}
            </p>
            </div>
          </div>
        </div>

        {running.length > 0 && (
          <div id="sponsors-now" className="sp-rv scroll-mt-20 pt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-3">
              <h3 className={H3}>{t("On now: the companies keeping vnlogos free", "Đang tài trợ: những đơn vị giữ vnlogos miễn phí")}</h3>
              <span className="text-[13.5px] font-semibold text-muted-foreground">
                {free > 0 ? t(`${free} of ${card.slots} slots open`, `còn ${free}/${card.slots} chỗ`) : t("All slots taken", "Đã hết chỗ")}
              </span>
            </div>
            <LogoGrid className={cn(TRAY, "mt-4 grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2 lg:grid-cols-6")}>
              {running.map((s) => <SponsorTile key={s.id} s={s} />)}
              {free > 0 && <SponsorSlot />}
            </LogoGrid>
          </div>
        )}
      </section>

      {/* The other two ways: a Di sản pack, or any amount by VietQR. */}
      <section id="support" aria-labelledby="h-support" className="scroll-mt-4">
        <SectionTop id="h-support" title={t("Two other ways to keep it going", "Thêm hai cách để giữ dự án chạy")} />
        <div className={cn(TRAY, "sp-rv grid grid-cols-1 gap-2 md:grid-cols-2")}>
          <div id="heritage" className={cn(CARD, "sp-pack flex scroll-mt-20 flex-col p-6 sm:p-7")}>
            <div aria-hidden="true" className={cn(WELL, "grid justify-items-center overflow-hidden pt-7 pb-5")}><div className="sp-fan">
              {fan.map(([file]) => <img key={file} src={`/art/pro/${file}.png`} alt="" width={320} height={320} loading="lazy" />)}
            </div></div>
            <h3 className="mt-6 text-[22px] font-bold tracking-[-.5px]">{t("Heritage packs", "Bộ Di sản")}</h3>
            <p className="mt-1 text-[15px] font-semibold">{t("from", "từ")} {personalTier ? priceIn(lang, priceNow(personalTier, sale)) : vnd(fromPrice)}</p>
            <p className="mt-3 max-w-[40ch] flex-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {t("Full-colour icons and seals of 31 provinces, made with AI. You get files you can use, and the project gets paid. The free line icons are line versions of the same drawings.",
                "Icon minh hoạ màu và con dấu của 31 tỉnh, thành, vẽ bằng AI. Bạn có file để dùng, dự án có tiền để vẽ tiếp. Bộ line icon miễn phí là bản nét của chính các hình này.")}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <SiteLink to="heritage/" className={PRIMARY}>{t("See the packs", "Xem các gói")} <ArrowRightIcon className={ARROW} aria-hidden="true" /></SiteLink>
              <SiteLink to="tet/" className={PILL}>{t("New: Tết Đinh Mùi 2027", "Mới: bộ Tết Đinh Mùi 2027")}</SiteLink>
            </div>
          </div>

          <div id="vietqr" className={cn(CARD, "sp-give grid scroll-mt-20 content-start gap-6 p-6 sm:grid-cols-[174px_minmax(0,1fr)] sm:p-7 md:max-lg:grid-cols-1")}>
            {qr && (
              <figure className="w-[174px]">
                <div className="sp-qr rounded-[19px] bg-well p-3">
                  <img src={qr.src} width={150} height={Math.round((qr.height / qr.width) * 150)} alt={t("VietQR code to give to vnlogos", "Mã VietQR để ủng hộ vnlogos")} loading="lazy" className="w-full rounded-[10px] bg-white" />
                </div>
                <figcaption className="mt-2 text-center text-[12.5px] text-muted-foreground">{qr.bank} · Napas 247</figcaption>
              </figure>
            )}
            <div>
              <h3 className="text-[22px] font-bold tracking-[-.5px]">{t("Any amount", "Ủng hộ tuỳ tâm")}</h3>
              <p className="mt-1 text-[15px] font-semibold">VietQR</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
                {t("Scan with any Vietnamese bank or wallet app and pick the amount. Add “vnlogos” to the message if you like.", "Quét bằng app ngân hàng hay ví nào cũng được, số tiền tuỳ bạn. Ghi “vnlogos” vào nội dung nếu muốn.")}
              </p>
              {qr && (
                <ul aria-label={t("Suggested amounts", "Gợi ý số tiền")} className="mt-4 grid rounded-[19px] bg-well px-4 py-2">
                  {qr.amounts.map((a) => (
                    <li key={a.vnd} className="flex items-baseline justify-between gap-4 py-1.5 text-[13.5px]">
                      <span className="text-muted-foreground">{t(a.en, a.vi)}</span>
                      <span className="font-semibold tabular-nums">{vnd(a.vnd)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {SPONSOR.github && (
                <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                  {t(<>Outside Vietnam, or by card: <a href={sponsorUrl(SPONSOR.github)} className={LINK}>GitHub Sponsors</a>, monthly or once.</>,
                    <>Ở nước ngoài, hoặc muốn trả bằng thẻ: <a href={sponsorUrl(SPONSOR.github)} className={LINK}>GitHub Sponsors</a>, hằng tháng hoặc một lần.</>)}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* The details, folded. */}
      <section id="faq" aria-labelledby="h-faq" className="grid scroll-mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-11">
        <div className="h-fit lg:sticky lg:top-4">
          <SectionTop id="h-faq" title={t("Questions", "Hỏi đáp")} lead={<>
            {t(<>Something else? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className={LINK}>Ask on {SPONSOR.contact ? "email" : "GitHub"}</a>.</>,
              <>Còn điều gì khác? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className={LINK}>Hỏi qua {SPONSOR.contact ? "email" : "GitHub"}</a>.</>)}
          </>} />
        </div>
        <div className="grid content-start gap-2 lg:pt-[88px]">
          <Question id="card-types" q={t("What is the difference between “Sponsor” and “In kind”?", "Thẻ “Tài trợ” và “Hiện vật” khác nhau thế nào?")}>
            <p>{t("Every card says which kind it is, so a visitor always knows who is on the page and why.", "Thẻ nào cũng ghi rõ mình thuộc loại nào, để người xem luôn biết ai đang có mặt trên trang và vì sao.")}</p>
            <dl className="mt-4 grid gap-4">
              {([
                ["paid", t(`A paid slot, booked for ${card.days} days at the price above. For a product that wants to reach developers in Vietnam.`, `Một ô trả tiền, đặt theo ${card.days} ngày với giá ở trên. Dành cho sản phẩm muốn đến tay dev ở Việt Nam.`)],
                ["kind", t("A company that supports vnlogos with its open-source program instead of money: hosting, CI, design tools, fonts or API credits that keep the project running. Same card, same place, as long as the support lasts.", "Một công ty ủng hộ vnlogos bằng chương trình cho dự án mã nguồn mở thay vì tiền: hosting, CI, công cụ thiết kế, font hay credit API giúp dự án chạy. Cùng thẻ, cùng chỗ, trong suốt thời gian còn ủng hộ.")],
              ] as ["paid" | "kind", string][]).map(([kind, what]) => (
                <div key={kind} className="grid gap-2 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-4">
                  <dt className="pt-0.5"><KindBadge kind={kind} coin /></dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </Question>

          <Question id="rules" q={t("Which products can book a card?", "Sản phẩm nào được đặt thẻ?")}>
            <p>{t("Products for people who build: tools, APIs, hosting, courses, communities, tech jobs.", "Sản phẩm cho người làm sản phẩm: công cụ, API, hosting, khoá học, cộng đồng, tuyển dụng IT.")}</p>
            <ul className="my-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {SAMPLES.map((s) => (
                <li key={s.icon} className="flex items-center gap-2.5 text-[13px] text-foreground">
                  <IconCoin id={s.icon} className="size-8" iconClassName="size-5" />
                  {s.name[duo(lang)] || s.name.en}
                </li>
              ))}
            </ul>
            <p>{t("No gambling, crypto speculation, payday or app loans, alcohol, multi-level marketing, adult content, or anything misleading.", "Không cờ bạc, đầu cơ tiền mã hoá, vay tiêu dùng hay vay qua app, rượu bia, đa cấp, nội dung người lớn, hay bất cứ gì gây hiểu nhầm.")}</p>
          </Question>

          <Question q={t("How many cards are there, and who decides?", "Có bao nhiêu chỗ, ai duyệt?")}>
            <p>{t(`${card.slots} cards at a time, first come, first served. vnlogos may turn down a sponsor that doesn't fit.`, `Tối đa ${card.slots} thẻ cùng lúc, ai đặt trước có trước. vnlogos có quyền từ chối thẻ không phù hợp.`)}</p>
          </Question>

          <Question q={t("Our logo is already in the library. Does booking change it?", "Logo của chúng tôi đã có trong thư viện, đặt thẻ có làm nó khác đi không?")}>
            <p>{t("A bank or brand in the library can book a card, but its own logo doesn't move: order, colours and data stay as they are for everyone.", "Ngân hàng hay thương hiệu có trong thư viện vẫn đặt thẻ được, nhưng logo của họ không đổi: thứ tự, màu và dữ liệu giữ nguyên như mọi logo khác.")}</p>
          </Question>

          <Question q={t("How are views and clicks counted?", "Lượt xem và lượt bấm được đếm thế nào?")}>
            <p>{t(<>Without cookies or tracking scripts: the site stays cookie-free. What is counted is on the <SiteLink to="privacy/" className={LINK}>privacy</SiteLink> page.</>,
              <>Không cookie, không script theo dõi: site vẫn không cookie. Đếm những gì thì xem trang <SiteLink to="privacy/" className={LINK}>quyền riêng tư</SiteLink>.</>)}</p>
          </Question>

          <Question q={t("Where does a gift go?", "Tiền ủng hộ dùng vào đâu?")}>
            <Ticks items={[
              t("Drawing line icons and dishes for the provinces that have few, in the order of the requests page.", "Vẽ thêm line icon và món ăn cho các tỉnh còn ít hình, theo thứ tự trên trang yêu cầu."),
              t("Adding bank and brand logos, and keeping colours and statement spellings right.", "Thêm logo ngân hàng, thương hiệu, và giữ màu, cách in trên sao kê luôn đúng."),
              t("The domain, and time for issues and pull requests.", "Tên miền, và thời gian trả lời issue, pull request."),
            ]} />
          </Question>

          <Question id="free-help" q={t("Can I help without paying?", "Giúp mà không tốn đồng nào được không?")}>
            <ul className="grid gap-2.5">
              <li><a href={REPO} className={LINK}>{t("Star it on GitHub", "Thả sao trên GitHub")}</a>: {t("stars are how other developers find vnlogos.", "sao là cách dev khác tìm ra vnlogos.")}</li>
              <li><b className="font-medium text-foreground">{t("Share it", "Chia sẻ")}</b> {t("with anyone building a Vietnamese app, site or design.", "với ai đang làm app, web hay thiết kế có chất Việt.")}</li>
              <li><SiteLink to="request/" className={LINK}>{t("Ask for a logo", "Yêu cầu logo")}</SiteLink>, {t("and 👍 the requests you need too.", "và thả 👍 cho yêu cầu bạn cũng cần.")}</li>
              <li><SiteLink to="contributing/" className={LINK}>{t("Fix something", "Sửa một chỗ")}</SiteLink>: {t("a wrong colour, an old logo, a new brand.", "màu sai, logo cũ, thương hiệu mới.")}</li>
            </ul>
          </Question>

          <Question q={t("Does sponsoring give any rights to the logos here?", "Tài trợ có cho quyền gì với các logo ở đây không?")}>
            <p>{t(<>No. Sponsoring or giving buys no rights to any bank or brand logo here; those stay trademarks of their owners (<SiteLink to="legal/#trademarks" className={LINK}>legal notice</SiteLink>). Everything that is free stays free for everyone.</>,
              <>Không. Tài trợ hay ủng hộ không cho quyền gì với logo ngân hàng, thương hiệu trong thư viện; chúng vẫn là nhãn hiệu của chủ sở hữu (<SiteLink to="legal/#trademarks" className={LINK}>thông tin pháp lý</SiteLink>). Mọi thứ miễn phí vẫn miễn phí cho tất cả.</>)}</p>
          </Question>
        </div>
      </section>
    </main>
  )
}
