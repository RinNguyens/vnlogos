// One guide, in the shell Docs and the text pages use: the guides and the page's own sections at the side,
// the text with its figures, then the sources.
import { useMemo } from "react"
import { FIGURES } from "@/components/guides/figures"
import { DocShell } from "@/components/text/doc-shell"
import { esc, heads, parse, type Part } from "@/components/text/parse"
import { Prose, type Piece } from "@/components/text/prose"
import { AUTHOR, GUIDES, guideById, guideText, type GuideEntry } from "@/content/guides"
import { SITE } from "@/lib/data"
import { LANG_TAG, duo, longDate, tFor, useLang, type Lang } from "@/lib/i18n"
import { breadcrumbLd, pageUrl, seo } from "@/lib/seo"

export function guideHead(lang: Lang, g: GuideEntry) {
  const t = tFor(lang), d = duo(lang), path = `guides/${g.id}/`
  return seo({
    lang, path, title: `${g.title[d]} · vnlogos`, description: g.description[d],
    ld: {
      "@graph": [
        {
          "@type": "Article", headline: g.title[d], description: g.description[d], inLanguage: LANG_TAG[lang],
          datePublished: g.date, dateModified: g.date, mainEntityOfPage: pageUrl(lang, path), image: `${SITE}assets/drum-og.png`,
          author: { "@type": "Person", name: AUTHOR, url: pageUrl(lang, "about/") },
          publisher: { "@type": "Organization", name: "vnlogos", url: SITE, logo: `${SITE}assets/drum-og.png` },
        },
        breadcrumbLd(lang, [[t("Guides", "Bài viết"), "guides/"], [g.title[d], path]]),
      ],
    },
  })
}

export function GuidePage({ id }: { id: string }) {
  const lang = useLang()
  const t = tFor(lang), d = duo(lang)
  const g = guideById.get(id)!, text = guideText(id, d)
  const { pieces, sections } = useMemo(() => {
    const sources = `<h2 id="sources">${d === "vi" ? "Nguồn" : "Sources"}</h2><ul>${text.sources.map(([name, url]) => `<li><a href="${esc(url)}">${esc(name)}</a></li>`).join("")}</ul>`
    // The text is cut at its figures: every second piece is a figure's name.
    const parts: Part[] = []
    const out = (text.body + sources).split(/<!--fig:(\w+)-->/).flatMap((s, i): Piece[] => {
      if (i % 2) { const Fig = FIGURES[s]; return [{ t: "node", key: s, node: <Fig /> }] }
      const p = parse(s, lang)
      parts.push(...p)
      return p
    })
    return { pieces: out, sections: heads(parts) }
  }, [text, d, lang])
  return (
    <DocShell
      sideLabel={t("Guides", "Bài viết")}
      kicker={t("Guides", "Bài viết")}
      groups={[
        { title: t("On this page", "Trong bài này"), wide: true, links: sections.map((h) => ({ text: h.text, hash: h.id })) },
        { title: t("Guides", "Bài viết"), links: [{ text: t("All guides", "Mọi bài viết"), to: "guides/" }, ...GUIDES.map((x) => ({ text: x.title[d], to: `guides/${x.id}/`, current: x.id === id }))] },
      ]}
      title={g.title[d]} intro={text.intro}
      updated={<>{t("By", "Người viết:")} {AUTHOR} · <time dateTime={g.date}>{longDate(g.date, lang)}</time></>}
    >
      <Prose parts={pieces} />
    </DocShell>
  )
}
