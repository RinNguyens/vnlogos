// The explorer of /heritage/: a sidebar of every province (searchable, grouped north to south; a
// strip that scrolls sideways on a phone) and, beside it, the one picked province (./province.tsx).
// The search also reads what is drawn: a province found by a drawing says which, and picking it opens
// on that drawing. What is picked goes in the query once the page has loaded (?p=<province>&i=<drawing>
// or i=seal-<seal>), so a link can point at one; the prerendered page always starts on the first.
// Each row of the sidebar is a link to the province's own page, so search engines and a new tab reach
// all of them from here; a plain click picks the province in place.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react"
import { SearchIcon, XIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { AREAS, areaName, batchName, iconSrc } from "@/content/heritage"
import type { EditionDetail } from "@/content/heritage-detail"
import { count, useCart } from "@/lib/heritage-cart"
import { href, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Province } from "./province"
import { PROVINCES, findProvinces, type Found } from "./search"

/** A drawing or a seal of a province as the query names it, and back to its place among the 20. */
const itemId = (e: EditionDetail, at: number) => (at < e.icons.length ? e.icons[at].id : `seal-${e.seals[at - e.icons.length].id}`)
const itemAt = (e: EditionDetail, id: string | null) => {
  const icon = e.icons.findIndex((i) => i.id === id)
  if (icon >= 0) return icon
  const seal = e.seals.findIndex((s) => `seal-${s.id}` === id)
  return seal >= 0 ? e.icons.length + seal : 0
}

export function Explorer() {
  const t = useT()
  const [pid, setPid] = useState(PROVINCES[0].id)
  const [at, setAt] = useState(0)
  const [q, setQ] = useState("")
  const loaded = useRef(false)
  const e = PROVINCES.find((x) => x.id === pid) ?? PROVINCES[0]
  const found = useMemo(() => findProvinces(q), [q])

  // The address follows what is shown, from the second render on (the first is the prerendered one).
  useEffect(() => {
    if (!loaded.current) { loaded.current = true; return }
    const p = new URLSearchParams(location.search)
    p.delete("p")
    p.delete("i")
    if (e !== PROVINCES[0]) p.set("p", e.id)
    if (at) p.set("i", itemId(e, at))
    const s = p.toString()
    // Safari refuses more than 100 of these in 30 seconds; the address is then a little behind.
    try { history.replaceState(history.state, "", `${location.pathname}${s ? `?${s}` : ""}${location.hash}`) } catch { /* next change writes it */ }
  }, [e, at])
  // A link that asks for a province, and maybe one of its drawings: read once, after the first paint.
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    const asked = PROVINCES.find((x) => x.id === p.get("p"))
    if (!asked && !p.get("i")) return
    setPid((asked ?? PROVINCES[0]).id)
    setAt(itemAt(asked ?? PROVINCES[0], p.get("i")))
  }, [])

  const pick = (id: string, drawing: number) => { setPid(id); setAt(Math.max(drawing, 0)) }

  return (
    <section id="provinces" aria-labelledby="h-provinces" className="mt-13 grid scroll-mt-20 items-start gap-x-9 gap-y-6 min-[861px]:grid-cols-[232px_minmax(0,1fr)]">
      <h2 id="h-provinces" className="sr-only">{t("Provinces", "Các tỉnh, thành")}</h2>
      <Sidebar q={q} setQ={setQ} found={found} picked={e.id} onPick={pick} />
      <Province e={e} at={at} setAt={setAt} />
    </section>
  )
}

function Sidebar({ q, setQ, found, picked, onPick }: { q: string; setQ: (q: string) => void; found: Found[]; picked: string; onPick: (id: string, drawing: number) => void }) {
  const t = useT()
  const lang = useLang()
  const list = useRef<HTMLDivElement>(null)
  const n = found.length
  // The cart's bar rises over the foot of the page once the cart holds something: the list ends above it.
  const bar = count(useCart()) > 0

  // The picked row stays in view inside the list, which scrolls down on a wide screen and sideways on
  // a phone. Only the list moves: scrollIntoView would move the page too.
  const keep = () => {
    const l = list.current
    const row = l?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!l || !row) return
    const a = row.getBoundingClientRect(), b = l.getBoundingClientRect()
    if (l.scrollWidth > l.clientWidth) {
      if (a.left < b.left + 5) l.scrollLeft += a.left - b.left - 5
      else if (a.right > b.right - 5) l.scrollLeft += a.right - b.right + 5
    } else if (l.scrollHeight > l.clientHeight) {
      const title = 34 // the area's name stays stuck over the rows
      if (a.top < b.top + title) l.scrollTop += a.top - b.top - title
      else if (a.bottom > b.bottom - 6) l.scrollTop += a.bottom - b.bottom + 6
    }
  }
  // Also when the cart's bar comes or goes: the list gets shorter or longer under the picked row.
  useEffect(keep, [picked, bar])
  // What a search finds is read from its start; with the field empty again, back to the picked row.
  useEffect(() => {
    if (q.trim()) list.current?.scrollTo(0, 0)
    else keep()
  }, [q])

  // Enter opens the first province found, one found by its own name before one found by a drawing.
  const onKey = (ev: KeyboardEvent<HTMLInputElement>) => {
    if (ev.key === "Enter" && !ev.nativeEvent.isComposing && n) {
      ev.preventDefault()
      const first = found.find((x) => x.named) ?? found[0]
      onPick(first.e.id, first.at)
    }
    if (ev.key === "Escape" && q) setQ("")
  }

  // A click with a modifier key keeps what the browser does with a link: a new tab, a new window, a download.
  const onRow = (ev: MouseEvent<HTMLAnchorElement>, id: string, drawing: number) => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return
    ev.preventDefault()
    onPick(id, drawing)
  }

  return (
    <aside aria-label={t("Pick a province", "Chọn tỉnh")} className="flow-root min-w-0 rounded-[22px] bg-muted min-[861px]:sticky min-[861px]:top-[76px]">
      {/* A white field never touches the tray's edge: 5px of tray all round, so it reads on a white page. */}
      <label className={cn("mx-[5px] mt-[5px] flex h-10 items-center gap-[9px] rounded-[17px] bg-card pl-3 text-muted-foreground focus-within:ring-3 focus-within:ring-ring/50", q ? "pr-0.5" : "pr-3")}>
        <SearchIcon className="size-4 shrink-0" aria-hidden="true" />
        <span className="sr-only">{t("Find a province or a drawing", "Tìm tỉnh hoặc hình")}</span>
        {/* 16px on a phone, so iOS does not zoom the page when the field is tapped. */}
        <input type="search" value={q} onChange={(ev) => setQ(ev.target.value)} onKeyDown={onKey} autoComplete="off" enterKeyHint="search"
          placeholder={lang === "vi" ? "Tìm tỉnh, món ăn, chùa" : `${t("Find", "Tìm")}: Huế, phở, chùa…`}
          className="h-10 min-w-0 flex-1 bg-transparent px-0.5 text-[16px] font-medium text-foreground outline-none placeholder:text-muted-foreground min-[861px]:text-[14px] [&::-webkit-search-cancel-button]:appearance-none" />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label={t("Clear the search", "Xoá ô tìm")}
            className="grid size-9 flex-none place-items-center rounded-full outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
            <XIcon className="size-4" aria-hidden="true" />
          </button>
        )}
      </label>
      <span className="sr-only" aria-live="polite">{n === 1 ? t("1 province", "1 tỉnh") : t(`${n} provinces`, `${n} tỉnh`)}</span>
      <div ref={list} className={cn("hx-list flex gap-1 overflow-x-auto p-[5px] min-[861px]:block min-[861px]:min-h-[132px] min-[861px]:overflow-x-hidden min-[861px]:overflow-y-auto min-[861px]:pt-0",
        bar ? "min-[861px]:max-h-[min(calc(100dvh-240px),729px)]" : "min-[861px]:max-h-[min(calc(100dvh-171px),729px)]")}>
        {AREAS.map((area) => {
          const rows = found.filter((x) => x.e.area === area)
          if (!rows.length) return null
          return (
            <div key={area} className="contents min-[861px]:block">
              <h3 className="sticky top-0 z-1 hidden justify-between bg-muted px-2.5 pt-3 pb-[5px] text-xs leading-4 font-semibold text-muted-foreground min-[861px]:flex">
                <span>{areaName(lang, area)}</span><span className="font-medium tabular-nums">{rows.length}</span>
              </h3>
              {rows.map(({ e, at }) => {
                const on = e.id === picked
                return (
                  <a key={e.id} href={href(lang, `heritage/${e.id}/`)} aria-current={on ? "true" : undefined} onClick={(ev) => onRow(ev, e.id, at)}
                    className={cn("flex min-h-11 max-w-[220px] flex-none items-center gap-2.5 rounded-[14px] py-1.5 pr-2.5 pl-[7px] text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 min-[861px]:w-full min-[861px]:max-w-none",
                      on ? "bg-card text-foreground" : "text-muted-foreground hover:bg-well hover:text-foreground focus-visible:bg-well focus-visible:text-foreground")}>
                    {/* The drawing that was found, else the province's first. */}
                    <img src={iconSrc(e, e.icons[Math.max(at, 0)].id)} alt="" width={30} height={30} loading="lazy" decoding="async" className="size-[30px] flex-none" />
                    <span className="min-w-0 flex-1">
                      <span lang="vi" className="block truncate text-[13.5px] leading-[18px] font-semibold">{e.short}</span>
                      <span lang={at >= 0 ? "vi" : undefined} className="block truncate text-xs leading-[15px] font-medium text-muted-foreground">
                        {at >= 0 ? `${t("Has", "Có")}: ${e.icons[at].name}` : `${batchName(lang, e)} · v${e.version}`}
                      </span>
                    </span>
                  </a>
                )
              })}
            </div>
          )
        })}
        {!n && (
          <p className="px-2.5 pt-4 pb-3 text-[13.5px] leading-5 text-muted-foreground">
            {t("No province has that yet. ", "Chưa tỉnh nào có hình này. ")}
            <SiteLink to="request/?kind=icon" className="text-foreground underline underline-offset-3">{t("Ask for it", "Gửi yêu cầu")}</SiteLink>
          </p>
        )}
      </div>
    </aside>
  )
}
