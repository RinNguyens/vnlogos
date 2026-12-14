// "Three ways to put a logo in your app": the CLI, colour or mono, the package.
// Each card has the same art box on top, so the three line up.
import { useState, type ReactNode } from "react"
import { Card } from "@/components/ui/card"
import { CopyButton, paint } from "@/components/site/code"
import { DrumMark } from "@/components/site/drum"
import { useT } from "@/lib/i18n"
import { addArgs, startExample } from "@/lib/sponsor-example"
import { cn } from "@/lib/utils"
import { Sec, SecHead } from "./section"

const ART = "h-[132px] rounded-[10px] border bg-code"

function Way({ art, title, text }: { art: ReactNode; title: string; text: string }) {
  return (
    <Card className="min-w-0 gap-0 rounded-[14px] bg-panel p-4 ring-border sm:p-5">
      {art}
      <h3 className="mt-4 mb-1 text-base font-semibold tracking-[-0.01em]">{title}</h3>
      <p className="text-sm text-pretty text-muted-foreground">{text}</p>
    </Card>
  )
}

/** The vnlogos mark: the bronze drum and the wordmark, in whatever colour it is given. */
function Mark({ className, dim }: { className?: string; dim?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[19px] font-semibold tracking-tight", className)}>
      <DrumMark size={30} />
      <span>vn<span style={dim ? { color: dim } : { opacity: 0.6 }}>logos</span></span>
    </span>
  )
}

// One-colour tints for the mono plate, from the site palette.
const TINTS = [
  ["#FFFFFF", "White", "Trắng"],
  ["#E7B14C", "Gold", "Vàng"],
  ["#EC5A40", "Vermilion", "Đỏ son"],
  ["#6FB7C4", "River", "Xanh sông"],
] as const

function ColourOrMono() {
  const t = useT()
  const [tint, setTint] = useState<string>(TINTS[0][0])
  return (
    <div className={cn(ART, "grid grid-cols-2 gap-2 p-2")}>
      <span className="grid place-items-center rounded-md bg-plate" role="img" aria-label={t("The vnlogos logo in colour", "Logo vnlogos bản màu")}>
        <Mark className="text-black [&>svg]:text-[#b04a17]" dim="#737373" />
      </span>
      <span className="relative grid place-items-center rounded-md bg-black">
        <span role="img" aria-label={t("The vnlogos logo in one colour", "Logo vnlogos bản một màu")} className="transition-colors duration-200" style={{ color: tint }}>
          <Mark />
        </span>
        {/* Each dot sits in a 24px button, side by side: the tap target WCAG asks for, the same 12px dots. */}
        <span className="absolute bottom-1 left-1/2 flex -translate-x-1/2" role="group" aria-label={t("Pick the one colour", "Chọn một màu")}>
          {TINTS.map(([hex, en, vi]) => (
            <button
              key={hex} type="button" aria-pressed={tint === hex} aria-label={t(en, vi)} title={t(en, vi)} onClick={() => setTint(hex)}
              className="group/tint grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white/80"
            >
              <span aria-hidden="true" className="size-3 rounded-full ring-1 ring-white/20 ring-offset-2 ring-offset-black transition-transform group-hover/tint:scale-125 group-aria-pressed/tint:ring-white/80" style={{ background: hex }} />
            </button>
          ))}
        </span>
      </span>
    </div>
  )
}

const PKG = `import { BrandTile } from "vnlogos/react"\n\n<BrandTile brand="gs25" size={44} />`

// The sponsors' logos, a perk of the sponsor card (lib/sponsor-example.ts).
const START = startExample(2)

export function Ways() {
  const t = useT()
  return (
    <Sec aria-labelledby="ways-title">
      <SecHead
        eyebrow={t("Use it", "Cách dùng")} id="ways-title"
        title={t("Three ways to put a logo in your app", "Ba cách đưa logo vào app")}
        lead={t("Write a component into your project, import from the package, or link the file from a CDN.", "Ghi component vào dự án, import từ gói npm, hoặc dẫn file từ CDN.")}
      />
      <div className="grid gap-3 md:grid-cols-3">
        <Way
          art={
            <div className={cn(ART, "flex flex-col justify-center overflow-hidden px-4 font-mono text-[12.5px] leading-[1.8] whitespace-nowrap text-secondary-foreground")}>
              <span className="truncate"><span className="text-muted-foreground select-none">$ </span>npx vnlogos add {addArgs(START)}</span>
              {START.map((e) => (
                <span key={e.file} className="truncate"><span className="text-primary">✓</span> components/logos/{e.file}.tsx</span>
              ))}
            </div>
          }
          title={t("Add it as a component", "Thêm dạng component")}
          text={t("One file per logo, the image inside it. Yours to edit, nothing to keep updated. Works with npx, pnpm dlx, yarn dlx and bunx.", "Mỗi logo một file, ảnh nằm ngay trong đó. Bạn tự sửa thoải mái, không phải cập nhật gì. Chạy được với npx, pnpm dlx, yarn dlx và bunx.")}
        />
        <Way
          art={<ColourOrMono />}
          title={t("Colour or mono", "Màu hoặc một màu")}
          text={t("Wordmarks as published, or drawn in any one colour to sit on your own background.", "Logo chữ như bản gốc, hoặc vẽ bằng một màu bất kỳ để đặt lên nền của bạn.")}
        />
        <Way
          art={
            <div className={cn(ART, "@container relative flex items-center px-4")}>
              {/* The type shrinks with the card (down to 8px) so the <BrandTile … /> line, 21.6em wide,
                  always fits on one line. Only the import line may wrap, clear of the copy button. */}
              <pre className="w-full font-mono leading-[1.8]" style={{ fontSize: "clamp(8px, calc((100cqi - 2rem) / 21.8), 12.5px)" }}><code>{PKG.split("\n").map((line, i) => (
                <span key={i} className={cn("block", i === 0 ? "pr-8 pl-[2ch] -indent-[2ch] whitespace-pre-wrap" : "whitespace-pre")}
                  dangerouslySetInnerHTML={{ __html: paint(line) || "&nbsp;" }} />
              ))}</code></pre>
              <CopyButton className="absolute top-2 right-2" text={PKG} label={t("Copy the code", "Chép code")} track={["copy-code", ""]} />
            </div>
          }
          title={t("Or use the package", "Hoặc dùng gói npm")}
          text={t("Typed data, PNG and SVG files, data URIs and React components. No dependencies.", "Dữ liệu có kiểu, file PNG và SVG, data URI và component React. Không phụ thuộc thư viện nào.")}
        />
      </div>
    </Sec>
  )
}
