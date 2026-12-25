// Find a logo or icon already in the library and pick it for a sponsor card (/sponsor/done/).
// The value is the file's path on the site ("/logos/brands/grab.png"); the Worker checks that the
// file exists before it puts the card up.
import { SearchIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { SponsorLogo } from "@/components/site/sponsor-card"
import { Input } from "@/components/ui/input"
import { banks, brands, dishes } from "@/lib/data"
import { lines } from "@/lib/lines"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Pick = { src: string; name: string; group: string; words: string }

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase()

const PICKS: Pick[] = [
  ...brands.map((b) => ({ src: `/logos/${b.logo.file}`, name: b.name, group: "brand", words: fold([b.id, b.name, ...b.aliases].join(" ")) })),
  ...banks.flatMap((b) => {
    const f = b.logos.color ?? b.logos.mono
    return f ? [{ src: `/logos/${f.file}`, name: b.name, group: "bank", words: fold(`${b.id} ${b.name}`) }] : []
  }),
  ...dishes.map((d) => ({ src: `/logos/${d.logos.icon.file}`, name: d.name, group: "dish", words: fold(`${d.id} ${d.name} ${d.english}`) })),
  ...lines.map((l) => ({ src: `/logos/${l.logo.file}`, name: l.name, group: "line", words: fold(`${l.id} ${l.name} ${l.provinceName}`) })),
]

export function LogoPicker({ value, onChange }: { value: string; onChange: (src: string) => void }) {
  const t = useT()
  const [q, setQ] = useState("")
  const found = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean)
    if (!words.length) return []
    return PICKS.filter((p) => words.every((w) => p.words.includes(w))).slice(0, 18)
  }, [q])
  const chosen = PICKS.find((p) => p.src === value)
  const label = { brand: t("Brand", "Thương hiệu"), bank: t("Bank", "Ngân hàng"), dish: t("Dish", "Món ăn"), line: t("Line icon", "Line icon") }

  return (
    <div className="grid gap-3">
      <label className="relative block">
        <span className="sr-only">{t("Search the library", "Tìm trong thư viện")}</span>
        <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Your brand's name, e.g. Grab, Vietcombank…", "Tên thương hiệu của bạn, ví dụ Grab, Vietcombank…")} className="h-11 pl-10" />
      </label>
      {chosen && (
        <p className="flex items-center gap-3 rounded-[19px] bg-well p-2.5 text-[13.5px]">
          <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-card"><SponsorLogo src={chosen.src} className="size-10" /></span>
          <span><b className="font-semibold">{chosen.name}</b> <span className="text-muted-foreground">· {label[chosen.group as keyof typeof label]} · {t("picked", "đã chọn")}</span></span>
        </p>
      )}
      {q && (found.length ? (
        <ul role="listbox" aria-label={t("Logos found", "Logo tìm thấy")} className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {found.map((p) => (
            <li key={p.src} role="option" aria-selected={p.src === value}>
              <button type="button" onClick={() => onChange(p.src)}
                className={cn("flex h-full w-full flex-col items-center gap-1.5 rounded-[17px] bg-well p-2 text-center transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
                  p.src === value && "ring-2 ring-foreground")}>
                <span className="grid h-12 place-items-center"><SponsorLogo src={p.src} className="size-11" /></span>
                <span className="line-clamp-2 text-[11.5px] leading-tight">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13.5px] text-muted-foreground">{t("Not in the library yet. Upload your logo instead.", "Chưa có trong thư viện. Hãy tải logo của bạn lên.")}</p>
      ))}
    </div>
  )
}
