// Small pieces shared by the logo, tech and line icon pages (laid out by components/logo/detail.tsx)
// and the maker pages (/qr/, /payments/…): the preview canvas with its switches and corner tools,
// small tags, the side call to action, the SVG source panel and the "Use" block of the icon index.
// They follow the site's one container shape: a soft tray, white where something is picked.
import { useEffect, useState, type ReactNode } from "react"
import { ArrowRightIcon, CopyIcon, DownloadIcon, LinkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { CodeTabs, PmRun, paint, type Pane } from "@/components/site/code"
import { CAP, DOTTED, FOCUS } from "@/components/logo/controls"
import { DrumMark } from "@/components/site/drum"
import { SiteLink } from "@/components/site/site-link"
import { CDN, REPO } from "@/lib/data"
import { copyText, count, downloadClick, fileHref, fileText, saveFile, type Action } from "@/lib/actions"
import { cutFile, svgPng, type CutFile, type CutOptions, type RoundFit } from "@/lib/cutout"
import { href, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const FRAME = "frame mx-auto max-w-frame border-x"
/** A section of a page that pads its own sections: the header's side padding, and the page kit's space above. */
export const SEC = "px-4 max-[359px]:px-3 sm:px-6 2xl:px-12 pt-[88px] max-md:pt-14"

/** "https://www.grab.com/vn/" → "grab.com/vn": what the official-site link shows. */
export const siteLabel = (url: string) => {
  const u = new URL(url)
  return (u.host.replace(/^www\./, "") + u.pathname).replace(/\/+$/, "")
}

export type Bg = "light" | "dark" | "grid" | "brand"

/** The preview stage: a card on a tray. `data-bg` paints it (logo.css). */
export function Canvas({ bg, className, children, tools, ...rest }: { bg: Bg; className?: string; children: ReactNode; tools?: ReactNode } & Record<`data-${string}`, string | number | undefined>) {
  return (
    <div className={cn("lg-canvas relative grid min-h-[440px] flex-1 place-items-center overflow-hidden rounded-[25px] p-6", className)} data-bg={bg} {...rest}>
      {children}
      {tools && <div className="absolute top-3 right-3 z-[2] flex gap-1.5">{tools}</div>}
    </div>
  )
}

/** A small icon button with a tooltip, for panel heads; `dark` is the round white one on the canvas corner. */
export function IconAction({ label, onClick, href: url, download, children, className, dark }: {
  label: string; onClick?: (e: React.MouseEvent) => void; href?: string; download?: string; children: ReactNode; className?: string; dark?: boolean
}) {
  const glass = cn("inline-grid size-[42px] place-items-center rounded-full bg-card text-foreground shadow-[0_0_0_1px_var(--input)] transition-[background-color,scale] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.95] motion-reduce:transition-none [&_svg]:size-[17px]", className)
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

/** Copies an SVG (a promise, so Safari keeps the click) and says which, unless `quiet`: then the logo drops into its tray (CopyDrop). */
export function copySvg(t: ReturnType<typeof useT>, name: string, text: Promise<string>, id: string, quiet?: boolean) {
  return copyText(text, quiet ? "" : t(`Copied the ${name} SVG`, `Đã chép SVG ${name}`), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-svg", id])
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

/**
 * A row of pressed/unpressed buttons (aria-pressed): a small tray, the pressed one a white pill.
 * `bare` is for a row that already sits on a tray (under the logo page's stage): no ground of its own.
 */
export function Seg<TKey extends string | number>({ label, options, value, onChange, mono, size = "sm", bare, className }: {
  label: string; options: [TKey, ReactNode][]; value: TKey; onChange: (k: TKey) => void; mono?: boolean
  size?: "sm" | "lg"; bare?: boolean; className?: string
}) {
  if (!options.length) return <span />
  return (
    <div role="group" aria-label={label} className={cn("inline-flex max-w-full flex-wrap gap-0.5", !bare && "rounded-[22px] bg-muted p-1", className)}>
      {options.map(([k, text]) => (
        <Toggle key={k} size="sm" pressed={k === value} onPressedChange={() => onChange(k)}
          className={cn("font-semibold text-muted-foreground hover:bg-transparent hover:text-foreground aria-pressed:bg-card data-[state=on]:bg-card data-[state=on]:text-foreground dark:data-[state=on]:bg-card",
            size === "lg" ? "h-10 rounded-[15px] px-[13px] text-sm" : "h-[34px] min-w-[46px] rounded-[12px] px-2.5 text-[13px] pointer-coarse:h-10",
            // On its own tray it is the site's 44px switch, a pill in a pill; wrapped over two lines the corners still fit.
            !bare && "h-9 rounded-[18px] px-3.5 text-sm pointer-coarse:h-9",
            mono && "font-mono tabular-nums")}>
          {text}
        </Toggle>
      ))}
    </div>
  )
}

/**
 * The four grounds of the stage, each a swatch and its name; the pressed one is a white pill on the tray.
 * `brandLabel` says the last one in full (its tooltip), `brandShort` is the word on the button.
 */
export function BgDots({ value, onChange, brandLabel, brand, brandShort }: { value: Bg; onChange: (b: Bg) => void; brandLabel: string; brand: string; brandShort?: string }) {
  const t = useT()
  const dots: [Bg, string, string, React.CSSProperties?][] = [
    ["light", t("White", "Trắng"), t("White background", "Nền trắng")],
    // The key is still "grid": this ground is checked while a cut-out is on it (logo.css).
    ["grid", t("Grey", "Xám"), t("Grey background", "Nền xám")],
    ["dark", t("Black", "Đen"), t("Black background", "Nền đen")],
    ["brand", brandShort ?? t("Brand", "Màu hiệu"), brandLabel, { background: brand }],
  ]
  return (
    <div role="group" aria-label={t("Background", "Nền")} className="flex flex-wrap gap-0.5">
      {dots.map(([k, short, full, style]) => (
        <button key={k} type="button" aria-pressed={value === k} title={full} onClick={() => onChange(k)}
          className={cn("inline-flex h-10 items-center gap-2 rounded-[15px] px-[13px] text-sm font-semibold text-muted-foreground transition-[background-color,color,scale] hover:text-foreground active:scale-[.97] aria-pressed:bg-card aria-pressed:text-foreground motion-reduce:transition-none motion-reduce:active:scale-100", FOCUS)}>
          <span aria-hidden="true" className="lg-dot size-3.5 flex-none rounded-full shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_30%,transparent)]" data-bg={k} style={style} />{short}
        </button>
      ))}
    </div>
  )
}

/** A value in an Information row; with `to`, a link inside the site. */
export function Mini({ children, to, lang }: { children: ReactNode; to?: string; lang?: string }) {
  if (to) return <SiteLink to={to} className={DOTTED}>{children}</SiteLink>
  return <span lang={lang}>{children}</span>
}

export function SideCta({ title, text, link, to }: { title: string; text: string; link: string; to: string }) {
  const lang = useLang()
  const cls = cn(DOTTED, "font-semibold text-foreground")
  return (
    <div className="flex items-center gap-3.5 rounded-[26px] bg-muted px-5 py-4">
      <DrumMark size={40} className="flex-none text-foreground" />
      <p className="text-[13.5px] leading-5 text-muted-foreground">
        <b className="block text-[15px] leading-[22px] font-semibold text-foreground">{title}</b>
        {text} {to.includes("?") ? <a href={href(lang, to)} className={cls}>{link}</a> : <SiteLink to={to} className={cls}>{link}</SiteLink>}
      </p>
    </div>
  )
}

/** The two logo tools, from a logo's page: this logo on the visitor's own background, and a check of a file they were sent. */
export function LogoTools({ item }: { item: string }) {
  const t = useT()
  const row = (to: string, title: string, text: string) => (
    <SiteLink to={to} className={cn("group/lt flex items-center gap-3 rounded-[20px] bg-card px-4 py-3", FOCUS)}>
      <span className="min-w-0 flex-1 text-[13.5px] leading-5 text-muted-foreground"><b className="block text-[15px] leading-[22px] font-semibold text-foreground">{title}</b>{text}</span>
      <ArrowRightIcon aria-hidden="true" className="size-4 flex-none text-muted-foreground transition-[translate,color] group-hover/lt:translate-x-0.5 group-hover/lt:text-foreground motion-reduce:transition-none" />
    </SiteLink>
  )
  return (
    <nav aria-label={t("Logo tools", "Công cụ logo")} className="grid gap-1.5 rounded-[26px] bg-muted p-1.5">
      {row(`backdrop/?l=${item}`, t("Put it on your background", "Đặt lên nền của bạn"), t("See which version stays readable on your colour or photo.", "Xem bản nào nhìn rõ trên màu hoặc ảnh của bạn."))}
      {row("check/", t("Check a file you were sent", "Kiểm tra file bạn được gửi"), t("Find out if it was stretched, recoloured or blown up.", "Xem file có bị kéo méo, sai màu hay phóng to không."))}
    </nav>
  )
}

/** "Wrong or outdated?": opens the GitHub issue form with the logo filled in. */
export function ReportLogo({ id, name }: { id: string; name: string }) {
  const t = useT()
  const url = `${REPO}/issues/new?template=outdated.yml&logo=${encodeURIComponent(id)}&title=${encodeURIComponent(`[Outdated] ${name}`)}`
  return (
    <p className="px-5 text-[13.5px] leading-5 text-muted-foreground">
      {t("Is this logo wrong or out of date?", "Logo này sai hoặc đã cũ?")}{" "}
      <a href={url} target="_blank" rel="noopener" className={cn(DOTTED, "font-semibold text-foreground")}>{t("Tell us", "Báo cho vnlogos")}</a>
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
    fileText(fileHref(src)).then((text) => live && setGot({ src, text })).catch(() => { /* keep the link */ })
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
export const savePng = (svg: { text: string } | { src: string }, name: string, size: number, id: string, round: boolean | RoundFit = false) =>
  svgPng(svg, size, round).then((b) => saveFile(b, name, ["download", id])).catch(() => { /* the SVG link is still there */ })

/** The SVG source: a tray with the file name, copy and download on its white cap, and the file with its code coloured. */
export function SvgSource({ id, src, name, text, onCopy, onDownload, className }: {
  id: string; src: string; name?: string; text: string | null; onCopy: () => void; onDownload?: (e: React.MouseEvent) => void; className?: string
}) {
  const t = useT()
  const file = name ?? src.split("/").pop()!
  return (
    <div className={cn("flex min-h-[280px] min-w-0 flex-col overflow-hidden rounded-[26px] bg-muted md:h-0 md:min-h-full", className)}>
      <div className={cn(CAP, "flex min-h-11 flex-none items-center gap-2 py-1 pr-[5px] pl-[15px]")}>
        <span className="truncate font-mono text-[12.5px] text-muted-foreground">{file}</span>
        <span className="ml-auto inline-flex gap-0.5">
          <IconAction label={t("Copy SVG", "Chép SVG")} onClick={onCopy}><CopyIcon /></IconAction>
          <IconAction label={t("Download SVG", "Tải SVG")} href={fileHref(src)} download={file} onClick={(e) => { downloadClick(e, file); onDownload ? onDownload(e) : count("download", id) }}><DownloadIcon /></IconAction>
        </span>
      </div>
      <pre className="lg-src min-h-0 flex-1 overflow-auto px-5 py-3.5 font-mono text-[11.5px] leading-[1.65] break-all whitespace-pre-wrap text-secondary-foreground" tabIndex={0} role="region" aria-label={file}>
        {text === null
          ? <code><a href={fileHref(src)} className="underline underline-offset-3">{t(`Open ${file}`, `Mở ${file}`)}</a></code>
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
        <span className="mr-1.5 text-[13.5px] font-semibold text-muted-foreground">{t("Download", "Tải về")}</span>
        {downloads.map((d) => d.save ? (
          <Button key={d.src} variant="outline" className="h-11 gap-[7px] rounded-full px-[18px] text-[14px] font-semibold" onClick={d.save}>
            <DownloadIcon className="size-[15px]" /> {d.label}
          </Button>
        ) : (
          <Button key={d.src} variant="outline" asChild className="h-11 gap-[7px] rounded-full px-[18px] text-[14px] font-semibold">
            <a href={fileHref(d.src)} download={d.name ?? d.src.split("/").pop()} onClick={(e) => { downloadClick(e, d.name ?? d.src.split("/").pop()!); onDownload ? onDownload(e, d) : count("download", id) }}>
              <DownloadIcon className="size-[15px]" /> {d.label}
            </a>
          </Button>
        ))}
        <SiteLink to="docs/" className="ml-auto inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-muted-foreground transition-colors hover:text-foreground">
          {t("Read the docs", "Đọc tài liệu")} <ArrowRightIcon className="size-[15px]" />
        </SiteLink>
      </div>
    </>
  )
}

/** A short HTML note (with <code>) from site.mjs, kept word for word. */
export const Note = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />

export type Track = [Action, string]
/** Saves text as an SVG file. */
export const saveSvg = (text: string, name: string, id: string) => saveFile(new Blob([text], { type: "image/svg+xml" }), name, ["download", id])
