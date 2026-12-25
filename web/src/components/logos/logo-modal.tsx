// The logo dialog: opens when a tile in a logo grid is clicked, or a logo is picked in the ⌘K
// palette (./modal-store.ts). A stage with the logo on a faint construction grid, its versions,
// a light/dark switch and a size; under it one card with the code for React, Vue, Svelte, HTML,
// the SVG itself and the CLI, then Copy, Download and the way to the logo's own page.
// Its own chunk, loaded on the first open. Built on the app's Dialog, so Escape closes it, Tab
// stays inside and the page behind does not scroll.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { useLocation } from "@tanstack/react-router"
import { Dialog as DialogPrimitive } from "radix-ui"
import { ArrowRightIcon, CheckIcon, CodeXmlIcon, CopyIcon, DownloadIcon, TerminalIcon, XIcon } from "lucide-react"
import { toast } from "sonner"
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import { copySvg, savePng, useFileText } from "@/components/logo/parts"
import { usePm } from "@/components/site/code"
import { entryHref } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { copyText, count, downloadClick, fileHref, fileText, saveFile } from "@/lib/actions"
import { roundSvg } from "@/lib/cutout"
import { catName, maskVar, svgSrc } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"
import { CAPTION, FITS, SIZES, START, codeFor, countId, plainFile, svgOf, variantsOf, type CodeTab, type V } from "./logo-code"
import { closeLogo, logoKey, useOpened, type ModalEntry, type Opened } from "./modal-store"

/** The stage is white or near-black whatever the site's theme: a logo is checked on both. */
const STAGE = {
  light: { "--sb": "#ffffff", "--si": "#171717", "--sm": "#626262", "--sl": "#e2e2e2", "--st": "#f1f1f1" },
  dark: { "--sb": "#1f1f1f", "--si": "#f5f5f5", "--sm": "#a8a8a8", "--sl": "#3d3d3d", "--st": "#343434" },
} as unknown as Record<"light" | "dark", CSSProperties>
/** A pressed chip or a quiet button on a white card. */
const TINT = "bg-well"
const RING = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
/** Focus inside the stage, in the stage's own ink: the site's ring could be dark on dark there. */
const STAGE_RING = "outline-none focus-visible:ring-3 focus-visible:ring-[color-mix(in_srgb,var(--si)_55%,transparent)]"
const BAR = cn("inline-flex h-11 w-11 flex-none items-center justify-center rounded-full transition-[background-color,scale] hover:bg-(--st) active:scale-95 sm:h-9 sm:w-10", STAGE_RING)

/** Keylines behind the logo: a square grid, the diagonals, the rounded tile and the circle. */
const GRID = Array.from({ length: 13 }, (_, i) => 10 + i * 16).map((x) => `M${x} 0V212M0 ${x}H212`).join("")
function Keylines() {
  return (
    <svg viewBox="0 0 212 212" width={212} height={212} fill="none" stroke="var(--sl)" aria-hidden="true" className="absolute top-1/2 left-1/2 -mt-[106px] -ml-[106px] transition-[stroke] duration-200">
      <path d={GRID} strokeWidth=".6" opacity=".55" />
      <path d="M0 0l212 212M212 0L0 212" strokeWidth=".8" />
      <rect x="18" y="18" width="176" height="176" rx="26" strokeWidth=".8" />
      <circle cx="106" cy="106" r="88" strokeWidth=".8" />
    </svg>
  )
}

/**
 * A version of the logo, `h` pixels high: on the stage, or small in the bar. A brand tile is drawn
 * as it is (its corners are part of the PNG); its circle follows the recipe of its page (FITS).
 */
function Pic({ entry, v, h, small, alt = "" }: { entry: ModalEntry; v: V; h: number; small?: boolean; alt?: string }) {
  const img = "block size-full object-contain"
  let w = h, shape = "", style: CSSProperties | undefined, art: ReactNode
  if (entry.kind === "brand") {
    const e = entry.e, file = `/logos/${e.logo.file}`, thumb = `/thumbs/brands/${e.id}.png`
    if (v === "round") {
      const fit = FITS[e.id], svg = svgSrc("brand", e)
      // An emblem much enlarged for its circle comes from the vector; the rest from the tile itself.
      const src = (fit?.[1] ?? 1) > 1.5 && svg ? `/${svg}` : small ? thumb : file
      shape = "rounded-full"
      style = fit && { background: fit[0] }
      art = <img src={src} alt={alt} className="block size-full" style={fit && {
        transform: `translate(${fit[2] * 100}%, ${fit[3] * 100}%) scale(${fit[1]})`,
        clipPath: fit[4] && `inset(${fit[4][1] * 100}% ${(1 - fit[4][2]) * 100}% ${(1 - fit[4][3]) * 100}% ${fit[4][0] * 100}%)`,
      }} />
    } else art = <img src={small ? thumb : file} alt={alt} className={img} />
  } else if (entry.kind === "bank") {
    const { round, color, mono } = entry.e.logos
    if (v === "round" && round) { shape = "rounded-full"; art = <img src={`/logos/${round.file}`} alt={alt} className={img} /> }
    else if (color) {
      w = small ? 30 : Math.round(h * 1.9)
      art = v === "mono"
        ? <span className="mask-art block size-full" style={maskVar(`/logos/${(mono ?? color).file}`)} role={alt ? "img" : undefined} aria-label={alt || undefined} />
        : <img src={`/logos/${color.file}`} alt={alt} className={img} />
    } else art = <b className="grid size-full place-items-center text-[15px]">{entry.e.name}</b>
  } else if (entry.kind === "tech") {
    // Small, a logo with a version for dark grounds shows each on its own ground, or one of the two would not show on the stage.
    if (small && entry.e.dark && v !== "mono") { shape = "rounded-[7px] p-[3px]"; style = { background: v === "dark" ? "#1f1f1f" : "#ffffff" } }
    art = v === "mono"
      ? <span className="mask-art block size-full" style={maskVar(techUrl(entry.e, "mono"))} role={alt ? "img" : undefined} aria-label={alt || undefined} />
      : <img src={techUrl(entry.e, v === "dark" ? "dark" : "icon")} alt={alt} className={img} />
  } else {
    const { icon, seal } = entry.e.logos
    if (v === "tile") { shape = "rounded-[24%]"; style = { background: entry.e.background } }
    art = <img src={`/logos/${(v === "seal" ? seal : icon).file}`} alt={alt} className={img} />
  }
  return (
    <span className={cn("block flex-none overflow-hidden", shape, !small && "transition-[width,height] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none")} style={{ width: w, height: h, ...style }}>
      {art}
    </span>
  )
}

/** The code, its strings in ink and the rest quieter. */
function Code({ text }: { text: string }) {
  return <>{text.split(/("[^"\n]*")/).filter(Boolean).map((s, i) => (s.startsWith('"') ? <span key={i} className="text-foreground">{s}</span> : s))}</>
}

const TAB_NAME: Record<CodeTab, string> = { react: "React", vue: "Vue", svelte: "Svelte", html: "HTML", svg: "SVG", cli: "CLI" }
/** Each tab's mark: the framework's own logo, from the tech set. */
const TAB_LOGO: Partial<Record<CodeTab, string>> = { react: "react", vue: "vue", svelte: "svelte", html: "html5" }

function Body({ opened, tab, setTab }: { opened: Opened & { entry: ModalEntry }; tab: CodeTab; setTab: (t: CodeTab) => void }) {
  const t = useT()
  const lang = useLang()
  const pm = usePm()
  const { entry, note } = opened
  const e = entry.e
  const id = countId(entry)
  const variants = variantsOf(entry, t)
  // It opens on the ground the site is on; a tech logo made for dark grounds shows that version there.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  const hasDark = entry.kind === "tech" && entry.e.dark
  const [v, setV] = useState<V>(() => (hasDark && dark ? "dark" : variants.at(0)?.[0] ?? "word"))
  const [size, setSize] = useState(START[entry.kind])
  const [copied, setCopied] = useState(false)
  useEffect(() => { if (copied) { const timer = setTimeout(() => setCopied(false), 1600); return () => clearTimeout(timer) } }, [copied])
  const pick = (k: V) => { setV(k); setCopied(false); if (k === "dark") setDark(true) }
  const flip = () => {
    setDark(!dark)
    if (hasDark && !dark && v === "icon") setV("dark")
    else if (hasDark && dark && v === "dark") setV("icon")
  }

  const what = entry.kind === "bank" ? entry.e.fullName
    : entry.kind === "brand" ? `${t("Brand", "Thương hiệu")} · ${catName(lang, entry.e.category)}`
    : entry.kind === "dish" ? `${t("Dish", "Món ăn")} · ${entry.e.place}`
    : `${t("Tech", "Công nghệ")}${note ? ` · ${note}` : ""}`

  const svg = svgOf(entry, v)
  const tabs: CodeTab[] = ["react", "vue", "svelte", "html", ...(svg ? ["svg" as const] : []), "cli"]
  const at: CodeTab = tab === "svg" && !svg ? "react" : tab
  const shape = (s: string) => (svg?.round ? roundSvg(s, e.id, FITS[e.id]) : s)
  const source = useFileText(at === "svg" && svg ? svg.src : null)
  const code = at === "svg" ? (source ? shape(source) : "") : codeFor(t, entry, { tab: at, v, size, pm, dark })
  const caption = at === "svg" ? svg!.name : at === "cli" ? t("Terminal", "Terminal") : CAPTION[at]

  const copy = async () => {
    const ok = at === "svg" && svg
      ? await copySvg(t, e.name, fileText(fileHref(svg.src)).then(shape), id)
      : await copyText(code, t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-code", id])
    if (ok) setCopied(true)
  }

  // Download: the version's SVG when it has one, else the package's picture. A brand's circle is made here from its tile.
  const plain = plainFile(entry, v)
  const circle = entry.kind === "brand" && v === "round"
  const file = svg ? { href: fileHref(svg.src), name: svg.name, ext: "SVG" }
    : plain ? { href: `/${plain.src}`, name: circle ? `${e.id}-round-512.png` : plain.name, ext: plain.ext } : null
  const download = (ev: React.MouseEvent<HTMLAnchorElement>) => {
    if (!file) return
    if (!circle) { downloadClick(ev, file.name); count("download", id); return }
    ev.preventDefault()
    if (svg) {
      fileText(fileHref(svg.src)).then((s) => saveFile(new Blob([shape(s)], { type: "image/svg+xml" }), svg.name, ["download", id]))
        .catch(() => toast.error(t("Couldn't make the round SVG. The tile is still here to download.", "Không tạo được SVG tròn. Bạn vẫn tải được tile.")))
    } else void savePng({ src: file.href }, file.name, 512, id, FITS[e.id] ?? true)
  }

  const act = cn("inline-flex h-11 items-center justify-center gap-2 rounded-[20px] px-3 text-sm font-semibold whitespace-nowrap transition-[background-color,scale] active:scale-[.97]", RING)
  return (
    <>
      <section className="relative h-80 overflow-hidden rounded-[27px] bg-(--sb) text-(--si) transition-colors duration-200" style={dark ? STAGE.dark : STAGE.light}>
        <Keylines />
        <div className="absolute inset-0 flex items-center justify-center">
          <Pic entry={entry} v={v} h={Math.round(72 + size * 0.95)} alt={t(`${e.name} logo`, `Logo ${e.name}`)} />
        </div>
        <div className="absolute top-4 left-[18px] max-w-[62%]">
          <DialogTitle className="text-[17px] leading-[23px] font-bold">{e.name}</DialogTitle>
          <DialogDescription className="mt-px text-[13px] leading-[18px] font-medium text-(--sm)">{what}</DialogDescription>
        </div>
        <DialogClose className={cn("absolute top-2.5 right-2.5 inline-flex size-10 items-center justify-center rounded-full text-(--sm) transition-[background-color,scale] hover:bg-(--st) active:scale-95", STAGE_RING)} aria-label={t("Close", "Đóng")}>
          {/* The design's cross is a small one: 9px arms at a 1.5px stroke. */}
          <XIcon className="size-[13px]" strokeWidth={2.75} aria-hidden="true" />
        </DialogClose>
        <div className="absolute inset-x-0 bottom-3.5 flex justify-center">
          <div className="flex items-center gap-0.5 rounded-full bg-(--sb) p-1 text-[13px] font-semibold shadow-[0_0_0_1px_var(--sl),0_12px_26px_-12px_rgb(0_0_0/.35)] transition-colors duration-200">
            {variants.length > 1 && (
              <>
                <div role="group" aria-label={t("Variant", "Phiên bản")} className="flex gap-0.5">
                  {variants.map(([k, label]) => (
                    <button key={k} type="button" aria-label={label} title={label} aria-pressed={k === v} onClick={() => pick(k)} className={cn(BAR, "aria-pressed:bg-(--st)")}>
                      <Pic entry={entry} v={k} h={22} small />
                    </button>
                  ))}
                </div>
                <span aria-hidden="true" className="mx-[5px] h-[18px] w-px bg-(--sl)" />
              </>
            )}
            <button type="button" onClick={flip} aria-label={dark ? t("White background", "Nền trắng") : t("Black background", "Nền đen")} title={dark ? t("White background", "Nền trắng") : t("Black background", "Nền đen")} className={BAR}>
              <span aria-hidden="true" className="size-[18px] rounded-full bg-[linear-gradient(135deg,#171717_50%,#ffffff_50%)] shadow-[0_0_0_1px_var(--sl)]" />
            </button>
            <button type="button" onClick={() => { setSize(SIZES[(SIZES.indexOf(size) + 1) % SIZES.length]); setCopied(false) }}
              title={t("Change the size", "Đổi cỡ")} aria-label={`${t("Size", "Cỡ")} ${size}px. ${t("Change the size", "Đổi cỡ")}`} className={cn(BAR, "w-auto min-w-[54px] px-[9px] tabular-nums sm:w-auto")}>
              {size}px
            </button>
          </div>
        </div>
      </section>

      <section className="tray-card mt-2 rounded-[27px]">
        <div role="group" aria-label={t("How to use", "Cách dùng")} className="flex px-[7px] pt-[7px]">
          {tabs.map((k) => (
            <button key={k} type="button" aria-pressed={k === at} onClick={() => { setTab(k); setCopied(false) }}
              className={cn("group/tab inline-flex h-[38px] flex-auto items-center justify-center gap-[7px] rounded-[19px] px-[clamp(6px,2vw,12px)] text-sm font-semibold text-muted-foreground transition-[background-color,color,scale] hover:text-foreground active:scale-95 aria-pressed:text-foreground", k === at && TINT, RING)}>
              {TAB_LOGO[k] ? <img src={techUrl({ id: TAB_LOGO[k] })} alt="" className="size-4 object-contain opacity-60 grayscale transition-[opacity,filter] duration-200 group-hover/tab:opacity-100 group-hover/tab:grayscale-0 group-aria-pressed/tab:opacity-100 group-aria-pressed/tab:grayscale-0 max-[520px]:hidden" />
                : k === "svg" ? <CodeXmlIcon className="size-4 max-[520px]:hidden" aria-hidden="true" /> : <TerminalIcon className="size-4 max-[520px]:hidden" aria-hidden="true" />}
              {TAB_NAME[k]}
            </button>
          ))}
        </div>
        <p className="px-[18px] pt-3 font-mono text-[12px] leading-[17px] text-muted-foreground">{caption}</p>
        <pre tabIndex={0} aria-label={caption} className={cn("h-[126px] overflow-auto px-[18px] pt-1.5 pb-3 font-mono text-[12.5px] leading-[21px] text-muted-foreground [scrollbar-width:thin]", at === "svg" ? "break-all whitespace-pre-wrap" : "lgu-code whitespace-pre", RING, "focus-visible:ring-inset")}>
          {at === "svg" ? code || "…" : <code className="block"><Code text={code} /></code>}
        </pre>
        <div className="flex flex-wrap gap-1.5 px-[7px] pb-[7px]">
          <button type="button" onClick={() => void copy()} disabled={at === "svg" && !code} className={cn(act, TINT, "flex-[1_1_120px] text-foreground hover:bg-accent dark:hover:bg-input")}>
            {copied ? <CheckIcon className="size-4" aria-hidden="true" /> : <CopyIcon className="size-4" aria-hidden="true" />}
            <span aria-live="polite">{copied ? t("Copied", "Đã chép") : `${t("Copy", "Chép")} ${TAB_NAME[at]}`}</span>
          </button>
          {file && (
            <a href={file.href} download={file.name} onClick={download} className={cn(act, TINT, "flex-[1_1_96px] text-foreground hover:bg-accent dark:hover:bg-input")}>
              <DownloadIcon className="size-4" aria-hidden="true" />{t(`Download ${file.ext}`, `Tải ${file.ext}`)}
            </a>
          )}
          <SiteLink to={entryHref(entry)} onClick={() => closeLogo()} className={cn(act, "group/go flex-[1.2_1_130px] gap-1.5 bg-primary pr-3 pl-4 text-primary-foreground hover:bg-primary/85")}>
            {t("See details", "Xem chi tiết")}
            <ArrowRightIcon className="size-[17px] transition-transform duration-250 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover/go:translate-x-[3px] motion-reduce:transition-none" aria-hidden="true" />
          </SiteLink>
        </div>
      </section>
    </>
  )
}

export default function LogoModal() {
  const now = useOpened()
  // The last logo stays drawn while the dialog closes.
  const [last, setLast] = useState(now)
  if (now && now !== last) setLast(now)
  const shown = now ?? last
  // The tab is kept from one logo to the next: someone copying Vue wants Vue again.
  const [tab, setTab] = useState<CodeTab>("react")
  const box = useRef<HTMLDivElement>(null)
  // Going to another page (Back, a link) closes it.
  const path = useLocation({ select: (l) => l.pathname })
  const was = useRef(path)
  useEffect(() => { if (was.current !== path) { was.current = path; closeLogo() } }, [path])

  if (!shown || shown.entry.kind === "line") return null
  return (
    <Dialog open={Boolean(now)} onOpenChange={(open) => { if (!open) closeLogo() }}>
      <DialogPortal>
        <DialogOverlay className="bg-[rgb(20_20_20/.32)] duration-200 supports-backdrop-filter:backdrop-blur-none dark:bg-black/65" />
        <DialogPrimitive.Content
          ref={box}
          // Focus starts on the dialog itself, so the first Tab reaches its first control…
          onOpenAutoFocus={(ev) => { ev.preventDefault(); box.current?.focus({ preventScroll: true }) }}
          // …and goes back to the tile it was opened from.
          onCloseAutoFocus={(ev) => { const el = shown.from; if (el?.isConnected) { ev.preventDefault(); el.focus({ preventScroll: true }) } }}
          className="tray fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[544px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[34px] text-left shadow-[0_30px_80px_-24px_rgb(0_0_0/.45)] outline-none duration-300 ease-[cubic-bezier(.3,1.4,.5,1)] data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-open:slide-in-from-bottom-2.5 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:duration-150 motion-reduce:animate-none! max-[860px]:rounded-[30px]"
        >
          <Body key={logoKey(shown.entry)} opened={shown as Opened & { entry: ModalEntry }} tab={tab} setTab={setTab} />
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
