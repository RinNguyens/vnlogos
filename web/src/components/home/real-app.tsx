// "See it in a real app": two phone-like cards. In each, a list of logos rolls down one row a beat
// (a wheel) past a marked row, and the logo on that row turns from grey to its colours: banks in a
// transfer screen's picker, tech logos in a stack list. Pointing at a wheel holds it; under reduced
// motion both stand still. The images load as the section comes near.
import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import { CheckIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { banks, catHref, techCount } from "@/lib/data"
import { LOCALE, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { num } from "./cta"
import { Head, Part } from "./head"
import { BEAT, useLoop, useOnScreen } from "./motion"
import { PickArt } from "./pick-art"
import type { Pick, Picks } from "./picks"

/** Rows on show, the height of one, and which of them is the marked one. */
const ROWS = 5, ROW = 52, MARK = 2

function Wheel({ rows, title, round, mark, delay, live, armed }: {
  rows: Pick[]; title: string; round?: boolean; mark?: ReactNode; /** When in the beat this wheel steps. */ delay: number; live: boolean; armed: boolean
}) {
  const t = useT()
  const n = rows.length
  const { p, go, hold } = useLoop(n, live, delay)
  if (n < ROWS) return null
  // The list is drawn twice and moves down: at p = 0 the window shows the second copy's first rows.
  const on = n + MARK - p
  return (
    <div className="w-full">
      <p className="mb-2 px-3.5 text-[13px] font-semibold text-muted-foreground">{title}</p>
      <div role="img" aria-label={`${title}: ${rows.map((r) => r.name).join(", ")}`} className="hp-wheel relative overflow-hidden" style={{ height: ROWS * ROW }}
        data-snap={go ? undefined : ""} onMouseEnter={() => hold(true)} onMouseLeave={() => hold(false)}>
        <span aria-hidden="true" className="absolute inset-x-0 flex items-center justify-end rounded-2xl bg-(--hp-tint) px-3.5" style={{ top: MARK * ROW, height: ROW }}>{mark}</span>
        <ul aria-hidden="true" className="hp-wheel-list relative" style={{ "--y": `${(p - n) * ROW}px` } as CSSProperties}>
          {[...rows, ...rows].map((r, i) => (
            <li key={i} data-on={i === on ? "" : undefined} className="flex items-center gap-3.5 px-3.5" style={{ height: ROW }}>
              <PickArt p={r} size={34} lazy={!armed} className={cn("size-[34px] flex-none object-contain", round && "rounded-full")} />
              <span className="hp-wheel-name min-w-0 flex-1 truncate text-[15px] leading-5 font-semibold">{r.name}</span>
              {r.tag && <span className="text-[13px] leading-[18px] font-medium text-muted-foreground">{t(r.tag[0], r.tag[1])}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Phone({ children, caption, width }: { children: ReactNode; caption: ReactNode; width: string }) {
  return (
    <figure className="flex flex-col gap-3 rounded-[30px] bg-muted p-2 pb-3.5">
      <div className="flex min-h-[316px] flex-1 items-center justify-center rounded-[23px] bg-card p-4 sm:p-6"><div className={cn("w-full", width)}>{children}</div></div>
      <figcaption className="px-3.5 text-center text-sm leading-5 font-medium text-pretty text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}

const more = "rounded-sm font-semibold text-foreground underline decoration-muted-foreground decoration-dotted underline-offset-4 outline-none hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

export function RealApp({ picks }: { picks: Picks }) {
  const t = useT()
  const locale = LOCALE[useLang()]
  const [ref, live] = useOnScreen<HTMLDivElement>("0px")
  // Images wait until the section is a screen away, then all load, the rows out of sight too.
  const [near, close] = useOnScreen<HTMLDivElement>("700px 0px")
  const [armed, setArmed] = useState(false)
  useEffect(() => { if (close) setArmed(true) }, [close])
  return (
    <Part aria-labelledby="app-title" gap="pt-14 md:pt-[104px]">
      <Head id="app-title" title={t("See it in a real app", "Nhìn thử trong app thật")} lead={t("Logos stay black and white until you need the colour.", "Logo đen trắng cho đến khi bạn cần đến màu.")} />
      <div ref={near}>
        <div ref={ref} className="mx-auto mt-8 grid max-w-[920px] gap-3.5 md:mt-11 md:grid-cols-2">
          <Phone width="max-w-[300px]" caption={t(<>{num(banks.length, locale)} banks, with <SiteLink to={catHref("Banks")} className={more}>round marks</SiteLink> for pickers.</>, <>{num(banks.length, locale)} ngân hàng, có <SiteLink to={catHref("Banks")} className={more}>bản tròn</SiteLink> cho danh sách chọn.</>)}>
            <Wheel rows={picks.banks} title={t("Transfer to a bank", "Chuyển đến ngân hàng")} round mark={<CheckIcon className="size-[18px]" />} delay={BEAT / 3} live={live} armed={armed} />
          </Phone>
          <Phone width="max-w-[330px]" caption={t(<>The code may still have bugs; the logos are right. <SiteLink to="logos/tech/" className={more}>{num(techCount, locale)} tech logos</SiteLink> are ready.</>, <>Code có thể còn bug, logo thì chuẩn. Có sẵn <SiteLink to="logos/tech/" className={more}>{num(techCount, locale)} logo công nghệ</SiteLink>.</>)}>
            <Wheel rows={picks.techs} title={t("What are you building with today", "Hôm nay build bằng gì")} delay={(BEAT * 2) / 3} live={live} armed={armed} />
          </Phone>
        </div>
      </div>
    </Part>
  )
}
