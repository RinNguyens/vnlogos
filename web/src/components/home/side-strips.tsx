// The two faint strips beside the page on a wide screen (1401px and up): three columns of small line
// icons, fading toward the page and toward the bottom, and among them every running sponsor's logo
// in full colour, each a link to the sponsor. Now and then a sponsor trades places with the icon
// next to it. Where each thing stands is drawn by lot, so the strips are dealt in the browser, after
// the sponsor list has settled: the prerendered page has two empty boxes, out of the layout. The
// same sponsors are in the tray further down, so the keyboard skips these copies. In the left strip the
// way to send in a logo (/request/) is one of the pieces: two cells wide, it wanders among the rest.
import { useEffect, useRef, useState } from "react"
import { PILL } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { SponsorLink, SponsorLogo, useSponsorList } from "@/components/site/sponsor-card"
import type { Sponsor } from "@/content/sponsor"
import { maskVar } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { useBeat, useOnScreen } from "./motion"

// Line icons from every region and the nationwide sets (/logos/lines/<id>.svg). One that is not in
// the library draws nothing: a mask with no image is empty.
const ICONS = `khue-van-cac chua-mot-cot ho-guom cau-long-bien non-ngua-phu-gia pho-ha-noi trang-an tam-coc hang-mua gom-bat-trang
cau-rong-da-nang chua-cau-hoi-an ngo-mon-hue cau-truong-tien den-long-hoi-an cho-ben-thanh nha-tho-duc-ba-sai-gon buu-dien-sai-gon ca-phe-phin-sai-gon dua-hanh
trong-dong-ngoc-lu dan-bau dan-nguyet sao-truc trong-com nha-rong-kon-klor voi-buon-don ca-phe-buon-ma-thuot cong-chieng-dak-lak nha-dai-e-de
thap-ba-po-nagar gom-bau-truc nho-ninh-thuan tra-sen hai-dang-ke-ga thanh-long-binh-thuan cho-noi-cai-rang keo-dua-ben-tre cau-khi-vinh-trach mui-ca-mau
banh-chung-tet cay-neu-tet bao-li-xi canh-dao-tet mai-vang-tet ruong-bac-thang-mu-cang-chai khen-mong-tua-chua tam-giac-mach-ha-giang dinh-fansipan thac-ban-gioc
yen-sao-khanh-hoa hon-trong-mai-ha-long ngoc-trai-phu-quoc vai-thieu-luc-ngan quan-ho-bac-ninh roi-nuoc de-dong-ho hang-son-doong thap-nhan ghe-ngo-soc-trang`.split(/\s+/)

// A strip is 3 cells by 9, 46px apart; a cell is numbered row by row from the top left.
const WIDE = 3, CELLS = 27, PITCH = 46
/** Sponsors may not stand side by side, which leaves room for this many in a strip. */
const MOST = 12

/**
 * Where everything stands: `sp[i]` is the cell of sponsor i, `li[k]` the cell of the line icon
 * `ids[k]`. The button, where there is one, is on `bt` and the cell to its right, and came from `was`.
 */
type Deal = { sp: number[]; li: number[]; ids: number[]; bt?: number; was?: number }
const under = (bt: number | undefined, a: number) => bt !== undefined && (a === bt || a === bt + 1)

const near = (a: number) => [a % WIDE ? a - 1 : -1, a % WIDE < WIDE - 1 ? a + 1 : -1, a - WIDE, a + WIDE].filter((c) => c >= 0 && c < CELLS)
function mix(n: number) {
  const l = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]] }
  return l
}
function deal(ids: number[], sponsors: number, bt?: number): Deal {
  let sp: number[] = []
  // A lot can paint itself into a corner; another draw gets everyone in.
  for (let tries = 0; tries < 60 && sp.length < sponsors; tries++) {
    sp = []
    for (const a of mix(CELLS)) if (sp.length < sponsors && !under(bt, a) && !near(a).some((c) => sp.includes(c))) sp.push(a)
  }
  return { sp, ids, bt, li: mix(CELLS).filter((a) => !sp.includes(a) && !under(bt, a)) }
}
/** One sponsor steps to a free cell beside it, and the icon that stood there takes its place. */
function slide(d: Deal): Deal {
  for (const k of mix(d.sp.length)) for (const j of mix(4)) {
    const from = d.sp[k], to = near(from)[j] as number | undefined
    if (to === undefined || d.sp.includes(to) || under(d.bt, to) || near(to).some((c) => c !== from && d.sp.includes(c))) continue
    return { ...d, sp: d.sp.map((a) => (a === from ? to : a)), li: d.li.map((a) => (a === to ? from : a)) }
  }
  return d
}
/**
 * The button steps one cell to a side, or a row up or down, and what stood there takes the cells it
 * left. It does not step straight back unless there is no other way, so it gets about.
 */
function wander(d: Deal): Deal {
  const { bt } = d
  if (bt === undefined) return d
  const ways = [bt % WIDE ? bt - 1 : bt + 1, bt - WIDE, bt + WIDE].filter((b) => b >= 0 && b < CELLS)
  for (const to of mix(ways.length).map((i) => ways[i]).sort((a, b) => Number(a === d.was) - Number(b === d.was))) {
    // One step sideways moves one piece, over to the button's other end; a step up or down moves two.
    const go = (a: number) => !under(to, a) ? a : Math.abs(to - bt) === 1 ? (to > bt ? bt : bt + 1) : a + bt - to
    const sp = d.sp.map(go)
    if (sp.some((a) => near(a).some((c) => sp.includes(c)))) continue
    return { ...d, sp, li: d.li.map(go), bt: to, was: bt }
  }
  return d
}
const at = (a: number) => `translate(${(a % WIDE) * PITCH}px,${Math.floor(a / WIDE) * PITCH}px)`

/**
 * The button. On each step it is lifted a little, set down with a small bounce, and a light passes
 * over it once it has arrived. Under reduced motion there are no steps, so none of this runs.
 */
function SubmitPiece({ cell }: { cell: number }) {
  const t = useT()
  const pill = useRef<HTMLSpanElement>(null), light = useRef<HTMLSpanElement>(null), was = useRef(cell)
  useEffect(() => {
    if (was.current === cell) return
    was.current = cell
    pill.current?.animate([
      { scale: 1, boxShadow: "0 0 0 rgb(0 0 0 / 0)" },
      { scale: 1.08, boxShadow: "0 8px 18px rgb(0 0 0 / .18)", offset: 0.35 },
      { scale: 1.08, boxShadow: "0 8px 18px rgb(0 0 0 / .18)", offset: 0.6 },
      { scale: 0.97, boxShadow: "0 0 0 rgb(0 0 0 / 0)", offset: 0.85 },
      { scale: 1, boxShadow: "0 0 0 rgb(0 0 0 / 0)" },
    ], { duration: 1000, easing: "ease-in-out" })
    light.current?.animate([{ translate: "-100% 0" }, { translate: "100% 0" }], { duration: 750, delay: 800, easing: "ease-in-out" })
  }, [cell])
  return (
    <span className="hp-side-b absolute top-0 left-0 z-1 grid h-[46px] w-[92px] grid-cols-[92px] place-items-center" style={{ transform: at(cell) }}>
      <span ref={pill} className="flex rounded-full">
        <SiteLink to="request/" className={cn(PILL, "relative isolate min-h-8 min-w-[92px] overflow-hidden px-2 text-[13px] whitespace-nowrap hover:bg-primary hover:text-primary-foreground")}>
          <span ref={light} aria-hidden="true" className="hp-side-light absolute inset-0 -z-1 -translate-x-full" />
          {t("Submit logo", "Gửi logo")}
        </SiteLink>
      </span>
    </span>
  )
}

function Strip({ d, right, sponsors }: { d: Deal; right?: boolean; sponsors: Sponsor[] }) {
  const t = useT()
  return (
    <>
      {d.li.map((a, k) => {
        // Strongest at the window's edge, fainter toward the page, and fading out over the last three rows.
        const c = right ? WIDE - 1 - (a % WIDE) : a % WIDE, r = Math.floor(a / WIDE)
        return <span key={d.ids[k]} aria-hidden="true" className="hp-side-i mask-art absolute top-[11px] left-[11px] size-6 text-foreground"
          style={{ ...maskVar(`/logos/lines/${ICONS[d.ids[k]]}.svg`), transform: at(a), opacity: [0.62, 0.4, 0.2][c] * (r < 6 ? 1 : [0.8, 0.5, 0.22][r - 6]) }} />
      })}
      {/* A sponsor the lot found no room for (more than a strip holds) is left out. */}
      {sponsors.slice(0, d.sp.length).map((s, i) => (
        <SponsorLink key={s.id} s={s} tabIndex={-1} title={`${s.name}, ${t("sponsor", "nhà tài trợ")}`} aria-label={`${s.name}, ${t("sponsor", "nhà tài trợ")}`}
          className="hp-side-s absolute top-[7px] left-[7px] block size-8 rounded-[10px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50" style={{ transform: at(d.sp[i]) }}>
          <SponsorLogo src={s.logo} dark={s.logoDark} className="size-8 rounded-[10px] p-0" />
        </SponsorLink>
      ))}
      {d.bt !== undefined && (
        <SubmitPiece cell={d.bt} />
      )}
    </>
  )
}

export function SideStrips() {
  const { list, ready } = useSponsorList()
  // Under 1401px the boxes are not displayed, so they are never "on screen" and nothing is dealt.
  const [ref, on] = useOnScreen<HTMLDivElement>("0px")
  const [deals, setDeals] = useState<[Deal, Deal] | null>(null)
  const held = useRef(false)
  const sponsors = list.slice(0, MOST)
  const n = sponsors.length
  useEffect(() => {
    if (!on || !ready) return
    setDeals((now) => {
      if (now && now[0].sp.length === n) return now
      const lot = mix(ICONS.length), each = CELLS - n
      // It starts in the middle rows, where it is seen at once.
      const bt = (3 + Math.floor(Math.random() * 3)) * WIDE + Math.floor(Math.random() * 2)
      return [deal(lot.slice(0, each - 2), n, bt), deal(lot.slice(each, 2 * each), n)]
    })
  }, [on, ready, n])
  useBeat(() => { if (!held.current) setDeals((now) => now && [wander(slide(now[0])), slide(now[1])]) }, 2400, on && !!deals)
  // The strips start at the top of the window, beside the header (68px tall, and above <main>), and
  // are drawn over its ground: the header's own things all stand inside the page's column.
  const box = "hp-side absolute -top-[68px] z-50 hidden h-[414px] w-[138px] min-[1401px]:block print:hidden"
  // Pointing at a strip, or reaching the button with the keyboard, holds everything still.
  const still = () => { held.current = true }, go = () => { held.current = false }
  const hold = { onMouseEnter: still, onMouseLeave: go, onFocus: still, onBlur: go }
  return (
    <>
      <div ref={ref} {...hold} className={cn(box, "left-[max(4px,calc(50%_-_716px))]")}>
        {deals && <Strip d={deals[0]} sponsors={sponsors} />}
      </div>
      <div {...hold} className={cn(box, "right-[max(4px,calc(50%_-_716px))]")}>
        {deals && <Strip d={deals[1]} right sponsors={sponsors} />}
      </div>
    </>
  )
}
