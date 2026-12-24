// One ecosystem's page, a parent company and the companies and brands under it, in sections
// (data/groups.json): /group/<id>/ for a Vietnamese group, /tech/group/<id>/ for a tech company
// (Google, Microsoft…), both drawn here. Every member is a logo of the library and opens its own page;
// the logo pages link back here ("Ecosystem"). The list of every group is /groups/.
import { useCallback, useRef, useState } from "react"
import { ArrowDownIcon, ArrowUpRightIcon, DownloadIcon, GlobeIcon, LayoutGridIcon, PlusIcon } from "lucide-react"
import { AdSlot } from "@/components/site/ad-slot"
import { BackRow, glow } from "@/components/logo/detail"
import { EcosystemMap } from "@/components/logo/family"
import { FRAME } from "@/components/logo/parts"
import { LogoArt, entryGroup, entryHref, type Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { count } from "@/lib/actions"
import { REPO, SITE, catName, groupHref, groupIds, memberCount, memberHref, memberOf, parentOf, techGroups, viGroups, type Group } from "@/lib/data"
import { longDate, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { breadcrumbLd, firstFit as firstFitTitle, pageUrl, seo } from "@/lib/seo"

const memberEntry = (id: string): Entry => memberOf(id)
/** The first title that fits in 70 letters once seo() has fitted it, else the last. */
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "")

function words(lang: Lang, g: Group) {
  const t = tFor(lang), n = memberCount(g)
  const some = g.sections.flatMap((s) => s.members).slice(0, 6).map((id) => memberEntry(id).e.name).join(", ")
  // A tech company's members are its products and the companies it bought: logos as SVG, not tiles.
  if (g.tech)
    return {
      title: firstFitTitle(
        t(`${g.name} ecosystem: logos of its ${n} products and brands (SVG) · vnlogos`, `Hệ sinh thái ${g.name}: logo ${n} sản phẩm và thương hiệu (SVG) · vnlogos`),
        t(`${g.name} ecosystem: ${n} logos (SVG) · vnlogos`, `Hệ sinh thái ${g.name}: ${n} logo (SVG) · vnlogos`)),
      h1: t(`${g.name} ecosystem`, `Hệ sinh thái ${g.name}`),
      lead: t(g.english, g.description),
      desc: t(`Logos of ${g.name} and the ${n} products and brands in its ecosystem: ${some} and more. Each as SVG and PNG, free to download.`,
        `Logo ${g.name} và ${n} sản phẩm, thương hiệu trong hệ sinh thái: ${some} và nhiều tên khác. Mỗi logo có SVG và PNG, tải về miễn phí.`),
    }
  // One member: it is named, not counted ("its 1 companies and brands").
  if (n === 1)
    return {
      title: firstFitTitle(
        t(`${g.name} ecosystem: ${g.name} and ${some} logos (SVG, PNG) · vnlogos`, `Hệ sinh thái ${g.name}: logo ${g.name} và ${some} (SVG, PNG) · vnlogos`),
        t(`${g.name} and ${some} logos (SVG, PNG) · vnlogos`, `Logo ${g.name} và ${some} (SVG, PNG) · vnlogos`)),
      h1: t(`${g.name} ecosystem`, `Hệ sinh thái ${g.name}`),
      lead: t(g.english, g.description),
      desc: t(`Logos of ${g.name} and ${some}, which belongs to its ecosystem. Each as a square tile in SVG and PNG with its colours, free to download.`,
        `Logo ${g.name} và ${some}, thành viên trong hệ sinh thái của ${g.name}. Mỗi logo là tile vuông SVG và PNG kèm mã màu, tải về miễn phí.`),
    }
  return {
    title: firstFitTitle(
      t(`${g.name} ecosystem: logos of its ${n} companies and brands (SVG, PNG) · vnlogos`, `Hệ sinh thái ${g.name}: logo ${n} công ty và thương hiệu (SVG, PNG) · vnlogos`),
      t(`${g.name} ecosystem: ${n} logos (SVG, PNG) · vnlogos`, `Hệ sinh thái ${g.name}: ${n} logo (SVG, PNG) · vnlogos`)),
    h1: t(`${g.name} ecosystem`, `Hệ sinh thái ${g.name}`),
    lead: t(g.english, g.description),
    desc: t(`Logos of ${g.name} and the ${n} companies and brands in its ecosystem: ${some} and more. Each as a square tile in SVG and PNG with its colours, free to download.`,
      `Logo ${g.name} và ${n} công ty, thương hiệu trong hệ sinh thái: ${some} và nhiều tên khác. Mỗi logo là tile vuông SVG và PNG kèm mã màu, tải về miễn phí.`),
  }
}

/** The page's head: its title, description and structured data. */
export function groupHead(lang: Lang, g: Group) {
  const t = tFor(lang), w = words(lang, g), path = groupHref(g), page = pageUrl(lang, path)
  const parent = parentOf(g)
  return seo({
    lang, path, title: w.title, description: w.desc,
    ld: {
      "@graph": [
        {
          "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
          about: { "@type": "Organization", name: parent.name, ...(parent.website ? { url: parent.website } : {}) },
          mainEntity: {
            "@type": "ItemList", numberOfItems: memberCount(g),
            itemListElement: groupIds(g).slice(1).map((id, i) => ({ "@type": "ListItem", position: i + 1, name: memberEntry(id).e.name, url: pageUrl(lang, memberHref(id)) })),
          },
        },
        breadcrumbLd(lang, [[t("Ecosystems", "Hệ sinh thái"), g.tech ? "groups/#tech" : "groups/"], [g.name, path]]),
      ],
    },
  })
}

/** One logo of the set: the tile large on its own square, the name, what it is and its colour. */
function SetTile({ entry, i }: { entry: Entry; i: number }) {
  const lang = useLang()
  const b = glow(entry)
  return (
    <SiteLink to={entryHref(entry)} className="group/tile flex min-w-0 flex-col gap-2.5 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      style={{ "--b": b, "--i": i } as React.CSSProperties}>
      <span className="lgx-pop relative grid aspect-square place-items-center overflow-hidden rounded-2xl border bg-card transition-[transform,border-color,box-shadow] duration-300 group-hover/tile:-translate-y-1 group-hover/tile:border-[color-mix(in_srgb,var(--b)_45%,var(--border))] group-hover/tile:shadow-[0_18px_34px_-20px_var(--b)]">
        <span className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_45%,color-mix(in_srgb,var(--b)_22%,transparent),transparent_75%)] opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100" aria-hidden="true" />
        <LogoArt entry={entry} className="relative !size-[52%] !rounded-[24%] transition-transform duration-400 group-hover/tile:scale-[1.06] [&.lc-plate]:!h-[42%] [&.lc-plate]:!w-[74%] [&.lc-plate]:!rounded-[16%] [&.lc-plate]:!px-[9%] [&.lc-plate]:shadow-[0_0_0_1px_rgb(0_0_0/.06),0_12px_26px_-16px_rgb(0_0_0/.5)] [&.lc-plate_img]:!max-h-[60%]" />
      </span>
      <span className="flex items-start justify-between gap-2 px-0.5">
        <span className="min-w-0">
          <span className="block truncate text-[13.5px] font-medium">{entry.e.name}</span>
          <span className="block truncate text-[11.5px] text-muted-foreground">{catName(lang, entryGroup(entry))}</span>
        </span>
        <i className="mt-1.5 size-2 flex-none rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/.12)]" style={{ background: b }} aria-hidden="true" />
      </span>
    </SiteLink>
  )
}

const chip = "inline-flex h-9 items-center gap-2 rounded-full border bg-background/60 px-3.5 text-[13px] font-medium backdrop-blur transition-colors outline-none hover:border-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-3.5"
const link = "inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground [&_svg]:size-3.5"

export function GroupPage({ g }: { g: Group }) {
  const t = useT()
  const lang = useLang()
  const w = words(lang, g)
  const parent = parentOf(g)
  const n = memberCount(g)
  const accent = parent.accent
  const [part, setPart] = useState<number | null>(null)
  const png = useRef<(() => Promise<Blob | null>) | null>(null)
  const onReady = useCallback((f: () => Promise<Blob | null>) => { png.current = f }, [])
  const save = async () => {
    const blob = await png.current?.()
    if (!blob) return
    const a = document.createElement("a")
    a.href = URL.createObjectURL(blob); a.download = `${g.id}-ecosystem.png`; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    count("download", `group:${g.id}`)
  }
  // The first logo of each business, up to four, stand for the family at the top.
  const flagships = g.sections.map((s) => s.members[0]).slice(0, 4).map(memberEntry)
  const shown = g.sections.map((s, i) => ({ s, i })).filter(({ i }) => part === null || part === i)
  const short = g.name.replace(/ Group$/, "")
  // The other groups of its kind: Vietnamese groups beside Vietnamese ones, tech companies beside tech companies.
  const others = (g.tech ? techGroups : viGroups).filter((x) => x.id !== g.id)

  return (
    <main id="main" className={FRAME} style={{ "--b": accent } as React.CSSProperties}>
      <div className="px-4 pt-6 pb-4 sm:px-8 2xl:px-12"><BackRow links={g.tech ? [[t("Tech", "Công nghệ"), "logos/tech/"], [t("Ecosystems", "Hệ sinh thái"), "groups/#tech"]] : [[t("Ecosystems", "Hệ sinh thái"), "groups/"]]} /></div>

      {/* The family at a glance: what it is, how big, and its best-known logos. */}
      <section className="px-4 sm:px-8 2xl:px-12" aria-labelledby="h-family">
        <div className="lgx-rise relative overflow-hidden rounded-3xl border bg-card">
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_90%_at_0%_0%,color-mix(in_srgb,var(--b)_20%,transparent),transparent_70%),radial-gradient(45%_80%_at_100%_100%,color-mix(in_srgb,var(--gold)_14%,transparent),transparent_70%)]" aria-hidden="true" />
          <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,430px)] lg:items-center">
            <div className="min-w-0">
              <span className="inline-flex h-7 items-center gap-2 rounded-full border bg-background/60 px-3 font-mono text-[10.5px] tracking-[.1em] text-muted-foreground uppercase backdrop-blur">
                <i className="size-1.5 rounded-full" style={{ background: accent }} aria-hidden="true" />{g.name} · {t("Brand family", "Hệ sinh thái")}
              </span>
              <h1 id="h-family" className="mt-5 text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">
                {t(`Every ${short} brand,`, `Mọi thương hiệu ${short},`)}{" "}
                <span style={{ color: "color-mix(in srgb, var(--b) 50%, var(--muted-foreground))" }}>{t("one set", "một bộ logo")}</span>
              </h1>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {([[String(n), t("logos", "logo")], [String(g.sections.length), t("parts", "mảng")], [String(g.sources.length), t("sources", "nguồn")]] as const).map(([v, k]) => (
                  <div key={k} className="flex items-baseline gap-2">
                    <dt className="sr-only">{k}</dt>
                    <dd className="text-[26px] font-semibold tracking-[-0.03em] tabular-nums">{v}</dd>
                    <span className="text-[13px] text-muted-foreground" aria-hidden="true">{k}</span>
                  </div>
                ))}
              </dl>
              <p className="mt-2 font-mono text-[11px] text-muted-foreground">{t(`Checked ${longDate(g.asOf, lang)}`, `Đối chiếu ${longDate(g.asOf, lang)}`)}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <SiteLink to={parent.href} className={chip}>
                  {parent.tile
                    ? <img src={parent.thumb} alt="" width={18} height={18} className="size-[18px] rounded-[5px]" />
                    : <img src={parent.thumb} alt="" height={14} className="h-3.5 w-auto max-w-12 object-contain" />}
                  {t(`${parent.name} logo`, `Logo ${parent.name}`)}<ArrowUpRightIcon className="text-muted-foreground" aria-hidden="true" />
                </SiteLink>
                <button type="button" className={chip} onClick={() => void save()}>
                  <DownloadIcon className="text-muted-foreground" aria-hidden="true" />{t("Download the map (PNG)", "Tải sơ đồ (PNG)")}
                </button>
              </div>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {parent.website && <a href={parent.website} rel="noopener" target="_blank" className={link}><GlobeIcon aria-hidden="true" />{host(parent.website)}<ArrowUpRightIcon aria-hidden="true" /></a>}
                <SiteLink to="groups/" className={link}><LayoutGridIcon aria-hidden="true" />{t("All ecosystems", "Mọi hệ sinh thái")}</SiteLink>
                <SiteLink to="request/" className={link}><PlusIcon aria-hidden="true" />{t(`Request a missing ${short} logo`, `Gửi logo ${short} còn thiếu`)}</SiteLink>
              </div>
            </div>

            <div className="rounded-2xl border bg-background/60 p-4 backdrop-blur sm:p-5">
              <div className="mb-4 flex items-center justify-between font-mono text-[10.5px] tracking-[.1em] text-muted-foreground uppercase">
                <span>{t("Flagships", "Tiêu biểu")}</span>
                <a href="#full-set" className="inline-flex items-center gap-1 hover:text-foreground">{t("All", "Trọn bộ")}<ArrowDownIcon className="size-3" aria-hidden="true" /></a>
              </div>
              <ul className="grid grid-cols-4 gap-2">
                {flagships.map((x) => (
                  <li key={x.e.id}>
                    <SiteLink to={entryHref(x)} title={x.e.name} className="group/f grid aspect-square place-items-center rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                      <LogoArt entry={x} className="lgx-pop !size-[82%] !rounded-[24%] shadow-[0_10px_24px_-12px_rgb(0_0_0/.55)] transition-transform duration-300 group-hover/f:-translate-y-1 group-hover/f:scale-[1.05] [&.lc-plate]:!px-[12%] [&.lc-plate_img]:!max-h-[34%]" />
                      <span className="sr-only">{x.e.name}</span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">{w.lead}</p>
            </div>
          </div>
        </div>
      </section>

      {/* The full set, a part at a time or all together. */}
      <section id="full-set" className="scroll-mt-20 px-4 pt-14 sm:px-8 2xl:px-12" aria-labelledby="h-set">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="h-set" className="text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.03em]">
            {t("The full set", "Trọn bộ")} <span className="ml-1 text-[14px] font-normal tracking-normal text-muted-foreground">{n} logo</span>
          </h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t("Show a part", "Lọc theo mảng")}>
          {[{ i: null as number | null, name: t("All", "Tất cả"), c: n }, ...g.sections.map((s, i) => ({ i, name: t(s.english, s.name).split(" · ")[0], c: s.members.length }))].map((x) => (
            <button key={x.i ?? "all"} type="button" aria-pressed={part === x.i} onClick={() => setPart(x.i)}
              className={cn("inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12.5px] transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                part === x.i ? "border-foreground bg-foreground text-background" : "text-secondary-foreground hover:border-muted-foreground hover:text-foreground")}>
              {x.name}<span className={cn("font-mono text-[11px]", part === x.i ? "text-background/70" : "text-muted-foreground")}>{x.c}</span>
            </button>
          ))}
        </div>

        {/* A column grid the parts flow through: each part is as wide as its logos, so the small ones share a row. */}
        <div className="@container mt-8 flex flex-wrap gap-x-3 gap-y-10 [--tile:calc((100cqw-12px)/2)] sm:[--tile:calc((100cqw-24px)/3)] md:[--tile:calc((100cqw-36px)/4)] lg:[--tile:calc((100cqw-60px)/6)]">
          {shown.map(({ s, i }) => (
            <section key={s.english} aria-labelledby={`h-part-${i}`} style={{ "--n": s.members.length } as React.CSSProperties}
              className="w-[min(100%,calc(var(--n)*var(--tile)+(var(--n)-1)*12px))] min-w-0">
              <h3 id={`h-part-${i}`} title={t(s.english, s.name)} className="mb-4 flex min-w-0 items-baseline gap-1.5 pr-2 font-mono text-[10.5px] leading-[1.3] tracking-[.1em] text-muted-foreground uppercase">
                <span className="min-w-0 truncate">{t(s.english, s.name)}</span><span className="flex-none text-muted-foreground/70">{s.members.length}</span>
              </h3>
              <div className="flex flex-wrap gap-x-3 gap-y-6">
                {s.members.map((m, j) => <div key={m} className="w-[var(--tile)] min-w-0"><SetTile entry={memberEntry(m)} i={j} /></div>)}
              </div>
            </section>
          ))}
        </div>
      </section>

      <AdSlot place="list" className="px-4 sm:px-8 2xl:px-12 pt-14" />

      {/* The map, drawn on a canvas. */}
      <section className="px-4 pt-14 sm:px-8 2xl:px-12" aria-labelledby="h-map">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 id="h-map" className="text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.03em]">{t("Ecosystem map", "Sơ đồ hệ sinh thái")}</h2>
          <span className="font-mono text-[11px] text-muted-foreground">{t("Point at a logo for its name · click to open", "Rê chuột để xem tên · bấm để mở")}</span>
        </div>
        <div className="overflow-hidden rounded-2xl border bg-card"><EcosystemMap group={g} onReady={onReady} /></div>
      </section>

      <section className="px-4 pt-10 pb-12 sm:px-8 2xl:px-12 md:pb-16">
        <p className="text-[13px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a:hover]:text-foreground">
          {t(`Checked on ${longDate(g.asOf, lang)} against `, `Đối chiếu ngày ${longDate(g.asOf, lang)} với `)}
          {g.sources.map((u, i) => <span key={u}>{i > 0 && ", "}<a href={u} rel="noopener" target="_blank">{host(u)}</a></span>)}
          {t(". Only logos the library has are shown.", ". Chỉ hiện những logo thư viện đã có.")}
        </p>
        <p className="mt-[18px] rounded-xl border px-[18px] py-4 text-[13px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3">
          {t(<>These names and logos are trademarks of their owners; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
            <>Các tên và logo này là nhãn hiệu của chủ sở hữu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
        </p>
        {others.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-[15px] font-semibold tracking-[-0.02em]">{g.tech ? t("Other tech ecosystems", "Hệ sinh thái công nghệ khác") : t("Other ecosystems", "Hệ sinh thái khác")}</h2>
            <ul className="flex flex-wrap gap-2">
              {others.map((x) => (
                <li key={x.id}><SiteLink to={groupHref(x)} className={chip}>{x.name} <span className="font-mono text-[11.5px] text-muted-foreground">{memberCount(x)}</span></SiteLink></li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  )
}
