// The header's one theme control: a button whose icon shows what is picked (sun, moon, or a screen
// for "follow the device"), opening a small menu of the three. The icon is chosen by CSS from
// data-theme-pick on <html>, which the theme script sets before the first paint, so a reload never
// flashes the wrong one. Picking a theme that changes the page spreads it from the button as a
// growing circle (a view transition), as the old Theme Reveal switch did; reduced motion skips it.
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { CheckIcon } from "lucide-react"
import { useT } from "@/lib/i18n"
import { setTheme, useTheme, useThemePick, type ThemePick } from "@/lib/theme"
import { cn } from "@/lib/utils"

const css = `
html.tm-run::view-transition-old(root),html.tm-run::view-transition-new(root){animation:none;mix-blend-mode:normal}
.tm-ico{display:none}
html:not([data-theme-pick]) .tm-ico-dark,html[data-theme-pick=dark] .tm-ico-dark,html[data-theme-pick=light] .tm-ico-light,html[data-theme-pick=system] .tm-ico-system{display:block}
.tm-menu{animation:tm-in .16s cubic-bezier(.2,.9,.3,1)}
@keyframes tm-in{from{opacity:0;transform:translateY(-4px) scale(.97)}}
@media (prefers-reduced-motion:reduce){.tm-menu{animation:none}}
`

function Sun({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="currentColor" stroke="none" /><path d="M12 1.8v2M12 20.2v2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M1.8 12h2M20.2 12h2M4.8 19.2l1.4-1.4M17.8 6.2l1.4-1.4" /></svg>
}
function Moon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M20.4 14.6A8.5 8.5 0 0 1 9.4 3.6a8.5 8.5 0 1 0 11 11Z" /></svg>
}
function Screen({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>
}

const ICON = { light: Sun, dark: Moon, system: Screen } as const
const ORDER: ThemePick[] = ["light", "dark", "system"]

export function ThemeMenu({ className }: { className?: string }) {
  const t = useT()
  const pick = useThemePick()
  const theme = useTheme()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])

  const names: Record<ThemePick, string> = { light: t("Light", "Sáng"), dark: t("Dark", "Tối"), system: t("Same as device", "Theo máy") }
  const label = t(`Theme: ${names[pick]}`, `Giao diện: ${names[pick]}`)

  useEffect(() => {
    if (!open) return
    items.current[ORDER.indexOf(pick)]?.focus()
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener("pointerdown", away)
    return () => document.removeEventListener("pointerdown", away)
  }, [open]) // focus the picked item once, on opening

  const choose = (next: ThemePick) => {
    setOpen(false)
    btn.current?.focus()
    if (next === pick) return
    const paintsNew = (next === "system" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : next) !== theme
    if (!paintsNew || !("startViewTransition" in document) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setTheme(next)
    const r = btn.current!.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const root = document.documentElement
    root.classList.add("tm-run")
    const run = document.startViewTransition(() => setTheme(next))
    run.ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 560, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" })
    }, () => {})
    run.finished.finally(() => root.classList.remove("tm-run"))
  }

  const keys = (e: ReactKeyboardEvent) => {
    const i = items.current.findIndex((el) => el === document.activeElement)
    const go = (n: number) => { e.preventDefault(); items.current[(n + ORDER.length) % ORDER.length]?.focus() }
    if (e.key === "ArrowDown") go(i + 1)
    else if (e.key === "ArrowUp") go(i - 1)
    else if (e.key === "Home") go(0)
    else if (e.key === "End") go(ORDER.length - 1)
    else if (e.key === "Escape" || e.key === "Tab") { if (e.key === "Escape") e.preventDefault(); setOpen(false); btn.current?.focus() }
  }

  return (
    <div ref={box} className={cn("relative", className)}>
      <style href="vn-theme-menu" precedence="default">{css}</style>
      {/* Drawn at 36px; the after: box makes the tap target 44px. */}
      <button ref={btn} type="button" onClick={() => setOpen((v) => !v)} aria-haspopup="menu" aria-expanded={open} aria-label={label} title={label}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true) } }}
        className="relative inline-flex size-9 items-center justify-center rounded-full text-muted-foreground after:absolute after:-inset-1 transition-colors hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        <Sun className="tm-ico tm-ico-light size-[18px]" />
        <Moon className="tm-ico tm-ico-dark size-[17px]" />
        <Screen className="tm-ico tm-ico-system size-[17px]" />
      </button>
      {open && (
        <div role="menu" aria-label={t("Theme", "Giao diện")} onKeyDown={keys}
          className="tm-menu absolute top-11 right-0 z-50 w-48 origin-top-right rounded-xl border bg-popover p-1.5 shadow-[0_20px_40px_-16px_rgb(0_0_0/.5)]">
          {ORDER.map((k, i) => {
            const Icon = ICON[k], on = k === pick
            return (
              <button key={k} ref={(el) => { items.current[i] = el }} type="button" role="menuitemradio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => choose(k)}
                className={cn("flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] outline-none hover:bg-accent focus-visible:bg-accent", on && "font-medium")}>
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                <span className="flex-1">{names[k]}</span>
                {on && <CheckIcon className="size-4 text-gold" aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
