// The pieces the site's ordinary pages are built from (icons, payments, skills, requests, sponsoring,
// orders…), in the measures of the designed pages: the column, the head of a page and of a section,
// the tray with white cards on it, and the pills. A white card stands on a tray, never straight on
// the white page, where it would not show.
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** The side padding of a page: the header's own, so both start and end on the same lines. */
export const PAGE_X = "px-4 max-[359px]:px-3 sm:px-6 2xl:px-12"
/** <main> of a page in the 1216px column (`pg` tells styles.css how wide the header should be). */
export const PAGE = cn("pg frame mx-auto max-w-frame pb-18 font-medium", PAGE_X)

export const FOCUS = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

/** The soft ground, and a white card on it, 8px in from its edge. The small pair is for a side block. */
export const TRAY = "rounded-[34px] bg-muted p-2"
export const CARD = "rounded-[27px] bg-card"
export const TRAY_SM = "rounded-[28px] bg-muted p-1.5"
export const CARD_SM = "rounded-[22px] bg-card"
/** A quiet ground inside a white card: a preview, a note, a list. */
export const WELL = "rounded-[19px] bg-well"

const PILL_BASE = cn("inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-[18px] text-[14.5px] font-semibold transition-[background-color,color,scale] active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-4 [&_svg]:flex-none", FOCUS)
/** The main action, in ink. */
export const PILL_INK = cn(PILL_BASE, "bg-primary text-primary-foreground hover:bg-primary/85")
/** Another action, on the white page or a white card. */
export const PILL = cn(PILL_BASE, "bg-muted text-foreground hover:bg-accent")
/** Another action, on a tray. */
export const PILL_ON_TRAY = cn(PILL_BASE, "bg-card text-foreground hover:bg-card/60")

/** Small print. */
export const NOTE = "text-[13px] leading-[19px] font-medium text-muted-foreground text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a:hover]:text-foreground"

/** The quiet line over a title. */
export const Label = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("text-[13.5px] leading-5 font-semibold text-muted-foreground", className)}>{children}</p>
)

/** The top of a page: label, title, lead, a row of buttons, and anything that stands to its right. */
export function PageTop({ id, label, title, lead, actions, aside, className }: {
  id?: string; label?: ReactNode; title: ReactNode; lead?: ReactNode; actions?: ReactNode; aside?: ReactNode; className?: string
}) {
  return (
    <section aria-labelledby={id} className={cn("flex flex-wrap items-end gap-x-11 gap-y-7 pt-[42px]", className)}>
      <div className="min-w-0 flex-[1.5_1_480px] max-[560px]:basis-full">
        {label && <Label>{label}</Label>}
        <h1 id={id} className="mt-1.5 max-w-[22ch] text-[34px] leading-[1.08] font-bold tracking-[-1.4px] text-balance min-[861px]:text-[46px]">{title}</h1>
        {lead && <div className="mt-4 max-w-[64ch] text-[17px] leading-7 text-pretty text-muted-foreground">{lead}</div>}
        {actions && <div className="mt-5 flex flex-wrap gap-2">{actions}</div>}
      </div>
      {aside && <div className="min-w-0 flex-[1_1_332px]">{aside}</div>}
    </section>
  )
}

/** The head of a section, 88px below the block above it. */
export function SectionTop({ id, label, title, lead, className }: { id?: string; label?: ReactNode; title: ReactNode; lead?: ReactNode; className?: string }) {
  return (
    <div className={cn("pt-[88px] pb-[26px] max-md:pt-14 max-md:pb-5", className)}>
      {label && <Label>{label}</Label>}
      <h2 id={id} className="mt-1 text-[clamp(26px,3.2vw,34px)] leading-[1.15] font-bold tracking-[-.9px] text-balance">{title}</h2>
      {lead && <div className="mt-2.5 max-w-[68ch] text-base leading-[26px] text-pretty text-muted-foreground">{lead}</div>}
    </div>
  )
}
