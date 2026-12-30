// The logo catalogue at /logos/ (Vietnamese brands and banks), /logos/global/ (international brands
// seen in Vietnam), /logos/tech/ (Công nghệ: languages, frameworks, cloud, AI and dev tools) and
// /flags/ (country flags, by continent): four collections, each a page of its own so all are
// prerendered and indexed. The tech logos and the flags are big lists, so only their routes load them
// (./tech.ts, ./flags.ts) and hand them in as the collection's data.
// The page opens on its search row: the search, colour or black and white, the count and the order.
// Under it, down the side, a tray for the logo size and a tray of the groups with their counts: the
// four collections and Web3 first, then the groups of the open one from A to Z (searchable when there are many; one row
// that scrolls sideways on a small screen). Beside them the grid, square tiles with just the logo
// (./tiles.tsx): a click opens the logo dialog, which has the code, Copy, Download and the way to
// the logo's page. On the three logo collections, not the flags, the sponsors' logos stay in sight as
// well: a tray in the side column, or a row pinned under the header on a small screen
// (./sponsor-shelf.tsx). The page's title is a small label in the corner over the trays, and its
// description sits under the tiles, so the logos start at the top of the first screen.
// The view (category, search, sort) goes in the query (?cat=<slug>&q=…&sort=az) once the page has
// loaded, so a filtered view can be shared; the prerendered page always starts on everything.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowDownAZIcon, SearchIcon } from "lucide-react"
import { Pager } from "@/components/home/browse"
import { entryName, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REPO, banks, brands, byLabel, catName, catSlug, flagCount, fold, techCount, web3Count } from "@/lib/data"
import { techCatHref } from "@/lib/tech-file"
import { href, useLang, useT, type Lang } from "@/lib/i18n"
import { useMissedSearch } from "@/lib/missed-search"
import { cn } from "@/lib/utils"
import { openLogo } from "./modal-store"
import { SponsorShelf, SponsorStrip } from "./sponsor-shelf"
import { GROUP_COUNT, GROUP_ROW, GROUP_RULE, GroupsTray, LIB_NOTE, LibraryShell, Pills, SearchField, SizeTray, TILE_SIZE, TileGrid } from "./tiles"

export type Tab = "vn" | "global" | "tech" | "flags"
export const TAB_PATH: Record<Tab, string> = { vn: "logos/", global: "logos/global/", tech: "logos/tech/", flags: "flags/" }

/** Tiles per page: twelve rows of ten on a wide screen. */
const PAGE = 120

export type CardEntry = Extract<Entry, { kind: "brand" | "bank" | "tech" | "flag" }>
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
/** How many logos a collection holds, for its row in the groups tray (the tech list itself is not loaded for that). */
export const tabCount = (tab: Tab) => (tab === "tech" ? techCount : tab === "flags" ? flagCount : BRAND_TABS[tab].cards.length)

type Sort = "group" | "az"

/** The words that change from tab to tab. */
function tabWords(t: ReturnType<typeof useT>, tab: Tab) {
  return tab === "vn"
    ? { label: t("Vietnam", "Việt Nam"), all: t("All Vietnamese brands", "Mọi thương hiệu Việt"), examples: ["highlands", "vinfast", "momo"] }
    : tab === "global"
      ? { label: t("Global", "Quốc tế"), all: t("All international brands", "Mọi thương hiệu quốc tế"), examples: ["nike", "bmw", "oppo"] }
      : tab === "flags"
        ? { label: t("Country flags", "Quốc kỳ"), all: t("All flags", "Mọi lá cờ"), examples: [t("vietnam", "việt nam"), t("japan", "nhật bản"), "eu"] }
      : { label: t("Tech", "Công nghệ"), all: t("All tech logos", "Mọi logo công nghệ"), examples: ["react", "python", "vercel"] }
}

const RING = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
/** The tech group that stands with the collections: big enough to be looked for by itself. Its page is the group's own. */
export const WEB3 = "web3"
/** A first row of the groups tray. */
export type Top = Tab | typeof WEB3
const TOPS: { key: Top; to: string; n: number }[] = [
  ...(["vn", "global", "tech"] as const).map((key) => ({ key, to: TAB_PATH[key], n: tabCount(key) })),
  { key: WEB3, to: techCatHref(WEB3), n: web3Count },
  { key: "flags", to: TAB_PATH.flags, n: flagCount },
]

/**
 * The four collections and Web3, as the first rows of the groups tray: each is a page of its own,
 * so the others are links. The open one (`here`) is in ink; with `onAll` it is the "everything" row of the
 * page (a button, pressed while no group is picked), else a link back to the whole collection. On
 * Web3's own page its row is the open one.
 */
export function CollectionRows({ here, all, onAll }: { here?: Top; all?: boolean; onAll?: () => void }) {
  const t = useT()
  const name: Record<Top, string> = { vn: t("Vietnam", "Việt Nam"), global: t("Global", "Quốc tế"), tech: t("Tech", "Công nghệ"), web3: "Web3", flags: t("Country flags", "Quốc kỳ") }
  return (
    <>
      {TOPS.map(({ key: k, to, n }) => {
        const inner = <><span>{name[k]}</span><span className={GROUP_COUNT}>{n}</span></>
        return k === here && onAll
          ? <button key={k} type="button" className={cn(GROUP_ROW, "text-foreground")} aria-pressed={all} onClick={onAll}>{inner}</button>
          : <SiteLink key={k} to={to} aria-current={k === here && k === WEB3 ? "page" : undefined} className={cn(GROUP_ROW, k === here && "text-foreground")}>{inner}</SiteLink>
      })}
      <span aria-hidden="true" className={GROUP_RULE} />
    </>
  )
}

export function Catalog({ tab, data, title, intro, facts }: { tab: Tab; data: TabData; title: string; intro: string; facts: ReactNode }) {
  const t = useT()
  const lang = useLang()
  const all = data.cards
  const label = data.label
  const isFlags = tab === "flags"
  // The sponsors' logos stay in sight on the three logo collections, not on the flags (./sponsor-shelf.tsx).
  const sponsors = !isFlags
  const cats = useMemo(() => byLabel(lang, data.cats, (c) => data.label(lang, c.slug)), [data, lang])
  const w = tabWords(t, tab)
  const [q, setQ] = useState("")
  const [cat, setCat] = useState("all") // a category slug, or "all"
  const [sort, setSort] = useState<Sort>("group")
  const [mono, setMono] = useState(false)
  const [size, setSize] = useState(TILE_SIZE)
  const [page, setPage] = useState(1)
  const [catQ, setCatQ] = useState("")
  const [catFind, setCatFind] = useState(false)
  const ready = useRef(false)
  const top = useRef<HTMLElement>(null)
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
    const name = (c: Card) => entryName(lang, c.entry)
    // Logos keep one order in every language; the flags are named, and so ordered, in the page's own.
    const { compare } = new Intl.Collator(isFlags ? lang : "vi")
    const byName = (a: Card, b: Card) => compare(name(a), name(b))
    const terms = fold(q).trim().split(/\s+/).filter(Boolean)
    const inCat = cat === "all" ? all : all.filter((c) => c.cats.includes(cat))
    const found = terms.length ? inCat.filter((c) => terms.every((x) => c.hay.includes(x))) : inCat
    if (terms.length) {
      // A name that starts with what was typed comes first, then the data's order.
      const head = fold(q).trim()
      const score = (c: Card) => (fold(name(c)).startsWith(head) || c.entry.e.id.startsWith(head) || (c.entry.kind === "flag" && c.entry.e.code === head) ? 0 : 1)
      return [...found].sort((a, b) => score(a) - score(b) || (sort === "az" ? byName(a, b) : a.order - b.order))
    }
    return sort === "az" ? [...found].sort(byName) : found
  }, [all, q, cat, sort, lang])

  const pages = Math.max(1, Math.ceil(hits.length / PAGE))
  const at = Math.min(page, pages)
  const shown = hits.slice((at - 1) * PAGE, at * PAGE)
  const pick = (c: string) => { setCat(c); setPage(1) }
  const goTo = (n: number) => {
    setPage(n)
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }))
  }
  const catLabel = cat === "all" ? w.all : label(lang, cat)
  const shownCats = catQ.trim() ? cats.filter((c) => fold(`${label("en", c.slug)} ${label("vi", c.slug)}`).includes(fold(catQ.trim())))
    // Web3 stands with the collections above; here only while a shared link has it picked.
    : cats.filter((c) => c.slug !== WEB3 || cat === WEB3)
  const ask = q.trim()
  // Nothing here, but the other brand tab has it (Nike on the Vietnamese tab): say so, with a link.
  const other: Tab = tab === "vn" ? "global" : "vn"
  const elsewhere = useMemo(() => {
    const terms = fold(q).trim().split(/\s+/).filter(Boolean)
    return (tab === "vn" || tab === "global") && terms.length && hits.length === 0 ? BRAND_TABS[other].cards.filter((c) => terms.every((x) => c.hay.includes(x))).length : 0
  }, [q, hits.length, other, tab])
  useMissedSearch(q, Boolean(ask) && hits.length === 0 && elsewhere === 0)

  const from = (at - 1) * PAGE + 1, to = (at - 1) * PAGE + shown.length
  const countText = isFlags && pages === 1 ? (hits.length === 1 ? t("1 flag", "1 lá cờ") : t(`${hits.length} flags`, `${hits.length} lá cờ`))
    : hits.length === 0 ? t("0 logos", "0 logo")
    : pages > 1 ? t(`${from}–${to} of ${hits.length}`, `${from}–${to} / ${hits.length}`)
    : hits.length === 1 ? t("1 logo", "1 logo") : t(`${hits.length} logos`, `${hits.length} logo`)

  // The tiles, each with the name of its first group for the dialog.
  const items = useMemo(() => shown.map((c): { entry: Entry; note: string } => ({ entry: c.entry, note: label(lang, c.cats[0]) })), [shown, label, lang])
  /** Enter in the search opens the first logo found. */
  const openFirst = () => {
    const first = shown.at(0)
    if (first) openLogo(first.entry, { note: label(lang, first.cats[0]), from: input.current })
  }
  const empty = "rounded-[24px] bg-muted px-5 py-[72px] text-center"
  const link = "font-semibold text-foreground underline underline-offset-3"
  const findCats = cats.length > 12

  return (
    <LibraryShell
      title={title} sideLabel={t("Categories", "Nhóm")}
      pinned={sponsors && <SponsorStrip />}
      bar={<>
        <SearchField
          inputRef={input} value={q} onChange={(v) => { setQ(v); setPage(1) }} onEnter={openFirst}
          placeholder={isFlags ? t(`Search ${all.length} flags: ${w.examples.join(", ")}…`, `Tìm trong ${all.length} lá cờ: ${w.examples.join(", ")}…`) : t(`Search ${all.length} logos: ${w.examples.join(", ")}…`, `Tìm trong ${all.length} logo: ${w.examples.join(", ")}…`)}
          className="flex-[1_1_220px] min-[861px]:max-w-[460px]"
        />
        <Pills label={t("Logo colour", "Màu logo")} value={mono ? "mono" : "color"} onChange={(k) => setMono(k === "mono")} options={[["color", t("Color", "Màu gốc")], ["mono", t("Mono", "Đen trắng")]]} className="min-[861px]:ml-2" />
        <div className="ml-auto flex items-center gap-1 pl-2">
          <span aria-live="polite" className="px-2 text-[13px] max-[860px]:px-1 font-medium whitespace-nowrap text-muted-foreground tabular-nums">{countText}</span>
          {/* The order, kept quiet: off is the data's own order (by group), on is A to Z. */}
          <button type="button" aria-pressed={sort === "az"} onClick={() => setSort(sort === "az" ? "group" : "az")}
            aria-label={`${t("Order", "Thứ tự")}: A–Z`} title={sort === "az" ? "A–Z" : t("By group", "Theo nhóm")}
            className={cn("inline-flex h-11 flex-none items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-muted-foreground transition-[background-color,color,scale] hover:bg-muted hover:text-foreground active:scale-[.97] aria-pressed:bg-muted aria-pressed:text-foreground", RING)}>
            <ArrowDownAZIcon className="size-4 max-[400px]:hidden" aria-hidden="true" />A–Z
          </button>
        </div>
      </>}
      side={<>
        <SizeTray size={size} onSize={setSize} />
        {sponsors && <SponsorShelf />}
        <GroupsTray
          title={t("Categories", "Nhóm")}
          // Many groups: a search of them, one click away so the tray opens as plain as the rest.
          aside={findCats && (
            <button type="button" aria-expanded={catFind} aria-label={t("Search categories", "Tìm danh mục")} title={t("Search categories", "Tìm danh mục")}
              onClick={() => { setCatFind(!catFind); setCatQ("") }}
              className={cn("-my-0.5 -mr-1 grid size-6 flex-none place-items-center rounded-[8px] text-muted-foreground transition-[background-color,color] hover:bg-well hover:text-foreground aria-expanded:bg-well aria-expanded:text-foreground max-[860px]:hidden", RING)}>
              <SearchIcon className="size-3.5" aria-hidden="true" />
            </button>
          )}
          tools={findCats && catFind && (
            <label className="block px-[5px] pt-[5px] max-[860px]:hidden">
              <span className="sr-only">{t("Search categories", "Tìm danh mục")}</span>
              <input
                type="search" autoFocus value={catQ} onChange={(e) => setCatQ(e.target.value)} placeholder={t("Search categories", "Tìm danh mục")}
                onKeyDown={(e) => { if (e.key === "Escape") { setCatFind(false); setCatQ("") } }}
                className="h-8 w-full rounded-[12px] bg-card/60 px-2.5 text-[13px] font-medium outline-none placeholder:text-muted-foreground focus-visible:shadow-[inset_0_0_0_2px_var(--foreground)] [&::-webkit-search-cancel-button]:grayscale"
              />
            </label>
          )}
        >
          <CollectionRows here={tab} all={cat === "all"} onAll={() => pick("all")} />
          {shownCats.map((c) => (
            <button key={c.slug} type="button" className={GROUP_ROW} title={label(lang, c.slug)} aria-pressed={cat === c.slug} onClick={() => pick(c.slug)}>
              <span>{label(lang, c.slug)}</span><span className={GROUP_COUNT}>{c.n}</span>
            </button>
          ))}
          {shownCats.length === 0 && <p className="px-2.5 py-2 text-[13px] text-muted-foreground">{t("No category by that name.", "Không có danh mục này.")}</p>}
        </GroupsTray>
      </>}
    >
      <section ref={top} aria-label={w.label} className={cn("scroll-mt-24", sponsors && "max-[860px]:scroll-mt-36")}>
        <h2 className="sr-only">{catLabel}</h2>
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
            <p className="text-lg font-semibold">{isFlags ? t("No flag matches that.", "Không có lá cờ nào khớp.") : t("No logo matches that yet.", "Chưa có logo nào khớp.")}</p>
            <p className="mt-1.5 text-[15px] text-muted-foreground first-letter:uppercase">
              {cat !== "all" && <><button type="button" className={link} onClick={() => pick("all")}>{t("Search every category", "Tìm ở mọi danh mục")}</button>{t(", or ", ", hoặc ")}</>}
              <Link to={href(lang, "request/") as never} search={(ask ? { name: ask } : {}) as never} className={link}>{t("request it", "gửi yêu cầu")}</Link>.
            </p>
          </div>
        )}
        <Pager page={at} pages={pages} onPage={goTo} />

        {/* What the page is, and whose the logos are: small print under the tiles, as on the design. */}
        <div className="mt-[18px] flex flex-col gap-2">
          <p className={LIB_NOTE}>{intro}</p>
          {facts}
          <p className={LIB_NOTE}>
            {isFlags ? t(<>The drawings come from <a href="https://thesvg.org/collection/flags">thesvg.org</a>, under <a href={`${REPO}/blob/main/THIRD_PARTY_NOTICES.md`}>open licences</a>. The set and its names follow that source and say nothing about the status of any territory.</>,
              <>Hình cờ lấy từ <a href="https://thesvg.org/collection/flags">thesvg.org</a>, theo <a href={`${REPO}/blob/main/THIRD_PARTY_NOTICES.md`}>các giấy phép mở</a>. Danh sách và tên gọi theo nguồn đó, không nói lên quan điểm về quy chế của bất kỳ vùng lãnh thổ nào.</>)
            : t(<>These names and logos are trademarks of their owners, shown to identify the brands; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
              <>Các tên và logo này là nhãn hiệu của chủ sở hữu, đăng ở đây để nhận diện thương hiệu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
          </p>
        </div>
      </section>
    </LibraryShell>
  )
}
