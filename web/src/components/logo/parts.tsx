// Pieces shared by the logo, dish and line icon pages: the page head, the preview ("viewer") with
// its switches, the facts list, the side call to action, the "Use the X logo" block with its SVG
// source panel and downloads, and the related logos.
import { useEffect, useState, type ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CopyIcon, DownloadIcon, LinkIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { CodeTabs, PmRun, paint, type Pane } from "@/components/site/code"
import { DrumMark } from "@/components/site/drum"
import { LogoGrid } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { CDN, REPO } from "@/lib/data"
import { copyText, count, fileText, saveFile, type Action } from "@/lib/actions"
import { cutFile, svgPng, type CutFile, type CutOptions } from "@/lib/cutout"
import { href, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const FRAME = "mx-auto max-w-[1180px] border-x"
/** A section under a rule, like the old ".cross.sec". */
export const SEC = "border-t px-4 py-12 sm:px-8 md:py-16"

// ---- Page head
export function PageHead({ back, crumbs, title, titleLang, desc, website, mark }: {
  back: string; crumbs: [string, string][]; title: string; titleLang?: string; desc: string; website?: string
  /** Beside the website pill: the verified mark of an official brand page (components/logo/verified.tsx). */
  mark?: ReactNode
}) {
  const t = useT()
  const last = crumbs.length - 1
  return (
    <div className="px-4 pt-8 pb-6 sm:px-8">
      <Breadcrumb aria-label={t("Breadcrumb", "Đường dẫn")}>
        <BreadcrumbList className="gap-2.5 text-[13px]">
          <BreadcrumbItem>
            <Button variant="outline" size="sm" asChild>
              <SiteLink to={back}><ArrowLeftIcon />{t("Back", "Quay lại")}</SiteLink>
            </Button>
          </BreadcrumbItem>
          {crumbs.map(([label, to], i) => (
            <span key={i} className="contents">
              {i > 0 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
              <BreadcrumbItem>
                {i === last ? <BreadcrumbPage className="font-medium">{label}</BreadcrumbPage>
                  : <BreadcrumbLink asChild><SiteLink to={to}>{label}</SiteLink></BreadcrumbLink>}
              </BreadcrumbItem>
            </span>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <h1 lang={titleLang} className="mt-6 mb-3 text-[clamp(34px,4.4vw,50px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">{title}</h1>
      {(website || mark) && (
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[13.5px]">
          {website && <SiteBadge url={website} />}
          {mark}
        </div>
      )}
      <p className="max-w-[38em] text-[15.5px] text-muted-foreground">{desc}</p>
    </div>
  )
}

/** "https://www.grab.com/vn/" → "grab.com/vn": what the official-site link shows. */
export const siteLabel = (url: string) => {
  const u = new URL(url)
  return (u.host.replace(/^www\./, "") + u.pathname).replace(/\/+$/, "")
}

/** Con dấu son: the red seal a Vietnamese paper gets when it is official, with a tick inside. */
function Seal() {
  return (
    <svg viewBox="0 0 24 24" className="lg-seal size-[22px] shrink-0" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11.2" fill="var(--vermilion)" />
      <circle cx="12" cy="12" r="8.7" fill="none" stroke="#ffffff" strokeWidth="0.9" opacity=".75" />
      <path d="M7.7 12.4l2.9 2.8 5.7-6" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** The brand's official homepage under the title, under a red seal: we confirmed the link by hand. */
function SiteBadge({ url }: { url: string }) {
  const t = useT()
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a href={url} rel="noopener" target="_blank"
          className="lg-official group inline-flex items-center gap-2 rounded-full border bg-card py-[3px] pr-3 pl-[3px] font-medium text-foreground transition-colors outline-none hover:border-vermilion/50 focus-visible:ring-3 focus-visible:ring-ring/50">
          <Seal />
          <span className="sr-only">{t("Official website:", "Website chính thức:")} </span>{siteLabel(url)}
          <ArrowUpRightIcon className="size-[13px] text-muted-foreground transition-transform group-hover:translate-x-px group-hover:-translate-y-px" aria-hidden="true" />
        </a>
      </TooltipTrigger>
      <TooltipContent>{t("Official website, checked by vnlogos", "Website chính thức, vnlogos đã kiểm tra")}</TooltipContent>
    </Tooltip>
  )
}

// ---- The show area: viewer on the left, facts and the call to action on the right.
export function Show({ brand, children, side }: { brand: string; children: ReactNode; side: ReactNode }) {
  const t = useT()
  return (
    <section aria-label={t("Preview and details", "Xem trước và thông tin")} style={{ "--brand": brand } as React.CSSProperties}
      className="grid gap-3.5 px-4 pb-10 sm:px-8 sm:pb-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <div className="flex flex-col overflow-hidden rounded-2xl border bg-card">{children}</div>
      <div className="flex flex-col gap-3">{side}</div>
    </section>
  )
}

export type Bg = "light" | "dark" | "grid" | "brand"

/** The preview stage. `data-bg` paints it (logo.css). */
export function Canvas({ bg, className, children, tools, ...rest }: { bg: Bg; className?: string; children: ReactNode; tools?: ReactNode } & Record<`data-${string}`, string | number | undefined>) {
  return (
    <div className={cn("lg-canvas relative grid min-h-[260px] flex-1 place-items-center p-7 sm:min-h-[340px] sm:p-10", className)} data-bg={bg} {...rest}>
      {children}
      {tools && <div className="absolute top-3 right-3 flex gap-1.5">{tools}</div>}
    </div>
  )
}

/** A small icon button with a tooltip, for panel heads; `dark` is the glassy one on the canvas corner. */
export function IconAction({ label, onClick, href: url, download, children, className, dark }: {
  label: string; onClick?: (e: React.MouseEvent) => void; href?: string; download?: string; children: ReactNode; className?: string; dark?: boolean
}) {
  const glass = cn("inline-grid size-9 place-items-center rounded-[9px] border border-white/10 bg-[rgb(20_20_24/.72)] text-white backdrop-blur-md transition-[background,transform] outline-none hover:bg-[rgb(20_20_24/.9)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.93] [&_svg]:size-[17px]", className)
  const ghost = cn("text-muted-foreground hover:text-foreground", className)
  const el = dark
    ? url ? <a className={glass} href={url} download={download ?? ""} aria-label={label} onClick={onClick}>{children}</a>
      : <button type="button" className={glass} aria-label={label} onClick={onClick}>{children}</button>
    : url ? <Button variant="ghost" size="icon-sm" className={ghost} asChild><a href={url} download={download ?? ""} aria-label={label} onClick={onClick}>{children}</a></Button>
      : <Button variant="ghost" size="icon-sm" className={ghost} aria-label={label} onClick={onClick}>{children}</Button>
  return (
    <Tooltip>
      <TooltipTrigger asChild>{el}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Copies an SVG (a promise, so Safari keeps the click) and says which. */
export function copySvg(t: ReturnType<typeof useT>, name: string, text: Promise<string>, id: string) {
  return copyText(text, t(`Copied the ${name} SVG`, `Đã chép SVG ${name}`), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-svg", id])
}

/** The canvas corner: Copy SVG (when there is one), copy the CDN link, download. */
export function CanvasTools({ name, id, svg, cdnFile, download, downloadName, onDownload }: {
  name: string; id: string; svg: (() => Promise<string>) | null; cdnFile: string; download: string; downloadName?: string; onDownload?: (e: React.MouseEvent) => void
}) {
  const t = useT()
  return (
    <>
      {svg && <IconAction dark label={t("Copy SVG", "Chép SVG")} onClick={() => copySvg(t, name, svg(), id)}><CopyIcon /></IconAction>}
      <IconAction dark label={t("Copy CDN link", "Chép link CDN")}
        onClick={() => copyText(`${CDN}/logos/${cdnFile}`, t("Copied the CDN link", "Đã chép link CDN"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-url", id])}>
        <LinkIcon />
      </IconAction>
      <IconAction dark label={t("Download", "Tải về")} href={download} download={downloadName}
        onClick={(e) => { onDownload ? onDownload(e) : count("download", id) }}>
        <DownloadIcon />
      </IconAction>
    </>
  )
}

/** A row of pressed/unpressed buttons (aria-pressed), like the old ".seg". */
export function Seg<TKey extends string | number>({ label, options, value, onChange, mono }: {
  label: string; options: [TKey, ReactNode][]; value: TKey; onChange: (k: TKey) => void; mono?: boolean
}) {
  if (!options.length) return <span />
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-[10px] border bg-background/40 p-[3px]">
      {options.map(([k, text]) => (
        <Toggle key={k} size="sm" pressed={k === value} onPressedChange={() => onChange(k)}
          className={cn("h-7 rounded-[7px] px-3 text-[12.5px] text-muted-foreground hover:bg-transparent hover:text-foreground data-[state=on]:bg-foreground data-[state=on]:text-background", mono && "font-mono tabular-nums")}>
          {text}
        </Toggle>
      ))}
    </div>
  )
}

/** The four background dots. */
export function BgDots({ value, onChange, brandLabel, brand }: { value: Bg; onChange: (b: Bg) => void; brandLabel: string; brand: string }) {
  const t = useT()
  const dots: [Bg, string, React.CSSProperties?][] = [
    ["light", t("White background", "Nền trắng")],
    ["dark", t("Black background", "Nền đen")],
    ["grid", t("Checkered background", "Nền ô caro")],
    ["brand", brandLabel, { background: brand }],
  ]
  return (
    <div role="group" aria-label={t("Background", "Nền")} className="flex gap-1.5">
      {dots.map(([k, label, style]) => (
        <Tooltip key={k}>
          <TooltipTrigger asChild>
            <button type="button" aria-pressed={value === k} aria-label={label} onClick={() => onChange(k)} style={style}
              className="lg-dot size-[26px] rounded-[7px] border border-input transition-[transform,box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90 aria-pressed:shadow-[0_0_0_2px_var(--card),0_0_0_4px_var(--muted-foreground)]" data-bg={k} />
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

export function ViewerFoot({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-2.5 border-t p-2.5">{children}</div>
}

// ---- Facts
export type Fact = [ReactNode, ReactNode]
export function Facts({ facts }: { facts: Fact[] }) {
  return (
    <dl className="divide-y rounded-2xl border bg-card">
      {facts.map(([k, v], i) => (
        <div key={i} className="flex min-h-[50px] items-center justify-between gap-3 px-4 py-3 text-[13.5px]">
          <dt className="flex-none text-muted-foreground">{k}</dt>
          <dd className="flex flex-wrap justify-end gap-1.5 text-right">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A small mono tag; with `to`, a link inside the site. */
export function Mini({ children, to, lang }: { children: ReactNode; to?: string; lang?: string }) {
  const cls = "h-auto rounded-md bg-secondary px-[7px] py-[5px] font-mono text-[11.5px] leading-none font-normal text-secondary-foreground"
  if (to) return <Badge variant="outline" className={cn(cls, "hover:border-muted-foreground hover:text-foreground")} asChild><SiteLink to={to}>{children}</SiteLink></Badge>
  return <Badge variant="outline" className={cls} lang={lang}>{children}</Badge>
}

/** A colour that copies its hex. */
export function Swatch({ label, hex, id }: { label: string; hex: string; id: string }) {
  const t = useT()
  return (
    <Button variant="outline" size="sm" className="h-[30px] gap-[7px] pr-2 pl-[5px] font-mono text-xs font-normal"
      aria-label={`${t("Copy", "Chép")} ${label} ${hex}`}
      onClick={() => copyText(hex, `${t("Copied", "Đã chép")} ${hex}`, t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-hex", id])}>
      <i className="size-[18px] rounded-[4px] shadow-[inset_0_0_0_1px_rgb(255_255_255/.12)]" style={{ background: hex }} />{hex}
    </Button>
  )
}

export function SideCta({ title, text, link, to }: { title: string; text: string; link: string; to: string }) {
  const lang = useLang()
  const cls = "text-foreground underline underline-offset-3 hover:text-gold"
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-[linear-gradient(150deg,color-mix(in_srgb,var(--gold)_12%,transparent),transparent_60%),var(--card)] p-4">
      <DrumMark size={46} className="text-gold" />
      <p className="text-[13px] text-muted-foreground">
        <b className="block text-sm font-semibold text-foreground">{title}</b>
        {text} {to.includes("?") ? <a href={href(lang, to)} className={cls}>{link}</a> : <SiteLink to={to} className={cls}>{link}</SiteLink>}
      </p>
    </div>
  )
}

/** "Wrong or outdated?": opens the GitHub issue form with the logo filled in. */
export function ReportLogo({ id, name }: { id: string; name: string }) {
  const t = useT()
  const url = `${REPO}/issues/new?template=outdated.yml&logo=${encodeURIComponent(id)}&title=${encodeURIComponent(`[Outdated] ${name}`)}`
  return (
    <p className="px-1 text-[13px] text-muted-foreground">
      {t("Is this logo wrong or out of date?", "Logo này sai hoặc đã cũ?")}{" "}
      <a href={url} target="_blank" rel="noopener" className="text-foreground underline underline-offset-3 hover:text-gold">{t("Tell us", "Báo cho vnlogos")}</a>
    </p>
  )
}

// ---- "Use the X logo"
/** A site file's text, loaded in the browser (null until it arrives). `initial` is text the page already has. */
export function useFileText(src: string | null, initial?: string | null) {
  const [got, setGot] = useState<{ src: string; text: string } | null>(src && initial ? { src, text: initial } : null)
  useEffect(() => {
    if (!src || (got && got.src === src)) return
    let live = true
    fileText(`/${src}`).then((text) => live && setGot({ src, text })).catch(() => { /* keep the link */ })
    return () => { live = false }
  }, [src])
  return got && got.src === src ? got.text : null
}

// ---- Tách nền (lib/cutout.ts)
/**
 * The picture at `src` with its ground taken out, made in the browser once `on`. Null until the
 * first one is ready; while another mode is being made, the last one stays.
 */
export function useCut(src: string | null, options: CutOptions, on: boolean): CutFile | null {
  const [file, setFile] = useState<CutFile | null>(null)
  const k = `${src}|${options.mode ?? "auto"}`
  useEffect(() => {
    if (!on || !src) return
    let live = true
    cutFile(src, options).then((f) => live && setFile(f)).catch(() => { /* the tile stays */ })
    return () => { live = false }
  }, [on, k])
  return on ? file : null
}

/** Whether a colour is light enough to need a dark ground behind it. */
export const isLight = ([r, g, b]: [number, number, number]) => 0.2126 * r + 0.7152 * g + 0.0722 * b > 178

/** Saves an SVG (its text, or where it is) as a PNG on a clear ground, `size` pixels wide. */
export const savePng = (svg: { text: string } | { src: string }, name: string, size: number, id: string) =>
  svgPng(svg, size).then((b) => saveFile(b, name, ["download", id])).catch(() => { /* the SVG link is still there */ })

/** The SVG source panel: file name, copy and download, and the file with its code coloured. */
export function SvgSource({ id, src, text, onCopy, onDownload }: {
  id: string; src: string; text: string | null; onCopy: () => void; onDownload?: (e: React.MouseEvent) => void
}) {
  const t = useT()
  const file = src.split("/").pop()!
  return (
    <div className="flex min-h-[280px] min-w-0 flex-col overflow-hidden rounded-xl border bg-code md:h-0 md:min-h-full">
      <div className="flex min-h-10 flex-none items-center gap-2 border-b py-1 pr-1.5 pl-3.5">
        <span className="truncate font-mono text-xs text-muted-foreground">{file}</span>
        <span className="ml-auto inline-flex gap-0.5">
          <IconAction label={t("Copy SVG", "Chép SVG")} onClick={onCopy}><CopyIcon /></IconAction>
          <IconAction label={t("Download SVG", "Tải SVG")} href={`/${src}`} download={file} onClick={(e) => { onDownload ? onDownload(e) : count("download", id) }}><DownloadIcon /></IconAction>
        </span>
      </div>
      <pre className="lg-src min-h-0 flex-1 overflow-auto px-3.5 py-3.5 font-mono text-[11.5px] leading-[1.65] break-all whitespace-pre-wrap text-secondary-foreground">
        {text === null
          ? <code><a href={`/${src}`} className="underline underline-offset-3">{t(`Open ${file}`, `Mở ${file}`)}</a></code>
          : <code dangerouslySetInnerHTML={{ __html: paint(text) }} />}
      </pre>
    </div>
  )
}

/** A file to take away: a link to `src`, or with `save` a button that makes the file in the browser. */
export type Download = { label: string; src: string; name?: string; save?: () => void }
export function UseBlock({ cli, cliNote, panes, source, downloads, id, onDownload }: {
  cli: string; cliNote: ReactNode; panes: Pane[]; source?: ReactNode; downloads: Download[]; id: string
  /** Line icon pages: give the customised file instead. */
  onDownload?: (e: React.MouseEvent, d: Download) => void
}) {
  const t = useT()
  return (
    <>
      <div className={cn("grid items-stretch gap-3", source && "md:grid-cols-2")}>
        <div className="flex min-w-0 flex-col gap-3">
          <PmRun args={cli} foot={cliNote} />
          <CodeTabs panes={panes} className="flex min-h-[228px] flex-1 flex-col [&>pre]:flex-1 [&>pre]:whitespace-pre-wrap [&>pre]:[overflow-wrap:anywhere]" />
        </div>
        {source}
      </div>
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="mr-1.5 font-mono text-xs text-muted-foreground">{t("Download", "Tải về")}</span>
        {downloads.map((d) => d.save ? (
          <Button key={d.src} variant="outline" className="h-[34px] gap-[7px] px-3 text-[13px]" onClick={d.save}>
            <DownloadIcon className="size-[15px]" /> {d.label}
          </Button>
        ) : (
          <Button key={d.src} variant="outline" asChild className="h-[34px] gap-[7px] px-3 text-[13px]">
            <a href={`/${d.src}`} download={d.name ?? d.src.split("/").pop()} onClick={(e) => { onDownload ? onDownload(e, d) : count("download", id) }}>
              <DownloadIcon className="size-[15px]" /> {d.label}
            </a>
          </Button>
        ))}
        <SiteLink to="docs/" className="ml-auto inline-flex items-center gap-1.5 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground">
          {t("Read the docs", "Đọc tài liệu")} <ArrowRightIcon className="size-[15px]" />
        </SiteLink>
      </div>
    </>
  )
}

/** A short HTML note (with <code>) from site.mjs, kept word for word. */
export const Note = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />

export function UseSection({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className={SEC} aria-labelledby="use-title">
      <h2 id="use-title" className="text-[clamp(24px,2.6vw,30px)] font-semibold tracking-[-0.03em]">{title}</h2>
      <p className="mt-2 mb-[22px] max-w-[36em] text-muted-foreground">{lead}</p>
      {children}
    </section>
  )
}

export function Related({ title, more, children, tm }: { title: string; more?: ReactNode; children: ReactNode; tm: ReactNode }) {
  return (
    <section className={SEC} aria-labelledby="rel-title">
      <div className="mb-[26px] flex flex-wrap items-end justify-between gap-5">
        <h2 id="rel-title" className="text-[clamp(24px,2.6vw,30px)] font-semibold tracking-[-0.03em]">{title}</h2>
        {more}
      </div>
      <LogoGrid>{children}</LogoGrid>
      <p className="tm mt-[26px] rounded-xl border px-[18px] py-4 text-[13px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a:hover]:text-foreground">{tm}</p>
    </section>
  )
}

export type Track = [Action, string]
/** Saves text as an SVG file. */
export const saveSvg = (text: string, name: string, id: string) => saveFile(new Blob([text], { type: "image/svg+xml" }), name, ["download", id])
