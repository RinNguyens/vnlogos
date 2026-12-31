// Pricing (#pricing): the library is free, and the Di sản packs are paid once. One plan
// for the library, then every tier the Di sản page sells (content/heritage.ts), with its real price.
// A plan is a white card for its name and price on a tray that lists what is in it.
import type { ReactNode } from "react"
import { CheckIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { EDITIONS, TIERS, fullPrice, offOf, personalTier, priceNow, tierName, tierUse, vnd, type Tier } from "@/content/heritage"
import { priceIn } from "@/content/sponsor"
import { ALL, flagCount, techCount } from "@/lib/data"
import { useSale } from "@/lib/heritage-sale"
import { LOCALE, longDate, useLang, useT, type T } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { BTN, INK, num } from "./cta"
import { Head, Part } from "./head"

/** What a pack holds, by tier: the counts come from the packs themselves. */
function inside(t: T, tier: Tier): string[] {
  const one = EDITIONS[0] as (typeof EDITIONS)[number] | undefined
  if (tier.id === "personal") return [
    ...(one ? [t(`${one.icons.length} subjects and ${one.seals.length} seals`, `${one.icons.length} chủ đề và ${one.seals.length} con dấu`)] : []),
    t("SVG and PNG on a clear ground", "SVG và PNG nền trong suốt"), t("React component", "Component React"), t("One person", "Một người dùng"),
  ]
  if (tier.id === "commercial") return [
    t(`${EDITIONS.length} provinces now, and those still to come`, `${EDITIONS.length} tỉnh, thành đã có và các vùng ra sau`),
    t("For products and services that earn money", "Dùng trong sản phẩm và dịch vụ có thu tiền"), t("The whole team in one company", "Cả nhóm trong một công ty"),
  ]
  if (tier.id === "extended") return [
    t("Everything in Commercial", "Mọi quyền của gói Thương mại"), t("Shirts, mugs, packaging, souvenirs", "Áo, cốc, bao bì đặc sản, quà lưu niệm"),
    t("One-colour versions in vermilion and ink, for print", "Bản một màu son và mực cho in ấn"),
  ]
  return []
}

// A plan is seven rows of the grid the plans share (the tab, the name, its line, the price, the
// note, the list, who it is for), so that the same row is as tall in every plan beside it: prices
// and the dashed rules stay level however the lines wrap, and no room is kept for a wrap that
// does not happen. Only the free plan fills the tab's row; the others start level with its tray.
function Plan({ name, sub, price, note, items, who, cta, band }: {
  name: string; sub: string; price: ReactNode; note: ReactNode; items: string[]; who: string; cta: ReactNode
  /** The ink tab over the plan that is free. */ band?: string
}) {
  const t = useT()
  return (
    <article className="row-span-7 grid grid-rows-subgrid gap-y-0">
      {band
        ? <div className="-mb-6 rounded-t-[24px] bg-primary px-5 pt-2 pb-8 text-center text-sm leading-5 font-semibold text-primary-foreground">{band}</div>
        : <div aria-hidden="true" />}
      <div className="row-span-6 grid grid-rows-subgrid gap-y-0 rounded-[24px] bg-muted">
        {/* The white card stands 5px inside the tray, so it never meets the white page. */}
        <div className="row-span-4 mx-[5px] mt-[5px] grid grid-rows-subgrid gap-y-1 rounded-[19px] bg-card px-[15px] py-[18px]">
          <h3 className="text-base leading-6 font-semibold">{name}</h3>
          <p className="text-sm leading-5 font-medium text-pretty text-muted-foreground">{sub}</p>
          <p className="mt-3 text-[30px] leading-9 font-bold tracking-[-0.75px] whitespace-nowrap">{price}</p>
          <p className="text-[13px] leading-[18px] font-medium text-pretty text-muted-foreground">{note}</p>
        </div>
        <ul className="flex flex-col gap-[9px] px-5 pt-5 pb-6">
          {items.map((x) => <li key={x} className="flex gap-2.5 text-sm leading-5 font-medium"><CheckIcon className="size-[18px] flex-none" aria-hidden="true" /><span>{x}</span></li>)}
        </ul>
        <div className="mx-5 mb-5 flex flex-col gap-1 border-t-[1.5px] border-dashed border-input pt-5">
          <p className="text-sm leading-5 font-semibold">{t("Who is it for?", "Dành cho ai?")}</p>
          <p className="mb-3.5 min-h-10 flex-1 text-sm leading-5 font-medium text-pretty text-muted-foreground">{who}</p>
          {cta}
        </div>
      </div>
    </article>
  )
}

const CTA = cn(BTN, "h-11 justify-center text-sm font-semibold")
const QUIET = "bg-card text-foreground hover:bg-accent"

export function Pricing() {
  const t = useT()
  const lang = useLang()
  const sale = useSale()
  const total = num(ALL + techCount + flagCount, LOCALE[lang])
  return (
    <Part id="pricing" aria-labelledby="pricing-title">
      <Head id="pricing-title" title={t("Pricing", "Bảng giá")} lead={t("The library is free. Only the Heritage set is paid, and you buy it once.", "Thư viện miễn phí. Chỉ bộ tranh Di sản là trả phí, mua một lần.")} />
      <div className="mt-9 grid gap-4 sm:grid-cols-2 md:mt-3 lg:grid-cols-4">
        <Plan band={t("Open source", "Mã nguồn mở")} name={t("Library", "Thư viện")} sub={t("Every logo and line icon", "Mọi logo và line icon")} price={priceIn(lang, { vnd: 0, usd: 0 })}
          note={t("MIT license for the code and the data", "Giấy phép MIT cho mã nguồn và dữ liệu")}
          items={[
            t(`${total} logos and icons`, `${total} logo và icon`), t("React, Vue and Svelte components", "Component React, Vue và Svelte"),
            t("A CLI that adds a logo with one command", "CLI, thêm logo bằng một lệnh"), t("MCP server and Agent Skills", "MCP server và Agent Skills"),
            t("CDN and JSON", "CDN và JSON"), t("Swift, Kotlin and Python", "Swift, Kotlin và Python"),
          ]}
          who={t("Anyone building an app, a site or a slide deck that needs the right logo.", "Ai làm app, web hay bài thuyết trình cần đúng logo.")}
          cta={<SiteLink to="logos/" className={cn(CTA, INK)}>{t("Browse the library", "Xem thư viện")}</SiteLink>} />
        {TIERS.map((tier) => {
          const one = tier === personalTier
          const price = priceNow(tier, sale)
          const off = offOf(tier, sale)
          return (
            <Plan key={tier.id} name={`${t("Heritage", "Di sản")}, ${tierName(lang, tier).toLowerCase()}`}
              sub={one ? t("Full-colour drawings, province by province", "Tranh màu theo từng vùng")
                : tier.id === "commercial" ? t("The whole set, for business", "Cả bộ, dùng để kinh doanh")
                : tier.id === "extended" ? t("The whole set, for goods you sell", "Cả bộ, in lên hàng hoá để bán") : t("The whole set", "Cả bộ")}
              price={<>{priceIn(lang, price)}{off > 0 && <s className="ml-2 text-[15px] font-medium tracking-normal text-muted-foreground">{priceIn(lang, fullPrice(tier))}</s>}</>}
              note={<>{one ? t("One province of your choice", "Một vùng tự chọn") : t("Every province, and those still to come", "Mọi vùng, cả các vùng ra sau")}{lang !== "vi" && ` · ${vnd(price.vnd)}`}{off > 0 && sale && <span className="block font-semibold text-foreground">−{off}% · {t(`until ${longDate(sale.to, lang)}`, `đến hết ${longDate(sale.to, lang)}`)}</span>}</>}
              items={inside(t, tier)} who={tierUse(lang, tier)}
              cta={<SiteLink to={one ? "heritage/#provinces" : "heritage/#packs"} className={cn(CTA, QUIET)}>{one ? t("Pick a province", "Chọn tỉnh") : t("Get the whole set", "Lấy cả bộ")}</SiteLink>} />
          )
        })}
      </div>
    </Part>
  )
}
