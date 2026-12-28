// The logo dialog: opens when a tile in a logo grid is clicked, or a logo is picked in the ⌘K
// palette (./modal-store.ts). A stage with the logo on a faint construction grid, its versions,
// a light/dark switch and a size; under it one card with the code for React, Vue, Svelte, HTML,
// the SVG itself and the CLI in a terminal window, then Copy, Download and the way to the logo's own page.
// Its own chunk, loaded on the first open. Built on the app's Dialog, so Escape closes it, Tab
// stays inside and the page behind does not scroll.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { useLocation } from "@tanstack/react-router"
import { Dialog as DialogPrimitive } from "radix-ui"
import { ArrowRightIcon, CheckIcon, CodeXmlIcon, CopyIcon, DownloadIcon, TerminalIcon, XIcon } from "lucide-react"
import { toast } from "sonner"
import { CopyDrop, dropArt } from "@/components/logo/copy-drop"
import { DROP_MS, useCopied } from "@/components/logo/controls"
import { Terminal } from "@/components/logo/terminal"
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import { copySvg, savePng, useFileText } from "@/components/logo/parts"
import { usePm } from "@/components/site/code"
import { entryHref, entryName } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { copyText, count, downloadClick, fileHref, fileText, saveFile } from "@/lib/actions"
import { roundSvg } from "@/lib/cutout"
import { catName, maskVar, svgSrc, wordmarkOf } from "@/lib/data"
import { FLAG_EDGE, flagFile, flagGroupName } from "@/lib/flag-file"
import { useLang, useT } from "@/lib/i18n"
import { logoFile, techUrl } from "@/lib/tech-file"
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

/** A wordmark is drawn at its own proportions, at most this much wider than the height asked for. */
const WIDE = 1.9
/** Width over height of the wordmark a version shows; null for a version drawn in a square. */
function wideOf(entry: ModalEntry, v: V): number | null {
  if (entry.kind === "brand" && v === "word") { const w = wordmarkOf(entry.e); return w && w.width / w.height }
  if (entry.kind !== "bank" || v === "round") return null
  const { color, mono } = entry.e.logos
  const f = v === "mono" ? mono ?? color : color
  return f ? f.width / f.height : null
}

/** The square grid of the keylines, 16px apart from the middle out. */
const lines = (length: number) => Array.from({ length: 2 * Math.floor(length / 32) + 1 }, (_, i) => length / 2 + (i - Math.floor(length / 32)) * 16)
const grid = (w: number, h: number) => lines(w).map((x) => `M${x} 0V${h}`).join("") + lines(h).map((y) => `M0 ${y}H${w}`).join("")
/** 188px high, so it clears the name above and the bar below. */
const SHEET = { h: 188, square: 188, wide: 312 }
const GRID = { square: grid(SHEET.square, SHEET.h), wide: grid(SHEET.wide, SHEET.h) }

/**
 * Keylines behind the logo: a square grid and the diagonals, with the rounded tile and the circle
 * for a square one. A wordmark has its clear space instead (ClearSpace), on a wider grid.
 */
function Keylines({ wide }: { wide: boolean }) {
  const w = wide ? SHEET.wide : SHEET.square, { h } = SHEET
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" fill="none" stroke="var(--sl)" aria-hidden="true" className="absolute inset-0 size-full transition-[stroke] duration-200">
      <path d={wide ? GRID.wide : GRID.square} strokeWidth=".6" opacity=".55" />
      <path d={`M0 0L${w} ${h}M${w} 0L0 ${h}`} strokeWidth=".8" />
      {!wide && (
        <>
          <rect x="6" y="6" width="176" height="176" rx="26" strokeWidth=".8" />
          <circle cx="94" cy="94" r="88" strokeWidth=".8" />
        </>
      )}
    </svg>
  )
}

/** Around a wordmark: a rounded frame the same 22px away on every side, and the lines its edges sit on. */
function ClearSpace() {
  const line = "absolute bg-(--sl) opacity-70 transition-colors duration-200"
  return (
    <span aria-hidden="true" className="absolute -inset-[22px] rounded-[22px] border border-(--sl) transition-colors duration-200">
      <i className={cn(line, "top-[20px] left-1/2 h-px w-[400px] -translate-x-1/2")} />
      <i className={cn(line, "bottom-[20px] left-1/2 h-px w-[400px] -translate-x-1/2")} />
      <i className={cn(line, "top-1/2 left-[20px] h-[240px] w-px -translate-y-1/2")} />
      <i className={cn(line, "top-1/2 right-[20px] h-[240px] w-px -translate-y-1/2")} />
    </span>
  )
}

/**
 * A version of the logo, `h` pixels high: on the stage, or small in the bar. A brand tile is drawn
 * as it is (its corners are part of the PNG); its circle follows the recipe of its page (FITS).
 * On the stage a wordmark's box is the wordmark itself, so the frame around it is even.
 */
function Pic({ entry, v, h, small, alt = "" }: { entry: ModalEntry; v: V; h: number; small?: boolean; alt?: string }) {
  const img = "block size-full object-contain"
  let w: number | string = h, tall: number | string = h, shape = "", style: CSSProperties | undefined, art: ReactNode
  const ratio = wideOf(entry, v)
  if (small && ratio) w = 30
  else if (ratio) {
    // Even pixels keep the lines round it sharp; a phone narrower than 360px gets a smaller one.
    const even = (n: number) => 2 * Math.round(n / 2)
    const wide = even(h * Math.min(WIDE, ratio))
    w = `min(${wide}px, 100vw - 116px)`
    tall = `min(${even(wide / ratio)}px, (100vw - 116px) / ${ratio.toFixed(4)})`
  }
  if (entry.kind === "brand") {
    const e = entry.e, file = logoFile(e.logo.file), thumb = `/thumbs/brands/${e.id}.png`
    const word = v === "word" && wordmarkOf(e)
    if (word) art = <img src={`/${word.src}`} alt={alt} className={img} />
    else if (v === "round") {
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
  } else if (entry.kind === "flag") {
    // Its own box, so the hair round it follows the flag and not the square it sits in.
    if (v === "icon") tall = h * 0.75
    shape = v === "round" ? "rounded-full" : small ? "rounded-[2px]" : "rounded-[4px]"
    shape = cn(shape, FLAG_EDGE)
    art = <img src={flagFile(entry.e, v === "square" || v === "round" ? v : "icon")} alt={alt} className={img} />
  } else {
    const { icon, seal } = entry.e.logos
    if (v === "tile") { shape = "rounded-[24%]"; style = { background: entry.e.background } }
    art = <img src={`/logos/${(v === "seal" ? seal : icon).file}`} alt={alt} className={img} />
  }
  return (
    <span className={cn("block flex-none overflow-hidden", shape, !small && "transition-[width,height] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none")} style={{ width: w, height: tall, ...style }}>
      {art}
    </span>
  )
}

const TAB_NAME: Record<CodeTab, string> = { react: "React", vue: "Vue", svelte: "Svelte", html: "HTML", svg: "SVG", cli: "CLI" }
/** Each tab's mark: the framework's own logo, from the tech set. */
const TAB_LOGO: Partial<Record<CodeTab, string>> = { react: "react", vue: "vue", svelte: "svelte", html: "html5" }

function Body({ opened, tab, setTab }: { opened: Opened & { entry: ModalEntry }; tab: CodeTab; setTab: (t: CodeTab) => void }) {
  const t = useT()
  const lang = useLang()
  const pm = usePm()
  const { entry, note } = opened
  const e = entry.e, name = entryName(lang, entry)
  const id = countId(entry)
  const variants = variantsOf(entry, t)
  // It opens on the ground the site is on; a tech logo made for dark grounds shows that version there.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  const hasDark = entry.kind === "tech" && entry.e.dark
  const [v, setV] = useState<V>(() => (hasDark && dark ? "dark" : variants.at(0)?.[0] ?? "word"))
  const [size, setSize] = useState(START[entry.kind])
  const [copied, mark, unmark] = useCopied(DROP_MS)
  const pick = (k: V) => { setV(k); unmark(); if (k === "dark") setDark(true) }
  const flip = () => {
    setDark(!dark)
    if (hasDark && !dark && v === "icon") setV("dark")
    else if (hasDark && dark && v === "dark") setV("icon")
  }

  const what = entry.kind === "bank" ? entry.e.fullName
    : entry.kind === "brand" ? `${t("Brand", "Thương hiệu")} · ${catName(lang, entry.e.category)}`
    : entry.kind === "dish" ? `${t("Dish", "Món ăn")} · ${entry.e.place}`
    : entry.kind === "flag" ? `${t("Country flags", "Quốc kỳ")} · ${flagGroupName(lang, entry.e.group)}`
    : `${t("Tech", "Công nghệ")}${note ? ` · ${note}` : ""}`

  const wide = wideOf(entry, v) !== null
  const svg = svgOf(entry, v)
  const tabs: CodeTab[] = ["react", "vue", "svelte", "html", ...(svg ? ["svg" as const] : []), "cli"]
  const at: CodeTab = tab === "svg" && !svg ? "react" : tab
  const shape = (s: string) => (svg?.round ? roundSvg(s, e.id, FITS[e.id]) : s)
  const source = useFileText(at === "svg" && svg ? svg.src : null)
  const code = at === "svg" ? (source ? shape(source) : "") : codeFor(t, entry, { tab: at, v, size, pm, dark })
  const caption = at === "svg" ? svg!.name : at === "cli" ? "zsh" : CAPTION[at]

  const copy = async () => {
    const ok = at === "svg" && svg
      ? await copySvg(t, name, fileText(fileHref(svg.src)).then(shape), id, true)
      : await copyText(code, "", t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-code", id])
    if (ok) mark()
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
        <div className="absolute top-[158px] left-1/2 flex max-w-[calc(100%-16px)] -translate-1/2 items-center justify-center overflow-hidden sm:top-1/2" style={{ width: wide ? SHEET.wide : SHEET.square, height: SHEET.h }}>
          <Keylines wide={wide} />
          <div className="relative">
            {wide && <ClearSpace />}
            <Pic entry={entry} v={v} h={Math.round(72 + size * 0.95)} alt={entry.kind === "flag" ? t(`${name} flag`, `Cờ ${name}`) : t(`${name} logo`, `Logo ${name}`)} />
          </div>
        </div>
        {/* One line each, up to the cross: a bank's full name can be three lines long. */}
        <div className="absolute top-4 right-14 left-[18px]">
          <DialogTitle className="truncate text-[17px] leading-[23px] font-bold">{name}</DialogTitle>
          <DialogDescription title={what} className="mt-px truncate text-[13px] leading-[18px] font-medium text-(--sm)">{what}</DialogDescription>
        </div>
        <DialogClose className={cn("absolute top-2.5 right-2.5 inline-flex size-10 items-center justify-center rounded-full text-(--sm) transition-[background-color,scale] hover:bg-(--st) active:scale-95", STAGE_RING)} aria-label={t("Close", "Đóng")}>
          {/* The design's cross is a small one: 9px arms at a 1.5px stroke. */}
          <XIcon className="size-[13px]" strokeWidth={2.75} aria-hidden="true" />
        </DialogClose>
        <div className="absolute inset-x-0 bottom-2.5 flex justify-center sm:bottom-3.5">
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
            <button type="button" onClick={() => { setSize(SIZES[(SIZES.indexOf(size) + 1) % SIZES.length]); unmark() }}
              title={t("Change the size", "Đổi cỡ")} aria-label={`${t("Size", "Cỡ")} ${size}px. ${t("Change the size", "Đổi cỡ")}`} className={cn(BAR, "w-auto min-w-[54px] px-[9px] tabular-nums sm:w-auto")}>
              {size}px
            </button>
          </div>
        </div>
      </section>

      <section className="tray-card mt-2 rounded-[27px]">
        <div role="group" aria-label={t("How to use", "Cách dùng")} className="flex px-[7px] pt-[7px]">
          {tabs.map((k) => (
            <button key={k} type="button" aria-pressed={k === at} onClick={() => { setTab(k); unmark() }}
              className={cn("group/tab inline-flex h-[38px] flex-auto items-center justify-center gap-[7px] rounded-[19px] px-[clamp(6px,2vw,12px)] text-sm font-semibold text-muted-foreground transition-[background-color,color,scale] hover:text-foreground active:scale-95 aria-pressed:text-foreground", k === at && TINT, RING)}>
              {TAB_LOGO[k] ? <img src={techUrl({ id: TAB_LOGO[k] })} alt="" className="size-4 object-contain opacity-60 grayscale transition-[opacity,filter] duration-200 group-hover/tab:opacity-100 group-hover/tab:grayscale-0 group-aria-pressed/tab:opacity-100 group-aria-pressed/tab:grayscale-0 max-[520px]:hidden" />
                : k === "svg" ? <CodeXmlIcon className="size-4 max-[520px]:hidden" aria-hidden="true" /> : <TerminalIcon className="size-4 max-[520px]:hidden" aria-hidden="true" />}
              {TAB_NAME[k]}
            </button>
          ))}
        </div>
        <Terminal title={caption} code={code || "…"} kind={at === "cli" ? "shell" : "markup"} wrap={at === "svg"} className="m-[7px] h-[162px] flex-none rounded-[20px] dark:ring-1 dark:ring-white/10"
          drop={<CopyDrop on={copied} art={{ ...dropArt(entry), name }} below />} />
        <div className="flex flex-wrap gap-1.5 px-[7px] pb-[7px]">
          <button type="button" onClick={() => void copy()} disabled={at === "svg" && !code} className={cn(act, TINT, "flex-[1_1_120px] text-foreground hover:bg-accent dark:hover:bg-input")}>
            {copied ? <CheckIcon className="size-4" aria-hidden="true" /> : <CopyIcon className="size-4" aria-hidden="true" />}
            <span>{copied ? t("Copied", "Đã chép") : `${t("Copy", "Chép")} ${TAB_NAME[at]}`}</span>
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
