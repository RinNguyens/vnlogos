// Home, in three movements. Find: hero, rails, numbers and the browsable library. Explore: the
// collections past brand logos (a SenUI bento), the line icons province by province and the
// ecosystems of the big groups. Use and join: the MCP server for AI editors, the countries
// vnlogos is used in, what builders said on Facebook and X when it launched, and how to contribute.
// A SenUI Reading Progress bar runs along the top, and a lotus divider opens the last part.
import { useCallback, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Browse } from "@/components/home/browse"
import { Countries } from "@/components/home/countries"
import { Contribute } from "@/components/home/contribute"
import { Collections } from "@/components/home/collections"
import { Ecosystems } from "@/components/home/ecosystems"
import { Hero } from "@/components/home/hero"
import { Mcp } from "@/components/home/mcp"
import { Places } from "@/components/home/places"
import { Shared } from "@/components/home/shared"
import { reducedMotion } from "@/components/home/section"
import { Stats, Strip } from "@/components/home/strip"
import { MarginNotes, type MarginNote } from "@/components/site/margin-note"
import { LotusDivider } from "@/components/sen/lotus-divider"
import { ReadingProgress } from "@/components/sen/reading-progress"
import { ALL, banks, brands, dishes, lineCount } from "@/lib/data"
import { toLang, tFor } from "@/lib/i18n"
import { seo, siteLd } from "@/lib/seo"

// Hand-written hints in the margin, beside the parts of the page that do something when touched.
// i18n
const NOTES: MarginNote[] = [
  { at: "#hero-find", side: "left", arrow: "down", dy: -66, en: "try a café, a dish or a bank", vi: "gõ thử tên quán, món hay ngân hàng" },
  { at: ".hm-drum", side: "right", arrow: "up", dy: 150, en: "tap the drum to sound it", vi: "gõ lên mặt trống xem" },
]

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const lang = toLang(params.lang)
    const t = tFor(lang)
    const description = t(`${ALL} Vietnamese logos and icons: ${brands.length} brands, ${banks.length} banks, ${dishes.length} dishes and ${lineCount} line icons of places. Download them or add any logo with npx vnlogos add.`, `${ALL} logo và icon Việt Nam: ${brands.length} thương hiệu, ${banks.length} ngân hàng, ${dishes.length} món ăn và ${lineCount} line icon địa danh. Tải về hoặc thêm logo bằng npx vnlogos add.`)
    return seo({
      lang, path: "", description, ld: siteLd(description),
      title: t("vnlogos · Vietnamese logos and icons: brands, food, cafés, banks", "vnlogos · Logo, icon Việt Nam: thương hiệu, món ăn, cà phê, ngân hàng"),
    })
  },
  component: Home,
})

function Home() {
  const [q, setQ] = useState("")
  // The hero search fills the catalog search and jumps to it.
  const heroSearch = useCallback((v: string) => {
    setQ(v)
    document.getElementById("logos")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" })
  }, [])
  return (
    <main id="main" className="relative frame mx-auto max-w-frame min-[561px]:border-x">
      <ReadingProgress color="linear-gradient(90deg, var(--vermilion), var(--gold))" thickness={2} style={{ zIndex: 60 }} />
      <Hero onSearch={heroSearch} />
      <div className="hm-cross relative border-t"><Strip /></div>
      <Stats />
      <Browse q={q} setQ={setQ} />
      <Collections />
      <Places />
      <Ecosystems />
      <Mcp />
      <Countries />
      <Shared />
      <div className="flex justify-center px-4 pt-2 text-gold" aria-hidden="true">
        <LotusDivider className="w-full max-w-[520px]" height={34} />
      </div>
      <Contribute />
      <MarginNotes notes={NOTES} />
    </main>
  )
}
