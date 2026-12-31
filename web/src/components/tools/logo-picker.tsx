// Search every bank, brand and tech logo and pick one: used by /check/ and /backdrop/.
import { useMemo, useState } from "react"
import { SearchIcon } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { ItemIcon } from "@/components/site/palette"
import { SiteLink } from "@/components/site/site-link"
import { search } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { useMissedSearch } from "@/lib/missed-search"
import { POOL, refOf } from "@/lib/logo-library"

/** `offer`: the references shown while nothing is typed. */
export function LogoPicker({ offer, onPick, label }: { offer: string[]; onPick: (ref: string) => void; label?: string }) {
  const t = useT()
  const [q, setQ] = useState("")
  const results = useMemo(() => (q.trim() ? search(q, POOL).slice(0, 8) : POOL.filter((it) => offer.includes(refOf(it)))), [q, offer])
  useMissedSearch(q, Boolean(q.trim()) && results.length === 0)
  const pick = (ref: string) => { onPick(ref); setQ("") }
  return (
    <div>
      <InputGroup className="h-11">
        <InputGroupAddon className="pl-3.5"><SearchIcon /></InputGroupAddon>
        <InputGroupInput value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Vietcombank, MoMo, GitHub…", "Vietcombank, MoMo, GitHub…")} aria-label={label ?? t("Search for a logo", "Tìm logo")}
          onKeyDown={(e) => { if (e.key === "Enter" && results.length) { e.preventDefault(); pick(refOf(results[0])) } }} />
      </InputGroup>
      <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={q.trim() ? t("Search results", "Kết quả tìm") : t("Suggestions", "Gợi ý")}>
        {results.map((it) => (
          <li key={it.key}>
            <button type="button" onClick={() => pick(refOf(it))}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-muted pr-3.5 pl-2.5 text-[13.5px] font-semibold transition-[background-color,scale] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] motion-reduce:transition-none">
              <ItemIcon it={it} size={22} />
              <span className="max-w-[150px] truncate">{it.name}</span>
            </button>
          </li>
        ))}
        {q.trim() && !results.length && <li className="text-[13px] text-muted-foreground">{t(`Nothing for “${q}”.`, `Không có “${q}”.`)} <SiteLink to="request/" className="underline underline-offset-3">{t("Request it", "Yêu cầu thêm")}</SiteLink></li>}
      </ul>
    </div>
  )
}
