// Sponsors (#sponsors): the running sponsors as white cards in a tray, newest first, each a counted
// link to the sponsor, and under them the invitation to book a card with its real price. The last
// row is filled with open slots while there are any. From 1 December to 5 January the tray wears
// its Christmas dress (noel.tsx), put on in the browser so no season is baked into the HTML.
import type { CSSProperties } from "react"
import { PlusIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { SponsorLink, SponsorLogo, useSponsorList } from "@/components/site/sponsor-card"
import { vnd } from "@/content/heritage"
import { SPONSOR, taglineOf } from "@/content/sponsor"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { BTN, INK } from "./cta"
import { Head, Part } from "./head"
import { useOnScreen } from "./motion"
import { Lights, Snow, Sprig, Wink, useNoel } from "./noel"

const BOOK = "sponsor/#card"
// A card: logo beside the words on a wide screen; on a phone a small tile, the logo over the name.
const CARD = "hp-card relative flex min-w-0 flex-1 gap-3.5 overflow-hidden rounded-[26px] bg-card p-[18px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 max-md:flex-col max-md:items-center max-md:gap-2.5 max-md:rounded-[24px] max-md:px-1.5 max-md:pt-[18px] max-md:pb-3.5 max-md:text-center"

export function Sponsors() {
  const t = useT()
  const lang = useLang()
  const { list } = useSponsorList()
  const noel = useNoel()
  const [ref, live] = useOnScreen<HTMLElement>()
  const { card } = SPONSOR
  const free = Math.max(0, card.slots - list.length)
  // Open slots square off the last row of three (a whole row when nobody is on).
  const blanks = Math.min(free, list.length ? (3 - (list.length % 3)) % 3 : 3)
  const price = lang === "vi" ? vnd(card.vnd) : `${vnd(card.vnd)} (US$${card.usd})`
  return (
    <Part ref={ref} id="sponsors" aria-labelledby="sponsors-title" className="relative" data-season={noel ? "noel" : undefined} data-live={live ? undefined : "off"}>
      {noel && <Snow />}
      <div className="relative">
        <Head id="sponsors-title" title={t("Sponsors", "Nhà tài trợ")}
          lead={<>{t("They help keep this library going, so everyone can use it for free.", "Họ góp phần nuôi thư viện này, để ai cũng dùng miễn phí.")}{noel && <> {t("Merry Christmas!", "Giáng sinh an lành!")}</>}</>} />
        {/* The row the lights hang in is always there; in season it is strung, and the tray steps in
            4px on every side to make room for its candy-cane edge (styles/home.css). */}
        <div className="relative isolate mt-[22px]">
          <Lights on={noel} />
          {noel && <><Sprig /><Sprig flip /></>}
          <div className="hp-candy relative rounded-[34px] bg-muted p-2">
            <ul className="grid grid-cols-3 gap-1.5 md:gap-2">
              {list.map((s, k) => (
                <li key={s.id} className="flex min-w-0">
                  <SponsorLink s={s} title={`${s.name} · ${taglineOf(s, lang)}`} className={cn(CARD, "hp-sp")} style={{ "--d": `${(-k * 1.1).toFixed(1)}s` } as CSSProperties}>
                    {/* A tile from the library fills the square, with a faint edge, as in the logo grid. */}
                    <SponsorLogo src={s.logo} dark={s.logoDark} className={cn("size-[52px] flex-none rounded-[15px] p-0", s.logo.startsWith("/logos/") && "ring-1 ring-(--hp-tint)")} />
                    <span className="flex min-w-0 flex-col gap-[3px]">
                      <span className="text-[13px] leading-[18px] font-bold md:text-base md:leading-[22px]">{s.name}</span>
                      <span className="text-sm leading-[21px] font-medium text-pretty text-muted-foreground max-md:sr-only">{taglineOf(s, lang)}</span>
                    </span>
                    {noel && <><Wink size={14} className="top-3.5 right-3.5" delay={k * 0.9} /><Wink size={8} className="top-[27px] right-[30px]" delay={k * 0.9 + 0.5} /></>}
                  </SponsorLink>
                </li>
              ))}
              {Array.from({ length: blanks }, (_, i) => (
                <li key={i} className="flex min-w-0">
                  <SiteLink to={BOOK} aria-label={t("Book this slot", "Đặt chỗ này")}
                    className="flex min-h-[88px] min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-[26px] border-[1.5px] border-dashed border-muted-foreground/35 p-3 text-center text-[13px] leading-[18px] font-semibold text-muted-foreground outline-none transition-colors hover:border-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 max-md:rounded-[24px]">
                    <PlusIcon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    <span aria-hidden="true">{t("Your brand here", "Thương hiệu của bạn ở đây")}</span>
                  </SiteLink>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 px-2.5 pt-3.5 pb-2 md:pt-3.5 md:pr-1.5 md:pb-1.5 md:pl-[18px]">
              <p className="text-[15px] leading-[22px] font-medium text-pretty text-muted-foreground">
                {t(<><strong className="font-bold text-foreground">Your brand here.</strong> {price} for {card.days} days, in front of Vietnamese developers while they work.</>,
                  <><strong className="font-bold text-foreground">Thương hiệu của bạn ở đây.</strong> {price} cho {card.days} ngày, gặp dev Việt đúng lúc họ đang làm việc.</>)}
              </p>
              <SiteLink to={BOOK} className={cn(BTN, INK, "h-11 px-5 text-[15px] font-semibold")}>{t("Book a sponsor card", "Đặt thẻ tài trợ")}</SiteLink>
            </div>
          </div>
        </div>
      </div>
    </Part>
  )
}
