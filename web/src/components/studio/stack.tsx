// Studio · Pick your stack and AI-ready: how the same art reaches a project, by hand or by agent.
import { Piece, Tool } from "@/components/studio/parts"
import { CodeBlock, CodeTabs } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { SHADCN, VERSION } from "@/lib/data"
import { useT } from "@/lib/i18n"

export function Stack() {
  const t = useT()
  return (
    <Tool id="stack" n="07 · Pick your stack" title={t("One library, the stack you already have", "Một thư viện, đúng stack bạn đang dùng")}
      lead={t("React, Vue and Svelte components, a shadcn registry, Swift and Android packages, Python, or one command that writes the file into your project.", "Component React, Vue và Svelte, registry shadcn, gói Swift và Android, Python, hoặc một lệnh ghi thẳng file vào dự án.")}>
      <CodeTabs panes={[
        { tab: "React", code: `import { BankLogo, BankMarquee, LineIcon } from "vnlogos/react";\n\n<BankMarquee mono rows={2} />\n<BankLogo bank="vcb" height={24} />\n<LineIcon icon="khue-van-cac" />` },
        { tab: "Vue", code: `<script setup>\nimport { BankLogo, LineIcon } from "vnlogos/vue";\n</script>\n\n<template>\n  <BankLogo bank="vcb" :height="24" />\n  <LineIcon icon="khue-van-cac" />\n</template>` },
        { tab: "Svelte", code: `<script>\n  import { BankLogo, LineIcon } from "vnlogos/svelte";\n</script>\n\n<BankLogo bank="vcb" height={24} />\n<LineIcon icon="khue-van-cac" />` },
        { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/vcb\nnpx shadcn@latest add ${SHADCN}/khue-van-cac-icon`, plain: true },
        { tab: "CLI", code: `npx vnlogos add vcb highlands pho-bo\nnpx vnlogos add khue-van-cac --lines`, plain: true },
        { tab: "Swift", code: `import VNLogos\n\nBankLogo("hsbc", variant: .mono, tint: .white)\nLineIcon("khue-van-cac", size: 32, color: .orange)` },
        { tab: "Android", code: `import com.vnlogos.*\n\nBankLogo("hsbc", variant = BankLogoVariant.Mono, tint = Color.White)\nLineIcon("khue-van-cac", size = 32.dp, color = Color(0xFFA8541F))` },
        { tab: "Python", code: `from vnlogos import match_brand, logo_url\n\nbrand = match_brand("POS GS25 HCM")\nlogo_url(brand)`, plain: true },
        { tab: "HTML", code: `<img src="https://cdn.jsdelivr.net/npm/vnlogos@${VERSION}/logos/banks/vcb.svg"\n     height="24" alt="Vietcombank">` },
      ]} />
      <p className="mt-3 text-sm text-muted-foreground">
        {t(<>BankMarquee is React only for now. The other Studio pieces on this page are previews and are not in the package yet. Details in the <SiteLink to="docs/" className="underline underline-offset-3 hover:text-foreground">docs</SiteLink>.</>,
          <>BankMarquee hiện mới có cho React. Các phần Studio khác trên trang này là bản xem trước, chưa nằm trong gói. Chi tiết ở <SiteLink to="docs/" className="underline underline-offset-3 hover:text-foreground">tài liệu</SiteLink>.</>)}
      </p>
    </Tool>
  )
}

export function AiReady() {
  const t = useT()
  return (
    <Tool id="ai" n="08 · AI-ready" title={t("Your coding agent knows where the logos are", "Agent lập trình của bạn biết logo nằm ở đâu")}
      lead={t("An Agent Skill tells Claude Code, Codex or Cursor how to find an id and which command fits the project. The registry and one JSON file cover the rest.", "Một Agent Skill chỉ cho Claude Code, Codex hay Cursor cách tìm id và lệnh nào hợp với dự án. Registry và một file JSON lo phần còn lại.")}>
      <div className="grid gap-6 lg:grid-cols-3">
        <Piece title="Agent Skill" note={t("For Claude Code, Codex, Cursor, Copilot, OpenCode and others.", "Cho Claude Code, Codex, Cursor, Copilot, OpenCode và các agent khác.")}>
          <CodeBlock title="terminal" plain code={`npx skills add ${SHADCN}\nnpx vnlogos skill`} />
        </Piece>
        <Piece title={t("shadcn registry", "Registry shadcn")} note={t("Every logo and line icon is a registry item an agent can add by name.", "Mỗi logo và line icon là một item trong registry, agent thêm được theo tên.")}>
          <CodeBlock title="terminal" plain code={`npx shadcn@latest list ${SHADCN}\nnpx shadcn@latest add ${SHADCN}/vcb`} />
        </Piece>
        <Piece title={t("All the data, one file", "Toàn bộ dữ liệu, một file")} note={t("Names, colours, files and provinces as JSON, and a CLI that answers in JSON.", "Tên, màu, file và tỉnh thành ở dạng JSON, cùng CLI trả lời bằng JSON.")}>
          <CodeBlock title="terminal" plain code={`npx vnlogos list "ha noi" --json\ncurl https://cdn.jsdelivr.net/npm/vnlogos@${VERSION}/dist/meta.json`} />
        </Piece>
      </div>
    </Tool>
  )
}
