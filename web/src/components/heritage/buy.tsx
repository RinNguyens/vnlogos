// The buy button of one Di sản province, on the shop's explorer and on the province's page: it puts
// the province in the cart (@/lib/heritage-cart) and takes it out again, as the cart's own AddButton
// does (@/components/site/heritage-cart), but says "Buy the <province> pack" as the design has it.
// A province already bought, or one that an all-province pack in the cart holds, links on instead.
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { editionById, personalTier } from "@/content/heritage"
import { owns, useLibrary } from "@/lib/account"
import { cart, useCart } from "@/lib/heritage-cart"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const BASE = "inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-[18px] text-[14.5px] font-semibold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50"
/** A state that is not a buy: on the tray grey, so it never reads as the ink button. */
const QUIET = "bg-muted text-foreground hover:bg-accent"

export function BuyButton({ id, className }: { id: string; className?: string }) {
  const t = useT()
  const c = useCart()
  const lib = useLibrary()
  const inCart = c.editions.includes(id)
  const name = editionById.get(id)?.short ?? id
  if (owns(lib, id)) {
    return (
      <SiteLink to="account/" className={cn(BASE, QUIET, className)}>
        <CheckIcon className="size-4" aria-hidden="true" />{t("Bought · download", "Đã mua · tải về")}
      </SiteLink>
    )
  }
  if (!personalTier) return <span className={cn(BASE, "bg-muted text-muted-foreground", className)}>{t("Coming soon", "Sắp mở bán")}</span>
  if (c.all) {
    return (
      <SiteLink to="heritage/pay/" className={cn(BASE, QUIET, className)}>
        <CheckIcon className="size-4" aria-hidden="true" />{t("In your all-province pack", "Có trong gói mọi tỉnh")}
      </SiteLink>
    )
  }
  return (
    <button type="button" onClick={() => cart.toggle(id)} aria-pressed={inCart}
      aria-label={inCart ? t(`Take ${name} out of the cart`, `Bỏ ${name} khỏi giỏ`) : t(`Add ${name} to the cart`, `Thêm ${name} vào giỏ`)}
      className={cn("ds-press", BASE, inCart ? cn("ds-pop", QUIET) : "bg-primary text-primary-foreground hover:bg-primary/85", className)}>
      {inCart
        ? <><CheckIcon className="size-4" aria-hidden="true" />{t("In the cart", "Trong giỏ")}</>
        : <><span>{t(`Buy the ${name} pack`, `Mua bộ ${name}`)}</span><ArrowRightIcon className="size-4" aria-hidden="true" /></>}
    </button>
  )
}
