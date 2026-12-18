// The header's theme button: one click flips between light and dark, with no menu. It shows the
// theme a click gives: a moon on the light page, a sun on the dark one. The icon is chosen by CSS from
// the "dark" class on <html>, which the theme script sets before the first paint, so a reload never
// flashes the wrong one. A pick of "system" left from the old menu still follows the device until the
// first click. The new theme spreads from the button as a growing circle (a view transition);
// reduced motion skips it.
import { useRef } from "react"
import { useT } from "@/lib/i18n"
import { setTheme, useTheme } from "@/lib/theme"
import { cn } from "@/lib/utils"

const css = `
html.tm-run::view-transition-old(root),html.tm-run::view-transition-new(root){animation:none;mix-blend-mode:normal}
.tm-ico{display:none;animation:tm-in .45s cubic-bezier(.3,1.5,.5,1)}
html.dark .tm-ico-sun,html:not(.dark) .tm-ico-moon{display:block}
@keyframes tm-in{from{opacity:0;transform:rotate(-90deg) scale(.6)}}
@media (prefers-reduced-motion:reduce){.tm-ico{animation:none}}
`

function Sun({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="currentColor" stroke="none" /><path d="M12 1.8v2M12 20.2v2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M1.8 12h2M20.2 12h2M4.8 19.2l1.4-1.4M17.8 6.2l1.4-1.4" /></svg>
}
function Moon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M20.4 14.6A8.5 8.5 0 0 1 9.4 3.6a8.5 8.5 0 1 0 11 11Z" /></svg>
}

export function ThemeToggle({ className }: { className?: string }) {
  const t = useT()
  const theme = useTheme()
  const btn = useRef<HTMLButtonElement>(null)
  const next = theme === "dark" ? "light" : "dark"
  const label = next === "light" ? t("Switch to light theme", "Chuyển sang giao diện sáng") : t("Switch to dark theme", "Chuyển sang giao diện tối")

  const flip = () => {
    if (!("startViewTransition" in document) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setTheme(next)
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

  return (
    <>
      <style href="vn-theme-toggle" precedence="default">{css}</style>
      {/* Drawn at 36px; the after: box makes the tap target 44px. */}
      <button ref={btn} type="button" onClick={flip} aria-label={label} title={label}
        className={cn("relative inline-flex size-9 items-center justify-center rounded-full text-muted-foreground after:absolute after:-inset-1 transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}>
        <Sun className="tm-ico tm-ico-sun size-[18px]" />
        <Moon className="tm-ico tm-ico-moon size-[17px]" />
      </button>
    </>
  )
}
