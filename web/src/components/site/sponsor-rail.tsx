// The sponsor rail in the empty right margin of every page, pinned while the page scrolls. It
// shows only where that margin can hold it (1860px and up). On top, while the launch offer runs, a
// dark card that sells it: one dot per day a card stays up, a row a month, the paid month in full
// gold and the free ones faint, with the code, the days left and a button to book. Under it, who
// sponsors vnlogos now (newest first), open slots, and the ways to help. Narrower screens get
// OfferFloat instead: the offer alone, in a small card that rises into the bottom-right corner and
// can be closed. Styles: "Sponsor rail" (.sr-*) in styles.css.
import { ArrowRightIcon, PlusIcon, XIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { count, useCart } from "@/lib/heritage-cart"
import { DrumMark } from "@/components/site/drum"
import { SiteLink } from "@/components/site/site-link"
import { COIN, KindBadge, SponsorLink, SponsorLogo, usePromo, useSponsorList } from "@/components/site/sponsor-card"
import { TienDongIcon } from "@/components/site/tien-dong-icon"
import { SPONSOR } from "@/content/sponsor"
import { REPO } from "@/lib/data"
import { useLang, useT, duo, LOCALE } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const BOOK = "sponsor/#card"
const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`

export function SponsorRail() {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const { list, ready } = useSponsorList()
  const promo = usePromo()
  const { card } = SPONSOR
  const free = Math.max(0, card.slots - list.length)
  const [left, setLeft] = useState<number | null>(null)
  const dots = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!promo) return
    const today = new Date(`${new Date().toLocaleDateString("sv-SE")}T00:00:00`)
    setLeft(Math.max(0, Math.round((new Date(`${promo.to}T00:00:00`).getTime() - today.getTime()) / 864e5) + 1))
    const el = dots.current
    if (!el || !("IntersectionObserver" in window)) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.seen = ""; io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [promo])

  const total = promo ? promo.months * card.days : 0
  const until = promo
    ? new Date(`${promo.to}T00:00:00`).toLocaleDateString(vi ? "vi-VN" : lang === "en" ? "en-GB" : LOCALE[lang], vi ? { day: "2-digit", month: "2-digit", year: "numeric" } : { day: "numeric", month: "long" })
    : ""

  return (
    <aside aria-label={t("Sponsors", "Nhà tài trợ")} className="sr-rail" data-ready={ready ? "" : undefined}>
      {promo && (
        <div className="sr-offer relative overflow-hidden rounded-[22px] bg-[#25221d] p-5 text-[#f3efe6] ring-1 ring-white/10 dark:bg-[#1b1915]">
          <div className="relative flex items-center justify-between gap-3">
            <span className="flex items-center gap-2.5">
              <span className={cn("grid size-7 shrink-0 place-items-center rounded-full", COIN)}><TienDongIcon className="size-4" strokeWidth={2} aria-hidden="true" /></span>
              <b className="text-[16px] font-semibold tracking-tight whitespace-nowrap">{t("Sponsor card", "Thẻ tài trợ")}</b>
            </span>
            <span className="font-mono text-[12px] whitespace-nowrap text-[#f3efe6]/55">{left === null ? promo.code : t(`${left} days left`, `còn ${left} ngày`)}</span>
          </div>

          <div ref={dots} aria-hidden="true" className="sr-dots mt-4" style={{ "--cols": card.days } as React.CSSProperties}>
            {Array.from({ length: total }, (_, i) => <i key={i} className={i < card.days ? "is-paid" : undefined} style={{ "--i": i } as React.CSSProperties} />)}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11.5px] text-[#f3efe6]/60">
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#e7b14c]" />{t("1 month you pay", "1 tháng bạn trả")}</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#e7b14c]/30" />{t(`${promo.months - 1} months free`, `${promo.months - 1} tháng tặng`)}</span>
          </p>

          <p className="mt-5 text-[21px] leading-[1.2] font-semibold tracking-tight text-balance">
            {t(`Pay for one month. Stay up ${promo.months}.`, `Trả 1 tháng. Thẻ ở ${promo.months} tháng.`)}
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#f3efe6]/65">
            {t(<>Code <b className="font-mono font-semibold text-[#f7dc8a]">{promo.code}</b> until {until}, {vnd(card.vnd)} once. {free} of {card.slots} slots open.</>,
              <>Mã <b className="font-mono font-semibold text-[#f7dc8a]">{promo.code}</b> đến hết {until}, chuyển {vnd(card.vnd)} một lần. Còn {free}/{card.slots} chỗ.</>)}
          </p>

          <SiteLink to={`sponsor/pay/?promo=${promo.code}`}
            className="group mt-5 flex h-13 items-center justify-between gap-2 rounded-full bg-[#f3efe6] pr-1.5 pl-5 text-[15px] font-semibold text-[#1d1a15] transition-colors hover:bg-white">
            <span className="truncate">{t("Book a sponsor card", "Đặt thẻ tài trợ")}</span>
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5", COIN)}>
              <ArrowRightIcon className="size-5" aria-hidden="true" />
            </span>
          </SiteLink>
        </div>
      )}

      <div className="relative overflow-hidden rounded-[22px] border bg-card p-5">
        <DrumMark size={140} className="pointer-events-none absolute -top-8 -right-10 text-foreground/[.06]" />
        <p className="relative font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{t("Sponsored by", "Nhà tài trợ")}</p>
        {list.length > 0 && (
          <div className="relative -mx-1.5 mt-2.5 grid gap-0.5">
            {list.map((s) => (
              <SponsorLink key={s.id} s={s} title={s.tagline[duo(lang)] || s.tagline.en || s.name}
                className="flex min-w-0 items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-muted/60">
                <SponsorLogo src={s.logo} dark={s.logoDark} className="size-9 shrink-0 rounded-[9px]" />
                <b className="truncate text-[14px] font-semibold">{s.name}</b>
                <span className="ml-auto"><KindBadge kind={s.kind} small /></span>
              </SponsorLink>
            ))}
          </div>
        )}
        {free > 0 && (
          <div className="relative mt-3 grid grid-cols-2 gap-2">
            {Array.from({ length: Math.min(2, free) }, (_, i) => (
              <SiteLink key={i} to={BOOK} aria-label={t("Book this slot", "Đặt chỗ này")}
                className="grid h-12 place-items-center rounded-xl border border-dashed border-input text-muted-foreground transition-colors hover:border-gold hover:text-gold">
                <PlusIcon className="size-5" strokeWidth={1.6} aria-hidden="true" />
              </SiteLink>
            ))}
          </div>
        )}
        <SiteLink to={BOOK} className="group relative mt-4 flex items-center justify-between text-[15px] font-semibold text-gold">
          {t("Sponsor vnlogos", "Tài trợ vnlogos")}
          <ArrowRightIcon className="size-4.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </SiteLink>
        <a href={REPO} className="relative mt-1.5 inline-block text-[13.5px] text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-gold">
          {t("Or star the project on GitHub", "Hoặc thả sao cho dự án trên GitHub")}
        </a>
      </div>
    </aside>
  )
}

/**
 * The launch offer for screens without room for the rail (under 1860px): a small dark card that rises
 * into the bottom-right corner (across the bottom on a phone) a moment after the page opens. Closing
 * it keeps it closed for the rest of that offer, remembered in localStorage under the offer's code.
 * It stays away while the Di sản cart has something: its bar sits at the bottom then, and the buyer is busy.
 */
export function OfferFloat() {
  const t = useT()
  const promo = usePromo()
  const { card } = SPONSOR
  const [open, setOpen] = useState(false)
  const [left, setLeft] = useState<number | null>(null)
  const key = promo ? `vnl-offer-closed:${promo.code}` : ""
  const shopping = count(useCart()) > 0

  useEffect(() => {
    if (!promo) return
    try { if (localStorage.getItem(key)) return } catch { /* storage off: show it */ }
    const today = new Date(`${new Date().toLocaleDateString("sv-SE")}T00:00:00`)
    setLeft(Math.max(0, Math.round((new Date(`${promo.to}T00:00:00`).getTime() - today.getTime()) / 864e5) + 1))
    const id = setTimeout(() => setOpen(true), 1500)
    return () => clearTimeout(id)
  }, [promo, key])

  if (!promo || !open || shopping) return null
  const close = () => {
    setOpen(false)
    try { localStorage.setItem(key, "1") } catch { /* nothing to remember it in */ }
  }

  return (
    <aside aria-label={t("Launch offer", "Ưu đãi ra mắt")} className="sr-float">
      <div className="sr-offer relative overflow-hidden rounded-[20px] bg-[#25221d] p-4 pr-3 text-[#f3efe6] shadow-[0_24px_48px_-20px_rgb(0_0_0/.55)] ring-1 ring-white/10 dark:bg-[#1b1915]">
        <button type="button" onClick={close} aria-label={t("Close", "Đóng")}
          className="absolute top-2.5 right-2.5 z-10 grid size-7 place-items-center rounded-full text-[#f3efe6]/55 transition-colors hover:bg-white/10 hover:text-[#f3efe6]">
          <XIcon className="size-4" aria-hidden="true" />
        </button>
        <div className="relative flex items-start gap-3 pr-7">
          <span className={cn("mt-0.5 grid size-9 shrink-0 place-items-center rounded-full", COIN)}><TienDongIcon className="size-5" strokeWidth={2} aria-hidden="true" /></span>
          <div className="min-w-0">
            <p className="text-[16px] leading-snug font-semibold tracking-tight">{t(`Pay for one month. Stay up ${promo.months}.`, `Trả 1 tháng. Thẻ ở ${promo.months} tháng.`)}</p>
            <p className="mt-1 text-[12.5px] leading-snug text-[#f3efe6]/60">
              {t(<>Sponsor card · code <b className="font-mono font-semibold text-[#f7dc8a]">{promo.code}</b>{left !== null && ` · ${left} days left`}</>,
                <>Thẻ tài trợ · mã <b className="font-mono font-semibold text-[#f7dc8a]">{promo.code}</b>{left !== null && ` · còn ${left} ngày`}</>)}
            </p>
          </div>
        </div>
        <SiteLink to={`sponsor/pay/?promo=${promo.code}`}
          className="group relative mt-3.5 flex h-11 items-center justify-between gap-2 rounded-full bg-[#f3efe6] pr-1 pl-4.5 text-[14px] font-semibold text-[#1d1a15] transition-colors hover:bg-white">
          <span className="truncate">{t(`Book a sponsor card · ${vnd(card.vnd)}`, `Đặt thẻ tài trợ · ${vnd(card.vnd)}`)}</span>
          <span className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5", COIN)}>
            <ArrowRightIcon className="size-4.5" aria-hidden="true" />
          </span>
        </SiteLink>
      </div>
    </aside>
  )
}
