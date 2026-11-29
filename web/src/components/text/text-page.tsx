// Legal, license, privacy and contributing: one layout, as textPage() in the old site.mjs.
import { DocShell } from "@/components/text/doc-shell"
import { Prose } from "@/components/text/prose"
import { PAGES, UPDATED, textPage, type Slug } from "@/content/text-pages"
import { REPO } from "@/lib/data"
import { tFor, useLang, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

/** head() for a text page route. */
export function textHead(slug: Slug) {
  return ({ params }: { params: { lang?: string } }) => {
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    const p = textPage(lang, slug)
    return seo({ lang, path: `${slug}/`, title: `${p.title} · vnlogos`, description: p.description })
  }
}

export function TextPage({ slug }: { slug: Slug }) {
  const lang = useLang()
  const t = tFor(lang)
  const p = textPage(lang, slug)
  return (
    <DocShell
      sideLabel={t("Pages", "Các trang")} toggle={p.title} crumbs={t("Breadcrumb", "Đường dẫn")} tocLabel={t("On this page", "Trong trang này")}
      groups={[
        { title: t("Legal and project", "Pháp lý và dự án"), links: PAGES.map(([s, name]) => ({ text: name[lang], to: `${s}/`, current: s === slug })) },
        { title: t("Elsewhere", "Nơi khác"), links: [{ text: t("Docs", "Tài liệu"), to: "docs/" }, { text: "GitHub", ext: REPO }] },
      ]}
      title={p.title} intro={p.intro} updated={`${t("Last updated", "Cập nhật lần cuối")} ${UPDATED[lang]}`} heads={p.heads}
    >
      <Prose parts={p.parts} />
    </DocShell>
  )
}
