// A card in a logo grid: the art on a stage, the name, and a small tag (MCC, region, province).
import { ArrowUpRightIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { maskVar, shortProvince, type Bank, type Brand, type Dish, type Line } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export type Entry = { kind: "brand"; e: Brand } | { kind: "bank"; e: Bank } | { kind: "dish"; e: Dish } | { kind: "line"; e: Line }

/** The art alone, for cards and other small places. `mono` draws brand tiles and dishes in grey, one-colour banks as a mask. */
export function LogoArt({ entry, mono = false, className }: { entry: Entry; mono?: boolean; className?: string }) {
  const { kind, e } = entry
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

export const entryHref = (entry: Entry) => (entry.kind === "line" ? `icons/${entry.e.id}/` : `logo/${entry.e.id}/`)
export const entryKey = (entry: Entry) => (entry.kind === "line" ? `line:${entry.e.id}` : entry.e.id)
export const entryGroup = (entry: Entry) =>
  entry.kind === "bank" ? "Banks" : entry.kind === "dish" ? "Dishes" : entry.kind === "line" ? "Line icons" : entry.e.category

export function LogoCard({ entry, mono, hidden, className }: { entry: Entry; mono?: boolean; hidden?: boolean; className?: string }) {
  const t = useT()
  useLang()
  const { kind, e } = entry
  const tag = kind === "line" ? shortProvince(e).toUpperCase()
    : kind === "bank" ? t("BANK", "NGÂN HÀNG")
    : kind === "dish" ? t({ bac: "NORTH", trung: "CENTRAL", nam: "SOUTH" }, { bac: "BẮC", trung: "TRUNG", nam: "NAM" })[e.region]
    : e.mccs[0]
  return (
    <SiteLink
      to={entryHref(entry)} hidden={hidden} data-kind={kind}
      className={cn("lc", className)}
    >
      <span className="lc-stage">
        <LogoArt entry={entry} mono={mono} />
      </span>
      <ArrowUpRightIcon className="lc-go" aria-hidden="true" />
      <span className="lc-meta">
        <small>{tag}</small>
        <span>{e.name}</span>
      </span>
    </SiteLink>
  )
}

export function LogoGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3", className)}>{children}</div>
}
