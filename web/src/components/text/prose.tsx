// Draws parsed long text: HTML chunks inside .prose-vn, code markers as CodeBlock / PmTabs.
// Links to other pages of the site inside the HTML navigate through the router.
import { useRouter } from "@tanstack/react-router"
import type { MouseEvent } from "react"
import { AdChoice } from "@/components/site/ad-consent"
import { CodeBlock, CodeTabs, PMS, PmTabs, RUN, type Pm } from "@/components/site/code"
import type { Part } from "@/components/text/parse"
import { cn } from "@/lib/utils"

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

function Tabs({ tabs }: { tabs: [string, string][] }) {
  const map = new Map(tabs)
  if (tabs.every(([k]) => (PMS as readonly string[]).includes(k))) return <PmTabs className="my-4" cmd={(p: Pm) => map.get(p) ?? tabs[0][1]} />
  return <CodeTabs className="my-4" panes={tabs.map(([tab, code]) => ({ tab, code, plain: true }))} />
}

/** A terminal block of `npx …` commands becomes npm / pnpm / yarn / bun tabs, like the install block. */
function Code({ title, code, plain }: { title: string; code: string; plain: boolean }) {
  const lines = code.split("\n")
  if (title === "Terminal" && lines.every((l) => l.startsWith("npx ")))
    return <PmTabs className="my-4" cmd={(p: Pm) => lines.map((l) => `${RUN[p]} ${l.slice(4)}`).join("\n")} />
  return <CodeBlock className="my-4" title={title} code={code} plain={plain} />
}

export function Prose({ parts, className }: { parts: Part[]; className?: string }) {
  const onClick = useProseLinks()
  return (
    <div className={cn("prose-vn doc-prose", className)} onClick={onClick}>
      {parts.map((p, i) =>
        p.t === "html" ? <div key={i} dangerouslySetInnerHTML={{ __html: p.html }} />
        : p.t === "code" ? <Code key={i} title={p.title} code={p.code} plain={!p.lang} />
        : p.t === "ads" ? <AdChoice key={i} />
        : <Tabs key={i} tabs={p.tabs} />,
      )}
    </div>
  )
}
