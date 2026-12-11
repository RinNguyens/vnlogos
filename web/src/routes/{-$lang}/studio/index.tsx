// /studio/ and /vi/studio/: the catalogue. Every component as a card with its demo running, a
// search box, a filter by kind and a sort; beside it, what else vnlogos makes and who sponsors it.
// Not in the sitemap and not indexed while it is under review.
import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ChevronDownIcon, SearchIcon } from "lucide-react"
import type { ComponentProps } from "react"
import { Input } from "@/components/ui/input"
import { BitCard, catName } from "@/components/studio/bits"
import { METAS } from "@/components/studio/catalog"
import { CATS, type Cat } from "@/components/studio/kit"
import { fold } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/studio/")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "studio/", noindex: true,
      title: "Components · vnlogos Studio",
      description: vi
        ? "Component React lấy ý tưởng từ đời sống Việt: gõ Telex, lịch bloc, đèn kéo quân, gạch bông, dây điện, khói nhang. Chép code về là dùng."
        : "React components drawn from Vietnamese life: Telex typing, the tear-off calendar, the revolving lantern, cement tiles, power lines, incense smoke. Copy the code and it is yours.",
    })
  },
  component: Studio,
})

/** A native select with its own chevron, set in from the edge (the browser's sits on the border). */
function Select(props: ComponentProps<"select">) {
  return (
    <span className="relative inline-flex">
      <select {...props} className="h-9 cursor-pointer appearance-none rounded-lg border border-input bg-card pr-8.5 pl-3 text-[13px] font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50" />
      <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
    </span>
  )
}

function Studio() {
  const t = useT()
  const [q, setQ] = useState("")
  const [cat, setCat] = useState<Cat | "all">("all")
  const [sort, setSort] = useState<"new" | "az">("new")
  const want = fold(q.trim())
  const shown = METAS.filter((b) => (cat === "all" || b.cat === cat) && (!want || fold(`${b.name} ${b.id} ${b.desc[0]} ${b.desc[1]}`).includes(want)))
  if (sort === "az") shown.sort((a, b) => a.name.localeCompare(b.name))
  else shown.sort((a, b) => b.since - a.since || a.name.localeCompare(b.name))
  return (
      <main id="main" className="min-w-0 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <h1 className="mr-auto text-[30px] leading-none font-[650] tracking-[-0.03em]">Components <span className="ml-1 align-middle font-mono text-[13px] font-normal tracking-normal text-muted-foreground">{shown.length}</span></h1>
          <label className="relative w-full sm:w-[190px]">
            <span className="sr-only">{t("Search components", "Tìm component")}</span>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search…", "Tìm…")} className="h-9 bg-card pl-8.5 text-[13px] md:text-[13px]" />
          </label>
          <Select aria-label={t("Kind of component", "Loại component")} value={cat} onChange={(e) => setCat(e.target.value as Cat | "all")}>
            <option value="all">{t("All components", "Tất cả component")}</option>
            {CATS.map(([c]) => <option key={c} value={c}>{catName(t, c)}</option>)}
          </Select>
          <Select aria-label={t("Order", "Thứ tự")} value={sort} onChange={(e) => setSort(e.target.value as "new" | "az")}>
            <option value="new">{t("Newest", "Mới nhất")}</option>
            <option value="az">A–Z</option>
          </Select>
        </div>
        {shown.length
          ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{shown.map((b) => <BitCard key={b.id} meta={b} />)}</div>
          : <p className="rounded-2xl border border-dashed px-6 py-16 text-center text-muted-foreground">{t("Nothing by that name yet.", "Chưa có component nào tên như vậy.")}</p>}
      </main>
  )
}
