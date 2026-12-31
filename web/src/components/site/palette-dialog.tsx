// The ⌘K dialog itself (cmdk and its list), loaded the first time the palette opens: see palette.tsx.
// A tray with two white cards: the search and the kinds as chips, then the results, each a row with
// the logo, its name and its group. The rows are quiet (grey logos) but the one picked. Enter on a
// brand, bank, tech logo or dish opens the logo dialog (components/logos/logo-modal.tsx); a line
// icon goes to its page.
import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "@tanstack/react-router"
import { Command } from "cmdk"
import { Dialog as DialogPrimitive } from "radix-ui"
import { SearchIcon } from "lucide-react"
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import { hasModal, openLogo } from "@/components/logos/modal-store"
import { TileArt } from "@/components/logos/tiles"
import type { Entry } from "@/components/site/logo-card"
import { paletteBack } from "@/components/site/palette"
import { SiteLink } from "@/components/site/site-link"
import { bankById, brandById, catName, dishById, items as logoItems, search, type Item } from "@/lib/data"
import { flagById, flagItems } from "@/lib/flags"
import { lineById, lineItems } from "@/lib/lines"
import { techById, techCatName, techItems } from "@/lib/tech"
import { href, useLang, useT, type Lang } from "@/lib/i18n"
import { useMissedSearch } from "@/lib/missed-search"
import { cn } from "@/lib/utils"

// Banks, brands, dishes, line icons and every tech logo (languages, tools, coins…); a tech item has no url of its own.
// The flags join in the page's language (poolsOf), since each is named in it.
const base = [...logoItems, ...lineItems, ...techItems.map((it) => ({ ...it, url: `tech/${it.id}/` }))]

/** The chips: the kinds of the library, with coins and chains apart from the other tech logos. */
type Kind = "all" | "brand" | "bank" | "tech" | "web3" | "flag" | "dish" | "line"
const KINDS: Kind[] = ["brand", "bank", "tech", "web3", "flag", "dish", "line"]
const kindOf = (it: Item): Kind => (it.kind === "tech" && techById.get(it.id)?.categories.includes("web3") ? "web3" : it.kind)
type Pools = { items: Item[]; byKind: Map<Kind, Item[]>; mixed: Item[] }
const pools = new Map<Lang, Pools>()
function poolsOf(lang: Lang): Pools {
  const had = pools.get(lang)
  if (had) return had
  const items = [...base, ...flagItems(lang)]
  const byKind = new Map(KINDS.map((k) => [k, items.filter((it) => kindOf(it) === k)]))
  // With nothing typed, the kinds take turns, so the first rows show what the library holds.
  const lists = KINDS.map((k) => byKind.get(k)!), mixed: Item[] = []
  for (let i = 0; mixed.length < items.length; i++) for (const l of lists) if (i < l.length) mixed.push(l[i])
  const made = { items, byKind, mixed }
  pools.set(lang, made)
  return made
}

/** The logo an item stands for, to draw it and to open its dialog. */
function entryOf(it: Item): Entry | null {
  if (it.kind === "tech") { const e = techById.get(it.id); return e ? { kind: "tech", e } : null }
  if (it.kind === "flag") { const e = flagById.get(it.id); return e ? { kind: "flag", e } : null }
  if (it.kind === "line") { const e = lineById.get(it.id); return e ? { kind: "line", e } : null }
  if (it.kind === "bank") { const e = bankById.get(it.id); return e ? { kind: "bank", e } : null }
  if (it.kind === "dish") { const e = dishById.get(it.id); return e ? { kind: "dish", e } : null }
  const e = brandById.get(it.id)
  return e ? { kind: "brand", e } : null
}

/** Rows drawn at once: the list scrolls, and typing narrows it. */
const SHOWN = 60
/** A pressed chip or a picked row on a white card. */
const TINT = "bg-well"
const RING = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export default function PaletteDialog({ isOpen, initial, setOpen }: { isOpen: boolean; initial: string; setOpen: (v: boolean) => void }) {
  const t = useT()
  const lang = useLang()
  const navigate = useNavigate()
  const [q, setQ] = useState("")
  const [kind, setKind] = useState<Kind>("all")
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  // A pick that opens the logo dialog hands focus to it, not back to the page.
  const toModal = useRef(false)
  useEffect(() => { if (isOpen) { setQ(initial); setKind("all") } }, [isOpen, initial])
  const found = useMemo(() => {
    const { items, byKind, mixed } = poolsOf(lang)
    const pool = kind === "all" ? items : byKind.get(kind)!
    return q.trim() ? search(q, pool) : kind === "all" ? mixed : pool
  }, [q, kind, lang])
  useMissedSearch(q, isOpen && Boolean(q.trim()) && found.length === 0, isOpen)
  const rows = useMemo(() => found.slice(0, SHOWN).map((it) => ({ it, entry: entryOf(it) })), [found])
  // The row picked. cmdk moves it to the first row when the words typed change, but not when a chip
  // changes the list, so it is set here for both.
  const [at, setAt] = useState("")
  useEffect(() => { setAt(found.at(0)?.key ?? "") }, [found])
  const chips: [Kind, string][] = [["all", t("All", "Tất cả")], ["brand", t("Brands", "Thương hiệu")], ["bank", t("Banks", "Ngân hàng")], ["tech", t("Tech", "Công nghệ")], ["web3", "Web3"], ["flag", t("Flags", "Lá cờ")], ["dish", t("Dishes", "Món ăn")], ["line", t("Places", "Địa danh")]]

  const pick = (it: Item, entry: Entry | null) => {
    if (entry && hasModal(entry)) {
      toModal.current = true
      setOpen(false)
      openLogo(entry, { note: entry.kind === "tech" ? techCatName(lang, entry.e.categories[0]) : undefined, from: paletteBack() })
    } else {
      setOpen(false)
      void navigate({ to: href(lang, it.url) as never })
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogPortal>
        <DialogOverlay className="bg-[rgb(20_20_20/.32)] duration-200 supports-backdrop-filter:backdrop-blur-none dark:bg-black/65" />
        <DialogPrimitive.Content
          onOpenAutoFocus={() => { toModal.current = false }}
          // Focus goes back to where it was when the palette opened (the tile behind a logo dialog it replaced).
          onCloseAutoFocus={(ev) => {
            const el = paletteBack()
            if (toModal.current) ev.preventDefault()
            else if (el?.isConnected && el !== document.body) { ev.preventDefault(); el.focus({ preventScroll: true }) }
          }}
          className="tray fixed top-[calc(min(9vh,84px)+12px)] left-1/2 z-50 w-[calc(100%-24px)] max-w-[600px] -translate-x-1/2 rounded-[34px] text-left shadow-[0_30px_80px_-24px_rgb(0_0_0/.45)] outline-none duration-300 ease-[cubic-bezier(.3,1.4,.5,1)] data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-open:slide-in-from-bottom-2.5 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:duration-150 motion-reduce:animate-none! max-[860px]:rounded-[30px]"
        >
          <DialogTitle className="sr-only">{t("Search logos", "Tìm logo")}</DialogTitle>
          <DialogDescription className="sr-only">{t("Search every logo and icon", "Tìm mọi logo và icon")}</DialogDescription>
          <Command shouldFilter={false} value={at} onValueChange={setAt} label={t("Search logos", "Tìm logo")} className="outline-none">
            <div className="tray-card overflow-hidden rounded-[27px]">
              <div className="flex h-[58px] items-center gap-3 pr-3 pl-5 text-muted-foreground">
                <SearchIcon className="size-[19px] flex-none" aria-hidden="true" />
                <Command.Input
                  ref={input} value={q} onValueChange={(v) => { setQ(v); if (list.current) list.current.scrollTop = 0 }}
                  // Short, in the field's own size: the count of what there is to find stands under the list.
                  placeholder={t("Logo, bank, dish or place", "Tên logo, ngân hàng, món ăn, địa danh")}
                  className="h-14 min-w-0 flex-1 bg-transparent text-[17px] font-semibold text-ellipsis text-foreground outline-none placeholder:text-muted-foreground"
                />
                <DialogClose aria-label={t("Close", "Đóng")} className={cn("h-[34px] flex-none rounded-full px-3 text-[13px] font-semibold text-muted-foreground transition-[background-color,color,scale] hover:text-foreground active:scale-95", TINT, RING)}>Esc</DialogClose>
              </div>
              <div role="group" aria-label={t("Categories", "Nhóm")} className="flex flex-wrap gap-0.5 px-3 pb-3">
                {chips.map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={k === kind}
                    onClick={() => { setKind(k); if (list.current) list.current.scrollTop = 0; input.current?.focus({ preventScroll: true }) }}
                    className={cn("h-8 rounded-full px-2.5 text-[13px] font-semibold text-muted-foreground transition-[background-color,color,scale] hover:text-foreground active:scale-95 aria-pressed:text-foreground max-sm:h-9", k === kind && TINT, RING)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <Command.List ref={list} label={t("Search results", "Kết quả tìm")} className="tray-card mt-2 max-h-[min(364px,48vh)] scroll-py-1.5 overflow-y-auto rounded-[27px] p-1.5 [scrollbar-width:thin]">
              <Command.Empty className="px-5 py-11 text-center">
                <p className="text-base font-semibold">{t(`No logo matches “${q}”.`, `Chưa có logo nào khớp “${q}”.`)}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  <SiteLink to={`request/?name=${encodeURIComponent(q.trim())}`} className="font-semibold text-foreground underline underline-offset-3" onClick={() => setOpen(false)}>{t("Request it", "Gửi yêu cầu")}</SiteLink>
                </p>
              </Command.Empty>
              {rows.map(({ it, entry }) => (
                <Command.Item key={it.key} value={it.key} onSelect={() => pick(it, entry)}
                  className="group/row flex h-[50px] cursor-pointer items-center gap-3.5 rounded-[21px] px-3.5 text-muted-foreground select-none data-[selected=true]:bg-well data-[selected=true]:text-foreground [&_img]:grayscale [&_img]:transition-[filter] [&_img]:duration-200 data-[selected=true]:[&_img]:grayscale-0">
                  <span className="grid size-8 flex-none place-items-center">{entry && <TileArt entry={entry} size={32} />}</span>
                  <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{it.name}</span>
                  <span className="max-w-[45%] flex-none truncate text-[13px] font-medium text-muted-foreground">{catName(lang, it.group)}{it.meta && ` · ${it.meta}`}</span>
                </Command.Item>
              ))}
            </Command.List>
            <div className="flex justify-between gap-3 px-3.5 pt-[11px] pb-[5px] text-[13px] leading-[18px] font-semibold text-muted-foreground">
              <span className="max-[860px]:hidden">{t("↑ ↓ to choose, Enter to open", "↑ ↓ để chọn, Enter để xem")}</span>
              <span aria-live="polite" className="tabular-nums">{found.length === 1 ? t("1 logo", "1 logo") : t(`${found.length} logos`, `${found.length} logo`)}</span>
            </div>
          </Command>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
