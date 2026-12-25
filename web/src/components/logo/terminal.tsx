// A macOS terminal window for the code on the home page: three lights, the file's name, and the code
// in colour on black, the same in both themes. A command stands after a prompt with what it prints
// under it; a file has line numbers. Its colours are in styles/logo.css (.term).
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Kind = "markup" | "call" | "json" | "toml" | "url"
/** A piece of a line: its colour class (k keyword, s string…) and its text. */
type Bit = [string, string]
type Line = Bit[]

const STR: Rule = [/"[^"\n]*"/, "s"], NUM: Rule = [/\b\d+(?:\.\d+)?\b/, "n"], WORD: Rule = [/\b(?:import|from|export|const|return)\b/, "k"]
type Rule = [RegExp, string]
const RULES: Record<Kind, Rule[]> = {
  // JSX, Vue, Svelte, HTML
  markup: [STR, WORD, [/(?<=<\/?)[a-z]\w*/, "t"], [/(?<=<\/?)[A-Z]\w*/, "c"], [/\b(?:[A-Z]\w*|[a-z]+[A-Z]\w*)\b/, "v"], [/:?\b[a-z]+\b(?=[=>])/, "a"], NUM, [/<\/|\/>|[<>{}=;]/, "p"]],
  // Swift, Kotlin
  call: [STR, WORD, [/\b[A-Z]\w*(?=\()/, "f"], [/\b[a-z]\w*(?=:| =)/, "a"], NUM, [/[(),.:=]/, "p"]],
  json: [[/"[^"\n]*"(?=:)/, "a"], STR, [/[{}[\],:]/, "p"]],
  toml: [[/\[[\w.]+\]/, "c"], [/\b\w+(?= =)/, "a"], STR, [/[[\],=]/, "p"]],
  url: [[/https:\/\/[^/]+/, "f"], [/[\w-]+\.\w+$/, "s"], [/\//, "p"]],
}

function scan(code: string, kind: Kind): Line[] {
  const rules = RULES[kind]
  const re = new RegExp(rules.map(([r]) => `(${r.source})`).join("|"), "g")
  const lines: Line[] = [[]]
  const put = (c: string, text: string) => text.split("\n").forEach((part, i) => {
    if (i) lines.push([])
    if (part) lines[lines.length - 1].push([c, part])
  })
  let at = 0
  for (const m of code.matchAll(re)) {
    put("o", code.slice(at, m.index))
    put(rules[m.slice(1).findIndex(Boolean)][1], m[0])
    at = m.index + m[0].length
  }
  put("o", code.slice(at))
  return lines
}

const PROMPT: Bit[] = [["g", "➜ "], ["d", "my-app "]]
/** A command after the prompt, what it prints, and the prompt again. */
function shell(command: string, out: Line[]): Line[] {
  const [first, ...rest] = command.split(" ")
  return [[...PROMPT, ["f", first], ["o", ` ${rest.join(" ")}`]], ...out, ...(out.length ? [[] as Line] : []), [...PROMPT, ["cur", " "]]]
}

export type Code = { code: string; kind: Kind | "shell"; /** What the command prints. */ out?: Line[] }

export function Terminal({ title, side, className, code, kind, out = [] }: Code & { title: string; /** At the right end of the title bar. */ side?: ReactNode; className?: string }) {
  const sh = kind === "shell"
  const lines = sh ? shell(code, out) : scan(code, kind)
  return (
    <div className={cn("term mx-2 mt-2 mb-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[19px] font-mono text-[13px] leading-5", className)}>
      <div className="term-bar flex h-9 flex-none items-center gap-3.5 pl-3.5 text-xs">
        <span className="flex flex-none gap-2" aria-hidden="true">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="size-3 rounded-full" style={{ background: c }} />)}</span>
        <span className="min-w-0 truncate"><span className="max-sm:hidden">my-app · </span>{title}</span>
        {side && <span className="ml-auto flex-none pr-[7px]">{side}</span>}
      </div>
      <pre className="term-code min-h-0 flex-1 overflow-auto py-2.5" tabIndex={0}>
        <code key={code} className="lgx-swap block w-max min-w-full pr-[34px]">
          {lines.map((line, i) => (
            <span key={i} className="flex min-h-5">
              {sh ? <span className="w-4 flex-none" /> : <span className="term-no w-10 flex-none pr-3.5 text-right select-none" aria-hidden="true">{i + 1}</span>}
              <span>{line.map(([c, text], k) => <span key={k} className={`term-${c}`} aria-hidden={c === "cur" || undefined}>{text}</span>)}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
