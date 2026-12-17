// One line of code in a light box: a small logo for where it runs, the line coloured like the
// other code on the site (paint), and a copy button inside the box. Shared by the MCP and the
// "Build the line" sections of the home page.
import type { ReactNode } from "react"
import { CopyButton, paint } from "@/components/site/code"
import { cn } from "@/lib/utils"

export function LineBox({ code, logo, prompt, plain, foot, label, className }: {
  code: string; logo: string; /** Show a "$" before it: a command for the terminal. */ prompt?: boolean; /** Words, not code: no colouring. */ plain?: boolean
  foot?: ReactNode; label: string; className?: string
}) {
  return (
    <div className={className}>
      <div className="flex items-start gap-3 rounded-xl border bg-card py-2 pr-1.5 pl-4 shadow-[0_1px_2px_rgb(0_0_0/.04)]">
        <span className="mt-[9px] grid size-5 flex-none place-items-center rounded-[5px] bg-white">
          <img src={logo} alt="" width={16} height={16} className="size-4" />
        </span>
        <pre className="min-w-0 flex-1 py-1.5 font-mono text-[13.5px] leading-[1.7] break-words whitespace-pre-wrap">
          {prompt && <span className="text-muted-foreground select-none">$ </span>}
          {plain ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: paint(code) }} />}
        </pre>
        <CopyButton className={cn("mt-px size-9 flex-none")} text={code} label={label} track={["copy-code", "home"]} />
      </div>
      {foot && <p className="mt-2.5 font-mono text-[12px] text-muted-foreground">{foot}</p>}
    </div>
  )
}
