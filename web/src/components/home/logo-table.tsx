// The hero's table: four rows (Vietnamese brands, tech, Web3, country flags), each a strip of logos that
// steps left once a beat and slips under the row's label. One column is in colour; the line under
// the table names its four logos, each a link to its page. Pointing at a column, or focusing it,
// holds the strip and moves the colour there. Still under reduced motion.
import { useState, type CSSProperties } from "react"
import { SiteLink } from "@/components/site/site-link"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { useLoop, useOnScreen } from "./motion"
import { PickArt } from "./pick-art"
import { pickName, type Pick } from "./picks"

/** Columns on show at once, and the one in colour while nothing is pointed at. */
const SHOWN = 7, MID = 3

const ART: Record<Pick["kind"], [size: number, className: string]> = {
  brand: [34, "size-[34px] rounded-[10px] ring-1 ring-(--hp-tint)"],
  tech: [30, "size-[30px] object-contain"],
  dish: [38, "aspect-square w-[min(38px,88%)]"],
  bank: [34, "size-[34px] rounded-full"],
  flag: [36, "aspect-[4/3] h-auto w-[min(36px,80%)] rounded-[5px] ring-1 ring-(--hp-tint)"],
}

export function LogoTable({ cols, total }: { cols: Pick[][]; /** "3,104 logos and icons" */ total: string }) {
  const t = useT()
  const lang = useLang()
  const n = cols.length
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const { p: h, go, hold } = useLoop(n, on, 0)
  const [hov, setHov] = useState<number | null>(null)
  if (!n) return null
  const twice = [...cols, ...cols]
  const act = Math.min(hov ?? h + MID, twice.length - 1)
  const pick = (i: number) => { hold(true); setHov(i) }
  const drop = () => { hold(false); setHov(null) }
  const rows = [t("Vietnam", "Việt Nam"), t("Tech", "Techs"), "Web3", t("Country flags", "Quốc kỳ")]
  return (
    <div ref={ref} className="max-w-[520px] min-w-0 flex-[1_1_440px] rounded-[26px] bg-muted">
      <div className="mx-1.5 mt-1.5 flex rounded-[20px] bg-card py-2.5 pr-1.5">
        <div className="w-[72px] flex-none pl-3 text-[11px] leading-[14px] font-semibold text-muted-foreground sm:w-[112px] sm:pl-5 sm:text-xs sm:whitespace-nowrap" aria-hidden="true">
          {rows.map((label, r) => (
            <div key={r} className="flex h-[60px] items-center">
              {/* Remounted on each step, so the label gives a small nod as its strip moves. */}
              <span key={`${h}${go}`} className={cn("inline-block origin-left", (h > 0 || !go) && "hp-blip")} style={{ animationDelay: `${0.35 + r * 0.07}s` }}>{label}</span>
            </div>
          ))}
        </div>
        <div role="group" aria-label={t("Logos in the library", "Logo trong thư viện")} className="hp-belt relative min-w-0 flex-1 overflow-hidden" data-snap={go ? undefined : ""}
          onMouseLeave={drop} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) drop() }}>
          <span aria-hidden="true" className="hp-pill absolute inset-y-0 rounded-[18px] bg-(--hp-tint)" style={{ left: `${((act - h) * 100) / SHOWN}%`, width: `${100 / SHOWN}%` }} />
          <div className="hp-belt-row relative flex" style={{ "--n": n, "--h": h } as CSSProperties}>
            {twice.map((col, i) => {
              const seen = i >= h && i < h + SHOWN
              return (
                <button key={i} type="button" className="hp-col" aria-label={col.map((p) => pickName(lang, p)).join(", ")} aria-pressed={i === act} aria-hidden={!seen} tabIndex={seen ? 0 : -1}
                  data-gone={i < h ? "" : undefined} onClick={() => pick(i)} onFocus={() => pick(i)} onMouseEnter={() => pick(i)}>
                  {col.map((p) => <span key={p.kind + p.id}><PickArt p={p} size={ART[p.kind][0]} className={ART[p.kind][1]} /></span>)}
                </button>
              )
            })}
          </div>
        </div>
      </div>
      {/* One line always, so the box keeps its height while the names change; long names are cut with an ellipsis. */}
      <div className="flex justify-between gap-4 px-5 py-[13px] text-[13px] leading-[18px] font-semibold">
        <span className="min-w-0 truncate" title={twice[act].map((p) => pickName(lang, p)).join(" · ")}>
          {twice[act].map((p, k) => (
            <span key={p.kind + p.id}>{k > 0 && " · "}<SiteLink to={p.to} className="outline-none hover:underline focus-visible:underline">{pickName(lang, p)}</SiteLink></span>
          ))}
        </span>
        <span className="flex-none whitespace-nowrap text-muted-foreground">{total}</span>
      </div>
    </div>
  )
}
