// /groups/: every ecosystem in data/groups.json, a parent company with a few of the logos under it,
// each opening its own page: the Vietnamese groups and banks (#vn, /group/<id>/), the tech companies,
// Google, Microsoft… (#tech, /tech/group/<id>/), the blockchains with the apps on them (#network, the
// same address), then the international groups (#global). The page is
// set like an ecosystem's own (components/group/group-page): the same column, a head card with its
// figures on a tray, then each set a tray and each ecosystem a white card on it.
import { createFileRoute } from "@tanstack/react-router"
import { ChevronRightIcon } from "lucide-react"
import { groupSets, kindName, shortName, type GroupKind } from "@/components/group/kinds"
import { Mark } from "@/components/group/mark"
import { CARD, EcoMain, Figure, FOCUS, PILL, RISE, TRAY } from "@/components/group/parts"
import { SiteLink } from "@/components/site/site-link"
import { SITE, groupHref, groupIds, groups, memberCount, memberOf, parentOf, techGroups, viGroups, type Group } from "@/lib/data"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { breadcrumbLd, pageUrl, seo } from "@/lib/seo"

function words(lang: Lang) {
  const t = tFor(lang), names = viGroups.map((g) => g.name).join(", ")
  return {
    title: t("Vietnamese business ecosystems: group and brand logos · vnlogos", "Hệ sinh thái doanh nghiệp Việt Nam: logo tập đoàn, thương hiệu · vnlogos"),
    h1: t("Ecosystems", "Hệ sinh thái"),
    desc: t(`The companies and brands under each Vietnamese group, with their logos: ${names}. Then the tech companies, ${techGroups.slice(0, 4).map((g) => g.name).join(", ")} and more, with their products. Each logo in SVG and PNG.`,
      `Các công ty và thương hiệu thuộc từng tập đoàn Việt Nam, kèm logo: ${names}. Rồi các hãng công nghệ ${techGroups.slice(0, 4).map((g) => g.name).join(", ")} và nhiều hãng khác cùng sản phẩm của họ. Logo nào cũng có SVG và PNG.`),
  }
}

export const Route = createFileRoute("/{-$lang}/groups")({
  head: ({ params }) => {
    const lang: Lang = toLang(params.lang)
    const w = words(lang), path = "groups/", page = pageUrl(lang, path)
    return seo({
      lang, path, title: w.title, description: w.desc,
      ld: {
        "@graph": [
          {
            "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
            isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
            mainEntity: { "@type": "ItemList", numberOfItems: groups.length, itemListElement: groups.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.name, url: pageUrl(lang, groupHref(g)) })) },
          },
          breadcrumbLd(lang, [[w.h1, path]]),
        ],
      },
    })
  },
  component: GroupsPage,
})

/**
 * One group on its white card: its parent on a quiet plate, how many logos it holds, and the first few
 * of them on a strip of the same quiet ground (a white tile would not show on the white card).
 */
function GroupCard({ g }: { g: Group }) {
  const t = useT()
  const n = memberCount(g)
  const some = groupIds(g).slice(1, 7)
  return (
    <SiteLink to={groupHref(g)} className={cn(CARD, "group flex min-w-0 flex-col gap-2.5 p-2.5", FOCUS)}>
      <span className="flex items-center gap-3 pr-2">
        <span className="grid size-12 flex-none place-items-center rounded-[17px] bg-well transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:scale-[1.04] group-hover:-rotate-2 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
          <Mark entry={parentOf(g)} className="!size-[30px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] leading-[21px] font-bold">{shortName(g)}</span>
          <span className="block truncate text-[12.5px] leading-[17px] font-medium text-muted-foreground">{g.network ? t(`${n} apps`, `${n} ứng dụng`) : g.tech ? t(`${n} products and brands`, `${n} sản phẩm và thương hiệu`) : t(`${n} companies and brands`, `${n} công ty và thương hiệu`)}</span>
        </span>
        <ChevronRightIcon className="size-[18px] flex-none text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
      </span>
      <span className="flex items-center gap-1 rounded-[17px] bg-well p-1.5" aria-hidden="true">
        {some.map((id) => <Mark key={id} entry={memberOf(id)} className="!size-7" />)}
        {n > some.length && <span className="ml-1.5 text-[12.5px] leading-[17px] font-semibold text-muted-foreground tabular-nums">+{n - some.length}</span>}
      </span>
    </SiteLink>
  )
}

/** One set of ecosystems: on a tray, its name and how many, a line about it, and its cards. */
function GroupSet({ kind, list, at }: { kind: GroupKind; list: Group[]; at: number }) {
  const t = useT()
  const about = kind === "tech"
    ? t("Google, Microsoft, Amazon and the other tech companies whose logos are in the Tech set, with their products and the companies they bought.", "Google, Microsoft, Amazon và các hãng công nghệ khác có logo trong bộ Công nghệ, cùng sản phẩm và những công ty họ đã mua.")
    : kind === "network" ? t("Blockchains with the apps that run on them. The apps are independent projects, not owned by the network.", "Các blockchain cùng những ứng dụng chạy trên đó. Các ứng dụng là dự án độc lập, không thuộc sở hữu của mạng lưới.")
    : kind === "global" ? t("International groups whose brands are sold in Vietnam, with the brands they own.", "Các tập đoàn quốc tế có thương hiệu bán ở Việt Nam, cùng những thương hiệu họ sở hữu.")
    : null
  return (
    <section id={kind} style={{ animationDelay: `${60 + at * 55}ms` }} className={cn(TRAY, "mt-[26px] scroll-mt-2", RISE)} aria-labelledby={`h-${kind}`}>
      <div className="px-[22px] pt-2.5 pb-[14px]">
        <h2 id={`h-${kind}`} className="flex items-baseline justify-between gap-4 text-[21px] leading-[30px] font-bold tracking-[-.4px]">
          {kindName(t, kind)} <span className="text-[13.5px] leading-[19px] font-medium tracking-normal text-muted-foreground tabular-nums">{list.length}</span>
        </h2>
        {about && <p className="mt-0.5 max-w-[64ch] text-[13.5px] leading-[19px] font-medium text-muted-foreground text-pretty">{about}</p>}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-2">{list.map((g) => <GroupCard key={g.id} g={g} />)}</div>
    </section>
  )
}

function GroupsPage() {
  const t = useT()
  const w = words(useLang())
  const logos = groups.reduce((n, g) => n + memberCount(g), 0)
  const parts = groups.reduce((n, g) => n + g.sections.length, 0)
  return (
    <EcoMain>
      {/* The head on its tray, as an ecosystem's page has it: what the page is, its sets to jump to, and its figures. */}
      <div className={cn(TRAY, "flex flex-wrap gap-2", RISE)}>
        <div className={cn(CARD, "min-w-0 flex-[4_1_440px] px-[30px] py-7")}>
          <nav aria-label={t("Breadcrumb", "Đường dẫn")} className="text-[13.5px] leading-5 font-semibold text-muted-foreground">
            <SiteLink to="logos/" className={cn("rounded-sm transition-colors hover:text-foreground", FOCUS)}>{t("Logos", "Logo")}</SiteLink>
          </nav>
          <h1 className="mt-0.5 text-[30px] leading-[1.12] font-bold tracking-[-1.1px] text-balance sm:text-[40px]">{w.h1}</h1>
          <p className="mt-3 max-w-[64ch] text-[15px] leading-6 font-medium text-muted-foreground text-pretty">
            {t("A group and the companies and brands it owns, side by side: what is in each ecosystem, with every logo ready to download.", "Một tập đoàn và các công ty, thương hiệu nó sở hữu, đặt cạnh nhau: hệ sinh thái gồm những gì, logo nào cũng tải về được.")}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {groupSets.map((s) => (
              <a key={s.kind} href={`#${s.kind}`} className={PILL}>
                {kindName(t, s.kind)}<span className="text-xs font-medium text-muted-foreground tabular-nums">{s.groups.length}</span>
              </a>
            ))}
          </div>
        </div>
        <dl className="flex min-w-0 flex-[1_1_190px] flex-col gap-2">
          <Figure value={String(groups.length)} label={w.h1} />
          <Figure value={String(logos)} label={t("logos", "logo")} />
          <Figure value={String(parts)} label={t("parts", "mảng kinh doanh")} />
        </dl>
      </div>
      {groupSets.map((s, i) => <GroupSet key={s.kind} kind={s.kind} list={s.groups} at={i} />)}
    </EcoMain>
  )
}
