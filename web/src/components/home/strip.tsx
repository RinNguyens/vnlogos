// Under the hero: two marquee rails of logos, then the library in numbers.
import { useEffect, useRef } from "react"
import { SiteLink } from "@/components/site/site-link"
import { banks, brands, dishes, lines, type Bank, type Brand } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { reducedMotion } from "./section"

type Tag = { kind: "brand"; e: Brand } | { kind: "bank"; e: Bank }

function TagLink({ tag, hidden }: { tag: Tag; hidden?: boolean }) {
  const { kind, e } = tag
  return (
    <SiteLink to={`logo/${e.id}/`} className="hm-tag" tabIndex={hidden ? -1 : undefined}>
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

function Rail({ list, rev, secs }: { list: Tag[]; rev?: boolean; secs: number }) {
  return (
    <div className={cn("hm-rail", rev && "hm-rev")} style={{ "--t": `${secs}s` } as React.CSSProperties}>
      <div className="hm-rail-in">{list.map((tag) => <TagLink key={`${tag.kind}:${tag.e.id}`} tag={tag} />)}</div>
      <div className="hm-rail-in" aria-hidden="true">{list.map((tag) => <TagLink key={`${tag.kind}:${tag.e.id}`} tag={tag} hidden />)}</div>
    </div>
  )
}

export function Strip() {
  const t = useT()
  return (
    <section className="overflow-hidden pt-11 pb-10 text-center" aria-label={t("Logos in the library", "Logo trong thư viện")}>
      <p className="mb-5.5 px-4 text-[13.5px] text-muted-foreground">{t("From the phở stall and the corner café to supermarkets, airlines and banks", "Từ quán phở, quán cà phê đầu ngõ đến siêu thị, hãng bay và ngân hàng")}</p>
      <Rail list={BRAND_RAIL} secs={110} />
      <Rail list={MIX_RAIL} rev secs={120} />
    </section>
  )
}

// ---- Con số: the library in numbers.
const CATEGORIES = new Set(brands.map((b) => b.category)).size
const ALIASES = brands.reduce((n, b) => n + b.aliases.length, 0)

/** The number counts up once it scrolls into view (not under reduced motion). */
function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !to || reducedMotion() || !("IntersectionObserver" in window)) return
    let raf = 0
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / 900)
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k < 1) raf = requestAnimationFrame(step)
      }
      el.textContent = "0"
      raf = requestAnimationFrame(step)
    }), { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = String(to) }
  }, [to])
  return <dd ref={ref} data-count={to} className={className}>{to}</dd>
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
  return (
    <section className="border-t" aria-label={t("vnlogos in numbers", "vnlogos qua con số")}>
      <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4 lg:grid-cols-7">
        {stats.map(([n, label, note], i) => (
          <div key={i} className={cn("flex flex-col-reverse justify-end gap-1.5 bg-background px-4 py-5 sm:px-5.5 sm:pt-6.5 sm:pb-6", i === stats.length - 1 && "col-span-2 lg:col-span-1")}>
            <dt className="text-[13px] font-[550] text-secondary-foreground">
              <span>{label}</span>
              <small className="block font-mono text-[11px] leading-snug font-normal text-muted-foreground">{note}</small>
            </dt>
            <CountUp to={n} className={cn("text-[clamp(28px,3.2vw,40px)] leading-none font-bold tracking-[-0.04em] tabular-nums", i % 2 === 0 && "text-gold")} />
          </div>
        ))}
      </dl>
    </section>
  )
}
