// Draws parsed long text: HTML chunks (.doc-html, styled in styles/text.css), code markers as
// CodeBlock / PmTabs, and whatever a page slips in between them (Docs puts its quick start there).
// Links to other pages of the site inside the HTML navigate through the router.
import { useRouter } from "@tanstack/react-router"
import type { MouseEvent, ReactNode } from "react"
import { AdChoice } from "@/components/site/ad-consent"
import { CodeBlock, CodeTabs, PMS, PmTabs, RUN, type Pm } from "@/components/site/code"
import type { Part } from "@/components/text/parse"
import { cn } from "@/lib/utils"

/** A part of the text, or a component standing between two parts. */
export type Piece = Part | { t: "node"; key: string; node: ReactNode }

export function useProseLinks() {
  const router = useRouter()
  return (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a")
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return
    const h = a.getAttribute("href") || ""
    if (!h.startsWith("/") || h.startsWith("//") || /\.\w+$/.test(h.split(/[?#]/)[0])) return
    e.preventDefault()
    router.navigate({ href: h })
  }
}

/**
 * Cuts the text at the first place `at` matches in an HTML chunk and puts `piece` there: before
 * the match, or after it. Unchanged when nothing matches.
 */
export function insert(pieces: Piece[], at: RegExp, piece: Piece, where: "before" | "after"): Piece[] {
  const out: Piece[] = []
  let done = false
  for (const p of pieces) {
    const m = !done && p.t === "html" ? at.exec(p.html) : null
    if (!m || p.t !== "html") { out.push(p); continue }
    done = true
    const cut = where === "before" ? m.index : m.index + m[0].length
    const head = p.html.slice(0, cut), tail = p.html.slice(cut)
    if (head.trim()) out.push({ t: "html", html: head })
    out.push(piece)
    if (tail.trim()) out.push({ t: "html", html: tail })
  }
  return out
}

function Tabs({ tabs }: { tabs: [string, string][] }) {
  const map = new Map(tabs)
  if (tabs.every(([k]) => (PMS as readonly string[]).includes(k))) return <PmTabs className="doc-code" cmd={(p: Pm) => map.get(p) ?? tabs[0][1]} />
  return <CodeTabs className="doc-code" panes={tabs.map(([tab, code]) => ({ tab, code, plain: true }))} />
}

/**
 * A terminal block of `npx …` commands becomes npm / pnpm / yarn / bun tabs, like the install block.
 * Any other terminal block (curl, pip) is drawn as terminal text, with a prompt before each command.
 */
function Code({ title, code, lang }: { title: string; code: string; lang?: string }) {
  const lines = code.split("\n")
  if (title === "Terminal" && !lang && lines.every((l) => l.startsWith("npx ")))
    return <PmTabs className="doc-code" cmd={(p: Pm) => lines.map((l) => `${RUN[p]} ${l.slice(4)}`).join("\n")} />
  const shell = lang === "sh" || title.toLowerCase() === "terminal"
  return <CodeBlock className="doc-code" title={title} code={code} plain={!lang} shell={shell} />
}

export function Prose({ parts, className }: { parts: Piece[]; className?: string }) {
  const onClick = useProseLinks()
  return (
    <div className={cn("doc-prose", className)} onClick={onClick}>
      {parts.map((p, i) =>
        p.t === "html" ? <div key={i} className="doc-html" dangerouslySetInnerHTML={{ __html: p.html }} />
        : p.t === "ads" ? <AdChoice key={i} />
        : p.t === "node" ? <div key={p.key}>{p.node}</div>
        : p.t === "code" ? <Code key={i} title={p.title} code={p.code} lang={p.lang} />
        : <Tabs key={i} tabs={p.tabs} />,
      )}
    </div>
  )
}
