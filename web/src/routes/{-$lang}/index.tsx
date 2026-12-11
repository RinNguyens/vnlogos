// Home: hero, rails, numbers, the browsable library, dishes, the drawing reel, logos
// in dots, the industries in dots, how to use it, the open numbers, and how to contribute.
import { useCallback, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Browse } from "@/components/home/browse"
import { Contribute } from "@/components/home/contribute"
import { Dishes } from "@/components/home/dishes"
import { DotShow } from "@/components/home/dotshow"
import { Hero } from "@/components/home/hero"
import { Nganh } from "@/components/home/nganh"
import { Pulse } from "@/components/home/pulse"
import { DrawnReel } from "@/components/home/reel"
import { reducedMotion } from "@/components/home/section"
import { Stats, Strip } from "@/components/home/strip"
import { Ways } from "@/components/home/ways"
import { ALL, banks, brands, dishes, lines } from "@/lib/data"
import { tFor } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const lang = params.lang === "vi" ? "vi" : "en"
    const t = tFor(lang)
    return seo({
      lang, path: "",
      title: t("vnlogos · Vietnamese logos and icons: brands, food, cafés, banks", "vnlogos · Logo và icon Việt Nam: thương hiệu, ẩm thực, cà phê, ngân hàng"),
      description: t(`${ALL} Vietnamese logos and icons: ${brands.length} brands, ${banks.length} banks, ${dishes.length} dishes and ${lines.length} line icons of places. Download them or add any logo with npx vnlogos add.`, `${ALL} logo và icon Việt Nam: ${brands.length} thương hiệu, ${banks.length} ngân hàng, ${dishes.length} món ăn và ${lines.length} line icon địa danh. Tải về hoặc thêm logo bằng npx vnlogos add.`),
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
    <main id="main" className="mx-auto max-w-[1180px] min-[561px]:border-x">
      <Hero onSearch={heroSearch} />
      <Strip />
      <Stats />
      <Browse q={q} setQ={setQ} />
      <Dishes />
      <DrawnReel />
      <DotShow />
      <Nganh />
      <Ways />
      <Pulse />
      <Contribute />
    </main>
  )
}
