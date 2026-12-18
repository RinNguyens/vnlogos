// The Di sản cart on the shop and province pages: the add button of a province, and the bar that rises
// from the bottom once the cart has something, with its total and a word on the all-province tier.
// The cart itself: @/lib/heritage-cart.
import { ArrowRightIcon, CheckIcon, PlusIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { coverSrc, editionById, personalTier, TIERS, tierName, vnd } from "@/content/heritage"
import { owns, useLibrary } from "@/lib/account"
import { cart, count, linesOf, total, useCart } from "@/lib/heritage-cart"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const commercial = TIERS.find((x) => x.id === "commercial")

/** Add a province to the cart, or take it out; says so when the cart holds every province already. */
export function AddButton({ id, className }: { id: string; className?: string }) {
  const t = useT()
  const c = useCart()
  const lib = useLibrary()
  const inCart = c.editions.includes(id)
  const name = editionById.get(id)?.short ?? id
  if (owns(lib, id)) {
    return (
      <SiteLink to="account/" className={cn("inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-gold/60 text-[13px] font-medium text-gold", className)}>
        <CheckIcon className="size-4" aria-hidden="true" />{t("Bought · download", "Đã mua · tải về")}
      </SiteLink>
    )
  }
  if (!personalTier) return <span className={cn("inline-flex h-9 items-center justify-center rounded-lg border text-[13px] text-muted-foreground", className)}>{t("Coming soon", "Sắp mở bán")}</span>
  if (c.all) {
    return (
      <SiteLink to="heritage/pay/" className={cn("inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-gold/60 text-[13px] font-medium text-gold", className)}>
        <CheckIcon className="size-4" aria-hidden="true" />{t("In your all-province pack", "Có trong gói mọi tỉnh")}
      </SiteLink>
    )
  }
  return (
    <button type="button" onClick={() => cart.toggle(id)} aria-pressed={inCart}
      aria-label={inCart ? t(`Take ${name} out of the cart`, `Bỏ ${name} khỏi giỏ`) : t(`Add ${name} to the cart`, `Thêm ${name} vào giỏ`)}
      className={cn("ds-press inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border text-[13.5px] font-medium",
        inCart ? "ds-pop border-gold bg-background text-gold" : "border-primary bg-primary text-primary-foreground hover:bg-primary/85", className)}>
      {inCart ? <><CheckIcon className="size-4" aria-hidden="true" />{t("In the cart", "Trong giỏ")}</> : <><PlusIcon className="size-4" aria-hidden="true" />{vnd(personalTier.price)}</>}
    </button>
  )
}

/** The bar at the bottom of the shop: what is in the cart, the total, and the way to pay. */
export function CartBar() {
  const t = useT()
  const lang = useLang()
  const c = useCart()
  const n = count(c)
  if (!n) return null
  const lines = linesOf(c)
  const sum = total(lines)
  const all = c.all ? TIERS.find((x) => x.id === c.all) : null
  const gap = commercial && !all ? commercial.price - sum : 0
  return (
    <div className="ds-up pointer-events-none sticky bottom-4 z-30 px-4 print:hidden">
      <div className="pointer-events-auto mx-auto flex max-w-[1100px] flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-gold/70 bg-card/85 py-2.5 pr-2.5 pl-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/.6)] backdrop-blur-xl backdrop-saturate-150">
        <div className="flex -space-x-2.5" aria-hidden="true">
          {(all ? [] : c.editions.slice(-4)).map((id) => {
            const e = editionById.get(id)
            return e ? <img key={id} src={coverSrc(e)} alt="" width={36} height={36} className="ds-pop size-9 rounded-lg border-2 border-card bg-muted object-cover" /> : null
          })}
        </div>
        <div className="min-w-0 flex-[1_1_240px]">
          <p className="text-[14.5px] font-semibold">
            {all ? t(`${tierName(lang, all)} · every province`, `Gói ${tierName(lang, all)} · mọi tỉnh`) : (n === 1 ? t("1 province in the cart", "1 tỉnh trong giỏ") : t(`${n} provinces in the cart`, `${n} tỉnh trong giỏ`))}
          </p>
          <p className="text-[12.5px] text-muted-foreground">
            {all ? t("Every province, those still to come too.", "Mọi tỉnh, kể cả tỉnh ra sau.")
              : commercial && gap <= 0 ? t(`More than ${tierName(lang, commercial)} (${vnd(commercial.price)}, every province, for work too).`, `Đã quá giá gói ${tierName(lang, commercial)} (${vnd(commercial.price)} cho mọi tỉnh, dùng cả cho việc thương mại).`)
              : commercial && n >= 3 ? t(`${vnd(gap)} more is ${tierName(lang, commercial)}: every province, for work too.`, `Thêm ${vnd(gap)} là có gói ${tierName(lang, commercial)}: mọi tỉnh, dùng cả cho việc thương mại.`)
              : t("One payment for the whole cart.", "Trả một lần cho cả giỏ.")}
          </p>
        </div>
        <span key={sum} className={`ds-b${n % 2} inline-block text-[20px] font-bold tracking-tight tabular-nums`}>{vnd(sum)}</span>
        <SiteLink to="heritage/pay/" className="ds-press ds-shine inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[14px] font-semibold text-primary-foreground hover:bg-primary/85">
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
      className="ds-press inline-flex h-9 items-center gap-1.5 rounded-lg border border-gold/70 px-2.5 text-[13px] font-medium">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg>
      <span key={n} className={`ds-b${n % 2} inline-flex min-w-5 items-center justify-center rounded-full bg-gold px-1.5 font-mono text-[11px] text-background`}>{n}</span>
    </SiteLink>
  )
}
