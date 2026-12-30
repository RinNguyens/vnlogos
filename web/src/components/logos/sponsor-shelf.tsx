// The sponsors on the library's pages (/logos/, /logos/global/, /logos/tech/, /flags/ and every category
// page, Web3 among them), in sight wherever the page is scrolled to. From 861px up they are a tray in the side
// column, which stays put beside the tiles: every slot of the sponsor card in two rows of five, the
// taken ones with their logo and the free ones with a plus that opens the booking, and under them the
// name and the line of one sponsor, which changes every few seconds and follows the pointer and the
// keyboard. Under 861px the side column scrolls away, so the logos are one row pinned below the header
// instead. Only one of the two is displayed, so a card is counted as seen where it is seen.
import { useRef, useState } from "react"
import { PlusIcon } from "lucide-react"
import { useBeat, useOnScreen } from "@/components/home/motion"
import { SiteLink } from "@/components/site/site-link"
import { SponsorLink, SponsorLogo, useSponsorList } from "@/components/site/sponsor-card"
import { SPONSOR, priceIn, taglineOf } from "@/content/sponsor"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { LIB_PAD_BLEED, SideTray } from "./tiles"

const BOOK = "sponsor/#card"
const RING = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
/** How long one sponsor's name stays under the logos. */
const TURN = 4000

/** The heart of the header's sponsor button. */
const Heart = () => <svg viewBox="0 0 24 24" className="size-4 flex-none text-[#e8477f]" aria-hidden="true"><path fill="currentColor" d="M12 20.5C5.5 16.2 3 12.7 3 9.2 3 6.3 5.2 4.2 7.8 4.2c1.7 0 3.3.9 4.2 2.5.9-1.6 2.5-2.5 4.2-2.5C18.8 4.2 21 6.3 21 9.2c0 3.5-2.5 7-9 11.3Z" /></svg>

/** The running sponsors and how many slots are free. */
function useSlots() {
  const { list } = useSponsorList()
  const { slots } = SPONSOR.card
  return { list, slots, free: Math.max(0, slots - list.length) }
}

/** The tray in the side column. */
export function SponsorShelf() {
  const t = useT()
  const lang = useLang()
  const { list, slots, free } = useSlots()
  const [ref, on] = useOnScreen<HTMLDivElement>("0px")
  const [at, setAt] = useState(0)
  const held = useRef(false)
  useBeat(() => { if (!held.current) setAt((k) => k + 1) }, TURN, on && list.length > 1, TURN)
  const k = list.length ? at % list.length : 0
  const cur = list.at(k)
  const hold = () => { held.current = true }, go = () => { held.current = false }
  const { card } = SPONSOR
  const price = priceIn(lang, card)
  return (
    <SideTray icon={<Heart />} title={t("Sponsors", "Nhà tài trợ")} className="max-[860px]:hidden print:hidden"
      aside={<span className="text-muted-foreground tabular-nums">{list.length}/{slots}</span>}>
      <div ref={ref} onMouseEnter={hold} onMouseLeave={go} onFocus={hold} onBlur={go}>
        <ul className="grid grid-cols-5 gap-1.5 px-2 pt-2">
          {list.map((s, i) => (
            <li key={s.id}>
              <SponsorLink s={s} aria-label={`${s.name}, ${t("sponsor", "nhà tài trợ")}`} title={`${s.name} · ${taglineOf(s, lang)}`}
                onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)}
                className={cn("block aspect-square overflow-hidden rounded-[10px] bg-card transition-shadow duration-200 motion-reduce:transition-none", i === k && "shadow-[0_0_0_2.5px_var(--foreground)]", RING)}>
                <SponsorLogo src={s.logo} dark={s.logoDark} loading="eager" className="size-full rounded-none p-0" />
              </SponsorLink>
            </li>
          ))}
          {Array.from({ length: free }, (_, i) => (
            <li key={i}>
              <SiteLink to={BOOK} aria-label={t("Book this slot", "Đặt chỗ này")} title={t("Book this slot", "Đặt chỗ này")}
                className={cn("grid aspect-square place-items-center rounded-[10px] border-[1.5px] border-dashed border-foreground/35 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground", RING)}>
                <PlusIcon className="size-[13px]" aria-hidden="true" />
              </SiteLink>
            </li>
          ))}
        </ul>
        {/* A fixed height, two lines of text: the groups under it stay where they are as the names change. */}
        <div className="h-[74px] px-3 pt-2.5">
          <p className="truncate text-[13.5px] leading-[18px] font-bold">{cur ? cur.name : t("Your brand", "Thương hiệu của bạn")}</p>
          <p className="mt-0.5 line-clamp-2 text-xs leading-[17px] text-muted-foreground">
            {cur ? taglineOf(cur, lang) : t(`${price} for ${card.days} days, ${free} of ${card.slots} slots left.`, `${price} cho ${card.days} ngày, còn ${free} trên ${card.slots} chỗ.`)}
          </p>
        </div>
      </div>
    </SideTray>
  )
}

/**
 * The row under the header on a small screen. The logos take the room they need first; the word beside
 * the heart shows when it fits in what is left (else it wraps out of sight), in any language and with
 * any number of sponsors. More logos than fit the row scroll sideways.
 */
export function SponsorStrip() {
  const t = useT()
  const { list, slots, free } = useSlots()
  const size = "size-11 max-[389px]:size-10"
  return (
    <aside aria-label={t("Sponsors", "Nhà tài trợ")} className={cn(LIB_PAD_BLEED, "sticky top-[68px] z-40 -mt-3.5 mb-2 bg-background/85 pb-2.5 backdrop-blur-xl backdrop-saturate-150 min-[861px]:hidden print:hidden")}>
      <div className="flex items-center gap-1.5 rounded-[18px] bg-muted p-1.5">
        <SiteLink to={BOOK} aria-label={t("Book a sponsor card", "Đặt thẻ tài trợ")} className={cn("h-11 min-w-9 flex-1 overflow-hidden rounded-[13px] bg-card px-2 text-[13px] font-semibold whitespace-nowrap max-[389px]:h-10", RING)}>
          <span className="flex flex-wrap justify-center gap-x-[7px] *:flex *:h-11 *:items-center max-[389px]:*:h-10"><span><Heart /></span><span>{t("Sponsors", "Tài trợ")}</span></span>
        </SiteLink>
        <ul className="flex min-w-0 gap-1.5 overflow-x-auto overscroll-x-contain rounded-[13px] [scrollbar-width:none]">
          {list.map((s) => (
            <li key={s.id} className="flex-none">
              <SponsorLink s={s} aria-label={`${s.name}, ${t("sponsor", "nhà tài trợ")}`} className={cn("block overflow-hidden rounded-[13px] bg-card", size, RING, "focus-visible:ring-inset")}>
                <SponsorLogo src={s.logo} dark={s.logoDark} loading="eager" className="size-full rounded-none p-0" />
              </SponsorLink>
            </li>
          ))}
        </ul>
        {free > 0 && (
          <SiteLink to={BOOK} aria-label={t(`${free} of ${slots} slots open`, `còn ${free}/${slots} chỗ`)}
            className={cn("grid flex-none place-items-center rounded-[13px] border-[1.5px] border-dashed border-foreground/45 text-[13px] font-bold text-secondary-foreground", size, RING)}>+{free}</SiteLink>
        )}
      </div>
    </aside>
  )
}
