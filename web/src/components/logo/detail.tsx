// Every logo and icon page (/logo/<id>/ for brands, banks and dishes, /tech/<id>/, /icons/<id>/)
// in one layout, like the catalogue at /logos/: DetailShell puts a back row, the name with its
// actions, the preview (Stage) and its facts on the left, kept in view, and the rest on the right.
// The rest is built from the pieces here: panels with a small heading, info rows, the variant picker
// (each variant drawn small), "How to use" with the package manager picked once for the whole site,
// PNG exports at fixed sizes, small tiles for the logos around it, and the note at the end.
import type { ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, DownloadIcon, GlobeIcon } from "lucide-react"
import { drumFace } from "@/components/home/drum-face"
import { BgDots, Canvas, FRAME, siteLabel, type Bg } from "@/components/logo/parts"
import { CopyButton, ADD, PMS, PM_ICON, RUN, setPm, usePm } from "@/components/site/code"
import { LogoArt, entryHref, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { copyText, count, downloadClick, fileHref } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** The drum face, drawn once for every page. */
const DRUM = drumFace()

/**
 * The page: the Ngọc Lũ drum turning in the corner, a back row, then two columns on a wide screen.
 * The name, its actions and the lede come first (on a phone too), the preview and `side` stay in
 * view on the left, and `children` run down the right.
 */
export function DetailShell({ back, title, titleLang, meta, website, actions, desc, stage, side, children }: {
  back: [string, string][]; title: string; titleLang?: string; meta?: ReactNode; website?: string | null; actions?: ReactNode
  desc: string; stage: ReactNode; side?: ReactNode; children: ReactNode
}) {
  const t = useT()
  return (
    <main id="main" className={cn(FRAME, "relative")}>
      {/* The Ngọc Lũ drum face from the home page, turning slowly in the corner, cut by the frame. */}
      <span className="lgx-drum" aria-hidden="true"><svg viewBox="-300 -300 600 600" focusable="false" dangerouslySetInnerHTML={{ __html: DRUM }} /></span>
      <div className="relative px-4 pt-6 pb-4 sm:px-8 2xl:px-12"><BackRow links={back} /></div>
      <div className="relative grid gap-5 px-4 pb-12 sm:px-8 2xl:px-12 md:pb-16 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-x-7 lg:gap-y-5">
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-2">
          <header className="lgx-rise flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <div className="min-w-0">
              <h1 lang={titleLang} className="text-[clamp(30px,3.6vw,42px)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">{title}</h1>
              {meta && <div className="mt-2.5 flex flex-wrap items-center gap-2">{meta}</div>}
              {website && <WebsiteChip url={website} />}
            </div>
            {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
          </header>
          <p className="lgx-rise max-w-[44em] text-[15px] leading-relaxed text-muted-foreground">{desc}</p>
        </div>
        {/* The preview and its facts, kept in view on a wide screen. */}
        <aside className="lgx-rise flex min-w-0 flex-col gap-3 lg:sticky lg:top-20 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start" aria-label={t("Preview and details", "Xem trước và thông tin")}>
          {stage}
          {side}
        </aside>
        <div className="flex min-w-0 flex-col gap-5 lg:col-start-2">{children}</div>
      </div>
    </main>
  )
}

/** Small mono text and a chip, for the line under the name. */
export const MetaId = ({ children }: { children: ReactNode }) => <span className="font-mono text-[12px] text-muted-foreground">{children}</span>
export function MetaChip({ to, children }: { to: string; children: ReactNode }) {
  return <SiteLink to={to} className="rounded-full border px-2.5 py-0.5 text-[12px] text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground">{children}</SiteLink>
}

/** The website under the name. */
function WebsiteChip({ url }: { url: string }) {
  return (
    <a href={url} rel="noopener" target="_blank"
      className="group/site mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border bg-card py-1 pr-3 pl-1.5 text-[13px] text-secondary-foreground transition-colors hover:border-muted-foreground hover:text-foreground">
      <span className="grid size-5 flex-none place-items-center rounded-full bg-secondary"><GlobeIcon className="size-3" aria-hidden="true" /></span>
      <span className="truncate">{siteLabel(url)}</span>
      <ArrowUpRightIcon className="size-3.5 flex-none transition-transform group-hover/site:translate-x-0.5 group-hover/site:-translate-y-0.5" aria-hidden="true" />
    </a>
  )
}

// The art leans toward the pointer and the brand's glow follows it; both settle back when it leaves.
function tilt(ev: React.PointerEvent<HTMLDivElement>) {
  if (ev.pointerType !== "mouse") return
  const r = ev.currentTarget.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height
  const st = ev.currentTarget.style
  st.setProperty("--rx", `${((0.5 - y) * 14).toFixed(2)}deg`); st.setProperty("--ry", `${((x - 0.5) * 16).toFixed(2)}deg`)
  st.setProperty("--mx", `${(x * 100).toFixed(1)}%`); st.setProperty("--my", `${(y * 100).toFixed(1)}%`)
}
function untilt(ev: React.PointerEvent<HTMLDivElement>) {
  for (const k of ["--rx", "--ry", "--mx", "--my"]) ev.currentTarget.style.removeProperty(k)
}

/**
 * The preview: a square canvas on one of four grounds, the art tilting and floating in it, the
 * canvas tools in the corner and, with `hex`, a chip that copies the colour. `foot` sits under the
 * ground dots (a size switch, the icon's tune panel).
 */
export function Stage({ id, brand, hex, bg, setBg, brandLabel, tools, className, data, foot, children }: {
  id: string; brand: string; hex?: string | null; bg: Bg; setBg: (b: Bg) => void; brandLabel: string; tools?: ReactNode
  className?: string; data?: Record<`data-${string}`, string | number | undefined>; foot?: ReactNode; children: ReactNode
}) {
  const t = useT()
  return (
    <div className="lgx-stage overflow-hidden rounded-2xl border bg-card" style={{ "--brand": brand } as React.CSSProperties} onPointerMove={tilt} onPointerLeave={untilt}>
      <Canvas bg={bg} className={cn("aspect-square min-h-0 sm:min-h-0", className)} tools={tools} {...data}>
        <span className="lgx-glow" aria-hidden="true" />
        <span className="lgx-tilt"><span className="lgx-float">{children}</span></span>
        {hex && (
          <button type="button" onClick={() => copyText(hex, `${t("Copied", "Đã chép")} ${hex}`, t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-hex", id])}
            aria-label={`${t("Copy the brand colour", "Chép màu thương hiệu")} ${hex}`}
            className="absolute top-3 left-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-[rgb(20_20_24/.72)] px-2.5 font-mono text-[11.5px] text-white backdrop-blur-md transition-transform outline-none hover:scale-[1.04] focus-visible:ring-3 focus-visible:ring-ring/50">
            <i className="size-3 rounded-full shadow-[inset_0_0_0_1px_rgb(255_255_255/.3)]" style={{ background: hex }} />{hex}
          </button>
        )}
      </Canvas>
      <div className="flex items-center justify-between gap-2 border-t px-3 py-2.5">
        <span className="font-mono text-[11px] text-muted-foreground">{t("Background", "Nền")}</span>
        <BgDots value={bg} onChange={setBg} brand={brand} brandLabel={brandLabel} />
      </div>
      {foot}
    </div>
  )
}

/** The panel at the end: how it is used, and the note on whose it is. */
export function AboutPanel({ title, use, note }: { title: string; use: ReactNode; note: ReactNode }) {
  return (
    <Panel className="lgx-reveal" title={title}>
      <p className="text-[13.5px] leading-relaxed text-muted-foreground">{use}</p>
      <p className="mt-3 text-[12.5px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a:hover]:text-foreground">{note}</p>
    </Panel>
  )
}

/** The usual About line: where it can be used, and the command that adds it. */
export const useLine = (t: ReturnType<typeof useT>, add: string) =>
  t(`Use it in React, Vue, Svelte, plain HTML or a native app through the npm package, the CLI or the CDN: ${RUN.npm} vnlogos add ${add}.`,
    `Dùng trong React, Vue, Svelte, HTML thuần hay app native qua gói npm, CLI hoặc CDN: ${RUN.npm} vnlogos add ${add}.`)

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

/** "← Vietnamese brands / Coffee & tea": back to where the logo is listed, then its group. */
export function BackRow({ links }: { links: [string, string][] }) {
  const link = "inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
  return (
    <nav className="flex flex-wrap items-center gap-1" aria-label={links[0][0]}>
      {links.map(([label, to], i) => (
        <span key={i} className="contents">
          {i > 0 && <span className="text-muted-foreground/60" aria-hidden="true">/</span>}
          <SiteLink to={to} className={cn(link, i === 0 && "group/back -ml-2")}>
            {i === 0 && <ArrowLeftIcon className="size-3.5 transition-transform group-hover/back:-translate-x-0.5" aria-hidden="true" />}{label}
          </SiteLink>
        </span>
      ))}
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

/** The colour a tile glows in on hover. */
export const glow = (entry: Entry) => entry.kind === "bank" ? entry.e.color : entry.kind === "brand" ? (entry.e.background.toLowerCase() === "#ffffff" ? entry.e.foreground : entry.e.background)
  : entry.kind === "tech" ? entry.e.hex ?? "var(--gold)" : entry.kind === "dish" ? entry.e.background : "var(--gold)"

/** The files to take away, as small download buttons, and `extra` (one made in the browser). */
export function FileRow({ id, files, extra }: { id: string; files: { label: string; src: string }[]; extra?: ReactNode }) {
  const t = useT()
  return (
    <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t pt-3.5">
      <span className="mr-1 font-mono text-[11px] text-muted-foreground">{t("Files", "File")}</span>
      {files.map((d) => (
        <a key={d.src} href={fileHref(d.src)} download={d.src.split("/").pop()} onClick={(e) => { downloadClick(e, d.src.split("/").pop()!); count("download", id) }}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border bg-background px-2.5 text-[12.5px] transition-colors hover:bg-accent hover:text-foreground">
          <DownloadIcon className="size-3.5" aria-hidden="true" />{d.label}
        </a>
      ))}
      {extra}
    </div>
  )
}

/** A small tile for a logo nearby: its art and name, in its colour on hover. */
export function NearTile({ entry, i }: { entry: Entry; i: number }) {
  return (
    <SiteLink to={entryHref(entry)} title={entry.e.name}
      className="lgx-card group flex flex-col items-center gap-2 overflow-hidden rounded-xl border bg-card pb-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      style={{ "--b": glow(entry), "--i": i } as React.CSSProperties}>
      <span className="lc-stage !h-[84px] [&_.lc-plate]:h-12 [&_.lc-sq]:size-12 [&_.lc-sq]:rounded-xl"><LogoArt entry={entry} /></span>
      <span className="line-clamp-1 px-2 text-center text-[11.5px] font-medium">{entry.e.name}</span>
    </SiteLink>
  )
}

/** A heading and a row of tiles for the logos around this one. */
export function Near({ title, more, to, list }: { title: string; more: string; to: string; list: Entry[] }) {
  if (!list.length) return null
  return (
    <section className="lgx-reveal">
      <NearHead title={title} more={more} to={to} />
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8">{list.map((x, i) => <NearTile key={`${x.kind}:${x.e.id}`} entry={x} i={i} />)}</div>
    </section>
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
