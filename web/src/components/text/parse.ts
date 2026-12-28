// Long text written as HTML (the Docs templates, the legal pages) split into parts React can draw:
// HTML chunks for .prose-vn, and code blocks that become CodeBlock and PmTabs. Same rules as the
// old site.mjs: <pre class="x" data-title data-lang> is a copyable block, <div class="x-tabs"> a
// tabbed one, <div class="x-ads"></div> the AdSense choice (AdChoice), every <table> scrolls inside .table-wrap, and "../" links point into the page's language.
import { CDN, COUNT, REPO, SITE, TOTAL_FILES, VERSION, banks, brands, dishes, flagCount, lineCount, techCount, provinceCount } from "@/lib/data"
import { href, type Lang } from "@/lib/i18n"

export type Part =
  | { t: "html"; html: string }
  | { t: "code"; title: string; lang?: string; code: string }
  | { t: "tabs"; tabs: [tab: string, code: string][] }
  | { t: "ads" }

export type Head = { id: string; text: string }

const VARS: Record<string, string | number> = {
  TOTAL: TOTAL_FILES, COUNT, BANKS: banks.length, BRANDS: brands.length, DISHES: dishes.length, LINES: lineCount, TECH: techCount, FLAGS: flagCount, PROVINCES: provinceCount, VERSION, SITE, REPO, CDN,
}

const unesc = (s: string) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/** {{TOTAL}}-style variables. */
export const fill = (s: string) => s.replace(/\{\{(\w+)\}\}/g, (m, k: string) => String(VARS[k] ?? m))

/** Pages sit one level under the language root: "../x/" is /x/ or /vi/x/, "../../x/" the English page. */
function links(html: string, lang: Lang) {
  return html
    .replace(/href="\.\.\/\.\.\/([^"]*)"/g, (_, p: string) => `href="/${p}"`)
    .replace(/href="\.\.\/([^"]*)"/g, (_, p: string) => `href="${href(lang, p)}"`)
}

const wrapTables = (html: string) =>
  html.replace(/<div class="table-wrap">\s*<table>/g, "<table>").replace(/<\/table>\s*<\/div>/g, "</table>")
    .replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>")

const BLOCK = /<pre class="x" data-title="([^"]+)"(?: data-lang="(\w+)")?>([\s\S]*?)<\/pre>|<div class="x-tabs">([\s\S]*?)<\/div>|<div class="x-ads"><\/div>/g

/** HTML with code markers into parts. */
export function parse(html: string, lang: Lang): Part[] {
  const src = links(fill(html), lang)
  const parts: Part[] = []
  const push = (chunk: string) => { if (chunk.trim()) parts.push({ t: "html", html: wrapTables(chunk) }) }
  let last = 0
  for (const m of src.matchAll(BLOCK)) {
    push(src.slice(last, m.index))
    last = m.index + m[0].length
    if (m[0] === '<div class="x-ads"></div>') { parts.push({ t: "ads" }); continue }
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- an optional regex group is undefined when it did not match
    if (m[4] !== undefined) {
      parts.push({ t: "tabs", tabs: [...m[4].matchAll(/<pre data-tab="(\w+)">([\s\S]*?)<\/pre>/g)].map(([, tab, txt]) => [tab, unesc(txt.trim())]) })
    } else {
      parts.push({ t: "code", title: m[1], lang: m[2], code: unesc(m[3].replace(/^\n/, "").replace(/\n\s*$/, "")) })
    }
  }
  push(src.slice(last))
  return parts
}

/** The h2s with an id, for "On this page". */
export function heads(parts: Part[]): Head[] {
  const out: Head[] = []
  for (const p of parts) {
    if (p.t !== "html") continue
    for (const m of p.html.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)) out.push({ id: m[1], text: unesc(m[2].replace(/<[^>]+>/g, "")).trim() })
  }
  return out
}

/** A copyable block inside an HTML string, picked up by parse(). */
export const blk = (title: string, text: string, lang?: string) =>
  `<pre class="x" data-title="${esc(title)}"${lang ? ` data-lang="${lang}"` : ""}>${esc(text)}</pre>`

/** A table inside an HTML string (cells are HTML). parse() wraps it in .table-wrap. */
export const tbl = (head: string[], rows: string[][]) =>
  `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`
