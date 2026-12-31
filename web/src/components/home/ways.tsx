// "Use it anywhere", under the phone cards: the same tray a logo's own page has (CLI, React, Vue,
// Svelte, Swift, Kotlin, shadcn, the package, HTML, CDN), filled in for one logo, and beside it the
// MCP server: how each agent adds it. The code of both stands in a macOS terminal window.
import { useState } from "react"
import { PlugIcon } from "lucide-react"
import { CopyDrop, dropArt } from "@/components/logo/copy-drop"
import { CAP, CopyLabel, DROP_MS, FOCUS, useCopied } from "@/components/logo/controls"
import { frameworkPanes, nativePanes } from "@/components/logo/frameworks"
import { HowToUse, TAB, type UsePane } from "@/components/logo/how-to-use"
import { Terminal, cliPrints, type Code } from "@/components/logo/terminal"
import { SiteLink } from "@/components/site/site-link"
import { CDN, SHADCN, VERSION, brandById, componentName, maskVar } from "@/lib/data"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { logoFile, techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"
import { Head, Part } from "./head"

/** The logo the code is written for. */
const ID = "highlands"
const more = "rounded-sm font-semibold text-foreground underline decoration-muted-foreground decoration-dotted underline-offset-4 outline-none hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

/** The server in a JSON settings file: one thing to a line, so no line is long enough to break. */
const SERVER = `    "vnlogos": {\n      "type": "stdio",\n      "command": "npx",\n      "args": ["-y", "vnlogos", "mcp"]\n    }`
/**
 * How each agent adds the server. ChatGPT is the desktop app, which reads the same file as Codex
 * (https://developers.openai.com/codex/mcp); ChatGPT on the web takes remote servers only.
 */
const AGENTS: ({ key: string; name: string; tech?: string; oneColour?: boolean; file: string } & Code)[] = [
  { key: "claude", name: "Claude Code", tech: "claude", file: "zsh", code: "claude mcp add vnlogos -- npx -y vnlogos mcp", kind: "shell", out: [[["g", "Added stdio MCP server vnlogos"], ["o", " to local config"]]] },
  { key: "chatgpt", name: "ChatGPT", tech: "openai", oneColour: true, file: "~/.codex/config.toml", code: `[mcp_servers.vnlogos]\ncommand = "npx"\nargs = ["-y", "vnlogos", "mcp"]`, kind: "toml" },
  { key: "vscode", name: "VS Code", tech: "vscode", file: ".vscode/mcp.json", code: `{\n  "servers": {\n${SERVER}\n  }\n}`, kind: "json" },
  { key: "other", name: "", file: "zsh", code: "npx -y vnlogos mcp", kind: "shell" },
]

function Mcp() {
  const t = useT()
  const [open, setOpen] = useState(AGENTS[0].key)
  const cur = AGENTS.find((a) => a.key === open) ?? AGENTS[0]
  const [copied, mark] = useCopied(DROP_MS)
  return (
    <section aria-label="MCP server" className="@container flex min-w-0 flex-1 flex-col rounded-[26px] bg-muted md:min-h-[470px]">
      <div role="group" aria-label="Agent" className={cn(CAP, "grid grid-cols-2 gap-y-0.5 p-1 @min-[500px]:grid-cols-4")}>
        {AGENTS.map((a) => (
          <button key={a.key} type="button" aria-pressed={a.key === open} onClick={() => setOpen(a.key)}
            className={cn(TAB, FOCUS)}>
            {!a.tech ? <PlugIcon className="size-4 flex-none" aria-hidden="true" />
              : a.oneColour ? <i className="mask-art block size-4 flex-none" style={maskVar(techUrl({ id: a.tech }))} aria-hidden="true" />
              : <img src={techUrl({ id: a.tech })} alt="" width={16} height={16} loading="lazy" decoding="async" className="lgu-mark size-4 flex-none object-contain" />}
            {a.name || t("Other agents", "Agent khác")}
          </button>
        ))}
      </div>
      {/* The window keeps its height, so nothing below moves from tab to tab. */}
      <Terminal title={cur.file} code={cur.code} kind={cur.kind} out={cur.out} ended drop={<CopyDrop on={copied} art={{ src: cur.tech ? techUrl({ id: cur.tech }) : "/assets/favicon.svg" }} below />} className="max-md:h-[222px] max-md:flex-none" />
      <div className="px-2 pb-2">
        <CopyLabel key={open} label={cur.kind === "shell" ? t("Copy the command", "Chép lệnh") : t("Copy the code", "Chép mã")} className="h-11 w-full" onCopied={mark}
          onCopy={() => copyText(cur.code, "", t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-code", "mcp"])} />
      </div>
    </section>
  )
}

export function Ways() {
  const t = useT()
  const e = brandById.get(ID)
  if (!e) return null
  const name = componentName(ID)
  const src = logoFile(e.logo.file)
  // Without their notes: those are on a logo's own page and in the docs.
  const panes = ([
    { tab: "React", code: `import { ${name} } from "@/components/logos/${ID}";\n\n<${name} size={40} />` },
    ...frameworkPanes(t, { add: ID, name, own: [[["size", 40]]], pkg: ["BrandTile", [[["brand", ID], ["size", 44]]]] }),
    ...nativePanes(t, { view: "BrandTile", id: ID, version: VERSION, uses: [[["size", "dp", 44]]] }),
    { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${ID}`, plain: true },
    { tab: t("Package", "Gói npm"), code: `import { BrandTile } from "vnlogos/react";\nimport { brandHighlands } from "vnlogos/inline";\n\n<BrandTile brand="${ID}" size={44} />`, mark: "npm" },
    { tab: "HTML", code: `<img\n  src="${CDN}/logos/${e.logo.file}"\n  alt="${e.name}"\n  width="44" height="44"\n>` },
  ] as UsePane[]).map((p) => ({ ...p, note: undefined }))
  // What `npx vnlogos add highlands` prints.
  const printed = cliPrints(ID, name)
  return (
    <Part id="use" aria-labelledby="use-title" gap="pt-11 md:pt-[104px]">
      <Head id="use-title" title={t("Works where you build", "Dùng được ở nơi bạn code")} lead={t("On the web, on iOS and Android, or straight from your agent.", "Trên web, trên iOS và Android, hoặc để agent tự làm.")} />
      <div className="mt-11 grid grid-cols-[minmax(0,1fr)] gap-x-3.5 gap-y-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-y-0 max-md:mt-7">
        <div className="flex min-w-0 flex-col md:row-span-2 md:grid md:grid-rows-subgrid">
          <div>
          <h3 className="px-1 text-base leading-6 font-semibold">{t("In your code", "Trong code")}</h3>
          <p className="mb-3.5 px-1 text-sm leading-[22px] font-medium text-pretty text-muted-foreground">{t("One command writes the logo as a component into your project.", "Một lệnh là logo thành component nằm trong dự án của bạn.")}</p>
          </div>
          {/* Beside the MCP tray it is exactly as tall, and a long listing scrolls, so the page keeps still from tab to tab. */}
          <div className="flex-1 md:relative">
          <HowToUse add={`add ${ID}`} cdn={`${CDN}/logos/${e.logo.file}`} panes={panes} id={ID} printed={printed} art={dropArt({ kind: "brand", e })}
            className="md:absolute md:inset-0">
            <div className="mx-2 mb-2 flex items-center gap-3 rounded-[19px] bg-card px-3.5 py-3">
              <img src={src} alt="" width={44} height={44} loading="lazy" decoding="async" className="size-11 flex-none rounded-[12px]" />
              <span className="min-w-0 flex-1 truncate text-sm font-semibold">{e.name}</span>
              {[32, 24, 16].map((n) => <img key={n} src={src} alt="" width={n} height={n} loading="lazy" decoding="async" className="flex-none" style={{ borderRadius: n * 0.27 }} />)}
            </div>
          </HowToUse>
          </div>
        </div>
        <div className="flex min-w-0 flex-col md:row-span-2 md:grid md:grid-rows-subgrid">
          <div>
          <h3 className="px-1 text-base leading-6 font-semibold">{t("Through MCP", "Qua MCP")}</h3>
          <p className="mb-3.5 px-1 text-sm leading-[22px] font-medium text-pretty text-muted-foreground">{t(<>Your agent finds and adds logos by itself, offline. <SiteLink to="docs/#mcp" className={more}>MCP docs</SiteLink></>, <>Agent tự tìm và thêm logo, không cần mạng. <SiteLink to="docs/#mcp" className={more}>Tài liệu MCP</SiteLink></>)}</p>
          </div>
          <Mcp />
        </div>
      </div>
    </Part>
  )
}
