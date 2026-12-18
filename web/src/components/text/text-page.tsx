// Legal, license, privacy and contributing: one layout, as textPage() in the old site.mjs.
import { DocShell } from "@/components/text/doc-shell"
import { Prose } from "@/components/text/prose"
import { PAGES, textPage, updatedIn, type Slug } from "@/content/text-pages"
import { REPO } from "@/lib/data"
import { href, toLang, tFor, useLang, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

/** head() for a text page route. */
export function textHead(slug: Slug) {
  return ({ params }: { params: { lang?: string } }) => {
    const lang: Lang = toLang(params.lang)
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
        { title: t("Legal and project", "Pháp lý và dự án"), links: PAGES.map(([s, name]) => ({ text: t(name.en, name.vi), to: `${s}/`, current: s === slug })) },
        { title: t("Elsewhere", "Nơi khác"), links: [{ text: t("Docs", "Tài liệu"), to: "docs/" }, { text: "GitHub", ext: REPO }] },
      ]}
      title={p.title} intro={p.intro} updated={`${t("Last updated", "Cập nhật lần cuối")} ${updatedIn(lang)}`} heads={p.heads}
    >
      {lang !== "en" && lang !== "vi" && slug !== "contributing" && (
        <p className="mb-8 rounded-lg border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          {t(<>This page is a translation. Where it differs from the <a href={href("en", `${slug}/`)} lang="en" className="underline underline-offset-2">English version</a>, the English version applies.</>,
            <>Trang này là bản dịch. Chỗ nào khác với <a href={href("en", `${slug}/`)} lang="en" className="underline underline-offset-2">bản tiếng Anh</a> thì theo bản tiếng Anh.</>)}
        </p>
      )}
      <Prose parts={p.parts} />
    </DocShell>
  )
}
