// The banks as logo buttons with a search box, for the pages that make a transfer QR (/qr/, /lucky-money/).
import { useEffect, useMemo, useRef, useState } from "react"
import { CheckIcon, SearchIcon } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { banks, fold } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** The banks as logo buttons, with a search box. The picked bank stays first in view. */
export function BankPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const t = useT()
  const [q, setQ] = useState("")
  const list = useRef<HTMLUListElement>(null)
  const shown = useMemo(() => {
    const f = fold(q).trim()
    return f ? banks.filter((b) => fold(`${b.id} ${b.name}`).includes(f)) : banks
  }, [q])
  useEffect(() => { list.current?.querySelector("[aria-pressed=true]")?.scrollIntoView({ block: "nearest" }) }, [])
  return (
    <div>
      <InputGroup className="h-9">
        <InputGroupAddon><SearchIcon /></InputGroupAddon>
        <InputGroupInput value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Find your bank…", "Tìm ngân hàng…")} aria-label={t("Find your bank", "Tìm ngân hàng")}
          onKeyDown={(e) => { if (e.key === "Enter" && shown[0]) { e.preventDefault(); onChange(shown[0].id); setQ("") } }} />
      </InputGroup>
      <ul ref={list} className="mt-2 grid max-h-[212px] grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-1.5 overflow-y-auto pr-1" aria-label={t("Banks", "Ngân hàng")}>
        {shown.map((b) => (
          <li key={b.id}>
            <button type="button" aria-pressed={b.id === value} onClick={() => onChange(b.id)} title={b.name}
              className={cn("relative grid h-11 w-full place-items-center rounded-lg border bg-white px-2 transition-colors hover:border-foreground/40", b.id === value && "border-foreground ring-2 ring-foreground/15")}>
              <img src={`/logos/${b.logos.color!.file}`} alt={b.name} loading="lazy" className="max-h-[18px] max-w-full" />
              {b.id === value && <CheckIcon className="absolute top-1 right-1 size-3 text-black" aria-hidden="true" />}
            </button>
          </li>
        ))}
        {!shown.length && <li className="col-span-full text-[13px] text-muted-foreground">{t(`No bank called “${q}”.`, `Không có ngân hàng “${q}”.`)}</li>}
      </ul>
    </div>
  )
}
