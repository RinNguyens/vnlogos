// Code blocks with a copy button, package-manager tabs that remember the pick, and tabbed
// code panels ("React / shadcn / Package / HTML").
import { useSyncExternalStore, type ReactNode } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/** A light colouring for JS/JSX/HTML: comments, strings, keywords, tags. */
export function paint(text: string) {
  const re = /(\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\})|("(?:[^"\\\n]|\\.)*")|\b(import|from|export|function|return|const|default|type)\b|(<\/?[A-Za-z][\w.]*)/g
  let out = "", last = 0, m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    out += esc(text.slice(last, m.index))
    out += `<span class="${m[1] ? "tok-c" : m[2] ? "tok-s" : m[3] ? "tok-k" : "tok-t"}">${esc(m[0])}</span>`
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

function Frame({ head, children, foot, className }: { head: ReactNode; children: ReactNode; foot?: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border bg-code", className)}>
      <div className="flex min-h-10 items-center gap-2 border-b px-3 py-1">{head}</div>
      {children}
      {foot && <p className="border-t px-4 py-2.5 text-xs text-muted-foreground [overflow-wrap:anywhere] [&_code]:font-mono [&_code]:text-foreground/80">{foot}</p>}
    </div>
  )
}

const Pre = ({ code, plain }: { code: string; plain?: boolean }) => (
  <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-relaxed">
    {plain ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: paint(code) }} />}
  </pre>
)

/** A titled block of code with a copy button. */
export function CodeBlock({ title, code, plain, foot, className, track }: {
  title: string; code: string; plain?: boolean; foot?: ReactNode; className?: string; track?: Parameters<typeof copyText>[3]
}) {
  const t = useT()
  return (
    <Frame className={className} foot={foot} head={<>
      <span className="font-mono text-xs text-muted-foreground">{title}</span>
      <CopyButton className="ml-auto" text={code} label={`${t("Copy", "Chép")} ${title}`} track={track ?? ["copy-code", ""]} />
    </>}>
      <Pre code={code} plain={plain} />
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

export const PM_ICON: Record<Pm, ReactNode> = {
  npm: <path fill="currentColor" fillRule="evenodd" d="M3 3h18v18H3zM6.5 6.5v11h5.25V9.75H14.5v7.75h3v-11z" />,
  pnpm: <g fill="currentColor"><path d="M2 2h6v6H2zM9 2h6v6H9zM16 2h6v6h-6zM16 9h6v6h-6z" /><path opacity=".45" d="M9 9h6v6H9zM2 16h6v6H2zM9 16h6v6H9zM16 16h6v6h-6z" /></g>,
  yarn: <g fill="none" stroke="currentColor" strokeLinecap="round"><circle cx="12" cy="12" r="9.2" strokeWidth="2" /><path strokeWidth="1.6" d="M6.4 9.6c3 .7 7.4-.2 10.6-3M5.6 13.4c3.6.8 8.6-.1 12.6-3.3M7.6 17.4c3 .1 6.8-1 9.6-3.6" /></g>,
  bun: <path fill="currentColor" fillRule="evenodd" d="M12 4.5c5.2 0 9.5 3.3 9.5 7.9S17.2 19.5 12 19.5 2.5 17 2.5 12.4 6.8 4.5 12 4.5zM9.1 11.6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3zm5.8 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z" />,
}

function TabRow<TKey extends string>({ keys, value, onChange, icons, label }: { keys: readonly TKey[]; value: TKey; onChange: (k: TKey) => void; icons?: Partial<Record<TKey, ReactNode>>; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="-mb-px flex min-w-0 gap-1 self-stretch overflow-x-auto [scrollbar-width:none]">
      {keys.map((k) => (
        <button
          key={k} type="button" role="tab" aria-selected={k === value} onClick={() => onChange(k)}
          className="inline-flex shrink-0 items-center gap-1.5 border-b-2 border-transparent px-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground aria-selected:border-primary aria-selected:text-foreground"
        >
          {icons?.[k] && <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden="true">{icons[k]}</svg>}
          {k}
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
      <TabRow keys={PMS} value={p} onChange={pmStore.set} icons={PM_ICON} label={t("Package manager", "Trình quản lý gói")} />
      <CopyButton className="ml-auto" text={text} label={t("Copy the command", "Chép lệnh")} track={["copy-code", ""]} />
    </>}>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-relaxed"><code>{text.split("\n").map((line, i) => <span key={i} className="block"><span className="text-muted-foreground select-none">$ </span>{line}</span>)}</code></pre>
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
      <CopyButton className="ml-auto" text={pane.code} label={t("Copy the code", "Chép code")} track={["copy-code", ""]} />
    </>}>
      <Pre code={pane.code} plain={pane.plain} />
    </Frame>
  )
}
