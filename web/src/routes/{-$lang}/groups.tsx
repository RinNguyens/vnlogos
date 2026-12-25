// /groups/: every ecosystem in data/groups.json, a parent company with a few of the logos under it,
// each opening its own page: the Vietnamese groups and banks (/group/<id>/), the tech companies,
// Google, Microsoft… (#tech, /tech/group/<id>/), then the international groups (#global). Each set is
// a tray, each ecosystem a card on it.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { groupSets, kindName, shortName, type GroupKind } from "@/components/group/kinds"
import { Mark } from "@/components/group/mark"
import { FRAME, PageHead } from "@/components/logo/parts"
import { SiteLink } from "@/components/site/site-link"
import { SITE, groupHref, groupIds, groups, memberCount, memberOf, parentOf, techGroups, viGroups, type Group } from "@/lib/data"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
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

/** One group: its parent, how many logos it holds and the first few of them. */
function GroupCard({ g }: { g: Group }) {
  const t = useT()
  const n = memberCount(g)
  const some = groupIds(g).slice(1, 7)
  return (
    <SiteLink to={groupHref(g)}
      className="group tray-card flex min-w-0 flex-col gap-3.5 p-3.5 transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] outline-none hover:-translate-y-[3px] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span className="flex items-center gap-3">
        <Mark entry={parentOf(g)} className="!size-12 shadow-[0_0_0_1px_var(--border)]" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] leading-[21px] font-bold">{shortName(g)}</span>
          <span className="block truncate text-[13px] leading-[18px] font-medium text-muted-foreground">{g.tech ? t(`${n} products and brands`, `${n} sản phẩm và thương hiệu`) : t(`${n} companies and brands`, `${n} công ty và thương hiệu`)}</span>
        </span>
        <ArrowRightIcon className="size-4 flex-none text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
      </span>
      <span className="flex items-center gap-1" aria-hidden="true">
        {some.map((id) => <Mark key={id} entry={memberOf(id)} className="!size-7 shadow-[0_0_0_1px_var(--border)]" />)}
        {n > some.length && <span className="ml-1 text-[13px] font-semibold text-muted-foreground tabular-nums">+{n - some.length}</span>}
      </span>
    </SiteLink>
  )
}

/** One set of ecosystems: its name and how many, a line about it, and its cards on a tray. */
function GroupSet({ kind, list }: { kind: GroupKind; list: Group[] }) {
  const t = useT()
  const about = kind === "tech"
    ? t("Google, Microsoft, Amazon and the other tech companies whose logos are in the Tech set, with their products and the companies they bought.", "Google, Microsoft, Amazon và các hãng công nghệ khác có logo trong bộ Công nghệ, cùng sản phẩm và những công ty họ đã mua.")
    : kind === "global" ? t("International groups whose brands are sold in Vietnam, with the brands they own.", "Các tập đoàn quốc tế có thương hiệu bán ở Việt Nam, cùng những thương hiệu họ sở hữu.")
    : null
  return (
    <section id={kind === "vn" ? undefined : kind} className="scroll-mt-20 px-4 pt-10 first-of-type:pt-0 sm:px-8 2xl:px-12" aria-labelledby={`h-${kind}`}>
      <div className="mb-3.5 px-1">
        <h2 id={`h-${kind}`} className="text-[20px] leading-[26px] font-bold tracking-[-.3px]">
          {kindName(t, kind)} <span className="ml-1 text-[13px] font-medium tracking-normal text-muted-foreground tabular-nums">{list.length}</span>
        </h2>
        {about && <p className="mt-1.5 max-w-[44em] text-[14px] leading-[21px] text-muted-foreground text-pretty">{about}</p>}
      </div>
      <div className="tray grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-2">{list.map((g) => <GroupCard key={g.id} g={g} />)}</div>
    </section>
  )
}

function GroupsPage() {
  const t = useT()
  const w = words(useLang())
  return (
    <main id="main" className={FRAME}>
      <PageHead back="#logos" crumbs={[[t("Logos", "Logo"), "#logos"], [w.h1, ""]]} title={w.h1}
        desc={t("A group and the companies and brands it owns, side by side: what is in each ecosystem, with every logo ready to download.", "Một tập đoàn và các công ty, thương hiệu nó sở hữu, đặt cạnh nhau: hệ sinh thái gồm những gì, logo nào cũng tải về được.")} />
      {groupSets.map((s) => <GroupSet key={s.kind} kind={s.kind} list={s.groups} />)}
      <div className="pb-12 md:pb-16" />
    </main>
  )
}
