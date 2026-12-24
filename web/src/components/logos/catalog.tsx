// The logo catalogue at /logos/ (Vietnamese brands and banks), /logos/global/ (international brands
// seen in Vietnam) and /logos/tech/ (Công nghệ: languages, frameworks, cloud, AI and dev tools):
// three tabs, each a page of its own so all are prerendered and indexed. The tech logos are a big
// list, so only their route loads them (./tech.ts) and hands them in as the tab's data.
// A category list on the left (searchable, with counts; a row of chips on small screens), a search,
// sort and colour/mono over the grid, and cards with Copy SVG and Download under the art.
// The tab's state (category, search, sort) goes in the query (?cat=<slug>&q=…&sort=az) once the page
// has loaded, so a filtered view can be shared; the prerendered page always starts on everything.
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowUpRightIcon, CheckIcon, CopyIcon, DownloadIcon, SearchIcon, XIcon } from "lucide-react"
import { AdSlot } from "@/components/site/ad-slot"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Pager } from "@/components/home/browse"
import { copySvg } from "@/components/logo/parts"
import { VerifiedTick } from "@/components/logo/verified"
import { LogoArt, entryHref, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { count, downloadClick, fileHref, fileText } from "@/lib/actions"
import { siteFile } from "@/lib/tech-file"
import { REPO, banks, brands, catName, catSlug, fold, site, techCount, type Bank, type Brand } from "@/lib/data"
import { href, useLang, useT, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export type Tab = "vn" | "global" | "tech"
export const TAB_PATH: Record<Tab, string> = { vn: "logos/", global: "logos/global/", tech: "logos/tech/" }

/** Cards per page: ten rows of six on a wide screen. */
const PAGE = 60

export type CardEntry = Extract<Entry, { kind: "brand" | "bank" | "tech" }>
/** A card: its logo, the slugs of its categories (the first is the one on the card), what search matches, and its place "by group". */
export type Card = { entry: CardEntry; cats: string[]; hay: string; order: number }
/** What a tab shows: its cards, its categories in order with their counts, and their names. */
export type TabData = { cards: Card[]; cats: { slug: string; n: number }[]; label: (lang: Lang, slug: string) => string }

/** The categories of a list of cards, in the order they first come, with their counts. */
export function catsOf(list: Card[]) {
  const m = new Map<string, number>()
  for (const c of list) for (const k of c.cats) m.set(k, (m.get(k) ?? 0) + 1)
  return [...m].map(([slug, n]) => ({ slug, n }))
}

const vnBrands = brands.filter((b) => !b.global)
const glBrands = brands.filter((b) => b.global)
/** A brand category's name from its slug. */
const BRAND_CAT = new Map([...brands.map((b) => b.category), "Banks"].map((c) => [catSlug(c), c]))
function brandTab(tab: "vn" | "global"): TabData {
  const list: Card[] = []
  const add = (entry: CardEntry, cat: string, aliases: string[] = []) =>
    list.push({ entry, cats: [catSlug(cat)], order: list.length, hay: fold([entry.e.id, entry.e.name, ...aliases, catName("en", cat), catName("vi", cat)].join(" ")) })
  for (const b of tab === "vn" ? vnBrands : glBrands) add({ kind: "brand", e: b }, b.category, b.aliases)
  if (tab === "vn") for (const b of banks) add({ kind: "bank", e: b }, "Banks")
  return { cards: list, cats: catsOf(list), label: (lang, slug) => catName(lang, BRAND_CAT.get(slug) ?? slug) }
}
/** The two brand tabs, built once: their route modules share this file. */
export const BRAND_TABS = { vn: brandTab("vn"), global: brandTab("global") }
/** How many logos a tab holds, for the tab row (the tech list itself is not loaded for that). */
export const tabCount = (tab: Tab) => (tab === "tech" ? techCount : BRAND_TABS[tab].cards.length)

const svgOf = (key: string): string | null => (key in site.svg ? site.svg[key] : null)
/** Where a card's SVG is, when it has one, and the file Download saves. */
function files(entry: CardEntry): { svg: string | null; file: string } {
  if (entry.kind === "tech") {
    const svg = siteFile(`/logos/tech/${entry.e.id}.svg`).replace(/^\//, "")
    return { svg, file: svg }
  }
  if (entry.kind === "bank") {
    const b: Bank = entry.e
    const f = b.logos.color ?? b.logos.mono
    const svg = f?.format === "svg" ? `logos/${f.file}` : svgOf(`banks/${b.id}`)
    return { svg, file: svg ?? (f ? `logos/${f.file}` : "") }
  }
  const b: Brand = entry.e
  const svg = svgOf(`brands/${b.id}`)
  return { svg, file: svg ?? `logos/${b.logo.file}` }
}

/** A small square action under the art, with a tooltip. */
function Act({ label, onClick, to, download, children }: { label: string; onClick?: (e: React.MouseEvent<HTMLElement>) => void; to?: string; download?: string; children: React.ReactNode }) {
  const cls = "inline-grid size-8 place-items-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-[15px]"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {to ? <a href={to} download={download ?? ""} aria-label={label} className={cls} onClick={onClick}>{children}</a>
          : <button type="button" aria-label={label} className={cls} onClick={onClick}>{children}</button>}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Whether a #rrggbb colour is close to white. */
const pale = (hex: string) => {
  const n = parseInt(hex.slice(1, 7), 16)
  return hex.length >= 7 && 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 225
}
/** The brand's main colour, for the card's glow on hover: its tile colour, or the ink on a white tile (Puma, Nike). */
export const tint = (entry: CardEntry) => {
  if (entry.kind === "tech") return entry.e.hex ?? "var(--gold)"
  if (entry.kind === "bank") return entry.e.color
  const { background, foreground } = entry.e
  return pale(background) && !pale(foreground) ? foreground : background
}

function BrandCard({ card, mono, lang, i, label }: { card: Card; mono: boolean; lang: Lang; i: number; label: TabData["label"] }) {
  const t = useT()
  const { entry } = card
  const e = entry.e
  const { svg, file } = files(entry)
  const ext = file.split(".").pop()!.toUpperCase()
  const [copied, setCopied] = useState(false)
  useEffect(() => { if (copied) { const id = setTimeout(() => setCopied(false), 1600); return () => clearTimeout(id) } }, [copied])
  return (
    <div className="lg-card lgx-card group relative flex flex-col overflow-hidden rounded-[var(--radius)] border bg-card" style={{ "--b": tint(entry), "--i": i } as React.CSSProperties}>
      <SiteLink to={entryHref(entry)} title={e.name} className="flex flex-col items-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
        <span className="lc-stage !h-[88px] sm:!h-[112px]"><LogoArt entry={entry} mono={mono} /></span>
        <span className="flex w-full flex-col items-center gap-1.5 px-1.5 pt-1 pb-2.5 sm:px-2.5 sm:pb-3">
          <span className="line-clamp-1 text-[12.5px] font-semibold">{e.name}</span>
          <span className="max-w-full truncate rounded-full border px-2 py-px text-[10.5px] text-muted-foreground">{label(lang, card.cats[0])}</span>
        </span>
      </SiteLink>
      <ArrowUpRightIcon className="pointer-events-none absolute top-2 right-2 size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
      {"verified" in e && e.verified && <VerifiedTick />}
      <div className="mt-auto flex items-center justify-between border-t px-1.5 py-1">
        {svg ? (
          <button
            type="button" onClick={() => void copySvg(t, e.name, fileText(fileHref(svg)), e.id).then((ok) => ok && setCopied(true))}
            className="inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-[12px] text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-[14px]"
            aria-label={t(`Copy the ${e.name} SVG`, `Chép SVG ${e.name}`)}
          >
            {copied ? <><CheckIcon key="ok" className="lgx-pop text-gold" /><span className="max-sm:sr-only">{t("Copied", "Đã chép")}</span></> : <><CopyIcon key="copy" /><span className="max-sm:sr-only">{t("Copy", "Chép")}</span></>}
          </button>
        ) : <span className="px-2 font-mono text-[10.5px] text-muted-foreground/70">PNG</span>}
        {file && (
          <Act label={t(`Download ${ext}`, `Tải ${ext}`)} to={fileHref(file)} download={`${e.id}.${ext.toLowerCase()}`} onClick={(ev) => { downloadClick(ev, `${e.id}.${ext.toLowerCase()}`); count("download", e.id) }}>
            <DownloadIcon />
          </Act>
        )}
      </div>
    </div>
  )
}

type Sort = "group" | "az"

/** The words that change from tab to tab. */
function tabWords(t: ReturnType<typeof useT>, tab: Tab) {
  return tab === "vn"
    ? { label: t("Vietnam", "Việt Nam"), all: t("All Vietnamese brands", "Mọi thương hiệu Việt"), examples: ["highlands", "vinfast", "momo"] }
    : tab === "global"
      ? { label: t("Global", "Quốc tế"), all: t("All international brands", "Mọi thương hiệu quốc tế"), examples: ["nike", "bmw", "oppo"] }
      : { label: t("Tech", "Công nghệ"), all: t("All tech logos", "Mọi logo công nghệ"), examples: ["react", "python", "vercel"] }
}

export function Catalog({ tab, data }: { tab: Tab; data: TabData }) {
  const t = useT()
  const lang = useLang()
  const all = data.cards
  const cats = data.cats
  const label = data.label
  const w = tabWords(t, tab)
  const [q, setQ] = useState("")
  const [cat, setCat] = useState("all") // a category slug, or "all"
  const [sort, setSort] = useState<Sort>("group")
  const [mono, setMono] = useState(false)
  const [page, setPage] = useState(1)
  const [catQ, setCatQ] = useState("")
  const ready = useRef(false)
  const top = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  // The query asks for a view (a shared link); read once, after the prerendered first paint.
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    const c = p.get("cat"), qq = p.get("q"), s = p.get("sort"), n = Number(p.get("page"))
    if (c && cats.some((x) => x.slug === c)) setCat(c)
    if (qq) setQ(qq)
    if (s === "az") setSort("az")
    if (n > 1) setPage(n)
    ready.current = true
  }, [])
  // …and is kept in step with what is shown.
  useEffect(() => {
    if (!ready.current) return
    const p = new URLSearchParams()
    if (cat !== "all") p.set("cat", cat)
    if (q.trim()) p.set("q", q.trim())
    if (sort === "az") p.set("sort", "az")
    if (page > 1) p.set("page", String(page))
    const s = p.toString()
    history.replaceState(history.state, "", `${location.pathname}${s ? `?${s}` : ""}`)
  }, [cat, q, sort, page])
  // "/" focuses the search, as on the home page.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key !== "/" || e.metaKey || e.ctrlKey || el.closest("input, textarea, [contenteditable]")) return
      e.preventDefault()
      input.current?.focus()
    }
    addEventListener("keydown", on)
    return () => removeEventListener("keydown", on)
  }, [])

  const hits = useMemo(() => {
    const terms = fold(q).trim().split(/\s+/).filter(Boolean)
    const inCat = cat === "all" ? all : all.filter((c) => c.cats.includes(cat))
    const found = terms.length ? inCat.filter((c) => terms.every((x) => c.hay.includes(x))) : inCat
    if (terms.length) {
      // A name that starts with what was typed comes first, then the data's order.
      const head = fold(q).trim()
      const score = (c: Card) => (fold(c.entry.e.name).startsWith(head) || c.entry.e.id.startsWith(head) ? 0 : 1)
      return [...found].sort((a, b) => score(a) - score(b) || (sort === "az" ? a.entry.e.name.localeCompare(b.entry.e.name, "vi") : a.order - b.order))
    }
    return sort === "az" ? [...found].sort((a, b) => a.entry.e.name.localeCompare(b.entry.e.name, "vi")) : found
  }, [all, q, cat, sort])

  const pages = Math.max(1, Math.ceil(hits.length / PAGE))
  const at = Math.min(page, pages)
  const shown = hits.slice((at - 1) * PAGE, at * PAGE)
  const pick = (c: string) => { setCat(c); setPage(1) }
  const goTo = (n: number) => {
    setPage(n)
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }))
  }
  const catLabel = cat === "all" ? w.all : label(lang, cat)
  const shownCats = catQ.trim() ? cats.filter((c) => fold(`${label("en", c.slug)} ${label("vi", c.slug)}`).includes(fold(catQ.trim()))) : cats
  const ask = q.trim()
  // Nothing here, but the other brand tab has it (Nike on the Vietnamese tab): say so, with a link.
  const other: Tab = tab === "vn" ? "global" : "vn"
  const elsewhere = useMemo(() => {
    const terms = fold(q).trim().split(/\s+/).filter(Boolean)
    return tab !== "tech" && terms.length && hits.length === 0 ? BRAND_TABS[other].cards.filter((c) => terms.every((x) => c.hay.includes(x))).length : 0
  }, [q, hits.length, other, tab])

  const from = (at - 1) * PAGE + 1, to = (at - 1) * PAGE + shown.length
  const countText = hits.length === 0 ? t("0 logos", "0 logo")
    : pages > 1 ? t(`${from}–${to} of ${hits.length}`, `${from}–${to} / ${hits.length}`)
    : hits.length === 1 ? t("1 logo", "1 logo") : t(`${hits.length} logos`, `${hits.length} logo`)

  // In the side list a pill slides to the category picked, rather than each row lighting up.
  const list = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState<{ y: number; h: number } | null>(null)
  useLayoutEffect(() => {
    const el = list.current?.querySelector<HTMLElement>("[aria-current=true]")?.parentElement
    setPill(el ? { y: el.offsetTop, h: el.offsetHeight } : null)
  }, [cat, catQ])
  // A new view replays the cards' entrance.
  const view = `${cat}|${q.trim()}|${sort}|${at}`
  const grid = "grid grid-cols-2 gap-2 min-[340px]:grid-cols-3 sm:grid-cols-4 sm:gap-2.5 xl:grid-cols-6 2xl:grid-cols-8"

  const side = "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-[7px] text-left text-[13px] transition-colors hover:bg-accent hover:text-foreground aria-[current=true]:bg-accent aria-[current=true]:font-medium aria-[current=true]:text-foreground"
  const chip = "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12.5px] whitespace-nowrap text-secondary-foreground transition-colors aria-[current=true]:border-foreground aria-[current=true]:bg-foreground aria-[current=true]:text-background"

  return (
    <div ref={top} className="scroll-mt-20 border-t lg:grid lg:grid-cols-[236px_minmax(0,1fr)]">
      {/* Categories: a list down the side on wide screens. */}
      <aside className="hidden border-r lg:block" aria-label={t("Categories", "Danh mục")}>
        <div className="sticky top-15 flex max-h-[calc(100dvh-60px)] flex-col px-3 pt-5 pb-4">
          <button type="button" className={cn(side, "mb-1")} aria-current={cat === "all"} onClick={() => pick("all")}>
            <span>{w.all}</span><span className="font-mono text-[11px] text-muted-foreground">{all.length}</span>
          </button>
          <div className="mt-3 mb-2 flex items-center justify-between px-2.5 font-mono text-[10.5px] tracking-[.08em] text-muted-foreground uppercase">
            <span>{t("Categories", "Danh mục")}</span><span>{cats.length}</span>
          </div>
          {cats.length > 12 && (
            <label className="mb-2 block px-0.5">
              <span className="sr-only">{t("Search categories", "Tìm danh mục")}</span>
              <input
                type="search" value={catQ} onChange={(e) => setCatQ(e.target.value)} placeholder={t("Search categories", "Tìm danh mục")}
                className="h-8 w-full rounded-lg border bg-panel px-2.5 text-[12.5px] outline-none placeholder:text-muted-foreground focus-visible:border-gold"
              />
            </label>
          )}
          <nav className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1 [scrollbar-width:thin]">
            <ul ref={list} className="relative grid gap-px">
              {pill && <li aria-hidden="true" className="lgx-pill" style={{ transform: `translateY(${pill.y}px)`, height: pill.h }} />}
              {shownCats.map((c) => (
                <li key={c.slug} className="relative">
                  <button type="button" className={cn(side, "text-muted-foreground hover:bg-accent/50 aria-[current=true]:bg-transparent")} aria-current={cat === c.slug} onClick={() => pick(c.slug)}>
                    <span className="truncate">{label(lang, c.slug)}</span><span className="font-mono text-[11px] opacity-70">{c.n}</span>
                  </button>
                </li>
              ))}
              {shownCats.length === 0 && <li className="px-2.5 py-2 text-[12.5px] text-muted-foreground">{t("No category by that name.", "Không có danh mục này.")}</li>}
            </ul>
          </nav>
        </div>
      </aside>

      <section className="min-w-0 px-4 pt-5 pb-12 sm:px-6 md:pb-16" aria-label={w.label}>
        {/* …and a row of chips that scrolls sideways on small ones. */}
        <div className="-mx-4 mb-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:hidden">
          <button type="button" className={chip} aria-current={cat === "all"} onClick={() => pick("all")}>{t("All", "Tất cả")} <small className="font-mono text-[11px] opacity-65">{all.length}</small></button>
          {cats.map((c) => (
            <button key={c.slug} type="button" className={chip} aria-current={cat === c.slug} onClick={() => pick(c.slug)}>
              {label(lang, c.slug)} <small className="font-mono text-[11px] opacity-65">{c.n}</small>
            </button>
          ))}
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <label className="contents">
            <span className="sr-only">{t("Search logos", "Tìm logo")}</span>
            <InputGroup className="h-[42px] min-w-0 flex-[1_1_300px] rounded-[11px] bg-panel dark:bg-panel has-[[data-slot=input-group-control]:focus-visible]:border-gold has-[[data-slot=input-group-control]:focus-visible]:ring-gold/15">
              <InputGroupAddon><SearchIcon className="size-[17px]" /></InputGroupAddon>
              <InputGroupInput
                ref={input} type="search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }}
                onKeyDown={(e) => { if (e.key === "Escape") setQ("") }}
                placeholder={t(`Search ${all.length} logos: ${w.examples.join(", ")}…`, `Tìm trong ${all.length} logo: ${w.examples.join(", ")}…`)}
                autoComplete="off" spellCheck={false} className="text-[14.5px]"
              />
              <InputGroupAddon align="inline-end">
                {q ? <InputGroupButton size="icon-xs" aria-label={t("Clear the search", "Xoá ô tìm")} onClick={() => { setQ(""); input.current?.focus() }}><XIcon /></InputGroupButton> : <Kbd>/</Kbd>}
              </InputGroupAddon>
            </InputGroup>
          </label>
          <ToggleGroup type="single" variant="outline" spacing={0} value={sort} onValueChange={(v) => v && setSort(v as Sort)} aria-label={t("Order", "Thứ tự")} className="h-9">
            <ToggleGroupItem value="group" className="h-9 px-3 text-[13px] data-[state=on]:bg-accent data-[state=on]:text-foreground">{t("By group", "Theo nhóm")}</ToggleGroupItem>
            <ToggleGroupItem value="az" className="h-9 px-3 text-[13px] data-[state=on]:bg-accent data-[state=on]:text-foreground">A–Z</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup type="single" variant="outline" spacing={0} value={mono ? "mono" : "color"} onValueChange={(v) => v && setMono(v === "mono")} aria-label={t("Logo colour", "Màu logo")} className="h-9">
            <ToggleGroupItem value="color" className="h-9 px-3 text-[13px] data-[state=on]:bg-accent data-[state=on]:text-foreground">{t("Color", "Màu")}</ToggleGroupItem>
            <ToggleGroupItem value="mono" className="h-9 px-3 text-[13px] data-[state=on]:bg-accent data-[state=on]:text-foreground">{t("Mono", "Một màu")}</ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-[17px] font-semibold tracking-[-0.02em]">{catLabel}</h2>
          <span aria-live="polite" className="font-mono text-[12px] text-muted-foreground">{countText}</span>
        </div>

        <div key={view} className={grid}>
          {shown.map((c, i) => (
            <Fragment key={`${c.entry.kind}:${c.entry.e.id}`}>
              {/* After 24 cards: full rows at every column count (2, 3, 4, 6, 8). Only on the first page of the whole list. */}
              {i === 24 && cat === "all" && !q && at === 1 && <AdSlot place="list" className="col-span-full my-8" />}
              <BrandCard card={c} mono={mono} lang={lang} i={i} label={label} />
            </Fragment>
          ))}
        </div>
        {elsewhere > 0 && (
          <p className="py-14 text-center text-muted-foreground">
            {t("Not on this tab, but ", "Tab này chưa có, nhưng ")}
            <SiteLink to={`${TAB_PATH[other]}?q=${encodeURIComponent(ask)}`} className="text-foreground underline underline-offset-3">
              {other === "global"
                ? (elsewhere === 1 ? t("1 global brand matches", "1 thương hiệu quốc tế khớp") : t(`${elsewhere} global brands match`, `${elsewhere} thương hiệu quốc tế khớp`))
                : (elsewhere === 1 ? t("1 Vietnamese brand matches", "1 thương hiệu Việt khớp") : t(`${elsewhere} Vietnamese brands match`, `${elsewhere} thương hiệu Việt khớp`))}
            </SiteLink>.
          </p>
        )}
        {hits.length === 0 && elsewhere === 0 && (
          <p className="py-14 text-center text-muted-foreground">
            {t("No logo matches that yet.", "Chưa có logo nào khớp.")}{" "}
            {cat !== "all" && <><button type="button" className="text-foreground underline underline-offset-3" onClick={() => pick("all")}>{t("Search every category", "Tìm ở mọi danh mục")}</button>{t(", or ", ", hoặc ")}</>}
            <Link to={href(lang, "request/") as never} search={(ask ? { name: ask } : {}) as never} className="text-foreground underline underline-offset-3">{t("request it", "gửi yêu cầu")}</Link>.
          </p>
        )}
        <Pager page={at} pages={pages} onPage={goTo} />

        <p className="mt-10 max-w-[48em] text-[12.5px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3">
          {t(<>These names and logos are trademarks of their owners, shown to identify the brands; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
            <>Các tên và logo này là nhãn hiệu của chủ sở hữu, đăng ở đây để nhận diện thương hiệu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
        </p>
        <AdSlot place="bottom" className="mt-10" />
      </section>
    </div>
  )
}

/**
 * The three tabs, as links: each is its own page. Going from one to the other is a view transition
 * where the browser has them: the white pill slides across while the page crossfades under it.
 */
export function Tabs({ tab }: { tab: Tab }) {
  const t = useT()
  const item = (k: Tab, label: string, short: string) => (
    <SiteLink
      key={k} to={TAB_PATH[k]} role="tab" aria-selected={k === tab} aria-current={k === tab ? "page" : undefined}
      {...({ viewTransition: true } as object)}
      className="relative inline-flex h-10 min-w-0 flex-1 items-center justify-center rounded-[10px] px-2.5 whitespace-nowrap sm:flex-none sm:px-4 text-[13.5px] sm:text-[14px] font-medium text-muted-foreground transition-colors hover:text-foreground aria-selected:text-foreground"
    >
      {k === tab && <span aria-hidden="true" className="lgx-tab-pill absolute inset-0 rounded-[10px] bg-background shadow-[0_1px_2px_rgb(0_0_0/.12),0_0_0_1px_var(--border)]" />}
      <span data-tab={k} className="lgx-tab-label inline-flex items-center gap-2">
        <span className="sm:hidden">{short}</span><span className="hidden sm:inline">{label}</span>
        <span className="hidden rounded-full bg-muted px-1.5 py-px font-mono text-[11px] text-muted-foreground min-[480px]:inline">{tabCount(k)}</span>
      </span>
    </SiteLink>
  )
  return (
    <div role="tablist" aria-label={t("Logos", "Logo")} className="flex w-full gap-1 rounded-[13px] border bg-panel p-1 sm:inline-flex sm:w-auto">
      {item("vn", t("Vietnamese brands", "Thương hiệu Việt Nam"), t("Vietnam", "Việt Nam"))}
      {item("global", t("Global brands", "Thương hiệu quốc tế"), t("Global", "Quốc tế"))}
      {item("tech", t("Tech", "Công nghệ"), t("Tech", "Công nghệ"))}
    </div>
  )
}
