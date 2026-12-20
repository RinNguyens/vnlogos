// /groups/: every ecosystem in data/groups.json, a parent company with a few of the logos under it,
// each opening its own page (/group/<id>/).
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { FRAME, PageHead } from "@/components/logo/parts"
import { LogoArt } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { SITE, groupHref, groupIds, groups, memberCount, memberOf, parentOf } from "@/lib/data"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, pageUrl, seo } from "@/lib/seo"

function words(lang: Lang) {
  const t = tFor(lang), names = groups.map((g) => g.name).join(", ")
  return {
    title: t("Vietnamese business ecosystems: the logos of each group's companies and brands · vnlogos", "Hệ sinh thái doanh nghiệp Việt Nam: logo công ty và thương hiệu của từng tập đoàn · vnlogos"),
    h1: t("Ecosystems", "Hệ sinh thái"),
    desc: t(`The companies and brands under each Vietnamese group, with their logos: ${names}. Each logo is a square tile in SVG and PNG with its colours.`,
      `Các công ty và thương hiệu thuộc từng tập đoàn Việt Nam, kèm logo: ${names}. Mỗi logo là tile vuông SVG và PNG kèm mã màu.`),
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

function GroupsPage() {
  const t = useT()
  const w = words(useLang())
  return (
    <main id="main" className={FRAME}>
      <PageHead back="#logos" crumbs={[[t("Logos", "Logo"), "#logos"], [w.h1, ""]]} title={w.h1}
        desc={t("A group and the companies and brands it owns, side by side: what is in each ecosystem, with every logo ready to download.", "Một tập đoàn và các công ty, thương hiệu nó sở hữu, đặt cạnh nhau: hệ sinh thái gồm những gì, logo nào cũng tải về được.")} />
      <section className="grid gap-3 px-4 pb-12 sm:grid-cols-2 sm:px-8 md:pb-16" aria-label={w.h1}>
        {groups.map((g) => {
          const parent = parentOf(g)
          const some = groupIds(g).slice(1, 9)
          return (
            <SiteLink key={g.id} to={groupHref(g)} className="group flex flex-col gap-4 rounded-2xl border bg-card p-5 outline-none hover:border-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              <span className="flex items-center gap-3">
                <span className="lc-stage !h-14 !w-14 shrink-0 rounded-xl [&_.lc-plate]:h-10 [&_.lc-plate]:w-12 [&_.lc-plate]:rounded-lg [&_.lc-plate]:px-1 [&_.lc-sq]:size-12 [&_.lc-sq]:rounded-xl"><LogoArt entry={parent} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[18px] font-semibold tracking-[-0.02em]">{parent.name}</span>
                  <span className="block text-[13px] text-muted-foreground">{t(`${memberCount(g)} companies and brands`, `${memberCount(g)} công ty và thương hiệu`)}</span>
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
        })}
      </section>
    </main>
  )
}
