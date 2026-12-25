// /heritage/ and /vi/heritage/: the Di sản shop. A short hero with the four figures, then the explorer:
// every province in a sidebar and the one picked beside it, its 16 drawings and 4 seals one at a time
// (@/components/heritage/explorer). The picked province goes in the cart from there (@/lib/heritage-cart;
// the bar at the bottom goes to /heritage/pay/) and has a page of its own at /heritage/<id>/. Under it
// the three packs and what is in them (@/components/heritage/packs). Data: @/content/heritage.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { Explorer } from "@/components/heritage/explorer"
import { Packs } from "@/components/heritage/packs"
import { PILL } from "@/components/heritage/province"
import { CartBar } from "@/components/site/heritage-cart"
import { SiteLink } from "@/components/site/site-link"
import { EDITIONS, ICON_COUNT, SEAL_COUNT, fromPrice, personalTier, vnd } from "@/content/heritage"
import { useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/heritage/")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "heritage/",
      title: t(`Heritage: hand-drawn icons of ${EDITIONS.length} Vietnamese provinces · vnlogos`, `Bộ icon Di sản vẽ tay của ${EDITIONS.length} tỉnh, thành · vnlogos`),
      description: t(`Full-colour illustrated icons and seals of ${EDITIONS.length} Vietnamese provinces, drawn by hand: ${ICON_COUNT} icons, ${SEAL_COUNT} seals, SVG and transparent PNG. See every drawing, then buy one province or the whole set for commercial work.`, `Icon minh hoạ màu và con dấu của ${EDITIONS.length} tỉnh, thành Việt Nam, vẽ tay: ${ICON_COUNT} icon, ${SEAL_COUNT} con dấu, SVG và PNG nền trong suốt. Xem đủ từng bộ rồi mua một tỉnh từ ${vnd(fromPrice)}, hoặc cả bộ cho dự án thương mại.`),
    })
  },
  component: Shop,
})

function Shop() {
  const t = useT()
  const personal = personalTier?.price ?? fromPrice
  return (
    <main id="main" className="frame mx-auto max-w-frame px-4 pb-18 max-[359px]:px-3 sm:px-6 2xl:px-12">
      <section aria-labelledby="h-ds" className="flex flex-wrap items-end gap-x-11 gap-y-7 pt-8 sm:pt-13">
        <div className="min-w-0 flex-[1.5_1_480px]">
          <p className="ds-rise text-[13.5px] leading-5 font-semibold text-muted-foreground">{t("Heritage · drawn by hand", "Di sản · vẽ tay")}</p>
          <h1 id="h-ds" className="ds-rise mt-1.5 max-w-[17em] text-[clamp(34px,4.2vw,46px)] leading-[1.08] font-bold tracking-[-1.4px] text-balance">
            {t(`The places, food and festivals of ${EDITIONS.length} provinces, in full colour`, `Danh thắng, món ăn, lễ hội của ${EDITIONS.length} tỉnh, thành, vẽ màu`)}
          </h1>
          <p className="ds-rise mt-4 max-w-[62ch] text-[17px] leading-7 text-pretty text-muted-foreground">
            {t(
              <>Each province is a pack of 16 illustrated icons and 4 seals, each drawn from dated, sourced photographs. Open a province to see every drawing, then buy it on its own or take them all. The free <SiteLink to="icons/" className="text-foreground underline underline-offset-3">line icons</SiteLink> are line versions of the same drawings.</>,
              <>Mỗi tỉnh là một bộ 16 icon minh hoạ và 4 con dấu, vẽ theo ảnh chụp có nguồn, có ngày. Mở từng tỉnh để xem đủ các hình, rồi mua riêng tỉnh đó hoặc lấy cả bộ. Bộ <SiteLink to="icons/" className="text-foreground underline underline-offset-3">line icon</SiteLink> miễn phí là bản nét của chính các hình này.</>,
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#provinces" className="ds-press inline-flex h-11 items-center rounded-full bg-primary px-[18px] text-[14.5px] font-semibold text-primary-foreground outline-none transition-colors hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50">
              {t("Pick a province", "Chọn tỉnh")}
            </a>
            <a href="#packs" className={PILL}>{t("Compare the packs", "So sánh các gói")}</a>
            <SiteLink to="tet/" className={PILL}>
              {t("New: Tết Đinh Mùi 2027", "Mới: bộ Tết Đinh Mùi 2027")} <ArrowRightIcon className="size-4" aria-hidden="true" />
            </SiteLink>
          </div>
        </div>
        <dl className="tray grid min-w-0 flex-[1_1_320px] grid-cols-2 gap-1.5 p-1.5">
          {([
            [String(EDITIONS.length), t("provinces", "tỉnh, thành")],
            [String(ICON_COUNT), t("illustrated icons", "icon minh hoạ")],
            [String(SEAL_COUNT), t("seals", "con dấu")],
            [vnd(personal), t("per province", "mỗi tỉnh")],
          ] as [string, string][]).map(([k, v]) => (
            <div key={v} className="tray-card flex flex-col px-5 pt-4 pb-[15px]">
              <dt className="order-2 mt-0.5 text-[13.5px] leading-[19px] text-muted-foreground">{v}</dt>
              <dd className="text-[clamp(24px,7vw,30px)] leading-[34px] font-bold tracking-[-.8px] tabular-nums">{k}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Explorer />
      <Packs />
      <CartBar />
    </main>
  )
}
