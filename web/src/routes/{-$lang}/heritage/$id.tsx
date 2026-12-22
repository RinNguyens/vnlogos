// /heritage/<id>/: one Di sản province. Every drawing with where it is and one fact, the four seals,
// a buy box (this province, or every province), its free line icons, and the other provinces of
// the same area. Data: @/content/heritage, the places, facts and seal lines from
// @/content/heritage-detail; previews from /art/pro/<id>/.
import type { ReactNode } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { AddButton, CartBar } from "@/components/site/heritage-cart"
import { DrumFace } from "@/components/site/heritage-motion"
import { count, useCart } from "@/lib/heritage-cart"
import {
  EDITIONS, allTiers, batchName, USD, areaName, editionById, iconSrc, payPath, personalTier,
  sealSrc, tierName, tierUse, vnd, type Edition,
} from "@/content/heritage"
import { detailById, type EditionDetail } from "@/content/heritage-detail"
import { maskVar } from "@/lib/data"
import { lines } from "@/lib/lines"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

function descOf(lang: Lang, e: Edition) {
  const some = e.icons.slice(0, 4).map((i) => i.name).join(", ")
  return tFor(lang)(
    `${e.icons.length} hand-drawn illustrated icons and ${e.seals.length} seals of ${e.short}, Vietnam: ${some} and more. SVG and transparent PNG, with React components. See every drawing, then buy the pack.`,
    `${e.icons.length} icon minh hoạ vẽ tay và ${e.seals.length} con dấu của ${e.short}: ${some} và nhiều hình khác. SVG, PNG nền trong suốt, kèm component React. Xem đủ các hình rồi mua bộ.`,
  )
}

export const Route = createFileRoute("/{-$lang}/heritage/$id")({
  loader: ({ params }) => {
    if (!editionById.has(params.id)) throw notFound()
  },
  head: ({ params }) => {
    const lang: Lang = toLang(params.lang)
    const e = editionById.get(params.id)
    if (!e) return {}
    return seo({
      lang, path: `heritage/${e.id}/`, description: descOf(lang, e),
      title: tFor(lang)(`${e.short} illustrated icons and seals · Heritage · vnlogos`, `Bộ icon minh hoạ ${e.short} · Di sản · vnlogos`),
      ld: breadcrumbLd(lang, [[tFor(lang)("Heritage", "Di sản"), "heritage/"], [e.short, `heritage/${e.id}/`]]),
    })
  },
  component: () => {
    const { id } = Route.useParams()
    return <Province key={id} e={detailById.get(id)!} />
  },
})

function Section({ id, eyebrow, title, children, className }: { id: string; eyebrow: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className={cn("scroll-mt-20 border-t px-5 py-14 sm:px-8 lg:px-12", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={`h-${id}`} className="mt-3 max-w-[22em] text-[clamp(22px,2.6vw,28px)] leading-tight font-semibold tracking-tight text-balance">{title}</h2>
      {children}
    </section>
  )
}

function Province({ e }: { e: EditionDetail }) {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const at = EDITIONS.indexOf(e)
  const prev = at > 0 ? EDITIONS[at - 1] : undefined
  const next = at < EDITIONS.length - 1 ? EDITIONS[at + 1] : undefined
  const near = EDITIONS.filter((x) => x.area === e.area && x.id !== e.id)
  const free = lines.filter((l) => l.province === e.id)
  const bigger = allTiers
  const inCart = count(useCart())

  return (
    <main id="main" className="frame mx-auto max-w-frame border-x">
      <nav aria-label={t("Breadcrumb", "Đường dẫn")} className="px-5 pt-6 font-mono text-[12px] text-muted-foreground sm:px-8 lg:px-12">
        <SiteLink to="heritage/" className="hover:text-foreground">{t("Heritage", "Di sản")}</SiteLink>
        <span className="mx-2 opacity-50">/</span>
        <SiteLink to="heritage/#provinces" className="hover:text-foreground">{areaName(lang, e.area)}</SiteLink>
        <span className="mx-2 opacity-50">/</span>
        <span aria-current="page" lang="vi" className="text-foreground">{e.short}</span>
      </nav>

      <section aria-labelledby="h-prov" className="relative isolate grid gap-10 overflow-clip px-5 pt-8 pb-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-12">
        <DrumFace size={760} pulse={inCart} className="-top-[260px] -left-[300px]" />
        <div>
          <span className="eyebrow ds-rise">{batchName(lang, e)} · {areaName(lang, e.area)} · v{e.version}</span>
          <h1 id="h-prov" lang="vi" className="ds-rise mt-3 text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">{e.name}</h1>
          <p lang="vi" className="mt-4 max-w-[40em] text-[16px] leading-relaxed text-pretty text-muted-foreground">{e.lead}</p>
          <ul className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {e.icons.map((i, k) => (
              <li key={i.id} className="ds-rise" style={{ "--i": k } as React.CSSProperties}>
                <a href={`#${i.id}`} title={i.name} className="block rounded-xl transition-transform hover:-translate-y-0.5">
                  <img src={iconSrc(e, i.id)} alt="" width={320} height={320} className="aspect-square w-full rounded-xl" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-xs text-muted-foreground">{t("Previews carry a watermark; the files you buy do not.", "Ảnh xem trước có đóng dấu; file mua về thì không.")}</p>
        </div>

        {/* The buy box: this province, or every province. Stays in view while scrolling on wide screens. */}
        <aside aria-label={t("Buy", "Mua")} className="ds-ring self-start rounded-2xl border bg-card p-5 lg:sticky lg:top-20">
          <span className="text-[13px] text-muted-foreground">{personalTier ? tierName(lang, personalTier) : ""} · <span lang="vi">{e.short}</span></span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-[30px] leading-none font-bold tracking-tight">{vnd(personalTier?.price ?? 0)}</span>
            {!vi && personalTier && USD[personalTier.id] && <span className="font-mono text-[12px] text-muted-foreground">US${USD[personalTier.id]}</span>}
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{personalTier ? tierUse(lang, personalTier) : ""}</p>
          <ul className="mt-4 grid gap-1.5 text-[13.5px]">
            {[
              t(`${e.icons.length} icons, SVG and PNG`, `${e.icons.length} icon, SVG và PNG`),
              t(`${e.seals.length} seals in 3 styles`, `${e.seals.length} con dấu, 3 kiểu`),
              t("React components", "Component React"),
            ].map((x) => <li key={x} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />{x}</li>)}
          </ul>
          <AddButton id={e.id} className="mt-5 flex h-10 w-full" />
          <p className="mt-2 text-center text-xs text-muted-foreground">{t("Bank transfer by VietQR. Download once Rin confirms it.", "Chuyển khoản VietQR, Rin xác nhận là tải được.")}</p>

          {bigger.length > 0 && (
            <div className="mt-5 border-t pt-4">
              <span className="text-[12.5px] font-medium">{t("For work, or every province", "Làm thương mại, hoặc cần mọi tỉnh")}</span>
              <ul className="mt-2 grid gap-1.5">
                {bigger.map((x) => (
                  <li key={x.id}>
                    <SiteLink to={payPath(x)} className="flex items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 text-[13px] transition-colors hover:border-gold">
                      <span>{tierName(lang, x)}</span>
                      <b className="font-semibold tabular-nums">{vnd(x.price)}</b>
                    </SiteLink>
                  </li>
                ))}
              </ul>
              <SiteLink to="heritage/#packs" className="mt-2.5 inline-block text-[12.5px] text-muted-foreground underline underline-offset-2 hover:text-foreground">
                {t("What each pack allows", "Mỗi gói dùng được vào đâu")}
              </SiteLink>
            </div>
          )}
        </aside>
      </section>

      <Section id="icons" eyebrow={t(`${e.icons.length} illustrated icons`, `${e.icons.length} icon minh hoạ`)} title={t(`Every drawing in the ${e.short} pack`, `Mọi hình trong bộ ${e.short}`)}>
        <ol className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
          {e.icons.map((i) => {
            const where = [...new Set([i.place, i.oldProvince].filter(Boolean))].join(", ")
            return (
              <li key={i.id} id={i.id} className="scroll-mt-20">
                <img src={iconSrc(e, i.id)} alt={i.name} lang="vi" width={320} height={320} loading="lazy" decoding="async" className="aspect-square w-full rounded-xl sm:rounded-2xl" />
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">{String(i.no).padStart(2, "0")}</span>
                  <h3 lang="vi" className="text-[14px] leading-snug font-semibold sm:text-[15.5px]">{i.name}</h3>
                </div>
                {where && <p lang="vi" className="mt-0.5 text-[12.5px] text-muted-foreground">{where}</p>}
                {vi && i.fact && <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground sm:text-[13px]">{i.fact}</p>}
              </li>
            )
          })}
        </ol>
      </Section>

      <Section id="seals" eyebrow={t(`${e.seals.length} seals`, `${e.seals.length} con dấu`)} title={t("Seals in Vietnamese script", "Con dấu chữ Quốc ngữ")}>
        <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {e.seals.map((s) => (
            <li key={s.id} className="text-center">
              <img src={sealSrc(e, s.id)} alt={s.name} lang="vi" width={320} height={320} loading="lazy" decoding="async" className="mx-auto aspect-square w-full max-w-[200px]" />
              <span lang="vi" className="mt-2 block text-[14px] font-medium">{s.name}</span>
              <span lang="vi" className="mt-0.5 block font-mono text-[11px] leading-snug text-muted-foreground">{s.top} · {s.bottom}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[39em] text-[14.5px] leading-relaxed text-muted-foreground">
          {t("Every seal also comes in one-colour vermilion with the letters cut out, for stamping over photos, and in ink, for print in one colour. The letters are drawn as paths, so they look the same without the font.",
            "Mỗi con dấu có thêm bản một màu son khoét chữ, để đóng lên ảnh, và bản mực, để in một màu. Chữ trên dấu đã chuyển thành nét vẽ, nên máy không có font vẫn hiện đúng.")}
        </p>
      </Section>

      {free.length > 0 && (
        <Section id="line-icons" eyebrow={t("Free · MIT", "Miễn phí · MIT")} title={t(`The ${e.short} line icons are free`, `Line icon ${e.short} thì miễn phí`)}>
          <p className="mt-4 max-w-[39em] text-[15px] leading-relaxed text-muted-foreground">
            {t("Line versions of the same drawings, 24 × 24 in currentColor, in the vnlogos npm package. Open one to copy its SVG.",
              "Bản nét của chính các hình trên, 24 × 24 bằng currentColor, có sẵn trong gói npm vnlogos. Mở từng icon để chép SVG.")}
          </p>
          <div className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))]">
            {free.map((l) => (
              <div key={l.id} className="lg-tile">
                <SiteLink to={`icons/${l.id}/`} title={l.name}>
                  <i className="mask-art" style={maskVar(`/logos/${l.logo.file}`)} aria-hidden="true" />
                  <span lang="vi">{l.name}</span>
                </SiteLink>
              </div>
            ))}
          </div>
        </Section>
      )}

      <section aria-labelledby="h-near" className="border-t px-5 py-12 sm:px-8 lg:px-12">
        <h2 id="h-near" className="text-[15px] font-semibold">{t(`More of the ${areaName(lang, e.area).toLowerCase()}`, `Các tỉnh khác ở ${e.area.toLowerCase()}`)}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {near.map((x) => (
            <SiteLink key={x.id} to={`heritage/${x.id}/`} lang={lang} className="rounded-full border bg-background px-3 py-1.5 text-[13px] transition-colors hover:border-gold">
              <span lang="vi">{x.short}</span>
            </SiteLink>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3">
          {prev ? (
            <SiteLink to={`heritage/${prev.id}/`} className="inline-flex items-center gap-2 rounded-lg border bg-background px-4 py-2.5 text-[14px] transition-colors hover:bg-muted">
              <ArrowLeftIcon className="size-4" aria-hidden="true" /><span lang="vi">{prev.short}</span>
            </SiteLink>
          ) : <span />}
          {next && (
            <SiteLink to={`heritage/${next.id}/`} className="inline-flex items-center gap-2 rounded-lg border bg-background px-4 py-2.5 text-[14px] transition-colors hover:bg-muted">
              <span lang="vi">{next.short}</span><ArrowRightIcon className="size-4" aria-hidden="true" />
            </SiteLink>
          )}
        </div>
      </section>
      <CartBar />
    </main>
  )
}
