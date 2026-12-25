// Sponsors (#sponsors): the running sponsors as foil cards, newest first, each a counted link to the
// sponsor, and after them the next free slot with its real price. From 1 December to 5 January slow
// snow falls behind them (noel.tsx), put on in the browser so no season is baked into the HTML.
import { PlusIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { useSponsorList } from "@/components/site/sponsor-card"
import { vnd } from "@/content/heritage"
import { SPONSOR } from "@/content/sponsor"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { BTN, INK } from "./cta"
import { FoilCard, LINE, NAME, OpenCard } from "./foil"
import { Head, Part } from "./head"
import { useOnScreen } from "./motion"
import { Snow, useNoel } from "./noel"

export function Sponsors() {
  const t = useT()
  const lang = useLang()
  const { list } = useSponsorList()
  const noel = useNoel()
  const [ref, live] = useOnScreen<HTMLElement>()
  const { card } = SPONSOR
  const free = Math.max(0, card.slots - list.length)
  const price = lang === "vi" ? vnd(card.vnd) : `${vnd(card.vnd)} (US$${card.usd})`
  return (
    <Part ref={ref} id="sponsors" aria-labelledby="sponsors-title" className="relative" data-live={live ? undefined : "off"}>
      {noel && <Snow />}
      <div className="relative">
        <Head id="sponsors-title" title={t("Sponsors", "Nhà tài trợ")}
          lead={<>{t("They help keep this library going, so everyone can use it for free.", "Họ góp phần nuôi thư viện này, để ai cũng dùng miễn phí.")}{noel && <> {t("Merry Christmas!", "Giáng sinh an lành!")}</>}</>} />
        <ul className="hp-foils mt-7 md:mt-10">
          {list.map((s, k) => <li key={s.id}><FoilCard s={s} n={k + 1} of={card.slots} /></li>)}
          {free > 0 && (
            <li>
              <OpenCard n={list.length + 1} of={card.slots} art={<PlusIcon className="size-8 text-muted-foreground sm:size-11" strokeWidth={2} aria-hidden="true" />}>
                <span className={NAME}>{t("Your brand", "Thương hiệu của bạn")}</span>
                <span className={LINE}>{t(`${price} for ${card.days} days, ${free} of ${card.slots} slots left.`, `${price} cho ${card.days} ngày, còn ${free} trên ${card.slots} chỗ.`)}</span>
                <SiteLink to="sponsor/#card" className={cn(BTN, INK, "mt-2 h-auto min-h-10 justify-center px-2 py-1.5 text-center text-[13.5px] leading-tight font-semibold sm:mt-auto sm:min-h-11 sm:text-[15px]")}>{t("Book a sponsor card", "Đặt thẻ tài trợ")}</SiteLink>
              </OpenCard>
            </li>
          )}
        </ul>
      </div>
    </Part>
  )
}
