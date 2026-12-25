// An ecosystem as a tree: a stem down from the parent's card, a rail, and one column per business, each
// a small tray with a white head (the business, its company, how many logos) and its members under it,
// every member a link to its logo's page. The heads line up across the columns (subgrid).
import { Mark } from "@/components/group/mark"
import { SiteLink } from "@/components/site/site-link"
import { memberHref, memberOf, type Group } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** The entrance of the page's pieces; its keyframes are in group-page.tsx. Off under reduced motion. */
export const RISE = "motion-safe:animate-[eco-in_.5s_cubic-bezier(.2,.8,.2,1)_both]"

const line = "pointer-events-none absolute top-0 h-[22px] border-border"

export function GroupTree({ g }: { g: Group }) {
  const t = useT()
  const n = g.sections.length
  // Few businesses keep a column's width and sit in the middle; many share the row.
  const widest = n === 1 ? 420 : n <= 3 ? 330 : n <= 5 ? 250 : 0
  // A wide column lists its members two abreast.
  const pairs = n === 1 ? "grid-cols-2" : n === 2 ? "sm:grid-cols-2" : n === 3 ? "xl:grid-cols-2" : ""

  return (
    // A column is never narrower than its longest word (min-content), so no name breaks inside a word;
    // when the columns do not fit, on a phone or with many businesses, the tree scrolls sideways.
    <div className="-mx-4 overflow-x-auto px-4 pb-2.5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 lg:[scrollbar-color:var(--border)_transparent] lg:[scrollbar-width:thin]">
      <div className="mx-auto min-w-min" style={widest ? { maxWidth: n * widest + (n - 1) * 6 } : undefined}>
        <span className="mx-auto block h-6 w-0.5 bg-border" aria-hidden="true" />
        <div className="grid grid-rows-[auto_auto] gap-x-1.5" style={{ gridTemplateColumns: `repeat(${n}, minmax(min-content, 1fr))` }}>
          {g.sections.map((s, i) => {
            const [name, ...rest] = t(s.english, s.name).split(" · ")
            const k = s.members.length
            return (
              <section key={s.english} aria-label={t(s.english, s.name)} style={{ animationDelay: `${60 + i * 55}ms` }}
                className={cn("relative row-span-2 grid grid-rows-subgrid pt-[22px] max-lg:min-w-40", RISE)}>
                {/* The rail: a corner over the first and last column, a straight run and a drop over the ones between. */}
                {n > 1 && <i aria-hidden="true" className={cn(line, i === 0 ? "-right-[3px] left-[calc(50%-1px)] rounded-tl-[14px] border-t-2 border-l-2"
                  : i === n - 1 ? "right-[calc(50%-1px)] -left-[3px] rounded-tr-[14px] border-t-2 border-r-2" : "-inset-x-[3px] border-t-2")} />}
                {(n === 1 || (i > 0 && i < n - 1)) && <i aria-hidden="true" className="pointer-events-none absolute top-0 left-[calc(50%-1px)] h-[22px] w-0.5 bg-border" />}
                <div className="grid rounded-t-[24px] bg-muted px-[5px] pt-[5px]">
                  <div className="flex flex-col rounded-[19px] bg-card px-[13px] pt-3 pb-[11px]">
                    <h2 className="text-sm leading-[19px] font-bold">{name}</h2>
                    {rest.length > 0 && <p className="mt-0.5 text-[12.5px] leading-[17px] text-muted-foreground">{rest.join(" · ")}</p>}
                    <p className="mt-auto pt-2 text-[12.5px] leading-[17px] font-semibold text-muted-foreground">{k === 1 ? t("1 logo", "1 logo") : <>{k} {t("logos", "logo")}</>}</p>
                  </div>
                </div>
                <ul className={cn("grid gap-x-1 gap-y-px self-start rounded-b-[24px] bg-muted px-[5px] pt-1 pb-[5px]", k > 1 && pairs)}>
                  {s.members.map((id) => {
                    const m = memberOf(id)
                    return (
                      <li key={id}>
                        <SiteLink to={memberHref(id)}
                          className="group/m flex min-h-[42px] items-center gap-2 rounded-[14px] py-1.5 pr-[5px] pl-1.5 transition-colors outline-none hover:bg-card focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
                          <Mark entry={m} className="!size-7 transition-transform duration-[250ms] ease-[cubic-bezier(.34,1.56,.64,1)] group-hover/m:scale-[1.14] motion-reduce:transition-none motion-reduce:group-hover/m:scale-100" />
                          <span className={cn("leading-[17px] font-semibold", n >= 7 ? "text-[12.5px]" : "text-[13px]")}>{m.e.name}</span>
                        </SiteLink>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
