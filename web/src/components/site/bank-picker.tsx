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
  // Only the list scrolls to the picked bank: scrollIntoView would move the page too, which on a phone opened it halfway down.
  useEffect(() => {
    const box = list.current, on = box?.querySelector("[aria-pressed=true]")
    if (!box || !on) return
    const b = box.getBoundingClientRect(), r = on.getBoundingClientRect()
    if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - 6
  }, [])
  return (
    <div>
      <InputGroup className="h-11">
        <InputGroupAddon className="pl-3.5"><SearchIcon /></InputGroupAddon>
        <InputGroupInput value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Find your bank…", "Tìm ngân hàng…")} aria-label={t("Find your bank", "Tìm ngân hàng")}
          onKeyDown={(e) => { if (e.key === "Enter" && shown[0]) { e.preventDefault(); onChange(shown[0].id); setQ("") } }} />
      </InputGroup>
      {/* The logos are drawn for a light ground, so each stands on a white plate, in both themes, on a small tray. */}
      <div className="mt-2 overflow-hidden rounded-[19px] bg-muted">
        <ul ref={list} className="grid max-h-[232px] scroll-py-1.5 grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-1.5 overflow-y-auto p-1.5 [scrollbar-width:thin]" aria-label={t("Banks", "Ngân hàng")}>
          {shown.map((b) => (
            <li key={b.id}>
              <button type="button" aria-pressed={b.id === value} onClick={() => onChange(b.id)} title={b.name}
                className={cn("relative grid h-12 w-full place-items-center rounded-[14px] bg-plate px-2.5 transition-[box-shadow,scale] outline-none hover:shadow-[0_0_0_2px_var(--input)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] motion-reduce:transition-none",
                  b.id === value && "shadow-[0_0_0_2px_var(--foreground)] hover:shadow-[0_0_0_2px_var(--foreground)]")}>
                <img src={`/logos/${b.logos.color!.file}`} alt={b.name} loading="lazy" className="max-h-[18px] max-w-full" />
                {b.id === value && <CheckIcon className="absolute top-1.5 right-1.5 size-3 text-black" strokeWidth={3} aria-hidden="true" />}
              </button>
            </li>
          ))}
          {!shown.length && <li className="col-span-full px-2.5 py-2 text-[13px] text-muted-foreground">{t(`No bank called “${q}”.`, `Không có ngân hàng “${q}”.`)}</li>}
        </ul>
      </div>
    </div>
  )
}
