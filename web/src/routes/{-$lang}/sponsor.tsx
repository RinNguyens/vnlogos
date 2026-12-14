// /sponsor/ and /vi/sponsor/: the sponsor card first (who sees it, where it shows, how to book, the
// price), then the two other ways to help (Di sản packs, VietQR), then the details as questions.
// Settings: web/src/content/sponsor.ts. Motion: "Sponsor page" (.sp-*) in styles.css. The hero comes
// in once and the example card lands in its grid; numbers count up; the rest rises with the scroll
// where the browser can tie an animation to it, and is simply there where it can't.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, ExternalLinkIcon, PlusIcon, SearchIcon, TicketPercentIcon } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { LogoCard, LogoGrid, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { IconCoin, KindBadge, SponsorSlot, SponsorTile, usePromo, useSponsors } from "@/components/site/sponsor-card"
import { PREVIEWS, SAMPLES, SPONSOR, promoDate, sponsorUrl } from "@/content/sponsor"
import { fromPrice, vnd } from "@/content/heritage"
import { ALL, REPO, bankById, brandById, dishById, site } from "@/lib/data"
import { lineById } from "@/lib/lines"
import { useLang, useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/sponsor")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "sponsor/",
      title: vi ? "Tài trợ và ủng hộ vnlogos" : "Sponsor and support vnlogos",
      description: vi
        ? "Đặt thẻ tài trợ trong thư viện logo mà dev Việt mở mỗi ngày, mua bộ icon Di sản, hoặc ủng hộ tuỳ tâm qua VietQR. Mọi thứ khác trên vnlogos vẫn miễn phí."
        : "Book a sponsor card in the logo library Vietnamese developers open every day, buy the Heritage icon packs, or give any amount by VietQR. Everything else on vnlogos stays free.",
    })
  },
  component: Sponsor,
})

const PAGES = ALL // one page per bank, brand, dish and line icon
const H2 = "sp-rv text-[clamp(26px,3.2vw,36px)] leading-[1.1] font-semibold tracking-tight text-balance"
const H3 = "text-[15px] font-semibold"
const PRIMARY = "group inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
const ARROW = "size-4 transition-transform duration-300 group-hover:translate-x-1"
const LINK = "text-foreground underline decoration-gold/50 underline-offset-3 transition-colors hover:decoration-gold"

function Ticks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((x, i) => (
        <li key={i} className="grid grid-cols-[18px_minmax(0,1fr)] gap-2 text-[14px] leading-snug">
          <CheckIcon className="mt-0.5 size-4 text-gold" aria-hidden="true" />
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
    <details id={id} className="sp-q group scroll-mt-24">
      <summary className="flex cursor-pointer items-center justify-between gap-6 py-4.5 text-[15.5px] font-medium transition-colors hover:text-gold">
        {q}
        <PlusIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45 group-hover:text-gold" aria-hidden="true" />
      </summary>
      <div className="sp-q-a max-w-[62ch] pb-6 text-[14.5px] leading-relaxed text-muted-foreground">{children}</div>
    </details>
  )
}

function Sponsor() {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const locale = vi ? "vi-VN" : "en-US"
  const { card, qr, audience } = SPONSOR
  const running = useSponsors()
  const promo = usePromo()
  const until = promo ? promoDate(promo.to, vi) : ""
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
  ) + (promo ? t(`Offer code: ${promo.code}\n`, `Mã ưu đãi: ${promo.code}\n`) : "")
  const book = SPONSOR.contact
    ? `mailto:${SPONSOR.contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`
    : `${REPO}/issues/new?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`
  const pay = promo ? `sponsor/pay/?promo=${promo.code}` : "sponsor/pay/"

  const stats: [ReactNode, string][] = [
    [<CountUp key="v" to={audience.views} fmt={(n) => n.toLocaleString(locale)} />, t(`page views in ${audience.days} days`, `lượt xem trong ${audience.days} ngày`)],
    [<CountUp key="n" to={audience.vn} fmt={(n) => `${n}%`} />, t("from Vietnam", "từ Việt Nam")],
    [<CountUp key="a" to={audience.acted} fmt={(n) => `${n}%`} />, t("of views end in a copy or download", "lượt xem có copy hoặc tải file")],
    site.stars
      ? [<CountUp key="s" to={site.stars} fmt={(n) => `${n.toLocaleString(locale)}★`} />, t("stars on GitHub", "sao trên GitHub")]
      : [<CountUp key="p" to={PAGES} fmt={(n) => n.toLocaleString(locale)} />, t("logo and icon pages", "trang logo và icon")],
  ]

  const fan = [PREVIEWS[0], PREVIEWS[3], PREVIEWS[5]]

  return (
    <main id="main" className="sp mx-auto max-w-[1180px] border-x">
      {/* Hero: the pitch, and the card where it would sit. */}
      <section aria-labelledby="h-sp" className="grid items-center gap-12 px-5 pt-14 pb-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-12 lg:pt-20 lg:pb-20">
        <div>
          {promo && (
            <a href="#uu-dai" style={{ "--i": 0 } as React.CSSProperties}
              className="sp-up group mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/60 bg-card py-1.5 pr-3.5 pl-1.5 text-[13px] leading-snug transition-colors hover:border-gold">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold"><TicketPercentIcon className="size-3.5 transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" /></span>
              <span>
                {t(<><b className="font-semibold">Launch offer</b>: pay for one month, stay up {promo.months}. Until {until}.</>,
                  <><b className="font-semibold">Ưu đãi ra mắt</b>: trả 1 tháng, thẻ ở {promo.months} tháng. Đến hết {until}.</>)}
              </span>
            </a>
          )}
          <h1 id="h-sp" style={{ "--i": 1 } as React.CSSProperties} className="sp-up max-w-[13em] text-[clamp(34px,5vw,56px)] leading-[1.04] font-bold tracking-[-0.03em] text-balance">
            {t("Sponsor the logo library Vietnamese developers open every day", "Tài trợ thư viện logo mà dev Việt mở mỗi ngày")}
          </h1>
          <p style={{ "--i": 2 } as React.CSSProperties} className="sp-up mt-5 max-w-[34em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
            {t(
              "vnlogos is free, has no ads and sets no cookies. One sponsor card, a paid icon pack and gifts keep it that way, and pay for the next province to be drawn.",
              "vnlogos miễn phí, không quảng cáo, không cookie. Một thẻ tài trợ, một bộ icon trả phí và những phần ủng hộ giữ nó như vậy, và trả cho tỉnh tiếp theo được vẽ.",
            )}
          </p>
          <div style={{ "--i": 3 } as React.CSSProperties} className="sp-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <SiteLink to={pay} className={PRIMARY}>
              {t("Book a sponsor card", "Đặt thẻ tài trợ")} <ArrowRightIcon className={ARROW} aria-hidden="true" />
            </SiteLink>
            <a href="#ung-ho" className="text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-gold">
              {t("Or give any amount", "Hoặc ủng hộ tuỳ tâm")}
            </a>
          </div>
        </div>
        <figure style={{ "--i": 2 } as React.CSSProperties} className="sp-up overflow-hidden rounded-2xl border bg-muted/40">
          <div aria-hidden="true" className="flex items-center gap-2.5 border-b bg-background/60 px-4 py-2.5 sm:px-5">
            <span className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border bg-panel px-3 py-1.5 text-[12.5px] text-muted-foreground">
              <SearchIcon className="size-3.5 shrink-0" />
              <span className="truncate">{t(`Search ${ALL} logos and icons…`, `Tìm trong ${ALL} logo và icon…`)}</span>
            </span>
            <span className="rounded-full bg-foreground px-2.5 py-1 text-[11.5px] font-medium text-background">{t("All", "Tất cả")}</span>
          </div>
          <div className="sp-demo p-4 sm:p-5">
            <LogoGrid className="grid-cols-2 sm:grid-cols-3 [&>*:nth-child(n+5)]:hidden sm:[&>*:nth-child(n+5)]:flex">
              <SponsorTile preview s={{
                id: "example", name: t("Your product", "Sản phẩm của bạn"), kind: "paid", url: "", logo: "",
                tagline: { en: "One line about it, and a direct link", vi: "Một dòng giới thiệu, kèm link thẳng" }, from: "", to: "",
              }} />
              {sample.map((entry) => <LogoCard key={entry.e.id} entry={entry} />)}
            </LogoGrid>
            <figcaption className="mt-4 flex items-start gap-2 text-[12.5px] leading-snug text-muted-foreground">
              <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-gold" />
              {t("Your card comes first in the grid, the same size as every logo, with its label always on.", "Thẻ của bạn đứng đầu lưới, cùng cỡ với mọi logo, và luôn có nhãn đi kèm.")}
            </figcaption>
          </div>
        </figure>
      </section>

      {/* Who sees it: real numbers, dated. */}
      <section id="ai-thay" aria-labelledby="h-ai-thay" className="grid scroll-mt-20 border-t lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          <h2 id="h-ai-thay" className="text-[17px] font-semibold tracking-tight">{t("Developers in Vietnam, while they build", "Dev ở Việt Nam, đúng lúc họ đang làm sản phẩm")}</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            {t(
              "People come for a bank logo for a payment screen, a brand tile for a delivery app, or a place icon for a travel site. Most arrive from Facebook groups, GitHub and search, and many copy or download something before they leave.",
              "Người ta đến để lấy logo ngân hàng cho màn hình thanh toán, tile thương hiệu cho app giao hàng, hay icon địa danh cho web du lịch. Phần lớn đến từ các nhóm Facebook, GitHub và Google, và nhiều người copy hoặc tải file trước khi đi.",
            )}
          </p>
        </div>
        <div className="flex flex-col border-t lg:border-t-0 lg:border-l">
          <dl className="grid flex-1 grid-cols-2 sm:grid-cols-4">
            {stats.map(([n, label], i) => (
              <div key={label} className={cn("flex flex-col px-5 py-7 sm:px-6", i % 2 === 1 && "border-l", i > 1 && "border-t sm:border-t-0", i === 2 && "sm:border-l")}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-[clamp(28px,3vw,36px)] leading-none font-bold tracking-tight">{n}</dd>
                <dd className="mt-2 text-[12.5px] leading-snug text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t px-5 py-2.5 font-mono text-[11px] text-muted-foreground sm:px-6">
            {t(<>Counted without cookies, {audience.en}. What is counted: <SiteLink to="privacy/" className="underline underline-offset-2">privacy</SiteLink>.</>,
              <>Đếm không cookie, {audience.vi}. Đếm những gì: xem <SiteLink to="privacy/" className="underline underline-offset-2">quyền riêng tư</SiteLink>.</>)}
          </p>
        </div>
      </section>

      {/* The sponsor card: where, how to book, the price; then who is on now. */}
      <section id="the-tai-tro" aria-labelledby="h-the-tai-tro" className="scroll-mt-20 border-t px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
          <div>
            <h2 id="h-the-tai-tro" className={H2}>{t("One card, two places people already look", "Một thẻ, ở hai nơi người ta đang nhìn")}</h2>
            <div className="sp-rv mt-10">
              <h3 className={H3}>{t("Where it shows", "Hiện ở đâu")}</h3>
              <div className="mt-3.5">
                <Ticks items={[
                  t("First in the logo grid on the home page and the Icons page, whenever no search or filter is on. Never inside search results.", "Ô đầu tiên trong lưới logo ở trang chủ và trang Icon, khi chưa tìm hay lọc gì. Không bao giờ chen vào kết quả tìm kiếm."),
                  t(`Next to the details on all ${PAGES} logo and icon pages, the pages people land on from Google.`, `Cạnh phần chi tiết trên cả ${PAGES} trang logo và icon, những trang người ta vào thẳng từ Google.`),
                  t("In the Getting started example on the Docs: the command, the import and the component use your logo.", "Trong ví dụ Bắt đầu nhanh ở trang Tài liệu: lệnh, dòng import và component đều dùng logo của bạn."),
                  t("In English and in Vietnamese, light and dark.", "Cả bản tiếng Việt và tiếng Anh, giao diện sáng và tối."),
                ]} />
              </div>
            </div>
            <div className="sp-rv mt-10">
              <h3 className={H3}>{t("How to book", "Cách đặt")}</h3>
              <ol className="relative mt-4 grid gap-6">
                <span aria-hidden="true" className="sp-line absolute top-4 bottom-4 left-[15px] w-px bg-gold/45" />
                {[
                  [t("Scan and pay", "Quét mã, thanh toán"), t("A VietQR code with the amount and a payment code filled in. Any Vietnamese bank app works.", "Mã VietQR đã điền sẵn số tiền và mã thanh toán. App ngân hàng nào cũng quét được.")],
                  [t("Fill in your card", "Điền thông tin thẻ"), t("Once Rin confirms the transfer, the page moves on by itself: name, link, one line, and your logo.", "Rin xác nhận khoản chuyển là trang tự chuyển tiếp: tên, link, một dòng giới thiệu và logo.")],
                  [t("Go live", "Lên sóng"), t(`Logo already in the library? Pick it and the card is up at once, for ${card.days} full days. If not, upload it: vnlogos redraws it, and your days start when it goes up.`, `Logo đã có trong thư viện? Chọn là thẻ lên ngay, đủ ${card.days} ngày. Chưa có thì tải lên: vnlogos vẽ lại, và ngày của bạn tính từ lúc thẻ lên.`)],
                ].map(([b, s], i) => (
                  <li key={b} className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 gap-y-1">
                    <span aria-hidden="true" className="row-span-2 grid size-8 place-items-center rounded-full border border-gold bg-background font-mono text-[13px] text-gold">{i + 1}</span>
                    <b className="pt-1 text-[14.5px] font-semibold">{b}</b>
                    <span className="text-[14px] leading-relaxed text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="sp-price sp-rv h-fit rounded-2xl p-6 sm:p-7 lg:sticky lg:top-20">
            <div className="flex items-baseline gap-2">
              <span className="text-[40px] leading-none font-bold tracking-tight">{vnd(card.vnd)}</span>
              <span className="text-sm text-muted-foreground">/ {card.days} {t("days", "ngày")}</span>
            </div>
            <p className="mt-2 font-mono text-[11.5px] text-muted-foreground">
              {t(`about US$${card.usd} · ${card.slots} cards at a time · VietQR`, `khoảng US$${card.usd} · ${card.slots} thẻ cùng lúc · VietQR`)}
            </p>
            {promo && (
              <div id="uu-dai" className="mt-5 scroll-mt-24 rounded-xl border border-dashed border-gold/70 bg-gold/[.06] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold"><TicketPercentIcon className="size-4 text-gold" aria-hidden="true" />{t("Launch offer", "Ưu đãi ra mắt")}</span>
                  <code className="rounded-md border border-gold/60 bg-card px-2 py-0.5 font-mono text-[13px] font-bold tracking-wider select-all">{promo.code}</code>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  {t(<>Book by <b className="text-foreground">{until}</b> with the code (it is filled in for you): pay US${card.usd} ({vnd(card.vnd)}) once, and the card stays up <b className="text-foreground">{promo.months} months</b> instead of {card.days} days.</>,
                    <>Đặt chỗ trước hết ngày <b className="text-foreground">{until}</b> với mã này (đã điền sẵn): chuyển {vnd(card.vnd)} một lần, thẻ ở <b className="text-foreground">{promo.months} tháng</b> thay vì {card.days} ngày.</>)}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">{t(`Only for vnlogos's launch · while the ${card.slots} slots last`, `Chỉ trong dịp vnlogos ra mắt · đến khi hết ${card.slots} chỗ`)}</p>
              </div>
            )}
            <div className="mt-6">
              <Ticks items={[
                t(<>Your logo, one line and a direct link to your site<ExternalLinkIcon className="ml-1 inline size-3.5 -translate-y-px text-gold" aria-hidden="true" /></>, <>Logo, một dòng giới thiệu và link thẳng tới trang của bạn<ExternalLinkIcon className="ml-1 inline size-3.5 -translate-y-px text-gold" aria-hidden="true" /></>),
                t("Labelled “Sponsor” or “In kind”, the same size as a logo card", "Ghi rõ “Tài trợ” hoặc “Hiện vật”, cùng cỡ với một thẻ logo"),
                t(`${card.days} full days from the day it goes live`, `${card.days} ngày tính từ ngày thẻ lên`),
                t(<><b className="font-semibold text-foreground">{card.packs} Di sản packs</b> of your choice to keep: hand-drawn illustrations and seals, Personal licence</>, <><b className="font-semibold text-foreground">{card.packs} bộ Di sản</b> tự chọn, giữ luôn: minh hoạ và con dấu vẽ tay, giấy phép Cá nhân</>),
                t("A manage page: views and clicks per day, renew in one tap, edit or take the card down any time", "Trang quản lý: lượt xem và lượt bấm từng ngày, gia hạn một chạm, sửa hoặc gỡ thẻ bất cứ lúc nào"),
                t("A “Sponsor of vnlogos” badge for your site or README, and your logo in the vnlogos README on GitHub", "Huy hiệu “Nhà tài trợ vnlogos” cho web hoặc README của bạn, và logo của bạn trong README vnlogos trên GitHub"),
                t(<>Your logo in <SiteLink to="docs/#getting-started" className="underline decoration-border underline-offset-4 hover:decoration-gold">Getting started</SiteLink> on the Docs, the first command developers copy: <code className="font-mono text-[12.5px] text-foreground">npx vnlogos add your-brand</code></>,
                  <>Logo của bạn trong <SiteLink to="docs/#getting-started" className="underline decoration-border underline-offset-4 hover:decoration-gold">Bắt đầu nhanh</SiteLink> ở trang Tài liệu, lệnh đầu tiên dev chép về: <code className="font-mono text-[12.5px] text-foreground">npx vnlogos add thuong-hieu-cua-ban</code></>),
              ]} />
            </div>
            <SiteLink to={pay} className={cn(PRIMARY, "mt-7 w-full justify-center")}>
              {t("Book and pay by VietQR", "Đặt và thanh toán bằng VietQR")} <ArrowRightIcon className={ARROW} aria-hidden="true" />
            </SiteLink>
            <p className="mt-3 text-center text-[12px] text-muted-foreground">
              {t(<>Questions first, or paying from abroad? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className="underline underline-offset-2">{SPONSOR.contact ? "Email" : "GitHub"}</a></>,
                <>Muốn hỏi trước, hoặc trả từ nước ngoài? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className="underline underline-offset-2">{SPONSOR.contact ? "Email" : "GitHub"}</a></>)}
            </p>
          </div>
        </div>

        {running.length > 0 && (
          <div id="dang-tai-tro" className="sp-rv mt-16 scroll-mt-20 border-t pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className={H3}>{t("On now: the companies keeping vnlogos free", "Đang tài trợ: những đơn vị giữ vnlogos miễn phí")}</h3>
              <span className="font-mono text-[11.5px] text-muted-foreground">
                {free > 0 ? t(`${free} of ${card.slots} slots open`, `còn ${free}/${card.slots} chỗ`) : t("All slots taken", "Đã hết chỗ")}
              </span>
            </div>
            <LogoGrid className="mt-5 grid-cols-2 sm:grid-cols-4 lg:grid-cols-6">
              {running.map((s) => <SponsorTile key={s.id} s={s} />)}
              {free > 0 && <SponsorSlot />}
            </LogoGrid>
          </div>
        )}
      </section>

      {/* The other two ways: a Di sản pack, or any amount by VietQR. */}
      <section id="ung-ho" aria-labelledby="h-ung-ho" className="scroll-mt-20 border-t">
        <h2 id="h-ung-ho" className={cn(H2, "px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20")}>{t("Two other ways to keep it going", "Thêm hai cách để giữ dự án chạy")}</h2>
        <div className="mt-10 grid border-t md:grid-cols-2">
          <div id="di-san" className="sp-pack sp-rv flex scroll-mt-20 flex-col px-5 py-10 sm:px-8 lg:px-12">
            <div aria-hidden="true" className="sp-fan">
              {fan.map(([file]) => <img key={file} src={`/art/pro/${file}.png`} alt="" width={320} height={320} loading="lazy" />)}
            </div>
            <h3 className="mt-8 text-[20px] font-semibold tracking-tight">{t("Heritage packs", "Bộ Di sản")}</h3>
            <p className="mt-1 text-[15px] font-semibold">{t("from", "từ")} {vnd(fromPrice)}</p>
            <p className="mt-3 max-w-[40ch] flex-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {t("Full-colour icons and seals of 31 provinces, drawn by hand. You get files you can use, and the project gets paid. The free line icons are line versions of the same drawings.",
                "Icon minh hoạ màu và con dấu của 31 tỉnh, thành, vẽ tay. Bạn có file để dùng, dự án có tiền để vẽ tiếp. Bộ line icon miễn phí là bản nét của chính các hình này.")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <SiteLink to="di-san/" className={PRIMARY}>{t("See the packs", "Xem các gói")} <ArrowRightIcon className={ARROW} aria-hidden="true" /></SiteLink>
              <SiteLink to="tet/" className="text-sm font-medium underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-gold">{t("New: Tết Đinh Mùi 2027", "Mới: bộ Tết Đinh Mùi 2027")}</SiteLink>
            </div>
          </div>

          <div id="vietqr" className="sp-give sp-rv grid scroll-mt-20 content-start gap-6 border-t px-5 py-10 sm:grid-cols-[150px_minmax(0,1fr)] sm:px-8 md:border-t-0 md:border-l lg:px-12">
            {qr && (
              <figure className="w-[150px]">
                <div className="sp-qr rounded-2xl border bg-white">
                  <img src={qr.src} width={150} height={Math.round((qr.height / qr.width) * 150)} alt={t("VietQR code to give to vnlogos", "Mã VietQR để ủng hộ vnlogos")} loading="lazy" className="w-full rounded-2xl" />
                </div>
                <figcaption className="mt-2 font-mono text-[10.5px] text-muted-foreground">{qr.bank} · Napas 247</figcaption>
              </figure>
            )}
            <div>
              <h3 className="text-[20px] font-semibold tracking-tight">{t("Any amount", "Ủng hộ tuỳ tâm")}</h3>
              <p className="mt-1 text-[15px] font-semibold">VietQR</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
                {t("Scan with any Vietnamese bank or wallet app and pick the amount. Add “vnlogos” to the message if you like.", "Quét bằng app ngân hàng hay ví nào cũng được, số tiền tuỳ bạn. Ghi “vnlogos” vào nội dung nếu muốn.")}
              </p>
              {qr && (
                <ul aria-label={t("Suggested amounts", "Gợi ý số tiền")} className="mt-4 grid gap-1.5">
                  {qr.amounts.map((a) => (
                    <li key={a.vnd} className="flex items-baseline justify-between gap-4 border-b border-dashed pb-1.5 text-[13.5px]">
                      <span className="text-muted-foreground">{vi ? a.vi : a.en}</span>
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
      <section id="hoi-dap" aria-labelledby="h-hoi-dap" className="grid scroll-mt-20 gap-8 border-t px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:px-12 lg:py-20">
        <div className="h-fit lg:sticky lg:top-24">
          <h2 id="h-hoi-dap" className={H2}>{t("Questions", "Hỏi đáp")}</h2>
          <p className="mt-3 max-w-[30ch] text-[14px] leading-relaxed text-muted-foreground">
            {t(<>Something else? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className={LINK}>Ask on {SPONSOR.contact ? "email" : "GitHub"}</a>.</>,
              <>Còn điều gì khác? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className={LINK}>Hỏi qua {SPONSOR.contact ? "email" : "GitHub"}</a>.</>)}
          </p>
        </div>
        <div className="divide-y border-y">
          <Question id="hai-loai-the" q={t("What is the difference between “Sponsor” and “In kind”?", "Thẻ “Tài trợ” và “Hiện vật” khác nhau thế nào?")}>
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

          <Question id="noi-quy" q={t("Which products can book a card?", "Sản phẩm nào được đặt thẻ?")}>
            <p>{t("Products for people who build: tools, APIs, hosting, courses, communities, tech jobs.", "Sản phẩm cho người làm sản phẩm: công cụ, API, hosting, khoá học, cộng đồng, tuyển dụng IT.")}</p>
            <ul className="my-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {SAMPLES.map((s) => (
                <li key={s.icon} className="flex items-center gap-2.5 text-[13px] text-foreground">
                  <IconCoin id={s.icon} className="size-8" iconClassName="size-5" />
                  {s.name[lang] || s.name.en}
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

          <Question id="mien-phi" q={t("Can I help without paying?", "Giúp mà không tốn đồng nào được không?")}>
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
