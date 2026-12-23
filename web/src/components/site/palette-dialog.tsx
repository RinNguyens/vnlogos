// The ⌘K dialog itself (cmdk and its list), loaded the first time the palette opens: see palette.tsx.
import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "@tanstack/react-router"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { SiteLink } from "@/components/site/site-link"
import { ItemIcon } from "@/components/site/palette"
import { catName, items as logoItems, search } from "@/lib/data"
import { lineItems } from "@/lib/lines"
import { techItems } from "@/lib/tech"
import { href, useLang, useT } from "@/lib/i18n"

// Banks, brands, dishes, line icons and every tech logo (languages, tools, coins…); a tech item has no url of its own.
const items = [...logoItems, ...lineItems, ...techItems.map((it) => ({ ...it, url: `tech/${it.id}/` }))]

export default function PaletteDialog({ isOpen, initial, setOpen }: { isOpen: boolean; initial: string; setOpen: (v: boolean) => void }) {
  const t = useT()
  const lang = useLang()
  const navigate = useNavigate()
  const [q, setQ] = useState("")
  useEffect(() => { if (isOpen) setQ(initial) }, [isOpen, initial])
  const results = useMemo(() => search(q, items).slice(0, 40), [q])
  const nIcons = items.filter((it) => it.kind === "line").length, nLogos = items.length - nIcons

  return (
    <CommandDialog open={isOpen} onOpenChange={setOpen} title={t("Search logos", "Tìm logo")} description={t("Search every logo and icon", "Tìm mọi logo và icon")} >
      <Command shouldFilter={false}>
      <CommandInput value={q} onValueChange={setQ} placeholder={t(`Search ${nLogos} logos and ${nIcons} icons: bank, brand, dish, place…`, `Tìm trong ${nLogos} logo và ${nIcons} icon: ngân hàng, thương hiệu, món ăn, địa danh…`)} />
      <CommandList className="max-h-[min(60vh,440px)]">
        <CommandEmpty>
          {t(`No logo matches “${q}”.`, `Chưa có logo nào khớp “${q}”.`)}{" "}
          <SiteLink to={`request/?name=${encodeURIComponent(q.trim())}`} className="text-primary underline" onClick={() => setOpen(false)}>{t("Request it", "Gửi yêu cầu")}</SiteLink>
        </CommandEmpty>
        {results.length > 0 && (
          <CommandGroup>
            {results.map((it) => (
              <CommandItem key={it.key} value={it.key} onSelect={() => { setOpen(false); navigate({ to: href(lang, it.url) as never }) }} className="gap-3 py-2">
                <ItemIcon it={it} />
                <span className="flex-1 truncate font-medium">{it.name}</span>
                <span className="text-right text-xs leading-tight text-muted-foreground">
                  {catName(lang, it.group)}{it.meta && <><br />{it.meta}</>}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
      </Command>
    </CommandDialog>
  )
}
