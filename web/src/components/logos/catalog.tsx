// The logo catalogue at /logos/ (Vietnamese brands and banks), /logos/global/ (international brands
// seen in Vietnam) and /logos/tech/ (Công nghệ: languages, frameworks, cloud, AI and dev tools):
// three tabs, each a page of its own so all are prerendered and indexed. The tech logos are a big
// list, so only their route loads them (./tech.ts) and hands them in as the tab's data.
// Down the side, a tray for the logo size and a tray of the groups with their counts (searchable
// when there are many; one row that scrolls sideways on a small screen). Over the grid, a search,
// the order and colour or black and white. The grid is square tiles with just the logo (./tiles.tsx):
// a click opens the logo dialog, which has the code, Copy, Download and the way to the logo's page.
// The tab's state (category, search, sort) goes in the query (?cat=<slug>&q=…&sort=az) once the page
// has loaded, so a filtered view can be shared; the prerendered page always starts on everything.
import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "@tanstack/react-router"
import { SearchIcon, XIcon } from "lucide-react"
import { Pager } from "@/components/home/browse"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REPO, banks, brands, catName, catSlug, fold, techCount } from "@/lib/data"
import { href, useLang, useT, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { openLogo } from "./modal-store"
import { GROUP_COUNT, GROUP_ROW, GroupsTray, LibraryShell, Pills, SizeTray, TILE_SIZE, TileGrid } from "./tiles"

export type Tab = "vn" | "global" | "tech"
export const TAB_PATH: Record<Tab, string> = { vn: "logos/", global: "logos/global/", tech: "logos/tech/" }

/** Tiles per page: twelve rows of ten on a wide screen. */
const PAGE = 120

export type CardEntry = Extract<Entry, { kind: "brand" | "bank" | "tech" }>
/** A tile: its logo, the slugs of its categories (the first is the one the dialog names), what search matches, and its place "by group". */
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
  const [size, setSize] = useState(TILE_SIZE)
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

  // The tiles, each with the name of its first group for the dialog.
  const items = useMemo(() => shown.map((c): { entry: Entry; note: string } => ({ entry: c.entry, note: label(lang, c.cats[0]) })), [shown, label, lang])
  /** Enter in the search opens the first logo found. */
  const openFirst = () => {
    const first = shown.at(0)
    if (first) openLogo(first.entry, { note: label(lang, first.cats[0]), from: input.current })
  }
  const empty = "rounded-3xl bg-muted px-5 py-[72px] text-center"
  const link = "font-semibold text-foreground underline underline-offset-3"

  return (
    <div ref={top} className="scroll-mt-20">
      <LibraryShell sideLabel={t("Categories", "Nhóm")} side={<>
        <SizeTray size={size} onSize={setSize} />
        <GroupsTray title={t("Categories", "Nhóm")} tools={cats.length > 12 && (
          <label className="block px-[5px] pt-[5px] max-lg:hidden">
            <span className="sr-only">{t("Search categories", "Tìm danh mục")}</span>
            <input
              type="search" value={catQ} onChange={(e) => setCatQ(e.target.value)} placeholder={t("Search categories", "Tìm danh mục")}
              className="h-8 w-full rounded-xl bg-card/60 px-2.5 text-[13px] font-medium outline-none placeholder:text-muted-foreground focus-visible:shadow-[inset_0_0_0_2px_var(--foreground)] [&::-webkit-search-cancel-button]:grayscale"
            />
          </label>
        )}>
          <button type="button" className={GROUP_ROW} aria-pressed={cat === "all"} onClick={() => pick("all")}>
            <span>{w.all}</span><span className={GROUP_COUNT}>{all.length}</span>
          </button>
          {shownCats.map((c) => (
            <button key={c.slug} type="button" className={GROUP_ROW} aria-pressed={cat === c.slug} onClick={() => pick(c.slug)}>
              <span>{label(lang, c.slug)}</span><span className={GROUP_COUNT}>{c.n}</span>
            </button>
          ))}
          {shownCats.length === 0 && <p className="px-2.5 py-2 text-[13px] text-muted-foreground">{t("No category by that name.", "Không có danh mục này.")}</p>}
        </GroupsTray>
      </>}>
        <section aria-label={w.label}>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <label className="flex h-11 min-w-0 flex-[1_1_260px] items-center gap-2.5 rounded-full bg-muted pr-[9px] pl-[18px] text-muted-foreground transition-shadow focus-within:shadow-[inset_0_0_0_2px_var(--foreground)] sm:max-w-[460px]">
              <SearchIcon className="size-[17px] flex-none" aria-hidden="true" />
              <span className="sr-only">{t("Search logos", "Tìm logo")}</span>
              {/* id "q": the site's "/" shortcut focuses the page's own search (components/site/palette.tsx). */}
              <input
                ref={input} id="q" type="search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setQ("")
                  else if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); openFirst() }
                }}
                placeholder={t(`Search ${all.length} logos: ${w.examples.join(", ")}…`, `Tìm trong ${all.length} logo: ${w.examples.join(", ")}…`)}
                autoComplete="off" spellCheck={false}
                className="h-10 min-w-0 flex-1 bg-transparent text-[15px] font-medium text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
              />
              {q ? (
                <button type="button" aria-label={t("Clear the search", "Xoá ô tìm")} onClick={() => { setQ(""); input.current?.focus() }}
                  className="grid size-[26px] flex-none place-items-center rounded-full bg-card text-foreground outline-none transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95">
                  <XIcon className="size-3.5" aria-hidden="true" />
                </button>
              ) : <kbd aria-hidden="true" className="flex h-[26px] flex-none items-center rounded-full bg-card px-[9px] font-sans text-xs font-semibold text-foreground">/</kbd>}
            </label>
            <Pills label={t("Order", "Thứ tự")} value={sort} onChange={setSort} options={[["group", t("By group", "Theo nhóm")], ["az", "A–Z"]]} />
            <Pills label={t("Logo colour", "Màu logo")} value={mono ? "mono" : "color"} onChange={(k) => setMono(k === "mono")} options={[["color", t("Color", "Màu gốc")], ["mono", t("Mono", "Đen trắng")]]} />
          </div>

          <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1">
            <h2 className="text-[17px] font-semibold tracking-[-0.02em]">{catLabel}</h2>
            <span aria-live="polite" className="text-[13px] font-medium text-muted-foreground tabular-nums">{countText}</span>
          </div>

          <TileGrid items={items} size={size} mono={mono} />
          {elsewhere > 0 && (
            <p className={cn(empty, "text-muted-foreground")}>
              {t("Not on this tab, but ", "Tab này chưa có, nhưng ")}
              <SiteLink to={`${TAB_PATH[other]}?q=${encodeURIComponent(ask)}`} className={link}>
                {other === "global"
                  ? (elsewhere === 1 ? t("1 global brand matches", "1 thương hiệu quốc tế khớp") : t(`${elsewhere} global brands match`, `${elsewhere} thương hiệu quốc tế khớp`))
                  : (elsewhere === 1 ? t("1 Vietnamese brand matches", "1 thương hiệu Việt khớp") : t(`${elsewhere} Vietnamese brands match`, `${elsewhere} thương hiệu Việt khớp`))}
              </SiteLink>.
            </p>
          )}
          {hits.length === 0 && elsewhere === 0 && (
            <div className={empty}>
              <p className="text-lg font-semibold">{t("No logo matches that yet.", "Chưa có logo nào khớp.")}</p>
              <p className="mt-1.5 text-[15px] text-muted-foreground first-letter:uppercase">
                {cat !== "all" && <><button type="button" className={link} onClick={() => pick("all")}>{t("Search every category", "Tìm ở mọi danh mục")}</button>{t(", or ", ", hoặc ")}</>}
                <Link to={href(lang, "request/") as never} search={(ask ? { name: ask } : {}) as never} className={link}>{t("request it", "gửi yêu cầu")}</Link>.
              </p>
            </div>
          )}
          <Pager page={at} pages={pages} onPage={goTo} />

          <p className="mt-10 max-w-[48em] px-1 text-[12.5px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3">
            {t(<>These names and logos are trademarks of their owners, shown to identify the brands; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
              <>Các tên và logo này là nhãn hiệu của chủ sở hữu, đăng ở đây để nhận diện thương hiệu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
          </p>
        </section>
      </LibraryShell>
    </div>
  )
}

/**
 * The three tabs, as links in a tray: each is its own page, and the open one is the white pill.
 * Going from one to the other is a view transition where the browser has them: the pill slides
 * across while the page crossfades under it.
 */
export function Tabs({ tab }: { tab: Tab }) {
  const t = useT()
  const item = (k: Tab, label: string, short: string) => (
    <SiteLink
      key={k} to={TAB_PATH[k]} role="tab" aria-selected={k === tab} aria-current={k === tab ? "page" : undefined}
      {...({ viewTransition: true } as object)}
      className="relative inline-flex h-9 min-w-0 flex-1 items-center justify-center rounded-full px-2.5 text-sm font-semibold whitespace-nowrap text-muted-foreground outline-none transition-[color,scale] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] aria-selected:text-foreground sm:flex-none sm:px-4"
    >
      {k === tab && <span aria-hidden="true" className="lgx-tab-pill absolute inset-0 rounded-full bg-card" />}
      <span data-tab={k} className="lgx-tab-label inline-flex items-center gap-2">
        <span className="sm:hidden">{short}</span><span className="hidden sm:inline">{label}</span>
        <span className="hidden text-xs font-medium text-muted-foreground tabular-nums min-[480px]:inline">{tabCount(k)}</span>
      </span>
    </SiteLink>
  )
  return (
    <div role="tablist" aria-label={t("Logos", "Logo")} className="flex h-11 w-full items-center rounded-full bg-muted p-1 sm:inline-flex sm:w-auto">
      {item("vn", t("Vietnamese brands", "Thương hiệu Việt Nam"), t("Vietnam", "Việt Nam"))}
      {item("global", t("Global brands", "Thương hiệu quốc tế"), t("Global", "Quốc tế"))}
      {item("tech", t("Tech", "Công nghệ"), t("Tech", "Công nghệ"))}
    </div>
  )
}
