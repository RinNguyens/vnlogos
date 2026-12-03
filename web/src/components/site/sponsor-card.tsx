// Sponsor cards: the label, a booked card in a logo grid, the empty "your brand here" slot, and the
// short list beside logo and icon pages. Who is on and when: web/src/content/sponsor.ts.
import { ArrowUpRightIcon, GiftIcon, MegaphoneIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { SAMPLES, SPONSOR, promoOn, runningOn, type Sponsor } from "@/content/sponsor"
import { brandById, dishById, lineById, maskVar } from "@/lib/data"
import { runningSponsors } from "@/lib/sponsor-api"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

declare const __BUILD_DAY__: string

const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
const BOOK = "sponsor/#the-tai-tro"

/**
 * The sponsors running today: the cards booked by hand in sponsor.ts, then the cards bought on the
 * site (worker/sponsor.js, /api/sponsors). The prerendered page lists the hand-booked cards; once
 * the page is open, those out of their dates drop out and the bought ones come in. One request per
 * page load, shared by every slot on the page.
 */
let live: Promise<Sponsor[]> | null = null
const fetchLive = () => (live ??= runningSponsors().then((r) => r.sponsors, () => []))

export function useSponsors(): Sponsor[] {
  const [list, setList] = useState<Sponsor[]>(SPONSOR.sponsors)
  useEffect(() => {
    let on = true
    const own = runningOn(new Date().toLocaleDateString("sv-SE"))
    setList(own)
    fetchLive().then((bought) => on && setList([...own, ...bought.filter((b) => !own.some((o) => o.id === b.id))]))
    return () => { on = false }
  }, [])
  return list
}

/**
 * A sponsor's logo: a picture, or a line icon from the library drawn in the text colour. Brand and
 * dish files from the library are drawn on their own background colour, as in the logo grid.
 */
export function SponsorLogo({ src, className }: { src: string; className?: string }) {
  if (src.startsWith("/logos/lines/"))
    return <span aria-hidden="true" className={cn("mask-art block size-12 text-foreground", className)} style={maskVar(src)} />
  const m = src.match(/^\/logos\/(brands|dishes)\/([a-z0-9-]+)\.\w+$/)
  const background = m ? (m[1] === "brands" ? brandById.get(m[2])?.background : dishById.get(m[2])?.background) : undefined
  return <img src={src} alt="" width={56} height={56} loading="lazy" style={background ? { background } : undefined}
    className={cn("size-14 object-contain", background && "rounded-[22%] p-1.5", className)} />
}

/**
 * The launch offer while it runs. The prerendered page has it if it was built inside the window;
 * once the page is open, it goes away after the last day (or before the first).
 */
export function usePromo() {
  const [promo, setPromo] = useState(() => promoOn(__BUILD_DAY__))
  useEffect(() => setPromo(promoOn(new Date().toLocaleDateString("sv-SE"))), [])
  return promo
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
      collapse ? "h-6 gap-0 px-[5px] text-[10px] transition-[gap,padding] duration-200 group-hover:gap-1 group-hover:pr-2.5 group-focus-visible:gap-1 group-focus-visible:pr-2.5"
        : small ? "h-5 gap-1 px-1.5 text-[9.5px]" : "h-7 gap-1.5 px-2.5 text-[11px]")}>
      <Icon className={small ? "size-3" : "size-3.5"} strokeWidth={2.2} aria-hidden="true" />
      <span className={cn(collapse && "max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-200 group-hover:max-w-[7rem] group-focus-visible:max-w-[7rem]")}>{word}</span>
    </span>
  )
}

/** A line icon struck on a gold coin: the sample cards on home, and the row atop /sponsor/. */
export function IconCoin({ id, className, iconClassName }: { id: string; className?: string; iconClassName?: string }) {
  const icon = lineById.get(id)
  if (!icon) return null
  return (
    <span aria-hidden="true" className={cn("grid size-12 shrink-0 place-items-center rounded-full", COIN, className)}>
      <span className={cn("mask-art size-7", iconClassName)} style={maskVar(`/logos/${icon.logo.file}`)} />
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

// Sponsor cards use the logo card's frame (.lc in styles.css), so they are the same size as every
// logo: the art on a stage, the name under it. The gold frame marks them as paid.
const GLOW = "group border-gold/45 bg-[radial-gradient(120%_65%_at_50%_0%,color-mix(in_srgb,var(--gold)_16%,transparent),transparent_72%),var(--card)] [&_.lc-stage]:bg-none"
const LIFT = "hover:border-gold/80 hover:shadow-[0_14px_30px_-18px_rgb(110_70_10/.6)] [&:hover_.lc-go]:text-gold"

/**
 * A booked card in a logo grid: the label top left (only the megaphone until hovered), the logo,
 * the name; the tagline is in the tooltip. `preview` draws it without a link and with the label
 * spelled out, for the example on /sponsor/.
 */
export function SponsorTile({ s, preview = false }: { s: Sponsor; preview?: boolean }) {
  const lang = useLang()
  const line = s.tagline[lang] || s.tagline.en
  const body = (
    <>
      <span className="absolute top-2 left-2">{preview ? <KindBadge kind={s.kind} small /> : <KindBadge kind={s.kind} collapse />}</span>
      <ArrowUpRightIcon aria-hidden="true" className="lc-go" />
      <span className="lc-stage">
        {s.logo ? <SponsorLogo src={s.logo} /> : <LogoStandIn />}
      </span>
      <span className="lc-meta"><span>{s.name}</span></span>
      <span className="sr-only">{line}</span>
    </>
  )
  return preview
    ? <div className={cn("lc", GLOW)}>{body}</div>
    : <a href={s.url} target="_blank" rel="sponsored noopener" title={`${s.name} · ${line}`} className={cn("lc", GLOW, LIFT)}>{body}</a>
}

/** The empty slot: an invitation to book, with the price. */
export function SponsorSlot({ className }: { className?: string }) {
  const t = useT()
  const { card } = SPONSOR
  const price = `${vnd(card.vnd)} / ${card.days} ${t("days", "ngày")}`
  return (
    <SiteLink to={BOOK} title={price} className={cn("lc group border-dashed border-input bg-transparent hover:border-gold [&_.lc-stage]:bg-none", className)}>
      <span className="lc-stage content-center gap-2.5">
        <MegaphoneIcon className="size-6 text-muted-foreground transition-colors group-hover:text-gold" strokeWidth={1.8} aria-hidden="true" />
        <span className="font-mono text-[10px] whitespace-nowrap text-muted-foreground">{price}</span>
      </span>
      <span className="lc-meta"><span>{t("Your brand here", "Thương hiệu của bạn ở đây")}</span></span>
    </SiteLink>
  )
}

/**
 * A sample card: a kind of product that fits, with a line icon on a gold coin. It wears the same
 * sponsor label and gold frame as a booked card, and links to /sponsor/ to book one.
 */
function SampleTile({ sample, className }: { sample: (typeof SAMPLES)[number]; className?: string }) {
  const lang = useLang()
  return (
    <SiteLink to={BOOK} title={`${sample.name[lang]} · ${sample.line[lang]}`} className={cn("lc", GLOW, LIFT, className)}>
      <span className="absolute top-2 left-2"><KindBadge kind="paid" collapse /></span>
      <ArrowUpRightIcon aria-hidden="true" className="lc-go" />
      <span className="lc-stage"><IconCoin id={sample.icon} className="size-12" iconClassName="size-7" /></span>
      <span className="lc-meta"><span>{sample.name[lang]}</span></span>
      <span className="sr-only">{sample.line[lang]}</span>
    </SiteLink>
  )
}

/**
 * For a logo grid: the running sponsors, then one empty slot while there is room. With `samples`
 * (the home grid), sample cards fill up to six sponsor cards, so with the slot they make one row of
 * seven; phones show three at most.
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
          <SponsorLogo src={s.logo} className="size-10 rounded-[10px]" />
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
