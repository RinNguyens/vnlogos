// About, contact, legal, privacy and contributing: one layout, the text in the shell Docs uses. The license has its
// own page (license-page.tsx) and takes its head() from here.
import { DocShell } from "@/components/text/doc-shell"
import { Prose } from "@/components/text/prose"
import { PAGES, textPage, updatedIn, type Slug } from "@/content/text-pages"
import { REPO } from "@/lib/data"
import { href, toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

/** head() for a text page route. */
export function textHead(slug: Slug) {
  return ({ params }: { params: { lang?: string } }) => {
    const lang: Lang = toLang(params.lang)
    const p = textPage(lang, slug)
    return seo({ lang, path: `${slug}/`, title: `${p.title} · vnlogos`, description: p.description })
  }
}

/** On a page in a dictionary language: the English version is the one that applies. */
export function TranslationNote({ slug, className }: { slug: Slug; className?: string }) {
  const t = useT()
  return (
    <p className={cn("max-w-[74ch] rounded-[20px] bg-well px-[18px] py-3.5 text-[14.5px] leading-[23px] text-muted-foreground", className)}>
      {t(<>This page is a translation. Where it differs from the <a href={href("en", `${slug}/`)} lang="en" className="underline underline-offset-2">English version</a>, the English version applies.</>,
        <>Trang này là bản dịch. Chỗ nào khác với <a href={href("en", `${slug}/`)} lang="en" className="underline underline-offset-2">bản tiếng Anh</a> thì theo bản tiếng Anh.</>)}
    </p>
  )
}

export function TextPage({ slug }: { slug: Slug }) {
  const lang = useLang()
  const t = tFor(lang)
  const p = textPage(lang, slug)
  const shelf = t("Legal and project", "Pháp lý và dự án")
  return (
    <DocShell
      sideLabel={t("Pages", "Các trang")}
      // Where the page stands among its kind: "Legal and project · 2 / 5".
      kicker={`${shelf} · ${PAGES.findIndex(([s]) => s === slug) + 1} / ${PAGES.length}`}
      groups={[
        { title: shelf, links: PAGES.map(([s, name]) => ({ text: t(name.en, name.vi), to: `${s}/`, current: s === slug })) },
        { title: t("On this page", "Trong trang này"), wide: true, links: p.heads.map((h) => ({ text: h.text, hash: h.id })) },
        { title: t("Elsewhere", "Nơi khác"), links: [{ text: t("Docs", "Tài liệu"), to: "docs/" }, { text: "GitHub", ext: REPO }] },
      ]}
      title={p.title} intro={p.intro} updated={`${t("Last updated", "Cập nhật lần cuối")} ${updatedIn(lang)}`}
    >
      {lang !== "en" && lang !== "vi" && (slug === "legal" || slug === "license" || slug === "privacy") && (
        <TranslationNote slug={slug} className="mb-8" />
      )}
      <Prose parts={p.parts} />
    </DocShell>
  )
}
