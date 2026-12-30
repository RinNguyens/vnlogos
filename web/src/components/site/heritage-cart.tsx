// The Di sản cart on the shop and province pages: the add button of a province, and the bar that rises
// from the bottom once the cart has something, with its total and a word on the all-province tier.
// The cart itself: @/lib/heritage-cart.
import { ArrowRightIcon, CheckIcon, PlusIcon } from "lucide-react"
import { FOCUS, PILL, PILL_INK } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { coverSrc, editionById, personalTier, priceNow, TIERS, tierName } from "@/content/heritage"
import { priceIn } from "@/content/sponsor"
import { owns, useLibrary } from "@/lib/account"
import { cart, count, gapOf, linesOf, total, useCart } from "@/lib/heritage-cart"
import { useSale } from "@/lib/heritage-sale"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const commercial = TIERS.find((x) => x.id === "commercial")

/** Add a province to the cart, or take it out; says so when the cart holds every province already. */
export function AddButton({ id, className }: { id: string; className?: string }) {
  const t = useT()
  const lang = useLang()
  const sale = useSale()
  const c = useCart()
  const lib = useLibrary()
  const inCart = c.editions.includes(id)
  const name = editionById.get(id)?.short ?? id
  if (owns(lib, id)) {
    return (
      <SiteLink to="account/" className={cn(PILL, className)}>
        <CheckIcon className="size-4" aria-hidden="true" />{t("Bought · download", "Đã mua · tải về")}
      </SiteLink>
    )
  }
  if (!personalTier) return <span className={cn(PILL, "text-muted-foreground hover:bg-muted", className)}>{t("Coming soon", "Sắp mở bán")}</span>
  if (c.all) {
    return (
      <SiteLink to="heritage/pay/" className={cn(PILL, className)}>
        <CheckIcon className="size-4" aria-hidden="true" />{t("In your all-province pack", "Có trong gói mọi tỉnh")}
      </SiteLink>
    )
  }
  return (
    <button type="button" onClick={() => cart.toggle(id)} aria-pressed={inCart}
      aria-label={inCart ? t(`Take ${name} out of the cart`, `Bỏ ${name} khỏi giỏ`) : t(`Add ${name} to the cart`, `Thêm ${name} vào giỏ`)}
      className={cn("ds-press", inCart ? cn("ds-pop", PILL) : PILL_INK, className)}>
      {inCart ? <><CheckIcon className="size-4" aria-hidden="true" />{t("In the cart", "Trong giỏ")}</> : <><PlusIcon className="size-4" aria-hidden="true" />{priceIn(lang, priceNow(personalTier, sale))}</>}
    </button>
  )
}

/** The bar at the bottom of the shop: what is in the cart, the total, and the way to pay. */
export function CartBar() {
  const t = useT()
  const lang = useLang()
  const c = useCart()
  const sale = useSale()
  const n = count(c)
  if (!n) return null
  const lines = linesOf(c, sale)
  const sum = total(lines)
  const all = c.all ? TIERS.find((x) => x.id === c.all) : null
  const whole = commercial ? priceNow(commercial, sale) : sum
  const gap = gapOf(whole, sum)
  return (
    <div className="ds-up pointer-events-none sticky bottom-4 z-30 px-4 print:hidden">
      <div className="pointer-events-auto mx-auto flex max-w-[1100px] flex-wrap items-center gap-x-4 gap-y-2 rounded-[28px] bg-muted/90 py-2 pr-2 pl-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/.6)] backdrop-blur-xl backdrop-saturate-150">
        <div className="flex -space-x-2.5" aria-hidden="true">
          {(all ? [] : c.editions.slice(-4)).map((id) => {
            const e = editionById.get(id)
            return e ? <img key={id} src={coverSrc(e)} alt="" width={36} height={36} className="ds-pop size-9 rounded-[12px] border-2 border-muted bg-card object-cover" /> : null
          })}
        </div>
        <div className="min-w-0 flex-[1_1_240px]">
          <p className="text-[14.5px] font-semibold">
            {all ? t(`${tierName(lang, all)} · every province`, `Gói ${tierName(lang, all)} · mọi tỉnh`) : (n === 1 ? t("1 province in the cart", "1 tỉnh trong giỏ") : t(`${n} provinces in the cart`, `${n} tỉnh trong giỏ`))}
          </p>
          <p className="text-[12.5px] text-muted-foreground">
            {all ? t("Every province, those still to come too.", "Mọi tỉnh, kể cả tỉnh ra sau.")
              : commercial && (lang === "vi" ? gap.vnd : gap.usd) <= 0 ? t(`More than ${tierName(lang, commercial)} (${priceIn(lang, whole)}, every province, for work too).`, `Đã quá giá gói ${tierName(lang, commercial)} (${priceIn(lang, whole)} cho mọi tỉnh, dùng cả cho việc thương mại).`)
              : commercial && n >= 3 ? t(`${priceIn(lang, gap)} more is ${tierName(lang, commercial)}: every province, for work too.`, `Thêm ${priceIn(lang, gap)} là có gói ${tierName(lang, commercial)}: mọi tỉnh, dùng cả cho việc thương mại.`)
              : t("One payment for the whole cart.", "Trả một lần cho cả giỏ.")}
          </p>
        </div>
        <span key={sum.vnd} className={`ds-b${n % 2} inline-block text-[20px] font-bold tracking-tight tabular-nums`}>{priceIn(lang, sum)}</span>
        <SiteLink to="heritage/pay/" className={cn(PILL_INK, "ds-press ds-shine")}>
          {t("Cart and pay", "Xem giỏ và trả tiền")} <ArrowRightIcon className="size-4" aria-hidden="true" />
        </SiteLink>
      </div>
    </div>
  )
}

/** The cart in the site's top bar, when it has something. */
export function CartLink() {
  const t = useT()
  const c = useCart()
  const n = count(c)
  if (!n) return null
  return (
    <SiteLink to="heritage/pay/" aria-label={t(`Cart, ${n} in it`, `Giỏ, có ${n}`)}
      className={cn("ds-press relative inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-muted px-3 text-[13px] font-semibold hover:bg-accent max-sm:w-10 max-sm:px-0", FOCUS)}>
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg>
      <span key={n} className={`ds-b${n % 2} inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] max-sm:absolute max-sm:-top-1 max-sm:-right-1 max-sm:h-[18px] max-sm:min-w-[18px] max-sm:px-1 tabular-nums text-primary-foreground`}>{n}</span>
    </SiteLink>
  )
}
