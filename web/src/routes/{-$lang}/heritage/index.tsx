// /heritage/ and /vi/heritage/: the Di sản shop. Every province as a card (its 16 drawings on one
// cover), filtered by area or by what is drawn, then the three packs and what is in them.
// Each card opens /heritage/<id>/ with every drawing and seal, and adds its province to the cart
// (@/lib/heritage-cart; the bar at the bottom goes to /heritage/pay/). Behind the title, the face of a
// bronze drum turns, its sun bumping each time the cart changes. Data: @/content/heritage; the search
// also reads each drawing's place (@/content/heritage-detail).
import { useState, type ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, SearchIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { AddButton, CartBar } from "@/components/site/heritage-cart"
import { DrumFace } from "@/components/site/heritage-motion"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Toggle } from "@/components/ui/toggle"
import {
  AREAS, EDITIONS, batchName, ICON_COUNT, SEAL_COUNT, TIERS, USD, areaName, coverSrc, fromPrice,
  payPath, personalTier, tierName, tierUse, vnd, type Edition,
} from "@/content/heritage"
import { detailById } from "@/content/heritage-detail"
import { fold } from "@/lib/data"
import { count, useCart } from "@/lib/heritage-cart"
import { useLang, useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/heritage/")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "heritage/",
      title: t(`Heritage: hand-drawn icons of ${EDITIONS.length} Vietnamese provinces · vnlogos`, `Bộ icon Di sản vẽ tay của ${EDITIONS.length} tỉnh, thành · vnlogos`),
      description: t(`Full-colour illustrated icons and seals of ${EDITIONS.length} Vietnamese provinces, drawn by hand: ${ICON_COUNT} icons, ${SEAL_COUNT} seals, SVG and transparent PNG. See every drawing, then buy one province or the whole set for commercial work.`, `Icon minh hoạ màu và con dấu của ${EDITIONS.length} tỉnh, thành Việt Nam, vẽ tay: ${ICON_COUNT} icon, ${SEAL_COUNT} con dấu, SVG và PNG nền trong suốt. Xem đủ từng bộ rồi mua một tỉnh từ ${vnd(fromPrice)}, hoặc cả bộ cho dự án thương mại.`),
    })
  },
  component: Shop,
})

/**
 * A search finds a province by its own names, or by one drawing that has every word ("chợ nổi").
 * Words match from the start of a word; typed with tones they match those tones ("phở" is not "phố").
 */
type Hay = { plain: string; toned: string }
const hayOf = (s: string): Hay => ({ plain: ` ${fold(s)}`, toned: ` ${s.normalize("NFC").toLowerCase()}` })
const hit = (h: Hay, w: string) => (fold(w) === w ? h.plain : h.toned).includes(` ${w}`)
const names = new Map(EDITIONS.map((e) => [e.id, hayOf([e.name, e.short, e.id.replace(/-/g, " "), ...e.seals.map((s) => s.name)].join(" "))]))
const iconHay = new Map(EDITIONS.flatMap((e) => detailById.get(e.id)!.icons.map((i) => [`${e.id}/${i.id}`, hayOf(`${i.name} ${i.oldProvince} ${i.place}`)] as const)))
const byName = (e: Edition, words: string[]) => words.every((w) => hit(names.get(e.id)!, w))
const matches = (e: Edition, words: string[]) => e.icons.filter((i) => words.every((w) => hit(iconHay.get(`${e.id}/${i.id}`)!, w)))

function Section({ id, eyebrow, title, children, className }: { id: string; eyebrow: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className={cn("scroll-mt-20 border-t px-5 py-14 sm:px-8 lg:px-12", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={`h-${id}`} className="mt-3 max-w-[22em] text-[clamp(24px,3vw,32px)] leading-tight font-semibold tracking-tight text-balance">{title}</h2>
      {children}
    </section>
  )
}

function Shop() {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const [q, setQ] = useState("")
  const [area, setArea] = useState<"all" | string>("all")
  const words = q.normalize("NFC").toLowerCase().trim().split(/\s+/).filter(Boolean)
  const shown = EDITIONS.filter((e) => (area === "all" || e.area === area) && (!words.length || byName(e, words) || matches(e, words).length > 0))
  const n = shown.length
  const personal = personalTier?.price ?? fromPrice
  const inCart = count(useCart())

  const inPack: string[] = t([
    "16 illustrated icons as SVG, 160 px, each with a small version for 64 px and below",
    "4 seals of the province, in colour, in one-colour vermilion with the letters cut out, and in ink",
    "Transparent PNGs: icons at 160, 320 and 480 px, small icons at 32, 48 and 64 px, seals at 200, 400 and 800 px",
    "React components in TypeScript, and a manifest with each subject's names, places and dates",
  ], [
    "16 icon minh hoạ SVG 160 px, mỗi icon kèm bản nhỏ cho cỡ 64 px trở xuống",
    "4 con dấu của tỉnh: bản màu, bản một màu son khoét chữ và bản mực",
    "PNG nền trong suốt: icon 160, 320, 480 px, bản nhỏ 32, 48, 64 px, con dấu 200, 400, 800 px",
    "Component React (TypeScript), và file manifest ghi tên, địa danh, mốc thời gian của từng chủ đề",
  ])

  return (
    <main id="main" className="frame mx-auto max-w-frame border-x">
      <section aria-labelledby="h-ds" className="relative isolate overflow-hidden px-5 pt-14 pb-12 sm:px-8 lg:px-12">
        <DrumFace size={820} pulse={inCart} className="top-1/2 -right-[300px] -translate-y-1/2 max-sm:-right-[520px]" />
        <span className="eyebrow ds-rise">{t("Heritage · drawn by hand", "Di sản · vẽ tay")}</span>
        <h1 id="h-ds" className="ds-rise mt-3 max-w-[17em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
          {t(`The places, food and festivals of ${EDITIONS.length} provinces, in full colour`, `Danh thắng, món ăn, lễ hội của ${EDITIONS.length} tỉnh, thành, vẽ màu`)}
        </h1>
        <p className="ds-rise mt-4 max-w-[38em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
          {t(
            <>Each province is a pack of 16 illustrated icons and 4 seals, each drawn from dated, sourced photographs. Open a province to see every drawing, then buy it on its own or take them all. The free <SiteLink to="icons/" className="text-foreground underline underline-offset-3">line icons</SiteLink> are line versions of the same drawings.</>,
            <>Mỗi tỉnh là một bộ 16 icon minh hoạ và 4 con dấu, vẽ theo ảnh chụp có nguồn, có ngày. Mở từng tỉnh để xem đủ các hình, rồi mua riêng tỉnh đó hoặc lấy cả bộ. Bộ <SiteLink to="icons/" className="text-foreground underline underline-offset-3">line icon</SiteLink> miễn phí là bản nét của chính các hình này.</>,
          )}
        </p>
        <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
          {([
            [String(EDITIONS.length), t("provinces", "tỉnh, thành")],
            [String(ICON_COUNT), t("illustrated icons", "icon minh hoạ")],
            [String(SEAL_COUNT), t("seals", "con dấu")],
            [vnd(personal), t("per province", "mỗi tỉnh")],
          ] as [string, string][]).map(([k, v]) => (
            <div key={v} className="flex items-baseline gap-2">
              <dt className="order-2 text-[13.5px] text-muted-foreground">{v}</dt>
              <dd className="text-[22px] font-bold tracking-tight tabular-nums">{k}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <a href="#provinces" className="ds-press ds-shine inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85">
            {t("Pick a province", "Chọn tỉnh")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </a>
          <a href="#packs" className="inline-flex h-10 items-center rounded-lg border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted">
            {t("Compare the packs", "So sánh các gói")}
          </a>
          <SiteLink to="tet/" className="inline-flex h-10 items-center gap-2 rounded-lg border border-gold/60 bg-card px-4 text-sm font-medium transition-colors hover:bg-muted">
            {t("New: Tết Đinh Mùi 2027", "Mới: bộ Tết Đinh Mùi 2027")}
          </SiteLink>
        </div>
      </section>

      <section id="provinces" aria-labelledby="h-provinces" className="scroll-mt-16 border-t px-5 py-12 sm:px-8 lg:px-12">
        <h2 id="h-provinces" className="sr-only">{t("Provinces", "Các tỉnh, thành")}</h2>
        <div className="z-10 -mx-5 sm:sticky sm:top-15 flex flex-wrap items-center gap-3 border-b bg-background/90 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          <InputGroup className="h-10 max-w-[380px] flex-[1_1_260px] bg-card">
            <InputGroupAddon><SearchIcon /></InputGroupAddon>
            <InputGroupInput type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off"
              aria-label={t("Find a province or a drawing", "Tìm tỉnh hoặc hình")} placeholder={`${t("Find", "Tìm")}: Huế, phở, chợ nổi, chùa…`} className="text-[14.5px]" />
          </InputGroup>
          <div role="group" aria-label={t("Area", "Miền")} className="flex flex-wrap gap-1.5">
            {([["all", t("All", "Tất cả")], ...AREAS.map((a) => [a, areaName(lang, a)])] as [string, string][]).map(([k, label]) => (
              <Toggle key={k} variant="outline" size="sm" pressed={area === k} onPressedChange={() => setArea(k)}
                className="h-[30px] rounded-full px-[11px] text-[12.5px] font-normal text-secondary-foreground data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background">
                {label}
              </Toggle>
            ))}
          </div>
          <span className="font-mono text-[12.5px] text-muted-foreground" aria-live="polite">
            {n === 1 ? t("1 province", "1 tỉnh") : t(`${n} provinces`, `${n} tỉnh`)}
          </span>
        </div>

        {AREAS.map((a) => {
          const list = shown.filter((e) => e.area === a)
          if (!list.length) return null
          return (
            <div key={a} className="mt-10">
              <h3 className="font-mono text-[12px] tracking-wider text-muted-foreground uppercase">
                {areaName(lang, a)} <span className="text-muted-foreground">· {list.length}</span>
              </h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {list.map((e) => <Card key={e.id} e={e} hits={words.length && !byName(e, words) ? matches(e, words) : []} />)}
              </ul>
            </div>
          )
        })}
        {!n && (
          <p className="mt-10 text-[15px] text-muted-foreground">
            {t("No province has that yet. ", "Chưa tỉnh nào có hình này. ")}
            <SiteLink to="request/?kind=icon" className="text-foreground underline underline-offset-3">{t("Ask for it", "Gửi yêu cầu")}</SiteLink>
          </p>
        )}
        <p className="mt-8 font-mono text-xs text-muted-foreground">{t("Previews carry a watermark; the files you buy do not.", "Ảnh xem trước có đóng dấu; file mua về thì không.")}</p>
      </section>

      <Section id="packs" eyebrow={t("Packs", "Các gói")} title={t("One province, or every province", "Một tỉnh, hay mọi tỉnh")}>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TIERS.map((tier) => {
            const one = tier === personalTier
            const featured = tier.id === "commercial"
            return (
              <div key={tier.id} className={cn("flex flex-col rounded-2xl border bg-card p-5", featured && "border-gold/60 ring-1 ring-gold/30")}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{tierName(lang, tier)}</span>
                  {featured && <span className="rounded-full border border-gold/50 px-2 py-0.5 font-mono text-[11px] tracking-wider text-gold">{t("ALL PROVINCES", "MỌI TỈNH")}</span>}
                </div>
                <span className="mt-3 text-[26px] leading-none font-bold tracking-tight">{vnd(tier.price)}</span>
                {!vi && USD[tier.id] && <span className="mt-1 font-mono text-[11.5px] text-muted-foreground">US${USD[tier.id]}</span>}
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{tierUse(lang, tier)}</p>
                {(() => {
                  const cls = cn("mt-5 flex h-9 items-center justify-center gap-1.5 rounded-lg text-sm font-medium transition-colors",
                    featured ? "bg-primary text-primary-foreground hover:bg-primary/85" : "border bg-background hover:bg-muted")
                  const label = <>{one ? t("Pick a province", "Chọn tỉnh") : t("Buy", "Mua")} <ArrowRightIcon className="size-4" aria-hidden="true" /></>
                  return one ? <a href="#provinces" className={cls}>{label}</a> : <SiteLink to={payPath(tier)} className={cls}>{label}</SiteLink>
                })()}
              </div>
            )
          })}
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-[15px] font-semibold">{t("In every province's zip", "Trong file zip của mỗi tỉnh")}</h3>
            <ul className="mt-4 grid gap-2.5 text-[14.5px] text-muted-foreground">
              {inPack.map((x) => <li key={x} className="flex gap-2"><CheckIcon className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />{x}</li>)}
            </ul>
          </div>
          <dl className="grid content-start gap-5">
            {t<[string, string][]>([
              ["How do I pay?", "By bank transfer: a VietQR code with the amount and the note filled in, for any Vietnamese bank app. Rin confirms the transfer by hand, usually within a few hours, and the download buttons show up on a link you keep."],
              ["Can I use it in a client's project?", "Commercial covers apps, websites and ads, for your company or for a client. Printing on goods you sell needs Extended."],
              ["Are the line icons in the pack?", "No: they are free and MIT in the vnlogos npm package, for every province."],
            ], [
              ["Trả tiền thế nào?", "Chuyển khoản bằng mã VietQR đã điền sẵn số tiền và nội dung, app ngân hàng nào cũng quét được. Rin xác nhận khoản chuyển bằng tay, thường trong vài giờ, rồi nút tải hiện trên một link bạn giữ lại để tải về sau."],
              ["Làm cho khách hàng được không?", "Gói Thương mại dùng được cho app, website, quảng cáo, của công ty bạn hay của khách. In lên hàng hoá để bán thì cần gói Mở rộng."],
              ["Gói có kèm line icon không?", "Không: line icon của mọi tỉnh miễn phí, giấy phép MIT, nằm sẵn trong gói npm vnlogos."],
            ]).map(([k, v]) => (
              <div key={k}>
                <dt className="font-semibold">{k}</dt>
                <dd className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-10 max-w-[42em] text-[13px] leading-relaxed text-muted-foreground">
          {t(<>The Heritage packs (Di sản) are not MIT licensed: the zip carries its license, and each pack allows its own range of uses. Questions before buying: <SiteLink to="license/" className="underline underline-offset-2">license</SiteLink>.</>,
            <>Bộ Di sản không theo giấy phép MIT: giấy phép nằm trong file zip, mỗi gói cho một phạm vi dùng riêng. Cần hỏi trước khi mua: xem <SiteLink to="license/" className="underline underline-offset-2">giấy phép</SiteLink>.</>)}
        </p>
      </Section>
      <CartBar />
    </main>
  )
}

function Card({ e, hits }: { e: Edition; hits: Edition["icons"] }) {
  const t = useT()
  const lang = useLang()
  const picked = useCart().editions.includes(e.id)
  return (
    <li className={cn("ds-lift group flex flex-col overflow-hidden rounded-2xl border bg-card hover:border-gold/60", picked && "border-gold ring-1 ring-gold/40")}>
      <SiteLink to={`heritage/${e.id}/`} className="block flex-1 p-3 pb-0">
        <img src={coverSrc(e)} alt={t(`The 16 drawings of ${e.short}`, `16 hình của bộ ${e.short}`)} width={670} height={670} loading="lazy" decoding="async"
          className="aspect-square w-full rounded-xl bg-muted/40" />
        <div className="px-1.5 pt-3.5">
          <span className="font-mono text-[11px] text-muted-foreground">{batchName(lang, e)} · v{e.version}</span>
          <h4 lang="vi" className="mt-1 text-[18px] leading-tight font-semibold tracking-tight">{e.name}</h4>
          <p className="mt-1 text-[13px] text-muted-foreground">{t(`${e.icons.length} icons · ${e.seals.length} seals`, `${e.icons.length} icon · ${e.seals.length} con dấu`)}</p>
          {hits.length > 0 && (
            <p lang="vi" className="mt-1.5 line-clamp-2 text-[12.5px] text-foreground/80">
              <span className="text-gold">{t("Has", "Có")}:</span> {hits.map((i) => i.name).join(", ")}
            </p>
          )}
        </div>
      </SiteLink>
      <div className="flex items-center gap-2 p-4 pt-3.5">
        <SiteLink to={`heritage/${e.id}/`} className="ds-press inline-flex h-9 flex-1 items-center justify-center rounded-lg border bg-background text-[13.5px] font-medium transition-colors hover:bg-muted">
          {t("See all", "Xem cả bộ")}
        </SiteLink>
        <AddButton id={e.id} className="flex-1" />
      </div>
    </li>
  )
}
