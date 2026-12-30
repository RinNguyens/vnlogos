// The lower half of /heritage/: the three packs in one tray (Commercial, the one most buyers want,
// inverted in ink), what is in every province's zip, three questions, and the licence note.
// Prices and names: @/content/heritage. Each pack's three points are written in Vietnamese only
// (extra/pro/pro.json), so they show on the Vietnamese page, like each drawing's fact.
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { TIERS, fullPrice, offOf, payPath, personalTier, priceNow, tierName, tierUse, vnd } from "@/content/heritage"
import { priceIn } from "@/content/sponsor"
import pro from "@/generated/heritage.json"
import { useSale } from "@/lib/heritage-sale"
import { longDate, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const POINTS = new Map(pro.tiers.map((x) => [x.id, x.features]))

export function Packs() {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const sale = useSale()
  return (
    <section id="packs" aria-labelledby="h-packs" className="scroll-mt-20 pt-22">
      <p className="text-[13.5px] leading-5 font-semibold text-muted-foreground">{t("Packs", "Các gói")}</p>
      <h2 id="h-packs" className="mt-1 text-[clamp(26px,3.2vw,34px)] leading-[1.15] font-bold tracking-[-.9px] text-balance">{t("One province, or every province", "Một tỉnh, hay mọi tỉnh")}</h2>
      <div className="mt-[26px] flex flex-wrap gap-2 rounded-[34px] bg-muted p-2">
        {TIERS.map((tier) => {
          const one = tier === personalTier
          const featured = tier.id === "commercial"
          const soft = featured ? "text-primary-foreground/66" : "text-muted-foreground"
          const price = priceNow(tier, sale)
          const off = offOf(tier, sale)
          const points = vi ? POINTS.get(tier.id) ?? [] : []
          const button = cn("mt-5 flex h-[46px] items-center justify-center gap-1.5 rounded-[17px] text-[14.5px] font-semibold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
            one ? "bg-muted hover:bg-accent" : featured ? "bg-card text-foreground hover:bg-card/85" : "bg-primary text-primary-foreground hover:bg-primary/85")
          return (
            <div key={tier.id} className={cn("hx-pack flex min-w-0 flex-[1_1_260px] flex-col rounded-[27px] px-6 pt-6 pb-[22px]", featured ? "bg-primary text-primary-foreground" : "bg-card")}>
              <h3 className="flex items-center justify-between gap-2 text-base leading-6 font-bold">
                {tierName(lang, tier)}
                {/* The dictionaries have this label in capitals; shown here in sentence case. */}
                {featured && <span className="inline-block h-6 rounded-full bg-primary-foreground/16 px-2.5 text-xs leading-6 font-semibold lowercase first-letter:uppercase">{t("ALL PROVINCES", "MỌI TỈNH")}</span>}
              </h3>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-[36px] leading-10 font-bold tracking-[-1px] tabular-nums">
                {priceIn(lang, price)}
                {off > 0 && <s className={cn("text-[15px] font-medium tracking-normal", soft)}>{priceIn(lang, fullPrice(tier))}</s>}
              </p>
              {(!vi || off > 0) && (
                <p className={cn("mt-1 text-[12.5px]", soft)}>
                  {[off > 0 && `−${off}%`, off > 0 && sale && t(`until ${longDate(sale.to, lang)}`, `đến hết ${longDate(sale.to, lang)}`), !vi && vnd(price.vnd)].filter(Boolean).join(" · ")}
                </p>
              )}
              <p className={cn("mt-3 text-[14.5px] leading-[23px] text-pretty", soft, !points.length && "flex-1")}>{tierUse(lang, tier)}</p>
              {points.length > 0 && (
                <ul className="mt-2.5 flex-1 text-sm leading-[21px]">
                  {points.map((x) => <li key={x} className="mt-2 flex gap-[9px]"><CheckIcon className="size-4 shrink-0" aria-hidden="true" />{x}</li>)}
                </ul>
              )}
              {one
                ? <a href="#provinces" className={button}>{t("Pick a province", "Chọn tỉnh")}</a>
                : <SiteLink to={payPath(tier)} className={button}>{t("Buy this pack", "Mua gói này")} <ArrowRightIcon className="size-4" aria-hidden="true" /></SiteLink>}
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap gap-x-14 gap-y-9 pt-14">
        <div className="min-w-0 flex-[1_1_380px]">
          <h3 className="text-xl leading-[26px] font-bold tracking-[-.3px]">{t("In every province's zip", "Trong file zip của mỗi tỉnh")}</h3>
          <ul className="mt-3.5 text-[15px] leading-6 text-muted-foreground">
            {t([
              "16 illustrated icons as SVG, 160 px, each with a small version for 64 px and below",
              "4 seals of the province, in colour, in one-colour vermilion with the letters cut out, and in ink",
              "Transparent PNGs: icons at 160, 320 and 480 px, small icons at 32, 48 and 64 px, seals at 200, 400 and 800 px",
              "React components in TypeScript, and a manifest with each subject's names, places and dates",
            ], [
              "16 icon minh hoạ SVG 160 px, mỗi icon kèm bản nhỏ cho cỡ 64 px trở xuống",
              "4 con dấu của tỉnh: bản màu, bản một màu son khoét chữ và bản mực",
              "PNG nền trong suốt: icon 160, 320, 480 px, bản nhỏ 32, 48, 64 px, con dấu 200, 400, 800 px",
              "Component React (TypeScript), và file manifest ghi tên, địa danh, mốc thời gian của từng chủ đề",
            ]).map((x) => <li key={x} className="mt-2.5 flex min-h-[27px] gap-2.5"><CheckIcon className="mt-[3px] size-[17px] shrink-0 text-foreground" aria-hidden="true" />{x}</li>)}
          </ul>
        </div>
        <dl className="min-w-0 flex-[1_1_380px]">
          {t<[string, string][]>([
            ["How do I pay?", "With an international card on Polar: the downloads open as soon as the payment goes through. Or by bank transfer from any Vietnamese bank app, with a VietQR code: Rin confirms it by hand, usually within a few hours. Either way you keep a link to download again."],
            ["Are the drawings made with AI?", "Yes. Every icon and seal in the packs is made with AI, starting from dated, sourced photographs."],
            ["Can I use it in a client's project?", "Commercial covers apps, websites and ads, for your company or for a client. Printing on goods you sell needs Extended."],
            ["Are the line icons in the pack?", "No: they are free and MIT in the vnlogos npm package, for every province."],
          ], [
            ["Trả tiền thế nào?", "Chuyển khoản bằng mã VietQR đã điền sẵn số tiền và nội dung, app ngân hàng nào cũng quét được. Rin xác nhận bằng tay, thường trong vài giờ. Hoặc trả bằng thẻ quốc tế qua Polar, trả xong là tải được ngay. Cách nào bạn cũng có một link giữ lại để tải về sau."],
            ["Tranh có vẽ bằng AI không?", "Có. Mọi icon và con dấu trong gói đều được vẽ bằng AI, bắt đầu từ ảnh chụp có ngày và nguồn."],
            ["Làm cho khách hàng được không?", "Gói Thương mại dùng được cho app, website, quảng cáo, của công ty bạn hay của khách. In lên hàng hoá để bán thì cần gói Mở rộng."],
            ["Gói có kèm line icon không?", "Không: line icon của mọi tỉnh miễn phí, giấy phép MIT, nằm sẵn trong gói npm vnlogos."],
          ]).map(([k, v]) => (
            <div key={k} className="mb-[22px]">
              <dt className="text-base leading-6 font-bold">{k}</dt>
              <dd className="mt-1 text-[15px] leading-6 text-pretty text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-7 max-w-[74ch] text-[13px] leading-5 text-pretty text-muted-foreground">
        {t(<>The Heritage packs (Di sản) are not MIT licensed: the zip carries its license, and each pack allows its own range of uses. Questions before buying: <SiteLink to="license/" className="underline decoration-dotted underline-offset-3 hover:text-foreground">license</SiteLink>.</>,
          <>Bộ Di sản không theo giấy phép MIT: giấy phép nằm trong file zip, mỗi gói cho một phạm vi dùng riêng. Cần hỏi trước khi mua: <SiteLink to="license/" className="underline decoration-dotted underline-offset-3 hover:text-foreground">xem giấy phép</SiteLink>.</>)}
      </p>
    </section>
  )
}
