// Studio pieces shared by the catalogue (/studio/) and a component's own page (/studio/<id>/):
// the left rail, the card with a live demo, and the controls built from a component's control list.
import { Component, useEffect, useRef, useState, type ReactNode } from "react"
import { useRouterState } from "@tanstack/react-router"
import { ArrowRightIcon, ArrowUpRightIcon, PlusIcon, SearchIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { METAS, useBit } from "@/components/studio/catalog"
import { CATS, type Bit, type Cat, type Ctl, type Meta, type Val, type Vals } from "@/components/studio/kit"
import { Check, Chips, Range, Swatches } from "@/components/studio/parts"
import { SideCta } from "@/components/logo/parts"
import { SiteLink } from "@/components/site/site-link"
import { DrumMark } from "@/components/site/drum"
import { SponsorLink, SponsorLogo, useSponsors } from "@/components/site/sponsor-card"
import { SPONSOR } from "@/content/sponsor"
import { EDITIONS, ICON_COUNT, SEAL_COUNT, USD, fromPrice } from "@/content/heritage"
import { REPO, fold } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useLang, useT, duo, stripLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const catName = (t: ReturnType<typeof useT>, cat: Cat) => { const [, [en, vi]] = CATS.find(([c]) => c === cat)!; return t(en, vi) }

/** Keeps one broken demo from taking the whole page down with it. */
export class DemoBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: unknown) { console.error("Studio demo failed:", error) }
  render() { return this.state.failed ? (this.props.fallback ?? null) : this.props.children }
}

/** A component in the catalogue: its demo over its name and kind. The demo is downloaded when
 *  the card first comes near the screen, and only runs while it is near. */
export function BitCard({ meta }: { meta: Meta }) {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (e.isIntersecting) setSeen(true) }, { rootMargin: "260px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const bit = useBit(meta.id, seen)
  return (
    <article className="group flex min-w-0 flex-col rounded-2xl border bg-card p-1.5 transition-colors hover:border-[color-mix(in_srgb,var(--gold)_50%,var(--border))]">
      <div ref={ref} className={cn("relative grid h-[200px] place-items-center overflow-hidden rounded-xl bg-background p-3", bit?.stage)}>
        {bit && near && <DemoBoundary><bit.Demo v={bit.defaults} small /></DemoBoundary>}
      </div>
      <SiteLink to={`studio/${meta.id}/`} className="block rounded-lg px-2.5 pt-3.5 pb-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <h2 className="text-[15px] font-semibold group-hover:text-gold">{meta.name}</h2>
        <span className="mt-1 block font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">{catName(t, meta.cat)}</span>
      </SiteLink>
    </article>
  )
}

const side = "block rounded-lg px-2.5 py-1.5 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground"

/** The left rail of every Studio page: a filter, the starting pages, then every component by kind. */
export function StudioSidebar() {
  const t = useT()
  const [q, setQ] = useState("")
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const rest = stripLang(pathname).replace(/\/?$/, "/")
  const at = (to: string) => (rest === `/${to}` ? "page" : undefined)
  const hit = (b: Meta) => !q.trim() || fold(`${b.name} ${b.id} ${b.desc[0]} ${b.desc[1]}`).includes(fold(q.trim()))
  const start: [string, string][] = [["studio/", t("Introduction", "Giới thiệu")], ["studio/installation/", t("Installation", "Cài đặt")], ["studio/tools/", t("Tools", "Công cụ")]]
  return (
    <aside className="hidden h-full w-[250px] shrink-0 overflow-y-auto overscroll-contain border-r p-4 lg:block">
      <label className="relative mb-5 block">
        <span className="sr-only">{t("Filter components", "Lọc component")}</span>
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(`Filter ${METAS.length} components…`, `Lọc ${METAS.length} component…`)} className="pl-8 text-[13px] md:text-[13px]" />
      </label>
      <nav aria-label="Studio">
        {!q.trim() && (
          <>
            <h2 className="mb-1 px-2.5 text-[13px] text-muted-foreground">{t("Get started", "Bắt đầu")}</h2>
            <ul className="mb-5">{start.map(([to, name]) => <li key={to}><SiteLink to={to} aria-current={at(to)} className={side}>{name}</SiteLink></li>)}</ul>
          </>
        )}
        {CATS.map(([cat]) => {
          const list = METAS.filter((b) => b.cat === cat && hit(b))
          if (!list.length) return null
          return (
            <div key={cat} className="mb-5">
              <h2 className="mb-1 px-2.5 text-[13px] text-muted-foreground">{catName(t, cat)}</h2>
              <ul>{list.map((b) => <li key={b.id}><SiteLink to={`studio/${b.id}/`} aria-current={at(`studio/${b.id}/`)} className={side}>{b.name}</SiteLink></li>)}</ul>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}

/** The same starting pages as a strip, for screens too narrow for the rail. */
export function StudioStrip() {
  const t = useT()
  const links: [string, string][] = [["studio/", t("Introduction", "Giới thiệu")], ["studio/installation/", t("Installation", "Cài đặt")], ["studio/tools/", t("Tools", "Công cụ")]]
  return (
    <nav aria-label="Studio" className="flex gap-1 overflow-x-auto border-b px-3 py-2 lg:hidden">
      {links.map(([to, name]) => <SiteLink key={to} to={to} className="rounded-lg px-2.5 py-1.5 text-[13px] whitespace-nowrap text-muted-foreground hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground">{name}</SiteLink>)}
    </nav>
  )
}

function Control({ c, value, fallback, onChange }: { c: Ctl; value: Val; fallback?: Val; onChange: (v: Val) => void }) {
  const t = useT()
  const label = t(c.label[0], c.label[1])
  if (c.type === "range") return <Range label={label} value={value as number} min={c.min} max={c.max} step={c.step} unit={c.unit} onChange={onChange} />
  if (c.type === "chips") return <Chips label={label} value={String(value)} options={c.options.map(([v, en, vi]) => [v, t(en, vi ?? en)])} onChange={onChange} />
  if (c.type === "check") return <Check label={label} checked={!!value} onChange={onChange} />
  if (c.type === "color") return <Swatches label={label} value={value as string} options={c.options} onChange={onChange} />
  return (
    <label className="block text-[13px]">
      <span className="mb-1 block">{label}</span>
      <Input value={value as string} placeholder={typeof fallback === "string" && fallback ? fallback : t("Type here", "Nhập nội dung")} onChange={(e) => onChange(e.target.value)} spellCheck={false} />
    </label>
  )
}

export function Controls({ bit, v, set }: { bit: Bit; v: Vals; set: (v: Vals) => void }) {
  return <>{bit.controls.map((c) => <Control key={c.k} c={c} value={v[c.k]} fallback={bit.defaults[c.k]} onChange={(x) => set({ ...v, [c.k]: x })} />)}</>
}

/** The right rail of the catalogue: a dark slip for Di sản, every free line icon and every paid
 *  drawing as a dot (province by province, the paid ones lit), then the sponsors, led by the main one. */
export function StudioRail() {
  const t = useT()
  const lang = useLang()
  const list = useSponsors()
  const main = list.at(0)
  const rest = list.slice(1)
  const open = Math.max(0, SPONSOR.card.slots - list.length)
  const price = `${SPONSOR.card.vnd.toLocaleString("vi-VN")} ₫ / ${SPONSOR.card.days} ${t("days", "ngày")}`
  return (
    <aside aria-label={t("More from vnlogos", "Thêm từ vnlogos")} className="hidden h-full w-[304px] shrink-0 flex-col gap-4 overflow-y-auto overscroll-contain border-l p-4 2xl:flex">
      <section aria-label="vnlogos Di sản" className="ds-slip rounded-[20px] p-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[15px] font-semibold"><DrumMark size={22} className="text-[#e7b14c]" /> vnlogos Di sản</span>
          <span className="font-mono text-[11px] opacity-60">{t(`from $${USD.personal}`, `từ ${fromPrice / 1000}k`)}</span>
        </div>
        <div className="mt-5 flex flex-wrap gap-[5px]" role="img" aria-label={t(`${PAID} hand-drawn Heritage pieces beside ${FREE} free line icons`, `${PAID} tranh Di sản vẽ tay bên cạnh ${FREE} line icon miễn phí`)}>
          {DOTS.map((paid, i) => <span key={i} className={cn("ds-dot", paid && "is-paid")} style={paid ? { ["--i" as string]: i } : undefined} />)}
        </div>
        <p className="mt-3 flex gap-4 font-mono text-[11px] opacity-60"><span><span className="text-[#e7b14c]">●</span> {PAID} {t("Heritage", "Di sản")}</span><span>○ {FREE} {t("free", "miễn phí")}</span></p>
        <h2 className="mt-5 text-xl leading-snug font-semibold tracking-tight text-balance">{t("Line icons stay free. Heritage is one payment.", "Line icon vẫn miễn phí. Di sản trả một lần.")}</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-pretty opacity-70">{t(`Full-colour illustrations and seals of ${EDITIONS.length} provinces, drawn by hand, in SVG and PNG.`, `Minh hoạ màu và con dấu vẽ tay của ${EDITIONS.length} tỉnh, thành, có SVG và PNG.`)}</p>
        <SiteLink to="heritage/" className="ds-go mt-5 flex h-11 items-center justify-between rounded-full pr-1.5 pl-5 text-sm font-medium">
          {t("Get vnlogos Heritage", "Mua vnlogos Di sản")}<span className="grid size-8 place-items-center rounded-full bg-[#e7b14c] text-[#16130f]"><ArrowRightIcon className="size-4" /></span>
        </SiteLink>
      </section>

      <section aria-label={t("Sponsors", "Nhà tài trợ")} className="rounded-[20px] border bg-card p-2">
        {main && (
          <SponsorLink s={main} className="group relative block overflow-hidden rounded-[14px] bg-foreground/[.045] p-4 transition-colors duration-300 hover:bg-foreground/[.08]">
            <img src={main.logo} alt="" aria-hidden="true" className="ds-spin ds-mark pointer-events-none absolute -top-12 -right-12 size-[132px] object-contain" />
            <span className="relative flex items-center gap-3">
              <SponsorLogo src={main.logo} dark={main.logoDark} className="size-11 rounded-[12px]" />
              <span className="grid min-w-0">
                <b className="truncate text-xl leading-tight font-semibold tracking-tight">{main.name}</b>
                <span className="text-[12px] text-gold">{t("Main sponsor", "Nhà tài trợ chính")}</span>
              </span>
              <ArrowUpRightIcon className="ml-auto size-4 self-start text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden="true" />
            </span>
            <span className="relative mt-3 block text-[13px] leading-relaxed text-muted-foreground">{main.tagline[duo(lang)] || main.tagline.en}</span>
          </SponsorLink>
        )}
        <div className="px-3 pt-4 pb-2">
          {(rest.length > 0 || open > 0) && (
            <div className="grid grid-cols-2 gap-2">
              {rest.map((s) => (
                <SponsorLink key={s.id} s={s} title={s.name} className="grid h-12 place-items-center rounded-xl border bg-background transition-colors hover:border-gold">
                  <SponsorLogo src={s.logo} dark={s.logoDark} className="size-8 rounded-[8px]" />
                </SponsorLink>
              ))}
              {Array.from({ length: open }, (_, n) => (
                <SiteLink key={n} to="sponsor/#card" title={price} aria-label={t(`An open sponsor place, ${price}`, `Một chỗ tài trợ còn trống, ${price}`)}
                  className={cn("group grid h-12 place-items-center rounded-xl border border-dashed border-input text-muted-foreground transition-colors duration-300 hover:border-gold hover:text-gold", (rest.length + open) % 2 === 1 && n === open - 1 && "col-span-2")}>
                  <PlusIcon className="size-4 transition-transform duration-500 group-hover:rotate-90" aria-hidden="true" />
                </SiteLink>
              ))}
            </div>
          )}
          <SiteLink to="sponsor/" className="mt-4 flex items-center justify-between text-[13px] font-medium text-gold">{t("Sponsor vnlogos", "Tài trợ vnlogos")}<ArrowRightIcon className="size-4" /></SiteLink>
          <a href={REPO} target="_blank" rel="noopener" className="mt-1.5 inline-block text-[13px] text-muted-foreground underline decoration-muted-foreground/40 underline-offset-4 hover:text-foreground">{t("Or star the project on GitHub", "Hoặc gắn sao cho dự án trên GitHub")}</a>
        </div>
      </section>

      <SideCta title={t("Missing a component?", "Thiếu component?")} text={t("Tell us the piece of Vietnam you want on a page.", "Kể cho chúng tôi mảnh Việt Nam bạn muốn đưa lên trang.")} link={t("Send a request", "Gửi yêu cầu")} to="request/" />
    </aside>
  )
}

// The library as dots, one for every three pieces so the slip stays the size of a card: free line
// icons and paid Di sản drawings and seals, province by province, the paid ones shuffled in among
// the free ones of the same place. true = paid. The label under the dots gives the real counts.
const PAID = ICON_COUNT + SEAL_COUNT
const FREE = lines.length
const DOTS: boolean[] = (() => {
  const paid = new Map(EDITIONS.map((e) => [e.id, e.icons.length + e.seals.length]))
  const free = new Map<string, number>()
  for (const l of lines) free.set(l.province, (free.get(l.province) ?? 0) + 1)
  const out: boolean[] = []
  let seed = 7
  for (const id of new Set([...free.keys(), ...paid.keys()])) {
    // A seeded shuffle, so the server and the browser draw the same pattern.
    const row = [...Array<boolean>(Math.round((free.get(id) ?? 0) / 3)).fill(false), ...Array<boolean>(Math.round((paid.get(id) ?? 0) / 3)).fill(true)]
    for (let i = row.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647
      const j = seed % (i + 1);
      [row[i], row[j]] = [row[j], row[i]]
    }
    out.push(...row)
  }
  return out
})()
