// The pieces a logo library page is built from (the catalogue at /logos/ and the group pages):
// the search row at the top of the page, the side trays for the logo size and the groups, the pill
// switch and a grid of square tiles holding just the logo. A tile is a real link to the logo's
// page, for search engines, middle-click and "open in a new tab"; a plain click opens the logo
// dialog instead (./logo-modal.tsx). No name under a tile: the name is its title and accessible
// name, and the dialog shows it.
// The side column stands beside the tiles from 861px up; under that the trays stack over the grid
// and the groups become one row that scrolls sideways.
import { useEffect, useRef, type ReactNode, type Ref } from "react"
import { LayoutGridIcon, SearchIcon, XIcon } from "lucide-react"
import { VerifiedTick } from "@/components/logo/verified"
import { entryHref, entryName, type Entry } from "@/components/site/logo-card"
import { openPalette } from "@/components/site/palette"
import { SiteLink } from "@/components/site/site-link"
import { maskVar } from "@/lib/data"
import { FLAG_EDGE, flagFile } from "@/lib/flag-file"
import { useLang, useT } from "@/lib/i18n"
import { techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"
import { hasModal, loadModal, logoKey, openLogo, useOpenKey } from "./modal-store"

export const TILE_SIZES = [24, 32, 40, 48, 56]
export const TILE_SIZE = 40
const RING = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

/**
 * The logo alone, `size` pixels: a brand tile as its PNG is (the rounded corners are in the file),
 * a bank's round icon, a tech logo (its dark version on the dark theme, when it has one), a dish on
 * a clear ground, a line icon in the text colour, a flag 4:3 and as wide as the others.
 */
export function TileArt({ entry, size }: { entry: Entry; size: number }) {
  const { kind, e } = entry
  const box = { width: size, height: size }
  const img = (src: string, className?: string) => <img src={src} alt="" width={size} height={size} loading="lazy" decoding="async" draggable={false} style={box} className={cn("flex-none object-contain", className)} />
  if (kind === "brand") return img(`/thumbs/brands/${e.id}.png`)
  if (kind === "dish") return img(`/logos/${e.logos.icon.file}`)
  if (kind === "tech") return e.dark ? <>{img(techUrl(e), "dark:hidden")}{img(techUrl(e, "dark"), "hidden dark:block")}</> : img(techUrl(e))
  if (kind === "flag") {
    const h = Math.round(size * 0.75)
    return <img src={flagFile(e)} alt="" width={size} height={h} loading="lazy" decoding="async" draggable={false} style={{ width: size, height: h }} className={cn("flex-none rounded-[3px]", FLAG_EDGE)} />
  }
  if (kind === "line") {
    const n = Math.round(size * 0.8)
    return <span className="mask-art flex-none text-foreground" style={{ ...maskVar(`/logos/${e.logo.file}`), width: n, height: n }} aria-hidden="true" />
  }
  const { round, color } = e.logos
  return round ? img(`/logos/${round.file}`, "rounded-full") : color ? img(`/logos/${color.file}`) : <b className="px-1 text-center text-[11px] leading-tight">{e.name}</b>
}

/** Leaves a click the browser should handle itself: a new tab, a new window, a download. */
const plain = (ev: React.MouseEvent) => !ev.defaultPrevented && ev.button === 0 && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey

/**
 * One tile. `note` is the line under the name in the dialog (a tech logo's group); `on` marks the
 * tile whose dialog is open; `mono` greys it.
 */
export function LogoTile({ entry, size = TILE_SIZE, mono, on, note }: { entry: Entry; size?: number; mono?: boolean; on?: boolean; note?: string }) {
  const t = useT()
  const name = entryName(useLang(), entry)
  const modal = hasModal(entry)
  const verified = (entry.kind === "brand" || entry.kind === "bank") && Boolean(entry.e.verified)
  return (
    <SiteLink
      to={entryHref(entry)} title={name} data-kind={entry.kind}
      aria-label={verified ? `${name}. ${t("Official, verified by the brand", "Chính chủ, đã xác minh")}` : name}
      aria-haspopup={modal ? "dialog" : undefined}
      // The dialog's code is fetched as the pointer or the keyboard comes near, so the click finds it ready.
      onPointerEnter={modal ? () => void loadModal() : undefined} onFocus={modal ? () => void loadModal() : undefined}
      onClick={(ev) => {
        if (!modal || !plain(ev)) return
        ev.preventDefault()
        openLogo(entry, { note, from: ev.currentTarget })
      }}
      className={cn("relative grid h-[92px] place-items-center rounded-[20px] transition-[background-color,box-shadow,scale] duration-150 active:scale-[.97] motion-reduce:active:scale-100", RING,
        on ? "bg-card shadow-[inset_0_0_0_2px_var(--foreground)]" : "bg-muted hover:bg-accent", mono && !on && "[&_img]:grayscale")}
    >
      <TileArt entry={entry} size={size} />
      {verified && <VerifiedTick className="top-2 left-2 size-3.5" />}
    </SiteLink>
  )
}

/** The grid: as many 96px columns as fit. Each item is a logo and its line for the dialog. */
export function TileGrid({ items, size = TILE_SIZE, mono, className }: { items: { entry: Entry; note?: string }[]; size?: number; mono?: boolean; className?: string }) {
  const open = useOpenKey()
  return (
    <div className={cn("grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2.5", className)}>
      {items.map(({ entry, note }) => {
        const k = logoKey(entry)
        return <LogoTile key={k} entry={entry} size={size} mono={mono} on={k === open} note={note} />
      })}
    </div>
  )
}

/** A pill tray with one option pressed: the white pill sits on the one picked. */
export function Pills<TKey extends string>({ label, value, onChange, options, className }: { label: string; value: TKey; onChange: (k: TKey) => void; options: [TKey, string][]; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cn("flex h-11 flex-none items-center rounded-full bg-muted p-1", className)}>
      {options.map(([k, text]) => (
        <button key={k} type="button" aria-pressed={k === value} onClick={() => onChange(k)}
          className={cn("h-9 rounded-full px-4 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-[background-color,color,scale] hover:text-foreground active:scale-[.97] aria-pressed:bg-card aria-pressed:text-foreground", RING)}>
          {text}
        </button>
      ))}
    </div>
  )
}

/**
 * The page's search field: a long pill on the tray grey. What is typed filters the tiles under it;
 * the chip at its end opens the site's search of every logo and icon (⌘K; not on a small screen,
 * where the header's search button does that) and becomes a clear button once there is text.
 * Enter is the page's to answer (`onEnter`).
 */
export function SearchField({ value, onChange, onEnter, placeholder, inputRef, className }: {
  value: string; onChange: (q: string) => void; onEnter?: () => void; placeholder: string; inputRef?: Ref<HTMLInputElement>; className?: string
}) {
  const t = useT()
  const own = useRef<HTMLInputElement>(null)
  const chip = "flex h-[26px] flex-none items-center justify-center rounded-full bg-card text-foreground transition-[background-color,scale] hover:bg-accent active:scale-95 max-[860px]:h-8"
  return (
    <label className={cn("flex h-11 min-w-0 items-center gap-2.5 rounded-full bg-muted pr-[9px] pl-[18px] text-muted-foreground transition-shadow focus-within:shadow-[inset_0_0_0_2px_var(--foreground)] max-[860px]:pr-1.5", className)}>
      <SearchIcon className="size-[17px] flex-none" aria-hidden="true" />
      <span className="sr-only">{t("Search logos", "Tìm logo")}</span>
      {/* id "q": the site's "/" shortcut focuses the page's own search (components/site/palette.tsx). */}
      <input
        ref={(el) => { own.current = el; if (typeof inputRef === "function") inputRef(el); else if (inputRef) inputRef.current = el }}
        id="q" type="search" value={value} onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") onChange("")
          else if (e.key === "Enter" && !e.nativeEvent.isComposing && onEnter) { e.preventDefault(); onEnter() }
        }}
        placeholder={placeholder} autoComplete="off" spellCheck={false}
        className="h-10 min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ellipsis text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button type="button" aria-label={t("Clear the search", "Xoá ô tìm")} onClick={() => { onChange(""); own.current?.focus() }} className={cn(chip, "w-[26px] max-[860px]:w-8", RING)}>
          <XIcon className="size-3.5" aria-hidden="true" />
        </button>
      ) : (
        <button type="button" aria-label={t("Search every logo and icon", "Tìm mọi logo và icon")} title={t("Search logos (⌘K)", "Tìm logo (⌘K)")} onClick={() => openPalette()} className={cn(chip, "px-[9px] text-xs font-semibold max-[860px]:hidden", RING)}>
          <kbd aria-hidden="true" className="font-sans">⌘K</kbd>
        </button>
      )}
    </label>
  )
}

/** A side tray: a white cap with a small icon and a title, inset so it never touches the tray's edge, and its content on the tray's ground. */
export function SideTray({ icon, title, aside, children, className }: { icon: ReactNode; title: ReactNode; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("shrink-0 rounded-[18px] bg-muted", className)}>
      <div className="mx-[5px] mt-[5px] flex shrink-0 items-center justify-between gap-2 rounded-[13px] bg-card px-2.5 py-2 text-sm leading-5">
        <h2 className="flex items-center gap-[9px] font-semibold [&_svg]:size-4 [&_svg]:flex-none">{icon}{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

/** The design's own mark for "size": two corners and two arrows pulling the other corners out (the icon set has none like it). */
const SizeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 4H7a3 3 0 0 0-3 3v2M15 20h2a3 3 0 0 0 3-3v-2M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
  </svg>
)

/** The size of the logos in the tiles: five steps. */
export function SizeTray({ size, onSize }: { size: number; onSize: (n: number) => void }) {
  const t = useT()
  return (
    <SideTray icon={<SizeIcon />} title={t("Logo size", "Cỡ logo")} aside={<span className="text-muted-foreground tabular-nums">{size}px</span>}>
      <div role="group" aria-label={t("Logo size", "Cỡ logo")} className="flex gap-0.5 p-[5px]">
        {TILE_SIZES.map((n) => (
          <button key={n} type="button" aria-pressed={n === size} aria-label={`${n} px`} onClick={() => onSize(n)}
            className={cn("h-8 min-w-0 flex-1 rounded-[12px] text-[13px] font-semibold text-muted-foreground tabular-nums transition-[background-color,color,scale] hover:text-foreground active:scale-95 aria-pressed:bg-card aria-pressed:text-foreground max-[860px]:h-10", RING)}>
            {n}
          </button>
        ))}
      </div>
    </SideTray>
  )
}

/** The row class of the groups list: a white pill on the open one. Shared by buttons (filter in place) and links (a page per group). A long name is cut short, never wrapped: give the row a title. */
export const GROUP_ROW = cn("flex min-h-8 w-full flex-none items-center justify-between gap-2 rounded-[12px] px-2.5 py-1 text-left text-[13.5px] leading-[18px] font-semibold text-muted-foreground transition-[background-color,color] hover:text-foreground aria-[current]:bg-card aria-[current]:text-foreground aria-pressed:bg-card aria-pressed:text-foreground max-[860px]:min-h-10 max-[860px]:w-auto max-[860px]:gap-[7px] whitespace-nowrap [&>span:first-child]:truncate", RING)
export const GROUP_COUNT = "text-xs font-medium text-muted-foreground tabular-nums"
/** A hair between two parts of the groups list (the collections, then the groups of the open one). */
export const GROUP_RULE = "mx-2.5 my-1 h-px flex-none bg-foreground/10 max-[860px]:mx-1 max-[860px]:my-0 max-[860px]:h-5 max-[860px]:w-px max-[860px]:self-center"

/**
 * The groups, in a tray: a list down the side on a wide screen, one row that scrolls sideways on
 * a narrow one. `children` are the rows (GROUP_ROW); `aside` sits at the end of the cap and `tools`
 * over the rows (a search of the groups).
 */
export function GroupsTray({ title, aside, tools, children, className }: { title: string; aside?: ReactNode; tools?: ReactNode; children: ReactNode; className?: string }) {
  const list = useRef<HTMLDivElement>(null)
  // The open group is brought into view inside the tray (never by scrolling the page): a group page opens on its own row.
  useEffect(() => {
    const box = list.current, row = box?.querySelector<HTMLElement>("[aria-current], [aria-pressed=true]")
    if (!box || !row) return
    const b = box.getBoundingClientRect(), r = row.getBoundingClientRect()
    if (r.left < b.left || r.right > b.right) box.scrollLeft += r.left - b.left - 5
    if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - box.clientHeight / 2
  }, [])
  return (
    <SideTray icon={<LayoutGridIcon aria-hidden="true" />} title={title} aside={aside} className={cn("flex min-h-0 shrink flex-col", className)}>
      {tools}
      <div ref={list} className="flex min-h-0 gap-0.5 overflow-x-auto overscroll-contain p-[5px] [scrollbar-width:none] min-[861px]:flex-col min-[861px]:gap-0 min-[861px]:overflow-x-visible min-[861px]:overflow-y-auto min-[861px]:[scrollbar-width:thin]">{children}</div>
    </SideTray>
  )
}

/** The side padding of a library page: the header's own, so the brand stands over the trays and the last tile under the header's last button. */
export const LIB_PAD = "px-4 max-[359px]:px-3 sm:px-6 2xl:px-12"
/** For a row inside the page that runs to the window's edges: the padding taken back, then given to the row. */
export const LIB_PAD_BLEED = cn(LIB_PAD, "-mx-4 max-[359px]:-mx-3 sm:-mx-6 2xl:-mx-12")

/**
 * The page: the search row first (`title` is the page's h1, small, in the corner the side column
 * leaves; `bar` the search and its switches, in line with the tiles), then the two columns: the
 * trays on the left (above, on a narrow screen), the tiles on the right, and `foot` under the tiles.
 * `pinned` is a row over all of it that can stay under the header while the page scrolls.
 */
export function LibraryShell({ title, pinned, bar, side, children, className, sideLabel }: { title: ReactNode; pinned?: ReactNode; bar: ReactNode; side: ReactNode; children: ReactNode; className?: string; sideLabel: string }) {
  return (
    <div className={cn(LIB_PAD, "pt-3.5 pb-12 md:pb-16", className)}>
      {pinned}
      <div className="flex flex-wrap items-center gap-y-3">
        <h1 className="min-w-0 text-[13.5px] leading-[18px] font-semibold text-balance max-[860px]:basis-full min-[861px]:flex-[0_0_232px] min-[861px]:pr-8">{title}</h1>
        {bar}
      </div>
      <div className="mt-[26px] flex flex-col gap-6 min-[861px]:grid min-[861px]:grid-cols-[200px_minmax(0,1fr)] min-[861px]:items-start min-[861px]:gap-8">
        <aside aria-label={sideLabel} className="flex min-w-0 flex-col gap-3 min-[861px]:sticky min-[861px]:top-20 min-[861px]:max-h-[calc(100dvh-96px)]">{side}</aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  )
}

/** The small print under the tiles: what the page is, whose the logos are. */
export const LIB_NOTE = "max-w-[62em] text-[13px] leading-5 text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3"
