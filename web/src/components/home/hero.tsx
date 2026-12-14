// Hero: the copy and search on the left, a Đông Sơn drum face with two orbits of brand tiles on
// the right. SenUI motion: the headline rotates through the apps the logos go into (Rotating Words),
// the tagline's diacritics drop onto their letters (Accent Drop), and a field of dots lifts under
// the pointer behind it all (Dot Field).
import { useState, type FormEvent } from "react"
import { SearchIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { PmInstall } from "@/components/site/code"
import { BeNon } from "@/components/home/be-non"
import { SiteLink } from "@/components/site/site-link"
import { AccentDrop } from "@/components/sen/accent-drop"
import { DotField } from "@/components/sen/dot-field"
import { RotatingWords } from "@/components/sen/rotating-words"
import { ALL, banks, brandById, brands, dishes, type Brand } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useLang, useT } from "@/lib/i18n"

// Mặt trống đồng: a Đông Sơn drum face (14-point star, ring bands), in currentColor.
function drum() {
  const C = 300
  const P = (r: number, deg: number) => { const a = ((deg - 90) * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)].map((v) => +v.toFixed(2)) }
  const ring = (r: number, o = 0.5, w = 1) => `<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}" opacity="${o}"/>`
  let s = `<defs><radialGradient id="hm-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="currentColor" stop-opacity=".35"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>`
  s += `<circle cx="${C}" cy="${C}" r="140" fill="url(#hm-sun)"/>`
  // 14-point star with hatched wedges between the rays.
  const star: string[] = []
  for (let i = 0; i < 28; i++) star.push(P(i % 2 ? 24 : 88, i * (360 / 28)).join(","))
  s += `<polygon points="${star.join(" ")}" fill="currentColor" opacity=".92"/>`
  for (let i = 0; i < 14; i++) {
    const mid = i * (360 / 14) + 360 / 28
    for (const r of [44, 56, 68]) { const [a, b] = [P(r, mid - 4), P(r, mid + 4)]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="1.2" opacity=".55"/>` }
  }
  s += `<circle cx="${C}" cy="${C}" r="9" fill="var(--background)"/>` + ring(98, 0.6)
  // Band: lozenges.
  for (let d = 0; d < 360; d += 15) { const [x, y] = P(110, d); s += `<rect x="${(x - 3.2).toFixed(2)}" y="${(y - 3.2).toFixed(2)}" width="6.4" height="6.4" transform="rotate(${d + 45} ${x} ${y})" fill="currentColor" opacity=".55"/>` }
  s += ring(122, 0.55)
  s += ring(182, 0.4)
  // Band: comb ticks.
  for (let d = 0; d < 360; d += 3) { const [a, b] = [P(186, d), P(200, d)]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="1" opacity=".45"/>` }
  s += ring(204, 0.5)
  s += ring(262, 0.4)
  // Band: tangent circles with a dot.
  for (let d = 0; d < 360; d += 9) { const [x, y] = P(276, d); s += `<circle cx="${x}" cy="${y}" r="5.6" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"/><circle cx="${x}" cy="${y}" r="1.6" fill="currentColor" opacity=".6"/>` }
  s += ring(290, 0.45) + ring(297, 0.3)
  return s
}
const DRUM = drum()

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
    </div>
  )
}

export function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const t = useT()
  const vi = useLang() === "vi"
  const [q, setQ] = useState("")
  const submit = (e: FormEvent) => { e.preventDefault(); onSearch(q) }
  return (
    // The dot field wraps the whole hero, so the pointer lifts the dots wherever it is over it; it
    // waits for the pointer (auto off), so nothing wanders behind the copy.
    <DotField className="border-b text-border" colors={["currentColor", "#e7b14c"]} gap={24} size={1.4} radius={170} auto={false}>
      <section aria-labelledby="hero-title" className="hm-hero text-foreground relative grid items-center gap-6 overflow-hidden px-4 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-10 md:min-h-[640px] md:grid-cols-2 md:pt-14 md:pr-10 md:pb-12 md:pl-14">
        <div className="hm-enter relative z-[1] min-w-0">
          <Badge variant="outline" className="h-auto gap-2 border-input bg-panel py-1.5 pr-3 pl-2.5 font-mono text-xs font-medium text-muted-foreground">
            <i className="hm-star size-2 bg-vermilion" aria-hidden="true" />
            {t(`Made in Vietnam · ${ALL} Vietnamese logos & icons · MIT`, `Làm tại Việt Nam · ${ALL} logo & icon Việt · MIT`)}
          </Badge>
          <h1 id="hero-title" className="mt-5.5 mb-2.5 text-[36px] leading-[1.02] font-bold tracking-[-0.04em] text-balance sm:text-[clamp(38px,4.9vw,62px)]">
            {t("Vietnamese logos and icons, ready for ", "Logo và icon Việt Nam, sẵn sàng cho ")}
            <br />
            <RotatingWords className="text-gold" interval={2600}
              words={vi ? ["app của bạn", "app ngân hàng", "ví điện tử", "app đồ ăn", "web du lịch"] : ["your app", "a bank app", "a wallet", "a food app", "a travel site"]} />
          </h1>
          <p className="mb-4.5 text-[clamp(18px,1.8vw,22px)] tracking-[-0.01em] text-gold italic">
            <AccentDrop loop={false} stagger={90} accent="var(--vermilion)" text={t("Brands, phở and bánh mì, cà phê, banks and places", "Thương hiệu, quán ăn, cà phê, ngân hàng, địa danh")} />
          </p>
          <p className="mb-6.5 max-w-[32em] text-[15.5px] text-pretty text-muted-foreground">
            {t(`${brands.length} brands, from street stalls and cafés to shops, airlines and apps, plus ${banks.length} banks, ${dishes.length} hand-drawn dishes and ${lines.length} line icons of places across the country. Download a file or add a React component with one command.`,
              `${brands.length} thương hiệu, từ xe đồ ăn đường phố, quán cà phê đến cửa hàng, hãng bay và ứng dụng, cùng ${banks.length} ngân hàng, ${dishes.length} món ăn vẽ tay và ${lines.length} line icon địa danh khắp cả nước. Tải file về hoặc thêm component React bằng một lệnh.`)}
          </p>
          <form role="search" action="#logos" id="hero-find" onSubmit={submit} className="w-full max-w-[460px]">
            <label className="sr-only" htmlFor="hero-q">{t("Search logos", "Tìm logo")}</label>
            <InputGroup className="h-12 rounded-[11px] bg-panel pr-1 dark:bg-panel has-[[data-slot=input-group-control]:focus-visible]:border-gold has-[[data-slot=input-group-control]:focus-visible]:ring-gold/15">
              <InputGroupAddon><SearchIcon className="size-[17px]" /></InputGroupAddon>
              <InputGroupInput
                id="hero-q" type="search" value={q} onChange={(e) => setQ(e.target.value)}
                placeholder={t("highlands, phở, áo dài…", "highlands, phở, áo dài…")} autoComplete="off" spellCheck={false} className="text-[14.5px]"
              />
              <Button type="submit" className="h-9 rounded-lg bg-vermilion-deep px-3.5 text-[13.5px] font-semibold text-white hover:bg-vermilion-deep hover:brightness-110">{t("Search", "Tìm")}</Button>
            </InputGroup>
          </form>
          <div className="mt-20 flex w-full max-w-[460px] flex-col gap-2">
            <span className="eyebrow self-start" id="install-label">{t("Install vnlogos", "Cài vnlogos")}</span>
            <BeNon step="install-label"><div role="group" aria-labelledby="install-label"><PmInstall className="rounded-[14px]" /></div></BeNon>
          </div>
        </div>
        <div className="hm-drum relative aspect-square w-full max-w-[420px] justify-self-center text-gold md:max-w-[560px]" aria-hidden="true">
          <svg className="hm-drum-svg" viewBox="0 0 600 600" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: DRUM }} />
          <Orbit list={INNER} r={150} />
          <Orbit list={OUTER.slice(0, 12)} r={233} outer />
        </div>
      </section>
    </DotField>
  )
}
