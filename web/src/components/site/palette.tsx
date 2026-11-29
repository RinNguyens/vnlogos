// ⌘K: search every logo and icon from any page. Accents and đ are folded, so "pho" finds Phở.
import { useEffect, useMemo, useState, useSyncExternalStore } from "react"
import { useNavigate } from "@tanstack/react-router"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { SiteLink } from "@/components/site/site-link"
import { catName, items, maskVar, search, type Item } from "@/lib/data"
import { href, useLang, useT } from "@/lib/i18n"

let open = false
let initial = ""
const subs = new Set<() => void>()
const store = { get: () => open, sub: (f: () => void) => { subs.add(f); return () => subs.delete(f) } }
export function openPalette(q = "") { initial = q; open = true; subs.forEach((f) => f()) }
function setOpen(v: boolean) { open = v; subs.forEach((f) => f()) }

export function ItemIcon({ it, size = 32 }: { it: Item; size?: number }) {
  const box = { width: size, height: size }
  if (it.kind === "line") return <span className="grid shrink-0 place-items-center rounded-md bg-muted" style={box}><span className="mask-art size-[60%] text-foreground" style={maskVar(it.line!)} /></span>
  if (it.kind === "bank")
    return <span className="grid shrink-0 place-items-center rounded-md bg-white px-1" style={{ ...box, width: size * 1.6 }}>{it.img ? <img src={it.img} alt="" className="max-h-[55%] w-auto max-w-full" /> : <b className="text-[9px] text-[#111]">{it.id.toUpperCase()}</b>}</span>
  return <img src={it.img} alt="" className="shrink-0 rounded-md" style={{ ...box, background: it.bg }} />
}

export function Palette() {
  const t = useT()
  const lang = useLang()
  const navigate = useNavigate()
  const isOpen = useSyncExternalStore(store.sub, store.get, () => false)
  const [q, setQ] = useState("")
  useEffect(() => { if (isOpen) setQ(initial) }, [isOpen])
  const results = useMemo(() => search(q).slice(0, 40), [q])
  const nLogos = items.filter((it) => it.kind !== "line").length, nIcons = items.length - nLogos

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement as HTMLElement | null)?.tagName || "")
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open ? setOpen(false) : openPalette() }
      else if (e.key === "/" && !typing && !open) {
        e.preventDefault()
        const field = document.getElementById("q")
        field ? field.focus() : openPalette()
      }
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [])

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
