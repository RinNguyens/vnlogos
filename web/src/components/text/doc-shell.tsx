// The layout of Docs and the text pages: a side tray (a search field on Docs, then the links in
// their groups, scrolling inside itself and pinned beside the page) and the page, which opens with
// a small line saying where you are, the title and the intro. The section in view is marked
// aria-current="location" and kept in sight in the list. Under 861px the links are one strip pinned
// under the header, scrolled sideways.
import { SearchIcon } from "lucide-react"
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { SiteLink } from "@/components/site/site-link"
import { fold } from "@/lib/data"
import { cn } from "@/lib/utils"

export type SideLink = { text: string; hash?: string; to?: string; ext?: string; current?: boolean }
/** `wide` keeps a group out of the strip on small screens (a text page's own sections: the strip is for moving between pages). */
export type SideGroup = { title: string; links: SideLink[]; wide?: boolean }
/** Search over the hash links: `hay` is each section's text, folded (lower case, no accents), by its id. */
export type SideSearch = { label: string; none: ReactNode; hay: Record<string, string> }

/** The id of the h2 in view: the last one above 140 px, or the last of all at the bottom of the page. */
export function useCurrent(ids: string[]) {
  const [current, setCurrent] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    const mark = () => {
      let c = els[0].id
      for (const h of els) if (h.getBoundingClientRect().top < 140) c = h.id
      if (innerHeight + scrollY >= document.body.scrollHeight - 4) c = els[els.length - 1].id
      setCurrent(c)
    }
    mark()
    addEventListener("scroll", mark, { passive: true })
    addEventListener("resize", mark, { passive: true })
    return () => { removeEventListener("scroll", mark); removeEventListener("resize", mark) }
  }, [ids.join(" ")])
  return current
}

// A row of the list: the white pill is the page you are on, or the section in view.
const linkCls = "block rounded-[12px] px-2.5 py-[7.5px] text-[13.5px] leading-[19px] font-semibold text-muted-foreground no-underline outline-none transition-colors hover:bg-well hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset max-[860px]:flex max-[860px]:min-h-10 max-[860px]:shrink-0 max-[860px]:items-center max-[860px]:whitespace-nowrap [&[aria-current]]:bg-card [&[aria-current]]:text-foreground"

export function DocShell({ sideLabel, groups, search, kicker, title, intro, updated, leads, children }: {
  sideLabel: string; groups: SideGroup[]; search?: SideSearch
  /** The small line over the title: where the page is ("Docs · Getting started · 1 / 23"). */
  kicker: string; title: string; intro: ReactNode; updated?: ReactNode
  /** Docs: every h2 is a topic with a head of its own, and the page's head stands for the first one. */
  leads?: boolean; children: ReactNode
}) {
  const ids = useMemo(() => groups.flatMap((g) => g.links.flatMap((l) => (l.hash ? [l.hash] : []))), [groups])
  const current = useCurrent(ids)
  const [q, setQ] = useState("")
  const list = useRef<HTMLDivElement>(null)
  // On a small screen the field and the strip are one tray until the strip pins under the header
  // and the field scrolls away behind it: from then on the strip is a tray of its own.
  const field = useRef<HTMLDivElement>(null)
  const [alone, setAlone] = useState(false)
  useEffect(() => {
    const el = field.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setAlone(!e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The words typed, each of which a topic must hold in its title or its text; a topic whose title
  // holds them all comes first in its group.
  const words = fold(q).split(/\s+/).filter(Boolean)
  const shown = useMemo(() => {
    if (!search || !words.length) return groups
    const inTitle = (l: SideLink) => words.every((w) => fold(l.text).includes(w))
    const hit = (l: SideLink) => !!l.hash && words.every((w) => `${fold(l.text)} ${search.hay[l.hash!] ?? ""}`.includes(w))
    return groups
      .map((g) => ({ ...g, links: g.links.filter(hit).sort((a, b) => Number(inTitle(b)) - Number(inTitle(a))) }))
      .filter((g) => g.links.length)
  }, [groups, search, words.join(" ")])

  // Keep the marked row in sight: the list scrolls down a column on a wide screen, along a strip
  // on a small one. Only the list moves, never the page.
  useEffect(() => {
    const box = list.current, row = box?.querySelector<HTMLElement>('[aria-current="location"]')
    if (!box || !row) return
    const b = box.getBoundingClientRect(), r = row.getBoundingClientRect()
    if (r.top < b.top + 36) box.scrollTop -= b.top + 36 - r.top
    else if (r.bottom > b.bottom - 6) box.scrollTop += r.bottom - b.bottom + 6
    if (r.left < b.left + 24) box.scrollLeft -= b.left + 24 - r.left
    else if (r.right > b.right - 24) box.scrollLeft += r.right - b.right + 24
  }, [current])

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape" && q) { e.preventDefault(); setQ("") }
    // Enter opens the best topic found: one whose title holds the words, else the first (not while an input method is still composing a word).
    const found = shown.flatMap((g) => g.links)
    const first = (found.find((l) => words.every((w) => fold(l.text).includes(w))) ?? found.at(0))?.hash
    if (e.key === "Enter" && !e.nativeEvent.isComposing && words.length && first) {
      e.preventDefault()
      history.replaceState(history.state, "", `#${first}`)
      document.getElementById(first)?.scrollIntoView()
    }
  }

  const sideLink = (l: SideLink) => {
    const on = l.hash ? l.hash === current : l.current
    const aria = on ? (l.hash ? ("location" as const) : ("page" as const)) : undefined
    if (l.hash) return <a key={l.hash} href={`#${l.hash}`} className={linkCls} aria-current={aria}>{l.text}</a>
    if (l.ext) return <a key={l.ext} href={l.ext} className={linkCls}>{l.text}</a>
    return <SiteLink key={l.to} to={l.to!} className={linkCls} aria-current={aria}>{l.text}</SiteLink>
  }

  return (
    <div className="mx-auto max-w-frame px-4 font-medium sm:px-6 2xl:px-12">
      <div className="mx-auto max-w-[1216px] items-start gap-11 pt-[30px] pb-[72px] min-[861px]:flex">
        {/* On a small screen the two wrappers step aside (display: contents), so the strip can pin to the page itself. */}
        <div className="contents min-[861px]:sticky min-[861px]:top-[76px] min-[861px]:block min-[861px]:w-[230px] min-[861px]:shrink-0">
          {/* flow-root: the field's margin stays inside the tray, so a white cap never touches the tray's edge. */}
          <div className="contents rounded-[22px] bg-muted min-[861px]:flow-root">
            {search && (
              <div ref={field} className="px-[5px] pt-[5px] max-[860px]:relative max-[860px]:z-[31] max-[860px]:-mb-2 max-[860px]:rounded-t-[22px] max-[860px]:bg-muted">
                <label className="flex h-10 items-center gap-[9px] rounded-[17px] bg-card px-3 text-muted-foreground focus-within:relative focus-within:z-10 focus-within:shadow-[inset_0_0_0_2px_var(--foreground)]">
                  <SearchIcon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">{search.label}</span>
                  <input type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder={search.label} autoComplete="off" spellCheck={false}
                    className="h-10 min-w-0 flex-1 border-0 bg-transparent px-0.5 text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:grayscale" />
                </label>
              </div>
            )}
            <nav id="side" aria-label={sideLabel}
              className={cn(!search && "max-[860px]:-mt-2", "max-[860px]:sticky max-[860px]:top-16 max-[860px]:z-30 max-[860px]:-mx-4 max-[860px]:bg-background/85 max-[860px]:px-4 max-[860px]:py-2 max-[860px]:backdrop-blur-xl max-[860px]:backdrop-saturate-150 sm:max-[860px]:-mx-6 sm:max-[860px]:px-6")}>
              {/* The list is as tall as the first screen leaves it under the field, and no taller than the canvas draws it. */}
              <div ref={list}
                className={cn("doc-side-list relative overflow-auto rounded-b-[22px] max-[860px]:flex max-[860px]:gap-1 max-[860px]:bg-muted max-[860px]:p-[5px] max-[860px]:transition-[border-radius] min-[861px]:px-[5px] min-[861px]:pb-[5px]",
                  search ? "min-[861px]:max-h-[min(100vh-171px,721px)]" : "rounded-t-[22px] min-[861px]:max-h-[min(100vh-126px,766px)]",
                  alone && "max-[860px]:rounded-t-[22px]")}>
                {shown.map((g) => (
                  <div key={g.title} role="group" aria-label={g.title} className={g.wide ? "max-[860px]:hidden" : "max-[860px]:contents"}>
                    <div className="sticky top-0 z-[1] bg-muted px-2.5 pt-3 pb-[5px] text-xs leading-4 font-semibold text-muted-foreground max-[860px]:hidden">{g.title}</div>
                    {g.links.map(sideLink)}
                  </div>
                ))}
                {search && !shown.length && <p className="px-2.5 pt-4 pb-3 text-[13.5px] leading-5 text-muted-foreground max-[860px]:py-2.5">{search.none}</p>}
              </div>
            </nav>
          </div>
        </div>

        <main id="main" className="doc min-w-0 flex-1 max-[860px]:mt-4">
          <p className="text-[13.5px] leading-5 font-semibold text-muted-foreground">{kicker}</p>
          <h1 className="mt-1 text-[34px] leading-[1.1] font-bold tracking-[-1.4px] text-balance min-[861px]:text-[46px]">{title}</h1>
          <p className="doc-intro mt-3.5 max-w-[68ch] text-lg leading-[29px] text-pretty text-muted-foreground">{intro}</p>
          {updated && <p className="mt-2.5 font-mono text-xs text-muted-foreground">{updated}</p>}
          {/* Docs go straight on to the quick start; a text page leaves a section's gap before its first heading. */}
          <div className={leads ? "doc-leads mt-[26px]" : "mt-9 min-[861px]:mt-11"}>{children}</div>
        </main>
      </div>
    </div>
  )
}
