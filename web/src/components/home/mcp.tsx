// MCP (#mcp): vnlogos is also an MCP server (bin/mcp.js), so AI editors search the library, add a
// logo as a component and match statement lines on their own, on the user's machine and offline.
// Pick an assistant and get its setup; chat apps that run no local server (ChatGPT, Grok) get a
// prompt that points them at llms.txt instead. The drum mark sits in the middle with the
// assistants turning round it, and an example request types itself out below the setup.
import { useEffect, useMemo, useState } from "react"
import { DrumMark } from "@/components/site/drum"
import { tFor, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { LineBox } from "./line-box"
import { Sec, SecHead, reducedMotion } from "./section"
import { siteFile } from "@/lib/tech-file"

type Tool = { id: string; name: string; logo: string; code: string; where: [string, string]; prompt?: boolean; plain?: boolean }
const JSON_SERVER = (key: string, extra = "") => `{\n  "${key}": {\n    "vnlogos": { ${extra}"command": "npx", "args": ["-y", "vnlogos", "mcp"] }\n  }\n}`
const LLMS = "Read https://vnlogos.com/llms.txt first.\nThen add the Vietcombank logo to my transfer screen."
// i18n
const TOOLS: Tool[] = [
  { id: "claude", name: "Claude Code", logo: "claude-code", code: "claude mcp add vnlogos -- npx -y vnlogos mcp", where: ["run once in your terminal", "chạy một lần trong terminal"], prompt: true },
  { id: "cursor", name: "Cursor", logo: "cursor", code: JSON_SERVER("mcpServers"), where: ["in .cursor/mcp.json", "trong .cursor/mcp.json"] },
  { id: "vscode", name: "VS Code + Copilot", logo: "github-copilot", code: JSON_SERVER("servers", '"type": "stdio", '), where: ["in .vscode/mcp.json", "trong .vscode/mcp.json"] },
  { id: "codex", name: "Codex", logo: "codex", code: '[mcp_servers.vnlogos]\ncommand = "npx"\nargs = ["-y", "vnlogos", "mcp"]', where: ["in ~/.codex/config.toml", "trong ~/.codex/config.toml"] },
  { id: "windsurf", name: "Windsurf", logo: "windsurf", code: JSON_SERVER("mcpServers"), where: ["in ~/.codeium/windsurf/mcp_config.json", "trong ~/.codeium/windsurf/mcp_config.json"] },
  { id: "chatgpt", name: "ChatGPT", logo: "openai", code: LLMS, plain: true, where: ["paste into ChatGPT: it reads the index, no MCP needed", "dán vào ChatGPT: nó đọc bản mục lục, không cần MCP"] },
  { id: "grok", name: "Grok", logo: "grok", code: LLMS, plain: true, where: ["paste into Grok: it reads the index, no MCP needed", "dán vào Grok: nó đọc bản mục lục, không cần MCP"] },
]
const logo = (id: string) => siteFile(`/logos/tech/${id}.svg`)
// The outer ring runs the MCP tools, the inner one the chat apps, turning the other way.
const OUTER = TOOLS.slice(0, 5), INNER = TOOLS.slice(5)
// i18n
const PROMPTS: [string, string][] = [
  ["Add the Vietcombank logo to the transfer screen", "Thêm logo Vietcombank vào màn hình chuyển khoản"],
  ["Which brand is POS GS25 HCM 0412?", "Dòng POS GS25 HCM 0412 là thương hiệu nào?"],
  ["Put a line icon of Hồ Gươm on the Hà Nội card", "Đặt line icon Hồ Gươm lên thẻ Hà Nội"],
  ["Show the banks as a picker for VietQR", "Làm bộ chọn ngân hàng cho VietQR"],
]

/** The example request, typed out letter by letter, held, then the next one. */
function useTyping(list: string[]) {
  const [at, setAt] = useState({ i: 0, n: list[0].length })
  useEffect(() => {
    if (reducedMotion()) return
    let i = 0, n = 0, hold = 0
    setAt({ i: 0, n: 0 })
    const id = setInterval(() => {
      if (n < list[i].length) n++
      else if (hold++ > 34) { i = (i + 1) % list.length; n = 0; hold = 0 }
      setAt({ i, n })
    }, 55)
    return () => clearInterval(id)
  }, [list])
  return list[at.i].slice(0, at.n)
}

function Ring({ tools, r, size, pick, reverse }: { tools: Tool[]; r: number; size: number; pick: string; reverse?: boolean }) {
  return (
    <div className={cn("mcp-ring absolute inset-0", reverse && "mcp-rev")}>
      {tools.map((x, i) => {
        const a = (i / tools.length) * 2 * Math.PI - Math.PI / 2 + (reverse ? 0.9 : 0)
        return (
          <span key={x.id} className="absolute size-0" style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%` }}>
            <span className={cn("mcp-tile grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28%] border-2 bg-white shadow-[0_10px_26px_-12px_rgb(0_0_0/.35)] transition-[border-color,scale] duration-300",
              x.id === pick ? "scale-[1.15] border-gold" : "border-transparent")} style={{ width: size, height: size }}>
              <img src={logo(x.logo)} alt="" width={size * 0.54} height={size * 0.54} />
            </span>
          </span>
        )
      })}
    </div>
  )
}

export function Mcp() {
  const t = useT()
  const [pick, setPick] = useState("claude")
  const tool = TOOLS.find((x) => x.id === pick)!
  // By language, not by t: useT() makes a new t on every render, which would restart the typing forever.
  const lang = useLang()
  const prompts = useMemo(() => { const say = tFor(lang); return PROMPTS.map((p) => say(p[0], p[1])) }, [lang])
  const typed = useTyping(prompts)
  return (
    <Sec id="mcp" aria-labelledby="mcp-title" className="max-[1219px]:overflow-x-clip">
      <div className="grid items-center gap-x-10 gap-y-10 lg:grid-cols-2">
        <div className="min-w-0">
          <SecHead
            id="mcp-title" eyebrow={t("MCP server and llms.txt", "MCP server và llms.txt")}
            title={t("Your AI editor already knows these logos", "AI editor của bạn đã biết sẵn những logo này")}
            lead={t(
              "vnlogos is also an MCP server. Claude Code, Cursor, Copilot, Codex and Windsurf search the library, add a logo as a component and match statement lines on their own, on your machine and offline. Chat apps like ChatGPT and Grok do not run a local server, so they read the index at vnlogos.com/llms.txt instead.",
              "vnlogos cũng là một MCP server. Claude Code, Cursor, Copilot, Codex và Windsurf tự tìm trong thư viện, thêm logo thành component và khớp dòng sao kê, ngay trên máy bạn và không cần mạng. Các app chat như ChatGPT, Grok không chạy server cục bộ, nên đọc bản mục lục ở vnlogos.com/llms.txt.",
            )}
          />
          <p className="mb-2 text-[13px] font-medium">{t("Assistant", "Trợ lý")}</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("Assistant", "Trợ lý")}>
            {TOOLS.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === pick} onClick={() => setPick(x.id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border py-1 pr-3.5 pl-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground aria-pressed:border-gold aria-pressed:bg-gold/10 aria-pressed:text-foreground">
                <span className="grid size-7 flex-none place-items-center rounded-lg border bg-white"><img src={logo(x.logo)} alt="" width={18} height={18} className="size-[18px]" /></span>
                {x.name}
              </button>
            ))}
          </div>
          <LineBox className="mt-4" code={tool.code} logo={logo(tool.logo)} prompt={tool.prompt} plain={tool.plain} foot={t(tool.where[0], tool.where[1])} label={t(`Copy the ${tool.name} setup`, `Chép cấu hình ${tool.name}`)} />
          <p className="mt-5 min-h-11 font-mono text-[13px] text-secondary-foreground" aria-hidden="true">
            &gt; “{typed}<span className="mcp-caret ml-px inline-block h-3.5 w-[7px] translate-y-0.5 bg-gold" />”
          </p>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[440px] 2xl:max-w-[540px]" aria-hidden="true">
          <span className="absolute inset-[7%] rounded-full border" />
          <span className="absolute inset-[25%] rounded-full border border-dashed" />
          <span className="mcp-beat absolute top-1/2 left-1/2 size-24 -translate-1/2 rounded-full border-2 border-dotted border-gold" />
          <span className="absolute top-1/2 left-1/2 grid size-24 -translate-1/2 place-items-center rounded-[26px] border bg-card text-foreground shadow-[0_24px_50px_-24px_rgb(0_0_0/.4)]">
            <DrumMark size={56} />
          </span>
          <Ring tools={OUTER} r={43} size={64} pick={pick} />
          <Ring tools={INNER} r={25} size={52} pick={pick} reverse />
        </div>
      </div>
    </Sec>
  )
}
