// Hero: on the left the headline (its first line bold, the rest in the regular weight), the lead
// with the library's real count, the way into the library and the install command to copy; on the
// right the table of logos that steps along (logo-table.tsx).
import { useState, type ReactNode } from "react"
import { SiteLink } from "@/components/site/site-link"
import { copyText } from "@/lib/actions"
import { ALL, flagCount, techCount } from "@/lib/data"
import { LOCALE, useLang, useT } from "@/lib/i18n"
import { InstallCopy, LibraryButton, num } from "./cta"
import { LogoTable } from "./logo-table"
import type { Picks } from "./picks"

// What an agent is told to do with the Agent Skill (/skills/).
// i18n
const PROMPT: [string, string] = [
  "Install the vnlogos skill with npx skills add RinNguyens/vnlogos, then use it to add Vietnamese logos to this project.",
  "Cài skill vnlogos bằng lệnh npx skills add RinNguyens/vnlogos, rồi dùng nó để thêm logo Việt Nam vào dự án này.",
]

const ink = "font-semibold text-foreground"
const DocsLink = ({ children }: { children?: ReactNode }) => (
  <SiteLink to="docs/" className="rounded-sm font-semibold text-foreground underline decoration-muted-foreground decoration-dotted underline-offset-[5px] outline-none hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50">{children}</SiteLink>
)
const PromptButton = ({ onClick, children }: { onClick: () => void; children?: ReactNode }) => (
  <button type="button" onClick={onClick} className="rounded-[8px] bg-muted px-2 py-px text-[15px] leading-[22px] font-semibold text-muted-foreground outline-none transition-[background-color,scale] duration-150 hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] motion-reduce:transition-none">{children}</button>
)

export function Hero({ picks }: { picks: Picks }) {
  const t = useT()
  const total = num(ALL + techCount + flagCount, LOCALE[useLang()])
  const [copied, setCopied] = useState(false)
  const copyPrompt = async () => {
    if (!(await copyText(t(PROMPT[0], PROMPT[1]), t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-code", "home-prompt"]))) return
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  const promptLabel = copied ? t("copied", "đã chép") : t("copy the prompt", "chép prompt")
  return (
    <section aria-labelledby="hero-title" className="flex flex-wrap items-center gap-12 pt-[34px] md:pt-14">
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
        <h1 id="hero-title" className="text-[36px] leading-[1.14] font-normal tracking-[-1.2px] text-balance md:text-[42px]">
          {t(<><strong className="font-bold">Logos from Vietnam and the world</strong> for every interface you build.</>,
            <><strong className="font-bold">Logo Việt&nbsp;Nam và thế&nbsp;giới</strong> cho mọi giao diện bạn làm.</>)}
        </h1>
        <p className="max-w-[576px] text-base leading-[27px] font-medium text-pretty text-muted-foreground">
          {t(<><strong className={ink}><span className="font-bold">{total}</span> logos and icons</strong> of brands, banks, tech, dishes and places, free and open source. <strong className={ink}>A CLI and an MCP server come with it</strong>, so you add a logo from the terminal or let your agent do it. Read <DocsLink>the docs</DocsLink> or <PromptButton onClick={copyPrompt}>{promptLabel}</PromptButton>.</>,
            <><strong className={ink}><span className="font-bold">{total}</span> logo và icon</strong> của thương hiệu, ngân hàng, công nghệ, món ăn và địa danh, miễn phí và mã nguồn mở. <strong className={ink}>Có sẵn CLI và MCP</strong>, nên bạn thêm logo từ terminal hoặc để agent làm hộ. Xem <DocsLink>tài liệu</DocsLink> hoặc <PromptButton onClick={copyPrompt}>{promptLabel}</PromptButton>.</>)}
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <LibraryButton />
          <InstallCopy className="bg-muted hover:bg-accent" logos={picks.burst} />
        </div>
      </div>
      <LogoTable cols={picks.cols} total={t(`${total} logos and icons`, `${total} logo và icon`)} />
    </section>
  )
}
