// /category/<slug>/: one page per group of logos (banks, dishes, and each brand category), so search
// has a page for "logo ngân hàng việt nam" or "logo cà phê" and every logo page a real parent in its
// breadcrumb. The home Logos browser (#logos?cat=…) filters the same groups in place.
// Laid out like the catalogue at /logos/: the logo size and every group down the side (each a link
// to its page), the group's logos as tiles that open the logo dialog.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { FRAME, PageHead } from "@/components/logo/parts"
import { TAB_PATH, tabCount } from "@/components/logos/catalog"
import { CategoryShell, GROUP_NOTE } from "@/components/logos/category"
import { TileGrid } from "@/components/logos/tiles"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REPO, SITE, banks, brands, catBySlug, catHref, catName, catPages, dishes } from "@/lib/data"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, firstFit, seo, pageUrl } from "@/lib/seo"
import { cn } from "@/lib/utils"

/** The group's logos: Vietnamese brands first, then the international ones (`global`, also on /logos/global/). */
function entriesOf(c: string): Entry[] {
  if (c === "Banks") return banks.map((e) => ({ kind: "bank", e }))
  if (c === "Dishes") return dishes.map((e) => ({ kind: "dish", e }))
  const list = brands.filter((b) => b.category === c)
  return [...list.filter((b) => !b.global), ...list.filter((b) => b.global)].map((e) => ({ kind: "brand", e }))
}
const isGlobal = (x: Entry) => x.kind === "brand" && x.e.global === true
/** Fewer logos than this: the page is noindex and out of the sitemap (scripts/web-assets.mjs). */
const THIN = 3
const names = (list: Entry[], n = 6) => list.slice(0, n).map((x) => x.e.name).join(", ")

/** Title, heading and description, in the page's language. */
function words(lang: Lang, c: string) {
  const t = tFor(lang), list = entriesOf(c), n = list.length, some = names(list)
  if (c === "Banks") return {
    title: firstFit(t(`${n} Vietnamese bank logos, vector and round icons (SVG, PNG) · vnlogos`, `Logo ${n} ngân hàng Việt Nam vector, logo tròn (SVG, PNG) · vnlogos`),
      t(`${n} Vietnamese bank logos, vector and round (SVG, PNG)`, `Logo ${n} ngân hàng Việt Nam, logo tròn (SVG, PNG)`)),
    h1: t("Vietnamese bank logos", "Logo ngân hàng Việt Nam"),
    desc: t(`The logos of all ${n} banks and e-wallets on the VietQR list: ${some} and more. Each comes as a wordmark and a round icon, SVG or PNG with the bank's colours, free to download, or add them to a React, Vue, Svelte, Swift or Android app.`,
      `Logo của đủ ${n} ngân hàng và ví điện tử trong danh sách VietQR: ${some} và các ngân hàng khác. Mỗi ngân hàng có logo ngang và logo tròn, dạng SVG hoặc PNG kèm màu thương hiệu, tải miễn phí, hoặc thêm vào app React, Vue, Svelte, Swift, Android.`),
  }
  if (c === "Dishes") return {
    title: t(`${n} Vietnamese food icons and logos (SVG) · vnlogos`, `${n} icon và logo món ăn Việt Nam (SVG) · vnlogos`),
    h1: t("Vietnamese dishes", "Món ăn Việt Nam"),
    desc: t(`${n} Vietnamese dishes drawn for vnlogos, each as an icon and a round seal logo: ${some} and more. SVG, MIT licence, free for any project.`,
      `${n} món ăn Việt Nam vẽ riêng cho vnlogos, mỗi món có một icon và một logo con dấu tròn: ${some} và nhiều món khác. SVG, giấy phép MIT, dùng miễn phí cho mọi dự án.`),
  }
  const name = catName(lang, c)
  // A group with international brands (Nike in Fashion, BMW in Cars) says so: they are not "from Vietnam".
  const g = list.filter(isGlobal), local = list.filter((x) => !isGlobal(x)), nl = local.length, ng = g.length
  if (ng) {
    const v = nl ? names(local) : names(g), w = names(g, 4)
    return {
      // A long group name leaves no room for "Vietnamese and international": the heading and description say it.
      title: firstFit(
        t(`${name} logos: ${n} Vietnamese and international brands (SVG, PNG) · vnlogos`, `Logo ${name.toLowerCase()}: ${n} thương hiệu Việt Nam và quốc tế (SVG, PNG) · vnlogos`),
        t(`${name} logos: ${n} brands (SVG, PNG) · vnlogos`, `Logo ${name.toLowerCase()}: ${n} thương hiệu (SVG, PNG) · vnlogos`)),
      h1: t(`${name} logos`, `Logo ${name.toLowerCase()}`),
      desc: nl
        ? t(`Logos of ${nl} Vietnamese ${name.toLowerCase()} brands (${v}${nl > 6 ? t(" and more", " và nhiều tên khác") : ""}) and ${ng} international ones sold here (${w}${ng > 4 ? t("…", "…") : ""}). Each logo is a square tile on the brand colour, as SVG and PNG, with its colours, free to download.`,
          `Logo ${nl} thương hiệu ${name.toLowerCase()} Việt Nam (${v}${nl > 6 ? " và nhiều tên khác" : ""}) và ${ng} thương hiệu quốc tế có mặt ở Việt Nam (${w}${ng > 4 ? "…" : ""}). Mỗi logo là tile vuông trên màu thương hiệu, có SVG và PNG, kèm mã màu, tải về miễn phí.`)
        : t(`Logos of ${ng} international ${name.toLowerCase()} brands sold in Vietnam: ${w}${ng > 4 ? t(" and more", " và nhiều tên khác") : ""}. Each logo is a square tile on the brand colour, as SVG and PNG, with its colours, free to download.`,
          `Logo ${ng} thương hiệu ${name.toLowerCase()} quốc tế có mặt ở Việt Nam: ${w}${ng > 4 ? " và nhiều tên khác" : ""}. Mỗi logo là tile vuông trên màu thương hiệu, có SVG và PNG, kèm mã màu, tải về miễn phí.`),
    }
  }
  return {
    title: (n === 1 ? t(`${name} logos from Vietnam: 1 brand (SVG, PNG) · vnlogos`, `Logo ${name.toLowerCase()} Việt Nam: 1 thương hiệu (SVG, PNG) · vnlogos`) : t(`${name} logos from Vietnam: ${n} brands (SVG, PNG) · vnlogos`, `Logo ${name.toLowerCase()} Việt Nam: ${n} thương hiệu (SVG, PNG) · vnlogos`)),
    h1: t(`${name} logos`, `Logo ${name.toLowerCase()}`),
    desc: t(`Logos of ${n} Vietnamese ${name.toLowerCase()}: ${some}${n > 6 ? t(" and more", " và nhiều tên khác") : ""}. Each logo is a square tile on the brand colour, as SVG and PNG, with its colours, free to download.`,
      `Logo ${n} ${name.toLowerCase()} ở Việt Nam: ${some}${n > 6 ? " và nhiều tên khác" : ""}. Mỗi logo là tile vuông trên màu thương hiệu, có SVG và PNG, kèm mã màu, tải về miễn phí.`),
  }
}

export const Route = createFileRoute("/{-$lang}/category/$slug")({
  loader: ({ params }) => {
    if (!catBySlug.has(params.slug)) throw notFound()
    return null
  },
  head: ({ params }) => {
    const lang: Lang = toLang(params.lang)
    const c = catBySlug.get(params.slug)
    if (!c) return {}
    const w = words(lang, c), path = catHref(c)
    const page = pageUrl(lang, path)
    const list = entriesOf(c)
    return seo({
      lang, path, title: w.title, description: w.desc, noindex: list.length < THIN,
      ld: {
        "@graph": [
          {
            "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
            isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
            mainEntity: {
              "@type": "ItemList", numberOfItems: list.length,
              itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.e.name, url: pageUrl(lang, `logo/${x.e.id}/`) })),
            },
          },
          breadcrumbLd(lang, [[catName(lang, c), path]]),
        ],
      },
    })
  },
  component: CategoryPage,
})

function CategoryPage() {
  const { slug } = Route.useParams()
  const t = useT()
  const lang = useLang()
  const c = catBySlug.get(slug)!
  const w = words(lang, c)
  const list = entriesOf(c)
  const local = list.filter((x) => !isGlobal(x)), global = list.filter(isGlobal)
  const tiles = (l: Entry[]) => l.map((entry) => ({ entry }))
  return (
    <main id="main" className={FRAME}>
      <PageHead back="#logos" crumbs={[[t("Logos", "Logo"), "#logos"], [catName(lang, c), ""]]} title={w.h1} desc={w.desc} />
      <CategoryShell
        label={w.h1}
        all={{ to: TAB_PATH.vn, label: t("All Vietnamese brands", "Mọi thương hiệu Việt"), n: tabCount("vn") }}
        groups={catPages.map((x) => ({ to: catHref(x), label: catName(lang, x), n: entriesOf(x).length, current: x === c }))}
      >
        {(size) => <>
          {local.length > 0 && <TileGrid items={tiles(local)} size={size} />}
          {global.length > 0 && (
            <>
              <div className={cn("mb-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1", local.length > 0 && "mt-10")}>
                <h2 id="h-global" className="text-[17px] font-semibold tracking-[-0.02em]">
                  {t("International brands", "Thương hiệu quốc tế")} <span className="text-[13px] font-medium text-muted-foreground tabular-nums">{global.length}</span>
                </h2>
                <SiteLink to="logos/global/" className="group/more inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground">
                  {t("All international brands", "Mọi thương hiệu quốc tế")} <ArrowRightIcon className="size-3.5 transition-transform group-hover/more:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                </SiteLink>
              </div>
              <TileGrid items={tiles(global)} size={size} />
            </>
          )}
          {c !== "Dishes" && (
            <p className={GROUP_NOTE}>
              {t(<>These names and logos are trademarks of their owners; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
                <>Các tên và logo này là nhãn hiệu của chủ sở hữu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
            </p>
          )}
        </>}
      </CategoryShell>
    </main>
  )
}
