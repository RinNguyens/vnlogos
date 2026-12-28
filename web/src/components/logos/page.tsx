// The page around the catalogue: head (title, description, structured data) and the words the
// catalogue shows about itself: its title (a small label over the trays), a line about the
// collection and its numbers (under the tiles). No breadcrumb: the groups tray says where you are.
// /logos/, /logos/global/, /logos/tech/ and /flags/ are this page with a different collection and its data.
import { FRAME } from "@/components/logo/parts"
import { entryHref, entryName } from "@/components/site/logo-card"
import { SITE, banks, brands, site } from "@/lib/data"
import { tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { seo, pageUrl } from "@/lib/seo"
import { cn } from "@/lib/utils"
import { Catalog, TAB_PATH, tabCount, type Tab, type TabData } from "./catalog"

const vn = brands.filter((b) => !b.global)
const gl = brands.filter((b) => b.global)
const withSvg = (tab: Tab, data: TabData) => (tab === "vn"
  ? vn.filter((b) => site.svg[`brands/${b.id}`]).length + banks.filter((b) => b.logos.color?.format === "svg" || site.svg[`banks/${b.id}`]).length
  : tab === "global" ? gl.filter((b) => site.svg[`brands/${b.id}`]).length : data.cards.length)

export function words(lang: Lang, tab: Tab) {
  const t = tFor(lang)
  const n = tabCount(tab)
  if (tab === "flags") {
    return {
      title: t(`Country flags: ${n} flags of the world (SVG, PNG) · vnlogos`, `Quốc kỳ: ${n} lá cờ các nước và vùng lãnh thổ (SVG, PNG) · vnlogos`),
      h1: t("Flags of countries and territories", "Cờ các nước và vùng lãnh thổ"),
      desc: t(
        `${n} flags as SVG, each in three shapes: 4:3, square and round. Find one by its name in seven languages, its ISO code or its capital, then copy it, download it, or add it to a React, Vue or Svelte app.`,
        `${n} lá cờ dạng SVG, mỗi lá có ba dạng: 4:3, vuông và tròn. Tìm theo tên bằng bảy thứ tiếng, mã ISO hoặc thủ đô, rồi chép, tải về, hoặc thêm vào app React, Vue, Svelte.`),
    }
  }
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
        title: t(`International brand logos: ${n} brands seen in Vietnam (SVG, PNG) · vnlogos`, `Logo thương hiệu quốc tế: ${n} thương hiệu quen thuộc (SVG, PNG) · vnlogos`),
        h1: t("Logos of global brands seen in Vietnam", "Logo thương hiệu quốc tế ở Việt Nam"),
        desc: t(
          `Nike shoes, a BMW, an OPPO phone, a can of Coca-Cola, a flight on AirAsia. ${n} international brands people in Vietnam see every day, each a square tile on the brand's main colour, as SVG and PNG, ready for React, Vue, Svelte, Python and the CLI.`,
          `Giày Nike, xe BMW, điện thoại OPPO, lon Coca-Cola, chuyến bay AirAsia. ${n} thương hiệu quốc tế người Việt gặp mỗi ngày, mỗi logo là một ô vuông trên màu chính của thương hiệu, có SVG và PNG, dùng được trong React, Vue, Svelte, Python và CLI.`),
      }
}

export function logosHead(lang: Lang, tab: Tab, data: TabData) {
  const w = words(lang, tab)
  const path = TAB_PATH[tab]
  const page = pageUrl(lang, path)
  const list = data.cards.map((c) => ({ name: entryName(lang, c.entry), url: pageUrl(lang, entryHref(c.entry)) }))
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

export function LogosPage({ tab, data }: { tab: Tab; data: TabData }) {
  const t = useT()
  const lang = useLang()
  const w = words(lang, tab)
  const nums: [number, string][] = tab === "flags" ? [[data.cards.length, t("Flags", "Lá cờ")], [data.cats.length, t("Groups", "Nhóm")]] : [[data.cards.length, t("Logos", "Logo")], [data.cats.length, t("Categories", "Danh mục")], [withSvg(tab, data), t("With SVG", "Có SVG")]]
  return (
    <main id="main" className={cn(FRAME, "lib")}>
      <Catalog key={tab} tab={tab} data={data} title={w.h1} intro={w.desc} facts={
        <dl className="flex flex-wrap gap-x-5 gap-y-1 px-1 text-[13px] leading-5 font-medium text-muted-foreground">
          {nums.map(([n, label]) => (
            <div key={label} className="flex flex-row-reverse items-baseline gap-1.5">
              <dt>{label}</dt>
              <dd className="font-semibold text-foreground tabular-nums">{n}</dd>
            </div>
          ))}
        </dl>
      } />
    </main>
  )
}
