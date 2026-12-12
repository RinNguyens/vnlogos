// Home, in four movements. Find: hero, rails, numbers and the browsable library. Explore: the
// collections past brand logos (a SenUI bento) and the wall of what people said at launch. Watch:
// the drawing reel and logos in dots. Use and join: how to use it, the open numbers, and how to contribute.
// A SenUI Reading Progress bar runs along the top, and a lotus divider opens the last part.
import { useCallback, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Browse } from "@/components/home/browse"
import { Contribute } from "@/components/home/contribute"
import { Collections } from "@/components/home/collections"
import { DotShow } from "@/components/home/dotshow"
import { Hero } from "@/components/home/hero"
import { Pulse } from "@/components/home/pulse"
import { DrawnReel } from "@/components/home/reel"
import { reducedMotion } from "@/components/home/section"
import { Stats, Strip } from "@/components/home/strip"
import { Wall } from "@/components/home/wall"
import { Ways } from "@/components/home/ways"
import { MarginNotes, type MarginNote } from "@/components/site/margin-note"
import { OfferFloat, SponsorRail } from "@/components/site/sponsor-rail"
import { LotusDivider } from "@/components/sen/lotus-divider"
import { ReadingProgress } from "@/components/sen/reading-progress"
import { ALL, banks, brands, dishes, lineCount } from "@/lib/data"
import { tFor } from "@/lib/i18n"
import { seo, siteLd } from "@/lib/seo"

// Hand-written hints in the margin, beside the parts of the page that do something when touched.
const NOTES: MarginNote[] = [
  { at: "#hero-find", side: "left", arrow: "down", dy: -66, en: "try a café, a dish or a bank", vi: "gõ thử tên quán, món hay ngân hàng" },
  { at: ".hm-drum", side: "right", arrow: "up", dy: 150, en: "move your cursor over the drum", vi: "rê chuột lên mặt trống xem" },
  { at: "#dr-chapters", side: "left", arrow: "down", dy: -64, en: "pick a scene to watch it drawn", vi: "chọn một cảnh để xem vẽ" },
  { at: "#reel-track", side: "right", arrow: "up", dy: -8, en: "drag to scrub", vi: "kéo để tua" },
  { at: "#ds-picks", side: "left", arrow: "level", dy: 4, en: "click one, it flies there", vi: "bấm một logo, chấm sẽ bay tới" },
  { at: "#pulse-totals", side: "left", arrow: "down", dy: -40, en: "pick a number to see its days", vi: "bấm một số để xem từng ngày" },
]

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const lang = params.lang === "vi" ? "vi" : "en"
    const t = tFor(lang)
    const description = t(`${ALL} Vietnamese logos and icons: ${brands.length} brands, ${banks.length} banks, ${dishes.length} dishes and ${lineCount} line icons of places. Download them or add any logo with npx vnlogos add.`, `${ALL} logo và icon Việt Nam: ${brands.length} thương hiệu, ${banks.length} ngân hàng, ${dishes.length} món ăn và ${lineCount} line icon địa danh. Tải về hoặc thêm logo bằng npx vnlogos add.`)
    return seo({
      lang, path: "", description, ld: siteLd(description),
      title: t("vnlogos · Vietnamese logos and icons: brands, food, cafés, banks", "vnlogos · Logo và icon Việt Nam: thương hiệu, ẩm thực, cà phê, ngân hàng"),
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
    <main id="main" className="relative mx-auto max-w-[1180px] min-[561px]:border-x">
      <ReadingProgress color="linear-gradient(90deg, var(--vermilion), var(--gold))" thickness={2} style={{ zIndex: 60 }} />
      <Hero onSearch={heroSearch} />
      <Strip />
      <Stats />
      <Browse q={q} setQ={setQ} />
      <Collections />
      <Wall />
      <DrawnReel />
      <DotShow />
      <Ways />
      <Pulse />
      <div className="flex justify-center px-4 pt-2 text-gold" aria-hidden="true">
        <LotusDivider className="w-full max-w-[520px]" height={34} />
      </div>
      <Contribute />
      <MarginNotes notes={NOTES} />
      <SponsorRail />
      <OfferFloat />
    </main>
  )
}
