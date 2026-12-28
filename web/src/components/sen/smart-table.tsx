"use client"

// Smart Table: a data table that sorts by any column with the rows gliding to their new places, filters as you type and marks the match, selects rows for bulk actions, and pages through long lists.
// From SenUI (https://senui.app/components/smart-table/). MIT.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"

const css = `
.sen-smt{--sen-smt-line:color-mix(in oklab,currentColor 10%,transparent);--sen-smt-dim:color-mix(in oklab,currentColor 68%,transparent);--sen-smt-soft:color-mix(in oklab,currentColor 4%,transparent);--sen-smt-pad:12px;position:relative;box-sizing:border-box;width:100%;border:1px solid var(--sen-smt-line);border-radius:20px;background:var(--sen-smt-bg,Canvas);font-size:14px;line-height:1.4;text-align:left;overflow:hidden}
.sen-smt[data-density=compact]{--sen-smt-pad:7px;font-size:13px}
.sen-smt *{box-sizing:border-box}
.sen-smt-bar{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--sen-smt-line)}
.sen-smt-search{position:relative;flex:1;max-width:280px}
.sen-smt-search svg{position:absolute;left:10px;top:50%;width:15px;height:15px;margin-top:-7.5px;fill:none;stroke:var(--sen-smt-dim);stroke-width:2;stroke-linecap:round;pointer-events:none}
.sen-smt-q{width:100%;height:34px;padding:0 30px 0 32px;border:1px solid var(--sen-smt-line);border-radius:12px;background:none;color:inherit;font:inherit;font-size:13.5px;outline:none;transition:border-color .15s,box-shadow .15s}
.sen-smt-q::placeholder{color:var(--sen-smt-dim)}
.sen-smt-q:focus{border-color:color-mix(in oklab,var(--sen-smt-accent) 60%,transparent);box-shadow:0 0 0 3px color-mix(in oklab,var(--sen-smt-accent) 15%,transparent)}
.sen-smt-q::-webkit-search-cancel-button{display:none}
.sen-smt-qx{position:absolute;right:6px;top:50%;display:grid;place-items:center;width:22px;height:22px;margin-top:-11px;border:0;border-radius:6px;background:none;color:var(--sen-smt-dim);cursor:pointer;font-size:15px;line-height:1}
.sen-smt-qx:hover{background:var(--sen-smt-soft);color:inherit}
.sen-smt-count{margin-left:auto;color:var(--sen-smt-dim);font-size:12.5px;font-variant-numeric:tabular-nums}
.sen-smt-scroll{position:relative;overflow:auto;max-height:var(--sen-smt-h,none);overscroll-behavior:contain}
.sen-smt-t{width:100%;border-collapse:separate;border-spacing:0}
.sen-smt-t th{position:sticky;top:0;z-index:2;padding:9px var(--sen-smt-pad);background:var(--sen-smt-bg,Canvas);border-bottom:1px solid var(--sen-smt-line);color:var(--sen-smt-dim);font-size:12px;font-weight:600;letter-spacing:.01em;white-space:nowrap;transition:box-shadow .2s}
.sen-smt[data-scrolled] .sen-smt-t th{box-shadow:0 6px 12px -10px rgba(0,0,0,.35)}
.sen-smt-t td{padding:var(--sen-smt-pad);border-bottom:1px solid var(--sen-smt-line);vertical-align:middle;white-space:nowrap}
.sen-smt-t tbody tr:last-child td{border-bottom:0}
.sen-smt-t tbody tr{background:var(--sen-smt-bg,Canvas);transition:background .15s}
.sen-smt-t tbody tr:hover{background:color-mix(in oklab,currentColor 2.5%,var(--sen-smt-bg,Canvas))}
.sen-smt-t tbody tr[aria-selected=true]{background:color-mix(in oklab,var(--sen-smt-accent) 6%,var(--sen-smt-bg,Canvas))}
.sen-smt-t tbody tr[data-new]{animation:sen-smt-in .35s cubic-bezier(.16,1,.3,1) both}
.sen-smt-t [data-align=right]{text-align:right}
.sen-smt-t [data-align=center]{text-align:center}
.sen-smt-check{width:40px;padding-right:0!important}
.sen-smt-box{display:block;width:16px;height:16px;margin:0;accent-color:var(--sen-smt-accent);cursor:pointer}
.sen-smt-sort{display:inline-flex;align-items:center;gap:5px;margin:-4px -6px;padding:4px 6px;border:0;border-radius:8px;background:none;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;transition:background .15s,color .15s}
.sen-smt-sort:hover{background:var(--sen-smt-soft)}
.sen-smt-sort:focus-visible{outline:2px solid var(--sen-smt-accent);outline-offset:1px}
th[aria-sort=ascending] .sen-smt-sort,th[aria-sort=descending] .sen-smt-sort{color:var(--sen-smt-ink,CanvasText)}
.sen-smt-arrow{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:.35;transition:transform .3s cubic-bezier(.16,1,.3,1),opacity .2s}
.sen-smt-sort:hover .sen-smt-arrow{opacity:.7}
th[aria-sort=ascending] .sen-smt-arrow,th[aria-sort=descending] .sen-smt-arrow{opacity:1;color:var(--sen-smt-accent)}
th[aria-sort=descending] .sen-smt-arrow{transform:rotate(180deg)}
.sen-smt-num{font-variant-numeric:tabular-nums}
.sen-smt-dimtxt{color:var(--sen-smt-dim)}
.sen-smt-hit{padding:0 1px;border-radius:3px;background:color-mix(in oklab,var(--sen-smt-accent) 22%,transparent);color:inherit}
.sen-smt-pill{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 9px 0 7px;border-radius:999px;background:color-mix(in oklab,var(--c) 13%,transparent);color:color-mix(in oklab,var(--c) 70%,currentColor);font-size:12px;font-weight:600}
.sen-smt-pill i{width:6px;height:6px;border-radius:50%;background:var(--c)}
.sen-smt-person{display:inline-flex;align-items:center;gap:9px}
.sen-smt-av{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;background:hsl(var(--h) 55% 88%);color:hsl(var(--h) 50% 30%);font-size:10.5px;font-weight:700;letter-spacing:.02em;overflow:hidden}
.sen-smt-av img{width:100%;height:100%;object-fit:cover}
.sen-smt-empty{padding:44px 16px;text-align:center;color:var(--sen-smt-dim)}
.sen-smt-empty svg{display:block;width:34px;height:34px;margin:0 auto 10px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;opacity:.6}
.sen-smt-empty b{display:block;margin-bottom:8px;color:var(--sen-smt-ink,CanvasText);font-weight:600}
.sen-smt-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 12px;border:1px solid var(--sen-smt-line);border-radius:999px;background:none;color:inherit;font:500 12.5px/1 inherit;cursor:pointer;transition:border-color .15s,background .15s,opacity .15s}
.sen-smt-btn:hover:not(:disabled){border-color:currentColor}
.sen-smt-btn:disabled{opacity:.35;cursor:default}
.sen-smt-btn:focus-visible,.sen-smt-qx:focus-visible{outline:2px solid var(--sen-smt-accent);outline-offset:2px}
.sen-smt-foot{display:flex;align-items:center;gap:8px;padding:10px 14px;border-top:1px solid var(--sen-smt-line);color:var(--sen-smt-dim);font-size:12.5px;font-variant-numeric:tabular-nums}
.sen-smt-foot .sen-smt-sp{flex:1}
.sen-smt-icon{width:30px;padding:0}
.sen-smt-icon svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.sen-smt-sel{position:absolute;left:50%;bottom:14px;z-index:5;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 14px;border-radius:999px;background:var(--sen-smt-ink,CanvasText);color:var(--sen-smt-bg,Canvas);box-shadow:0 16px 36px -12px rgba(0,0,0,.45);font-size:13px;white-space:nowrap;transform:translate(-50%,calc(100% + 24px));opacity:0;pointer-events:none;transition:transform .45s cubic-bezier(.16,1,.3,1),opacity .25s}
.sen-smt-sel[data-on]{transform:translate(-50%,0);opacity:1;pointer-events:auto}
.sen-smt-sel b{margin-right:4px;font-weight:650;font-variant-numeric:tabular-nums}
.sen-smt-sel .sen-smt-btn{border-color:color-mix(in oklab,currentColor 25%,transparent);height:28px}
.sen-smt-sel .sen-smt-btn:hover{border-color:currentColor;background:color-mix(in oklab,currentColor 10%,transparent)}
.sen-smt-sel .sen-smt-all{border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;opacity:.75;cursor:pointer}
.sen-smt-sel .sen-smt-x{display:grid;place-items:center;width:28px;height:28px;border:0;border-radius:50%;background:color-mix(in oklab,currentColor 12%,transparent);color:inherit;cursor:pointer;font-size:15px;line-height:1}
.sen-smt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.sen-smt[data-stack] .sen-smt-t,.sen-smt[data-stack] .sen-smt-t>*{display:block}
.sen-smt[data-stack] colgroup{display:none}
.sen-smt[data-stack] thead tr{display:flex;align-items:center;gap:2px;overflow-x:auto;scrollbar-width:none;padding:6px 10px;border-bottom:1px solid var(--sen-smt-line)}
.sen-smt[data-stack] th{position:static;flex:none;padding:4px 8px;border:0;box-shadow:none!important}
.sen-smt[data-stack] tbody tr{position:relative;display:block;padding:10px 14px;border-bottom:1px solid var(--sen-smt-line)}
.sen-smt[data-stack] tbody tr:last-child{border-bottom:0}
.sen-smt[data-stack] td{display:flow-root;width:auto;padding:2px 0;border:0;white-space:normal;text-align:right;overflow-wrap:anywhere}
.sen-smt[data-stack] td::before{content:attr(data-label);float:left;margin-right:12px;color:var(--sen-smt-dim);font-size:12px;line-height:22px}
.sen-smt[data-stack] td[data-lead]{padding-right:36px;text-align:left;font-weight:600}
.sen-smt[data-stack] td[data-lead]::before,.sen-smt[data-stack] .sen-smt-check::before{content:none}
.sen-smt[data-stack] td.sen-smt-check{position:absolute;top:8px;right:10px;padding:0}
.sen-smt[data-stack] .sen-smt-sel{max-width:calc(100% - 20px);overflow-x:auto;scrollbar-width:none}
@keyframes sen-smt-in{from{opacity:0;transform:translateY(4px)}}
@media (pointer:coarse),(max-width:820px){.sen-smt-box{width:24px;height:24px}.sen-smt-q{font-size:16px}}
@media (prefers-reduced-motion:reduce){.sen-smt *{animation:none!important;transition:none!important}}
`

export type ColumnType = "text" | "number" | "date" | "status" | "person"
export type Person = { name: string; image?: string }
export type Row = { id: string } & Record<string, unknown>

export type Column<T extends Row = Row> = {
  /** The field in each row. */
  key: string
  label: string
  /** How the cell is drawn and sorted. */
  type?: ColumnType
  align?: "left" | "right" | "center"
  /** Width, as any CSS length. */
  width?: string | number
  /** Can be sorted by its header. Default true. */
  sortable?: boolean
  /** For number columns: Intl.NumberFormat options. */
  format?: Intl.NumberFormatOptions
  /** Draw the cell yourself. */
  render?: (row: T) => ReactNode
}

export type SmartTableProps<T extends Row = Row> = {
  columns: Column<T>[]
  rows: T[]
  /** Rows per page. 0 shows them all. */
  pageSize?: number
  /** Buttons in the bar that appears when rows are selected. */
  actions?: { label: string; onClick: (ids: string[]) => void }[]
  /** Rows can be selected with checkboxes. */
  selectable?: boolean
  /** Comfortable or compact rows. */
  density?: "comfortable" | "compact"
  /** Colours of status values; others get a colour of their own from a calm set. */
  statuses?: Record<string, string>
  /** Height of the scrolling body, so the header sticks. Leave out to grow with the rows. */
  height?: number
  /** Narrower than this many pixels, each row becomes a card. Default 112 per column. */
  stackBelow?: number
  /** Locale for numbers, dates and sorting. */
  locale?: string
  /** Colour of focus, selection, sort arrows and matches. */
  accent?: string
  /** Called with the selected ids whenever they change. */
  onSelectionChange?: (ids: string[]) => void
  /** Words, for other languages. {n}, {from}, {to}, {total} and {q} are filled in. */
  labels?: Partial<Record<"search" | "rows" | "selected" | "selectAll" | "selectPage" | "selectRow" | "clear" | "empty" | "emptyHint" | "clearSearch" | "prev" | "next" | "range" | "sortedAsc" | "sortedDesc", string>>
  className?: string
  style?: CSSProperties
}

const LABELS = {
  search: "Search", rows: "{n} rows", selected: "{n} selected", selectAll: "Select all {total}", selectPage: "Select this page", selectRow: "Select row", clear: "Clear selection",
  empty: "Nothing matches “{q}”", emptyHint: "Try a shorter word, or clear the search.", clearSearch: "Clear search", prev: "Previous page", next: "Next page", range: "{from}–{to} of {total}",
  sortedAsc: "Sorted by {col}, ascending", sortedDesc: "Sorted by {col}, descending",
}
const TONES = ["#2f6feb", "#2b8a3e", "#e8590c", "#c92a2a", "#7048e8", "#0c8599"]
/** Search ignores case and Vietnamese accents: "ca phe" finds "Cà phê". */
const foldChar = (c: string) => c.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase()
const graphemes = (s: string) => [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(s)].map((g) => g.segment)
const fold = (s: string) => graphemes(s).map(foldChar).join("")
const hue = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return (h % 12) * 30 }
const personOf = (v: unknown): Person => (typeof v === "string" ? { name: v } : (v as Person) ?? { name: "" })
const initials = (name: string) => name.trim().split(/\s+/).filter(Boolean).map((w) => graphemes(w)[0]).slice(-2).join("").toUpperCase()
const fill = (s: string, m: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(m[k] ?? ""))

/** The text with the query marked, matched without accents but shown as written. */
function Marked({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>
  const chars = graphemes(text)
  const folded = chars.map(foldChar)
  const flat = folded.join("")
  const at = flat.indexOf(q)
  if (at < 0) return <>{text}</>
  let pos = 0, s = -1, e = -1
  for (let i = 0; i < chars.length; i++) {
    if (s < 0 && pos + folded[i].length > at) s = i
    pos += folded[i].length
    if (pos >= at + q.length) { e = i + 1; break }
  }
  if (s < 0 || e < 0) return <>{text}</>
  return <>{chars.slice(0, s).join("")}<mark className="sen-smt-hit">{chars.slice(s, e).join("")}</mark>{chars.slice(e).join("")}</>
}

const Arrow = () => <svg className="sen-smt-arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5V2.5M3 5.5l3-3 3 3" /></svg>

export function SmartTable<T extends Row = Row>({ columns, rows, pageSize = 10, actions = [], selectable = true, density = "comfortable", statuses = {}, height, stackBelow, locale = "en", accent = "#c2255c", onSelectionChange, labels, className, style }: SmartTableProps<T>) {
  const L = { ...LABELS, ...labels }
  const uid = useId().replace(/[^\w-]/g, "")
  const [q, setQ] = useState("")
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null)
  const [page, setPage] = useState(0)
  const [sel, setSel] = useState<Set<string>>(() => new Set())
  const [scrolled, setScrolled] = useState(false)
  const [said, setSaid] = useState("")
  const body = useRef<HTMLTableSectionElement>(null)
  const allBox = useRef<HTMLInputElement>(null)
  const places = useRef(new Map<string, number>())

  const collator = useMemo(() => new Intl.Collator(locale, { numeric: true, sensitivity: "base" }), [locale])
  const fmts = useMemo(() => new Map(columns.map((c) => [c.key, c.type === "date" ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }) : new Intl.NumberFormat(locale, c.format)])), [columns, locale])
  const needle = fold(q.trim())

  const textOf = (c: Column<T>, v: unknown) => c.type === "person" ? personOf(v).name : v == null ? "" : String(v)
  const shown = useMemo(() => {
    let list = needle ? rows.filter((r) => columns.some((c) => c.type !== "date" && fold(textOf(c, r[c.key])).includes(needle))) : rows.slice()
    if (sort) {
      const c = columns.find((x) => x.key === sort.key)
      const k = sort.dir === "asc" ? 1 : -1
      list = list.slice().sort((a, b) => {
        const x = a[sort.key], y = b[sort.key]
        if (c?.type === "number") return ((Number(x) || 0) - (Number(y) || 0)) * k
        if (c?.type === "date") return (Date.parse(String(x)) - Date.parse(String(y))) * k
        return collator.compare(textOf(c!, x), textOf(c!, y)) * k
      })
    }
    return list
    // textOf only reads its arguments, so it is left out of the deps.
  }, [rows, columns, needle, sort, collator])

  const pages = pageSize > 0 ? Math.max(1, Math.ceil(shown.length / pageSize)) : 1
  const p = Math.min(page, pages - 1)
  const view = pageSize > 0 ? shown.slice(p * pageSize, p * pageSize + pageSize) : shown
  const onPage = view.filter((r) => sel.has(r.id)).length
  const ids = view.map((r) => r.id).join("|")

  useEffect(() => { if (allBox.current) allBox.current.indeterminate = onPage > 0 && onPage < view.length }, [onPage, view.length])
  useEffect(() => { onSelectionChange?.([...sel]) }, [sel])

  // FLIP: each row starts where it stood before the change and glides to its new place.
  useLayoutEffect(() => {
    const tb = body.current
    if (!tb) return
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const next = new Map<string, number>()
    for (const tr of Array.from(tb.querySelectorAll<HTMLTableRowElement>("tr[data-id]"))) {
      const id = tr.dataset.id!, top = tr.offsetTop
      next.set(id, top)
      const was = places.current.get(id)
      if (was == null) { if (places.current.size && !still) { tr.removeAttribute("data-new"); void tr.offsetWidth; tr.setAttribute("data-new", "") } continue }
      const dy = was - top
      if (!dy || still) continue
      tr.style.transition = "none"
      tr.style.transform = `translateY(${dy}px)`
      void tr.offsetWidth
      tr.style.transition = "transform .5s cubic-bezier(.16,1,.3,1)"
      tr.style.transform = ""
      tr.addEventListener("transitionend", () => { tr.style.transition = "" }, { once: true })
    }
    places.current = next
  }, [ids])

  const toggleSort = (c: Column<T>) => {
    const next = !sort || sort.key !== c.key ? { key: c.key, dir: "asc" as const } : sort.dir === "asc" ? { key: c.key, dir: "desc" as const } : null
    setSort(next)
    setPage(0)
    setSaid(next ? fill(next.dir === "asc" ? L.sortedAsc : L.sortedDesc, { col: c.label }) : "")
  }
  const flip = (id: string) => setSel((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n })
  const flipPage = () => setSel((s) => { const n = new Set(s); const all = view.every((r) => n.has(r.id)); for (const r of view) { if (all) n.delete(r.id); else n.add(r.id) } return n })
  const cell = (c: Column<T>, r: T) => {
    if (c.render) return c.render(r)
    const v = r[c.key]
    if (v == null || v === "") return <span className="sen-smt-dimtxt">—</span>
    switch (c.type) {
      case "number": return <span className="sen-smt-num">{(fmts.get(c.key) as Intl.NumberFormat).format(Number(v))}</span>
      case "date": { const t = Date.parse(String(v)); return <span className="sen-smt-num">{Number.isNaN(t) ? String(v) : (fmts.get(c.key) as Intl.DateTimeFormat).format(t)}</span> }
      case "status": { const s = String(v); return <span className="sen-smt-pill" style={{ "--c": statuses[s] ?? TONES[(hue(s) / 30) % TONES.length] } as CSSProperties}><i />{s}</span> }
      case "person": {
        const who = personOf(v)
        return <span className="sen-smt-person"><span className="sen-smt-av" aria-hidden="true" style={{ "--h": hue(who.name) } as CSSProperties}>{who.image ? <img src={who.image} alt="" /> : initials(who.name)}</span><Marked text={who.name} q={needle} /></span>
      }
      default: return <Marked text={String(v)} q={needle} />
    }
  }
  const align = (c: Column<T>) => c.align ?? (c.type === "number" ? "right" : "left")

  // Too narrow for every column side by side: each row becomes a card of label and value.
  const box = useRef<HTMLDivElement>(null), [stack, setStack] = useState(false)
  const need = stackBelow ?? columns.length * 112 + (selectable ? 40 : 0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setStack(e.contentRect.width < need))
    ro.observe(el)
    return () => ro.disconnect()
  }, [need])

  return (
    <div ref={box} className={`sen-smt${className ? " " + className : ""}`} data-density={density} data-stack={stack || undefined} data-scrolled={scrolled || undefined}
      style={{ "--sen-smt-accent": `var(--sen-smt-a, ${accent})`, "--sen-smt-h": height ? `${height}px` : undefined, ...style } as CSSProperties}>
      <style href="sen-smart-table" precedence="default">{css}</style>
      <div className="sen-smt-bar">
        <div className="sen-smt-search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
          <input className="sen-smt-q" type="search" value={q} placeholder={L.search} aria-label={L.search} aria-controls={`${uid}-t`}
            onChange={(e) => { setQ(e.target.value); setPage(0) }} onKeyDown={(e) => { if (e.key === "Escape" && q) { e.preventDefault(); setQ("") } }} />
          {q ? <button type="button" className="sen-smt-qx" aria-label={L.clearSearch} onClick={() => setQ("")}>×</button> : null}
        </div>
        <span className="sen-smt-count" aria-live="polite">{fill(L.rows, { n: shown.length })}</span>
      </div>
      <div className="sen-smt-scroll" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 0)}>
        <table className="sen-smt-t" id={`${uid}-t`} aria-rowcount={shown.length + 1}>
          <colgroup>
            {selectable ? <col style={{ width: 40 }} /> : null}
            {columns.map((c) => <col key={c.key} style={{ width: c.width }} />)}
          </colgroup>
          <thead>
            <tr>
              {selectable ? <th className="sen-smt-check" scope="col"><input ref={allBox} type="checkbox" className="sen-smt-box" aria-label={L.selectPage} checked={view.length > 0 && onPage === view.length} disabled={!view.length} onChange={flipPage} /></th> : null}
              {columns.map((c) => {
                const on = sort?.key === c.key
                return (
                  <th key={c.key} scope="col" data-align={align(c)} aria-sort={on ? (sort.dir === "asc" ? "ascending" : "descending") : c.sortable === false ? undefined : "none"}>
                    {c.sortable === false ? c.label : <button type="button" className="sen-smt-sort" onClick={() => toggleSort(c)}>{align(c) === "right" ? <><Arrow />{c.label}</> : <>{c.label}<Arrow /></>}</button>}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody ref={body}>
            {view.map((r, i) => (
              <tr key={r.id} data-id={r.id} aria-selected={selectable ? sel.has(r.id) : undefined} aria-rowindex={p * Math.max(pageSize, 0) + i + 2}>
                {selectable ? <td className="sen-smt-check"><input type="checkbox" className="sen-smt-box" aria-label={`${L.selectRow} ${textOf(columns[0], r[columns[0].key])}`} checked={sel.has(r.id)} onChange={() => flip(r.id)} /></td> : null}
                {columns.map((c, k) => <td key={c.key} data-align={align(c)} data-label={c.label} data-lead={k === 0 || undefined}>{cell(c, r)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {!view.length ? (
          <div className="sen-smt-empty" role="status">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4M8.5 11h5" /></svg>
            <b>{fill(L.empty, { q: q.trim() })}</b>
            {L.emptyHint}
            {q ? <div style={{ marginTop: 12 }}><button type="button" className="sen-smt-btn" onClick={() => setQ("")}>{L.clearSearch}</button></div> : null}
          </div>
        ) : null}
      </div>
      {pageSize > 0 && shown.length > pageSize ? (
        <div className="sen-smt-foot">
          <span>{fill(L.range, { from: p * pageSize + 1, to: Math.min(shown.length, (p + 1) * pageSize), total: shown.length })}</span>
          <span className="sen-smt-sp" />
          <button type="button" className="sen-smt-btn sen-smt-icon" aria-label={L.prev} disabled={p === 0} onClick={() => setPage(p - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
          <button type="button" className="sen-smt-btn sen-smt-icon" aria-label={L.next} disabled={p >= pages - 1} onClick={() => setPage(p + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
      ) : null}
      {selectable ? (
        <div className="sen-smt-sel" data-on={sel.size > 0 || undefined} role="toolbar" aria-label={fill(L.selected, { n: sel.size })} aria-hidden={sel.size ? undefined : true}>
          <b>{fill(L.selected, { n: sel.size })}</b>
          {onPage === view.length && view.length > 0 && sel.size < shown.length ? <button type="button" className="sen-smt-all" tabIndex={sel.size ? 0 : -1} onClick={() => setSel(new Set(shown.map((r) => r.id)))}>{fill(L.selectAll, { total: shown.length })}</button> : null}
          {actions.map((a) => <button key={a.label} type="button" className="sen-smt-btn" tabIndex={sel.size ? 0 : -1} onClick={() => a.onClick([...sel])}>{a.label}</button>)}
          <button type="button" className="sen-smt-x" aria-label={L.clear} tabIndex={sel.size ? 0 : -1} onClick={() => setSel(new Set())}>×</button>
        </div>
      ) : null}
      <span className="sen-smt-sr" aria-live="polite">{said}</span>
    </div>
  )
}
