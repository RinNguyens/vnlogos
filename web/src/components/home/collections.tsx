// Collections (#collections): everything past the brand logos, as one SenUI Bento Grid. Dishes
// (the round seals, north to south), line icons of places, the hand-drawn Heritage set, tech logos,
// banks for payment screens, the Agent Skills, and a way to ask for what is missing. Each tile is a
// link; the grid brings its tiles in one by one and lights the one under the pointer.
import type { ReactNode } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { BentoGrid, BentoItem } from "@/components/sen/bento-grid"
import { SealStamp } from "@/components/sen/seal-stamp"
import { EDITIONS, ICON_COUNT, coverSrc } from "@/content/heritage"
import { REGION, banks, dishes, maskVar, techCount, type Region } from "@/lib/data"
import { lineById, lines } from "@/lib/lines"
import { href, useLang, useT } from "@/lib/i18n"
import { techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"
import { Sec, SecHead } from "./section"

const LINE_IDS = ["chua-mot-cot", "ngo-mon-hue", "chua-cau-hoi-an", "cho-ben-thanh", "den-long-hoi-an", "trong-dong-ngoc-lu", "ao-dai-hue", "khue-van-cac"]
const SHOW_LINES = LINE_IDS.map((id) => lineById.get(id)).filter((l) => !!l).concat(lines).filter((l, i, a) => a.indexOf(l) === i).slice(0, 8)
// By id: the 1,008 tech logos load only when the Logos browser needs them (browse.tsx), not for this row.
const SHOW_TECH = ["react", "vue", "svelte", "python", "golang", "typescript"].map((id) => ({ id }))
const SHOW_BANKS = banks.filter((b) => b.logos.color).slice(0, 6)
const COVER = EDITIONS[0]

function Head({ eyebrow, title, text }: { eyebrow: string; title: ReactNode; text?: ReactNode }) {
  return (
    <div className="relative z-[1]">
      <span className="eyebrow mb-2">{eyebrow}</span>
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
        eyebrow={t("More than logos", "Hơn cả logo")} id="col-title"
        title={t("Dishes, places, heritage and the tools around them", "Món ăn, địa danh, di sản và những thứ đi kèm")}
        lead={t("The library goes past brand logos: drawings made for vnlogos, the logos developers reach for, and the pieces for payment screens.", "Thư viện không dừng ở logo thương hiệu: hình vẽ riêng cho vnlogos, logo công nghệ dân lập trình hay dùng, và đủ thứ cho màn hình thanh toán.")}
      />
      <BentoGrid columns={4} rowHeight={176} gap={12} color="var(--gold)" className="text-foreground">
        {/* Dishes: the seals, one row per region. */}
        <BentoItem as="a" href={href(lang, "#logos?cat=Dishes")} colSpan={2} rowSpan={2} className={tile}>
          <Head eyebrow={t("Dishes", "Món ăn")} title={t(`${dishes.length} dishes, north to south`, `${dishes.length} món ăn, từ Bắc vào Nam`)}
            text={t("Each dish as an icon on a clear ground and a round seal with its name and hometown.", "Mỗi món là một icon nền trong và một con dấu tròn ghi tên món và quê của món.")} />
          <div className="grid gap-2.5">
            {(Object.entries(REGION(lang)) as [Region, string][]).filter(([k]) => dishes.some((d) => d.region === k)).slice(0, 3).map(([k, label]) => (
              <div key={k} className="flex items-center gap-3">
                <span className="w-20 flex-none font-mono text-[11px] text-muted-foreground">{label}</span>
                <div className="flex min-w-0 gap-1.5 overflow-hidden">
                  {dishes.filter((d) => d.region === k).slice(0, 12).map((d, i) => (
                    <img key={d.id} src={`/logos/${d.logos.seal.file}`} alt="" width={44} height={44} loading="lazy" className={cn("size-11 flex-none rounded-full transition-transform duration-300 group-hover:rotate-[-8deg]", i > 6 && "max-2xl:hidden")} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BentoItem>

        {/* Line icons of places. */}
        <BentoItem as="a" href={href(lang, "icons/")} colSpan={2} className={tile}>
          <Head eyebrow={t("Line icons", "Line icon")} title={t(`${lines.length} line icons of places`, `${lines.length} line icon địa danh`)} />
          <div className="flex justify-between gap-2" aria-hidden="true">
            {SHOW_LINES.map((l, i) => (
              <span key={l.id} className={cn("mask-art size-10 flex-none text-secondary-foreground transition-colors duration-300 group-hover:text-gold", i > 5 && "max-sm:hidden")} style={{ ...maskVar(`/logos/${l.logo.file}`), transitionDelay: `${i * 40}ms` }} />
            ))}
          </div>
        </BentoItem>

        {/* Heritage: the paid, hand-drawn set. */}
        <BentoItem as="a" href={href(lang, "heritage/")} rowSpan={2} className={cn(tile, "!pb-0")}>
          <Head eyebrow={t("Heritage", "Di sản")} title={t(`${EDITIONS.length} provinces, drawn by hand`, `${EDITIONS.length} tỉnh, vẽ tay`)}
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
          <Head eyebrow={t("Tech", "Công nghệ")} title={t(`${techCount} dev logos`, `${techCount} logo công nghệ`)} />
          <div className="flex gap-2" aria-hidden="true">
            {SHOW_TECH.map((l, i) => (
              <img key={l.id} src={techUrl(l)} alt="" width={26} height={26} loading="lazy" className={cn("size-6.5 transition-transform duration-300 group-hover:-translate-y-1", i > 3 && "max-lg:hidden")} style={{ transitionDelay: `${i * 40}ms` }} />
            ))}
          </div>
        </BentoItem>

        {/* Banks, for payment screens. */}
        <BentoItem as="a" href={href(lang, "payments/")} colSpan={2} className={tile}>
          <Head eyebrow={t("Payments", "Thanh toán")} title={t(`${banks.length} banks, for VietQR and payment screens`, `${banks.length} ngân hàng, cho VietQR và màn hình thanh toán`)} />
          <div className="flex flex-wrap gap-2" aria-hidden="true">
            {SHOW_BANKS.map((b) => (
              <span key={b.id} className="grid h-8 place-items-center rounded-md bg-plate px-2.5">
                <img src={`/logos/${b.logos.color!.file}`} alt="" width={b.logos.color!.width} height={b.logos.color!.height} loading="lazy" className="h-3.5 w-auto max-w-[72px]" />
              </span>
            ))}
          </div>
        </BentoItem>

        {/* Agent Skills. */}
        <BentoItem as="a" href={href(lang, "skills/")} className={tile}>
          <Head eyebrow="Skills" title={t("Agent Skills that draw Vietnam right", "Agent Skills vẽ Việt Nam cho đúng")} />
          <code className="truncate font-mono text-[12px] text-muted-foreground">npx skills add RinNguyens/vnlogos</code>
        </BentoItem>
      </BentoGrid>
    </Sec>
  )
}
