// Địa danh (#places): the line icons, province by province. Pick a region, then a province, and its
// icons lay themselves out. Pick an icon and the bar under them gives the command that adds it and
// the way to its own page, its province's and the whole set (/icons/, where the Tết and instrument
// sets live too, not being provinces).
import { useState } from "react"
import { ArrowRightIcon } from "lucide-react"
import { Seg } from "@/components/logo/parts"
import { CopyButton } from "@/components/site/code"
import { Button } from "@/components/ui/button"
import { SiteLink } from "@/components/site/site-link"
import { REGION, maskVar, provinceHref, type Region } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { lines, provinces } from "@/lib/lines"
import { Sec, SecHead, rv } from "./section"

const REGIONS: Region[] = ["bac", "trung", "nam"]
const PLACES = provinces.filter((p) => p.region !== "ca-nuoc")
const short = (name: string) => name.replace(/ mới$/, "")
const START = PLACES.find((p) => p.id === "ninh-binh") ?? PLACES[0]
const iconsOf = (province: string) => lines.filter((l) => l.province === province)

export function Places() {
  const t = useT()
  const lang = useLang()
  const [region, setRegion] = useState<Region>(START.region as Region)
  const [province, setProvince] = useState(START.id)
  const [icon, setIcon] = useState(iconsOf(START.id)[0]?.id ?? "")
  const here = PLACES.find((p) => p.id === province) ?? START
  const icons = iconsOf(here.id)
  const picked = icons.find((l) => l.id === icon) ?? icons[0]
  const cmd = `npx vnlogos add ${picked.id}`
  const go = (id: string) => { setProvince(id); setIcon(iconsOf(id)[0]?.id ?? "") }
  return (
    <Sec id="places" aria-labelledby="places-title">
      <SecHead
        id="places-title"
        title={t(`${PLACES.length} provinces in line icons`, `${PLACES.length} tỉnh thành qua line icon`)}
        lead={t("Temples, bridges, markets and crafts, each drawn from a real place. Pick a province to see its set.", "Đền chùa, cây cầu, khu chợ, làng nghề, mỗi icon vẽ từ một nơi có thật. Chọn một tỉnh để xem bộ icon của tỉnh đó.")}
        action={<Seg label={t("Region", "Miền")} value={region} onChange={(r) => { setRegion(r); go(PLACES.find((p) => p.region === r)!.id) }} options={REGIONS.map((r) => [r, REGION(lang)[r]])} />}
      />
      <div className="rv flex flex-wrap gap-1.5" style={rv(1)} role="group" aria-label={t("Province", "Tỉnh thành")}>
        {PLACES.filter((p) => p.region === region).map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === here.id} onClick={() => go(p.id)}
            className="min-h-9 rounded-full border px-3.5 text-[13px] font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground aria-pressed:border-gold aria-pressed:bg-gold/10 aria-pressed:text-foreground">
            {short(p.name)}
          </button>
        ))}
      </div>
      <ul key={here.id} className="pl-in rv mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-2.5 lg:grid-cols-8" style={rv(2)} aria-label={t(`Line icons of ${short(here.name)}`, `Line icon của ${short(here.name)}`)}>
        {icons.map((l, i) => (
          <li key={l.id} style={{ animationDelay: `${i * 22}ms` }}>
            <button type="button" aria-pressed={l.id === picked.id} onClick={() => setIcon(l.id)}
              className="group flex h-full w-full flex-col items-center gap-2.5 rounded-[14px] border bg-card px-1.5 pt-4 pb-3 text-center sm:px-2 sm:pt-5 sm:pb-3.5 transition-[border-color,translate] hover:border-gold/60 aria-pressed:-translate-y-0.5 aria-pressed:border-gold motion-reduce:transition-none">
              <span className="mask-art size-9 text-foreground sm:size-11 transition-colors group-hover:text-gold group-aria-pressed:text-gold" style={maskVar(`/logos/${l.logo.file}`)} aria-hidden="true" />
              <span className="line-clamp-2 text-[11.5px] leading-snug text-muted-foreground sm:text-[12px] group-hover:text-foreground">{l.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="rv mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[14px] border bg-card px-4 py-3.5" style={rv(3)} aria-live="polite">
        <span className="mask-art size-11 flex-none text-foreground" style={maskVar(`/logos/${picked.logo.file}`)} aria-hidden="true" />
        <span className="min-w-0 flex-[1_1_220px]">
          <SiteLink to={`icons/${picked.id}/`} className="-my-1.5 block truncate py-1.5 text-[15px] font-semibold hover:underline">{picked.name}</SiteLink>
          <code className="block truncate font-mono text-[12.5px] text-muted-foreground">{cmd}</code>
        </span>
        <span className="flex flex-wrap items-center gap-2">
          <CopyButton text={cmd} label={t("Copy the command", "Chép lệnh")} track={["copy-code", picked.id]} className="size-10 border" />
          <Button asChild variant="outline" size="lg" className="h-10 px-3.5">
            <SiteLink to={provinceHref(here.id)}>{t(`All about ${short(here.name)}`, `Xem trang ${short(here.name)}`)} <ArrowRightIcon /></SiteLink>
          </Button>
          <Button asChild variant="ghost" size="lg" className="h-10 px-3.5 text-muted-foreground">
            <SiteLink to="icons/">{t(`${lines.length} line icons of places`, `${lines.length} line icon địa danh`)} <ArrowRightIcon /></SiteLink>
          </Button>
        </span>
      </div>
    </Sec>
  )
}
