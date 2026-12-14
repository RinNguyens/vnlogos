// Under the hero: two rails of logos running opposite ways (SenUI Logo Marquee), then the library
// in numbers, which roll up digit by digit when they come into view (SenUI Number Flow).
// The rails stop under the pointer or focus, and with the Pause button (a phone has neither:
// WCAG 2.2.2); under reduced motion they stand still and the button is hidden.
import { useEffect, useRef, useState } from "react"
import { PauseIcon, PlayIcon } from "lucide-react"
import { LogoMarquee } from "@/components/sen/logo-marquee"
import { Button } from "@/components/ui/button"
import { NumberFlow } from "@/components/sen/number-flow"
import { SiteLink } from "@/components/site/site-link"
import { banks, brands, dishes, type Bank, type Brand } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { reducedMotion } from "./section"

type Tag = { kind: "brand"; e: Brand } | { kind: "bank"; e: Bank }

function TagLink({ tag }: { tag: Tag }) {
  const { kind, e } = tag
  return (
    <SiteLink to={`logo/${e.id}/`} className="hm-tag">
      {kind === "brand" ? (
        <img src={`/thumbs/brands/${e.id}.png`} alt="" width={28} height={28} loading="lazy" style={{ background: e.background }} />
      ) : (
        <span className="hm-plate">
          <img src={`/logos/${e.logos.color!.file}`} alt="" width={e.logos.color!.width} height={e.logos.color!.height} loading="lazy" />
        </span>
      )}
      {e.name}
    </SiteLink>
  )
}

// One rail of brands across every category; the other mixes banks in with more brands.
const BRAND_RAIL: Tag[] = brands.filter((_, i) => i % 4 === 0).map((e) => ({ kind: "brand", e }))
const WITH_BANKS = banks.filter((b) => b.logos.color).slice(0, 18)
const MIX_RAIL: Tag[] = brands.filter((_, i) => i % 4 === 2).flatMap((e, i): Tag[] => (WITH_BANKS[i] ? [{ kind: "brand", e }, { kind: "bank", e: WITH_BANKS[i] }] : [{ kind: "brand", e }]))

function Rail({ list, rev, label, paused }: { list: Tag[]; rev?: boolean; label: string; paused: boolean }) {
  return (
    <LogoMarquee direction={rev ? "right" : "left"} speed={1} gap={10} fade={96} dim={1} label={label} paused={paused} className="min-w-0 py-[3px]">
      {list.map((tag) => <TagLink key={`${tag.kind}:${tag.e.id}`} tag={tag} />)}
    </LogoMarquee>
  )
}

export function Strip() {
  const t = useT()
  const [paused, setPaused] = useState(false)
  return (
    <section className="overflow-hidden pt-11 pb-10 text-center" aria-label={t("Logos in the library", "Logo trong thư viện")}>
      <div className="mb-5.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4">
        <p className="text-[13.5px] text-muted-foreground">{t("From the phở stall and the corner café to supermarkets, airlines and banks", "Từ quán phở, quán cà phê đầu ngõ đến siêu thị, hãng bay và ngân hàng")}</p>
        {/* Drawn at 28px; the after: box makes the tap target 44px tall. */}
        <Button type="button" variant="ghost" size="sm" aria-controls="strip-rails" onClick={() => setPaused((p) => !p)}
          className="relative text-muted-foreground after:absolute after:-inset-x-1 after:-inset-y-2 motion-reduce:hidden">
          {paused ? <PlayIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}
          {paused ? t("Play", "Chạy tiếp") : t("Pause", "Tạm dừng")}
        </Button>
      </div>
      <div id="strip-rails" className="grid gap-2.5">
        <Rail list={BRAND_RAIL} label={t("Brands", "Thương hiệu")} paused={paused} />
        <Rail list={MIX_RAIL} rev label={t("Brands and banks", "Thương hiệu và ngân hàng")} paused={paused} />
      </div>
    </section>
  )
}

// ---- Con số: the library in numbers.
const CATEGORIES = new Set(brands.map((b) => b.category)).size
const ALIASES = brands.reduce((n, b) => n + b.aliases.length, 0)

/** The numbers stay put for the prerendered page and under reduced motion; otherwise they start at
 * 0 and roll to their value once the row is in view. */
function useRollIn<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [on, setOn] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion() || !("IntersectionObserver" in window)) return
    if (el.getBoundingClientRect().top < innerHeight * 0.85) return
    setOn(false)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, on] as const
}

export function Stats() {
  const t = useT()
  const stats: [number, string, string][] = [
    [brands.length, t("Brands", "Thương hiệu"), t("food, cafés, shops and apps", "ăn uống, cà phê, cửa hàng, ứng dụng")],
    [dishes.length, t("Dishes", "Món ăn"), t("drawn for vnlogos", "vẽ riêng cho vnlogos")],
    [lines.length, "Line icon" + t("s", ""), t("places and culture, 31 provinces", "địa danh và văn hoá, 31 tỉnh")],
    [banks.length, t("Banks", "Ngân hàng"), t("logos and wordmarks", "logo và logo chữ")],
    [CATEGORIES, t("Categories", "Nhóm"), t("kinds of shops and services", "loại cửa hàng và dịch vụ")],
    [ALIASES, t("Statement spellings", "Cách in trên sao kê"), t("aliases the matcher knows", "bí danh bộ so khớp nhận ra")],
    [0, t("Dependencies", "Thư viện phụ thuộc"), t("in the package", "trong gói")],
  ]
  const [ref, on] = useRollIn<HTMLDListElement>()
  return (
    <section className="border-t" aria-label={t("vnlogos in numbers", "vnlogos qua con số")}>
      <dl ref={ref} className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4 lg:grid-cols-7">
        {stats.map(([n, label, note], i) => (
          <div key={i} className={cn("flex flex-col-reverse justify-end gap-1.5 bg-background px-4 py-5 sm:px-5.5 sm:pt-6.5 sm:pb-6", i === stats.length - 1 && "col-span-2 lg:col-span-1")}>
            <dt className="text-[13px] font-[550] text-secondary-foreground">
              <span>{label}</span>
              <small className="block font-mono text-[11px] leading-snug font-normal text-muted-foreground">{note}</small>
            </dt>
            <dd className={cn("text-[clamp(28px,3.2vw,40px)] leading-none font-bold tracking-[-0.04em] tabular-nums", i % 2 === 0 && "text-gold")}>
              <NumberFlow value={on ? n : 0} format={{ useGrouping: false }} duration={1100 + i * 90} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
