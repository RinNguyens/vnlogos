// /icons/province/<id>/: the line icons of one province (after the 1 July 2025 merger), so search has a
// page for "line icon Ninh Bình" or "icon Huế svg" and every icon page a real parent in its breadcrumb.
// /icons/ shows every province on one page (#<id> anchors); the nationwide sets (Tết, instruments) have
// no page here: setPage() in lib/data.ts.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { AdSlot } from "@/components/site/ad-slot"
import { FRAME, PageHead, SEC } from "@/components/logo/parts"
import { LogoCard, LogoGrid } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REGION, REGION_LONG, SITE, provinceHref, shortProvince, type LineRegion } from "@/lib/data"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, seo, pageUrl } from "@/lib/seo"
import { lines, provinces } from "@/lib/lines"

/** Fewer icons than this: the page is noindex and out of the sitemap (scripts/web-assets.mjs). */
const THIN = 3

type Group = { name: string; region: LineRegion; olds: string[]; list: { id: string; name: string }[] }

/** Title, heading and description, in the page's language. */
function words(lang: Lang, g: Group) {
  const t = tFor(lang), n = g.list.length
  const some = g.list.slice(0, 6).map((x) => x.name).join(", "), more = n > 6
  const and = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")}${t(" and ", " và ")}${xs.at(-1)}`)
  const merged = g.olds.length ? t(` (with ${and(g.olds)}, merged into it on 1 July 2025)`, ` (gồm cả ${and(g.olds)}, sáp nhập từ 1/7/2025)`) : ""
  return {
    title: t(`${g.name} line icons: ${n} free SVG icons · vnlogos`, `Line icon ${g.name}: ${n} icon SVG miễn phí · vnlogos`),
    h1: t(`${g.name} line icons`, `Line icon ${g.name}`),
    desc: t(`${n} line icons of ${g.name}${merged}, in ${REGION_LONG(lang)[g.region]}: ${some}${more ? t(" and more", " và nhiều icon khác") : ""}. 24 × 24 stroke drawings in currentColor on the Lucide grid, MIT licensed: copy the SVG, download it, or add it to a React app.`,
      `${n} line icon về ${g.name}${merged}, ${REGION_LONG(lang)[g.region]}: ${some}${more ? " và nhiều icon khác" : ""}. Nét vẽ 24 × 24 bằng currentColor, cùng lưới với Lucide, giấy phép MIT: chép SVG, tải về hoặc thêm vào app React.`),
  }
}

export const Route = createFileRoute("/{-$lang}/icons/province/$slug")({
  // The line data is imported here, not at the top: the loader and head stay in the main bundle,
  // and the province reaches the head through the loader's data.
  loader: async ({ params }): Promise<Group> => {
    const { lines } = await import("@/lib/lines")
    const own = lines.filter((l) => l.province === params.slug && l.region !== "ca-nuoc")
    if (!own.length) throw notFound()
    const name = shortProvince(own[0])
    return {
      name, region: own[0].region,
      olds: [...new Set(own.map((l) => l.oldProvince))].filter((o) => o && o !== name),
      list: own.map(({ id, name }) => ({ id, name })),
    }
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return {}
    const lang: Lang = toLang(params.lang)
    const w = words(lang, loaderData), path = provinceHref(params.slug)
    const page = pageUrl(lang, path)
    const { list } = loaderData
    return seo({
      lang, path, title: w.title, description: w.desc, noindex: list.length < THIN,
      ld: {
        "@graph": [
          {
            "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
            isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
            mainEntity: {
              "@type": "ItemList", numberOfItems: list.length,
              itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: pageUrl(lang, `icons/${x.id}/`) })),
            },
          },
          breadcrumbLd(lang, [[tFor(lang)("Line icons", "Line icon"), "icons/"], [loaderData.name, path]]),
        ],
      },
    })
  },
  component: ProvincePage,
})

function ProvincePage() {
  const { slug } = Route.useParams()
  const g = Route.useLoaderData()
  const t = useT()
  const lang = useLang()
  const w = words(lang, g)
  const own = lines.filter((l) => l.province === slug)
  const REG = REGION(lang)
  return (
    <main id="main" className={FRAME}>
      <PageHead back={`icons/#${slug}`} crumbs={[[t("Icons", "Icon"), "icons/"], [g.name, ""]]} title={w.h1} titleLang="vi" desc={w.desc} />
      <section className="px-4 pb-12 sm:px-8 2xl:px-12 md:pb-16" aria-label={w.h1}>
        <LogoGrid>{own.map((l) => <LogoCard key={l.id} entry={{ kind: "line", e: l }} />)}</LogoGrid>
        <p className="mt-[26px] flex flex-wrap items-center justify-between gap-3 rounded-xl border px-[18px] py-4 text-[13px] text-muted-foreground">
          <span>{t("Original drawings made for vnlogos, MIT licensed with the code. Each icon's page has its SVG and the code to use it.", "Nét vẽ riêng cho vnlogos, theo giấy phép MIT cùng mã nguồn. Trang của từng icon có file SVG và đoạn code để dùng.")}</span>
          <SiteLink to="icons/" className="inline-flex items-center gap-1.5 text-secondary-foreground hover:text-foreground">{t("All line icons", "Tất cả line icon")} <ArrowRightIcon className="size-[15px]" /></SiteLink>
        </p>
      </section>
      <AdSlot key={slug} place="list" className="border-t px-4 sm:px-8 2xl:px-12 py-10" />
      {(Object.keys(REG) as LineRegion[]).filter((k) => k !== "ca-nuoc").map((k) => (
        <section key={k} className={SEC} aria-labelledby={`h-${k}`}>
          <h2 id={`h-${k}`} className="mb-5 text-[clamp(20px,2.2vw,24px)] font-semibold tracking-[-0.03em]">{k === g.region ? t(`Other provinces in ${REGION_LONG(lang)[k]}`, `Tỉnh, thành khác ở ${REGION_LONG(lang)[k]}`) : REG[k]}</h2>
          <ul className="flex flex-wrap gap-2">
            {provinces.filter((p) => p.region === k && p.id !== slug).map((p) => (
              <li key={p.id}>
                <SiteLink to={provinceHref(p.id)} lang="vi" className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] text-secondary-foreground hover:border-foreground hover:text-foreground">
                  {p.name.replace(/ mới$/, "")} <span className="font-mono text-[11.5px] text-muted-foreground">{lines.filter((l) => l.province === p.id).length}</span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
