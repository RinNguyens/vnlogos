// Build the line (#build): pick a logo, how it goes into the project, and (for the CLI) the
// package manager, and the line to paste comes out underneath. The three choices sit side by
// side as numbered steps; the package manager is the site-wide pick (setPm), so the docs and
// the logo pages show the same one.
import { useState } from "react"
import { PMS, RUN, setPm, usePm, type Pm } from "@/components/site/code"
import { brandById, VERSION, type Brand } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { LineBox } from "./line-box"
import { Sec, SecHead } from "./section"
import { siteFile } from "@/lib/tech-file"

const BRANDS = ["highlands", "gs25", "grab", "phuc-long", "shopee", "pho-thin"].map((id) => brandById.get(id)).filter((b): b is Brand => !!b)
type Mode = "add" | "pkg" | "cdn"
const PM_LOGO: Record<Pm, string> = { npm: "npm", pnpm: "pnpm", yarn: "yarn", bun: "bun" }

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-panel px-5 pt-5 pb-6">
      <p className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
        <span className="grid size-[22px] flex-none place-items-center rounded-full bg-gold font-mono text-[11px] text-white dark:text-black">{n}</span>{title}
      </p>
      {children}
    </div>
  )
}
const pill = "min-h-11 rounded-full border px-3.5 text-[13px] font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground aria-pressed:border-gold aria-pressed:bg-gold/10 aria-pressed:text-foreground"

export function BuildLine() {
  const t = useT()
  const [id, setId] = useState(BRANDS[1]?.id ?? BRANDS[0].id)
  const [mode, setMode] = useState<Mode>("add")
  const pm = usePm()
  const b = BRANDS.find((x) => x.id === id)!
  const code = mode === "add" ? `${RUN[pm]} vnlogos add ${b.id}`
    : mode === "pkg" ? `import { BrandTile } from "vnlogos/react"\n\n<BrandTile brand="${b.id}" />`
    : `<img src="https://cdn.jsdelivr.net/npm/vnlogos@${VERSION}/logos/brands/${b.id}.png"\n     alt="${b.name}" width="64" height="64">`
  const logo = siteFile(`/logos/tech/${mode === "add" ? PM_LOGO[pm] : mode === "pkg" ? "react" : "jsdelivr"}.svg`)
  const note = mode === "add" ? t("writes one file into your project", "ghi một file vào dự án") : mode === "pkg" ? t("after npm i vnlogos", "sau khi npm i vnlogos") : t("no build step", "không cần build")
  const MODES: [Mode, string][] = [["add", t("Component", "Component")], ["pkg", t("Package", "Gói npm")], ["cdn", t("CDN file", "File CDN")]]
  return (
    <Sec id="build" aria-labelledby="build-title">
      <SecHead
        id="build-title" eyebrow={t("Use it", "Cách dùng")}
        title={t("Build the line you need", "Dựng đúng dòng bạn cần")}
        lead={t("A component written into your project, an import from the package, or a file from the CDN. Pick what you use and copy the result.", "Một component ghi thẳng vào dự án, một dòng import từ gói, hay một file từ CDN. Chọn cách bạn dùng rồi chép kết quả.")}
      />
      <div className="overflow-hidden rounded-[18px] border">
        <div className="grid gap-px bg-border md:grid-cols-3">
          <Step n={1} title={t("Logo", "Logo")}>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t("Logo", "Logo")}>
              {BRANDS.map((x) => (
                <button key={x.id} type="button" aria-label={x.name} aria-pressed={x.id === id} onClick={() => setId(x.id)}
                  className="rounded-[13px] border-2 border-transparent p-0.5 transition-[border-color,scale] aria-pressed:scale-105 aria-pressed:border-gold">
                  <img src={`/thumbs/brands/${x.id}.png`} alt="" width={36} height={36} className="size-9 rounded-[10px]" style={{ background: x.background }} />
                </button>
              ))}
            </div>
          </Step>
          <Step n={2} title={t("How", "Cách dùng")}>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("How", "Cách dùng")}>
              {MODES.map(([k, label]) => <button key={k} type="button" aria-pressed={k === mode} onClick={() => setMode(k)} className={pill}>{label}</button>)}
            </div>
          </Step>
          <Step n={3} title={t("Package manager", "Trình quản lý gói")}>
            {mode === "add" ? (
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("Package manager", "Trình quản lý gói")}>
                {PMS.map((k) => (
                  <button key={k} type="button" aria-pressed={k === pm} onClick={() => setPm(k)} className={`${pill} inline-flex items-center gap-2 pl-1.5 font-mono text-[12px]`}>
                    <span className="grid size-7 flex-none place-items-center rounded-lg border bg-white"><img src={siteFile(`/logos/tech/${PM_LOGO[k]}.svg`)} alt="" width={18} height={18} className="size-[18px]" /></span>{RUN[k]}
                  </button>
                ))}
              </div>
            ) : (
              <p className="flex min-h-11 items-center text-[13.5px] text-muted-foreground">
                {mode === "pkg" ? t("Not needed: install once with npm i vnlogos.", "Không cần: cài một lần bằng npm i vnlogos.") : t("Not needed: the file comes from jsDelivr.", "Không cần: file lấy từ jsDelivr.")}
              </p>
            )}
          </Step>
        </div>
        <div className="border-t bg-card p-5">
          <p className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[13px] font-semibold">
            {t("Your line", "Dòng của bạn")}<span className="font-mono text-[12px] font-normal text-muted-foreground">{note}</span>
          </p>
          <LineBox code={code} logo={logo} prompt={mode === "add"} label={t("Copy the line", "Chép dòng này")} />
        </div>
      </div>
    </Sec>
  )
}
