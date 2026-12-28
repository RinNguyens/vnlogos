// "Why vnlogos": six trays, each acting out its own reason. Brands run past, banks roll by, tech logos
// go from grey to colour, a dish comes with its seal, a line icon draws itself and a terminal types.
// Everything moves by CSS (styles/home.css, .why) and only while the section is on screen; before
// that, without scripts and under reduced motion the trays stand still, complete.
import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import bridge from "../../../../logos/lines/chua-cau-hoi-an.svg?raw"
import dragon from "../../../../logos/lines/cau-rong-da-nang.svg?raw"
import market from "../../../../logos/lines/cho-ben-thanh.svg?raw"
import pavilion from "../../../../logos/lines/khue-van-cac.svg?raw"
import { bankById, brands as allBrands, banks, dishes as allDishes, lineCount, provinceCount, techCount } from "@/lib/data"
import { LOCALE, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { num } from "./cta"
import { Head, Part } from "./head"
import { useOnScreen } from "./motion"
import { PickArt } from "./pick-art"
import type { Pick, Picks } from "./picks"

const GLOBAL = allBrands.filter((b) => b.global).length, VN = allBrands.length - GLOBAL
const BANKS = ["vcb", "tcb", "bidv", "mbb", "acb", "vpb"].flatMap((id) => { const b = bankById.get(id); return b?.logos.round && b.logos.color ? [b] : [] })
/** The line icons with every stroke one long, so a dash of 1 draws it (`pathLength`), and their names. */
const LINES = [pavilion, dragon, bridge, market].map((svg) => ({
  name: svg.match(/<title>(.*?)<\/title>/)?.[1] ?? "",
  art: svg.replace(/<title>.*?<\/title>/, "").replace(/ role="img" aria-label="[^"]*"/, "").replace(/<(path|circle|ellipse|rect|line|polyline|polygon) /g, '<$1 pathLength="1" '),
}))
const at = (k: number) => ({ "--k": k }) as CSSProperties

/** Three rows of brands running past, the middle one the other way; each is drawn twice, so it has no seam. */
function Brands({ list }: { list: Pick[] }) {
  const n = Math.floor(list.length / 3)
  return <div className="why-rows">{[0, 1, 2].map((r) => (
    <div key={r} className="why-row">{[0, 1].map((copy) => list.slice(r * n, (r + 1) * n).map((p) => <PickArt key={p.id + copy} p={p} size={48} lazy />))}</div>
  ))}</div>
}

/** Banks rolling by: the round mark and the wordmark, in the text colour on the dark theme. */
function Banks() {
  return <div className="why-banks">{[0, 1].map((copy) => BANKS.map((b) => (
    <div key={b.id + copy} className="why-bank">
      <img src={`/logos/${b.logos.round!.file}`} alt="" width={34} height={34} loading="lazy" decoding="async" />
      <img src={`/logos/${b.logos.color!.file}`} alt="" width={112} height={24} loading="lazy" decoding="async" className="why-word dark:hidden" />
      <span className="why-word is-ink hidden dark:block" style={{ "--m": `url("/logos/${(b.logos.mono ?? b.logos.color!).file}")` } as CSSProperties} />
    </div>
  )))}</div>
}

const Techs = ({ list }: { list: Pick[] }) => (
  <div className="why-techs">{list.map((p, i) => <PickArt key={p.id} p={p} size={40} style={at((i % 4) + Math.floor(i / 4))} lazy />)}</div>
)

const Dishes = ({ list }: { list: (Pick & { seal: string })[] }) => list.map((d, i) => (
  <div key={d.id} className="why-turn" style={at(i)}>
    <img src={d.src} alt="" width={104} height={104} loading="lazy" decoding="async" />
    <img src={d.seal} alt="" width={84} height={84} loading="lazy" decoding="async" className="why-seal" />
  </div>
))

const Lines = () => LINES.map((l, i) => (
  <div key={l.name} className="why-turn is-line" style={at(i)}>
    <span dangerouslySetInnerHTML={{ __html: l.art }} />
    <span>{l.name}</span>
  </div>
))

const Term = () => (
  <div className="term h-full font-mono text-[13px] leading-[22px]">
    <div className="term-bar flex h-[34px] items-center gap-[7px] px-3.5 text-xs">
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}
      <span className="ml-1.5">my-app · zsh</span>
    </div>
    <div className="why-code px-4 py-3 whitespace-nowrap">
      <div><b className="term-g">➜ </b><b className="term-d">my-app </b><span className="why-type">npx vnlogos add highlands</span></div>
      <div style={at(1)}><b className="term-g">✓ </b>components/logos/highlands.tsx</div>
      <div style={at(2)} className="max-sm:hidden"><b className="term-k">import</b>{" { HighlandsLogo } "}<b className="term-k">from</b><b className="term-s">{' "@/components/logos/highlands"'}</b></div>
      <div style={at(3)}><b className="term-g">➜ </b><b className="term-d">my-app </b>claude mcp add vnlogos<span className="max-sm:hidden"> -- npx -y vnlogos mcp</span></div>
      <div style={at(3)}>Added stdio MCP server <b className="term-g">vnlogos</b></div>
      <div style={at(3)}><b className="term-g">➜ </b><b className="term-d">my-app </b><span className="term-cur" /></div>
    </div>
  </div>
)

export function Why({ picks }: { picks: Picks }) {
  const t = useT()
  const locale = LOCALE[useLang()]
  const n = (v: number) => num(v, locale)
  const { brands, techs, dishes } = picks.why
  // The loops start the first time the section comes near and rest while it is out of sight.
  const [ref, on] = useOnScreen<HTMLUListElement>()
  const [seen, setSeen] = useState(false)
  useEffect(() => { if (on) setSeen(true) }, [on])
  const cells: [wide: boolean, demo: ReactNode, title: string, line: string][] = [
    [true, <Brands list={brands} />, t(`${n(allBrands.length)} brands`, `${n(allBrands.length)} thương hiệu`),
      t(`${n(VN)} Vietnamese brands and ${n(GLOBAL)} global ones, from cafés to airlines.`, `${n(VN)} thương hiệu Việt và ${n(GLOBAL)} thương hiệu quốc tế, từ quán cà phê đến hãng bay.`)],
    [false, <Banks />, t(`${n(banks.length)} banks`, `${n(banks.length)} ngân hàng`),
      t("Wordmarks and round marks for VietQR and payment screens.", "Bản chữ và bản tròn, sẵn cho VietQR và màn hình thanh toán.")],
    [false, <Techs list={techs} />, t(`${n(techCount)} dev logos`, `${n(techCount)} logo công nghệ`),
      t("From frameworks to AI and Web3, in full colour and in one.", "Từ framework đến AI và Web3, đủ màu gốc lẫn một màu.")],
    [false, <Dishes list={dishes} />, t(`${n(allDishes.length)} Vietnamese dishes`, `${n(allDishes.length)} món ăn Việt Nam`),
      t("A clear icon and a round seal with its name and hometown.", "Một icon nền trong và một con dấu ghi tên, ghi quê.")],
    [false, <Lines />, t(`${n(lineCount)} line icons`, `${n(lineCount)} line icon`),
      t(`Temples, bridges, markets and craft villages of ${provinceCount} provinces.`, `Đền chùa, cây cầu, khu chợ, làng nghề của ${provinceCount} tỉnh thành.`)],
    [true, <Term />, t("CLI and MCP", "CLI và MCP"),
      t("Add a logo from the terminal, or let your coding agent do it for you.", "Thêm logo từ terminal, hoặc để coding agent của bạn làm hộ.")],
  ]
  return (
    <Part aria-labelledby="why-title" gap="pt-11 md:pt-[132px]">
      <Head id="why-title" title={t("Why vnlogos", "Vì sao dùng vnlogos")} lead={t("Everything you used to pick up one logo at a time, already in one place.", "Gom sẵn những thứ bạn vẫn phải đi lượm từng cái một.")} />
      <ul ref={ref} data-live={seen ? (on ? "on" : "rest") : undefined} className="why mt-7 grid grid-cols-2 gap-2.5 md:mt-11 md:gap-3 lg:grid-cols-12">
        {cells.map(([wide, demo, title, line], i) => (
          <li key={i} className={cn("flex min-w-0 flex-col rounded-[26px] bg-muted p-1.5 pb-4", wide ? "col-span-2 lg:col-span-6" : "lg:col-span-3")}>
            <div aria-hidden="true" className="why-card relative h-[196px] overflow-hidden rounded-[20px] bg-card max-sm:h-[172px]">{demo}</div>
            <h3 className="mx-2 mt-3.5 text-base leading-[22px] font-bold sm:mx-3.5">{title}</h3>
            <p className="mx-2 mt-1 text-[13.5px] leading-5 font-medium text-balance text-muted-foreground max-sm:text-[13px] max-sm:leading-[18px] sm:mx-3.5">{line}</p>
          </li>
        ))}
      </ul>
    </Part>
  )
}
