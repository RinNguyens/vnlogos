// The picked province in the explorer of /heritage/: one tray of three cards. On top its batch, name,
// lead, price and the ways to buy; under it the 16 drawings and 4 seals as buttons (the seals in
// colour or in one-colour vermilion), and beside them the one drawing or seal picked, large, with
// where it is and one fact, and previous/next through all 20. On a narrow panel the viewer comes
// first. Previews are the watermarked ones from /art/pro/<id>/.
import { useState, type CSSProperties } from "react"
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { AddButton } from "@/components/site/heritage-cart"
import { SiteLink } from "@/components/site/site-link"
import { USD, areaName, batchName, iconSrc, personalTier, sealSrc, tierName, vnd } from "@/content/heritage"
import type { EditionDetail } from "@/content/heritage-detail"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** The soft pill beside a primary action. */
export const PILL = "inline-flex h-11 items-center gap-1.5 rounded-full bg-muted px-4 text-[14.5px] font-semibold outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
const CARD = "min-w-0 rounded-[27px] bg-card p-4 sm:p-[22px]"
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

export function Province({ e, at, setAt }: { e: EditionDetail; at: number; setAt: (at: number) => void }) {
  const t = useT()
  // Seals in one-colour vermilion instead of full colour; kept while moving between provinces.
  const [mono, setMono] = useState(false)
  const total = e.icons.length + e.seals.length
  const seal = (id: string) => sealSrc(e, mono ? `${id}-mono` : id)

  return (
    <article aria-label={e.name} className="@container min-w-0">
      {/* A key per province, so the tray and its tiles come in again each time another is picked. */}
      <div key={e.id} className="hx-in flex flex-col gap-2 rounded-[34px] bg-muted p-2">
        <Head e={e} />
        <div className="flex flex-col gap-2 @[620px]:flex-row">
          <div className={cn(CARD, "@[620px]:flex-[1.25_1_0]")}>
            <p className="mx-0.5 mb-3.5 flex justify-between gap-3 text-sm leading-5 font-semibold">
              <span id="hx-drawings">{t(`${e.icons.length} illustrated icons`, `${e.icons.length} icon minh hoạ`)}</span>
              <span className="font-medium text-muted-foreground">{t("Pick a drawing", "Bấm vào một hình")}</span>
            </p>
            <div role="group" aria-labelledby="hx-drawings" className="grid grid-cols-4 gap-2 sm:gap-3">
              {e.icons.map((i, k) => (
                <button key={i.id} type="button" title={i.name} aria-pressed={at === k} onClick={() => setAt(k)} style={delay(20 + k * 22)}
                  className="hx-in hx-tile rounded-[22%] focus-visible:ring-3 focus-visible:ring-ring/50">
                  <img src={iconSrc(e, i.id)} alt={i.name} lang="vi" width={320} height={320} loading="lazy" decoding="async" className="aspect-square w-full rounded-[22%]" />
                </button>
              ))}
            </div>
            <div className="mx-0.5 mt-6 mb-3.5 flex items-center justify-between gap-2.5 text-sm leading-5 font-semibold">
              <span id="hx-seals">{t(`${e.seals.length} seals`, `${e.seals.length} con dấu`)}</span>
              <span role="group" aria-label={t("Colour", "Màu")} className="flex rounded-full bg-muted p-[3px]">
                {([[false, t("Colour", "Màu")], [true, t("One colour", "Một màu son")]] as [boolean, string][]).map(([v, label]) => (
                  <button key={String(v)} type="button" aria-pressed={mono === v} onClick={() => setMono(v)}
                    className={cn("relative h-[30px] rounded-full px-3 text-[13px] font-semibold outline-none transition-colors after:absolute after:-inset-y-[7px] after:inset-x-0 focus-visible:ring-3 focus-visible:ring-ring/50",
                      mono === v ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground")}>
                    {label}
                  </button>
                ))}
              </span>
            </div>
            <div role="group" aria-labelledby="hx-seals" className="grid grid-cols-4 gap-2 sm:gap-3">
              {e.seals.map((s, k) => (
                <button key={s.id} type="button" title={s.name} aria-pressed={at === e.icons.length + k} onClick={() => setAt(e.icons.length + k)} style={delay(380 + k * 40)}
                  className="hx-in hx-tile hx-seal rounded-full focus-visible:ring-3 focus-visible:ring-ring/50">
                  <img src={seal(s.id)} alt={t(`Seal: ${s.name}`, `Con dấu ${s.name}`)} width={320} height={320} loading="lazy" decoding="async" className="aspect-square w-full rounded-full" />
                </button>
              ))}
            </div>
          </div>
          <Viewer e={e} at={at} sealSrcOf={seal} onStep={(by) => setAt((at + by + total) % total)} />
        </div>
      </div>
      <p className="mx-1.5 mt-4 text-[13px] leading-[19px] text-muted-foreground">{t("Previews carry a watermark; the files you buy do not.", "Ảnh xem trước có đóng dấu; file mua về thì không.")}</p>
    </article>
  )
}

/** Batch, name and lead, then the Personal price of this province and what to do next. */
function Head({ e }: { e: EditionDetail }) {
  const t = useT()
  const lang = useLang()
  return (
    <div className="flex flex-wrap items-end gap-x-8 gap-y-[18px] rounded-[27px] bg-card px-5 py-6 sm:px-7">
      <div className="min-w-0 flex-[1_1_380px]">
        <p className="text-[13.5px] leading-5 font-semibold text-muted-foreground">{batchName(lang, e)} · v{e.version} · {areaName(lang, e.area)}</p>
        <h3 lang="vi" className="mt-0.5 text-[clamp(28px,3.4vw,36px)] leading-[1.14] font-bold tracking-[-1px] text-balance">{e.name}</h3>
        <p lang="vi" className="mt-2.5 max-w-[62ch] text-[15px] leading-6 text-pretty text-muted-foreground">{e.lead}</p>
      </div>
      <div className="flex max-w-full flex-col items-start gap-2.5">
        {personalTier && (
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-[30px] leading-[34px] font-bold tracking-[-.8px] tabular-nums">{vnd(personalTier.price)}</span>
            {lang !== "vi" && USD[personalTier.id] && <span className="font-mono text-[12.5px] text-muted-foreground">US${USD[personalTier.id]}</span>}
            <span className="text-[13.5px] text-muted-foreground">{tierName(lang, personalTier)} · <span lang="vi">{e.short}</span></span>
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <AddButton id={e.id} className="h-11 rounded-full px-[18px] text-[14.5px] font-semibold" />
          <SiteLink to={`heritage/${e.id}/`} className={PILL}>{t("See all", "Xem cả bộ")} <ArrowRightIcon className="size-4" aria-hidden="true" /></SiteLink>
          <a href="#packs" className={PILL}>{t("Compare the packs", "So sánh các gói")}</a>
        </div>
      </div>
    </div>
  )
}

/** The picked drawing or seal, large on squared paper. */
function Viewer({ e, at, sealSrcOf, onStep }: { e: EditionDetail; at: number; sealSrcOf: (id: string) => string; onStep: (by: number) => void }) {
  const t = useT()
  const vi = useLang() === "vi"
  const icon = at < e.icons.length ? e.icons[at] : undefined
  const seal = e.seals[Math.max(at - e.icons.length, 0)]
  const src = icon ? iconSrc(e, icon.id) : sealSrcOf(seal.id)
  const name = icon ? icon.name : t(`Seal: ${seal.name}`, `Con dấu ${seal.name}`)
  const no = icon ? `${String(at + 1).padStart(2, "0")} / ${e.icons.length}` : `${t("Seal", "Con dấu")} ${at - e.icons.length + 1} / ${e.seals.length}`
  const where = icon ? [...new Set([icon.place, icon.oldProvince].filter(Boolean))].join(", ") : `${seal.top} · ${seal.bottom}`
  // A drawing's fact is written in Vietnamese only; a seal says what else it comes as.
  const fact = icon ? (vi ? icon.fact : "") : t(
    "Every seal also comes in one-colour vermilion with the letters cut out, for stamping over photos, and in ink, for print in one colour. The letters are drawn as paths, so they look the same without the font.",
    "Mỗi con dấu có thêm bản một màu son khoét chữ, để đóng lên ảnh, và bản mực, để in một màu. Chữ trên dấu đã chuyển thành nét vẽ, nên máy không có font vẫn hiện đúng.")
  const step = "flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[17px] bg-muted text-sm font-semibold outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"

  return (
    <div className={cn(CARD, "order-first flex flex-col @[620px]:order-none @[620px]:flex-[1_1_0]")}>
      <div className="hx-stage flex items-center justify-center rounded-[20px] p-5 sm:p-[30px]">
        {/* A key per picture: each one comes in, a seal as if stamped. */}
        <img key={src} src={src} alt="" width={320} height={320} loading="lazy" decoding="async" className={cn("aspect-square w-full max-w-[288px]", icon ? "hx-show" : "hx-stamp")} />
      </div>
      <div aria-live="polite" className="mx-0.5 flex flex-1 flex-col">
        <p className="mt-[18px] font-mono text-[12.5px] leading-[18px] text-muted-foreground tabular-nums">{no}</p>
        <h4 lang={icon ? "vi" : undefined} className="mt-1 text-2xl leading-[30px] font-bold tracking-[-.5px]">{name}</h4>
        {where && <p lang="vi" className="mt-1 text-sm leading-5 font-semibold text-muted-foreground">{where}</p>}
        <p className={cn("mt-2.5 flex-1 text-[15px] leading-6 text-pretty", fact && "min-h-18")}>{fact}</p>
      </div>
      <div className="mt-3.5 flex gap-2">
        <button type="button" onClick={() => onStep(-1)} className={step}><ChevronLeftIcon className="size-[17px]" aria-hidden="true" />{t("Previous", "Trước")}</button>
        <button type="button" onClick={() => onStep(1)} className={step}>{t("Next", "Sau")}<ChevronRightIcon className="size-[17px]" aria-hidden="true" /></button>
      </div>
    </div>
  )
}
