// The pieces the ecosystem pages share (/group/<id>/, /tech/group/<id>/ and the list at /groups/), so
// the two are one design: the page's column, the tray with white cards on it, the pills of a head
// card and a figure on its own card.
import type { ReactNode } from "react"
import { FRAME } from "@/components/logo/parts"
import { cn } from "@/lib/utils"

/** The entrance of the page's pieces (the keyframes are in EcoMain). Off under reduced motion. */
export const RISE = "motion-safe:animate-[eco-in_.5s_cubic-bezier(.2,.8,.2,1)_both]"
const KEYFRAMES = "@keyframes eco-in{from{opacity:0;transform:translateY(14px)}}"

/**
 * The column: the header's own padding, so the trays end where the brand and the search button do.
 * With the frame `eco` asks for (styles.css) that is 52px to 1388px on a 1440px screen.
 */
export const COLUMN = "px-4 max-[359px]:px-3 sm:px-6 2xl:px-12"

/** The page: `eco` names the column for the header (styles.css reads a class on <main>). */
export function EcoMain({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <main id="main" className={cn(FRAME, "eco")}>
      <style>{KEYFRAMES}</style>
      <div className={cn(COLUMN, "pt-3.5 pb-12 md:pb-16 lg:pt-[22px]", className)}>{children}</div>
    </main>
  )
}

/** A tray and a white card on it: a card stands 8px in from the tray's edge, never against it. */
export const TRAY = "rounded-[34px] bg-muted p-2"
export const CARD = "rounded-[27px] bg-card"

export const FOCUS = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
/** A link or button in the row under a head card's text, in the tray's colour. */
export const PILL = cn("inline-flex h-10 items-center gap-1.5 rounded-full bg-muted px-[15px] text-sm font-semibold transition-[background-color,scale] hover:bg-accent active:scale-[.97] max-sm:h-11 [&_svg]:size-4 [&_svg]:flex-none", FOCUS)
/** The one filled pill of the row. */
export const PILL_INK = cn("inline-flex h-10 items-center rounded-full bg-primary px-[17px] text-sm font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-primary/85 active:scale-[.97] max-sm:h-11", FOCUS)

/** Small print under a block: a source, a notice. */
export const NOTE = "text-[13px] leading-[19px] font-medium text-muted-foreground text-pretty [&_a]:underline [&_a]:decoration-dotted [&_a]:underline-offset-3 [&_a:hover]:text-foreground"

/** One figure on its own card: the value large, what it counts under it. `small` is for a date. */
export function Figure({ value, label, small }: { value: string; label: string; small?: boolean }) {
  return (
    <div className={cn(CARD, "flex flex-auto flex-col-reverse justify-center px-[22px] py-3.5")}>
      <dt className="text-[13.5px] leading-[19px] font-medium text-muted-foreground first-letter:uppercase">{label}</dt>
      <dd className={cn("font-bold tabular-nums", small ? "text-[21px] leading-[30px] tracking-[-.4px]" : "text-[34px] leading-[38px] tracking-[-1px]")}>{value}</dd>
    </div>
  )
}
