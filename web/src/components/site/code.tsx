// Code blocks with a copy button, package-manager tabs that remember the pick, and tabbed
// code panels ("React / shadcn / Package / HTML"). Each is a small tray: a caption row (the file
// name or the tabs, and Copy) over a white card that holds the code. The code is set in ink, with
// only its comments in the quiet grey.
import { useSyncExternalStore, type ReactNode } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/**
 * JS/JSX/HTML as HTML: the comments in the quiet grey, the rest in ink (the design has no tint).
 * A string is matched only so that a "//" inside one is not taken for a comment.
 */
export function paint(text: string) {
  const re = /(\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\})|("(?:[^"\\\n]|\\.)*")/g
  let out = "", last = 0, m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    out += esc(text.slice(last, m.index))
    out += m[1] ? `<span class="tok-c">${esc(m[0])}</span>` : esc(m[0])
    last = re.lastIndex
  }
  return out + esc(text.slice(last))
}

export function CopyButton({ text, label, className, track }: {
  text: string | (() => string | Promise<string>); label?: string; className?: string; track?: Parameters<typeof copyText>[3]
}) {
  const t = useT()
  const [done, setDone] = useState(false)
  const name = label || t("Copy", "Chép")
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost" size="icon-sm" className={cn("text-muted-foreground hover:text-foreground", className)} aria-label={name}
          onClick={async () => {
            const v = typeof text === "function" ? text() : text
            if (!(await copyText(v, t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), track))) return
            setDone(true)
            setTimeout(() => setDone(false), 1400)
          }}
        >
          {done ? <CheckIcon /> : <CopyIcon />}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{name}</TooltipContent>
    </Tooltip>
  )
}

/** The copy button of a code block: a pill whose label says "Copied" for a moment. */
function CopyPill({ text, label, track, tight }: { text: string; label: string; track?: Parameters<typeof copyText>[3]; tight?: boolean }) {
  const t = useT()
  const [done, setDone] = useState(false)
  return (
    <button
      type="button" aria-label={label}
      className="relative ml-auto inline-flex h-8 shrink-0 items-center gap-[7px] rounded-full px-3 text-[13px] font-semibold text-muted-foreground transition-colors outline-none after:absolute after:-inset-1.5 hover:bg-card hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      onClick={async () => {
        if (!(await copyText(text, t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), track))) return
        setDone(true)
        setTimeout(() => setDone(false), 1600)
      }}
    >
      {done ? <CheckIcon className="size-[15px]" aria-hidden="true" /> : <CopyIcon className="size-[15px]" aria-hidden="true" />}
      {/* Beside a row of tabs the word gives way on a phone; the icon still turns into a tick. */}
      <span className={cn(tight && "max-sm:sr-only")}>{done ? t("Copied", "Đã chép") : t("Copy", "Chép")}</span>
    </button>
  )
}

// The tray. The code is a direct child (callers size it with [&>pre]:…), a note sits under it.
const PRE = "m-0 overflow-x-auto rounded-[19px] bg-card px-[18px] py-3.5 font-mono text-[13px] leading-[22px] font-medium text-foreground [scrollbar-width:thin]"
function Frame({ head, children, foot, className }: { head: ReactNode; children: ReactNode; foot?: ReactNode; className?: string }) {
  return (
    <figure className={cn("min-w-0 rounded-[24px] bg-muted p-[5px]", className)}>
      <figcaption className="flex min-h-[41px] items-center gap-2 pb-[5px] pl-[13px] text-[13px] leading-[18px] font-semibold text-muted-foreground">{head}</figcaption>
      {children}
      {foot && <p className="px-[13px] pt-2.5 pb-1.5 text-[12.5px] leading-[19px] font-medium text-muted-foreground [overflow-wrap:anywhere] [&_code]:font-mono [&_code]:text-foreground/80">{foot}</p>}
    </figure>
  )
}

/** Terminal text: a quiet "$ " before each command (not before a continued line), output written as # comments in the quiet ink. */
function Shell({ code }: { code: string }) {
  let continued = false
  return (
    <code>
      {code.split("\n").map((line, i) => {
        const note = /^\s*#/.test(line)
        const prompt = !note && !continued && line.trim() !== ""
        continued = !note && /\\\s*$/.test(line)
        return <span key={i} className={cn("block min-h-[22px]", note && "text-muted-foreground")}>{prompt && <span className="text-muted-foreground select-none">$ </span>}{line}</span>
      })}
    </code>
  )
}

const Pre = ({ code, plain, shell }: { code: string; plain?: boolean; shell?: boolean }) => (
  <pre className={PRE}>
    {shell ? <Shell code={code} /> : plain ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: paint(code) }} />}
  </pre>
)

/** A titled block of code with a copy button. `shell` draws it as terminal text, with a prompt before each command. */
export function CodeBlock({ title, code, plain, shell, foot, className, track }: {
  title: string; code: string; plain?: boolean; shell?: boolean; foot?: ReactNode; className?: string; track?: Parameters<typeof copyText>[3]
}) {
  const t = useT()
  return (
    <Frame className={className} foot={foot} head={<>
      <span className="min-w-0 truncate font-mono text-[12.5px]">{title}</span>
      <CopyPill text={code} label={`${t("Copy", "Chép")} ${title}`} track={track ?? ["copy-code", ""]} />
    </>}>
      <Pre code={code} plain={plain} shell={shell} />
    </Frame>
  )
}

// ---- Package managers: one pick for the whole site, remembered under "vn-pm".
export const PMS = ["npm", "pnpm", "yarn", "bun"] as const
export type Pm = (typeof PMS)[number]
/** How each package manager runs a package once. */
export const RUN: Record<Pm, string> = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx" }
export const ADD: Record<Pm, string> = { npm: "npm i", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" }
let pm: Pm = "npm"
const subs = new Set<() => void>()
let loaded = false
const pmStore = {
  get: () => {
    if (!loaded && typeof localStorage !== "undefined") {
      loaded = true
      try { const v = localStorage.getItem("vn-pm") as Pm; if (PMS.includes(v)) pm = v } catch { /* none */ }
    }
    return pm
  },
  set: (v: Pm) => { pm = v; try { localStorage.setItem("vn-pm", v) } catch { /* none */ } subs.forEach((f) => f()) },
  sub: (f: () => void) => { subs.add(f); return () => subs.delete(f) },
}
export const usePm = (): Pm => useSyncExternalStore(pmStore.sub, pmStore.get, (): Pm => "npm")
/** Change the site-wide pick, the same one the package-manager tabs use. */
export const setPm = (v: Pm) => pmStore.set(v)

/** The package managers' marks, for a picker that shows them (the logo page's). */
export const PM_ICON: Record<Pm, ReactNode> = {
  npm: <path fill="currentColor" fillRule="evenodd" d="M3 3h18v18H3zM6.5 6.5v11h5.25V9.75H14.5v7.75h3v-11z" />,
  pnpm: <g fill="currentColor"><path d="M2 2h6v6H2zM9 2h6v6H9zM16 2h6v6h-6zM16 9h6v6h-6z" /><path opacity=".45" d="M9 9h6v6H9zM2 16h6v6H2zM9 16h6v6H9zM16 16h6v6h-6z" /></g>,
  yarn: <g fill="none" stroke="currentColor" strokeLinecap="round"><circle cx="12" cy="12" r="9.2" strokeWidth="2" /><path strokeWidth="1.6" d="M6.4 9.6c3 .7 7.4-.2 10.6-3M5.6 13.4c3.6.8 8.6-.1 12.6-3.3M7.6 17.4c3 .1 6.8-1 9.6-3.6" /></g>,
  bun: <path fill="currentColor" fillRule="evenodd" d="M12 4.5c5.2 0 9.5 3.3 9.5 7.9S17.2 19.5 12 19.5 2.5 17 2.5 12.4 6.8 4.5 12 4.5zM9.1 11.6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3zm5.8 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z" />,
}

/** A package manager's own logo, in its colours; pnpm and bun have a drawing for the dark theme. */
function PmLogo({ id }: { id: Pm }) {
  const dark = id === "pnpm" || id === "bun"
  const img = (v: "icon" | "dark", on: string) => <img src={techUrl({ id }, v)} alt="" width={15} height={15} loading="lazy" decoding="async" className={cn("size-[15px] flex-none object-contain", on)} />
  return <>{img("icon", dark ? "dark:hidden" : "")}{dark && img("dark", "hidden dark:block")}</>
}

function TabRow<TKey extends string>({ keys, value, onChange, label, icon }: { keys: readonly TKey[]; value: TKey; onChange: (k: TKey) => void; label: string; icon?: (k: TKey) => ReactNode }) {
  return (
    <div role="tablist" aria-label={label} className="-ml-2 flex min-w-0 gap-0.5 overflow-x-auto [scrollbar-width:none]">
      {keys.map((k) => (
        <button
          key={k} type="button" role="tab" aria-selected={k === value} onClick={() => onChange(k)}
          className="relative inline-flex h-[30px] shrink-0 items-center gap-1.5 rounded-full px-[11px] font-mono text-[12.5px] font-semibold text-muted-foreground transition-colors outline-none after:absolute after:inset-x-0 after:-inset-y-[7px] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-selected:bg-card aria-selected:text-foreground"
        >
          {icon?.(k)}{k}
        </button>
      ))}
    </div>
  )
}

/** `vnlogos <args>` run with npx / pnpm dlx / yarn dlx / bunx. */
export function PmRun({ args, foot, className }: { args: string; foot?: ReactNode; className?: string }) {
  return <PmTabs className={className} foot={foot} cmd={(p) => `${RUN[p]} vnlogos ${args}`} />
}
/** Installing the package. */
export function PmInstall({ className }: { className?: string }) {
  return <PmTabs className={className} cmd={(p) => `${ADD[p]} vnlogos`} />
}
export function PmTabs({ cmd, foot, className }: { cmd: (p: Pm) => string; foot?: ReactNode; className?: string }) {
  const t = useT()
  const p = usePm()
  const text = cmd(p)
  return (
    <Frame className={className} foot={foot} head={<>
      <TabRow keys={PMS} value={p} onChange={pmStore.set} label={t("Package manager", "Trình quản lý gói")} icon={(k) => <PmLogo id={k} />} />
      <CopyPill text={text} label={t("Copy the command", "Chép lệnh")} track={["copy-code", ""]} />
    </>}>
      <Pre code={text} shell />
    </Frame>
  )
}

/** Tabbed code panels: [tab, code, plain?, note?]. The pick is local to the block. */
export type Pane = { tab: string; code: string; plain?: boolean; note?: ReactNode }
export function CodeTabs({ panes, className }: { panes: Pane[]; className?: string }) {
  const t = useT()
  const [tab, setTab] = useState(panes[0].tab)
  const pane = panes.find((p) => p.tab === tab) || panes[0]
  return (
    <Frame className={className} foot={pane.note} head={<>
      <TabRow keys={panes.map((p) => p.tab)} value={pane.tab} onChange={setTab} label={t("Ways to use it", "Cách dùng")} />
      <CopyPill tight text={pane.code} label={t("Copy the code", "Chép code")} track={["copy-code", ""]} />
    </>}>
      <Pre code={pane.code} plain={pane.plain} />
    </Frame>
  )
}
