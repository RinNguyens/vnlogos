// Studio · Components: pieces a product page needs, already filled with the library's logos.
import { useState, type ReactNode } from "react"
import { CheckIcon } from "lucide-react"
import { Check, Chips, Piece, Range, Stage, Tool } from "@/components/studio/parts"
import { CodeBlock } from "@/components/site/code"
import { banks, brands, type Bank } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { techs } from "@/lib/tech"
import { cn } from "@/lib/utils"
import { siteFile } from "@/lib/tech-file"

/** Anything in a row, sliding sideways forever. Two copies of the row; the track moves by one. */
export function Marquee({ children, seconds, reverse, gap, className }: { children: ReactNode; seconds: number; reverse?: boolean; gap: number; className?: string }) {
  const row = (hidden: boolean) => (
    <div className="st-mq-group" aria-hidden={hidden || undefined} style={{ gap, paddingRight: gap }}>{children}</div>
  )
  return (
    <div className={cn("st-mq", className)}>
      <div className="st-mq-track" style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}>{row(false)}{row(true)}</div>
    </div>
  )
}

const WITH_LOGO = banks.filter((b) => b.logos.color)
const ratio = (b: Bank, mono: boolean) => { const f = (mono && b.logos.mono) || b.logos.color!; return f.width / f.height }

function BankStrip({ list, height, mono, speed, gap, reverse }: { list: Bank[]; height: number; mono: boolean; speed: number; gap: number; reverse?: boolean }) {
  const width = list.reduce((n, b) => n + Math.round(height * ratio(b, mono)) + gap, 0)
  return (
    <Marquee seconds={speed > 0 ? width / speed : 0} reverse={reverse} gap={gap}>
      {list.map((b) => {
        const file = ((mono && b.logos.mono) || b.logos.color!).file
        const w = Math.round(height * ratio(b, mono))
        return mono
          ? <span key={b.id} role="img" aria-label={b.name} className="st-mask shrink-0 opacity-70" style={{ width: w, height, "--m": `url("/logos/${file}")` } as React.CSSProperties} />
          : <img key={b.id} src={`/logos/${file}`} alt={b.name} title={b.name} width={w} height={height} loading="lazy" draggable={false} className="shrink-0" />
      })}
    </Marquee>
  )
}

function BankMarqueeDemo() {
  const t = useT()
  const [speed, setSpeed] = useState(40)
  const [height, setHeight] = useState(28)
  const [rows, setRows] = useState<"1" | "2">("1")
  const [mono, setMono] = useState(false)
  const list = mono ? WITH_LOGO.filter((b) => b.oneColour) : WITH_LOGO
  const half = Math.ceil(list.length / 2)
  const props = [speed !== 40 && `speed={${speed}}`, height !== 28 && `height={${height}}`, rows === "2" && "rows={2}", mono && "mono"].filter(Boolean).join(" ")
  return (
    <Piece title="BankMarquee" note={t("A row of the banks you support. It stops under the pointer and stands still when the reader asks for less motion.", "Hàng logo các ngân hàng bạn hỗ trợ. Dừng khi rê chuột vào, và đứng yên khi người xem bật giảm chuyển động.")}>
      <Stage className={cn("grid gap-6 py-8", !mono && "bg-[#fbf8f2]")}><div className="st-fade grid gap-6">
        {rows === "1"
          ? <BankStrip list={list} height={height} mono={mono} speed={speed} gap={56} />
          : <><BankStrip list={list.slice(0, half)} height={height} mono={mono} speed={speed} gap={56} /><BankStrip list={list.slice(half)} height={height} mono={mono} speed={speed} gap={56} reverse /></>}
      </div></Stage>
      <div className="mt-4 grid items-end gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
        <Range label={t("Speed", "Tốc độ")} value={speed} min={0} max={160} step={5} unit=" px/s" onChange={setSpeed} />
        <Range label={t("Logo height", "Cỡ logo")} value={height} min={18} max={48} step={2} unit=" px" onChange={setHeight} />
        <Chips label={t("Rows", "Số hàng")} value={rows} options={[["1", "1"], ["2", t("2, opposite ways", "2, ngược chiều")]]} onChange={setRows} />
        <Check label={t("One colour", "Một màu")} checked={mono} onChange={setMono} />
      </div>
      <CodeBlock className="mt-4" title="app.tsx" code={`import { BankMarquee } from "vnlogos/react";\n\n<BankMarquee${props ? " " + props : ""} />`} />
    </Piece>
  )
}

const TILES = ["highlands", "phuc-long", "the-coffee-house", "shopee", "grab", "be", "gs25", "circle-k", "momo", "zalopay", "tiki", "lazada", "vinfast", "vietnam-airlines", "jollibee", "pizza-hut"]
  .map((id) => brands.find((b) => b.id === id)).filter((b) => !!b)
const STACK = ["react", "typescript", "nextjs", "tailwindcss", "nodejs", "python", "postgresql", "docker", "golang", "swift", "kotlin", "figma"]
  .map((id) => techs.find((x) => x.id === id)).filter((x) => !!x)

function MoreStrips() {
  const t = useT()
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Piece title="BrandMarquee" note={t("The same strip with brand tiles: shops, cafés and apps people know.", "Cùng dải đó với ô thương hiệu: cửa hàng, quán cà phê, ứng dụng quen thuộc.")}>
        <Stage className="st-fade py-7">
          <Marquee seconds={38} gap={18}>
            {TILES.map((b) => <img key={b.id} src={`/thumbs/brands/${b.id}.png`} alt={b.name} title={b.name} width={52} height={52} loading="lazy" className="shrink-0 rounded-[13px]" style={{ background: b.background }} />)}
          </Marquee>
        </Stage>
      </Piece>
      <Piece title="TechStack" note={t("For the “built with” row of a portfolio or a docs site.", "Cho hàng “xây bằng” của một portfolio hay trang tài liệu.")}>
        <Stage className="st-fade py-7">
          <Marquee seconds={34} gap={40} reverse>
            {STACK.map((x) => <img key={x.id} src={siteFile(`/logos/tech/${x.id}.svg`)} alt={x.name} title={x.name} width={40} height={40} loading="lazy" className="size-10 shrink-0 object-contain" />)}
          </Marquee>
        </Stage>
      </Piece>
    </div>
  )
}

const PICK = ["vcb", "tcb", "mb", "acb", "bidv", "vpb", "tpb", "ctg"].map((id) => banks.find((b) => b.id === id)).filter((b) => !!b && !!b.logos.color) as Bank[]

function BankPicker() {
  const t = useT()
  const [picked, setPicked] = useState(PICK[0]?.id)
  const bank = PICK.find((b) => b.id === picked)
  return (
    <Piece title="BankPicker" note={t("People pick their bank by its logo, not by a code they have to remember.", "Người dùng chọn ngân hàng bằng logo, không phải nhớ mã.")}>
      <Stage className="p-5">
        <div role="radiogroup" aria-label={t("Bank", "Ngân hàng")} className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {PICK.map((b) => (
            <button key={b.id} type="button" role="radio" aria-checked={b.id === picked} aria-label={b.name} onClick={() => setPicked(b.id)}
              className="relative flex h-16 items-center justify-center rounded-xl border border-input bg-white px-3 transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 aria-checked:border-gold aria-checked:shadow-[0_0_0_3px_color-mix(in_srgb,var(--gold)_22%,transparent)]">
              <img src={`/logos/${b.logos.color!.file}`} alt="" className="max-h-7 max-w-[80%] object-contain" loading="lazy" />
              {b.id === picked && <CheckIcon className="absolute top-1.5 right-1.5 size-3.5 text-gold" aria-hidden="true" />}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{bank ? t(`Paying with ${bank.name}`, `Thanh toán bằng ${bank.name}`) : ""}</p>
      </Stage>
    </Piece>
  )
}

export function Components() {
  const t = useT()
  return (
    <Tool id="components" title={t("Pieces that arrive with the logos in them", "Component có sẵn logo bên trong")}
      lead={t("A marquee is everywhere. A marquee that already knows forty Vietnamese banks, their colours and their one-colour marks is not.", "Marquee thì đâu cũng có. Marquee biết sẵn bốn mươi ngân hàng Việt, màu và bản một màu của từng logo thì chưa.")}>
      <div className="grid gap-10">
        <BankMarqueeDemo />
        <MoreStrips />
        <BankPicker />
      </div>
    </Tool>
  )
}
