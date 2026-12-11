// Browse (#logos): search the whole library, filter by category, colour or mono, PAGE cards at a
// time. With nothing typed the library comes in a random order (a fixed seed until Shuffle, so the
// server and the first paint in the browser agree); a search lists its hits in rank order.
// Tech logos (lib/tech.ts) stay out of "All", which is Vietnam only: they show under their own
// "Tech" chip, with a row of sub-categories, in name order; each opens its page at /tech/<id>/.
import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { ChevronLeftIcon, ChevronRightIcon, SearchIcon, ShuffleIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LogoCard, LogoGrid, type Entry } from "@/components/site/logo-card"
import { SponsorCells } from "@/components/site/sponsor-card"
import { ALL, COUNT, bankById, banks, brandById, brands, catName, categories, dishById, dishes, items as libraryItems, search, type Item } from "@/lib/data"
import { lineById, lineItems, lines } from "@/lib/lines"
import { TECH, techById, techCatCount, techCatName, techCats, techItems, techs } from "@/lib/tech"
import { href, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Sec, SecHead } from "./section"

/** Cards per page: eight rows of seven on a wide screen. */
export const PAGE = 56
const items = [...libraryItems, ...lineItems, ...techItems]
const TOTAL = ALL + techs.length
// Line icons are two thirds of the library, so "All" deals the kinds out in these shares per 60 cards.
// (Tech is never shuffled into "All"; its share only keeps the type whole.)
const SHARE = { brand: 28, line: 14, dish: 9, bank: 9, tech: 1 } as const

function entryOf(it: Item): Entry {
  if (it.kind === "bank") return { kind: "bank", e: bankById.get(it.id)! }
  if (it.kind === "brand") return { kind: "brand", e: brandById.get(it.id)! }
  if (it.kind === "dish") return { kind: "dish", e: dishById.get(it.id)! }
  if (it.kind === "tech") return { kind: "tech", e: techById.get(it.id)! }
  return { kind: "line", e: lineById.get(it.id)! }
}

type Rank = Map<string, number>
/** A rank for every item: from a fixed seed (first paint) or from Math.random (Shuffle). */
function makeRank(seeded: boolean): Rank {
  let seed = 7
  const rnd = seeded ? () => (seed = (seed * 16807) % 2147483647) / 2147483647 : Math.random
  return new Map(items.map((it) => [it.key, rnd()]))
}
const SEEDED = makeRank(true)

/**
 * The whole pool in random order. For "All", each kind is spread out by its share, so every page
 * mixes brands, icons, dishes and banks; other digits of the same random number jitter the mix.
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
function pageList(page: number, pages: number): (number | "gap")[] {
  const keep = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b)
  const out: (number | "gap")[] = []
  keep.forEach((n, i) => {
    if (i && n - keep[i - 1] === 2) out.push(n - 1)
    else if (i && n - keep[i - 1] > 2) out.push("gap")
    out.push(n)
  })
  return out
}

function Pager({ page, pages, onPage }: { page: number; pages: number; onPage: (n: number) => void }) {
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
  // A new search, category or shuffle starts again from the first page.
  useEffect(() => setPage(1), [q, cat, sub, rank])
  // A new chip starts on all its sub-categories, unless the link asked for one (#logos?cat=Tech&sub=…).
  const askedSub = useRef<string | null>(null)
  useEffect(() => { setSub(askedSub.current ?? "all"); askedSub.current = null }, [cat])

  const chips: [string, string, number][] = [
    ["all", t("All", "Tất cả"), ALL],
    [TECH, catName(lang, TECH), techs.length],
    ["Banks", catName(lang, "Banks"), banks.length],
    ...categories.map((c): [string, string, number] => [c, catName(lang, c), counts.get(c)!]),
    ["Dishes", catName(lang, "Dishes"), dishes.length],
    ["Line icons", catName(lang, "Line icons"), lines.length],
  ]

  const { hits, random } = useMemo(() => {
    // A search looks everywhere, tech included; with nothing typed, "All" is the Vietnamese library.
    const inCat = items.filter((it) => (cat === "all" ? Boolean(q.trim()) || it.kind !== "tech" : it.group === cat) && (cat !== TECH || sub === "all" || techById.get(it.id)!.categories.includes(sub)))
    const isRandom = !q.trim()
    // Tech on its own reads better in name order than shuffled: Python next to PyTorch.
    if (isRandom && cat === TECH) return { hits: inCat, random: false }
    return { hits: isRandom ? shuffled(inCat, cat, rank) : search(q, inCat), random: isRandom }
  }, [q, cat, sub, rank])

  const pages = Math.max(1, Math.ceil(hits.length / PAGE))
  const at = Math.min(page, pages)
  const shown = hits.slice((at - 1) * PAGE, at * PAGE)
  const goTo = (n: number) => {
    setPage(n)
    requestAnimationFrame(() => document.getElementById("logos")?.scrollIntoView({ behavior: "smooth" }))
  }

  const from = (at - 1) * PAGE + 1, to = (at - 1) * PAGE + shown.length
  const countText = hits.length === 0 ? fill(t("{n} logos", "{n} logo"), { n: 0 })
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
      const s = want === TECH && wantSub && techCatCount.has(wantSub) ? wantSub : "all"
      if (want !== cat) askedSub.current = s
      setCat(want)
      setSub(s)
    }
    if (wantQ !== null) setQ(wantQ)
    if (want || wantQ !== null) requestAnimationFrame(() => document.getElementById("logos")?.scrollIntoView())
  }, [hash])

  const ask = q.trim()
  return (
    <Sec id="logos" aria-labelledby="logos-title">
      <SecHead
        eyebrow={t("Browse", "Duyệt")} id="logos-title"
        title={t(`Search ${TOTAL} logos and icons`, `Tìm trong ${TOTAL} logo và icon`)}
        lead={t(`The whole library, ${PAGE} to a page in random order. Search by name or place, or shuffle for a new order.`, `Cả thư viện, ${PAGE} logo mỗi trang theo thứ tự ngẫu nhiên. Tìm theo tên hay địa danh, hoặc xáo để đổi thứ tự.`)}
      />
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <label className="contents">
          <span className="sr-only">{t("Search logos", "Tìm logo")}</span>
          <InputGroup className="h-[42px] min-w-0 flex-[1_1_320px] rounded-[11px] bg-panel dark:bg-panel has-[[data-slot=input-group-control]:focus-visible]:border-gold has-[[data-slot=input-group-control]:focus-visible]:ring-gold/15">
            <InputGroupAddon><SearchIcon className="size-[17px]" /></InputGroupAddon>
            <InputGroupInput
              id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") setQ("") }}
              placeholder={t(`Search ${COUNT + dishes.length + techs.length} logos and ${lines.length} icons…`, `Tìm trong ${COUNT + dishes.length + techs.length} logo và ${lines.length} icon…`)}
              autoComplete="off" spellCheck={false} className="text-[14.5px]"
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
          <Button variant="outline" id="shuffle" className="h-9 px-3 text-[13px]" onClick={() => setRank(makeRank(false))}>
            <ShuffleIcon data-icon="inline-start" />{t("Shuffle", "Xáo")}
          </Button>
        )}
        <span id="count" aria-live="polite" className="font-mono text-[12.5px] whitespace-nowrap text-muted-foreground sm:ml-auto">{countText}</span>
      </div>

      <ToggleGroup
        type="single" spacing={1.5} value={cat} onValueChange={(v) => v && setCat(v)}
        aria-label={t("Filter by category", "Lọc theo nhóm")} className={cn("w-full flex-wrap", cat === TECH ? "mb-3" : "mb-5.5")}
      >
        {chips.map(([k, label, n]) => (
          <ToggleGroupItem
            key={k} value={k}
            className="h-9 rounded-full border border-input px-2.75 text-[12.5px] font-normal text-secondary-foreground hover:border-muted-foreground hover:bg-transparent active:scale-[.97] sm:h-7.5 data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background"
          >
            {label} <small className="font-mono text-[11px] opacity-55">{n}</small>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {cat === TECH && (
        <ToggleGroup
          type="single" spacing={1.5} value={sub} onValueChange={(v) => v && setSub(v)}
          aria-label={t("Tech category", "Nhóm công nghệ")} className="mb-5.5 w-full flex-wrap border-l-2 border-gold/60 pl-3"
        >
          {[["all", t("All tech", "Mọi công nghệ"), techs.length] as const, ...techCats.map((c) => [c.slug, techCatName(lang, c.slug), techCatCount.get(c.slug)!] as const)].map(([k, label, n]) => (
            <ToggleGroupItem
              key={k} value={k}
              className="h-8 rounded-full px-2.5 text-[12px] font-normal text-muted-foreground hover:bg-accent hover:text-foreground sm:h-7 data-[state=on]:bg-gold/15 data-[state=on]:text-foreground"
            >
              {label} <small className="font-mono text-[10.5px] opacity-55">{n}</small>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}

      <LogoGrid className="grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
        {cat === "all" && random && at === 1 && <SponsorCells />}
        {shown.map((it) => {
          const entry = entryOf(it)
          return <LogoCard key={it.key} entry={entry} mono={mono} />
        })}
        {shown.length === 0 && (
          <p id="empty" className="col-span-full py-14 text-center text-muted-foreground">
            {t("No logo matches that yet.", "Chưa có logo nào khớp.")}{" "}
            <Link id="empty-ask" to={href(lang, "request/") as never} search={(ask ? { name: ask } : {}) as never} className="text-foreground underline underline-offset-3">{t("Request it", "Gửi yêu cầu")}</Link>.
          </p>
        )}
      </LogoGrid>
      <Pager page={at} pages={pages} onPage={goTo} />
    </Sec>
  )
}
