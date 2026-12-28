// Browse (#logos): a quick look at the library. Search it, filter by category, colour or mono, and
// the first rows of what matches show (QUICK cards, cut to whole rows by .hm-quick in
// styles/home.css). "Show all" opens the list in place, PAGE cards at a time with a pager; a link
// that asks for a category or a search (#logos?cat=…) arrives with it open. The chips start with the
// biggest groups and a "+n" that brings out the rest. With nothing typed the library comes in a
// random order (a fixed seed until Shuffle, so the server and the first paint in the browser agree);
// a search lists its hits in rank order.
// Tech logos (lib/tech.ts) stay out of "All", which is Vietnam only: they show under their own
// "Tech" chip, with a row of sub-categories, in name order; each opens its page at /tech/<id>/.
// Their entries load only when wanted: the Tech chip, or anything typed in the search (and a
// moment sooner, on focusing the search or pointing at the chip). Until then the counts come from
// techCount in lib/data.ts.
import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon, SearchIcon, ShuffleIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LogoCard, LogoGrid, type Entry } from "@/components/site/logo-card"
import { SponsorCells } from "@/components/site/sponsor-card"
import { COUNT, bankById, banks, brandById, brands, catName, categories, dishById, dishes, items as libraryItems, search, techCount, type Item } from "@/lib/data"
import { TECH } from "@/lib/tech-file"
import type * as TechModule from "@/lib/tech"
import { href, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Sec, SecHead, rv } from "./section"

/** Cards per page once the list is opened: eight rows of seven on a wide screen. */
export const PAGE = 56
/** Cards in the quick look: two rows of eight at the widest; narrower screens draw fewer. */
const QUICK = 16
/** Chips shown before "+n": all, tech, banks, dishes and the biggest brand categories. */
const CHIPS = 10
/**
 * The logos but tech, which joins once it has loaded (useTech). Line icons have their own page
 * (/icons/) and stay out of here, in the list and in search.
 */
const base = libraryItems
/** Logos in the list with nothing typed: brands, banks and dishes. */
const LOGOS = COUNT + dishes.length
const TOTAL = LOGOS + techCount

type TechMod = typeof TechModule
let techMod: TechMod | null = null
let techLoad: Promise<TechMod> | null = null
/** Starts loading the tech logos, once; safe to call on every hint that they will be wanted. */
const loadTech = () => (techLoad ??= import("@/lib/tech").then((m) => (techMod = m)))
/** The tech module once loaded, asking for it when `want` turns true. */
function useTech(want: boolean) {
  const [mod, setMod] = useState(techMod)
  useEffect(() => { if (want && !mod) void loadTech().then(setMod) }, [want, mod])
  return mod
}
// "All" deals the kinds out in these shares per 60 cards, so every page mixes them.
// (Tech is never shuffled into "All", nor line icons listed here; their shares only keep the type whole.)
const SHARE = { brand: 42, line: 1, dish: 9, bank: 9, tech: 1, flag: 1 } as const

function entryOf(it: Item, tech: TechMod | null): Entry {
  if (it.kind === "bank") return { kind: "bank", e: bankById.get(it.id)! }
  if (it.kind === "brand") return { kind: "brand", e: brandById.get(it.id)! }
  if (it.kind === "dish") return { kind: "dish", e: dishById.get(it.id)! }
  return { kind: "tech", e: tech!.techById.get(it.id)! }
}

type Rank = Map<string, number>
/**
 * A rank for every item but tech (only ever listed in name or search order): from a fixed seed
 * (first paint) or from Math.random (Shuffle).
 */
function makeRank(seeded: boolean): Rank {
  let seed = 7
  const rnd = seeded ? () => (seed = (seed * 16807) % 2147483647) / 2147483647 : Math.random
  return new Map(base.map((it) => [it.key, rnd()]))
}
const SEEDED = makeRank(true)

/**
 * The whole pool in random order. For "All", each kind is spread out by its share, so every page
 * mixes brands, dishes and banks; other digits of the same random number jitter the mix.
 */
function shuffled(pool: Item[], cat: string, rank: Rank) {
  const sorted = [...pool].sort((a, b) => rank.get(a.key)! - rank.get(b.key)!)
  if (cat !== "all") return sorted
  const nth = new Map<string, number>()
  const slot = new Map<string, number>()
  for (const it of sorted) {
    const i = nth.get(it.kind) ?? 0
    nth.set(it.kind, i + 1)
    slot.set(it.key, (i + ((rank.get(it.key)! * 1e4) % 1)) / SHARE[it.kind])
  }
  return sorted.sort((a, b) => slot.get(a.key)! - slot.get(b.key)!)
}

/** Page numbers to show: the first, the last, and the current one with a neighbour each side. */
export function pageList(page: number, pages: number): (number | "gap")[] {
  const keep = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b)
  const out: (number | "gap")[] = []
  keep.forEach((n, i) => {
    if (i && n - keep[i - 1] === 2) out.push(n - 1)
    else if (i && n - keep[i - 1] > 2) out.push("gap")
    out.push(n)
  })
  return out
}

export function Pager({ page, pages, onPage }: { page: number; pages: number; onPage: (n: number) => void }) {
  const t = useT()
  if (pages < 2) return null
  const cell = "grid size-8 place-items-center rounded-lg font-mono text-[12.5px] transition-colors"
  return (
    <nav aria-label={t("Pages", "Phân trang")} className="mt-7 flex items-center justify-center gap-1">
      <Button variant="outline" size="icon" disabled={page === 1} onClick={() => onPage(page - 1)} aria-label={t("Previous page", "Trang trước")}>
        <ChevronLeftIcon />
      </Button>
      {pageList(page, pages).map((n, i) => n === "gap"
        ? <span key={`gap${i}`} aria-hidden="true" className={cn(cell, "w-5 text-muted-foreground")}>…</span>
        : (
          <button
            key={n} type="button" onClick={() => onPage(n)} aria-current={n === page ? "page" : undefined}
            aria-label={t(`Page ${n}`, `Trang ${n}`)}
            className={cn(cell, n === page ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
          >{n}</button>
        ))}
      <Button variant="outline" size="icon" disabled={page === pages} onClick={() => onPage(page + 1)} aria-label={t("Next page", "Trang sau")}>
        <ChevronRightIcon />
      </Button>
    </nav>
  )
}

const counts = new Map(categories.map((c) => [c, brands.filter((b) => b.category === c).length]))
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w)\}/g, (_, k: string) => String(v[k] ?? ""))

export function Browse({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const t = useT()
  const lang = useLang()
  const [cat, setCat] = useState("all")
  const [sub, setSub] = useState("all") // tech sub-category, under the Tech chip
  const [mono, setMono] = useState(false)
  const [rank, setRank] = useState<Rank>(SEEDED)
  const [page, setPage] = useState(1)
  const [open, setOpen] = useState(false) // the whole list, paged, instead of the quick look
  const [allChips, setAllChips] = useState(false)
  // Goes up with every pick, shuffle, page or opening: the cards are dealt in again (not while typing).
  const [deal, setDeal] = useState(0)
  const dealt = () => setDeal((n) => n + 1)
  // A new search, category or shuffle starts again from the first page.
  useEffect(() => setPage(1), [q, cat, sub, rank])
  // A new chip starts on all its sub-categories, unless the link asked for one (#logos?cat=Tech&sub=…).
  const askedSub = useRef<string | null>(null)
  useEffect(() => { setSub(askedSub.current ?? "all"); askedSub.current = null }, [cat])
  const tech = useTech(cat === TECH || Boolean(q.trim()))
  // Waiting on the tech logos: say so rather than show a list that is about to change.
  const pending = !tech && (cat === TECH || Boolean(q.trim()))
  // A sub-category from a link is checked once the categories are here.
  useEffect(() => { if (tech && sub !== "all" && !tech.techCatCount.has(sub)) setSub("all") }, [tech, sub])

  const chips: [string, string, number][] = [
    ["all", t("All", "Tất cả"), LOGOS],
    [TECH, catName(lang, TECH), techCount],
    ["Banks", catName(lang, "Banks"), banks.length],
    ["Dishes", catName(lang, "Dishes"), dishes.length],
    ...categories.map((c): [string, string, number] => [c, catName(lang, c), counts.get(c)!]),
  ]
  // Before "+n": the four kinds, the biggest categories, and the picked one wherever it stands.
  const lead = new Set([...chips.slice(0, 4), ...chips.slice(4).sort((a, b) => b[2] - a[2]).slice(0, CHIPS - 4)].map(([k]) => k))
  const shownChips = allChips ? chips : chips.filter(([k]) => lead.has(k) || k === cat)

  const { hits, random } = useMemo(() => {
    const items = tech ? [...base, ...tech.techItems] : base
    const inSub = (it: Item) => cat !== TECH || sub === "all" || !tech!.techCatCount.has(sub) || tech!.techById.get(it.id)!.categories.includes(sub)
    // A search looks everywhere, tech included; with nothing typed, "All" is the Vietnamese library.
    const inCat = items.filter((it) => (cat === "all" ? Boolean(q.trim()) || it.kind !== "tech" : it.group === cat) && inSub(it))
    const isRandom = !q.trim()
    // Tech on its own reads better in name order than shuffled: Python next to PyTorch.
    if (isRandom && cat === TECH) return { hits: inCat, random: false }
    return { hits: isRandom ? shuffled(inCat, cat, rank) : search(q, inCat), random: isRandom }
  }, [q, cat, sub, rank, tech])

  const pages = Math.max(1, Math.ceil(hits.length / PAGE))
  const at = open ? Math.min(page, pages) : 1
  const shown = open ? hits.slice((at - 1) * PAGE, at * PAGE) : hits.slice(0, QUICK)
  const toTop = () => requestAnimationFrame(() => document.getElementById("logos")?.scrollIntoView({ behavior: "smooth" }))
  const goTo = (n: number) => { setPage(n); dealt(); toTop() }

  const from = (at - 1) * PAGE + 1, to = (at - 1) * PAGE + shown.length
  const countText = pending ? t("Loading…", "Đang tải…")
    : hits.length === 0 ? fill(t("{n} logos", "{n} logo"), { n: 0 })
    : hits.length === 1 ? "1 logo"
    : !open ? fill(t("{n} logos", "{n} logo"), { n: hits.length })
    : random ? fill(t("{a}–{b} of {m}, in random order", "{a}–{b} / {m}, thứ tự ngẫu nhiên"), { a: from, b: to, m: hits.length })
    : hits.length === 1 ? "1 logo"
    : pages > 1 ? fill(t("{a}–{b} of {m} logos", "{a}–{b} / {m} logo"), { a: from, b: to, m: hits.length })
    : fill(t("{n} logos", "{n} logo"), { n: hits.length })

  // A category picked on another page arrives as #logos?cat=… (and a search as &q=…).
  const hash = useLocation({ select: (l) => l.hash })
  useEffect(() => {
    const raw = (typeof location !== "undefined" ? location.hash.slice(1) : "") || hash || ""
    if (!raw.startsWith("logos?")) return
    const p = new URLSearchParams(raw.split("?")[1] || "")
    const want = p.get("cat"), wantQ = p.get("q"), wantSub = p.get("sub")
    if (want && chips.some(([k]) => k === want)) {
      // Checked against the tech categories once they load (the effect after useTech).
      const s = want === TECH && wantSub ? wantSub : "all"
      if (want !== cat) askedSub.current = s
      setCat(want)
      setSub(s)
    }
    if (wantQ !== null) setQ(wantQ)
    // Someone who asked for a list by link gets the list, not its first two rows.
    if (want || wantQ) setOpen(true)
    if (want || wantQ !== null) requestAnimationFrame(() => document.getElementById("logos")?.scrollIntoView())
  }, [hash])

  const ask = q.trim()
  const chip = "h-9 rounded-full border border-input px-2.75 text-[12.5px] font-normal text-secondary-foreground hover:border-muted-foreground hover:bg-transparent active:scale-[.97] sm:h-7.5"
  return (
    <Sec id="logos" aria-labelledby="logos-title">
      <SecHead id="logos-title" title={t(`Search ${TOTAL} logos`, `Tìm trong ${TOTAL} logo`)} />
      <div className="rv mb-4 flex flex-wrap items-center gap-2.5" style={rv(1)}>
        <label className="contents">
          <span className="sr-only">{t("Search logos", "Tìm logo")}</span>
          <InputGroup className="h-[46px] min-w-0 flex-[1_1_320px] rounded-[12px] bg-panel dark:bg-panel has-[[data-slot=input-group-control]:focus-visible]:border-gold has-[[data-slot=input-group-control]:focus-visible]:ring-gold/15">
            <InputGroupAddon><SearchIcon className="size-[17px]" /></InputGroupAddon>
            <InputGroupInput
              id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") setQ("") }} onFocus={() => void loadTech()}
              placeholder={t(`Search ${TOTAL} logos…`, `Tìm trong ${TOTAL} logo…`)}
              autoComplete="off" spellCheck={false} className="text-[15px]"
            />
            <InputGroupAddon align="inline-end"><Kbd>/</Kbd></InputGroupAddon>
          </InputGroup>
        </label>
        <ToggleGroup
          type="single" variant="outline" spacing={0} value={mono ? "mono" : "color"} onValueChange={(v) => v && setMono(v === "mono")}
          aria-label={t("Logo colour", "Màu logo")} className="h-9"
        >
          <ToggleGroupItem value="color" className="h-9 px-3 text-[13px] data-[state=on]:bg-accent data-[state=on]:text-foreground">{t("Color", "Màu")}</ToggleGroupItem>
          <ToggleGroupItem value="mono" className="h-9 px-3 text-[13px] data-[state=on]:bg-accent data-[state=on]:text-foreground">{t("Mono", "Một màu")}</ToggleGroupItem>
        </ToggleGroup>
        {random && (
          <Button variant="outline" id="shuffle" className="group/sh h-9 px-3 text-[13px]" onClick={() => { setRank(makeRank(false)); dealt() }}>
            <ShuffleIcon data-icon="inline-start" className="transition-transform duration-300 ease-out group-active/sh:rotate-180 motion-reduce:transition-none" />{t("Shuffle", "Xáo")}
          </Button>
        )}
        <span id="count" aria-live="polite" className="font-mono text-[12.5px] whitespace-nowrap text-muted-foreground tabular-nums sm:ml-auto">{countText}</span>
      </div>

      <div className={cn("rv flex w-full flex-wrap items-center gap-1.5 max-sm:-mx-4 max-sm:w-[calc(100%+2rem)] max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-1 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden", cat === TECH ? "mb-3" : "mb-5.5")} style={rv(2)}>
        <ToggleGroup
          type="single" spacing={1.5} value={cat} onValueChange={(v) => { if (v) { setCat(v); dealt() } }}
          aria-label={t("Filter by category", "Lọc theo nhóm")} className="contents"
        >
          {shownChips.map(([k, label, n]) => (
            <ToggleGroupItem
              key={k} value={k} onPointerEnter={k === TECH ? () => void loadTech() : undefined}
              className={cn(chip, "flex-none data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background")}
            >
              {label} <small className="font-mono text-[11px] opacity-65">{n}</small>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {chips.length > shownChips.length || allChips ? (
          <button type="button" aria-expanded={allChips} onClick={() => setAllChips(!allChips)} className={cn(chip, "inline-flex flex-none items-center gap-1 border-dashed font-mono text-[11.5px] text-muted-foreground hover:text-foreground")}>
            {allChips ? <ChevronUpIcon className="size-3.5" aria-hidden="true" /> : <span aria-hidden="true">+{chips.length - shownChips.length}</span>}
            <span className="sr-only">{t("More categories", "Thêm nhóm")}</span>
          </button>
        ) : null}
      </div>

      {cat === TECH && tech && (
        <ToggleGroup
          type="single" spacing={1.5} value={sub} onValueChange={(v) => { if (v) { setSub(v); dealt() } }}
          aria-label={t("Tech category", "Nhóm công nghệ")} className="mb-5.5 w-full flex-wrap border-l border-gold/60 pl-3 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:pb-1 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden"
        >
          {[["all", t("All tech", "Mọi công nghệ"), techCount] as const, ...tech.techCats.map((c) => [c.slug, tech.techCatName(lang, c.slug), tech.techCatCount.get(c.slug)!] as const)].map(([k, label, n]) => (
            <ToggleGroupItem
              key={k} value={k}
              className="h-8 rounded-full px-2.5 text-[12px] font-normal text-muted-foreground hover:bg-accent hover:text-foreground sm:h-7 data-[state=on]:bg-gold/15 data-[state=on]:text-foreground"
            >
              {label} <small className="font-mono text-[11px] opacity-65">{n}</small>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}

      <div className="rv" style={rv(3)}>
        <LogoGrid key={deal} className={cn("grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 2xl:grid-cols-8 2xl:gap-3.5", !open && "hm-quick", deal > 0 && "hm-deal")}>
          {cat === "all" && random && at === 1 && <SponsorCells />}
          {shown.map((it) => {
            const entry = entryOf(it, tech)
            return <LogoCard key={it.key} entry={entry} mono={mono} />
          })}
          {shown.length === 0 && !pending && (
            <p id="empty" className="col-span-full py-14 text-center text-muted-foreground">
              {t("No logo matches that yet.", "Chưa có logo nào khớp.")}{" "}
              <Link id="empty-ask" to={href(lang, "request/") as never} search={(ask ? { name: ask } : {}) as never} className="text-foreground underline underline-offset-3">{t("Request it", "Gửi yêu cầu")}</Link>.
            </p>
          )}
        </LogoGrid>
        {open && <Pager page={at} pages={pages} onPage={goTo} />}
        {(open || hits.length > 12) && (
          <p className="mt-6 flex justify-center">
            <Button variant="outline" size="lg" aria-expanded={open} aria-controls="logos" className="h-10 px-4" onClick={() => { setOpen(!open); dealt(); if (open) toTop() }}>
              {open ? <>{t("Show less", "Thu gọn")}<ChevronUpIcon data-icon="inline-end" /></> : <>{t(`Show all ${hits.length}`, `Xem cả ${hits.length}`)}<ChevronDownIcon data-icon="inline-end" /></>}
            </Button>
          </p>
        )}
      </div>
    </Sec>
  )
}
