// Sponsor cards: the label, a booked card in a logo grid, the empty "your brand here" slot, and the
// short list beside logo and icon pages. Who is on and when: web/src/content/sponsor.ts.
import { ArrowUpRightIcon, GiftIcon, MegaphoneIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { SPONSOR, runningOn, type Sponsor } from "@/content/sponsor"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
const BOOK = "sponsor/#the-tai-tro"

/**
 * The sponsors running today. The prerendered page lists every booked card; once the page is open,
 * cards before their start date or after their end date drop out.
 */
export function useSponsors(): Sponsor[] {
  const [list, setList] = useState<Sponsor[]>(SPONSOR.sponsors)
  useEffect(() => setList(runningOn(new Date().toLocaleDateString("sv-SE"))), [])
  return list
}

/** The label every sponsor card carries: paid ("Tài trợ") or given in kind ("Hiện vật"). */
export function KindBadge({ kind, small = false }: { kind: Sponsor["kind"]; small?: boolean }) {
  const t = useT()
  const Icon = kind === "paid" ? MegaphoneIcon : GiftIcon
  return (
    <span className={cn(
      "inline-flex shrink-0 items-center gap-1 rounded-full font-mono font-semibold tracking-wider",
      small ? "px-1.5 py-0.5 text-[9.5px]" : "px-2.5 py-1 text-[11px]",
      kind === "paid" ? "bg-gold text-[#2a1d0c]" : "border border-vermilion/60 text-vermilion",
    )}>
      <Icon className={small ? "size-2.5" : "size-3"} aria-hidden="true" />
      {kind === "paid" ? t("SPONSOR", "TÀI TRỢ") : t("IN KIND", "HIỆN VẬT")}
    </span>
  )
}

const TINT = "border-gold/45 bg-[linear-gradient(170deg,color-mix(in_srgb,var(--gold)_10%,transparent),transparent_55%),var(--card)]"

/** A booked card, the same size as a logo card in the grid. */
export function SponsorTile({ s }: { s: Sponsor }) {
  const lang = useLang()
  const line = s.tagline[lang] || s.tagline.en
  return (
    <a href={s.url} target="_blank" rel="sponsored noopener" title={`${s.name} · ${line}`} className={cn("lc", TINT)}>
      <span className="absolute top-2 left-2 z-[1]"><KindBadge kind={s.kind} small /></span>
      <ArrowUpRightIcon className="lc-go !opacity-100" aria-hidden="true" />
      <span className="lc-stage !bg-none">
        <img src={s.logo} alt="" width={58} height={58} loading="lazy" className="size-[58px] rounded-[14px] object-contain" />
      </span>
      <span className="lc-meta">
        <span>{s.name}</span>
        <small className="line-clamp-2 !font-sans !text-[12px] !tracking-normal">{line}</small>
      </span>
    </a>
  )
}

/** The empty slot: an invitation to book, with the price. */
export function SponsorSlot({ className }: { className?: string }) {
  const t = useT()
  const { card } = SPONSOR
  return (
    <SiteLink to={BOOK} className={cn("lc items-center justify-center gap-2 border-dashed px-3 py-6 text-center hover:border-gold", className)}>
      <MegaphoneIcon className="size-6 text-muted-foreground" aria-hidden="true" />
      <span className="text-[14px] font-semibold">{t("Your brand here", "Thương hiệu của bạn ở đây")}</span>
      <span className="font-mono text-[11.5px] text-muted-foreground">{vnd(card.vnd)} / {card.days} {t("days", "ngày")}</span>
    </SiteLink>
  )
}

/** For a logo grid: the running sponsors, then one empty slot while there is room. */
export function SponsorCells() {
  const list = useSponsors()
  return (
    <>
      {list.map((s) => <SponsorTile key={s.id} s={s} />)}
      {list.length < SPONSOR.card.slots && <SponsorSlot />}
    </>
  )
}

/** Beside a logo or icon page: the running sponsors in a short list, or the empty slot. */
export function SponsorSide() {
  const t = useT()
  const lang = useLang()
  const list = useSponsors()
  const { card } = SPONSOR
  if (!list.length)
    return (
      <SiteLink to={BOOK} className="flex items-center gap-3 rounded-2xl border border-dashed p-4 text-[13px] text-muted-foreground transition-colors hover:border-gold">
        <MegaphoneIcon className="size-5 shrink-0" aria-hidden="true" />
        <span>
          <b className="block text-sm font-semibold text-foreground">{t("Your brand here", "Thương hiệu của bạn ở đây")}</b>
          {t(`A sponsor card on every logo page, ${vnd(card.vnd)} for ${card.days} days.`, `Thẻ tài trợ trên mọi trang logo, ${vnd(card.vnd)} cho ${card.days} ngày.`)}
        </span>
      </SiteLink>
    )
  return (
    <div className={cn("grid gap-2 rounded-2xl border p-3", TINT)}>
      {list.map((s) => (
        <a key={s.id} href={s.url} target="_blank" rel="sponsored noopener" className="group grid grid-cols-[40px_minmax(0,1fr)] items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-muted/60">
          <img src={s.logo} alt="" width={40} height={40} loading="lazy" className="size-10 rounded-[10px] object-contain" />
          <span className="min-w-0">
            <span className="flex items-center gap-2"><b className="truncate text-sm font-semibold">{s.name}</b><KindBadge kind={s.kind} small /></span>
            <span className="block truncate text-[12.5px] text-muted-foreground">{s.tagline[lang] || s.tagline.en}</span>
          </span>
        </a>
      ))}
      {list.length < card.slots && (
        <SiteLink to={BOOK} className="px-1.5 pb-0.5 font-mono text-[11px] text-muted-foreground hover:text-foreground">
          {t(`Your brand here · ${vnd(card.vnd)} / ${card.days} days`, `Thương hiệu của bạn ở đây · ${vnd(card.vnd)} / ${card.days} ngày`)}
        </SiteLink>
      )}
    </div>
  )
}
