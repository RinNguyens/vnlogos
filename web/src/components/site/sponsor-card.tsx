// Sponsor cards: the label, a booked card in a logo grid, the empty "your brand here" slot, and the
// short list beside logo and icon pages. Who is on and when: web/src/content/sponsor.ts.
import { ArrowUpRightIcon, EyeIcon, GiftIcon, MegaphoneIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { SAMPLES, SPONSOR, runningOn, type Sponsor } from "@/content/sponsor"
import { lineById, maskVar } from "@/lib/data"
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

// A gold coin, the same in light and dark: it reads as an object, not as page colour.
const COIN = "bg-[linear-gradient(180deg,#f7dc8a,#d6a13a)] text-[#3b2706] ring-1 ring-[#b07f22]/70 shadow-[inset_0_1px_0_rgb(255_255_255/.55),0_3px_8px_-3px_rgb(110_70_10/.55)]"

/**
 * The label every sponsor card carries: a gold coin with a megaphone (paid, "Tài trợ") or a gift
 * (in kind, "Hiện vật"), and the word. With `collapse`, only the coin shows until the card is
 * hovered or focused; the word is still read out to screen readers.
 */
export function KindBadge({ kind, small = false, collapse = false }: { kind: Sponsor["kind"]; small?: boolean; collapse?: boolean }) {
  const t = useT()
  const Icon = kind === "paid" ? MegaphoneIcon : GiftIcon
  const word = kind === "paid" ? t("SPONSOR", "TÀI TRỢ") : t("IN KIND", "HIỆN VẬT")
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full font-mono font-bold tracking-wider", COIN,
      collapse ? "h-8 gap-0 px-[7px] text-[11px] transition-[gap,padding] duration-200 group-hover:gap-1.5 group-hover:pr-3 group-focus-visible:gap-1.5 group-focus-visible:pr-3"
        : small ? "h-5 gap-1 px-1.5 text-[9.5px]" : "h-7 gap-1.5 px-2.5 text-[11px]")}>
      <Icon className={small ? "size-3" : collapse ? "size-[17px]" : "size-3.5"} strokeWidth={2.2} aria-hidden="true" />
      <span className={cn(collapse && "max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-200 group-hover:max-w-[7rem] group-focus-visible:max-w-[7rem]")}>{word}</span>
    </span>
  )
}

/** Stand-in for a sponsor's logo on the example card. */
function LogoStandIn() {
  return (
    <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-foreground text-background">
      <span className="font-mono text-[13px] font-bold tracking-wider">LOGO</span>
    </span>
  )
}

const TILE = "group relative flex min-h-[200px] flex-col items-center rounded-[var(--radius)] border px-3 pt-12 pb-5 text-center sm:px-4 transition-[transform,border-color,box-shadow] duration-200"
const GLOW = "border-gold/45 bg-[radial-gradient(120%_65%_at_50%_0%,color-mix(in_srgb,var(--gold)_16%,transparent),transparent_72%),var(--card)]"

/**
 * A booked card in a logo grid, centred: the coin top left, an arrow top right, the logo, the name
 * and one line. `preview` draws it without a link, for the example on /sponsor/.
 */
export function SponsorTile({ s, preview = false }: { s: Sponsor; preview?: boolean }) {
  const lang = useLang()
  const line = s.tagline[lang] || s.tagline.en
  const body = (
    <>
      <span className="absolute top-3 left-3">{preview ? <KindBadge kind={s.kind} /> : <KindBadge kind={s.kind} collapse />}</span>
      <ArrowUpRightIcon aria-hidden="true"
        className="absolute top-3.5 right-3.5 size-4 text-muted-foreground transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
      {s.logo
        ? <img src={s.logo} alt="" width={56} height={56} loading="lazy" className="size-14 object-contain" />
        : <LogoStandIn />}
      <span className="mt-3.5 text-[15px] leading-tight font-semibold tracking-tight">{s.name}</span>
      <span className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-muted-foreground">{line}</span>
    </>
  )
  return preview
    ? <div className={cn(TILE, GLOW)}>{body}</div>
    : <a href={s.url} target="_blank" rel="sponsored noopener" title={`${s.name} · ${line}`}
        className={cn(TILE, GLOW, "hover:-translate-y-0.5 hover:border-gold/80 hover:shadow-[0_14px_30px_-18px_rgb(110_70_10/.6)]")}>{body}</a>
}

/** The empty slot: an invitation to book, with the price. */
export function SponsorSlot({ className }: { className?: string }) {
  const t = useT()
  const { card } = SPONSOR
  return (
    <SiteLink to={BOOK} className={cn(TILE, "justify-center border-dashed border-input pt-5 hover:border-gold", className)}>
      <MegaphoneIcon className="size-7 text-muted-foreground transition-colors group-hover:text-gold" strokeWidth={1.8} aria-hidden="true" />
      <span className="mt-3 text-[15px] font-semibold tracking-tight">{t("Your brand here", "Thương hiệu của bạn ở đây")}</span>
      <span className="mt-2 font-mono text-[11px] whitespace-nowrap text-muted-foreground sm:text-[12px]">{vnd(card.vnd)} / {card.days} {t("days", "ngày")}</span>
    </SiteLink>
  )
}

// A silver coin for sample cards: clearly not a sponsor.
const SILVER = "bg-[linear-gradient(180deg,#f1efea,#c4bdb1)] text-[#2b2620] ring-1 ring-[#9d958a]/70 shadow-[inset_0_1px_0_rgb(255_255_255/.6),0_3px_8px_-3px_rgb(0_0_0/.35)]"

/** A sample card: a kind of product that fits, with a line icon, labelled MẪU. Links to /sponsor/. */
function SampleTile({ sample, className }: { sample: (typeof SAMPLES)[number]; className?: string }) {
  const t = useT()
  const lang = useLang()
  const icon = lineById.get(sample.icon)
  return (
    <SiteLink to={BOOK} className={cn(TILE, "border-border bg-[radial-gradient(120%_65%_at_50%_0%,color-mix(in_srgb,var(--foreground)_6%,transparent),transparent_72%),var(--card)] hover:-translate-y-0.5 hover:border-gold/60", className)}>
      <span className={cn("absolute top-3 left-3 inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 font-mono text-[10.5px] font-bold tracking-wider", SILVER)}>
        <EyeIcon className="size-3.5" strokeWidth={2.2} aria-hidden="true" />{t("SAMPLE", "MẪU")}
      </span>
      <ArrowUpRightIcon aria-hidden="true"
        className="absolute top-3.5 right-3.5 size-4 text-muted-foreground transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
      {icon && <span className="mask-art size-14 text-foreground" style={maskVar(`/logos/${icon.logo.file}`)} aria-hidden="true" />}
      <span className="mt-3.5 text-[15px] leading-tight font-semibold tracking-tight">{sample.name[lang]}</span>
      <span className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-muted-foreground">{sample.line[lang]}</span>
    </SiteLink>
  )
}

/**
 * For a logo grid: the running sponsors, then one empty slot while there is room. With `samples`
 * (the home grid), sample cards fill up to five sponsor cards; phones show three at most.
 */
export function SponsorCells({ samples = false }: { samples?: boolean }) {
  const list = useSponsors()
  const fill = samples ? SAMPLES.slice(0, Math.max(0, SAMPLES.length - list.length)) : []
  return (
    <>
      {list.map((s) => <SponsorTile key={s.id} s={s} />)}
      {fill.map((x, i) => <SampleTile key={x.icon} sample={x} className={cn(list.length + i >= 3 && "max-sm:hidden")} />)}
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
    <div className={cn("grid gap-2 rounded-2xl border p-3", GLOW)}>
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
