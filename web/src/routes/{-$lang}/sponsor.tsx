// /sponsor/ and /vi/sponsor/: the three ways to support vnlogos (a sponsor card, the Di sản packs,
// a gift by VietQR), who sees the card, and the rules for it. Settings: web/src/content/sponsor.ts.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, ExternalLinkIcon, SearchIcon, SparklesIcon } from "lucide-react"
import type { ReactNode } from "react"
import { LogoCard, LogoGrid, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { IconCoin, KindBadge, SponsorSlot, SponsorTile, usePromo, useSponsors } from "@/components/site/sponsor-card"
import { PREVIEWS, SAMPLES, SPONSOR, promoDate, sponsorUrl } from "@/content/sponsor"
import { EDITIONS, TIERS, USD, areaName, directCheckout, fromPrice, regionCheckout, tierName, tierUse, vnd } from "@/content/heritage"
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

function Section({ id, eyebrow, title, children, className }: { id: string; eyebrow: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className={cn("scroll-mt-20 border-t px-5 py-14 sm:px-8 lg:px-12", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={`h-${id}`} className="mt-3 max-w-[22em] text-[clamp(24px,3vw,32px)] leading-tight font-semibold tracking-tight text-balance">{title}</h2>
      {children}
    </section>
  )
}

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

function Sponsor() {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const { card, qr, audience } = SPONSOR
  const running = useSponsors()
  const promo = usePromo()
  const until = promo ? promoDate(promo.to, vi) : ""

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

  const areas = new Map<string, { id: string; name: string; url: string }[]>()
  for (const e of EDITIONS) {
    const url = regionCheckout(e.id)
    if (!url) continue
    const area = areaName(lang, e.area)
    areas.set(area, [...(areas.get(area) ?? []), { id: e.id, name: e.short, url }])
  }

  const ways: { id: string; tag: string; title: string; price: ReactNode; text: string; cta: string; href: string }[] = [
    {
      id: "card", tag: t("For companies", "Cho doanh nghiệp"), title: t("Sponsor card", "Thẻ tài trợ"),
      price: <>{vnd(card.vnd)}<small> / {card.days} {t("days", "ngày")}</small></>,
      text: t("Your logo, one line and a link, first in the logo grids and on every logo page.", "Logo, một dòng giới thiệu và link của bạn, đứng đầu lưới logo và có mặt trên mọi trang logo."),
      cta: t("Book a slot", "Đặt chỗ"), href: "#the-tai-tro",
    },
    {
      id: "pack", tag: t("For designers and teams", "Cho người làm thiết kế"), title: t("Heritage packs", "Bộ Di sản"),
      price: <>{t("from", "từ")} {vnd(fromPrice)}</>,
      text: t("Full-colour icons and seals of 31 provinces, drawn by hand. You get files you can use, and the project gets paid.", "Icon minh hoạ màu và con dấu của 31 tỉnh, thành, vẽ tay. Bạn có file để dùng, dự án có tiền để vẽ tiếp."),
      cta: t("See the packs", "Xem các gói"), href: "#di-san",
    },
    {
      id: "gift", tag: t("For anyone", "Cho mọi người"), title: t("Any amount", "Ủng hộ tuỳ tâm"),
      price: <>VietQR</>,
      text: t("Scan with any Vietnamese bank app. A coffee's worth helps as much as you'd think.", "Quét bằng app ngân hàng nào cũng được. Một ly cà phê cũng giúp nhiều hơn bạn nghĩ."),
      cta: t("Scan the code", "Quét mã"), href: "#vietqr",
    },
  ]

  return (
    <main id="main" className="mx-auto max-w-[1180px] border-x">
      {/* Hero: the pitch on the left, the card where it would sit on the right. */}
      <section aria-labelledby="h-sp" className="grid items-center gap-10 px-5 pt-14 pb-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-12">
        <div>
          {/* The six line icons of the home sample cards, struck as gold coins. Each opens its icon page. */}
          <ul aria-label={t("Line icons from the library", "Line icon trong thư viện")} className="mb-6 flex flex-wrap gap-2.5">
            {SAMPLES.map(({ icon: id }) => {
              const name = lineById.get(id)?.name ?? id
              return (
                <li key={id}>
                  <SiteLink to={`icons/${id}/`} title={name} aria-label={name} className="block rounded-full transition-transform hover:-translate-y-0.5">
                    <IconCoin id={id} />
                  </SiteLink>
                </li>
              )
            })}
          </ul>
          {promo && (
            <a href="#uu-dai" className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/60 bg-card py-1.5 pr-3.5 pl-2 text-[13px] leading-snug transition-colors hover:border-gold">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold"><SparklesIcon className="size-3.5" aria-hidden="true" /></span>
              <span>
                {t(<><b className="font-semibold">Launch offer</b>: pay for one month, stay up {promo.months}. Until {until}.</>,
                  <><b className="font-semibold">Ưu đãi ra mắt</b>: trả 1 tháng, thẻ ở {promo.months} tháng. Đến hết {until}.</>)}
              </span>
            </a>
          )}
          <span className="eyebrow block">{t("Sponsor · Support", "Tài trợ · Ủng hộ")}</span>
          <h1 id="h-sp" className="mt-3 max-w-[14em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
            {t("Sponsor the logo library Vietnamese developers open every day", "Tài trợ thư viện logo mà dev Việt mở mỗi ngày")}
          </h1>
          <p className="mt-4 max-w-[36em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
            {t(
              "vnlogos is free, has no ads and sets no cookies. One sponsor card, a paid icon pack and gifts keep it that way, and pay for the next province to be drawn.",
              "vnlogos miễn phí, không quảng cáo, không cookie. Một thẻ tài trợ, một bộ icon trả phí và những phần ủng hộ giữ nó như vậy, và trả cho tỉnh tiếp theo được vẽ.",
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#the-tai-tro" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85">
              {t("Book a sponsor card", "Đặt thẻ tài trợ")} <ArrowRightIcon className="size-4" aria-hidden="true" />
            </a>
            <a href="#vietqr" className="inline-flex h-10 items-center rounded-lg border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted">
              {t("Give any amount", "Ủng hộ tuỳ tâm")}
            </a>
          </div>
        </div>
        <figure className="overflow-hidden rounded-2xl border bg-muted/40">
          <div aria-hidden="true" className="flex items-center gap-2.5 border-b bg-background/60 px-4 py-2.5 sm:px-5">
            <span className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border bg-panel px-3 py-1.5 text-[12.5px] text-muted-foreground">
              <SearchIcon className="size-3.5 shrink-0" />
              <span className="truncate">{t(`Search ${ALL} logos and icons…`, `Tìm trong ${ALL} logo và icon…`)}</span>
            </span>
            <span className="rounded-full bg-foreground px-2.5 py-1 text-[11.5px] font-medium text-background">{t("All", "Tất cả")}</span>
          </div>
          <div className="p-4 sm:p-5">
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

      {/* Three ways, side by side. */}
      <section aria-label={t("Three ways to support", "Ba cách ủng hộ")} className="grid border-t md:grid-cols-3">
        {ways.map((w, i) => (
          <a key={w.id} href={w.href} className={cn("group flex flex-col gap-3 px-5 py-8 transition-colors hover:bg-muted/50 sm:px-8", i > 0 && "border-t md:border-t-0 md:border-l")}>
            <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{w.tag}</span>
            <span className="text-lg font-semibold tracking-tight">{w.title}</span>
            <span className="text-[26px] leading-none font-bold tracking-tight [&_small]:text-[14px] [&_small]:font-medium [&_small]:text-muted-foreground">{w.price}</span>
            <span className="text-[14px] leading-relaxed text-muted-foreground">{w.text}</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-primary">
              {w.cta} <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </section>

      {/* Who is on now: the running cards and the free slots. */}
      {running.length > 0 && (
        <Section id="dang-tai-tro" eyebrow={t("On now", "Đang tài trợ")} title={t("The companies keeping vnlogos free", "Những đơn vị đang giữ vnlogos miễn phí")}>
          <LogoGrid className="mt-8 grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(156px,1fr))]">
            {running.map((s) => <SponsorTile key={s.id} s={s} />)}
            {Array.from({ length: Math.max(0, card.slots - running.length) }, (_, i) => <SponsorSlot key={i} />)}
          </LogoGrid>
        </Section>
      )}

      {/* Who sees it: real numbers, dated. */}
      <Section id="ai-thay" eyebrow={t("Who sees it", "Ai sẽ thấy")} title={t("Developers in Vietnam, while they build", "Dev ở Việt Nam, đúng lúc họ đang làm sản phẩm")}>
        <p className="mt-4 max-w-[46em] text-[15.5px] leading-relaxed text-muted-foreground">
          {t(
            "People come for a bank logo for a payment screen, a brand tile for a delivery app, or a place icon for a travel site. Most arrive from Facebook groups, GitHub and search, and many copy or download something before they leave.",
            "Người ta đến để lấy logo ngân hàng cho màn hình thanh toán, tile thương hiệu cho app giao hàng, hay icon địa danh cho web du lịch. Phần lớn đến từ các nhóm Facebook, GitHub và Google, và nhiều người copy hoặc tải file trước khi đi.",
          )}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border lg:grid-cols-4">
          {([
            [audience.views.toLocaleString(vi ? "vi-VN" : "en-US"), t(`page views in ${audience.days} days`, `lượt xem trong ${audience.days} ngày`)],
            [`${audience.vn}%`, t("from Vietnam", "từ Việt Nam")],
            [`${audience.acted}%`, t("of views end in a copy or download", "lượt xem có copy hoặc tải file")],
            [site.stars ? `${site.stars.toLocaleString(vi ? "vi-VN" : "en-US")}★` : `${PAGES}`, site.stars ? t("stars on GitHub", "sao trên GitHub") : t("logo and icon pages", "trang logo và icon")],
          ] as [string, string][]).map(([n, label]) => (
            <div key={label} className="bg-card px-5 py-6">
              <dt className="sr-only">{label}</dt>
              <dd className="text-[30px] leading-none font-bold tracking-tight">{n}</dd>
              <dd className="mt-2 text-[13px] text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 font-mono text-[11.5px] text-muted-foreground">
          {t(<>Counted without cookies, {audience.en}. What is counted: <SiteLink to="privacy/" className="underline underline-offset-2">privacy</SiteLink>.</>,
            <>Đếm không cookie, {audience.vi}. Đếm những gì: xem <SiteLink to="privacy/" className="underline underline-offset-2">quyền riêng tư</SiteLink>.</>)}
        </p>
      </Section>

      {/* The sponsor card: where, how to book, the rules. */}
      <Section id="the-tai-tro" eyebrow={t("Sponsor card", "Thẻ tài trợ")} title={t("One card, two places people already look", "Một thẻ, ở hai nơi người ta đang nhìn")}>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
          <div className="grid gap-8">
            <div>
              <h3 className="text-[15px] font-semibold">{t("Where it shows", "Hiện ở đâu")}</h3>
              <div className="mt-3">
                <Ticks items={[
                  t("First in the logo grid on the home page and the Icons page, whenever no search or filter is on. Never inside search results.", "Ô đầu tiên trong lưới logo ở trang chủ và trang Icon, khi chưa tìm hay lọc gì. Không bao giờ chen vào kết quả tìm kiếm."),
                  t(`Next to the details on all ${PAGES} logo and icon pages, the pages people land on from Google.`, `Cạnh phần chi tiết trên cả ${PAGES} trang logo và icon, những trang người ta vào thẳng từ Google.`),
                  t("In English and in Vietnamese, light and dark.", "Cả bản tiếng Việt và tiếng Anh, giao diện sáng và tối."),
                ]} />
              </div>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold">{t("How to book", "Cách đặt")}</h3>
              <ol className="mt-3 grid gap-3.5">
                {[
                  [t("Scan and pay", "Quét mã, thanh toán"), t("A VietQR code with the amount and a payment code filled in. Any Vietnamese bank app works.", "Mã VietQR đã điền sẵn số tiền và mã thanh toán. App ngân hàng nào cũng quét được.")],
                  [t("Fill in your card", "Điền thông tin thẻ"), t("The page moves on by itself once the money arrives: name, link, one line, and your logo.", "Tiền về là trang tự chuyển tiếp: tên, link, một dòng giới thiệu và logo.")],
                  [t("Go live", "Lên sóng"), t(`Logo already in the library? Pick it and the card is up at once, for ${card.days} full days. If not, upload it: vnlogos redraws it, and your days start when it goes up.`, `Logo đã có trong thư viện? Chọn là thẻ lên ngay, đủ ${card.days} ngày. Chưa có thì tải lên: vnlogos vẽ lại, và ngày của bạn tính từ lúc thẻ lên.`)],
                ].map(([b, s], i) => (
                  <li key={b} className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 gap-y-0.5">
                    <span aria-hidden="true" className="row-span-2 grid size-[30px] place-items-center rounded-full border border-gold font-mono text-[13px] text-gold">{i + 1}</span>
                    <b className="text-[14.5px] font-semibold">{b}</b>
                    <span className="text-[13.5px] text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="h-fit rounded-2xl border bg-card p-6">
            <div className="flex items-baseline gap-2">
              <span className="text-[34px] leading-none font-bold tracking-tight">{vnd(card.vnd)}</span>
              <span className="text-sm text-muted-foreground">/ {card.days} {t("days", "ngày")}</span>
            </div>
            <p className="mt-1.5 font-mono text-[11.5px] text-muted-foreground">
              {t(`about US$${card.usd} · ${card.slots} cards at a time · VietQR`, `khoảng US$${card.usd} · ${card.slots} thẻ cùng lúc · VietQR`)}
            </p>
            {promo && (
              <div id="uu-dai" className="mt-5 scroll-mt-24 rounded-xl border border-dashed border-gold/70 bg-gold/[.06] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold"><SparklesIcon className="size-4 text-gold" aria-hidden="true" />{t("Launch offer", "Ưu đãi ra mắt")}</span>
                  <code className="rounded-md border border-gold/60 bg-card px-2 py-0.5 font-mono text-[13px] font-bold tracking-wider select-all">{promo.code}</code>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  {t(<>Book by <b className="text-foreground">{until}</b> with the code (it is filled in for you): pay US${card.usd} ({vnd(card.vnd)}) once, and the card stays up <b className="text-foreground">{promo.months} months</b> instead of {card.days} days.</>,
                    <>Đặt chỗ trước hết ngày <b className="text-foreground">{until}</b> với mã này (đã điền sẵn): chuyển {vnd(card.vnd)} một lần, thẻ ở <b className="text-foreground">{promo.months} tháng</b> thay vì {card.days} ngày.</>)}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">{t(`Only for vnlogos's launch · while the ${card.slots} slots last`, `Chỉ trong dịp vnlogos ra mắt · đến khi hết ${card.slots} chỗ`)}</p>
              </div>
            )}
            <div className="mt-5">
              <Ticks items={[
                t(<>Your logo, one line and a direct link to your site<ExternalLinkIcon className="ml-1 inline size-3.5 -translate-y-px text-gold" aria-hidden="true" /></>, <>Logo, một dòng giới thiệu và link thẳng tới trang của bạn<ExternalLinkIcon className="ml-1 inline size-3.5 -translate-y-px text-gold" aria-hidden="true" /></>),
                t("Labelled “Sponsor” or “In kind”, the same size as a logo card", "Ghi rõ “Tài trợ” hoặc “Hiện vật”, cùng cỡ với một thẻ logo"),
                t(`${card.days} full days from the day it goes live`, `${card.days} ngày tính từ ngày thẻ lên`),
                t(<><b className="font-semibold">{card.packs} Di sản packs</b> of your choice to keep: hand-drawn illustrations and seals, Personal licence</>, <><b className="font-semibold">{card.packs} bộ Di sản</b> tự chọn, giữ luôn: minh hoạ và con dấu vẽ tay, giấy phép Cá nhân</>),
                t("A manage page: views and clicks per day, renew in one tap, edit or take the card down any time", "Trang quản lý: lượt xem và lượt bấm từng ngày, gia hạn một chạm, sửa hoặc gỡ thẻ bất cứ lúc nào"),
                t("A “Sponsor of vnlogos” badge for your site or README, and your logo in the vnlogos README on GitHub", "Huy hiệu “Nhà tài trợ vnlogos” cho web hoặc README của bạn, và logo của bạn trong README vnlogos trên GitHub"),
                t("Counted without cookies or tracking scripts: the site stays cookie-free", "Đếm lượt không cookie, không script theo dõi: site vẫn không cookie"),
              ]} />
            </div>
            <SiteLink to={promo ? `sponsor/pay/?promo=${promo.code}` : "sponsor/pay/"}
              className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85">
              {t("Book and pay by VietQR", "Đặt và thanh toán bằng VietQR")} <ArrowRightIcon className="size-4" aria-hidden="true" />
            </SiteLink>
            <p className="mt-2.5 text-center text-[12px] text-muted-foreground">
              {t(<>Questions first, or paying from abroad? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className="underline underline-offset-2">{SPONSOR.contact ? "Email" : "GitHub"}</a></>,
                <>Muốn hỏi trước, hoặc trả từ nước ngoài? <a href={book} target={SPONSOR.contact ? undefined : "_blank"} rel="noopener" className="underline underline-offset-2">{SPONSOR.contact ? "Email" : "GitHub"}</a></>)}
            </p>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-[15px] font-semibold">{t("Two kinds of cards", "Hai loại thẻ")}</h3>
          <p className="mt-1.5 max-w-[46em] text-[14px] leading-relaxed text-muted-foreground">
            {t("Every card says which kind it is, so a visitor always knows who is on the page and why.",
              "Thẻ nào cũng ghi rõ mình thuộc loại nào, để người xem luôn biết ai đang có mặt trên trang và vì sao.")}
          </p>
          <dl className="mt-5 grid gap-3 md:grid-cols-2">
            {([
              ["paid", t(`A paid slot, booked for ${card.days} days at the price above.`, `Một ô trả tiền, đặt theo ${card.days} ngày với giá ở trên.`),
                t("For a product that wants to reach developers in Vietnam.", "Dành cho sản phẩm muốn đến tay dev ở Việt Nam.")],
              ["kind", t("A company that supports vnlogos with its open-source program instead of money: hosting, CI, design tools, fonts or API credits that keep the project running.", "Một công ty ủng hộ vnlogos bằng chương trình cho dự án mã nguồn mở thay vì tiền: hosting, CI, công cụ thiết kế, font hay credit API giúp dự án chạy."),
                t("Same card, same place, as long as the support lasts.", "Cùng thẻ, cùng chỗ, trong suốt thời gian còn ủng hộ.")],
            ] as ["paid" | "kind", string, string][]).map(([kind, what, note]) => (
              <div key={kind} className="grid gap-3 rounded-xl border bg-card p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-4">
                <dt className="pt-0.5"><KindBadge kind={kind} /></dt>
                <dd>
                  <p className="text-[14.5px] leading-relaxed">{what}</p>
                  <p className="mt-1 text-[13px] text-muted-foreground">{note}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 rounded-2xl border border-dashed p-6 sm:p-7">
          <h3 className="text-[15px] font-semibold">{t("House rules", "Nội quy")}</h3>
          <ul className="mt-4 grid gap-x-10 gap-y-3 text-[14px] leading-relaxed text-muted-foreground md:grid-cols-2">
            <li>{t("Products for people who build: tools, APIs, hosting, courses, communities, tech jobs.", "Sản phẩm cho người làm sản phẩm: công cụ, API, hosting, khoá học, cộng đồng, tuyển dụng IT.")}</li>
            <li>{t("No gambling, crypto speculation, payday or app loans, alcohol, multi-level marketing, adult content, or anything misleading.", "Không cờ bạc, đầu cơ tiền mã hoá, vay tiêu dùng hay vay qua app, rượu bia, đa cấp, nội dung người lớn, hay bất cứ gì gây hiểu nhầm.")}</li>
            <li>{t("A bank or brand in the library can book a card, but its own logo doesn't move: order, colours and data stay as they are for everyone.", "Ngân hàng hay thương hiệu có trong thư viện vẫn đặt thẻ được, nhưng logo của họ không đổi: thứ tự, màu và dữ liệu giữ nguyên như mọi logo khác.")}</li>
            <li>{t(`${card.slots} cards at a time, first come, first served. vnlogos may turn down a sponsor that doesn't fit.`, `Tối đa ${card.slots} thẻ cùng lúc, ai đặt trước có trước. vnlogos có quyền từ chối thẻ không phù hợp.`)}</li>
          </ul>
        </div>
      </Section>

      {/* Di sản: previews, packs, one link per province. */}
      <Section id="di-san" eyebrow={t("Heritage packs", "Bộ Di sản")} title={t("Buy the drawings behind the free line icons", "Mua bản vẽ màu đứng sau bộ line icon miễn phí")}>
        <p className="mt-4 max-w-[46em] text-[15.5px] leading-relaxed text-muted-foreground">
          {t(
            <>Each province has 16 illustrated icons and 4 seals, as SVG and transparent PNG. The free <SiteLink to="icons/" className="text-foreground underline underline-offset-3">line icons</SiteLink> are line versions of the same drawings. Pay by card through Polar and download the zip right away. The Heritage packs (Di sản) are not MIT licensed: each pack allows its own range of uses.</>,
            <>Mỗi tỉnh có 16 icon minh hoạ và 4 con dấu, dạng SVG và PNG nền trong suốt. Bộ <SiteLink to="icons/" className="text-foreground underline underline-offset-3">line icon</SiteLink> miễn phí là bản nét của chính các hình này. Trả bằng thẻ qua Polar, tải file zip ngay sau đó. Bộ Di sản không theo giấy phép MIT: mỗi gói cho một phạm vi dùng riêng.</>,
          )}
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
        <SiteLink to="di-san/" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary/85">
          {t("See every province's drawings", "Xem hình của từng tỉnh")} <ArrowRightIcon className="size-4" aria-hidden="true" />
        </SiteLink>
        <SiteLink to="tet/" className="inline-flex items-center gap-2 rounded-lg border border-gold/60 bg-card px-4 py-2.5 text-[14px] font-medium transition-colors hover:bg-muted">
          {t("New: the Tết Đinh Mùi 2027 pack, with 16 free Tết line icons", "Mới: bộ Tết Đinh Mùi 2027, kèm 16 line icon Tết miễn phí")} <ArrowRightIcon className="size-4" aria-hidden="true" />
        </SiteLink>
        </div>
        <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {PREVIEWS.map(([file, nameVi, nameEn]) => (
            <li key={file}>
              <img src={`/art/pro/${file}.png`} alt={vi ? nameVi : nameEn} width={320} height={320} loading="lazy" className="aspect-square w-full rounded-2xl" />
              <span className="mt-1.5 block text-[11.5px] leading-snug text-muted-foreground">{vi ? nameVi : nameEn}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 font-mono text-[11px] text-muted-foreground">{t("Previews carry a watermark; the files you buy do not.", "Ảnh xem trước có đóng dấu; file mua về thì không.")}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TIERS.map((tier) => {
            const name = tierName(lang, tier)
            const use = tierUse(lang, tier)
            const direct = directCheckout(tier)
            const featured = tier.id === "commercial"
            return (
              <div key={tier.id} className={cn("flex flex-col rounded-2xl border bg-card p-5", featured && "border-gold/60 ring-1 ring-gold/30")}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{name}</span>
                  {featured && <span className="rounded-full border border-gold/50 px-2 py-0.5 font-mono text-[10px] tracking-wider text-gold">{t("ALL PROVINCES", "MỌI TỈNH")}</span>}
                </div>
                <span className="mt-3 text-[26px] leading-none font-bold tracking-tight">{vnd(tier.price)}</span>
                {!vi && USD[tier.id] && <span className="mt-1 font-mono text-[11.5px] text-muted-foreground">US${USD[tier.id]}</span>}
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{use}</p>
                <a href={direct ?? "#di-san-vung"} rel={direct ? "noopener" : undefined}
                  className={cn("mt-5 flex h-9 items-center justify-center gap-1.5 rounded-lg text-sm font-medium transition-colors",
                    featured ? "bg-primary text-primary-foreground hover:bg-primary/85" : "border bg-background hover:bg-muted")}>
                  {direct ? t("Buy", "Mua") : t("Pick a province", "Chọn tỉnh")} <ArrowRightIcon className="size-4" aria-hidden="true" />
                </a>
              </div>
            )
          })}
        </div>

        <div id="di-san-vung" className="mt-10 scroll-mt-20">
          <h3 className="text-[15px] font-semibold">{t("Personal pack: pick a province", "Gói Cá nhân: chọn một tỉnh")}</h3>
          <div className="mt-4 grid gap-5">
            {[...areas].map(([area, list]) => (
              <div key={area} className="grid gap-2 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-4">
                <span className="pt-1.5 font-mono text-[11.5px] tracking-wider text-muted-foreground uppercase">{area}</span>
                <div className="flex flex-wrap gap-2">
                  {list.map((r) => (
                    <a key={r.id} href={r.url} rel="noopener" className="rounded-full border bg-background px-3 py-1.5 text-[13px] transition-colors hover:border-gold hover:text-foreground">{r.name}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Any amount, by VietQR. */}
      <Section id="vietqr" eyebrow={t("Any amount", "Tuỳ tâm")} title={t("Or just send a coffee's worth", "Hoặc gửi một ly cà phê")}>
        <div className="mt-8 grid items-start gap-10 md:grid-cols-[auto_minmax(0,1fr)]">
          {qr && (
            <figure className="w-[240px] max-w-full">
              <img src={qr.src} width={240} height={Math.round((qr.height / qr.width) * 240)} alt={t("VietQR code to give to vnlogos", "Mã VietQR để ủng hộ vnlogos")} loading="lazy" className="w-full rounded-2xl border bg-white" />
              <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">{qr.bank} · VietQR · Napas 247</figcaption>
            </figure>
          )}
          <div className="grid max-w-[34em] gap-6">
            <p className="text-[15.5px] leading-relaxed text-muted-foreground">
              {t("Scan with any Vietnamese bank or wallet app and pick the amount. Add “vnlogos” to the message if you like.", "Quét bằng app ngân hàng hay ví nào cũng được, số tiền tuỳ bạn. Ghi “vnlogos” vào nội dung nếu muốn.")}
            </p>
            {qr && <ul aria-label={t("Suggested amounts", "Gợi ý số tiền")} className="-mt-2 flex flex-wrap gap-2">
              {qr.amounts.map((a) => (
                <li key={a.vnd} className="rounded-full border bg-card px-3 py-1.5 text-[13px]">
                  <span className="font-semibold">{vnd(a.vnd)}</span>
                  <span className="text-muted-foreground"> · {vi ? a.vi : a.en}</span>
                </li>
              ))}
            </ul>}
            {SPONSOR.github && (
              <p className="text-[15.5px] leading-relaxed text-muted-foreground">
                {t(<>Outside Vietnam, or by card: <a href={sponsorUrl(SPONSOR.github)} className="text-foreground underline underline-offset-3">GitHub Sponsors</a>, monthly or once.</>,
                  <>Ở nước ngoài, hoặc muốn trả bằng thẻ: <a href={sponsorUrl(SPONSOR.github)} className="text-foreground underline underline-offset-3">GitHub Sponsors</a>, hằng tháng hoặc một lần.</>)}
              </p>
            )}
            <div>
              <h3 className="text-[15px] font-semibold">{t("Where it goes", "Tiền dùng vào đâu")}</h3>
              <div className="mt-3">
                <Ticks items={[
                  t("Drawing line icons and dishes for the provinces that have few, in the order of the requests page.", "Vẽ thêm line icon và món ăn cho các tỉnh còn ít hình, theo thứ tự trên trang yêu cầu."),
                  t("Adding bank and brand logos, and keeping colours and statement spellings right.", "Thêm logo ngân hàng, thương hiệu, và giữ màu, cách in trên sao kê luôn đúng."),
                  t("The domain, and time for issues and pull requests.", "Tên miền, và thời gian trả lời issue, pull request."),
                ]} />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Free ways to help. */}
      <Section id="mien-phi" eyebrow={t("No money needed", "Không cần tiền")} title={t("Help for free", "Giúp mà không tốn đồng nào")}>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {([
            [t("Star it", "Thả sao"), t("Stars are how other developers find vnlogos.", "Sao là cách dev khác tìm ra vnlogos."), REPO, t("Open GitHub", "Mở GitHub")],
            [t("Share it", "Chia sẻ"), t("With anyone building a Vietnamese app, site or design.", "Với ai đang làm app, web hay thiết kế có chất Việt."), null, null],
            [t("Ask for a logo", "Yêu cầu logo"), t("And 👍 the requests you need too.", "Và thả 👍 cho yêu cầu bạn cũng cần."), "request/", t("Requests", "Trang yêu cầu")],
            [t("Fix something", "Sửa một chỗ"), t("A wrong colour, an old logo, a new brand.", "Màu sai, logo cũ, thương hiệu mới."), "contributing/", t("Contributing", "Hướng dẫn đóng góp")],
          ] as [string, string, string | null, string | null][]).map(([title, text, to, label]) => (
            <li key={title} className="flex flex-col rounded-xl border bg-card p-5">
              <b className="text-[15px] font-semibold">{title}</b>
              <span className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{text}</span>
              {to && label && (/^https?:/.test(to)
                ? <a href={to} className="mt-3 text-sm font-medium text-primary hover:underline">{label}</a>
                : <SiteLink to={to} className="mt-3 text-sm font-medium text-primary hover:underline">{label}</SiteLink>)}
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[52em] text-[13px] leading-relaxed text-muted-foreground">
          {t(
            <>Sponsoring or giving buys no rights to any bank or brand logo here; those stay trademarks of their owners (<SiteLink to="legal/#trademarks" className="underline underline-offset-2">legal notice</SiteLink>). Everything that is free stays free for everyone.</>,
            <>Tài trợ hay ủng hộ không cho quyền gì với logo ngân hàng, thương hiệu trong thư viện; chúng vẫn là nhãn hiệu của chủ sở hữu (<SiteLink to="legal/#trademarks" className="underline underline-offset-2">thông tin pháp lý</SiteLink>). Mọi thứ miễn phí vẫn miễn phí cho tất cả.</>,
          )}
        </p>
      </Section>
    </main>
  )
}
