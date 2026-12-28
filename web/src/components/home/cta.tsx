// The two buttons the hero and the closing call share: the way into the library, and the install
// command, copied on click (with the package manager picked in the docs, npm until then). A copy
// sends logos flying out of the button (burst.tsx).
import { useRef, useState } from "react"
import { DROP_MS, useCopied } from "@/components/logo/controls"
import { ADD, usePm } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Burst, CopyTick } from "./burst"
import type { Pick } from "./picks"
import { reducedMotion } from "./section"

export const BTN = "inline-flex h-[46px] items-center rounded-[18px] outline-none transition-[background-color,scale] duration-150 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] motion-reduce:transition-none"
/** The ink button, at any size. */
export const INK = "bg-primary text-primary-foreground hover:bg-primary/85"

/** A count as the page's language writes it: 3104 is "3,104" in English and "3.104" in Vietnamese. */
export const num = (n: number, locale: string) => n.toLocaleString(locale)

export function LibraryButton() {
  const t = useT()
  return <SiteLink to="logos/" className={cn(BTN, INK, "px-[22px] text-[15px] font-semibold")}>{t("Browse the library", "Xem thư viện")}</SiteLink>
}

/** `logos`: the ones that fly out when the command is copied. */
export function InstallCopy({ className, logos }: { className?: string; logos: Pick[] }) {
  const t = useT()
  const cmd = `${ADD[usePm()]} vnlogos`
  // `on` counts the copies, so a second click starts the flight over.
  const [on, mark] = useCopied(DROP_MS)
  const [room, setRoom] = useState(0)
  const btn = useRef<HTMLButtonElement>(null)
  const warm = useRef(false)
  // The pointer or the focus is on the button: fetch the logos, so they are there at the click.
  const ready = () => {
    if (warm.current) return
    warm.current = true
    for (const p of logos) new Image().src = p.src
  }
  const copy = async () => {
    if (!(await copyText(cmd, "", t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-code", "home"]))) return
    const el = btn.current
    // From the icon to the window's edge, less half of a turned logo.
    if (el) setRoom(document.documentElement.clientWidth - el.getBoundingClientRect().right + 26 - 22)
    if (!reducedMotion()) el?.animate([{ scale: 1 }, { scale: 0.93, offset: 0.22 }, { scale: 1.04, offset: 0.55 }, { scale: 1 }], { duration: 500, easing: "cubic-bezier(.3, .8, .3, 1)" })
    mark()
  }
  return (
    <button ref={btn} type="button" className={cn(BTN, "relative gap-2.5 px-[18px] font-mono text-sm font-medium", on > 0 && "z-10", className)}
      onClick={() => { void copy() }} onPointerEnter={ready} onFocus={ready}>
      <span>{cmd}</span>
      <span className="sr-only">, {t("Copy the command", "Chép lệnh")}</span>
      <CopyTick key={`tick-${on}`} on={on > 0} />
      {on > 0 && <Burst key={on} logos={logos} room={room} />}
      <span className="sr-only" role="status">{on > 0 && t("Copied", "Đã chép")}</span>
    </button>
  )
}
