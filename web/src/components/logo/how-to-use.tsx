// "How to use" on a logo, tech or icon page: one tray. Its white cap holds a tab for every way in,
// each with its mark (the CLI a terminal, React, Vue and the others their logos, the CDN a link);
// under it the code in a terminal window (terminal.tsx) and a button that copies it. The CLI command and the package's install line follow the package
// manager picked once for the whole site (components/site/code.tsx), switched here too.
import { useState, type ReactNode } from "react"
import { CheckIcon, CopyIcon, LinkIcon, TerminalIcon } from "lucide-react"
import { CopyDrop, type DropArt } from "@/components/logo/copy-drop"
import { CAP, CopyLabel, DROP_MS, FOCUS, useCopied } from "@/components/logo/controls"
import { ADD, PMS, PmLogo, RUN, setPm, usePm, type Pane } from "@/components/site/code"
import { TERM_ACTION, Terminal, type Code } from "@/components/logo/terminal"
import { maskVar } from "@/lib/data"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

/**
 * A tab of the tray: a code pane, and what the tray needs to draw it. `mark` picks its icon and
 * `file` the name over the code (both default from the tab's name); `command` makes the button say
 * "Copy the command"; `install` puts the package's install line over the code, as a comment.
 */
export type UsePane = Pane & { mark?: Mark; file?: string; command?: boolean; install?: boolean }
type Mark = "react" | "vue" | "svelte" | "swift" | "kotlin" | "shadcn" | "npm" | "html" | "markdown"
type Tab = UsePane & { key: string; kind?: Code["kind"]; icon: ReactNode; link?: boolean; run?: boolean }

const MARK: Record<string, Mark | undefined> = { React: "react", Vue: "vue", Svelte: "svelte", Swift: "swift", Kotlin: "kotlin", shadcn: "shadcn", HTML: "html", Markdown: "markdown" }
/** How the terminal colours each kind of code. */
const KIND: Partial<Record<Mark, Code["kind"]>> = { swift: "call", kotlin: "call", shadcn: "shell" }
/** Where each kind of code usually goes. */
const FILE: Record<Mark, string> = { react: "page.tsx", vue: "App.vue", svelte: "+page.svelte", swift: "ContentView.swift", kotlin: "MainActivity.kt", shadcn: "terminal", npm: "page.tsx", html: "index.html", markdown: "README.md" }
/** The tech logo (logos/tech/<id>.svg) that stands for a tab. */
const LOGO: Partial<Record<Mark, string>> = { react: "react", vue: "vue", svelte: "svelte", swift: "swift", kotlin: "kotlin", npm: "npm", html: "html5" }

/** A tab's mark: the logo in its colours when the tab is open, grey until then; one-colour marks in the text colour. */
function TabMark({ mark }: { mark: Mark }) {
  if (mark === "shadcn")
    return <svg viewBox="0 0 24 24" className="size-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M19.5 12.5l-7 7M18 4L4 18" /></svg>
  // Markdown's mark is black: drawn as a mask, it takes the text colour in both themes.
  if (mark === "markdown") return <i className="mask-art block size-4 flex-none" style={maskVar(techUrl({ id: "markdown" }))} aria-hidden="true" />
  return <img src={techUrl({ id: LOGO[mark]! })} alt="" width={16} height={16} loading="lazy" decoding="async" className="lgu-mark size-4 flex-none object-contain" />
}

/** A tab of a tray's white cap; the open one stands on a grey pill. */
export const TAB = "lgu-tab inline-flex h-10 min-w-0 items-center justify-center gap-[7px] rounded-[21px] px-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-[background-color,color,scale] hover:text-foreground active:scale-[.97] aria-pressed:bg-well aria-pressed:text-foreground motion-reduce:transition-none motion-reduce:active:scale-100"
/** The package manager, picked here or anywhere on the site. */
function PmSwitch() {
  const t = useT()
  const pm = usePm()
  return (
    <div role="group" aria-label={t("Package manager", "Trình quản lý gói")} className="flex flex-none gap-0.5">
      {PMS.map((p) => (
        <button key={p} type="button" aria-pressed={p === pm} onClick={() => setPm(p)}
          className={cn("inline-flex h-7 items-center gap-1.5 rounded-[10px] px-2 font-mono text-[11.5px] transition-colors hover:text-white aria-pressed:bg-[#454545] aria-pressed:text-white @max-[390px]:px-1.5", FOCUS)}>
          <PmLogo id={p} onDark className="size-3.5 @max-[390px]:hidden" />{p}
        </button>
      ))}
    </div>
  )
}

/**
 * The tray: the CLI first, then `panes` (React, Vue, Svelte, Swift, Kotlin, shadcn, the package,
 * HTML…), the CDN link last. `add` is what follows `vnlogos` on the command line ("add gs25"),
 * `cdn` the file's address, `id` what a copy is counted for, `printed` what the CLI prints. On a
 * logo's page it is `compact`: the copy button moves up into the terminal's title bar, and a tab's
 * note stands under the window. `art` is the logo that drops into its tray on a copy. On the home page one wide button under it says what it copies.
 */
export function HowToUse({ add, cdn, panes = [], id = "", className, printed, compact, art, children }: { add: string; cdn: string; art: DropArt; panes?: UsePane[]; id?: string; className?: string; printed?: Code["out"]; compact?: boolean; /** Set between the code and the button. */ children?: ReactNode }) {
  const t = useT()
  const pm = usePm()
  const tabs: Tab[] = [
    { key: "cli", tab: "CLI", icon: <TerminalIcon className="size-4 flex-none" aria-hidden="true" />, file: "terminal", code: `${RUN[pm]} vnlogos ${add}`, plain: true, command: true, run: true },
    ...panes.map((p): Tab => {
      const mark = p.mark ?? MARK[p.tab]
      return { ...p, key: p.tab, kind: mark && KIND[mark], icon: mark ? <TabMark mark={mark} /> : null, file: p.file ?? (mark ? FILE[mark] : undefined), command: p.command ?? mark === "shadcn" }
    }),
    { key: "cdn", tab: "CDN", icon: <LinkIcon className="size-4 flex-none" aria-hidden="true" />, file: "jsDelivr", code: cdn, plain: true, link: true },
  ]
  const [copied, mark] = useCopied(DROP_MS)
  const [open, setOpen] = useState("cli")
  const cur = tabs.find((x) => x.key === open) ?? tabs[0]
  const fail = t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép.")
  const label = cur.link ? t("Copy CDN link", "Chép link CDN") : cur.command ? t("Copy the command", "Chép lệnh") : t("Copy the code", "Chép mã")
  const code = cur.install ? `// ${ADD[pm]} vnlogos\n${cur.code}` : cur.code
  const copy = () => copyText(code, "", fail, [cur.link ? "copy-url" : "copy-code", id])
  const even = tabs.length === 10
  // Eleven (a tech logo has Markdown too) stand six to a row, always with the mark over the name.
  const many = tabs.length > 10
  return (
    <section aria-label={t("How to use", "Cách dùng")} className={cn("@container flex flex-col rounded-[26px] bg-muted", className)}>
      {/* Ten tabs stand in two even rows of five, the mark over the name where the tray is narrow. Any other number goes four to a row. */}
      <div role="group" aria-label={t("Ways to use it", "Cách dùng")} className={cn(CAP, "gap-y-0.5 p-1", even ? "grid grid-cols-5" : many ? "grid grid-cols-6" : "flex flex-wrap")}>
        {tabs.map((x) => (
          <button key={x.key} type="button" aria-pressed={x.key === cur.key} onClick={() => setOpen(x.key)}
            className={cn(TAB, compact && "h-9", many ? "h-[46px] flex-col gap-1 rounded-[17px] px-0 text-[11.5px]" : even ? "px-0 @max-[520px]:gap-[5px] @max-[520px]:text-[13px] @max-[420px]:h-[48px] @max-[420px]:flex-col @max-[420px]:gap-1 @max-[420px]:rounded-[17px] @max-[420px]:text-[11.5px]" : "flex-[1_1_23%]", FOCUS)}>
            {x.icon}{x.tab}
          </button>
        ))}
      </div>
      <Terminal title={cur.command ? "zsh" : cur.file ?? ""} bare={compact} ended={!compact} className={compact ? "h-[172px] flex-none" : "max-md:h-[222px] max-md:flex-none"}
        code={code} kind={cur.command ? "shell" : cur.link ? "url" : cur.kind ?? "markup"} out={cur.run ? printed : undefined} drop={<CopyDrop on={copied} art={art} below={!compact} />}
        side={(cur.run || cur.install || compact) && (
          <span className="flex items-center gap-1">
            {(cur.run || cur.install) && <PmSwitch />}
            {compact && (
              <button type="button" className={TERM_ACTION} aria-label={label} title={label} onClick={() => { void copy().then((ok) => { if (ok) mark() }) }}>
                {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
                {!cur.run && !cur.install && <span aria-hidden="true">{copied ? t("Copied", "Đã chép") : t("Copy", "Chép")}</span>}
              </button>
            )}
          </span>
        )} />
      {compact && cur.note && <p className="px-5 pb-3.5 text-[12.5px] leading-[19px] text-muted-foreground [overflow-wrap:anywhere] [&_code]:font-mono [&_code]:text-[12px] [&_code]:text-foreground">{cur.note}</p>}
      {children}
      {!compact && (
        <div className="px-2 pb-2">
          <CopyLabel key={cur.key} label={label} onCopy={copy} onCopied={mark} className="h-11 w-full" />
        </div>
      )}
    </section>
  )
}
