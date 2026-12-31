// A macOS terminal window for the code on the home page, on a logo's page and in the logo dialog: three lights, the file's name, and the code
// in colour on black, the same in both themes. Commands stand after a prompt with what they print
// under them; a file has line numbers, and a long source (`wrap`) runs on without them. Its colours are in styles/logo.css (.term).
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
  markup: [STR, [/\/\/[^\n]*|<!--[^]*?-->/, "q"], WORD, [/(?<=<\/?)[a-z]\w*/, "t"], [/(?<=<\/?)[A-Z]\w*/, "c"], [/\b(?:[A-Z]\w*|[a-z]+[A-Z]\w*)\b/, "v"], [/:?\b[a-z]+\b(?=[=>])/, "a"], NUM, [/<\/|\/>|[<>{}=;]/, "p"]],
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
/** Each command after the prompt (a # line is a note), what they print, and, unless `ended`, the prompt again. */
function shell(code: string, out: Line[], ended?: boolean): Line[] {
  const lines = code.split("\n").map((line): Line => {
    if (!line || line.startsWith("#")) return line ? [["q", line]] : []
    const [first, ...rest] = line.split(" ")
    return [...PROMPT, ["f", first], ["o", ` ${rest.join(" ")}`]]
  })
  if (ended) return [...lines, ...out]
  return [...lines, ...out, ...(out.length ? [[] as Line] : []), [...PROMPT, ["cur", " "]]]
}

/** What `npx vnlogos add <id>` prints: the file it wrote and the line that imports it. */
export const cliPrints = (file: string, name: string): Line[] => [
  [["g", "✓ "], ["o", `components/logos/${file}.tsx  `], ["c", `<${name} />`]], [],
  [["k", "import"], ["p", " { "], ["v", name], ["p", " } "], ["k", "from"], ["s", ` "@/components/logos/${file}"`]],
]

/** A button on the title bar. */
export const TERM_ACTION = "inline-flex h-7 flex-none items-center gap-1.5 rounded-[10px] px-2 font-sans text-xs font-semibold outline-none transition-colors hover:bg-[#454545] hover:text-white focus-visible:ring-2 focus-visible:ring-[#8a8a8a] pointer-coarse:h-8 pointer-coarse:min-w-9 [&_svg]:size-3.5 [&_svg]:flex-none"

export type Code = { code: string; kind: Kind | "shell"; /** What the command prints. */ out?: Line[] }

export function Terminal({ title, side, className, code, kind, wrap, out = [], ended, bare, drop }: Code & { title: string; /** Stops after what the command prints, without a new prompt (the home page). */ ended?: boolean; /** The copied logo falling into its tray (CopyDrop). */ drop?: ReactNode; /** The file's name alone, without the folder before it; it gives way to a full title bar. */ bare?: boolean; /** Wraps the lines instead of numbering them: an SVG is one long line. */ wrap?: boolean; /** At the right end of the title bar. */ side?: ReactNode; className?: string }) {
  const sh = kind === "shell"
  // A long source stays in one colour: a span for each of its thousands of pieces is slow to draw.
  const lines = sh ? shell(code, out, ended) : wrap && code.length > 6000 ? [[["o", code]] as Line] : scan(code, kind)
  return (
    <div className={cn("term relative mx-2 mt-2 mb-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[19px] font-mono text-[13px] leading-5", className)}>
      <div className="term-bar flex h-9 flex-none items-center gap-3.5 pl-3.5 text-xs">
        <span className="flex flex-none gap-2" aria-hidden="true">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="size-3 rounded-full" style={{ background: c }} />)}</span>
        <span className="min-w-0 truncate">{!bare && <span className="max-sm:hidden">my-app · </span>}{title}</span>
        {side && <span className="ml-auto flex-none pr-[7px]">{side}</span>}
      </div>
      <pre className={cn("term-code min-h-0 flex-1 overflow-auto py-2.5", wrap && "is-wrap")} tabIndex={0} aria-label={title}>
        <code key={wrap ? title : code} className={cn("lgx-swap block", wrap ? "px-4 [overflow-wrap:anywhere] whitespace-pre-wrap" : "w-max min-w-full pr-[34px]")}>
          {lines.map((line, i) => (
            <span key={i} className={wrap ? "block min-h-5" : "flex min-h-5"}>
              {wrap ? null : sh ? <span className="w-4 flex-none" /> : <span className="term-no w-10 flex-none pr-3.5 text-right select-none" aria-hidden="true">{i + 1}</span>}
              <span>{line.map(([c, text], k) => <span key={k} className={`term-${c}`} aria-hidden={c === "cur" || undefined}>{text}</span>)}</span>
            </span>
          ))}
        </code>
      </pre>
      {drop}
    </div>
  )
}
