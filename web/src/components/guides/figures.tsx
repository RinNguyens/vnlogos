// The figures inside the guides, placed by <!--fig:name--> in the text (content/guides/<id>.ts).
import type { ReactNode } from "react"
import { CARD_SM, NOTE, TRAY_SM } from "@/components/site/page-kit"
import colours from "@/content/guides/bank-colours.json"
import { bankById, brandById, maskVar } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { logoFile } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="mt-7">
      {children}
      <figcaption className={cn(NOTE, "mt-2.5 px-1.5")}>{caption}</figcaption>
    </figure>
  )
}

const FAMILIES = ["blue", "red", "green", "orange", "purple", "yellow"] as const

/** A logo at a height, no wider than its column. The width is set, so a plate around it never closes up. */
const at = (f: { width: number; height: number }, height: number) => ({ width: Math.round((height * f.width) / f.height), aspectRatio: `${f.width} / ${f.height}` })

/** Every logo measured, in a row for the colour that leads in it. On white in both themes, as the logos are drawn for. */
function Colours() {
  const t = useT()
  const name = { blue: t("Blue", "Xanh dương"), red: t("Red", "Đỏ"), green: t("Green", "Xanh lá"), orange: t("Orange", "Cam"), purple: t("Purple, pink", "Tím, hồng"), yellow: t("Yellow", "Vàng") }
  return (
    <Figure caption={t("74 logos by the colour that covers the most area.", "74 logo xếp theo màu chiếm nhiều diện tích nhất. ")}>
      <div className={TRAY_SM}>
        <ul className={cn(CARD_SM, "divide-y divide-black/10 bg-plate px-5 text-[#171717] max-sm:px-3.5")}>
          {FAMILIES.map((family) => {
            const banks = colours.logos.filter((l) => l.lead === family)
            return (
              <li key={family} className="flex gap-4 py-4 max-sm:flex-col max-sm:gap-2.5">
                <span className="flex w-32 shrink-0 items-baseline justify-between gap-2 text-[14.5px] leading-7 font-semibold max-sm:w-auto max-sm:justify-start">
                  {name[family]} <b className="text-[19px] tabular-nums">{banks.length}</b>
                </span>
                <span className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3 max-sm:gap-x-4">
                  {banks.map(({ id }) => {
                    const b = bankById.get(id)
                    const f = b?.logos.color
                    return f && <img key={id} src={`/logos/${f.file}`} alt={b.name} title={b.name} loading="lazy" style={at(f, Math.min(18, (96 * f.height) / f.width))} className="h-auto max-w-full" />
                  })}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}

/** Six logos on the dark ground: as they are, on a white plate, in one colour. The ground is the one measured, in both themes. */
function Dark() {
  const t = useT()
  // One column that may be narrower than the logo: without it a wide logo pushes the page sideways on a phone.
  const cell = "grid min-w-0 grid-cols-[minmax(0,1fr)] place-items-center px-2.5 py-4 sm:px-5"
  return (
    <Figure caption={t("The same six logos on #121212: untouched, on a white plate, and painted one colour. MoMo and Agribank show where the last one fails.", "Cùng sáu logo trên nền #121212: để nguyên, đặt trên tấm nền trắng, và tô một màu. MoMo và Agribank cho thấy chỗ cách cuối bị hỏng.")}>
      <div className={TRAY_SM}>
        <div className="grid grid-cols-3 px-1 pt-1 pb-2 text-center text-[13px] leading-[18px] font-semibold text-muted-foreground">
          <span>{t("Untouched", "Để nguyên")}</span><span>{t("White plate", "Tấm nền trắng")}</span><span>{t("One colour", "Một màu")}</span>
        </div>
        <ul className="divide-y divide-white/10 rounded-[22px] bg-[#121212] text-white">
          {["acb", "bidv", "tcb", "tpb", "agribank", "momo-wallet"].map((id) => {
            const b = bankById.get(id), f = b?.logos.color
            if (!f) return null
            const src = `/logos/${f.file}`, size = at(f, 24)
            return (
              <li key={id} className="grid grid-cols-3">
                <span className={cell}><img src={src} alt={b.name} loading="lazy" style={size} className="h-auto max-w-full" /></span>
                <span className={cell}><span className="grid max-w-full grid-cols-[minmax(0,1fr)] place-items-center rounded-[10px] bg-white px-2.5 py-2 sm:px-3.5"><img src={src} alt="" loading="lazy" style={size} className="h-auto max-w-full" /></span></span>
                <span className={cell}><span aria-hidden="true" className="mask-art block max-w-full" style={{ ...maskVar(src), ...size }} /></span>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}

/** Three logos taken from the cover of a PDF, and which PDF. */
function Sources() {
  const t = useT()
  const from: [string, string][] = [
    ["coteccons", t("Company profile, 2026", "Hồ sơ công ty 2026")],
    ["hoa-phat", t("Annual report, 2025", "Báo cáo thường niên 2025")],
    ["searefico", t("Annual report, 2025", "Báo cáo thường niên 2025")],
  ]
  return (
    <Figure caption={t("Logos in the library whose shapes come from the cover of an official PDF. The links are in the sources below.", "Các logo trong thư viện có nét lấy từ bìa một file PDF chính thức. Link nằm ở phần nguồn bên dưới.")}>
      <ul className={cn(TRAY_SM, "grid gap-1.5 sm:grid-cols-3")}>
        {from.map(([id, doc]) => {
          const b = brandById.get(id)
          return b && (
            <li key={id} className={cn(CARD_SM, "flex items-center gap-3.5 p-4")}>
              <img src={logoFile(b.logo.file)} alt="" width={56} height={56} loading="lazy" className="size-14 rounded-[14px]" />
              <span className="grid text-[14.5px] leading-[21px]"><b className="font-semibold">{b.name}</b><span className="text-[13px] text-muted-foreground">{doc}</span></span>
            </li>
          )
        })}
      </ul>
    </Figure>
  )
}

export const FIGURES: Record<string, () => ReactNode> = { colours: Colours, dark: Dark, sources: Sources }
