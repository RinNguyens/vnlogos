// /icons/province/<id>/: the line icons of one province (after the 1 July 2025 merger), so search has a
// page for "line icon Ninh Bình" or "icon Huế svg" and every icon page a real parent in its breadcrumb.
// Laid out as the library: a search of the province's icons, the icon size and the region's provinces
// down the side, the tiles, then every other province by region.
// /icons/ shows every province on one page (#<id> anchors); the nationwide sets (Tết, instruments) have
// no page here: setPage() in lib/data.ts.
import { useState } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { FRAME } from "@/components/logo/parts"
import { LineGrid } from "@/components/logos/line-tile"
import { GROUP_COUNT, GROUP_ROW, GROUP_RULE, GroupsTray, LIB_NOTE, LibraryShell, SearchField, SizeTray, TILE_SIZE } from "@/components/logos/tiles"
import { CARD, PILL, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { REGION, REGION_LONG, SITE, fold, provinceHref, shortProvince, type LineRegion } from "@/lib/data"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, seo, pageUrl } from "@/lib/seo"
import { lines, provinces } from "@/lib/lines"
import { cn } from "@/lib/utils"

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
  const [q, setQ] = useState("")
  const [size, setSize] = useState(TILE_SIZE)
  const own = lines.filter((l) => l.province === slug)
  const terms = fold(q).trim().split(/\s+/).filter(Boolean)
  const shown = own.filter((l) => { const h = fold(`${l.name} ${l.id} ${l.oldProvince} ${l.place ?? ""}`); return terms.every((x) => h.includes(x)) })
  const n = shown.length
  const REG = REGION(lang)
  const count = (id: string) => lines.filter((l) => l.province === id).length
  const short = (name: string) => name.replace(/ mới$/, "")
  return (
    <main id="main" className={cn(FRAME, "lib")}>
      <LibraryShell
        title={<span lang="vi">{w.h1}</span>} sideLabel={REG[g.region]}
        bar={<>
          <SearchField value={q} onChange={setQ} placeholder={`${t("Filter", "Lọc")}: ${own.slice(0, 3).map((l) => l.name).join(", ")}…`} className="flex-[1_1_220px] min-[861px]:max-w-[460px]" />
          <span aria-live="polite" className="ml-auto pr-1 pl-4 text-[13px] font-medium whitespace-nowrap text-muted-foreground tabular-nums">{n === 1 ? t("1 icon", "1 icon") : t(`${n} icons`, `${n} icon`)}</span>
        </>}
        side={<>
          <SizeTray size={size} onSize={setSize} />
          <GroupsTray title={REG[g.region]}>
            {/* Back to every icon, at this province. */}
            <SiteLink to={`icons/#${slug}`} className={cn(GROUP_ROW, "text-foreground")}>
              <span>{t("All line icons", "Tất cả line icon")}</span><span className={GROUP_COUNT}>{lines.length}</span>
            </SiteLink>
            <span aria-hidden="true" className={GROUP_RULE} />
            {provinces.filter((p) => p.region === g.region).map((p) => (
              <SiteLink key={p.id} to={provinceHref(p.id)} className={GROUP_ROW} aria-current={p.id === slug ? "page" : undefined}>
                <span lang="vi">{short(p.name)}</span><span className={GROUP_COUNT}>{count(p.id)}</span>
              </SiteLink>
            ))}
          </GroupsTray>
        </>}
      >
        <section aria-label={w.h1}>
          <LineGrid list={shown} size={size} />
          {n === 0 && <p className="rounded-[24px] bg-muted px-5 py-[72px] text-center text-[15px] font-medium text-muted-foreground">{t("No icon matches. Try a place, a province or a word like “chùa”.", "Không có icon nào khớp. Thử tên địa danh, tên tỉnh hoặc một từ như “chùa”.")}</p>}
          <div className="mt-[18px] flex flex-col gap-2">
            <p className={LIB_NOTE}>{w.desc}</p>
            <p className={LIB_NOTE}>{t("Original drawings made for vnlogos, MIT licensed with the code. Each icon's page has its SVG and the code to use it.", "Nét vẽ riêng cho vnlogos, theo giấy phép MIT cùng mã nguồn. Trang của từng icon có file SVG và đoạn code để dùng.")}</p>
          </div>
          <SiteLink to="icons/" className={cn(PILL, "mt-4")}>{t("All line icons", "Tất cả line icon")} <ArrowRightIcon aria-hidden="true" /></SiteLink>
        </section>

        <div className={cn(TRAY, "mt-14 grid gap-2 font-medium")}>
          {(Object.keys(REG) as LineRegion[]).filter((k) => k !== "ca-nuoc").map((k) => (
            <section key={k} className={cn(CARD, "px-[26px] py-6 max-sm:px-5")} aria-labelledby={`h-${k}`}>
              <h2 id={`h-${k}`} className="mb-4 text-xl leading-7 font-bold tracking-[-.4px]">{k === g.region ? t(`Other provinces in ${REGION_LONG(lang)[k]}`, `Tỉnh, thành khác ở ${REGION_LONG(lang)[k]}`) : REG[k]}</h2>
              <ul className="flex flex-wrap gap-2">
                {provinces.filter((p) => p.region === k && p.id !== slug).map((p) => (
                  <li key={p.id}>
                    <SiteLink to={provinceHref(p.id)} lang="vi" className={cn(PILL, "px-4 text-sm")}>
                      {short(p.name)} <span className={GROUP_COUNT}>{count(p.id)}</span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </LibraryShell>
    </main>
  )
}
