// The page around the catalogue: head (title, description, structured data), title, numbers,
// a wall of drifting tiles and the three tabs. No breadcrumb: the tabs say where you are.
// /logos/, /logos/global/ and /logos/tech/ are this page with a different tab and its data.
import { FRAME } from "@/components/logo/parts"
import { entryHref } from "@/components/site/logo-card"
import { SITE, banks, brands, site } from "@/lib/data"
import { tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { techFile } from "@/lib/tech-file"
import { Catalog, TAB_PATH, Tabs, tabCount, type Tab, type TabData } from "./catalog"

const vn = brands.filter((b) => !b.global)
const gl = brands.filter((b) => b.global)
const withSvg = (tab: Tab, data: TabData) => (tab === "vn"
  ? vn.filter((b) => site.svg[`brands/${b.id}`]).length + banks.filter((b) => b.logos.color?.format === "svg" || site.svg[`banks/${b.id}`]).length
  : tab === "global" ? gl.filter((b) => site.svg[`brands/${b.id}`]).length : data.cards.length)

export function words(lang: Lang, tab: Tab) {
  const t = tFor(lang)
  const n = tabCount(tab)
  if (tab === "tech") {
    return {
      title: t(`Tech logos: ${n} languages, frameworks, cloud and AI tools (SVG) · vnlogos`, `Logo công nghệ: ${n} ngôn ngữ, framework, cloud và công cụ AI (SVG) · vnlogos`),
      h1: t("Logos of languages, frameworks and dev tools", "Logo ngôn ngữ, framework và công cụ lập trình"),
      desc: t(
        `React, Python, Vercel, Docker, OpenAI and ${n - 5} more: the tools developers build with, every one an SVG with its brand colour, a one-colour version and a dark one where it has it. Copy, download, or add one with the CLI.`,
        `React, Python, Vercel, Docker, OpenAI và ${n - 5} logo khác: những công cụ lập trình viên dùng mỗi ngày, logo nào cũng là SVG có màu thương hiệu, có bản một màu và bản nền tối nếu có. Chép, tải về, hoặc thêm bằng CLI.`),
    }
  }
  return tab === "vn"
    ? {
        title: t(`Vietnamese brand logos: ${n} brands and banks (SVG, PNG) · vnlogos`, `Logo thương hiệu Việt Nam: ${n} thương hiệu và ngân hàng (SVG, PNG) · vnlogos`),
        h1: t("Logos of Vietnamese brands", "Logo thương hiệu Việt Nam"),
        desc: t(
          `${vn.length} Vietnamese brands and ${banks.length} banks, from Highlands Coffee and VinFast to MoMo and Vietcombank. Copy the SVG, download the file, or open a logo for its colours, sizes and code for React, Vue, Svelte and Python.`,
          `${vn.length} thương hiệu Việt và ${banks.length} ngân hàng, từ Highlands Coffee, VinFast tới MoMo, Vietcombank. Chép SVG, tải file, hoặc mở từng logo để xem màu, kích cỡ và code cho React, Vue, Svelte, Python.`),
      }
    : {
        title: t(`International brand logos: ${n} brands seen in Vietnam (SVG, PNG) · vnlogos`, `Logo thương hiệu quốc tế: ${n} thương hiệu người Việt hay gặp (SVG, PNG) · vnlogos`),
        h1: t("Logos of global brands seen in Vietnam", "Logo thương hiệu quốc tế ở Việt Nam"),
        desc: t(
          `Nike shoes, a BMW, an OPPO phone, a can of Coca-Cola, a flight on AirAsia. ${n} international brands people in Vietnam see every day, each a square tile on the brand's main colour, as SVG and PNG, ready for React, Vue, Svelte, Python and the CLI.`,
          `Giày Nike, xe BMW, điện thoại OPPO, lon Coca-Cola, chuyến bay AirAsia. ${n} thương hiệu quốc tế người Việt gặp mỗi ngày, mỗi logo là một ô vuông trên màu chính của thương hiệu, có SVG và PNG, dùng được trong React, Vue, Svelte, Python và CLI.`),
      }
}

export function logosHead(lang: Lang, tab: Tab, data: TabData) {
  const w = words(lang, tab), pre = lang === "vi" ? "vi/" : ""
  const path = TAB_PATH[tab]
  const page = `${SITE}${pre}${path}`
  const list = data.cards.map((c) => ({ name: c.entry.e.name, url: `${SITE}${pre}${entryHref(c.entry)}` }))
  return seo({
    lang, path, title: w.title, description: w.desc,
    ld: {
      "@graph": [
        {
          "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
          mainEntity: {
            "@type": "ItemList", numberOfItems: list.length,
            itemListElement: list.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, url: b.url })),
          },
        },
      ],
    },
  })
}

/** Tiles for the hero wall: every logo of the tab has a turn, spread over the columns. */
const COLS = 6, PER = 8
type Tile = { src: string; bg?: string }
function wallOf(data: TabData): Tile[][] {
  const list = data.cards.flatMap((c): Tile[] => c.entry.kind === "brand" ? (c.entry.e.background ? [{ src: `/thumbs/brands/${c.entry.e.id}.png`, bg: c.entry.e.background }] : [])
    : c.entry.kind === "tech" && !c.entry.e.dark ? [{ src: techFile(c.entry.e) }] : [])
  const step = Math.max(1, Math.floor(list.length / (COLS * PER)))
  const picked = list.filter((_, i) => i % step === 0).slice(0, COLS * PER)
  return Array.from({ length: COLS }, (_, c) => picked.filter((__, i) => i % COLS === c))
}
const WALLS = new WeakMap<TabData, Tile[][]>()

/** A tilted wall of the tab's tiles, its columns drifting up and down. Decoration only: every logo is in the grid below. */
function LogoWall({ data }: { data: TabData }) {
  let wall = WALLS.get(data)
  if (!wall) WALLS.set(data, (wall = wallOf(data)))
  return (
    <div className="lgx-wall" aria-hidden="true">
      <div className="lgx-wall-in">
        {wall.map((col, c) => (
          <div key={c} className="lgx-col" style={{ "--s": `${52 + ((c * 7) % 5) * 6}s` } as React.CSSProperties}>
            {[...col, ...col].map((b, i) => (
              <span key={i} className={b.bg ? "lgx-tile" : "lgx-tile is-mark"} style={b.bg ? { background: b.bg } : undefined}>
                <img src={b.src} alt="" width={78} height={78} decoding="async" draggable={false} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function LogosPage({ tab, data }: { tab: Tab; data: TabData }) {
  const t = useT()
  const lang = useLang()
  const w = words(lang, tab)
  const nums: [number, string][] = [[data.cards.length, `Logo${t("s", "")}`], [data.cats.length, t("Categories", "Danh mục")], [withSvg(tab, data), t("With SVG", "Có SVG")]]
  return (
    <main id="main" className={FRAME}>
      <div className="lgx-hero lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
        <div className="lgx-rise relative px-4 pt-10 pb-8 sm:px-8 lg:pt-12">
          <span className="eyebrow">{tab === "tech" ? t("Tech logos", "Logo công nghệ") : t("Brand logos", "Logo thương hiệu")}</span>
          <h1 className="mt-3 mb-3 max-w-[14em] text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">{w.h1}</h1>
          <p className="max-w-[36em] text-[15.5px] text-muted-foreground">{w.desc}</p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {nums.map(([n, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-[12px] text-muted-foreground">{label}</dt>
                <dd className="text-[28px] leading-tight font-semibold tracking-tight tabular-nums">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7"><Tabs tab={tab} /></div>
        </div>
        <div className="-mt-4 h-[190px] lg:mt-0 lg:h-auto"><LogoWall data={data} /></div>
      </div>
      <Catalog key={tab} tab={tab} data={data} />
    </main>
  )
}
