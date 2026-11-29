// Docs: the npx CLI, components, the package, files, CDN and the shadcn registry. The text is
// web/src/content/docs.html (and docs.vi.html), parsed at load into HTML and code blocks.
import { createFileRoute } from "@tanstack/react-router"
import { DocShell } from "@/components/text/doc-shell"
import { Prose } from "@/components/text/prose"
import { DOCS } from "@/content/docs"
import { useLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/docs")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "docs/",
      title: vi ? "Tài liệu · vnlogos" : "Docs · vnlogos",
      description: vi
        ? "Cách dùng vnlogos: CLI npx, component React, gói npm, file, link CDN và shadcn registry."
        : "How to use vnlogos: the npx CLI, React components, the npm package, files, CDN links and the shadcn registry.",
    })
  },
  component: Docs,
})

function Docs() {
  const d = DOCS[useLang()]
  return (
    <DocShell
      sideLabel={d.sideLabel} toggle={d.toggle} crumbs={d.crumbs} tocLabel={d.tocLabel}
      groups={d.groups.map((g) => ({ title: g.title, links: g.links.map((l) => ({ text: l.text, hash: l.id })) }))}
      title={d.title} intro={<span dangerouslySetInnerHTML={{ __html: d.intro }} />} heads={d.heads}
    >
      <Prose parts={d.parts} />
    </DocShell>
  )
}
