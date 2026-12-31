// /tet/ and /vi/tet/: the Tết Đinh Mùi 2027 pack. Free line icons of the same drawings, watermarked
// previews of the paid art, and the two packs. Data: extra/pro/tet.json (checkout links stay
// empty until the Polar products exist, which shows "Coming soon").
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import type { ReactNode } from "react"
import tet from "../../../../extra/pro/tet.json"
import { CARD, FOCUS, NOTE, PAGE, PILL, PILL_INK, PILL_ON_TRAY, PageTop, SectionTop, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { TIERS as PACKS, offOf, priceNow } from "@/content/heritage"
import { priceIn } from "@/content/sponsor"
import { useSale } from "@/lib/heritage-sale"
import { maskVar } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useLang, useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/tet")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "tet/",
      title: t("Tết 2027 icons and patterns · vnlogos", "Icon, hoạ tiết Tết Đinh Mùi 2027 · vnlogos"),
      description: t("Vietnamese Lunar New Year art for Tết 2027 campaigns, made with AI: 16 illustrated icons, 4 seals in Vietnamese script, 2 seamless patterns. Peach blossom, apricot blossom, bánh chưng, five-fruit trays of the north and south, the goat of the year. With 16 free Tết line icons.", "Bộ tranh Tết Việt cho chiến dịch Tết Đinh Mùi 2027, vẽ bằng AI: 16 icon minh hoạ, 4 con dấu chữ Quốc ngữ, 2 hoạ tiết nền lặp liền. Đào Bắc, mai Nam, bánh chưng, bánh tét, mâm ngũ quả hai miền, con dê năm Mùi. Kèm 16 line icon Tết miễn phí."),
    })
  },
  component: Tet,
})

type Tier = { id: string; name: string; price: number; usd: number; checkout: string }
const TIERS = tet.tiers as Tier[]
const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
const ART = "/art/pro/tet-dinh-mui"
const SET = lines.filter((l) => l.province === tet.id)

function Section({ id, eyebrow, title, lead, children }: { id: string; eyebrow: string; title: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="scroll-mt-4">
      <SectionTop id={`h-${id}`} label={eyebrow} title={title} lead={lead} />
      {children}
    </section>
  )
}

function Tet() {
  // The bundle is Di sản's Commercial, at its price of the day.
  const sale = useSale()
  const pack = PACKS.find((x) => x.id === "commercial")
  const off = pack ? offOf(pack, sale) : 0
  const bundle = pack ? priceNow(pack, sale) : { vnd: tet.bundle.price, usd: tet.bundle.usd }
  const t = useT()
  const vi = useLang() === "vi"

  const truths: [string, string][] = t([
    ["A goat, not a sheep", "The Year of the Mùi is the goat in Vietnam: horns and a beard, never a woolly sheep."],
    ["North and south", "Peach blossom and kumquat for the north, yellow apricot blossom for the south. Two five-fruit trays, as each region lays them out."],
    ["Vietnamese script", "The seals and the scholar's couplet are in Vietnamese script, written as calligraphy. No Chinese characters, no red Chinese lanterns, no firecrackers."],
    ["Drawn from photographs", "Each subject was drawn from dated photographs with sources, then checked at 48 px by people who had not seen it."],
  ], [
    ["Con dê, không phải con cừu", "Năm Mùi của Việt Nam là năm con dê: có sừng, có râu, không phải cừu lông xoăn."],
    ["Hai miền", "Đào và quất cho miền Bắc, mai vàng cho miền Nam. Hai mâm ngũ quả theo đúng cách bày của từng miền."],
    ["Chữ Quốc ngữ", "Con dấu và câu đối của ông đồ viết thư pháp chữ Quốc ngữ. Không chữ Hán, không đèn lồng đỏ, không pháo nổ."],
    ["Vẽ từ ảnh thật", "Mỗi chủ đề vẽ theo ảnh chụp có nguồn, có ngày, rồi được thử ở 48 px với người chưa từng xem."],
  ])
  const inPack: string[] = t([
    "16 illustrated icons, 160 px SVG, with a small version for 64 px and below",
    "4 seals: Xuân Đinh Mùi, An Khang, Vạn Sự Như Ý, Phúc, each in colour, vermilion and ink",
    "2 seamless background patterns (red and paper), as an SVG tile and a ready-tiled 2048 px PNG",
    "Transparent PNGs at 160, 320 and 480 px, and React components",
  ], [
    "16 icon minh hoạ SVG 160 px, kèm bản nhỏ cho cỡ 64 px trở xuống",
    "4 con dấu: Xuân Đinh Mùi, An Khang, Vạn Sự Như Ý, Phúc, mỗi dấu có bản màu, bản son và bản mực",
    "2 hoạ tiết nền lặp liền (nền son, nền giấy): ô SVG và PNG lát sẵn 2048 px",
    "PNG nền trong suốt 160, 320, 480 px và component React",
  ])
  const use: Record<string, string> = t(
    { personal: "Personal projects, blogs, greeting cards, school work: anything that sells nothing.", commercial: "Apps, websites, ads, social posts, menus, hotels and travel. The whole team in one company." },
    { personal: "Dự án cá nhân, blog, thiệp chúc Tết, bài học: mọi thứ không bán hàng.", commercial: "App, website, quảng cáo, bài đăng mạng xã hội, menu, khách sạn, du lịch. Cả nhóm trong một công ty." },
  )

  return (
    <main id="main" className={PAGE}>
      <PageTop id="h-tet" label={t("Tết Đinh Mùi 2027 · a special Heritage pack", "Tết Đinh Mùi 2027 · bộ Di sản đặc biệt")}
        title={t("Vietnamese Tết for your campaign", "Tranh Tết Việt cho chiến dịch Tết của bạn")}
        lead={t(
          "16 illustrated icons, 4 seals and 2 seamless patterns for Lunar New Year 2027, which falls on 6 February. Made for agencies, hotels, travel, restaurants and shops that want a Tết that looks Vietnamese. The drawings are made with AI.",
          "16 icon minh hoạ, 4 con dấu và 2 hoạ tiết nền cho Tết Đinh Mùi, mùng 1 Tết là 6/2/2027. Dành cho agency, khách sạn, du lịch, quán ăn, cửa hàng muốn một cái Tết trông đúng là Tết Việt. Tranh được vẽ bằng AI.",
        )}
        actions={<>
          <a href="#buy" className={PILL_INK}>
            {t("See the packs", "Xem các gói")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </a>
          <a href="#line-icons" className={PILL}>
            {t("Free Tết line icons", "Line icon Tết miễn phí")}
          </a>
        </>} />
      <div className={cn(TRAY, "mt-9")}>
        <ul className={cn(CARD, "grid grid-cols-4 gap-x-2 gap-y-4 p-4 sm:gap-x-3 sm:gap-y-5 sm:p-7 lg:grid-cols-8")}>
          {tet.icons.map((i) => (
            <li key={i.id}>
              <img src={`${ART}/${i.id}.png`} alt={i.name} lang="vi" width={320} height={320} loading="lazy" className="aspect-square w-full rounded-[14px] sm:rounded-[19px]" />
              <span lang="vi" className="mt-1.5 block text-[12px] leading-snug sm:mt-2 sm:text-[13px] text-muted-foreground">{i.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className={cn(NOTE, "mt-3.5 px-3")}>{t("Previews carry a watermark; the files you buy do not.", "Ảnh xem trước có đóng dấu; file mua về thì không.")}</p>

      <Section id="seals" eyebrow={t("Seals and patterns", "Con dấu và hoạ tiết")} title={t("Four seals in Vietnamese script", "Bốn con dấu chữ Quốc ngữ")}>
        <ul className={cn(TRAY, "grid grid-cols-2 gap-2 sm:grid-cols-4")}>
          {tet.seals.map((s) => (
            <li key={s.id} className={cn(CARD, "p-5 text-center")}>
              <img src={`${ART}/seal-${s.id}.png`} alt={s.name} lang="vi" width={320} height={320} loading="lazy" className="mx-auto aspect-square w-full max-w-[220px]" />
              <span lang="vi" className="mt-3 block text-[14.5px] font-semibold">{s.name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[68ch] px-3 text-[15px] leading-6 text-pretty text-muted-foreground">
          {t("Every seal also comes in one-colour vermilion with the letters cut out, and in ink. Two seamless patterns of peach and apricot blossom, on red and on paper, tile under banners, menus and packaging.",
            "Mỗi con dấu có thêm bản một màu son khoét chữ và bản mực. Hai hoạ tiết hoa đào, hoa mai lặp liền trên nền son và nền giấy, lót được dưới banner, menu, bao bì.")}
        </p>
      </Section>

      <Section id="why-vietnamese" eyebrow={t("Why it looks Vietnamese", "Vì sao trông đúng Tết Việt")} title={t("Tết as it is kept here, not a generic Lunar New Year", "Tết như người Việt ăn Tết, không phải Tết chung chung")}>
        <dl className={cn(TRAY, "grid gap-2 sm:grid-cols-2")}>
          {truths.map(([k, v]) => (
            <div key={k} className={cn(CARD, "p-6 sm:p-7")}>
              <dt className="text-[17px] font-bold tracking-[-.3px]">{k}</dt>
              <dd className="mt-1.5 text-[15px] leading-6 text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="line-icons" eyebrow={t("Free · MIT", "Miễn phí · MIT")} title={t("16 Tết line icons, free in the vnlogos library", "16 line icon Tết, miễn phí trong thư viện vnlogos")}
        lead={t(<>Line versions of the same drawings: 24 × 24, <code>currentColor</code>, on the Lucide grid. Use them in any project with <code>npm i vnlogos</code>, or open one to copy its SVG.</>,
            <>Bản nét của chính các hình trong bộ: 24 × 24, <code>currentColor</code>, cùng lưới Lucide. Dùng trong mọi dự án bằng <code>npm i vnlogos</code>, hoặc mở từng icon để chép SVG.</>)}>
        <div className={cn(TRAY, "grid grid-cols-2 gap-2 min-[360px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-8")}>
          {SET.map((l) => (
            <SiteLink key={l.id} to={`icons/${l.id}/`} title={l.name}
              className={cn("flex min-h-[116px] flex-col items-center gap-2.5 rounded-[27px] bg-card px-2 pt-6 pb-4 text-center transition-colors hover:bg-card/60", FOCUS)}>
              <i className="mask-art size-9 flex-none" style={maskVar(`/logos/${l.logo.file}`)} aria-hidden="true" />
              <span lang="vi" className="text-[13px] leading-snug font-semibold [overflow-wrap:anywhere]">{l.name}</span>
            </SiteLink>
          ))}
        </div>
        <p className="mt-4 max-w-[68ch] px-3 text-[15px] leading-6 text-muted-foreground">
          {t(<>Sending lì xì by bank transfer? <SiteLink to="lucky-money/" className="underline underline-offset-3">Make a lì xì card</SiteLink> with your account's QR, framed with these icons.</>,
            <>Lì xì bằng chuyển khoản? <SiteLink to="lucky-money/" className="underline underline-offset-3">Tạo thiệp lì xì</SiteLink> có mã QR tài khoản của bạn, viền bằng chính các icon này.</>)}
        </p>
      </Section>

      <Section id="buy" eyebrow={t("Buy", "Mua")} title={t("Two packs, or every province with Tết", "Hai gói, hoặc mọi tỉnh kèm bộ Tết")}>
        <ul className="mb-[26px] grid gap-x-8 gap-y-2 text-[15px] leading-6 text-muted-foreground lg:grid-cols-2">
          {inPack.map((x) => <li key={x} className="flex gap-2"><CheckIcon className="mt-1 size-4 shrink-0 text-foreground" aria-hidden="true" />{x}</li>)}
        </ul>
        <div className={cn(TRAY, "grid gap-2 md:grid-cols-3")}>
          {TIERS.map((tier) => (
            <div key={tier.id} className={cn(CARD, "flex flex-col p-6 sm:p-7", tier.id === "commercial" && "bg-primary text-primary-foreground")}>
              <span className="text-[15px] font-semibold">{t(`Tết · ${tier.id === "personal" ? "Personal" : "Commercial"}`, `Tết · ${tier.name}`)}</span>
              <span className="mt-3 text-[34px] leading-none font-bold tracking-[-1px]">{vnd(tier.price)}</span>
              {!vi && <span className="mt-1.5 text-[13px] opacity-70">${tier.usd}</span>}
              <p className={cn("mt-3 flex-1 text-[15px] leading-6", tier.id === "commercial" ? "opacity-75" : "text-muted-foreground")}>{use[tier.id]}</p>
              {tier.checkout ? (
                <a href={tier.checkout} className={cn(tier.id === "commercial" ? PILL_ON_TRAY : PILL_INK, "mt-6")}>
                  {t("Buy", "Mua")} <ArrowRightIcon className="size-4" aria-hidden="true" />
                </a>
              ) : (
                <span className={cn("mt-6 inline-flex h-11 items-center justify-center rounded-full px-4 text-[14.5px] font-semibold", tier.id === "commercial" ? "bg-primary-foreground/15" : "bg-muted text-muted-foreground")}>{t("Coming soon", "Sắp mở bán")}</span>
              )}
            </div>
          ))}
          <div className={cn(CARD, "flex flex-col p-6 sm:p-7")}>
            <span className="text-[15px] font-semibold">{t("Commercial · every province", "Thương mại · mọi vùng")}</span>
            <span className="mt-3 text-[34px] leading-none font-bold tracking-[-1px]">{vnd(bundle.vnd)}{off > 0 && <s className="ml-2 text-[15px] font-medium tracking-normal text-muted-foreground">{vnd(tet.bundle.price)}</s>}</span>
            {!vi && <span className="mt-1.5 text-[13px] opacity-70">{priceIn("en", bundle)}</span>}
            <p className="mt-3 flex-1 text-[15px] leading-6 text-muted-foreground">
              {t("The Tết pack and the illustrated icons of all 31 provinces, with every pack still to come. For printing on goods you sell, such as gift boxes, see Extended.",
                "Bộ Tết và icon minh hoạ của cả 31 tỉnh, thành, cùng mọi bộ ra sau. Muốn in lên hàng hoá để bán như hộp quà Tết, xem gói Mở rộng.")}
            </p>
            <SiteLink to="sponsor/#heritage" className={cn(PILL, "mt-6")}>
              {t("See every pack", "Xem mọi gói")} <ArrowRightIcon className="size-4" aria-hidden="true" />
            </SiteLink>
          </div>
        </div>
        <p className="mt-4 max-w-[80ch] px-3 text-[13.5px] leading-5 text-pretty text-muted-foreground">
          {t(<>Pay by card through Polar and download the zip right away. The paid art is not MIT: the zip carries its license, and each pack allows its own range of uses. The cây nêu and the Táo quân offering are customs of worship: use them with respect.</>,
            <>Trả bằng thẻ qua Polar, tải file zip ngay sau đó. Bộ tranh trả phí không theo MIT: giấy phép nằm trong file zip, mỗi gói cho một phạm vi dùng riêng. Cây nêu và lễ tiễn ông Táo là phong tục thờ cúng: hãy dùng trang trọng.</>)}
        </p>
      </Section>
    </main>
  )
}
