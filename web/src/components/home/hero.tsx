// Hero: the copy and the install command on the left, the face of the Ngọc Lũ drum on the right (drum-face.ts).
// Brand tiles turn in two of its picture bands: the inner ones where the drum shows people, the
// outer ones among the flying chim Lạc. Behind it all, dots stand in rings round the drum and carry
// its beat outward (drum-field.tsx). The page opens from the drum's star outward (mở trống, in
// styles/home.css): the face is uncovered from its centre, the tiles leave the star for their bands,
// the field strikes once and the headline is inked in. SenUI motion after that: the headline rotates
// through the apps the logos go into (Rotating Words) and the tagline's diacritics drop onto their
// letters (Accent Drop). Under the hero, one rail of logos (strip.tsx).
import type { CSSProperties } from "react"
import { PmInstall } from "@/components/site/code"
import { BeNon } from "@/components/home/be-non"
import { drumFace, lac } from "@/components/home/drum-face"
import { DrumField } from "@/components/home/drum-field"
import { reducedMotion, useSeen } from "@/components/home/section"
import { Strip } from "@/components/home/strip"
import { SiteLink } from "@/components/site/site-link"
import { AccentDrop } from "@/components/sen/accent-drop"
import { RotatingWords } from "@/components/sen/rotating-words"
import { ALL, banks, brandById, brands, dishes, techCount, type Brand } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useT } from "@/lib/i18n"

// The library is Vietnamese brands, the global ones seen here, and the tech logos beside them.
const GLOBAL = brands.filter((b) => b.global).length, VN = brands.length - GLOBAL
const DRUM = drumFace()
// Twelve chim Lạc for the band of birds, one in each gap between the outer tiles.
const FLOCK = Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30 + 15})">${lac(253, 0.92)}</g>`).join("")

const pick = (ids: string[]) => ids.map((id) => brandById.get(id)).filter((b): b is Brand => !!b)
const INNER = pick(["highlands", "gs25", "grab", "phuc-long", "shopee", "banh-mi-huynh-hoa"])
const OUTER = pick(["pho-thin", "circle-k", "the-coffee-house", "vietnam-airlines", "katinat", "be", "winmart", "pizza-4ps", "cgv", "petrolimex", "mixue", "lotteria"])
if (OUTER.length < 10) for (const b of brands) if (OUTER.length < 12 && !OUTER.includes(b) && !INNER.includes(b)) OUTER.push(b)

function Orbit({ list, r, outer }: { list: Brand[]; r: number; outer?: boolean }) {
  return (
    <div className={outer ? "hm-orbit hm-o2" : "hm-orbit"}>
      {list.map((b, i) => {
        const a = (i / list.length) * 2 * Math.PI - Math.PI / 2
        const x = (50 + (r * Math.cos(a)) / 6).toFixed(2), y = (50 + (r * Math.sin(a)) / 6).toFixed(2)
        return (
          <SiteLink key={b.id} to={`logo/${b.id}/`} tabIndex={-1} className="hm-t" style={{ left: `${x}%`, top: `${y}%`, "--x": x, "--y": y, "--i": i } as CSSProperties} title={b.name}>
            <img src={`/thumbs/brands/${b.id}.png`} alt={b.name} width={52} height={52} style={{ background: b.background }} />
          </SiteLink>
        )
      })}
      {outer && <svg className="pointer-events-none absolute inset-0 size-full text-gold opacity-80" viewBox="-300 -300 600 600" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: FLOCK }} />}
    </div>
  )
}

export function Hero() {
  const t = useT()
  const [drum, live] = useSeen<HTMLDivElement>()
  return (
    // The field wraps the whole hero, so the pointer lifts the dots wherever it is over it.
    <DrumField anchor=".hm-drum" className="text-border">
      <section aria-labelledby="hero-title" className="hm-hero text-foreground relative grid items-center gap-8 overflow-hidden px-4 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-10 md:min-h-[600px] md:grid-cols-2 md:pt-12 md:pr-10 md:pb-10 md:pl-14 2xl:min-h-[720px] 2xl:px-12">
        <div className="hm-copy relative z-[1] min-w-0">
          <h1 id="hero-title" className="mb-3 text-[36px] leading-[1.02] font-bold tracking-[-0.04em] text-balance sm:text-[clamp(38px,4.9vw,62px)] 2xl:text-[80px]">
            {t("Logos from Vietnam and the world, ready for ", "Logo Việt\u00a0Nam và thế\u00a0giới, sẵn sàng cho ")}
            <br />
            <RotatingWords className="text-gold" interval={2600}
              words={t(["your app", "a bank app", "a wallet", "a food app", "a travel site", "a portfolio"], ["app của bạn", "app ngân hàng", "ví điện tử", "app đồ ăn", "web du lịch", "portfolio"])} />
          </h1>
          <p className="mb-4 text-[clamp(18px,1.8vw,22px)] tracking-[-0.01em] text-gold italic">
            <AccentDrop loop={false} stagger={90} accent="var(--vermilion)" text={t("Việt and global brands, tech, phở and bánh mì, places", "Thương hiệu Việt và quốc tế, công nghệ, món ăn, địa danh")} />
          </p>
          <p className="max-w-[32em] text-[15.5px] text-pretty text-muted-foreground">
            {t(`${VN} Vietnamese brands and ${GLOBAL} global ones, from cafés and shops to airlines and apps, plus ${banks.length} banks, ${techCount} tech logos, ${dishes.length} hand-drawn dishes and ${lines.length} line icons of places across Vietnam. Download a file or add a React component with one command.`,
              `${VN} thương hiệu Việt và ${GLOBAL} thương hiệu quốc tế, từ quán cà phê, cửa hàng đến hãng bay và ứng dụng, cùng ${banks.length} ngân hàng, ${techCount} logo công nghệ, ${dishes.length} món ăn vẽ tay và ${lines.length} line icon địa danh khắp Việt Nam. Tải file về hoặc thêm component React bằng một lệnh.`)}
          </p>
          {/* The room above the box is Bé Nón's: the kid walks its top edge and climbs the label. */}
          <div className="mt-24 flex w-full max-w-[460px] flex-col gap-2 2xl:max-w-[560px]">
            <span className="eyebrow self-start" id="install-label">{t("Install vnlogos", "Cài vnlogos")}</span>
            <BeNon step="install-label"><div role="group" aria-labelledby="install-label"><PmInstall className="rounded-[14px]" /></div></BeNon>
          </div>
          <p className="mt-3.5 flex items-center gap-2 font-mono text-xs leading-snug text-muted-foreground">
            <i className="hm-star size-2 flex-none bg-vermilion" aria-hidden="true" />
            {t(`Made in Vietnam · ${ALL + techCount} logos & icons · MIT`, `Làm tại Việt Nam · ${ALL + techCount} logo & icon · MIT`)}
          </p>
        </div>
        {/* A tap lands on the drum: the face gives a little, and the field behind carries the beat out. */}
        <div ref={drum} data-live={live ? undefined : "off"} className="hm-drum relative aspect-square w-full max-w-[420px] justify-self-center text-gold md:max-w-[560px] 2xl:max-w-[660px]" aria-hidden="true"
          onPointerDown={(e) => { if (!reducedMotion()) e.currentTarget.animate([{ scale: 1 }, { scale: 0.982 }, { scale: 1 }], { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)" }) }}>
          <svg className="hm-drum-svg" viewBox="-300 -300 600 600" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: DRUM }} />
          <Orbit list={INNER} r={153} />
          <Orbit list={OUTER.slice(0, 12)} r={253} outer />
        </div>
      </section>
      <Strip />
    </DrumField>
  )
}
