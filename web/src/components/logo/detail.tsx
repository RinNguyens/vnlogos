// The pieces of a brand or bank page (/logo/<id>/), laid out like the catalogue at /logos/: a panel
// with a small heading, info rows, the variant picker (each variant drawn small), "How to use" with
// the package manager picked once for the whole site, PNG exports at fixed sizes, and small tiles
// for the logos around it. routes/{-$lang}/logo/$id.tsx puts them together.
import type { ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon, DownloadIcon } from "lucide-react"
import { CopyButton, ADD, PMS, PM_ICON, RUN, setPm, usePm } from "@/components/site/code"
import { LogoArt, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { tint } from "@/components/logos/catalog"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type BrandEntry = Extract<Entry, { kind: "brand" | "bank" }>

/** A card with a small mono heading, like the panels of the catalogue's side list. */
export function Panel({ title, aside, children, className, pad = true }: { title?: ReactNode; aside?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={cn("overflow-hidden rounded-2xl border bg-card", className)}>
      {title && (
        <div className="flex min-h-11 items-center justify-between gap-3 border-b px-4 py-2">
          <h2 className="font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">{title}</h2>
          {aside}
        </div>
      )}
      <div className={cn(pad && "p-4")}>{children}</div>
    </section>
  )
}

/** Label and value rows inside a panel. */
export function Rows({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <dl className="divide-y">
      {rows.map(([k, v], i) => (
        <div key={i} className="flex min-h-11 items-center justify-between gap-3 px-4 py-2.5 text-[13px]">
          <dt className="flex-none text-muted-foreground">{k}</dt>
          <dd className="flex min-w-0 flex-wrap justify-end gap-1.5 text-right">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** "← Vietnamese brands / Coffee & tea": back to the catalogue, on the logo's tab and category. */
export function BackRow({ tab, tabLabel, cat, catLabel }: { tab: string; tabLabel: string; cat: string; catLabel: string }) {
  const link = "inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
  return (
    <nav className="flex flex-wrap items-center gap-1" aria-label={tabLabel}>
      <SiteLink to={tab} className={cn(link, "group/back -ml-2")}>
        <ArrowLeftIcon className="size-3.5 transition-transform group-hover/back:-translate-x-0.5" aria-hidden="true" />{tabLabel}
      </SiteLink>
      <span className="text-muted-foreground/60" aria-hidden="true">/</span>
      <SiteLink to={`${tab}?cat=${cat}`} className={link}>{catLabel}</SiteLink>
    </nav>
  )
}

export type Variant<TKey extends string> = { key: TKey; label: string; art: ReactNode }
/** The variants as small drawings, one pressed. */
export function VariantPicker<TKey extends string>({ label, variants, value, onChange }: { label: string; variants: Variant<TKey>[]; value: TKey; onChange: (k: TKey) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2.5">
      {variants.map((v) => (
        <button
          key={v.key} type="button" aria-pressed={v.key === value} onClick={() => onChange(v.key)}
          className="group/v flex w-[92px] flex-col items-center gap-2 rounded-xl border bg-background/40 p-2 pb-2.5 text-[12px] text-muted-foreground transition-[border-color,box-shadow,color,transform] outline-none hover:-translate-y-0.5 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] aria-pressed:border-gold aria-pressed:text-foreground aria-pressed:shadow-[0_0_0_3px_color-mix(in_srgb,var(--gold)_18%,transparent)]"
        >
          <span className="grid h-[60px] w-full place-items-center overflow-hidden rounded-lg [&>*]:transition-transform [&>*]:duration-300 group-hover/v:[&>*]:scale-[1.06] group-aria-pressed/v:[&>*]:scale-[1.04]">{v.art}</span>
          {v.label}
        </button>
      ))}
    </div>
  )
}

/** One line of "How to use": what it is, the text, a copy button. */
function UseRow({ label, icon, text }: { label: string; icon: ReactNode; text: string }) {
  return (
    <div className="flex min-h-12 items-center gap-3 px-4 py-2">
      <span className="flex w-[74px] flex-none items-center gap-2 text-[12.5px] text-muted-foreground [&_svg]:size-3.5">{icon}{label}</span>
      <code key={text} className="lgx-swap min-w-0 flex-1 truncate font-mono text-[12.5px]" title={text}>{text}</code>
      <CopyButton text={text} className="flex-none" track={["copy-code", ""]} />
    </div>
  )
}

/** Install, add this logo, or link it: with the site's package manager, picked here or anywhere. */
export function HowToUse({ add, cdn }: { add: string; cdn: string }) {
  const t = useT()
  const pm = usePm()
  return (
    <Panel className="lgx-reveal" pad={false} title={t("How to use", "Cách dùng")} aside={
      <div role="group" aria-label={t("Package manager", "Trình quản lý gói")} className="flex gap-0.5">
        {PMS.map((p) => (
          <button key={p} type="button" aria-pressed={p === pm} onClick={() => setPm(p)}
            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 font-mono text-[11.5px] text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-accent aria-pressed:text-foreground">
            <svg viewBox="0 0 24 24" className="size-3.5 flex-none" aria-hidden="true">{PM_ICON[p]}</svg>{p}
          </button>
        ))}
      </div>
    }>
      <div className="divide-y">
        <UseRow label={t("Package", "Gói")} icon={<span className="font-mono text-gold">{"{}"}</span>} text={`${ADD[pm]} vnlogos`} />
        <UseRow label="CLI" icon={<span className="font-mono text-gold">&gt;_</span>} text={`${RUN[pm]} vnlogos ${add}`} />
        <UseRow label="CDN" icon={<span className="font-mono text-gold">&lt;/&gt;</span>} text={cdn} />
      </div>
    </Panel>
  )
}

/** PNG at fixed sizes, made in the browser from the best file there is. */
export const PNG_SIZES = [32, 64, 128, 256, 512] as const
export function PngExport({ preview, onSave, round }: { preview: ReactNode; onSave: (size: number) => void; round?: boolean }) {
  const t = useT()
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
      {PNG_SIZES.map((n, i) => (
        <button key={n} type="button" onClick={() => onSave(n)} aria-label={t(`Download a ${n} px PNG`, `Tải PNG ${n} px`)}
          className="lgx-card group/png flex flex-col items-center gap-2 rounded-xl border bg-background/40 px-2 pt-3 pb-2.5 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          style={{ "--i": i } as React.CSSProperties}>
          <span className="grid h-14 place-items-center">
            <span className={cn("block overflow-hidden transition-transform duration-300 ease-[cubic-bezier(.34,1.6,.5,1)] group-hover/png:-translate-y-0.5 group-hover/png:scale-110", round && "rounded-[22%]")} style={{ width: Math.min(14 + i * 9, 52), height: Math.min(14 + i * 9, 52) }}>{preview}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11.5px] text-muted-foreground group-hover/png:text-foreground">
            <DownloadIcon className="size-3" aria-hidden="true" />{n}px
          </span>
        </button>
      ))}
    </div>
  )
}

/** A small tile for a logo nearby: its art and name, in its brand's colour on hover. */
export function NearTile({ entry, i }: { entry: BrandEntry; i: number }) {
  return (
    <SiteLink to={`logo/${entry.e.id}/`} title={entry.e.name}
      className="lgx-card group flex flex-col items-center gap-2 overflow-hidden rounded-xl border bg-card pb-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      style={{ "--b": tint(entry), "--i": i } as React.CSSProperties}>
      <span className="lc-stage !h-[84px] [&_.lc-plate]:h-12 [&_.lc-sq]:size-12 [&_.lc-sq]:rounded-xl"><LogoArt entry={entry} /></span>
      <span className="line-clamp-1 px-2 text-center text-[11.5px] font-medium">{entry.e.name}</span>
    </SiteLink>
  )
}

/** A heading over a row of tiles, with a link to see them all. */
export function NearHead({ title, more, to }: { title: string; more: string; to: string }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">{title}</h2>
      <SiteLink to={to} className="group/more inline-flex items-center gap-1 text-[12.5px] text-muted-foreground transition-colors hover:text-foreground">
        {more} <ArrowRightIcon className="size-3.5 transition-transform group-hover/more:translate-x-0.5" aria-hidden="true" />
      </SiteLink>
    </div>
  )
}
