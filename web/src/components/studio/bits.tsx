// Studio pieces shared by the catalogue (/studio/) and a component's own page (/studio/<id>/):
// the left rail, the card with a live demo, and the controls built from a component's control list.
import { Component, useEffect, useRef, useState, type ReactNode } from "react"
import { useRouterState } from "@tanstack/react-router"
import { ArrowRightIcon, SearchIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { METAS, useBit } from "@/components/studio/catalog"
import { CATS, type Bit, type Cat, type Ctl, type Meta, type Val, type Vals } from "@/components/studio/kit"
import { Check, Chips, Range, Swatches } from "@/components/studio/parts"
import { SideCta } from "@/components/logo/parts"
import { SiteLink } from "@/components/site/site-link"
import { SponsorSide } from "@/components/site/sponsor-card"
import { fold } from "@/lib/data"
import { useT } from "@/lib/i18n"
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
        <h3 className="text-[15px] font-semibold group-hover:text-gold">{meta.name}</h3>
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
  const rest = pathname.replace(/^\/vi(?=\/|$)/, "").replace(/\/?$/, "/")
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
            <h2 className="mb-1 px-2.5 text-[13px] text-muted-foreground/70">{t("Get started", "Bắt đầu")}</h2>
            <ul className="mb-5">{start.map(([to, name]) => <li key={to}><SiteLink to={to} aria-current={at(to)} className={side}>{name}</SiteLink></li>)}</ul>
          </>
        )}
        {CATS.map(([cat]) => {
          const list = METAS.filter((b) => b.cat === cat && hit(b))
          if (!list.length) return null
          return (
            <div key={cat} className="mb-5">
              <h2 className="mb-1 px-2.5 text-[13px] text-muted-foreground/70">{catName(t, cat)}</h2>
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
  const links: [string, string][] = [["studio/", "Components"], ["studio/installation/", t("Installation", "Cài đặt")], ["studio/tools/", t("Tools", "Công cụ")]]
  return (
    <nav aria-label="Studio" className="flex gap-1 overflow-x-auto border-b px-3 py-2 lg:hidden">
      {links.map(([to, name]) => <SiteLink key={to} to={to} className="rounded-lg px-2.5 py-1.5 text-[13px] whitespace-nowrap text-muted-foreground hover:bg-accent hover:text-foreground">{name}</SiteLink>)}
    </nav>
  )
}

function Control({ c, value, onChange }: { c: Ctl; value: Val; onChange: (v: Val) => void }) {
  const t = useT()
  const label = t(c.label[0], c.label[1])
  if (c.type === "range") return <Range label={label} value={value as number} min={c.min} max={c.max} step={c.step} unit={c.unit} onChange={onChange} />
  if (c.type === "chips") return <Chips label={label} value={String(value)} options={c.options.map(([v, en, vi]) => [v, t(en, vi ?? en)])} onChange={onChange} />
  if (c.type === "check") return <Check label={label} checked={!!value} onChange={onChange} />
  if (c.type === "color") return <Swatches label={label} value={value as string} options={c.options} onChange={onChange} />
  return (
    <label className="block text-[13px]">
      <span className="mb-1 block">{label}</span>
      <Input value={value as string} onChange={(e) => onChange(e.target.value)} spellCheck={false} />
    </label>
  )
}

export function Controls({ bit, v, set }: { bit: Bit; v: Vals; set: (v: Vals) => void }) {
  return <>{bit.controls.map((c) => <Control key={c.k} c={c} value={v[c.k]} onChange={(x) => set({ ...v, [c.k]: x })} />)}</>
}

/** The right rail of the catalogue: what else vnlogos makes, and who sponsors it. */
export function StudioRail() {
  const t = useT()
  return (
    <aside aria-label={t("More from vnlogos", "Thêm từ vnlogos")} className="hidden h-full w-[304px] shrink-0 flex-col gap-4 overflow-y-auto overscroll-contain border-l p-4 2xl:flex">
      <div className="rounded-2xl border bg-[linear-gradient(160deg,color-mix(in_srgb,var(--gold)_16%,transparent),transparent_55%),var(--card)] p-5">
        <span className="eyebrow mb-3">{t("vnlogos Heritage", "vnlogos Di sản")}</span>
        <h2 className="text-[17px] leading-snug font-semibold text-balance">{t("The art these components were built to carry.", "Phần tranh mà các component này sinh ra để chở.")}</h2>
        <p className="mt-2 text-[13px] text-pretty text-muted-foreground">{t("Hand-drawn illustrations and seals of Vietnamese places, dishes and festivals, ready for a page.", "Minh hoạ và con dấu vẽ tay về địa danh, món ăn, lễ hội Việt, sẵn sàng đặt lên trang.")}</p>
        <SiteLink to="di-san/" className="mt-4 flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground hover:opacity-90">{t("See Heritage", "Xem Di sản")}<ArrowRightIcon className="size-3.5" /></SiteLink>
      </div>
      <div>
        <h2 className="mb-2 px-1 text-[15px] font-semibold">{t("Sponsors", "Nhà tài trợ")}</h2>
        <SponsorSide />
      </div>
      <SideCta title={t("Missing a component?", "Thiếu component?")} text={t("Tell us the piece of Vietnam you want on a page.", "Kể cho chúng tôi mảnh Việt Nam bạn muốn đưa lên trang.")} link={t("Send a request", "Gửi yêu cầu")} to="request/" />
    </aside>
  )
}
