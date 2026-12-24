// Home, top to bottom. The hero (the drum, the install box and one rail of logos) opens the page;
// a quick look at the library with its search; what the library holds past brand logos, the line
// icons province by province and the ecosystems of the big groups; the MCP server and Agent Skills
// for AI editors; where vnlogos is used and what builders said when it launched; and, after a lotus
// divider, how to contribute, with the FAQ. Sections come in once as they are scrolled to and rest
// their loops while off screen (components/home/section.tsx).
import { AdSlot } from "@/components/site/ad-slot"
import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Browse } from "@/components/home/browse"
import { Community } from "@/components/home/community"
import { Contribute } from "@/components/home/contribute"
import { Collections } from "@/components/home/collections"
import { Ecosystems } from "@/components/home/ecosystems"
import { Hero } from "@/components/home/hero"
import { Mcp } from "@/components/home/mcp"
import { Places } from "@/components/home/places"
import { MarginNotes, type MarginNote } from "@/components/site/margin-note"
import { LotusDivider } from "@/components/sen/lotus-divider"
import { ALL, banks, brands, dishes, lineCount, techCount } from "@/lib/data"
import { toLang, tFor } from "@/lib/i18n"
import { seo, siteLd } from "@/lib/seo"

// Hand-written hints in the margin, beside the parts of the page that do something when touched.
// i18n
const NOTES: MarginNote[] = [
  { at: ".hm-drum", side: "right", arrow: "up", dy: 150, en: "tap the drum to sound it", vi: "gõ lên mặt trống xem" },
]

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const lang = toLang(params.lang)
    const t = tFor(lang)
    const global = brands.filter((b) => b.global).length
    const description = t(`${ALL + techCount} logos and icons: ${brands.length - global} Vietnamese and ${global} international brands, ${banks.length} banks, ${techCount} tech and Web3 logos, ${dishes.length} dishes and ${lineCount} line icons of places. Download them or add any logo with npx vnlogos add.`, `${ALL + techCount} logo và icon: ${brands.length - global} thương hiệu Việt và ${global} thương hiệu quốc tế, ${banks.length} ngân hàng, ${techCount} logo công nghệ và Web3, ${dishes.length} món ăn và ${lineCount} line icon địa danh. Tải về hoặc thêm logo bằng npx vnlogos add.`)
    return seo({
      lang, path: "", description, ld: siteLd(description),
      title: t("vnlogos · Vietnamese and global logos: brands, banks, tech, food", "vnlogos · Logo Việt Nam và thế giới: thương hiệu, ngân hàng, công nghệ, món ăn"),
    })
  },
  component: Home,
})

function Home() {
  const [q, setQ] = useState("")
  return (
    <main id="main" className="relative frame mx-auto max-w-frame min-[561px]:border-x">
      <Hero />
      <Browse q={q} setQ={setQ} />
      <AdSlot place="home" className="px-4 sm:px-8 2xl:px-12 pt-4 pb-10" />
      <Collections />
      <Places />
      <Ecosystems />
      <Mcp />
      <AdSlot place="bottom" className="px-4 sm:px-8 2xl:px-12 py-10" />
      <Community />
      <div className="flex justify-center px-4 pt-2 text-gold" aria-hidden="true">
        <LotusDivider className="w-full max-w-[520px]" height={34} />
      </div>
      <Contribute />
      <MarginNotes notes={NOTES} />
    </main>
  )
}
