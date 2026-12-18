// Docs: the npx CLI, components, the package, files, CDN and the shadcn registry. The text is
// web/src/content/docs.html (and docs.vi.html), parsed at load into HTML and code blocks. The
// {{START_*}} markers in "Getting started" are filled here with the sponsors' logos.
import { createFileRoute } from "@tanstack/react-router"
import { DocShell } from "@/components/text/doc-shell"
import { Prose } from "@/components/text/prose"
import { esc, type Part } from "@/components/text/parse"
import { docsIn, type DocsPage } from "@/content/docs"
import { href, useLang, type Lang, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { addArgs, startExample } from "@/lib/sponsor-example"

export const Route = createFileRoute("/{-$lang}/docs")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "docs/",
      title: t("Docs · vnlogos", "Tài liệu · vnlogos"),
      description: t("How to use vnlogos: the npx CLI, React components, the npm package, files, CDN links and the shadcn registry.", "Cách dùng vnlogos: CLI npx, component React, gói npm, file, link CDN và shadcn registry."),
    })
  },
  component: Docs,
})

/** "Getting started" with these logos: the command, the files it writes, the imports and the tags. */
function withStart(parts: Part[], lang: Lang): Part[] {
  const ex = startExample()
  const t = tFor(lang)
  const and = t(" and ", " và ")
  const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")}${and}${xs.at(-1)}` : xs[0])
  const names = ex.map((e) => `<b>${esc(e.sponsor)}</b>`)
  const sponsors = `<a href="${href(lang, "sponsor/")}">${t(names.length > 1 ? "sponsors" : "sponsor", "nhà tài trợ")}</a>`
  const note = !names.length ? ""
    : names.length > 1 ? t(` The example uses ${list(names)}, vnlogos ${sponsors}.`, ` Ví dụ dùng logo của ${list(names)}, ${sponsors} của vnlogos.`)
    : t(` The example uses ${list(names)}, a vnlogos ${sponsors}.`, ` Ví dụ dùng logo của ${list(names)}, ${sponsors} của vnlogos.`)
  const marks: Record<string, string> = {
    START_ADD: addArgs(ex),
    START_FILES: list(ex.map((e) => `<code>components/logos/${e.file}.tsx</code>`)),
    START_NOTE: note,
    START_IMPORTS: ex.map((e) => `import { ${e.name} } from "@/components/logos/${e.file}";`).join("\n"),
    START_TAGS: ex.map((e) => `<${e.name} ${e.prop} />`).join("\n"),
  }
  const put = (s: string) => s.replace(/\{\{(START_\w+)\}\}/g, (m, k: string) => marks[k] ?? m)
  return parts.map((p) => (p.t === "html" ? { ...p, html: put(p.html) } : p.t === "code" ? { ...p, code: put(p.code) } : p))
}

// Filled once per language: the example is the same for every visitor.
const PAGES = new Map<Lang, DocsPage>()
function page(lang: Lang) {
  let p = PAGES.get(lang)
  if (!p) { const d = docsIn(lang); p = { ...d, parts: withStart(d.parts, lang) }; PAGES.set(lang, p) }
  return p
}

function Docs() {
  const d = page(useLang())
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
