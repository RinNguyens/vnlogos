// The three-column layout of Docs and the text pages, like the old .docs grid: a sticky side menu
// (a collapsible menu on small screens), the page, and "On this page" built from its h2s, with the
// section in view marked aria-current="location" in both menus.
import { ChevronDownIcon } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { SiteLink } from "@/components/site/site-link"
import type { Head } from "@/components/text/parse"
import { cn } from "@/lib/utils"

export type SideLink = { text: string; hash?: string; to?: string; ext?: string; current?: boolean }
export type SideGroup = { title: string; links: SideLink[] }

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

const linkCls = "block rounded-md px-2.5 py-1.5 text-sm text-muted-foreground no-underline transition-colors hover:bg-muted hover:text-foreground [&[aria-current]]:bg-muted [&[aria-current]]:font-medium [&[aria-current]]:text-foreground"

export function DocShell({ sideLabel, toggle, groups, crumbs, title, intro, updated, heads, tocLabel, children }: {
  sideLabel: string; toggle: string; groups: SideGroup[]
  crumbs: string; title: string; intro: ReactNode; updated?: ReactNode
  heads: Head[]; tocLabel: string; children: ReactNode
}) {
  const current = useCurrent(heads.map((h) => h.id))
  const [open, setOpen] = useState(false)

  const sideLink = (l: SideLink) => {
    const on = l.hash ? l.hash === current : l.current
    const aria = on ? (l.hash ? ("location" as const) : ("page" as const)) : undefined
    if (l.hash) return <a key={l.hash} href={`#${l.hash}`} className={linkCls} aria-current={aria}>{l.text}</a>
    if (l.ext) return <a key={l.ext} href={l.ext} className={linkCls}>{l.text}</a>
    return <SiteLink key={l.to} to={l.to!} className={linkCls} aria-current={aria}>{l.text}</SiteLink>
  }

  return (
    <div className="mx-auto grid max-w-[1180px] border-x md:grid-cols-[210px_minmax(0,1fr)] lg:grid-cols-[220px_minmax(0,1fr)_190px]">
      <aside id="side" aria-label={sideLabel}
        className="sticky top-15 z-30 self-start border-b bg-background/90 backdrop-blur md:max-h-[calc(100vh-60px)] md:overflow-y-auto md:border-r md:border-b-0 md:bg-transparent md:backdrop-blur-none">
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger className="flex h-12 w-full items-center justify-between px-5 text-sm font-medium md:hidden" aria-controls="side-links">
            {toggle}
            <ChevronDownIcon className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
          </CollapsibleTrigger>
          <CollapsibleContent forceMount id="side-links"
            className="max-h-[70vh] overflow-y-auto px-3 pb-4 data-[state=closed]:hidden md:max-h-none md:px-3.5 md:py-7 md:data-[state=closed]:block"
            onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false) }}>
            {groups.map((g, i) => (
              <div key={g.title} role="group" aria-label={g.title} className={cn(i > 0 && "mt-5")}>
                <div className="mb-1.5 px-2.5 text-[11.5px] font-semibold tracking-[.06em] text-muted-foreground uppercase">{g.title}</div>
                {g.links.map(sideLink)}
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      </aside>

      <main id="main" className="doc min-w-0 px-5 pt-8 pb-24 sm:px-8 lg:px-12">
        <Breadcrumb aria-label={crumbs}>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink asChild><SiteLink to="">vnlogos</SiteLink></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{title}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-[40px]">{title}</h1>
        <p className="doc-intro mt-3 text-[16.5px] leading-relaxed text-pretty text-muted-foreground">{intro}</p>
        {updated && <p className="mt-2 font-mono text-xs text-muted-foreground">{updated}</p>}
        <div className="mt-8">{children}</div>
      </main>

      <nav aria-label={tocLabel} className="sticky top-15 hidden max-h-[calc(100vh-60px)] self-start overflow-y-auto px-3.5 py-9 lg:block">
        <div className="mb-2 text-xs font-medium text-muted-foreground">{tocLabel}</div>
        <div id="toc">
          {heads.map((h) => (
            <a key={h.id} href={`#${h.id}`} aria-current={h.id === current ? "location" : undefined}
              className="block border-l py-1 pl-3 text-[13px] text-muted-foreground transition-colors hover:text-foreground [&[aria-current]]:border-gold [&[aria-current]]:text-foreground">
              {h.text}
            </a>
          ))}
        </div>
      </nav>
    </div>
  )
}
