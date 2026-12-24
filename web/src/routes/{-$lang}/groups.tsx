// /groups/: every ecosystem in data/groups.json, a parent company with a few of the logos under it,
// each opening its own page: the Vietnamese groups and banks (/group/<id>/), then the tech companies,
// Google, Microsoft… (#tech, /tech/group/<id>/).
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { AdSlot } from "@/components/site/ad-slot"
import { FRAME, PageHead } from "@/components/logo/parts"
import { LogoArt } from "@/components/site/logo-card"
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
  const parent = parentOf(g)
  const some = groupIds(g).slice(1, 9)
  return (
    <SiteLink to={groupHref(g)} className="group flex flex-col gap-4 rounded-2xl border bg-card p-5 outline-none hover:border-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
      <span className="flex items-center gap-3">
        <span className="lc-stage !h-14 !w-14 shrink-0 rounded-xl [&_.lc-plate]:h-10 [&_.lc-plate]:w-12 [&_.lc-plate]:rounded-lg [&_.lc-plate]:px-1 [&_.lc-sq]:size-12 [&_.lc-sq]:rounded-xl"><LogoArt entry={parent} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-[18px] font-semibold tracking-[-0.02em]">{parent.name}</span>
          <span className="block text-[13px] text-muted-foreground">{g.tech ? t(`${memberCount(g)} products and brands`, `${memberCount(g)} sản phẩm và thương hiệu`) : t(`${memberCount(g)} companies and brands`, `${memberCount(g)} công ty và thương hiệu`)}</span>
        </span>
        <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
      </span>
      <span className="flex flex-wrap gap-2" aria-hidden="true">
        {some.map((id) => (
          <span key={id} className="lc-stage !h-11 !w-11 rounded-lg [&_.lc-plate]:h-8 [&_.lc-plate]:w-10 [&_.lc-plate]:rounded-md [&_.lc-plate]:px-1 [&_.lc-sq]:size-9 [&_.lc-sq]:rounded-lg"><LogoArt entry={memberOf(id)} /></span>
        ))}
      </span>
    </SiteLink>
  )
}

const grid = "grid gap-3 px-4 sm:grid-cols-2 sm:px-8 2xl:px-12 2xl:grid-cols-3"

function GroupsPage() {
  const t = useT()
  const w = words(useLang())
  return (
    <main id="main" className={FRAME}>
      <PageHead back="#logos" crumbs={[[t("Logos", "Logo"), "#logos"], [w.h1, ""]]} title={w.h1}
        desc={t("A group and the companies and brands it owns, side by side: what is in each ecosystem, with every logo ready to download.", "Một tập đoàn và các công ty, thương hiệu nó sở hữu, đặt cạnh nhau: hệ sinh thái gồm những gì, logo nào cũng tải về được.")} />
      <section className={grid} aria-label={t("Vietnamese groups", "Tập đoàn Việt Nam")}>
        {viGroups.map((g) => <GroupCard key={g.id} g={g} />)}
      </section>
      <AdSlot place="list" className="px-4 sm:px-8 2xl:px-12 pt-14" />
      {techGroups.length > 0 && (
        <section id="tech" className="scroll-mt-20 pt-14 pb-12 md:pb-16" aria-labelledby="h-tech">
          <div className="mb-5 px-4 sm:px-8 2xl:px-12">
            <h2 id="h-tech" className="text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.03em]">
              {t("Tech companies", "Hãng công nghệ")} <span className="ml-1 text-[14px] font-normal tracking-normal text-muted-foreground">{techGroups.length}</span>
            </h2>
            <p className="mt-1.5 max-w-[44em] text-[14px] text-muted-foreground">
              {t("Google, Microsoft, Amazon and the other tech companies whose logos are in the Tech set, with their products and the companies they bought.", "Google, Microsoft, Amazon và các hãng công nghệ khác có logo trong bộ Công nghệ, cùng sản phẩm và những công ty họ đã mua.")}
            </p>
          </div>
          <div className={grid}>{techGroups.map((g) => <GroupCard key={g.id} g={g} />)}</div>
        </section>
      )}
      {techGroups.length === 0 && <div className="pb-12 md:pb-16" />}
    </main>
  )
}
