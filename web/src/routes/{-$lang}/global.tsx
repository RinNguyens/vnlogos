// /global/ and /vi/global/: International brands, the everyday foreign names people in Vietnam see
// (Nike, BMW, OPPO, Coca-Cola…): every brand with `global: true` in data/brands.json, in groups of
// their categories, with a search and a chip per group. Each tile opens its /logo/<id>/ page, like
// any other brand. The category pages list the same brands after the Vietnamese ones.
import { useMemo, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, SearchIcon } from "lucide-react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { FRAME } from "@/components/logo/parts"
import { LogoCard, LogoGrid } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REPO, SITE, brands, catHref, catName, fold, globalBrands, site, type Brand } from "@/lib/data"
import { href, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, seo } from "@/lib/seo"

const PATH = "global/"

/**
 * The page's groups, each one or more brand categories; the first category is the one its "more"
 * link opens. A global brand in a category no group names gets a group of that category.
 */
const GROUPS: { id: string; cats: string[]; en: string; vi: string }[] = [
  { id: "fashion", cats: ["Fashion", "Jewelry", "Eyewear"], en: "Fashion & sport", vi: "Thời trang & thể thao" },
  { id: "food", cats: ["Food & drinks", "Consumer goods"], en: "Food & drinks", vi: "Đồ uống & thực phẩm" },
  { id: "cars", cats: ["Cars & motorbikes"], en: "Cars & motorbikes", vi: "Ô tô & xe máy" },
  { id: "electronics", cats: ["Electronics & appliances", "Computers", "Telecom"], en: "Phones & electronics", vi: "Điện thoại & điện tử" },
  { id: "travel", cats: ["Fuel & travel"], en: "Airlines, travel & hotels", vi: "Hàng không, du lịch & khách sạn" },
  { id: "entertainment", cats: ["Entertainment"], en: "Streaming & games", vi: "Phim, nhạc & game" },
  { id: "shopping", cats: ["E-commerce", "Supermarkets", "Furniture", "Pharmacy & beauty"], en: "Shopping", vi: "Mua sắm" },
  { id: "chat", cats: ["Social & ads"], en: "Chat & dating", vi: "Nhắn tin & hẹn hò" },
]

type Group = { id: string; cat: string; label: Record<Lang, string>; list: Brand[]; local: number }

const groups: Group[] = (() => {
  const out: Group[] = GROUPS.map((g) => ({
    id: g.id, cat: g.cats[0], label: { en: g.en, vi: g.vi },
    list: globalBrands.filter((b) => g.cats.includes(b.category)), local: 0,
  }))
  for (const b of globalBrands) {
    if (GROUPS.some((g) => g.cats.includes(b.category))) continue
    let g = out.find((x) => x.cat === b.category && !GROUPS.some((y) => y.id === x.id))
    if (!g) out.push((g = { id: b.category, cat: b.category, label: { en: catName("en", b.category), vi: catName("vi", b.category) }, list: [], local: 0 }))
    g.list.push(b)
  }
  for (const g of out) g.local = brands.filter((b) => !b.global && b.category === g.cat).length
  return out.filter((g) => g.list.length)
})()
const hay = new Map(globalBrands.map((b) => [b.id, fold([b.id, b.name, ...b.aliases, catName("en", b.category), catName("vi", b.category)].join(" "))]))
const N = globalBrands.length
const withSvg = globalBrands.filter((b) => site.svg[`brands/${b.id}`]).length
const examples = ["nike", "bmw", "oppo", "coca-cola", "adidas", "tesla"].filter((id) => globalBrands.some((b) => b.id === id))

function words(lang: Lang) {
  const t = tFor(lang)
  return {
    title: t(`International brand logos: ${N} brands seen in Vietnam (SVG, PNG) · vnlogos`, `Logo thương hiệu quốc tế: ${N} thương hiệu người Việt hay gặp (SVG, PNG) · vnlogos`),
    h1: t("International brands Vietnam sees every day", "Thương hiệu quốc tế người Việt gặp mỗi ngày"),
    desc: t(
      `Nike shoes, a BMW, an OPPO phone, a can of Coca-Cola, a flight on AirAsia, a room on Agoda. ${N} international brands, each a square tile on the brand's main colour, as SVG and PNG, ready for React, Vue, Svelte, Python and the CLI like the Vietnamese logos.`,
      `Giày Nike, xe BMW, điện thoại OPPO, lon Coca-Cola, chuyến bay AirAsia, phòng đặt trên Agoda. ${N} thương hiệu quốc tế, mỗi logo là một ô vuông trên màu chính của thương hiệu, tải được SVG và PNG, dùng được trong React, Vue, Svelte, Python và CLI như các logo Việt Nam.`),
  }
}

export const Route = createFileRoute("/{-$lang}/global")({
  head: ({ params }) => {
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    const t = tFor(lang), w = words(lang), pre = lang === "vi" ? "vi/" : ""
    const page = `${SITE}${pre}${PATH}`
    return seo({
      lang, path: PATH, title: w.title, description: w.desc,
      ld: {
        "@graph": [
          {
            "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
            isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
            mainEntity: {
              "@type": "ItemList", numberOfItems: N,
              itemListElement: globalBrands.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, url: `${SITE}${pre}logo/${b.id}/` })),
            },
          },
          breadcrumbLd(lang, [[t("International brands", "Thương hiệu quốc tế"), PATH]]),
        ],
      },
    })
  },
  component: GlobalPage,
})

function GlobalPage() {
  const t = useT()
  const lang = useLang()
  const w = words(lang)
  const [q, setQ] = useState("")
  const [group, setGroup] = useState("all")

  const shown = useMemo(() => {
    const terms = fold(q).trim().split(/\s+/).filter(Boolean)
    return groups
      .filter((g) => group === "all" || g.id === group)
      .map((g) => ({ ...g, list: g.list.filter((b) => terms.every((x) => hay.get(b.id)!.includes(x))) }))
      .filter((g) => g.list.length)
  }, [q, group])
  const hits = shown.reduce((n, g) => n + g.list.length, 0)
  const ask = q.trim()

  const chips: [string, string, number][] = [["all", t("All", "Tất cả"), N], ...groups.map((g): [string, string, number] => [g.id, g.label[lang], g.list.length])]
  const stat = "bg-background px-4 py-3.5"

  return (
    <main id="main" className={FRAME}>
      <div className="px-4 pt-8 pb-8 sm:px-8">
        <Breadcrumb aria-label={t("Breadcrumb", "Đường dẫn")}>
          <BreadcrumbList className="gap-2.5 text-[13px]">
            <BreadcrumbItem><BreadcrumbLink asChild><SiteLink to="#logos">{`Logo${t("s", "")}`}</SiteLink></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem><BreadcrumbPage className="font-medium">{t("International brands", "Thương hiệu quốc tế")}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
          <div className="min-w-0 flex-[1_1_520px]">
            <span className="eyebrow">{t(`New · Batch 2 · ${N} logos`, `Mới · Đợt 2 · ${N} logo`)}</span>
            <h1 className="mt-3 mb-3 max-w-[14em] text-[clamp(34px,4.4vw,50px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">{w.h1}</h1>
            <p className="max-w-[38em] text-[15.5px] text-muted-foreground">{w.desc}</p>
          </div>
          <dl className="grid min-w-0 flex-[0_1_400px] grid-cols-3 gap-px overflow-hidden rounded-xl border bg-border">
            <div className={stat}><dt className="text-[12px] text-muted-foreground">Logo{t("s", "")}</dt><dd className="mt-1 text-[26px] leading-tight font-semibold tracking-tight">{N}</dd></div>
            <div className={stat}><dt className="text-[12px] text-muted-foreground">{t("Groups", "Nhóm")}</dt><dd className="mt-1 text-[26px] leading-tight font-semibold tracking-tight">{groups.length}</dd></div>
            <div className={stat}><dt className="text-[12px] text-muted-foreground">{t("Formats", "Định dạng")}</dt><dd className="mt-1 text-[15px] leading-[1.9] font-semibold">{withSvg ? "SVG · PNG" : "PNG"}</dd></div>
          </dl>
        </div>
      </div>

      <section className="border-t px-4 pt-7 pb-12 sm:px-8 md:pb-16" aria-label={t("International brands", "Thương hiệu quốc tế")}>
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <label className="contents">
            <span className="sr-only">{t("Search international brands", "Tìm thương hiệu quốc tế")}</span>
            <InputGroup className="h-[42px] min-w-0 flex-[1_1_320px] rounded-[11px] bg-panel dark:bg-panel has-[[data-slot=input-group-control]:focus-visible]:border-gold has-[[data-slot=input-group-control]:focus-visible]:ring-gold/15">
              <InputGroupAddon><SearchIcon className="size-[17px]" /></InputGroupAddon>
              <InputGroupInput
                type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setQ("") }}
                placeholder={t(`Search ${N} brands: ${examples.slice(0, 3).join(", ")}…`, `Tìm trong ${N} thương hiệu: ${examples.slice(0, 3).join(", ")}…`)}
                autoComplete="off" spellCheck={false} className="text-[14.5px]"
              />
            </InputGroup>
          </label>
          <span aria-live="polite" className="font-mono text-[12.5px] whitespace-nowrap text-muted-foreground sm:ml-auto">
            {hits === N ? t(`${N} logos`, `${N} logo`) : t(`${hits} of ${N} logos`, `${hits} / ${N} logo`)}
          </span>
        </div>
        <ToggleGroup
          type="single" spacing={1.5} value={group} onValueChange={(v) => v && setGroup(v)}
          aria-label={t("Filter by group", "Lọc theo nhóm")} className="mb-2 w-full flex-wrap"
        >
          {chips.map(([k, label, n]) => (
            <ToggleGroupItem
              key={k} value={k}
              className="h-9 rounded-full border border-input px-2.75 text-[12.5px] font-normal text-secondary-foreground hover:border-muted-foreground hover:bg-transparent active:scale-[.97] sm:h-7.5 data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background"
            >
              {label} <small className="font-mono text-[11px] opacity-65">{n}</small>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        {shown.map((g) => (
          <section key={g.id} className="mt-9" aria-labelledby={`h-${g.id}`}>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-2.5">
              <h2 id={`h-${g.id}`} className="text-[clamp(20px,2.2vw,24px)] font-semibold tracking-[-0.03em]">
                {g.label[lang]} <span className="font-mono text-[12px] font-normal text-muted-foreground">{g.list.length}</span>
              </h2>
              {g.local > 0 && (
                <SiteLink to={catHref(g.cat)} className="inline-flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground">
                  {t(`${catName(lang, g.cat)} from Vietnam: ${g.local} more`, `${catName(lang, g.cat)} Việt Nam: thêm ${g.local} logo`)}
                  <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                </SiteLink>
              )}
            </div>
            <LogoGrid className="grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
              {g.list.map((b) => <LogoCard key={b.id} entry={{ kind: "brand", e: b }} />)}
            </LogoGrid>
          </section>
        ))}
        {hits === 0 && (
          <p className="py-14 text-center text-muted-foreground">
            {t("No international brand matches that yet.", "Chưa có thương hiệu quốc tế nào khớp.")}{" "}
            <Link to={href(lang, "request/") as never} search={(ask ? { name: ask } : {}) as never} className="text-foreground underline underline-offset-3">{t("Request it", "Gửi yêu cầu")}</Link>.
          </p>
        )}

        <aside className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border bg-panel px-6 py-6 sm:px-8">
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 className="text-[19px] font-semibold tracking-[-0.02em]">{t("Missing a brand you need?", "Thiếu thương hiệu bạn cần?")}</h2>
            <p className="mt-1.5 max-w-[40em] text-[14px] text-muted-foreground">
              {t("Send the brand's name and it goes into the next batch.", "Gửi tên thương hiệu, mình xếp vào đợt gần nhất.")}
            </p>
          </div>
          <Button asChild className="h-11 px-5">
            <Link to={href(lang, "request/") as never} search={(ask && hits === 0 ? { name: ask } : {}) as never}>{t("Request a logo", "Gửi yêu cầu logo")}</Link>
          </Button>
        </aside>

        <p className="mt-6 max-w-[48em] text-[12.5px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3">
          {t(<>These names and logos are trademarks of their owners, shown to identify the brands; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
            <>Các tên và logo này là nhãn hiệu của chủ sở hữu, đăng ở đây để nhận diện thương hiệu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
        </p>
      </section>
    </main>
  )
}
