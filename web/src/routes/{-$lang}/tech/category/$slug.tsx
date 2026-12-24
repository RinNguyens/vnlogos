// /tech/category/<slug>/: one page per group of tech logos (languages, frameworks, databases…), so
// search has a page for "framework logos svg" or "logo ngôn ngữ lập trình" and every tech logo page
// a real parent in its breadcrumb. The home Logos browser (#logos?cat=Tech&sub=…) filters the same
// groups in place.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { AdSlot } from "@/components/site/ad-slot"
import { FRAME, PageHead, SEC } from "@/components/logo/parts"
import { LogoCard, LogoGrid } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REPO, SITE } from "@/lib/data"
import { toLang, duo, tFor, useLang, useT, type Lang, type Duo } from "@/lib/i18n"
import { breadcrumbLd, seo } from "@/lib/seo"
import { TECH, techCatCount, techCatHref, techCatName, techCats, techs } from "@/lib/tech"

/** Fewer logos than this: the page is noindex and out of the sitemap (scripts/web-assets.mjs). */
const THIN = 3
const cats = (slug?: string) => `#logos?cat=${TECH}${slug ? `&sub=${slug}` : ""}`

// What people type: "framework logos", "logo ngôn ngữ lập trình". A group missing here reads its name.
const PHRASE: Record<Duo, Record<string, string>> = {
  en: {
    ai: "AI", frameworks: "framework", libraries: "library", ui: "UI and CSS", languages: "programming language", runtimes: "runtime",
    databases: "database", cloud: "cloud and hosting", devops: "DevOps", devtools: "developer tool", learning: "coding school",
    editors: "code editor and IDE", testing: "testing tool", build: "build tool", design: "design tool", payments: "payment",
    auth: "auth and security", monitoring: "monitoring", analytics: "analytics", communication: "chat app", productivity: "productivity app",
    cms: "CMS and e-commerce", platforms: "OS and hardware", browsers: "browser", social: "social media", gaming: "gaming",
    media: "media and music", commerce: "commerce", web3: "Web3",
  },
  vi: {
    ai: "AI", frameworks: "framework", libraries: "thư viện", ui: "UI & CSS", languages: "ngôn ngữ lập trình", runtimes: "runtime",
    databases: "cơ sở dữ liệu", cloud: "cloud & hosting", devops: "DevOps", devtools: "công cụ lập trình", learning: "học lập trình",
    editors: "trình soạn thảo code & IDE", testing: "công cụ kiểm thử", build: "công cụ build", design: "công cụ thiết kế", payments: "cổng thanh toán",
    auth: "xác thực & bảo mật", monitoring: "công cụ giám sát", analytics: "công cụ phân tích", communication: "ứng dụng liên lạc", productivity: "ứng dụng năng suất",
    cms: "CMS & thương mại điện tử", platforms: "hệ điều hành & phần cứng", browsers: "trình duyệt", social: "mạng xã hội", gaming: "game",
    media: "media & âm nhạc", commerce: "thương mại", web3: "Web3",
  },
}
/** Lower case, but AI, CSS, IDE and DevOps keep their capitals. */
const lower = (s: string) => s.split(" ").map((w) => (/[A-Z].*[A-Z]/.test(w) ? w : w.toLowerCase())).join(" ")
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

type Item = { id: string; name: string }

/** Title, heading and description, in the page's language. `name` is the group's own name, the fallback. */
function words(lang: Lang, slug: string, name: string, list: Item[]) {
  const t = tFor(lang), n = list.length
  const p = PHRASE[duo(lang)][slug] ?? lower(name)
  const some = list.slice(0, 6).map((x) => x.name).join(", "), more = n > 6
  return {
    title: t(`${cap(p)} logos, vector (SVG): ${n} logos · vnlogos`, `Logo ${p} vector (SVG): ${n} logo · vnlogos`),
    h1: t(`${cap(p)} logos`, `Logo ${p}`),
    desc: t(`${n} ${p} logos as SVG: ${some}${more ? " and more" : ""}. Each in colour, most in one colour too, free to copy or download as SVG or PNG, or add to a React, Vue, Svelte, Swift or Android app.`,
      `${n} logo ${p} dạng SVG: ${some}${more ? " và nhiều logo khác" : ""}. Mỗi logo có bản màu, đa số có thêm bản một màu, chép hoặc tải về SVG, PNG miễn phí, hoặc thêm vào app React, Vue, Svelte, Swift, Android.`),
  }
}

export const Route = createFileRoute("/{-$lang}/tech/category/$slug")({
  // The tech data is imported here, not at the top: the loader and head stay in the main bundle,
  // which every page loads, and the group reaches the head through the loader's data.
  loader: async ({ params }) => {
    const data = await import("@/lib/tech")
    if (!data.techCats.some((c) => c.slug === params.slug)) throw notFound()
    const lang: Lang = toLang(params.lang)
    return {
      name: data.techCatName(lang, params.slug),
      list: data.techs.filter((l) => l.categories.includes(params.slug)).map(({ id, name }) => ({ id, name })),
    }
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return {}
    const lang: Lang = toLang(params.lang)
    const { name, list } = loaderData
    const w = words(lang, params.slug, name, list), path = techCatHref(params.slug), pre = lang === "vi" ? "vi/" : ""
    const page = `${SITE}${pre}${path}`
    return seo({
      lang, path, title: w.title, description: w.desc, noindex: list.length < THIN,
      ld: {
        "@graph": [
          {
            "@type": "CollectionPage", "@id": page, url: page, name: w.h1, description: w.desc, inLanguage: lang,
            isPartOf: { "@type": "WebSite", name: "vnlogos", url: SITE },
            mainEntity: {
              "@type": "ItemList", numberOfItems: list.length,
              itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: `${SITE}${pre}tech/${x.id}/` })),
            },
          },
          breadcrumbLd(lang, [[w.h1, path]]),
        ],
      },
    })
  },
  component: TechCategoryPage,
})

function TechCategoryPage() {
  const { slug } = Route.useParams()
  const { name } = Route.useLoaderData()
  const t = useT()
  const lang = useLang()
  const list = techs.filter((l) => l.categories.includes(slug))
  const w = words(lang, slug, name, list)
  return (
    <main id="main" className={FRAME}>
      <PageHead back={cats(slug)} crumbs={[[`Logo${t("s", "")}`, "#logos"], [t("Tech", "Công nghệ"), cats()], [name, ""]]} title={w.h1} desc={w.desc} />
      <section className="px-4 pb-12 sm:px-8 2xl:px-12 md:pb-16" aria-label={w.h1}>
        <LogoGrid>{list.map((l) => <LogoCard key={l.id} entry={{ kind: "tech", e: l }} />)}</LogoGrid>
        <p className="mt-[26px] rounded-xl border px-[18px] py-4 text-[13px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3">
          {t(<>These names and logos are trademarks of their owners; vnlogos is not affiliated with them. Missing one? <SiteLink to="request/">Ask for it</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
            <>Các tên và logo này là nhãn hiệu của chủ sở hữu; vnlogos không liên kết với họ. Thiếu logo nào? <SiteLink to="request/">Gửi yêu cầu</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
        </p>
      </section>
      <AdSlot key={slug} place="list" className="border-t px-4 sm:px-8 2xl:px-12 py-10" />
      <section className={SEC} aria-labelledby="h-cats">
        <h2 id="h-cats" className="mb-5 text-[clamp(24px,2.6vw,30px)] font-semibold tracking-[-0.03em]">{t("Other tech groups", "Nhóm công nghệ khác")}</h2>
        <ul className="flex flex-wrap gap-2">
          {techCats.filter((c) => c.slug !== slug).map((c) => (
            <li key={c.slug}>
              <SiteLink to={techCatHref(c.slug)} className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] text-secondary-foreground hover:border-foreground hover:text-foreground">
                {techCatName(lang, c.slug)} <span className="font-mono text-[11.5px] text-muted-foreground">{techCatCount.get(c.slug)}</span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
