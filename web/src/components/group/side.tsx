// The sidebar of an ecosystem's page: every ecosystem as a link to its own page, in three sets, each
// row the parent's logo, the name and how many logos it holds. On a wide screen it stays beside the
// page and scrolls inside itself; on a narrow one it is one row of chips, scrolled sideways.
import { useLayoutEffect, useRef } from "react"
import { useRouter } from "@tanstack/react-router"
import { ChevronLeftIcon } from "lucide-react"
import { groupSets, kindName, shortName } from "@/components/group/kinds"
import { Mark } from "@/components/group/mark"
import { SiteLink } from "@/components/site/site-link"
import { groupHref, groups, memberCount, parentOf, type Group } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

// Each ecosystem is its own page, so the sidebar is drawn again on every move from one to the next.
// Where its list was scrolled is kept here and put back, so the list holds still under the pointer.
let kept: { x: number; y: number } | null = null

/** Brings the open row into view: where the list was, moved only as far as the row needs. */
function keepInView(list: HTMLElement) {
  // Not [aria-current]: while the router moves between two pages it still marks the row of the page being left.
  const row = list.querySelector<HTMLElement>("[data-open]")
  const first = !kept
  if (kept) { list.scrollLeft = kept.x; list.scrollTop = kept.y }
  if (!row) return
  // The set's name sticks to the top of the list and covers a row's height there.
  const head = 34, edge = 6
  if (list.scrollHeight > list.clientHeight) {
    const top = row.offsetTop, bottom = top + row.offsetHeight
    if (first && bottom > list.clientHeight - edge) list.scrollTop = top - (list.clientHeight - row.offsetHeight) / 2
    else if (top < list.scrollTop + head) list.scrollTop = top - head
    else if (bottom > list.scrollTop + list.clientHeight - edge) list.scrollTop = bottom - list.clientHeight + edge
  }
  if (list.scrollWidth > list.clientWidth) {
    const left = row.offsetLeft, right = left + row.offsetWidth
    if (first && right > list.clientWidth - edge) list.scrollLeft = left - (list.clientWidth - row.offsetWidth) / 2
    else if (left < list.scrollLeft + edge) list.scrollLeft = left - edge
    else if (right > list.scrollLeft + list.clientWidth - edge) list.scrollLeft = right - list.clientWidth + edge
  }
  kept = { x: list.scrollLeft, y: list.scrollTop }
}

/** `skipTo` is the id of the page's own content: the first stop of the keyboard jumps the list to it. */
export function GroupSide({ current, skipTo, className }: { current: Group; skipTo: string; className?: string }) {
  const t = useT()
  const list = useRef<HTMLDivElement>(null)
  const router = useRouter()
  useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    keepInView(el)
    // The router puts back, after the page is drawn, the scroll it kept for the list of the page before:
    // the open row is brought into view once more after it.
    return router.subscribe("onRendered", () => keepInView(el))
  }, [router])

  return (
    <nav aria-labelledby="h-eco-side" className={cn("min-w-0 rounded-[22px] bg-muted lg:sticky lg:top-[84px]", className)}>
      <a href={`#${skipTo}`} className="sr-only rounded-[17px] bg-primary text-center text-[13px] leading-5 font-semibold text-primary-foreground outline-none focus:not-sr-only focus:mx-[5px] focus:mt-[5px] focus:block focus:px-4 focus:py-2.5">
        {t("Skip the list of ecosystems", "Bỏ qua danh sách hệ sinh thái")}
      </a>
      {/* The white cap stands 5px in from the tray's edge: on a white page a cap flush with it would lose its top. */}
      <div className="mx-[5px] mt-[5px] flex items-center gap-1 rounded-[17px] bg-card py-[3px] pr-[9px] pl-[3px]">
        <SiteLink to="groups/" aria-label={t("All ecosystems", "Mọi hệ sinh thái")} title={t("All ecosystems", "Mọi hệ sinh thái")}
          className="grid size-[34px] flex-none place-items-center rounded-full transition-[background-color,scale] outline-none hover:bg-well focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 max-lg:size-10">
          <ChevronLeftIcon className="size-[17px]" aria-hidden="true" />
        </SiteLink>
        <h2 id="h-eco-side" className="flex-1 text-sm leading-5 font-semibold">{t("Ecosystems", "Hệ sinh thái")}</h2>
        <span className="text-xs font-medium text-muted-foreground tabular-nums">{groups.length}</span>
      </div>
      {/* Its height is the board's: 724px of rows and 5px under them, less on a short window so the tray ends 25px above its foot. */}
      <div ref={list} onScroll={(e) => { kept = { x: e.currentTarget.scrollLeft, y: e.currentTarget.scrollTop } }}
        className="relative flex gap-1 overflow-x-auto overscroll-contain px-[5px] pt-1 pb-[5px] [scrollbar-width:none] lg:block lg:max-h-[min(calc(100vh-159px),729px)] lg:overflow-x-hidden lg:overflow-y-auto lg:pt-0 lg:[scrollbar-color:var(--accent)_transparent] lg:[scrollbar-width:thin]">
        {groupSets.map((set) => (
          <div key={set.kind} role="group" aria-labelledby={`h-eco-${set.kind}`} className="contents lg:block">
            <h3 id={`h-eco-${set.kind}`} className="sticky top-0 z-1 hidden justify-between bg-muted px-2.5 pt-[11px] pb-[5px] text-xs leading-4 font-semibold text-muted-foreground lg:flex">
              <span>{kindName(t, set.kind)}</span><span className="font-medium tabular-nums">{set.groups.length}</span>
            </h3>
            {set.groups.map((x) => {
              const on = x.id === current.id
              return (
                <SiteLink key={x.id} to={groupHref(x)} aria-current={on ? "page" : undefined} data-open={on ? "" : undefined}
                  className={cn("flex min-h-11 flex-none items-center gap-2.5 rounded-[13px] py-[5px] pr-2.5 pl-1.5 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset lg:min-h-10",
                    on ? "bg-card text-foreground" : "text-muted-foreground hover:bg-well hover:text-foreground focus-visible:bg-well focus-visible:text-foreground")}>
                  <Mark entry={parentOf(x)} className="!size-7" />
                  <span className="text-[13.5px] leading-[18px] font-semibold whitespace-nowrap lg:min-w-0 lg:flex-1 lg:truncate">{shortName(x)}</span>
                  <span className="text-xs font-medium text-muted-foreground tabular-nums">{memberCount(x)}</span>
                </SiteLink>
              )
            })}
          </div>
        ))}
      </div>
    </nav>
  )
}
