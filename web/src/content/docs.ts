// The Docs page, from the HTML templates (docs.html, docs.vi.html, docs.<lang>.html), parsed once at load:
// the sidebar groups, the labels, the intro and the body as parts for the page to draw.
import en from "./docs.html?raw"
import vi from "./docs.vi.html?raw"
import { fill, heads, parse, type Head, type Part } from "@/components/text/parse"
import { type Lang, type Duo } from "@/lib/i18n"

export type DocsPage = {
  title: string; intro: string; sideLabel: string; toggle: string; crumbs: string; tocLabel: string
  groups: { title: string; links: { id: string; text: string }[] }[]
  parts: Part[]; heads: Head[]
}

const pick = (s: string, re: RegExp) => s.match(re)?.[1]?.trim() ?? ""

function load(tpl: string, lang: Lang): DocsPage {
  const side = pick(tpl, /<div class="side-links"[^>]*>([\s\S]*?)<\/div>/)
  const groups = [...side.matchAll(/<h5>([\s\S]*?)<\/h5>([\s\S]*?)(?=<h5>|$)/g)].map(([, title, rest]) => ({
    title: title.trim(),
    links: [...rest.matchAll(/<a href="#([^"]+)">([\s\S]*?)<\/a>/g)].map(([, id, text]) => ({ id, text: text.trim() })),
  }))
  const main = pick(tpl, /<main id="main" class="doc">([\s\S]*?)<\/main>/)
  const intro = pick(main, /<p class="intro">([\s\S]*?)<\/p>/)
  const body = main.slice(main.indexOf("</p>", main.indexOf('class="intro"')) + 4)
  const parts = parse(body, lang)
  return {
    title: pick(main, /<h1>([\s\S]*?)<\/h1>/),
    intro: fill(intro),
    sideLabel: pick(tpl, /<aside class="side"[^>]*aria-label="([^"]+)"/),
    toggle: pick(tpl, /<button class="side-toggle"[^>]*>([^<]*)</),
    crumbs: pick(tpl, /<nav class="crumbs" aria-label="([^"]+)"/),
    tocLabel: pick(tpl, /<nav class="toc" aria-label="([^"]+)"/),
    groups, parts, heads: heads(parts),
  }
}

export const DOCS: Record<Duo, DocsPage> = { en: load(en, "en"), vi: load(vi, "vi") }

// The dictionary languages: docs.<lang>.html, translated from docs.html. Loaded before the page
// renders: in the layout route and in src/client.tsx.
const files = import.meta.glob<string>(["./docs.*.html", "!./docs.vi.html"], { query: "?raw", import: "default" })
const MORE: Partial<Record<Lang, DocsPage>> = {}
export async function loadDocs(lang: Lang) {
  const file = files[`./docs.${lang}.html`] as (() => Promise<string>) | undefined
  if (lang === "en" || lang === "vi" || MORE[lang] || !file) return
  MORE[lang] = load(await file(), lang)
}
/** The Docs page in a language: English when it has none. */
export const docsIn = (lang: Lang): DocsPage => (lang === "en" || lang === "vi" ? DOCS[lang] : MORE[lang] ?? DOCS.en)
