// Sponsor cards: the label, a booked card in a logo grid and the empty "your brand here" slot.
// Who is on and when: web/src/content/sponsor.ts.
import { ArrowUpRightIcon, GiftIcon } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { SiteLink } from "@/components/site/site-link"
import { TienDongIcon } from "@/components/site/tien-dong-icon"
import { SPONSOR, priceIn, promoOn, runningOn, taglineOf, type Sponsor } from "@/content/sponsor"
import { brandById, dishById, maskVar, site } from "@/lib/data"
import { cardClicked, cardSeen, sponsorsNow, withUtm } from "@/lib/sponsor-api"
import { useLang, useT } from "@/lib/i18n"
import { siteFile } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

declare const __BUILD_DAY__: string

const BOOK = "sponsor/#card"

/**
 * The sponsors running today: the cards booked by hand in sponsor.ts, then the cards bought on the
 * site (worker/sponsor.js, /api/sponsors). The prerendered page lists the hand-booked cards and the
 * ones bought by the day of the build, so the grid already has its rows and what is under it stays
 * put; once the page is open, those out of their dates drop out and the newly bought ones come in.
 * One request per page load, shared by every slot on the page.
 */
let live: Promise<Sponsor[]> | null = null
const boughtAtBuild = site.sponsors as Sponsor[]
const today = () => new Date().toLocaleDateString("sv-SE")
/** The cards bought by the day of the build that still run on `day`. */
const builtOn = (day: string) => boughtAtBuild.filter((s) => s.from <= day && day <= s.to)
// The bought cards from the last answer in this tab, so a reload or the next page shows the full
// list at once instead of growing it when /api/sponsors answers (the rail jumped by a few rows).
const LIVE_KEY = "vn-sponsors-live"
const cachedLive = (): Sponsor[] | null => {
  try { const v = JSON.parse(sessionStorage.getItem(LIVE_KEY) || "null"); return Array.isArray(v) ? v : null } catch { return null }
}
const fetchLive = () => (live ??= sponsorsNow().then((r) => {
  try { sessionStorage.setItem(LIVE_KEY, JSON.stringify(r.sponsors)) } catch { /* private mode */ }
  return r.sponsors
}, () => cachedLive() ?? builtOn(today())))

// Newest card first: whoever went up last leads the row, on every page.
const merge = (own: Sponsor[], bought: Sponsor[]) =>
  [...own, ...bought.filter((b) => !own.some((o) => o.id === b.id))].sort((a, b) => b.from.localeCompare(a.from))

/**
 * The running sponsors, and whether the list has settled: true once it holds the bought cards (from
 * this tab's last answer or a fresh one), or after 1.5 s if /api/sponsors is slow. The sponsor rail
 * waits for it before it slides in, so it shows up once with every row instead of growing.
 */
export function useSponsorList(): { list: Sponsor[]; ready: boolean } {
  const [state, setState] = useState(() => ({ list: merge(SPONSOR.sponsors, boughtAtBuild), ready: false }))
  useEffect(() => {
    let on = true
    const own = runningOn(today())
    const cached = cachedLive()
    setState({ list: merge(own, cached ?? builtOn(today())), ready: cached !== null })
    fetchLive().then((bought) => on && setState({ list: merge(own, bought), ready: true }))
    const late = window.setTimeout(() => on && setState((s) => (s.ready ? s : { ...s, ready: true })), 1500)
    return () => { on = false; window.clearTimeout(late) }
  }, [])
  return state
}

export const useSponsors = (): Sponsor[] => useSponsorList().list

/**
 * What a sponsor's link needs to be counted: its href with utm_source=vnlogos, a ref that reports the
 * card once it is half on screen (once per page), and a click handler. The Worker counts only cards
 * bought on the site; the rest are ignored there. Nothing about the visitor goes with it.
 */
export function useCardLink(s: Sponsor) {
  const seen = useRef<IntersectionObserver | null>(null)
  const ref = useCallback((el: HTMLAnchorElement | null) => {
    seen.current?.disconnect()
    seen.current = null
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { cardSeen(s.id); el.dataset.seen = ""; io.disconnect() }
    }, { threshold: 0.5 })
    io.observe(el)
    seen.current = io
  }, [s.id])
  return { ref, href: withUtm(s.url), onClick: () => cardClicked(s.id) }
}

/**
 * A sponsor's logo: a picture, or a line icon from the library drawn in the text colour. Brand and
 * dish files from the library are drawn on their own background colour, and bank logos (wide, made
 * for a light page) on the light plate, as in the logo grid. `raised` is for a card in a grid: the
 * grid's soft shadow, and a bank on its wide plate instead of a square one.
 * `loading` is "eager" where the logo is in the first screen.
 */
export function SponsorLogo({ src, dark, className, raised = false, loading = "lazy" }: { src: string; dark?: string; className?: string; raised?: boolean; loading?: "lazy" | "eager" }) {
  // A sponsor's own pair of files: the plain one in the light theme, the other in the dark.
  if (dark) return (
    <>
      <img src={src} alt="" width={56} height={56} loading={loading} className={cn("size-14 object-contain dark:hidden", className)} />
      <img src={dark} alt="" width={56} height={56} loading={loading} className={cn("hidden size-14 object-contain dark:block", className)} />
    </>
  )
  if (src.startsWith("/logos/lines/"))
    return <span aria-hidden="true" className={cn("mask-art block size-12 text-foreground", className)} style={maskVar(src)} />
  // A light plate under bank logos (the wide one in a grid card) and under a file the buyer just
  // picked, whose colours could vanish on the dark card.
  const plate = <span className={cn("grid size-14 place-items-center rounded-[22%] bg-plate p-1 ring-1 ring-border ring-inset", className)}><img src={src} alt="" loading={loading} className="max-h-full w-full object-contain" /></span>
  if (src.startsWith("/logos/banks/")) return raised ? <span className="lc-plate"><img src={src} alt="" loading={loading} /></span> : plate
  if (src.startsWith("blob:")) return plate
  const m = src.match(/^\/logos\/(brands|dishes)\/([a-z0-9-]+)\.\w+$/)
  const background = m ? (m[1] === "brands" ? brandById.get(m[2])?.background : dishById.get(m[2])?.background) : undefined
  return <img src={siteFile(src)} alt="" width={56} height={56} loading={loading} style={background ? { background } : undefined}
    className={cn("size-14 object-contain", background && "rounded-[22%] p-1.5", background && raised && "shadow-[0_8px_22px_-12px_rgb(0_0_0/.6)]", className)} />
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
export const COIN = "bg-[linear-gradient(180deg,#f7dc8a,#d6a13a)] text-[#3b2706] ring-1 ring-[#b07f22]/70 shadow-[inset_0_1px_0_rgb(255_255_255/.55),0_3px_8px_-3px_rgb(110_70_10/.55)]"
// The same coin in jade, for a gift in kind.
const JADE = "bg-[linear-gradient(180deg,#bdf0da,#57b892)] text-[#053526] ring-1 ring-[#2f8f6c]/70 shadow-[inset_0_1px_0_rgb(255_255_255/.55),0_3px_8px_-3px_rgb(10_70_50/.55)]"

/**
 * The label every sponsor card carries, always spelled out: a square-holed coin and "Tài trợ"
 * (paid), or a gift and "Hiện vật" (in kind). A quiet gold tag, small enough to sit in a card's
 * corner without touching the logo; `small` is the size on cards and in lists. `coin` is the
 * struck version on a booked card in a logo grid: gold for paid, jade for in kind.
 */
export function KindBadge({ kind, small = false, coin = false }: { kind: Sponsor["kind"]; small?: boolean; coin?: boolean }) {
  const t = useT()
  const Icon = kind === "paid" ? TienDongIcon : GiftIcon
  const word = kind === "paid" ? t("Sponsor", "Tài trợ") : t("In kind", "Hiện vật")
  if (coin)
    return (
      <span className={cn("inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-2 font-mono text-[11px] leading-none font-bold tracking-[.08em] whitespace-nowrap uppercase max-sm:h-[18px] max-sm:gap-0.5 max-sm:px-1.5 max-sm:text-[9.5px] max-sm:tracking-[.04em]", kind === "paid" ? COIN : JADE)}>
        <Icon className="size-2.5" strokeWidth={2.4} aria-hidden="true" />
        {word}
      </span>
    )
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full bg-coin/10 font-mono font-semibold tracking-[.06em] text-coin uppercase ring-1 ring-coin/30 ring-inset",
      small ? "h-5 gap-1 px-1.5 text-[11px] leading-none" : "h-6 gap-1.5 px-2.5 text-[11px]")}>
      <Icon className={small ? "size-2.5" : "size-3"} strokeWidth={2.2} aria-hidden="true" />
      {word}
    </span>
  )
}

/** A line icon struck on a gold coin: the sample cards on home, and the row atop /sponsor/. */
export function IconCoin({ id, className, iconClassName }: { id: string; className?: string; iconClassName?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid size-12 shrink-0 place-items-center rounded-full", COIN, className)}>
      <span className={cn("mask-art size-7", iconClassName)} style={maskVar(`/logos/lines/${id}.svg`)} />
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

/**
 * A booked card in a logo grid. It keeps the logo card's frame (.lc in styles.css), so it is the
 * same size as every logo, with a gold-leaf edge (jade for in kind, .lc-foil) and a light that
 * sweeps across once when it comes into view; the struck label sits on its top edge, the logo a
 * little lower to leave it room. The tagline is in the tooltip. `preview` draws it without a link,
 * for the examples on /sponsor/ and the order pages.
 */
export function SponsorTile({ s, preview = false }: { s: Sponsor; preview?: boolean }) {
  const lang = useLang()
  const link = useCardLink(s)
  const line = taglineOf(s, lang)
  const foil = cn("lc lc-foil", s.kind === "kind" && "is-kind")
  const body = (
    <>
      <span aria-hidden="true" className="lc-shine" />
      <span className="absolute top-2 left-1/2 flex -translate-x-1/2"><KindBadge kind={s.kind} coin /></span>
      <ArrowUpRightIcon aria-hidden="true" className="lc-go" />
      <span className="lc-stage">
        {s.logo ? <SponsorLogo src={s.logo} dark={s.logoDark} raised /> : <LogoStandIn />}
      </span>
      <span className="lc-meta"><span>{s.name}</span></span>
      <span className="sr-only">{line}</span>
    </>
  )
  return preview
    ? <div className={foil}>{body}</div>
    : <a {...link} target="_blank" rel="sponsored noopener" title={`${s.name} · ${line}`} className={foil}>{body}</a>
}

/** The empty slot: an invitation to book, with the price. */
export function SponsorSlot({ className }: { className?: string }) {
  const t = useT()
  const { card } = SPONSOR
  const price = `${priceIn(useLang(), card)} / ${card.days} ${t("days", "ngày")}`
  return (
    <SiteLink to={BOOK} title={price} className={cn("lc group border-dashed border-input bg-transparent hover:border-gold [&_.lc-stage]:bg-none", className)}>
      <span className="lc-stage content-center gap-2.5">
        <TienDongIcon className="size-6 text-muted-foreground transition-colors group-hover:text-gold" strokeWidth={1.8} aria-hidden="true" />
        <span className="px-1.5 text-center font-mono text-[11px] text-muted-foreground sm:whitespace-nowrap">{price}</span>
      </span>
      <span className="lc-meta"><span>{t("Your brand here", "Thương hiệu của bạn ở đây")}</span></span>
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

/** A sponsor's outbound link, counted as useCardLink says; for rails and lists that draw their own card. */
export function SponsorLink({ s, ...props }: { s: Sponsor } & Omit<React.ComponentProps<"a">, "href" | "ref" | "onClick">) {
  const link = useCardLink(s)
  return <a {...props} {...link} target="_blank" rel="sponsored noopener" />
}
