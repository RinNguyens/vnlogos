// Home, top to bottom, as the design lays it out. The hero: the headline, the install command and a
// table of logos that steps along, with two strips of line icons and sponsors beside the page on a
// wide screen. Why vnlogos, in six cells with the library's real counts. Two phone-like cards where
// logos roll past in a real app. The ways to use a logo, in code and through MCP. The sponsors'
// foil cards and the banner slot. Pricing, the countries it is used in, what people said at launch,
// the FAQ. And the closing call, with a pit of small logos to play with. On a first visit, a dialog says
// hello and asks for a star or a sponsor.
import { useMemo } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Closing } from "@/components/home/closing"
import { Countries } from "@/components/home/countries"
import { Faq } from "@/components/home/faq"
import { Hero } from "@/components/home/hero"
import { TECH_IDS, homePicks } from "@/components/home/picks"
import { Pricing } from "@/components/home/pricing"
import { Quotes } from "@/components/home/quotes"
import { RealApp } from "@/components/home/real-app"
import { SideStrips } from "@/components/home/side-strips"
import { Sponsors } from "@/components/home/sponsors"
import { Ways } from "@/components/home/ways"
import { Welcome } from "@/components/home/welcome"
import { Why } from "@/components/home/why"
import { AdSlot } from "@/components/site/ad-slot"
import { ALL, banks, brands, dishes, flagCount, lineCount, techCount } from "@/lib/data"
import { toLang, tFor } from "@/lib/i18n"
import { seo, siteLd } from "@/lib/seo"

// The tech logos the page names that the library no longer has, as found the last time a page
// rendered on the server said (the prerendered page carries it): kept for visits that come back to
// the home page from another page, where the loader runs in the browser and cannot look.
let known: string[] = []

export const Route = createFileRoute("/{-$lang}/")({
  // The page names a few tech logos by id (components/home/picks.ts) but does not carry the tech
  // list, which is big. While the page is rendered on the server (the prerender), the ids are
  // checked against the list, so a logo that left the library (data/removed.json) is not drawn.
  // In the browser this branch, and the list with it, is not in the bundle.
  loader: async () => {
    if (!import.meta.env.SSR) return { gone: known, checked: false }
    const { techById } = await import("@/lib/tech")
    return { gone: TECH_IDS.filter((id) => !techById.has(id)), checked: true }
  },
  head: ({ params }) => {
    const lang = toLang(params.lang)
    const t = tFor(lang)
    const global = brands.filter((b) => b.global).length
    const description = t(`${ALL + techCount + flagCount} logos and icons: ${brands.length - global} Vietnamese and ${global} international brands, ${banks.length} banks, ${techCount} tech and Web3 logos, ${flagCount} country flags, ${dishes.length} dishes and ${lineCount} line icons of places. Download them or add any logo with npx vnlogos add.`, `${ALL + techCount + flagCount} logo và icon: ${brands.length - global} thương hiệu Việt và ${global} thương hiệu quốc tế, ${banks.length} ngân hàng, ${techCount} logo công nghệ và Web3, ${flagCount} quốc kỳ, ${dishes.length} món ăn và ${lineCount} line icon địa danh. Tải về hoặc thêm logo bằng npx vnlogos add.`)
    return seo({
      lang, path: "", description, ld: siteLd(description),
      title: t("vnlogos · Vietnamese and global logos: brands, banks, tech, food", "vnlogos · Logo Việt Nam và thế giới: thương hiệu, ngân hàng, công nghệ, món ăn"),
    })
  },
  component: Home,
})

function Home() {
  const { gone, checked } = Route.useLoaderData()
  if (checked) known = gone
  const picks = useMemo(() => homePicks(gone), [gone])
  return (
    // Clipped sideways: the sponsors' snow and the corners of their tilted cards reach a little past the column.
    <main id="main" className="hp relative overflow-x-clip pb-16 md:pb-[104px]">
      <SideStrips />
      <div className="relative mx-auto w-full max-w-[1144px] px-5">
        <Hero picks={picks} />
        <Why picks={picks} />
        <RealApp picks={picks} />
        <Ways />
        <AdSlot place="home" className="mt-14 md:mt-24" />
        <Sponsors />
        <Pricing />
        <Countries />
        <Quotes />
        <Faq />
        <Closing picks={picks} />
      </div>
      <Welcome />
    </main>
  )
}
