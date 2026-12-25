// "How to use" on a logo, tech or icon page: one tray. Its white cap holds a tab for every way in,
// each with its mark (the CLI a terminal, React, Vue and the others their logos, the CDN a link);
// under it the file the code goes in, the code, the note that goes with it, and one wide button
// that says what it copies. The CLI command and the package's install line follow the package
// manager picked once for the whole site (components/site/code.tsx), switched here too.
import { Fragment, useState, type ReactNode } from "react"
import { LinkIcon, TerminalIcon } from "lucide-react"
import { CAP, CopyLabel, FOCUS } from "@/components/logo/controls"
import { ADD, CopyButton, PMS, PM_ICON, RUN, paint, setPm, usePm, type Pane } from "@/components/site/code"
import { Terminal, type Code } from "@/components/logo/terminal"
import { maskVar } from "@/lib/data"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

/**
 * A tab of the tray: a code pane, and what the tray needs to draw it. `mark` picks its icon and
 * `file` the name over the code (both default from the tab's name); `command` makes the button say
 * "Copy the command"; `install` puts the package's install line over the code.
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
/** The code on a tray. A line is never broken: a long one runs under the fade at the right edge and scrolls. */
export const LISTING = "lgu-code flex-1 overflow-auto px-[22px] pt-2 pb-4 font-mono text-[13px] leading-[21px] whitespace-pre"

/** The package manager, picked here or anywhere on the site. */
function PmSwitch({ dark }: { dark?: boolean }) {
  const t = useT()
  const pm = usePm()
  return (
    <div role="group" aria-label={t("Package manager", "Trình quản lý gói")} className={cn("flex flex-none gap-0.5", !dark && "-my-[5px] -mr-2.5")}>
      {PMS.map((p) => (
        <button key={p} type="button" aria-pressed={p === pm} onClick={() => setPm(p)}
          className={cn("inline-flex h-7 items-center gap-1.5 rounded-[10px] px-2 font-mono text-[11.5px] transition-colors", dark ? "hover:text-white aria-pressed:bg-[#454545] aria-pressed:text-white max-sm:px-1.5" : "text-muted-foreground hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground pointer-coarse:h-9", FOCUS)}>
          <svg viewBox="0 0 24 24" className={cn("size-3.5 flex-none", dark && "max-sm:hidden")} aria-hidden="true">{PM_ICON[p]}</svg>{p}
        </button>
      ))}
    </div>
  )
}

/**
 * The tray: the CLI first, then `panes` (React, Vue, Svelte, Swift, Kotlin, shadcn, the package,
 * HTML…), the CDN link last. `add` is what follows `vnlogos` on the command line ("add gs25"),
 * `cdn` the file's address, `id` what a copy is counted for. `printed` is what the CLI prints: with
 * it the code stands in a terminal window (components/logo/terminal.tsx), as on the home page.
 */
export function HowToUse({ add, cdn, panes = [], id = "", className, printed, children }: { add: string; cdn: string; panes?: UsePane[]; id?: string; className?: string; printed?: Code["out"]; /** Set between the code and the button. */ children?: ReactNode }) {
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
  const [open, setOpen] = useState("cli")
  const cur = tabs.find((x) => x.key === open) ?? tabs[0]
  const fail = t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép.")
  const label = cur.link ? t("Copy CDN link", "Chép link CDN") : cur.command ? t("Copy the command", "Chép lệnh") : t("Copy the code", "Chép mã")
  const copy = () => cur.link
    ? copyText(cur.code, t("Copied the CDN link", "Đã chép link CDN"), fail, ["copy-url", id])
    : copyText(cur.code, t("Copied", "Đã chép"), fail, ["copy-code", id])
  const even = tabs.length === 10
  const install = `${ADD[pm]} vnlogos`
  return (
    <section aria-label={t("How to use", "Cách dùng")} className={cn("@container flex flex-col rounded-[26px] bg-muted", className)}>
      {/* Ten tabs stand in two even rows of five, the mark over the name where the tray is narrow. Any other number goes four to a row. */}
      <div role="group" aria-label={t("Ways to use it", "Cách dùng")} className={cn(CAP, "gap-y-0.5 p-1", even ? "grid grid-cols-5" : "flex flex-wrap")}>
        {tabs.map((x) => (
          <button key={x.key} type="button" aria-pressed={x.key === cur.key} onClick={() => setOpen(x.key)}
            className={cn(TAB, even ? "px-0 @max-[520px]:gap-[5px] @max-[520px]:text-[13px] @max-[420px]:h-[54px] @max-[420px]:flex-col @max-[420px]:gap-1 @max-[420px]:rounded-[17px] @max-[420px]:text-xs" : "flex-[1_1_23%]", FOCUS)}>
            {x.icon}{x.tab}
          </button>
        ))}
      </div>
      {printed ? (
        <Terminal title={cur.command ? "zsh" : cur.file ?? ""} side={cur.run && <PmSwitch dark />} className="max-md:h-[222px] max-md:flex-none"
          code={cur.code} kind={cur.command ? "shell" : cur.link ? "url" : cur.kind ?? "markup"} out={cur.run ? printed : undefined} />
      ) : <>
      <div className="flex items-center justify-between gap-3 px-[22px] pt-[13px]">
        <p className="min-w-0 truncate font-mono text-[12.5px] leading-[18px] text-muted-foreground">{cur.file}</p>
        {(cur.run || cur.install) && <PmSwitch />}
      </div>
      {cur.install && (
        <div className="mx-2 mt-2.5 flex min-h-11 items-center gap-2 rounded-[18px] bg-card py-1 pr-2 pl-3.5">
          <code key={install} className="lgx-swap min-w-0 flex-1 truncate font-mono text-[13px]"><span className="text-muted-foreground select-none">$ </span>{install}</code>
          <CopyButton text={install} label={t("Copy the command", "Chép lệnh")} className="flex-none" track={["copy-code", id]} />
        </div>
      )}
      <pre className={cn(LISTING, "min-h-[96px]", cur.link && "is-link whitespace-pre-wrap")}>
        {/* A bare link may turn to a new line, but only after a slash. */}
        {cur.link ? <code key={cur.code} className="lgx-swap block">{cur.code.split(/(?<=[^/:]\/)/).map((s, i) => <Fragment key={i}>{i > 0 && <wbr />}{s}</Fragment>)}</code>
          : cur.plain ? <code key={cur.code} className="lgx-swap block">{cur.code}</code> : <code dangerouslySetInnerHTML={{ __html: paint(cur.code) }} />}
      </pre>
      {cur.note && <p className="px-[22px] pb-3.5 text-[12.5px] leading-[19px] text-muted-foreground [overflow-wrap:anywhere] [&_code]:font-mono [&_code]:text-[12px] [&_code]:text-foreground">{cur.note}</p>}
      </>}
      {children}
      <div className="px-2 pb-2">
        <CopyLabel key={cur.key} label={label} onCopy={copy} className="h-11 w-full" />
      </div>
    </section>
  )
}
