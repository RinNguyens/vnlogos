// Docs: the npx CLI, components, the package, files, CDN and the shadcn registry. The text is
// web/src/content/docs.html (and docs.vi.html), parsed at load into HTML and code blocks. The
// {{START_*}} markers in "Getting started" are filled here with the sponsors' logos.
import { createFileRoute } from "@tanstack/react-router"
import { DocShell } from "@/components/text/doc-shell"
import { Prose } from "@/components/text/prose"
import { esc, type Part } from "@/components/text/parse"
import { DOCS } from "@/content/docs"
import { href, useLang, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { addArgs, startExample } from "@/lib/sponsor-example"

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

/** "Getting started" with these logos: the command, the files it writes, the imports and the tags. */
function withStart(parts: Part[], lang: Lang): Part[] {
  const ex = startExample(3)
  const vi = lang === "vi"
  const and = vi ? " và " : " and "
  const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")}${and}${xs.at(-1)}` : xs[0])
  const names = ex.map((e) => `<b>${esc(e.sponsor)}</b>`)
  const sponsors = `<a href="${href(lang, "sponsor/")}">${vi ? "nhà tài trợ" : names.length > 1 ? "sponsors" : "sponsor"}</a>`
  const note = !names.length ? ""
    : vi ? ` Ví dụ dùng logo của ${list(names)}, ${sponsors} của vnlogos.`
    : ` The example uses ${list(names)}, ${names.length > 1 ? "" : "a "}vnlogos ${sponsors}.`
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

// Filled once per language at load: the example is the same for every visitor.
const PAGES = { en: { ...DOCS.en, parts: withStart(DOCS.en.parts, "en") }, vi: { ...DOCS.vi, parts: withStart(DOCS.vi.parts, "vi") } }

function Docs() {
  const d = PAGES[useLang()]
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
