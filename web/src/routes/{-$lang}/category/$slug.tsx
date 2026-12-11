// /category/<slug>/: one page per group of logos (banks, dishes, and each brand category), so search
// has a page for "logo ngân hàng việt nam" or "logo cà phê" and every logo page a real parent in its
// breadcrumb. The home Logos browser (#logos?cat=…) filters the same groups in place.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { FRAME, PageHead, SEC } from "@/components/logo/parts"
import { LogoCard, LogoGrid, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REPO, SITE, banks, brands, catBySlug, catHref, catName, catPages, dishes } from "@/lib/data"
import { tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, seo } from "@/lib/seo"

function entriesOf(c: string): Entry[] {
  if (c === "Banks") return banks.map((e) => ({ kind: "bank", e }))
  if (c === "Dishes") return dishes.map((e) => ({ kind: "dish", e }))
  return brands.filter((b) => b.category === c).map((e) => ({ kind: "brand", e }))
}
/** Fewer logos than this: the page is noindex and out of the sitemap (scripts/web-assets.mjs). */
const THIN = 3
const names = (list: Entry[], n = 6) => list.slice(0, n).map((x) => x.e.name).join(", ")

/** Title, heading and description, in the page's language. */
function words(lang: Lang, c: string) {
  const t = tFor(lang), list = entriesOf(c), n = list.length, some = names(list)
  if (c === "Banks") return {
    title: t(`${n} Vietnamese bank logos, vector (SVG, PNG) · vnlogos`, `Logo ${n} ngân hàng Việt Nam vector (SVG, PNG) · vnlogos`),
    h1: t("Vietnamese bank logos", "Logo ngân hàng Việt Nam"),
    desc: t(`The logos of ${n} banks that issue cards in Vietnam: ${some} and more. Wordmarks as SVG or PNG with the bank's colours, free to download, or add them to a React, Vue, Svelte, Swift or Android app.`,
      `Logo của ${n} ngân hàng phát hành thẻ ở Việt Nam: ${some} và các ngân hàng khác. Logo chữ dạng SVG hoặc PNG kèm màu thương hiệu, tải miễn phí, hoặc thêm vào app React, Vue, Svelte, Swift, Android.`),
  }
  if (c === "Dishes") return {
    title: t(`${n} Vietnamese food icons and logos (SVG) · vnlogos`, `${n} icon và logo món ăn Việt Nam (SVG) · vnlogos`),
    h1: t("Vietnamese dishes", "Món ăn Việt Nam"),
    desc: t(`${n} Vietnamese dishes drawn for vnlogos, each as an icon and a round seal logo: ${some} and more. SVG, MIT licence, free for any project.`,
      `${n} món ăn Việt Nam vẽ riêng cho vnlogos, mỗi món có một icon và một logo con dấu tròn: ${some} và nhiều món khác. SVG, giấy phép MIT, dùng miễn phí cho mọi dự án.`),
  }
  const name = catName(lang, c)
  return {
    title: t(`${name} logos from Vietnam: ${n} ${n === 1 ? "brand" : "brands"} (SVG, PNG) · vnlogos`, `Logo ${name.toLowerCase()} Việt Nam: ${n} thương hiệu (SVG, PNG) · vnlogos`),
    h1: t(`${name} logos`, `Logo ${name.toLowerCase()}`),
    desc: t(`${n} ${name.toLowerCase()} brands as Vietnamese card statements show them: ${some}${n > 6 ? " and more" : ""}. Each logo is a square tile on the brand colour, as SVG and PNG, with its colours.`,
      `${n} thương hiệu ${name.toLowerCase()} như trên sao kê thẻ ở Việt Nam: ${some}${n > 6 ? " và các thương hiệu khác" : ""}. Mỗi logo là tile vuông trên màu thương hiệu, có SVG và PNG, kèm mã màu.`),
  }
}

export const Route = createFileRoute("/{-$lang}/category/$slug")({
  loader: ({ params }) => {
    if (!catBySlug.has(params.slug)) throw notFound()
    return null
  },
  head: ({ params }) => {
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    const c = catBySlug.get(params.slug)
    if (!c) return {}
    const w = words(lang, c), path = catHref(c), pre = lang === "vi" ? "vi/" : ""
    const page = `${SITE}${pre}${path}`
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
              itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.e.name, url: `${SITE}${pre}logo/${x.e.id}/` })),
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
  return (
    <main id="main" className={FRAME}>
      <PageHead back="#logos" crumbs={[[`Logo${t("s", "")}`, "#logos"], [catName(lang, c), ""]]} title={w.h1} desc={w.desc} />
      <section className="px-4 pb-12 sm:px-8 md:pb-16" aria-label={w.h1}>
        <LogoGrid>{list.map((x) => <LogoCard key={x.e.id} entry={x} />)}</LogoGrid>
        {c !== "Dishes" && (
          <p className="mt-[26px] rounded-xl border px-[18px] py-4 text-[13px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3">
            {t(<>These names and logos are trademarks of their owners; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
              <>Các tên và logo này là nhãn hiệu của chủ sở hữu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
          </p>
        )}
      </section>
      <section className={SEC} aria-labelledby="h-cats">
        <h2 id="h-cats" className="mb-5 text-[clamp(24px,2.6vw,30px)] font-semibold tracking-[-0.03em]">{t("Other groups", "Nhóm khác")}</h2>
        <ul className="flex flex-wrap gap-2">
          {catPages.filter((x) => x !== c).map((x) => (
            <li key={x}>
              <SiteLink to={catHref(x)} className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] text-secondary-foreground hover:border-foreground hover:text-foreground">
                {catName(lang, x)} <span className="font-mono text-[11.5px] text-muted-foreground">{entriesOf(x).length}</span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
