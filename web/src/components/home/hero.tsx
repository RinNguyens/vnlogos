// Hero: the copy and search on the left, the face of the Ngọc Lũ drum on the right (drum-face.ts).
// Brand tiles turn in two of its picture bands: the inner ones where the drum shows people, the
// outer ones among the flying chim Lạc. Behind it all, dots stand in rings round the drum and carry
// its beat outward (drum-field.tsx). SenUI motion: the headline rotates through the apps the logos
// go into (Rotating Words) and the tagline's diacritics drop onto their letters (Accent Drop).
import { useState, type FormEvent } from "react"
import { SearchIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { PmInstall } from "@/components/site/code"
import { BeNon } from "@/components/home/be-non"
import { drumFace, lac } from "@/components/home/drum-face"
import { DrumField } from "@/components/home/drum-field"
import { reducedMotion } from "@/components/home/section"
import { SiteLink } from "@/components/site/site-link"
import { AccentDrop } from "@/components/sen/accent-drop"
import { RotatingWords } from "@/components/sen/rotating-words"
import { ALL, banks, brandById, brands, dishes, type Brand } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useT } from "@/lib/i18n"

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
          <SiteLink key={b.id} to={`logo/${b.id}/`} tabIndex={-1} className="hm-t" style={{ left: `${x}%`, top: `${y}%` }} title={b.name}>
            <img src={`/thumbs/brands/${b.id}.png`} alt={b.name} width={52} height={52} style={{ background: b.background }} />
          </SiteLink>
        )
      })}
      {outer && <svg className="pointer-events-none absolute inset-0 size-full text-gold opacity-80" viewBox="-300 -300 600 600" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: FLOCK }} />}
    </div>
  )
}

export function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const t = useT()
  const [q, setQ] = useState("")
  const submit = (e: FormEvent) => { e.preventDefault(); onSearch(q) }
  return (
    // The field wraps the whole hero, so the pointer lifts the dots wherever it is over it.
    <DrumField anchor=".hm-drum" className="text-border">
      <section aria-labelledby="hero-title" className="hm-hero text-foreground relative grid items-center gap-6 overflow-hidden px-4 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-10 md:min-h-[640px] md:grid-cols-2 md:pt-14 md:pr-10 md:pb-12 md:pl-14 2xl:min-h-[760px] 2xl:px-12">
        <div className="hm-enter relative z-[1] min-w-0">
          <Badge variant="outline" className="h-auto max-w-full gap-2 border-input bg-panel py-1.5 pr-3 pl-2.5 text-left font-mono text-xs leading-snug font-medium whitespace-normal text-muted-foreground">
            <i className="hm-star size-2 bg-vermilion" aria-hidden="true" />
            {t(`Made in Vietnam · ${ALL} Vietnamese logos & icons · MIT`, `Làm tại Việt Nam · ${ALL} logo & icon Việt · MIT`)}
          </Badge>
          <h1 id="hero-title" className="mt-5.5 mb-2.5 text-[36px] leading-[1.02] font-bold tracking-[-0.04em] text-balance sm:text-[clamp(38px,4.9vw,62px)] 2xl:text-[80px]">
            {t("Vietnamese logos and icons, ready for ", "Logo và icon Việt Nam, sẵn sàng cho ")}
            <br />
            <RotatingWords className="text-gold" interval={2600}
              words={t(["your app", "a bank app", "a wallet", "a food app", "a travel site"], ["app của bạn", "app ngân hàng", "ví điện tử", "app đồ ăn", "web du lịch"])} />
          </h1>
          <p className="mb-4.5 text-[clamp(18px,1.8vw,22px)] tracking-[-0.01em] text-gold italic">
            <AccentDrop loop={false} stagger={90} accent="var(--vermilion)" text={t("Brands, phở and bánh mì, cà phê, banks and places", "Thương hiệu, quán ăn, cà phê, ngân hàng, địa danh")} />
          </p>
          <p className="mb-6.5 max-w-[32em] text-[15.5px] text-pretty text-muted-foreground">
            {t(`${brands.length} brands, from street stalls and cafés to shops, airlines and apps, plus ${banks.length} banks, ${dishes.length} hand-drawn dishes and ${lines.length} line icons of places across the country. Download a file or add a React component with one command.`,
              `${brands.length} thương hiệu, từ xe đồ ăn đường phố, quán cà phê đến cửa hàng, hãng bay và ứng dụng, cùng ${banks.length} ngân hàng, ${dishes.length} món ăn vẽ tay và ${lines.length} line icon địa danh khắp cả nước. Tải file về hoặc thêm component React bằng một lệnh.`)}
          </p>
          <form role="search" action="#logos" id="hero-find" onSubmit={submit} className="w-full max-w-[460px] 2xl:max-w-[560px]">
            <label className="sr-only" htmlFor="hero-q">{t("Search logos", "Tìm logo")}</label>
            <InputGroup className="h-12 rounded-[11px] bg-panel pr-1 dark:bg-panel has-[[data-slot=input-group-control]:focus-visible]:border-gold has-[[data-slot=input-group-control]:focus-visible]:ring-gold/15">
              <InputGroupAddon><SearchIcon className="size-[17px]" /></InputGroupAddon>
              <InputGroupInput
                id="hero-q" type="search" value={q} onChange={(e) => setQ(e.target.value)}
                placeholder={t("highlands, phở, vietcombank…", "highlands, phở, vietcombank…")} autoComplete="off" spellCheck={false} className="text-[14.5px]"
              />
              <Button type="submit" className="h-9 rounded-lg bg-vermilion-deep px-3.5 text-[13.5px] font-semibold text-white hover:bg-vermilion-deep hover:brightness-110">{t("Search", "Tìm")}</Button>
            </InputGroup>
          </form>
          <div className="mt-20 flex w-full max-w-[460px] 2xl:max-w-[560px] flex-col gap-2">
            <span className="eyebrow self-start" id="install-label">{t("Install vnlogos", "Cài vnlogos")}</span>
            <BeNon step="install-label"><div role="group" aria-labelledby="install-label"><PmInstall className="rounded-[14px]" /></div></BeNon>
          </div>
        </div>
        {/* A tap lands on the drum: the face gives a little, and the field behind carries the beat out. */}
        <div className="hm-drum relative aspect-square w-full max-w-[420px] justify-self-center text-gold md:max-w-[560px] 2xl:max-w-[660px]" aria-hidden="true"
          onPointerDown={(e) => { if (!reducedMotion()) e.currentTarget.animate([{ scale: 1 }, { scale: 0.982 }, { scale: 1 }], { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)" }) }}>
          <svg className="hm-drum-svg" viewBox="-300 -300 600 600" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: DRUM }} />
          <Orbit list={INNER} r={153} />
          <Orbit list={OUTER.slice(0, 12)} r={253} outer />
        </div>
      </section>
    </DrumField>
  )
}
