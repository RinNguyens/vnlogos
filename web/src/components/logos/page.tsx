// The page around the catalogue: head (title, description, structured data), breadcrumb, title,
// numbers and the two tabs. /logos/ and /logos/global/ are this page with a different tab.
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { FRAME } from "@/components/logo/parts"
import { SiteLink } from "@/components/site/site-link"
import { SITE, banks, brands, site } from "@/lib/data"
import { tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, seo } from "@/lib/seo"
import { Catalog, TAB_PATH, Tabs, tabCats, tabCount, type Tab } from "./catalog"

const vn = brands.filter((b) => !b.global)
const gl = brands.filter((b) => b.global)
const withSvg = (tab: Tab) => (tab === "vn"
  ? vn.filter((b) => site.svg[`brands/${b.id}`]).length + banks.filter((b) => b.logos.color?.format === "svg" || site.svg[`banks/${b.id}`]).length
  : gl.filter((b) => site.svg[`brands/${b.id}`]).length)

export function words(lang: Lang, tab: Tab) {
  const t = tFor(lang)
  const n = tabCount(tab)
  return tab === "vn"
    ? {
        crumb: t("Vietnamese brands", "Thương hiệu Việt Nam"),
        title: t(`Vietnamese brand logos: ${n} brands and banks (SVG, PNG) · vnlogos`, `Logo thương hiệu Việt Nam: ${n} thương hiệu và ngân hàng (SVG, PNG) · vnlogos`),
        h1: t("Logos of Vietnamese brands", "Logo thương hiệu Việt Nam"),
        desc: t(
          `${vn.length} Vietnamese brands and ${banks.length} banks, from Highlands Coffee and VinFast to MoMo and Vietcombank. Copy the SVG, download the file, or open a logo for its colours, sizes and code for React, Vue, Svelte and Python.`,
          `${vn.length} thương hiệu Việt và ${banks.length} ngân hàng, từ Highlands Coffee, VinFast tới MoMo, Vietcombank. Chép SVG, tải file, hoặc mở từng logo để xem màu, kích cỡ và code cho React, Vue, Svelte, Python.`),
      }
    : {
        crumb: t("Global brands", "Thương hiệu quốc tế"),
        title: t(`International brand logos: ${n} brands seen in Vietnam (SVG, PNG) · vnlogos`, `Logo thương hiệu quốc tế: ${n} thương hiệu người Việt hay gặp (SVG, PNG) · vnlogos`),
        h1: t("Logos of global brands seen in Vietnam", "Logo thương hiệu quốc tế ở Việt Nam"),
        desc: t(
          `Nike shoes, a BMW, an OPPO phone, a can of Coca-Cola, a flight on AirAsia. ${n} international brands people in Vietnam see every day, each a square tile on the brand's main colour, as SVG and PNG, ready for React, Vue, Svelte, Python and the CLI.`,
          `Giày Nike, xe BMW, điện thoại OPPO, lon Coca-Cola, chuyến bay AirAsia. ${n} thương hiệu quốc tế người Việt gặp mỗi ngày, mỗi logo là một ô vuông trên màu chính của thương hiệu, có SVG và PNG, dùng được trong React, Vue, Svelte, Python và CLI.`),
      }
}

export function logosHead(lang: Lang, tab: Tab) {
  const t = tFor(lang), w = words(lang, tab), pre = lang === "vi" ? "vi/" : ""
  const path = TAB_PATH[tab]
  const page = `${SITE}${pre}${path}`
  const list = tab === "vn" ? [...banks, ...vn] : gl
  return seo({
    lang, path, title: w.title, description: w.desc,
    ld: {
      "@graph": [
        {
          "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
          mainEntity: {
            "@type": "ItemList", numberOfItems: list.length,
            itemListElement: list.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, url: `${SITE}${pre}logo/${b.id}/` })),
          },
        },
        breadcrumbLd(lang, tab === "vn" ? [[t("Logos", "Logo"), path]] : [[t("Logos", "Logo"), TAB_PATH.vn], [w.crumb, path]]),
      ],
    },
  })
}

export function LogosPage({ tab }: { tab: Tab }) {
  const t = useT()
  const lang = useLang()
  const w = words(lang, tab)
  const stat = "bg-background px-4 py-3.5"
  return (
    <main id="main" className={FRAME}>
      <div className="px-4 pt-8 pb-7 sm:px-8">
        <Breadcrumb aria-label={t("Breadcrumb", "Đường dẫn")}>
          <BreadcrumbList className="gap-2.5 text-[13px]">
            <BreadcrumbItem><BreadcrumbLink asChild><SiteLink to="">vnlogos</SiteLink></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            {tab === "vn" ? (
              <BreadcrumbItem><BreadcrumbPage className="font-medium">{t("Logos", "Logo")}</BreadcrumbPage></BreadcrumbItem>
            ) : (
              <>
                <BreadcrumbItem><BreadcrumbLink asChild><SiteLink to={TAB_PATH.vn}>{t("Logos", "Logo")}</SiteLink></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator>/</BreadcrumbSeparator>
                <BreadcrumbItem><BreadcrumbPage className="font-medium">{w.crumb}</BreadcrumbPage></BreadcrumbItem>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
          <div className="min-w-0 flex-[1_1_520px]">
            <span className="eyebrow">{t("Brand logos", "Logo thương hiệu")}</span>
            <h1 className="mt-3 mb-3 max-w-[16em] text-[clamp(32px,4.2vw,48px)] leading-[1.05] font-semibold tracking-[-0.045em] text-balance">{w.h1}</h1>
            <p className="max-w-[40em] text-[15.5px] text-muted-foreground">{w.desc}</p>
          </div>
          <dl className="grid min-w-0 flex-[0_1_380px] grid-cols-3 gap-px overflow-hidden rounded-xl border bg-border">
            <div className={stat}><dt className="text-[12px] text-muted-foreground">Logo{t("s", "")}</dt><dd className="mt-1 text-[26px] leading-tight font-semibold tracking-tight">{tabCount(tab)}</dd></div>
            <div className={stat}><dt className="text-[12px] text-muted-foreground">{t("Categories", "Danh mục")}</dt><dd className="mt-1 text-[26px] leading-tight font-semibold tracking-tight">{tabCats(tab).length}</dd></div>
            <div className={stat}><dt className="text-[12px] text-muted-foreground">{t("With SVG", "Có SVG")}</dt><dd className="mt-1 text-[26px] leading-tight font-semibold tracking-tight">{withSvg(tab)}</dd></div>
          </dl>
        </div>
        <div className="mt-8"><Tabs tab={tab} /></div>
      </div>
      <Catalog key={tab} tab={tab} />
    </main>
  )
}
