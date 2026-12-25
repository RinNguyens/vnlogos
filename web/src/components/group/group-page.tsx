// One ecosystem's page, a parent company and the companies and brands under it, in sections
// (data/groups.json): /group/<id>/ for a Vietnamese group, /tech/group/<id>/ for a tech company
// (Google, Microsoft…), both drawn here. Beside it, the sidebar of every ecosystem (side.tsx); in it,
// the parent on a tray with its figures, then the ecosystem as a tree (tree.tsx) whose members open
// their own logo pages, and the map on a canvas. The logo pages link back here ("Ecosystem").
// The list of every group is /groups/.
import { useCallback, useRef } from "react"
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, DownloadIcon } from "lucide-react"
import { groupKind, kindHref, kindName, neighbours, shortName } from "@/components/group/kinds"
import { Mark } from "@/components/group/mark"
import { GroupSide } from "@/components/group/side"
import { GroupTree, RISE } from "@/components/group/tree"
import { EcosystemMap } from "@/components/logo/family"
import { FRAME } from "@/components/logo/parts"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { count } from "@/lib/actions"
import { REPO, SITE, groupHref, groupIds, memberCount, memberHref, memberOf, parentOf, type Group } from "@/lib/data"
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

// The entrance of the tray and of the tree's columns (RISE in tree.tsx).
const KEYFRAMES = "@keyframes eco-in{from{opacity:0;transform:translateY(14px)}}"

const pill = "inline-flex h-10 items-center gap-1.5 rounded-full bg-muted px-[15px] text-sm font-semibold transition-[background-color,scale] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] max-sm:h-11 [&_svg]:size-4 [&_svg]:flex-none"
const note = "text-[13px] leading-[19px] text-muted-foreground text-pretty [&_a]:underline [&_a]:decoration-dotted [&_a]:underline-offset-3 [&_a:hover]:text-foreground"

/**
 * A figure's label, from the sentence that holds it: "11 companies and brands" without its "11". The
 * sentences are the ones the dictionaries already have, so the labels need no keys of their own; a
 * counter word written against the number (Korean "11개") goes with it.
 */
const labelOf = (sentence: string, value: string) => {
  const at = sentence.indexOf(value)
  if (at < 0) return sentence
  return (sentence.slice(0, at) + sentence.slice(at + value.length).replace(/^\S+/, "")).replace(/\s+/g, " ").trim()
}

/** One figure of the ecosystem on its own card: the value large, what it counts under it. */
function Figure({ value, label, small }: { value: string; label: string; small?: boolean }) {
  return (
    <div className="flex flex-auto flex-col-reverse justify-center rounded-[27px] bg-card px-[22px] py-3.5">
      <dt className="text-[13.5px] leading-[19px] text-muted-foreground first-letter:uppercase">{label}</dt>
      <dd className={cn("font-bold tabular-nums", small ? "text-[21px] leading-[30px] tracking-[-.4px]" : "text-[34px] leading-[38px] tracking-[-1px]")}>{value}</dd>
    </div>
  )
}

/**
 * The ecosystem before or after this one, at the foot of the page. Its English label is the plain
 * "Previous page": "Previous ecosystem" would be read by the dictionaries as "{0} ecosystem".
 */
function Near({ g, next }: { g: Group; next?: boolean }) {
  const t = useT()
  const Arrow = next ? ChevronRightIcon : ChevronLeftIcon
  return (
    <SiteLink to={groupHref(g)} rel={next ? "next" : "prev"}
      className={cn("flex min-w-0 flex-[1_1_220px] items-center gap-3 rounded-[24px] bg-muted p-2.5 transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
        next ? "flex-row-reverse pl-[18px] text-right" : "pr-[18px]")}>
      <span className="grid size-12 flex-none place-items-center rounded-[16px] bg-card"><Mark entry={parentOf(g)} className="!size-[30px]" /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] leading-[17px] font-medium text-muted-foreground">{next ? t("Next page", "Hệ sinh thái tiếp") : t("Previous page", "Hệ sinh thái trước")}</span>
        <span className="block truncate text-[15px] leading-[21px] font-bold">{shortName(g)}</span>
      </span>
      <Arrow className="size-[18px] flex-none" aria-hidden="true" />
    </SiteLink>
  )
}

export function GroupPage({ g }: { g: Group }) {
  const t = useT()
  const lang = useLang()
  const w = words(lang, g)
  const parent = parentOf(g)
  const n = memberCount(g)
  const kind = groupKind(g)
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
  const short = g.name.replace(/ Group$/, "")
  const day = longDate(g.asOf, lang)
  const { prev, next } = neighbours(g)
  // Where the page sits: a tech company's under Tech and the list's tech set, the others under the list and their set.
  const crumbs: [string, string | null][] = g.tech
    ? [[t("Tech", "Công nghệ"), "logos/tech/"], [t("Ecosystems", "Hệ sinh thái"), kindHref(kind)]]
    : [[t("Ecosystems", "Hệ sinh thái"), "groups/"], [kindName(t, kind), kind === "vn" ? null : kindHref(kind)]]

  return (
    <main id="main" className={FRAME}>
      <style>{KEYFRAMES}</style>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 px-4 pt-6 pb-12 sm:px-8 md:pb-16 lg:grid-cols-[232px_minmax(0,1fr)] lg:items-start lg:gap-8 2xl:px-12">
        <GroupSide current={g} skipTo="eco" />

        <article id="eco" tabIndex={-1} className="min-w-0 scroll-mt-24 outline-none" aria-labelledby="h-family">
          {/* The parent on its tray: what the ecosystem is, where to go from it, and its figures. */}
          <div className={cn("flex flex-wrap gap-2 rounded-[34px] bg-muted p-2", RISE)}>
            <div className="flex min-w-0 flex-[4_1_440px] items-start gap-[26px] rounded-[27px] bg-card px-[30px] py-7 max-sm:flex-col max-sm:gap-5 max-sm:px-6 max-sm:py-6">
              <SiteLink to={parent.href} aria-label={t(`${parent.name} logo`, `Logo ${parent.name}`)}
                className="grid size-[124px] flex-none place-items-center rounded-[34px] bg-background transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] outline-none hover:scale-[1.04] hover:-rotate-2 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:rotate-0">
                <Mark entry={parent} className="!size-[84px]" />
              </SiteLink>
              <div className="min-w-0 flex-1">
                <nav aria-label={t("Breadcrumb", "Đường dẫn")} className="text-[13.5px] leading-5 font-semibold text-muted-foreground">
                  {crumbs.map(([label, to], i) => (
                    <span key={label}>
                      {i > 0 && <span aria-hidden="true"> · </span>}
                      {to ? <SiteLink to={to} className="rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">{label}</SiteLink> : label}
                    </span>
                  ))}
                </nav>
                <h1 id="h-family" className="mt-0.5 text-[30px] leading-[1.12] font-bold tracking-[-1.1px] text-balance break-words sm:text-[40px] lg:text-[34px] xl:text-[40px]">{g.name}</h1>
                <p className="mt-3 max-w-[64ch] text-[15px] leading-6 text-muted-foreground text-pretty">{w.lead}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <SiteLink to={parent.href} className="inline-flex h-10 items-center rounded-full bg-primary px-[17px] text-sm font-semibold text-primary-foreground transition-[background-color,scale] outline-none hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] max-sm:h-11">
                    {t(`${short} logo`, `Xem logo ${short}`)}
                  </SiteLink>
                  {parent.website && <a href={parent.website} rel="noopener" target="_blank" className={pill}>{host(parent.website)}<ArrowUpRightIcon aria-hidden="true" /></a>}
                  <SiteLink to="request/" className={pill}>{t(`Request a missing ${short} logo`, `Gửi logo ${short} còn thiếu`)}</SiteLink>
                  <button type="button" className={pill} onClick={() => void save()}><DownloadIcon aria-hidden="true" />{t("Download the map (PNG)", "Tải sơ đồ (PNG)")}</button>
                </div>
              </div>
            </div>
            <dl className="flex min-w-0 flex-[1_1_190px] flex-col gap-2">
              <Figure value={String(n)} label={g.tech ? labelOf(t(`${n} products and brands`, `${n} sản phẩm và thương hiệu`), String(n)) : labelOf(t(`${n} companies and brands`, `${n} công ty và thương hiệu`), String(n))} />
              <Figure value={String(g.sections.length)} label={t("parts", "mảng kinh doanh")} />
              <Figure small value={day} label={labelOf(t(`Checked ${day}`, `Ngày đối chiếu ${day}`), day)} />
            </dl>
          </div>

          <GroupTree g={g} />

          <p className={cn(note, "mx-1 mt-3 text-center")}>
            {t(`Checked on ${day} against `, `Đối chiếu ngày ${day} với `)}
            {g.sources.map((u, i) => <span key={u}>{i > 0 && ", "}<a href={u} rel="noopener" target="_blank">{host(u)}</a></span>)}
            {t(". Only logos the library has are shown.", ". Chỉ hiện những logo thư viện đã có.")}
          </p>

          {/* The map, drawn on a canvas: the same ecosystem in circles, and the picture "Download the map" saves. */}
          <section className="tray mt-10" aria-labelledby="h-map">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-3.5 pt-2.5 pb-3">
              <h2 id="h-map" className="text-[15px] leading-[22px] font-semibold">{t("Ecosystem map", "Sơ đồ hệ sinh thái")}</h2>
              <span className="text-[13px] leading-[19px] text-muted-foreground">{t("Point at a logo for its name · click to open", "Rê chuột để xem tên · bấm để mở")}</span>
            </div>
            <div className="tray-card overflow-hidden"><EcosystemMap group={g} onReady={onReady} /></div>
          </section>

          <p className={cn(note, "mx-1 mt-5 text-center")}>
            {t(<>These names and logos are trademarks of their owners; vnlogos is not affiliated with them. See the <SiteLink to="legal/">terms</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
              <>Các tên và logo này là nhãn hiệu của chủ sở hữu; vnlogos không liên kết với họ. Xem <SiteLink to="legal/">điều khoản</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
          </p>

          <nav aria-label={t("Other ecosystems", "Hệ sinh thái khác")} className="mt-[26px] flex flex-wrap gap-2.5">
            <Near g={prev} /><Near g={next} next />
          </nav>
        </article>
      </div>
    </main>
  )
}
