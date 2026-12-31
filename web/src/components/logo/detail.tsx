// Every logo and icon page (/logo/<id>/ for brands, banks and dishes, /tech/<id>/, /flags/<code>/, /icons/<id>/)
// in one layout, set in the same 1104px column as the home page (`lgp` on <main>: styles.css brings
// the header and footer in to it). DetailShell puts a breadcrumb, the name and a line about the file
// on top, then two columns: on the left the preview (Stage: a white card on a tray, the art on a
// faint construction grid, with the switches for variant, ground and colour), kept in view while
// the right column scrolls; on the right the trays (`side`: Information, How to use, the downloads,
// the SVG source). `children` run under both: the logos around it and the note at the end. The face
// of the Ngọc Lũ drum rises behind the right column, beside the name.
// The pieces are here too: trays with a white cap (Panel), info rows, the variant switch, PNG at
// fixed sizes, the files to take away and the small tiles for the logos nearby.
import { useState, type ReactNode } from "react"
import { ArrowUpRightIcon, BadgeCheckIcon, CheckIcon, ChevronDownIcon, CopyIcon, DownloadIcon, InfoIcon } from "lucide-react"
import { drumFace } from "@/components/home/drum-face"
import { CopyDrop, type DropArt } from "@/components/logo/copy-drop"
import { CAP, DOTTED, DROP_MS, FOCUS, INK_BUTTON, TRAY_BUTTON, TRAY_CHIP, TRAY_SIDE, useCopied } from "@/components/logo/controls"
import { BgDots, Canvas, Seg, siteLabel, type Bg } from "@/components/logo/parts"
import { TERM_ACTION, Terminal } from "@/components/logo/terminal"
import { RUN } from "@/components/site/code"
import { LogoArt, entryHref, entryName, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { count, downloadClick, fileHref } from "@/lib/actions"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export { HowToUse, type UsePane } from "@/components/logo/how-to-use"

/** The drum face, drawn once for every page. Its gradient gets its own id: the home page draws the face too. */
const DRUM = drumFace().replace(/hm-sun/g, "lgd-sun")

/**
 * Mặt trống Ngọc Lũ rising behind the trays, beside the name: its upper half stands on the top edge
 * of the right column like a sun on the horizon, turning slowly anticlockwise as it does on the
 * bronze, with three thin rings beating outward every few seconds (logo.css, .lgd). `low` is for a
 * page whose name has no line of chips under it, so less room. It takes no clicks and stands still
 * under reduced motion.
 */
function DrumRise({ low }: { low?: boolean }) {
  return (
    <div className={cn("lgd print:hidden", low && "is-low")} aria-hidden="true">
      <span><svg viewBox="-300 -300 600 600" focusable="false" dangerouslySetInnerHTML={{ __html: DRUM }} /></span>
      <i /><i /><i />
    </div>
  )
}

/**
 * The page: the breadcrumb, the name, its official `website` and what
 * `meta` says about it, the lede; then the preview on the left, kept in view on a wide screen, and `side` on the right;
 * `children` under both. The drum rises from the row's top edge.
 */
export function DetailShell({ back, title, titleLang, meta, website, actions, desc, stage, side, children }: {
  back: [string, string][]; title: string; titleLang?: string; meta?: ReactNode; website?: string | null; actions?: ReactNode
  desc: string; stage: ReactNode; side?: ReactNode; children: ReactNode
}) {
  return (
    <main id="main" className="lgp relative overflow-x-clip">
      {/* The column: 1104px, as on the home page. Text is medium by default, as the design sets it. */}
      <div className="relative mx-auto w-full max-w-[1152px] px-4 max-[359px]:px-3 sm:px-6 pt-[34px] pb-14 font-medium md:pb-[72px]">
        <header className="lgx-rise relative z-[1]">
          <BackRow links={back} />
          <div className="mt-2.5 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <h1 lang={titleLang} className="min-w-0 text-[clamp(30px,3.6vw,40px)] leading-[1.15] font-bold tracking-[-0.025em] text-balance">{title}</h1>
            {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
          </div>
          {(meta || website) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {website && <WebsiteChip url={website} />}
              {meta}
            </div>
          )}
          <p className="mt-2.5 max-w-[62ch] text-base lg:max-w-[600px] leading-[25px] text-pretty text-muted-foreground">{desc}</p>
        </header>
        {/* Two columns that share the row 1.45 to 1 from a base of 480 and 340px, and stack when the
            row is narrower than both (836px). A container, so the preview knows which it is. */}
        <div className="@container relative mt-7 flex flex-wrap items-start gap-4">
          <DrumRise low={!meta && !website} />
          {/* The preview, kept in view while the trays beside it scroll. */}
          <div className="lgx-rise min-w-0 flex-[1.45_1_480px] @min-[836px]:sticky @min-[836px]:top-20">{stage}</div>
          {side && <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3">{side}</div>}
        </div>
        <div className="flex min-w-0 flex-col">{children}</div>
      </div>
    </main>
  )
}

/** Small mono text and a chip, for the line under the name. */
export const MetaId = ({ children }: { children: ReactNode }) => <span className="font-mono text-[13px] text-muted-foreground">{children}</span>
export function MetaChip({ to, children }: { to: string; children: ReactNode }) {
  return <SiteLink to={to} className={cn("inline-flex h-8 items-center rounded-full bg-muted px-3 text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground", FOCUS)}>{children}</SiteLink>
}

/**
 * The official website, first under the name, with a solid check badge before it. The badge speaks
 * for the address only: a brand that proved it owns its page has VerifiedMark beside this.
 */
function WebsiteChip({ url }: { url: string }) {
  const t = useT()
  const label = t("Official website", "Trang chủ chính thức")
  return (
    <a href={url} rel="noopener" target="_blank" title={label}
      className={cn("group/site inline-flex h-9 max-w-full items-center gap-1.5 rounded-full bg-muted pr-3 pl-2 text-[13px] font-semibold text-foreground transition-colors hover:bg-accent", FOCUS)}>
      <BadgeCheckIcon className="size-[18px] flex-none [&>path:first-child]:fill-current [&>path:last-child]:stroke-muted" role="img" aria-label={label} />
      <span className="truncate">{siteLabel(url)}</span>
      <ArrowUpRightIcon className="size-3.5 flex-none text-muted-foreground transition-transform group-hover/site:translate-x-0.5 group-hover/site:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
    </a>
  )
}

// The construction grid behind the art: a 24-unit grid, the diagonals, the tile's rounded square
// and two circles, as on a logo's drawing sheet. One grey for every ground. A bank's wordmark brings
// a frame of its own shape (ClearSpace), and logo.css hides the square's lines under it.
const GRID = Array.from({ length: 17 }, (_, i) => 8 + i * 24).map((x) => `M${x} 0V400M0 ${x}H400`).join("")
function Guide() {
  return (
    <svg className="lgs-guide" viewBox="0 0 400 400" fill="none" stroke="rgb(128 128 128 / .3)" aria-hidden="true" focusable="false">
      <path d={GRID} strokeWidth=".7" opacity=".6" />
      <path d="M0 0l400 400M400 0L0 400" />
      <g className="lgs-square">
        <rect x="56" y="56" width="288" height="288" rx="58" />
        <circle cx="200" cy="200" r="144" />
        <circle cx="200" cy="200" r="72" />
      </g>
    </svg>
  )
}

/** A wordmark on the stage, in a box of its own proportions (`ratio`, width over height): a rounded frame the same distance away on every side, and the lines its edges sit on. */
export function ClearSpace({ ratio, children }: { ratio: number; children: ReactNode }) {
  return (
    <div className="lgs-clear" style={{ "--r": ratio } as React.CSSProperties}>
      <i aria-hidden="true" /><i aria-hidden="true" />
      {children}
    </div>
  )
}

/**
 * The preview: a tray holding a white card with the art on the construction grid. On the card,
 * top left the switch between variants (`switcher`), top right a pill with the file's size
 * (`note`). Under the card the four grounds and, beside them, `aside` (the colour switch, an icon's
 * size). `foot` adds rows under that (the cut-out's choices, an icon's Customise panel).
 * `low` moves the size pill to the bottom on a phone, where a long switch needs the whole top.
 */
export function Stage({ brand, bg, setBg, brandLabel, brandShort, tools, className, data, foot, switcher, note, aside, low, children }: {
  brand: string; bg: Bg; setBg: (b: Bg) => void; brandLabel: string; brandShort?: string; tools?: ReactNode
  className?: string; data?: Record<`data-${string}`, string | number | undefined>; foot?: ReactNode
  switcher?: ReactNode; note?: ReactNode; aside?: ReactNode; low?: boolean; children: ReactNode
}) {
  const t = useT()
  const pill = "flex h-[42px] items-center rounded-full bg-card px-[15px] font-mono text-[12.5px] font-medium whitespace-nowrap text-muted-foreground shadow-[0_0_0_1px_var(--input)] pointer-coarse:h-12"
  return (
    <section aria-label={t("Preview", "Xem trước")} className="flex flex-col rounded-[2rem] bg-muted p-2" style={{ "--brand": brand } as React.CSSProperties}>
      {/* Beside the trays the card is as tall as the window allows, up to the design's 633px, so the tray stays in view whole. */}
      <Canvas bg={bg} className={cn("lgs-card @min-[836px]:min-h-[clamp(440px,calc(100dvh-14rem),633px)]", className)} {...data}>
        <div className="lgs-plot"><Guide />{children}</div>
        {switcher && <div className="absolute top-3 left-3 z-[2] max-w-[calc(100%-1.5rem)]">{switcher}</div>}
        {(note || tools) && (
          <div className={cn("absolute right-3 z-[2] flex items-center gap-1.5", low ? "max-sm:bottom-3 sm:top-3" : "top-3")}>
            {note && <p className={pill}>{note}</p>}
            {tools}
          </div>
        )}
      </Canvas>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1.5 pt-2.5 pb-1">
        <BgDots value={bg} onChange={setBg} brand={brand} brandLabel={brandLabel} brandShort={brandShort} />
        {aside}
      </div>
      {foot}
    </section>
  )
}

/** A row under the stage's grounds: a label and what it sets (the cut-out's choices, an icon's size). */
export function StageRow({ label, children }: { label?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-1.5 pt-1.5 pb-1 text-sm font-semibold">
      {label && <span className="pl-[13px] text-muted-foreground">{label}</span>}
      {children}
    </div>
  )
}

/** The note at the end: how it is used, and whose it is. */
export function AboutPanel({ title, use, note }: { title: string; use: ReactNode; note: ReactNode }) {
  return (
    <section className="mt-10 max-w-[628px] px-1 text-[13px] leading-5 text-pretty text-muted-foreground">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <p className="mt-1.5">{use}</p>
      <p className="mt-2 [&_a]:font-semibold [&_a]:text-foreground [&_a]:underline [&_a]:decoration-dotted [&_a]:underline-offset-4 [&_a:hover]:decoration-solid">{note}</p>
    </section>
  )
}

/** The usual About line: where it can be used, and the command that adds it. */
export const useLine = (t: ReturnType<typeof useT>, add: string) =>
  t(`Use it in React, Vue, Svelte, plain HTML or a native app through the npm package, the CLI or the CDN: ${RUN.npm} vnlogos add ${add}.`,
    `Dùng trong React, Vue, Svelte, HTML thuần hay app native qua gói npm, CLI hoặc CDN: ${RUN.npm} vnlogos add ${add}.`)

/** A tray; with a `title`, under a white cap that carries it (and `icon`, `aside`). */
export function Panel({ title, icon, aside, children, className, pad = true }: { title?: ReactNode; icon?: ReactNode; aside?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={cn("rounded-[26px] bg-muted", className)}>
      {title && (
        <div className={cn(CAP, "flex min-h-11 items-center justify-between gap-3 px-[15px] py-[11px]")}>
          <h2 className="flex items-center gap-[9px] text-[15px] leading-[22px] font-semibold [&_svg]:size-[17px] [&_svg]:flex-none">{icon}{title}</h2>
          {aside}
        </div>
      )}
      <div className={cn(pad && "px-5 pt-3 pb-4")}>{children}</div>
    </section>
  )
}

/** Label and value rows inside a tray. */
export function Rows({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <dl className="px-5 pt-[7px] pb-[9px]">
      {rows.map(([k, v], i) => (
        <div key={i} className="flex min-h-9 items-center justify-between gap-4 py-[3px] text-sm leading-5">
          <dt className="flex-none text-muted-foreground">{k}</dt>
          <dd className="flex min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-1 text-right font-semibold [overflow-wrap:anywhere]">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Information: closed to its cap, so the code and the files stand beside the logo; a click opens the rows. */
export function InfoPanel({ rows }: { rows: [ReactNode, ReactNode][] }) {
  const t = useT()
  return (
    <details className="lgi rounded-[26px] bg-muted">
      <summary className={cn(CAP, "mb-[5px] flex min-h-11 cursor-pointer list-none items-center gap-[9px] px-[15px] py-[11px] transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden", FOCUS)}>
        <InfoIcon className="size-[17px] flex-none" aria-hidden="true" />
        <h2 className="text-[15px] leading-[22px] font-semibold">{t("Information", "Thông tin")}</h2>
        <ChevronDownIcon className="lgi-turn ml-auto size-[17px] flex-none text-muted-foreground" aria-hidden="true" />
      </summary>
      <Rows rows={rows} />
    </details>
  )
}

/** "Vietnamese brands / Coffee & tea": where the logo is listed, then its group. */
export function BackRow({ links }: { links: [string, string][] }) {
  return (
    <nav className="flex flex-wrap gap-x-2 text-sm leading-[18px] font-semibold text-muted-foreground" aria-label={links[0][0]}>
      {links.map(([label, to], i) => (
        <span key={i} className="contents">
          {i > 0 && <span aria-hidden="true">/</span>}
          {/* One line of text, as drawn; the link takes touches 9px above and below it. */}
          <SiteLink to={to} className={cn("relative rounded-sm transition-colors after:absolute after:inset-x-0 after:-inset-y-[9px] hover:text-foreground", FOCUS)}>{label}</SiteLink>
        </span>
      ))}
    </nav>
  )
}

export type Variant<TKey extends string> = { key: TKey; label: string }
/** A pill switch on the stage card: the variants by name, one pressed. */
export function VariantPicker<TKey extends string>({ label, variants, value, onChange }: { label: string; variants: Variant<TKey>[]; value: TKey; onChange: (k: TKey) => void }) {
  return (
    <div role="group" aria-label={label} className="flex max-w-full gap-0.5 overflow-x-auto rounded-full bg-card p-1 text-[13.5px] shadow-[0_0_0_1px_var(--input)] [scrollbar-width:none]">
      {variants.map((v) => (
        <button
          key={v.key} type="button" aria-pressed={v.key === value} onClick={() => onChange(v.key)}
          className={cn("h-[34px] flex-none rounded-full px-3.5 font-semibold whitespace-nowrap text-muted-foreground pointer-coarse:h-10 transition-[background-color,color,scale] hover:text-foreground active:scale-[.97] aria-pressed:bg-well aria-pressed:text-foreground motion-reduce:transition-none motion-reduce:active:scale-100", FOCUS)}
        >
          {v.label}
        </button>
      ))}
    </div>
  )
}

/** The SVG on show, for the tray of files: its text, how to copy it, and `onDownload` where the file is made in the browser. */
export type SvgFile = { src: string; name?: string; text: string | null; onCopy: () => Promise<boolean>; onDownload?: (e: React.MouseEvent) => void }
/**
 * The files, in one tray: a PNG at a fixed size (made in the browser from the best file there is),
 * the SVG and its source in a terminal window, then `files`, the ones the two buttons don't give,
 * and `extra` (one made in the browser). `variant` names what is saved when it is not the default
 * (Round, Transparent); `art` is the logo that drops into its tray when the SVG is copied; `noSvg` leaves the SVG's button out, for a cut-out that is a PNG only.
 */
export const PNG_SIZES = [32, 64, 128, 256, 512] as const
export function FilesTray({ id, art, onSave, variant, svg, noSvg, files = [], extra }: {
  id: string; art: DropArt; onSave: (size: number) => void; variant?: ReactNode; svg?: SvgFile | null; noSvg?: boolean; files?: { label: string; src: string }[]; extra?: ReactNode
}) {
  const t = useT()
  const [px, setPx] = useState<number>(512)
  const [copied, mark] = useCopied(DROP_MS)
  const name = svg ? svg.name ?? svg.src.split("/").pop()! : ""
  const save = (e: React.MouseEvent) => { if (!svg) return; if (svg.onDownload) svg.onDownload(e); else { downloadClick(e, name); count("download", id) } }
  const png = t(`Download a ${px} px PNG`, `Tải PNG ${px} px`)
  const more = files.filter((f) => f.src !== svg?.src)
  return (
    <section aria-label={t("Download", "Tải về")} className="@container rounded-[26px] bg-muted p-2">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 pr-1 pb-2 pl-3 text-sm font-semibold">
        <span className="text-muted-foreground">{t("PNG size", "Cỡ PNG")}{variant && <span className="text-foreground"> · {variant}</span>}</span>
        <Seg bare mono label={t("PNG size", "Cỡ PNG")} options={PNG_SIZES.map((n) => [n, String(n)])} value={px} onChange={setPx} />
      </div>
      <div className="flex flex-wrap gap-2">
        {/* On a narrow tray the two say only what they save, so they stay on one row in every language. */}
        <button type="button" onClick={() => onSave(px)} aria-label={png} className={cn(INK_BUTTON, "h-11 min-w-fit flex-[1.5_1_110px]")}>
          <DownloadIcon aria-hidden="true" /><span className="@max-[410px]:hidden">{png}</span><span className="@min-[410px]:hidden">PNG {px} px</span>
        </button>
        {svg && !noSvg && (
          <a className={cn(TRAY_BUTTON, TRAY_SIDE, "h-11")} href={fileHref(svg.src)} download={name} onClick={save} aria-label={t("Download SVG", "Tải SVG")}>
            <DownloadIcon aria-hidden="true" /><span className="@max-[410px]:hidden">{t("Download SVG", "Tải SVG")}</span><span className="@min-[410px]:hidden">SVG</span>
          </a>
        )}
      </div>
      {svg && (
        <Terminal title={name} bare wrap kind="markup" code={svg.text ?? "…"} className="mx-0 mb-0 h-[158px] flex-none text-[11.5px]" drop={<CopyDrop on={copied} art={art} />}
          side={
            <button type="button" className={TERM_ACTION} onClick={() => { void svg.onCopy().then((ok) => { if (ok) mark() }) }}>
              {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
              <span>{copied ? t("Copied", "Đã chép") : t("Copy SVG", "Chép SVG")}</span>
            </button>
          } />
      )}
      {(more.length > 0 || extra) && <FileRow id={id} files={more} extra={extra} />}
    </section>
  )
}

/** The colour a tile glows in on hover. */
export const glow = (entry: Entry) => entry.kind === "bank" ? entry.e.color : entry.kind === "brand" ? (entry.e.background.toLowerCase() === "#ffffff" ? entry.e.foreground : entry.e.background)
  : entry.kind === "tech" ? entry.e.hex ?? "var(--gold)" : entry.kind === "dish" ? entry.e.background : "var(--gold)"

/** The files to take away, as small white chips on the tray, and `extra` (one made in the browser). */
function FileRow({ id, files, extra }: { id: string; files: { label: string; src: string }[]; extra?: ReactNode }) {
  const t = useT()
  return (
    <div className="flex flex-wrap items-center gap-1.5 pt-2.5 pr-1 pb-1 pl-3">
      <span className="mr-1.5 text-sm font-semibold text-muted-foreground">{t("Files", "File")}</span>
      {files.map((d) => (
        <a key={d.src} href={fileHref(d.src)} download={d.src.split("/").pop()} onClick={(e) => { downloadClick(e, d.src.split("/").pop()!); count("download", id) }} className={TRAY_CHIP}>
          <DownloadIcon aria-hidden="true" />{d.label}
        </a>
      ))}
      {extra}
    </div>
  )
}

/** A small tile for a logo nearby: its art and name on a tray, grey until the pointer is on it. */
export function NearTile({ entry }: { entry: Entry; i?: number }) {
  const name = entryName(useLang(), entry)
  return (
    <SiteLink to={entryHref(entry)} title={name}
      className={cn("lgn group flex flex-col items-center gap-3 rounded-[22px] bg-muted px-2 pt-[22px] pb-4 text-center transition-[scale] active:scale-[.97] motion-reduce:transition-none motion-reduce:active:scale-100", FOCUS)}>
      <span className="lgn-art"><LogoArt entry={entry} /></span>
      <span className="line-clamp-2 text-[13px] leading-[18px] font-semibold">{name}</span>
    </SiteLink>
  )
}

/** A heading and a row of tiles for the logos around this one. */
export function Near({ title, more, to, list }: { title: string; more: string; to: string; list: Entry[] }) {
  if (!list.length) return null
  return (
    <section className="pt-14 md:pt-[72px]">
      <NearHead title={title} more={more} to={to} />
      {/* A row's worth of tiles fills the row; only a few keep their size, so two tiles are not two slabs. */}
      <div className={cn("grid gap-2.5", list.length >= 6
        ? "grid-cols-[repeat(auto-fit,minmax(min(126px,100%),1fr))]"
        : "grid-cols-[repeat(auto-fill,minmax(min(126px,100%),1fr))]")}>
        {list.map((x, i) => <NearTile key={`${x.kind}:${x.e.id}`} entry={x} i={i} />)}
      </div>
    </section>
  )
}

/** A heading over a row of tiles, with a link to see them all. */
export function NearHead({ title, more, to }: { title: string; more: string; to: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <h2 className="text-2xl leading-[1.2] font-bold tracking-[-0.5px]">{title}</h2>
      <SiteLink to={to} className={cn(DOTTED, "text-sm font-semibold text-muted-foreground hover:text-foreground")}>{more}</SiteLink>
    </div>
  )
}
