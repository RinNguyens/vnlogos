// /tech/category/<slug>/: one page per group of tech logos (languages, frameworks, databases…), so
// search has a page for "framework logos svg" or "logo ngôn ngữ lập trình" and every tech logo page
// a real parent in its breadcrumb. The home Logos browser (#logos?cat=Tech&sub=…) filters the same
// groups in place.
// Laid out like the catalogue at /logos/tech/: the search row, the logo size and every tech group down
// the side (each a link to its page), the group's logos as tiles that open the logo dialog. The title
// is the small label over the trays and the description sits under the tiles (components/logos/category.tsx).
import { useMemo } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { FRAME } from "@/components/logo/parts"
import { WEB3 } from "@/components/logos/catalog"
import { CategoryShell } from "@/components/logos/category"
import { TileGrid } from "@/components/logos/tiles"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { REPO, SITE } from "@/lib/data"
import { toLang, duo, tFor, useLang, useT, type Lang, type Duo } from "@/lib/i18n"
import { breadcrumbLd, seo } from "@/lib/seo"
import { cn } from "@/lib/utils"
import { techCatCount, techCatName, techCats, techs } from "@/lib/tech"
import { techCatHref } from "@/lib/tech-file"

/** Fewer logos than this: the page is noindex and out of the sitemap (scripts/web-assets.mjs). */
const THIN = 3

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
  // which every page loads, and the group reaches the head through the loader's data. For the same
  // reason the head's techCatHref comes from @/lib/tech-file, which doesn't carry the list.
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
  const list = useMemo((): Entry[] => techs.filter((l) => l.categories.includes(slug)).map((e) => ({ kind: "tech", e })), [slug])
  const w = words(lang, slug, name, list.map((x) => x.e))
  return (
    <main id="main" className={cn(FRAME, "lib")}>
      <CategoryShell
        title={w.h1} intro={w.desc} here={slug === WEB3 ? WEB3 : "tech"} entries={list}
        groups={techCats.filter((c) => c.slug !== WEB3).map((c) => ({ to: techCatHref(c.slug), label: techCatName(lang, c.slug), n: techCatCount.get(c.slug) ?? 0, current: c.slug === slug }))}
        note={t(<>These names and logos are trademarks of their owners; vnlogos is not affiliated with them. Missing one? <SiteLink to="request/">Ask for it</SiteLink>, or <a href={`${REPO}/issues/new?template=removal.yml`}>ask for a change</a>.</>,
          <>Các tên và logo này là nhãn hiệu của chủ sở hữu; vnlogos không liên kết với họ. Thiếu logo nào? <SiteLink to="request/">Gửi yêu cầu</SiteLink>, hoặc <a href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu sửa, gỡ</a>.</>)}
      >
        {({ size, mono, keep }) => <TileGrid items={keep(list).map((entry) => ({ entry, note: name }))} size={size} mono={mono} />}
      </CategoryShell>
    </main>
  )
}
