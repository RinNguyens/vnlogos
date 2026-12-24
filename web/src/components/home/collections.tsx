// Collections (#collections): what the library holds past the brand logos, as one SenUI Bento Grid
// two rows tall. Dishes (the round seals, north to south), the hand-drawn Heritage set, tech logos
// and banks for payment screens. The line icons have the section after this one (places.tsx) and the
// Agent Skills sit with the MCP server (mcp.tsx). Each tile is a link; the grid brings its tiles in
// one by one and lights the one under the pointer.
import type { ReactNode } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { BentoGrid, BentoItem } from "@/components/sen/bento-grid"
import { SealStamp } from "@/components/sen/seal-stamp"
import { EDITIONS, ICON_COUNT, coverSrc } from "@/content/heritage"
import { REGION, banks, dishes, techCount, type Region } from "@/lib/data"
import { href, useLang, useT } from "@/lib/i18n"
import { techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"
import { Sec, SecHead } from "./section"

// By id: the tech logos load only when the Logos browser needs them (browse.tsx), not for this row.
const SHOW_TECH = ["react", "vue", "svelte", "python", "golang", "typescript"].map((id) => ({ id }))
const SHOW_BANKS = banks.filter((b) => b.logos.color).slice(0, 4)
const COVER = EDITIONS[0]

function Head({ title, text }: { title: ReactNode; text?: ReactNode }) {
  return (
    <div className="relative z-[1]">
      <h3 className="flex items-start gap-1.5 text-[19px] leading-tight font-[650] tracking-[-0.02em] text-balance">
        <span>{title}</span>
        <ArrowUpRightIcon className="mt-0.5 size-4 flex-none text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" aria-hidden="true" />
      </h3>
      {text && <p className="mt-1.5 max-w-[34em] text-[13.5px] text-pretty text-muted-foreground">{text}</p>}
    </div>
  )
}

export function Collections() {
  const t = useT()
  const lang = useLang()
  const tile = "group flex flex-col justify-between gap-4 bg-panel !p-5 focus-visible:outline-gold"
  return (
    <Sec id="collections" aria-labelledby="col-title">
      <SecHead
        id="col-title"
        title={t("Dishes, places, heritage and the tools around them", "Món ăn, địa danh, di sản và những thứ đi kèm")}
        lead={t("The library goes past brand logos: drawings made for vnlogos, the logos developers reach for, and the pieces for payment screens.", "Thư viện không dừng ở logo thương hiệu: hình vẽ riêng cho vnlogos, logo công nghệ dân lập trình hay dùng, và đủ thứ cho màn hình thanh toán.")}
      />
      <BentoGrid columns={4} rowHeight={172} gap={12} color="var(--gold)" className="text-foreground">
        {/* Dishes: the seals, one row per region. */}
        <BentoItem as="a" href={href(lang, "#logos?cat=Dishes")} colSpan={2} rowSpan={2} className={tile}>
          <Head title={t(`${dishes.length} dishes, north to south`, `${dishes.length} món ăn, từ Bắc vào Nam`)}
            text={t("Each dish as an icon on a clear ground and a round seal with its name and hometown.", "Mỗi món là một icon nền trong và một con dấu tròn ghi tên món và quê của món.")} />
          <div className="grid gap-2.5 lg:gap-3">
            {(Object.entries(REGION(lang)) as [Region, string][]).filter(([k]) => dishes.some((d) => d.region === k)).slice(0, 3).map(([k, label]) => (
              <div key={k} className="flex items-center gap-3">
                <span className="w-20 flex-none font-mono text-[11px] text-muted-foreground">{label}</span>
                <div className="flex min-w-0 gap-1.5 overflow-hidden">
                  {dishes.filter((d) => d.region === k).slice(0, 12).map((d, i) => (
                    <img key={d.id} src={`/logos/${d.logos.seal.file}`} alt="" width={52} height={52} loading="lazy" className={cn("size-11 flex-none rounded-full transition-transform duration-300 group-hover:rotate-[-8deg] lg:size-[52px]", i > 6 && "max-2xl:hidden")} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BentoItem>

        {/* Heritage: the paid, hand-drawn set. */}
        <BentoItem as="a" href={href(lang, "heritage/")} rowSpan={2} className={cn(tile, "!pb-0")}>
          <Head title={t(`${EDITIONS.length} provinces, drawn by hand`, `${EDITIONS.length} tỉnh, vẽ tay`)}
            text={t(`${ICON_COUNT} full-colour icons and seals.`, `${ICON_COUNT} icon màu và con dấu.`)} />
          <div className="relative -mx-5 mt-auto">
            <img src={coverSrc(COVER)} alt="" width={320} height={320} loading="lazy" className="block aspect-square w-full object-cover object-top [mask-image:linear-gradient(transparent,#000_30%)]" />
            <SealStamp className="!absolute top-1 right-4" tilt={-10} ink="var(--vermilion-deep)" multiply={false}>
              <span className="grid size-15 place-items-center rounded-full border-2 border-white/70 bg-vermilion-deep text-center font-mono text-[11px] leading-tight font-bold tracking-wide text-white shadow-[0_0_0_3px_var(--vermilion-deep)]">{t("HAND", "VẼ")}<br />{t("DRAWN", "TAY")}</span>
            </SealStamp>
          </div>
        </BentoItem>

        {/* Tech logos. */}
        <BentoItem as="a" href={href(lang, "#logos?cat=Tech")} className={tile}>
          <Head title={t(`${techCount} dev logos`, `${techCount} logo công nghệ`)} />
          <div className="flex gap-2" aria-hidden="true">
            {SHOW_TECH.map((l, i) => (
              <img key={l.id} src={techUrl(l)} alt="" width={26} height={26} loading="lazy" className={cn("size-7.5 transition-transform duration-300 group-hover:-translate-y-1", i > 3 && "max-lg:hidden")} style={{ transitionDelay: `${i * 40}ms` }} />
            ))}
          </div>
        </BentoItem>

        {/* Banks, for payment screens. */}
        <BentoItem as="a" href={href(lang, "payments/")} className={tile}>
          <Head title={t(`${banks.length} banks, for VietQR and payment screens`, `${banks.length} ngân hàng, cho VietQR và màn hình thanh toán`)} />
          <div className="flex gap-2 overflow-hidden" aria-hidden="true">
            {SHOW_BANKS.map((b) => (
              <span key={b.id} className="grid h-8 flex-none place-items-center rounded-md bg-plate px-2.5">
                <img src={`/logos/${b.logos.color!.file}`} alt="" width={b.logos.color!.width} height={b.logos.color!.height} loading="lazy" className="h-3.5 w-auto max-w-[72px]" />
              </span>
            ))}
          </div>
        </BentoItem>

      </BentoGrid>
    </Sec>
  )
}
