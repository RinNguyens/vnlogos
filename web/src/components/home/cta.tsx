// The two buttons the hero and the closing call share: the way into the library, and the install
// command, copied on click (with the package manager picked in the docs, npm until then).
import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { ADD, usePm } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const BTN = "inline-flex h-[46px] items-center rounded-[18px] outline-none transition-[background-color,scale] duration-150 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] motion-reduce:transition-none"
/** The ink button, at any size. */
export const INK = "bg-primary text-primary-foreground hover:bg-primary/85"

/** A count as the page's language writes it: 3104 is "3,104" in English and "3.104" in Vietnamese. */
export const num = (n: number, locale: string) => n.toLocaleString(locale)

export function LibraryButton() {
  const t = useT()
  return <SiteLink to="logos/" className={cn(BTN, INK, "px-[22px] text-[15px] font-semibold")}>{t("Browse the library", "Xem thư viện")}</SiteLink>
}

export function InstallCopy({ className }: { className?: string }) {
  const t = useT()
  const cmd = `${ADD[usePm()]} vnlogos`
  const [done, setDone] = useState(false)
  const Icon = done ? CheckIcon : CopyIcon
  return (
    <button type="button" className={cn(BTN, "gap-2.5 px-[18px] font-mono text-sm font-medium", className)}
      onClick={async () => {
        if (!(await copyText(cmd, t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-code", "home"]))) return
        setDone(true)
        setTimeout(() => setDone(false), 1600)
      }}>
      <span>{cmd}</span>
      <span className="sr-only">, {t("Copy the command", "Chép lệnh")}</span>
      <Icon className="size-4 flex-none" aria-hidden="true" />
    </button>
  )
}
