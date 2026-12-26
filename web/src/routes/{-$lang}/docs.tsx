// Docs: the npx CLI, components, the package, files, CDN and the shadcn registry. The text is
// web/src/content/docs.html (and docs.vi.html), parsed at load into HTML and code blocks. The
// {{START_*}} markers in "Getting started" are filled here with the sponsors' logos. Every topic is
// on the one page, under its anchor, and opens like a page of its own: a line saying where it is
// ("Docs · Package · 7 / 23"), its title, its lead. The side list finds a topic by its title or its
// words. The first topic's head is the page's own; it opens with the quick start and closes with
// cards to the topics after it.
import { createFileRoute } from "@tanstack/react-router"
import { DocShell } from "@/components/text/doc-shell"
import { Prose, insert, type Piece } from "@/components/text/prose"
import { GoOn, QuickStart } from "@/components/text/quick-start"
import { esc, type Part } from "@/components/text/parse"
import { docsIn, type DocsPage } from "@/content/docs"
import { fold } from "@/lib/data"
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

/** Each topic's words for the side list's search: the text and code from its h2 to the next, folded. */
function topicText(parts: Part[]): Record<string, string> {
  const out: Record<string, string> = {}
  let id = ""
  const add = (s: string) => { if (id) out[id] += ` ${fold(s)}` }
  const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ")
  for (const p of parts) {
    if (p.t === "code") add(p.code)
    else if (p.t === "tabs") add(p.tabs.map(([, code]) => code).join(" "))
    else if (p.t === "html") for (const bit of p.html.split(/(?=<h2 id=")/)) {
      const m = bit.match(/^<h2 id="([^"]+)"/)
      if (m) { id = m[1]; out[id] = "" }
      add(plain(bit))
    }
  }
  return out
}

// Filled once per language: the example is the same for every visitor.
type Page = DocsPage & { hay: Record<string, string> }
const PAGES = new Map<Lang, Page>()
function page(lang: Lang) {
  let p = PAGES.get(lang)
  if (!p) { const d = docsIn(lang); const parts = withStart(d.parts, lang); p = { ...d, parts, hay: topicText(parts) }; PAGES.set(lang, p) }
  return p
}

/** The topics "Go on" leads to, with a line each; their names are the docs' own. */
const NEXT = ["cli", "components", "agents", "mcp"] as const

function Docs() {
  const lang = useLang()
  const t = tFor(lang)
  const d = page(lang)
  const name = new Map(d.heads.map((h) => [h.id, h.text]))
  const lines: Record<(typeof NEXT)[number], string> = {
    cli: t("Runs with npx, nothing to install", "Chạy bằng npx, không cần cài"),
    components: t("The props of each component", "Prop của từng component"),
    agents: t("Teach your coding agent to use vnlogos", "Dạy agent lập trình dùng vnlogos"),
    mcp: t("For Claude Code, Cursor and Copilot", "Cho Claude Code, Cursor và Copilot"),
  }
  // Where each topic stands: the docs' name, its group in the side list, its number of them all.
  const order = d.groups.flatMap((g) => g.links.map((l) => ({ id: l.id, group: g.title })))
  const kicker = (id?: string) => {
    const i = order.findIndex((o) => o.id === id)
    return i < 0 ? d.title : `${d.title} · ${order[i].group} · ${i + 1} / ${order.length}`
  }
  // The quick start goes right under the title of the first topic, the cards at that topic's end.
  const first = d.heads[0]?.id, second = d.heads[1]?.id
  let parts: Piece[] = d.parts
  if (first) parts = insert(parts, new RegExp(`<h2 id="${first}"[^>]*>[\\s\\S]*?</h2>`), { t: "node", key: "quick-start", node: <QuickStart /> }, "after")
  if (second) parts = insert(parts, new RegExp(`<h2 id="${second}"`), { t: "node", key: "go-on", node: <GoOn links={NEXT.filter((id) => name.has(id)).map((id) => ({ id, name: name.get(id)!, desc: lines[id] }))} /> }, "before")
  // Every topic after the first gets its line over the title; the first one's is the page's.
  parts = parts.map((p) => (p.t === "html" ? { ...p, html: p.html.replace(/<h2 id="([^"]+)"/g, (m, id: string) => (id === first ? m : `<p class="doc-kicker">${esc(kicker(id))}</p>${m}`)) } : p))
  return (
    <DocShell
      sideLabel={d.sideLabel} kicker={kicker(first)} leads
      groups={d.groups.map((g) => ({ title: g.title, links: g.links.map((l) => ({ text: l.text, hash: l.id })) }))}
      search={{
        label: t("Search the docs", "Tìm trong tài liệu"), hay: d.hay,
        none: t("No topic matches. Try another word, like “vue” or “cdn”.", "Không thấy mục nào khớp. Thử từ khác, như “vue” hay “cdn”."),
      }}
      title={d.title} intro={<span dangerouslySetInnerHTML={{ __html: d.intro }} />}
    >
      <Prose parts={parts} />
    </DocShell>
  )
}
