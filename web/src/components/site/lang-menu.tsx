// The header's language control: the page's language code on a button, opening a menu of the
// languages this page is in (all six on the wide pages, English and Vietnamese elsewhere), each a
// plain link to the same page in that language, beside its flag. Drawn like the theme menu beside it.
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { useRouterState } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"
import { LangFlag } from "@/components/site/lang-flag"
import { LANG_NAME, LANG_TAG, langPath, pageLangs, stripLang, useLang, useT, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** The same page in each language this page is in, with the query (?code=&t= on an order's page) and the hash (#brand= on /claim/). */
export function useLangLinks(): [Lang, string][] {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  // Added after the first render: prerendered pages have none, and the hydrated link must match them.
  const searchStr = useRouterState({ select: (s) => s.location.searchStr })
  const hash = useRouterState({ select: (s) => s.location.hash })
  const [tail, setTail] = useState("")
  useEffect(() => setTail(searchStr + (hash && `#${hash}`)), [searchStr, hash])
  return pageLangs(stripLang(pathname)).map((l) => [l, langPath(l, pathname) + tail])
}

export function LangMenu({ className }: { className?: string }) {
  const t = useT()
  const lang = useLang()
  const links = useLangLinks()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const items = useRef<(HTMLAnchorElement | null)[]>([])
  const label = t(`Language: ${LANG_NAME[lang]}`, `Ngôn ngữ: ${LANG_NAME[lang]}`)

  useEffect(() => {
    if (!open) return
    items.current[links.findIndex(([l]) => l === lang)]?.focus()
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener("pointerdown", away)
    return () => document.removeEventListener("pointerdown", away)
  }, [open]) // focus the current language once, on opening

  const keys = (e: ReactKeyboardEvent) => {
    const i = items.current.findIndex((el) => el === document.activeElement)
    const go = (n: number) => { e.preventDefault(); items.current[(n + links.length) % links.length]?.focus() }
    if (e.key === "ArrowDown") go(i + 1)
    else if (e.key === "ArrowUp") go(i - 1)
    else if (e.key === "Home") go(0)
    else if (e.key === "End") go(links.length - 1)
    else if (e.key === "Escape" || e.key === "Tab") { if (e.key === "Escape") e.preventDefault(); setOpen(false); btn.current?.focus() }
  }

  return (
    <div ref={box} className={cn("relative", className)}>
      <button ref={btn} type="button" onClick={() => setOpen((v) => !v)} aria-haspopup="menu" aria-expanded={open} aria-label={label} title={label}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true) } }}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        <LangFlag lang={lang} />{lang.toUpperCase()}
      </button>
      {open && (
        <div role="menu" aria-label={t("Language", "Ngôn ngữ")} onKeyDown={keys}
          className="tm-menu absolute top-11 right-0 z-50 w-44 origin-top-right rounded-xl border bg-popover p-1.5 shadow-[0_20px_40px_-16px_rgb(0_0_0/.5)]">
          {links.map(([l, to], i) => {
            const on = l === lang
            return (
              <a key={l} ref={(el) => { items.current[i] = el }} href={to} role="menuitemradio" aria-checked={on} tabIndex={on ? 0 : -1}
                hrefLang={LANG_TAG[l]} lang={LANG_TAG[l]} onClick={() => setOpen(false)}
                className={cn("flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] outline-none hover:bg-accent focus-visible:bg-accent", on && "font-medium")}>
                <LangFlag lang={l} />
                <span className="flex-1">{LANG_NAME[l]}</span>
                {on && <CheckIcon className="size-4 text-gold" aria-hidden="true" />}
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
