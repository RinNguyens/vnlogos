// A card in a logo grid: the art on a stage and the name under it, every card the same size.
// (The logo library and the group pages draw tiles with no name instead: components/logos/tiles.tsx.)
import { ArrowUpRightIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { VerifiedTick } from "@/components/logo/verified"
import { maskVar, type Bank, type Brand, type Dish, type Line } from "@/lib/data"
import { FLAG_EDGE, flagFile, flagHref, flagName, type Flag } from "@/lib/flag-file"
import { useLang, type Lang } from "@/lib/i18n"
import { techUrl, type Tech } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

export type Entry = { kind: "brand"; e: Brand } | { kind: "bank"; e: Bank } | { kind: "dish"; e: Dish } | { kind: "line"; e: Line } | { kind: "tech"; e: Tech } | { kind: "flag"; e: Flag }
/** The entry's name on the page: a flag has one in each language, a logo has its own. */
export const entryName = (lang: Lang, entry: Entry) => (entry.kind === "flag" ? flagName(lang, entry.e) : entry.e.name)

/** The art alone, for cards and other small places. `mono` draws brand tiles and dishes in grey, one-colour banks as a mask. */
export function LogoArt({ entry, mono = false, className }: { entry: Entry; mono?: boolean; className?: string }) {
  const { kind, e } = entry
  // Tech logos sit on a white app-icon square, like the brand tiles beside them.
  if (kind === "tech")
    return <span className={cn("lc-sq lc-tech", mono && "lc-mono", className)}><img src={techUrl(e)} alt="" width={34} height={34} loading="lazy" decoding="async" /></span>
  if (kind === "flag")
    return <img className={cn("lc-flag", FLAG_EDGE, mono && "lc-mono", className)} src={flagFile(e)} alt="" width={64} height={48} loading="lazy" decoding="async" />
  if (kind === "line") return <span className={cn("mask-art lc-line", className)} style={maskVar(`/logos/${e.logo.file}`)} aria-hidden="true" />
  if (kind === "dish")
    return <img className={cn("lc-dish", mono && "lc-mono", className)} src={`/logos/${e.logos.icon.file}`} alt="" width={76} height={76} loading="lazy" style={{ background: e.background }} />
  if (kind === "brand")
    return <img className={cn("lc-sq", mono && "lc-mono", className)} src={`/thumbs/brands/${e.id}.png`} alt="" width={58} height={58} loading="lazy" style={{ background: e.background }} />
  const f = e.logos.color
  const maskFile = e.logos.mono || e.logos.color
  const showMask = mono && e.oneColour && maskFile
  return (
    <span className={cn("lc-plate", showMask && "is-mask", className)}>
      {showMask ? (
        <span className="mask-art" style={{ ...maskVar(`/logos/${maskFile.file}`), aspectRatio: `${f!.width} / ${f!.height}` }} aria-hidden="true" />
      ) : f ? (
        <img src={`/logos/${f.file}`} alt="" width={f.width} height={f.height} loading="lazy" />
      ) : (
        <b className="text-[15px] text-[#111]">{e.name}</b>
      )}
    </span>
  )
}

export const entryHref = (entry: Entry) => (entry.kind === "line" ? `icons/${entry.e.id}/` : entry.kind === "tech" ? `tech/${entry.e.id}/` : entry.kind === "flag" ? flagHref(entry.e) : `logo/${entry.e.id}/`)
export const entryKey = (entry: Entry) => (entry.kind === "line" || entry.kind === "tech" ? `${entry.kind}:${entry.e.id}` : entry.e.id)
export const entryGroup = (entry: Entry) =>
  entry.kind === "bank" ? "Banks" : entry.kind === "dish" ? "Dishes" : entry.kind === "line" ? "Line icons" : entry.kind === "tech" ? "Tech" : entry.kind === "flag" ? "Country flags" : entry.e.category

/** A card opens the logo's page: a soft tray tile with the art and, under it, the name. */
export function LogoCard({ entry, mono, hidden, className }: { entry: Entry; mono?: boolean; hidden?: boolean; className?: string }) {
  const { kind, e } = entry
  const name = entryName(useLang(), entry)
  return (
    <SiteLink
      to={entryHref(entry)} hidden={hidden} data-kind={kind} title={name}
      // The tray look is set here, over the old bordered card of .lc (styles.css): no rule, no shadow, no lift.
      className={cn("lc rounded-[20px] border-0 bg-muted shadow-none outline-none transition-[background-color,scale] duration-150 hover:[transform:none] hover:bg-accent hover:shadow-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.98] motion-reduce:active:scale-100 [&_.lc-dish]:shadow-none [&_.lc-sq]:shadow-none", className)}
    >
      <span className="lc-stage bg-none">
        <LogoArt entry={entry} mono={mono} />
      </span>
      <ArrowUpRightIcon className="lc-go" aria-hidden="true" />
      {(kind === "brand" || kind === "bank") && e.verified && <VerifiedTick />}
      <span className="lc-meta">
        <span>{name}</span>
      </span>
    </SiteLink>
  )
}

export function LogoGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] sm:gap-3", className)}>{children}</div>
}
