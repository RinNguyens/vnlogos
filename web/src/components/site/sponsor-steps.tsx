// What the pay pages share (/sponsor/pay/, /sponsor/done/, /heritage/pay/, /order/): the steps of a
// purchase as a tray with the current one a white pill, the way back above the title, and the looks of
// a notice and of an error.
import { ArrowLeftIcon } from "lucide-react"
import type { ReactNode } from "react"
import { FOCUS } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** A quiet word inside a white card, its icon beside it. */
export const NOTICE = "flex items-start gap-2.5 rounded-[19px] bg-well px-4 py-3.5 text-[14.5px] leading-relaxed"
/** Something went wrong: the one place of these pages that is red. */
export const ALERT = "rounded-[14px] bg-destructive/10 px-3.5 py-2.5 text-[13.5px] leading-5 text-destructive"

export function BackPill({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("pt-[30px] text-sm font-semibold", className)}>
      <SiteLink to={to} className={cn("inline-flex h-11 items-center gap-1.5 rounded-full bg-muted pr-4 pl-3 transition-colors hover:bg-accent", FOCUS)}>
        <ArrowLeftIcon className="size-4" aria-hidden="true" /> {children}
      </SiteLink>
    </div>
  )
}

export function StepRow({ steps, at }: { steps: string[]; at: 1 | 2 | 3 }) {
  return (
    <ol className="mt-5 flex w-fit max-w-full flex-wrap gap-0.5 rounded-[22px] bg-muted p-1 text-[13.5px] font-semibold">
      {steps.map((s, i) => (
        <li key={s} aria-current={i + 1 === at ? "step" : undefined} className={cn("flex h-9 items-center rounded-full px-3.5 max-[400px]:px-2.5", i + 1 === at ? "bg-card text-foreground" : "text-muted-foreground")}>
          <span className="mr-1.5 tabular-nums">{i + 1 < at ? "✓" : i + 1}</span>{s}
        </li>
      ))}
    </ol>
  )
}

/** The three steps of buying a sponsor card. */
export function Steps({ at }: { at: 1 | 2 | 3 }) {
  const t = useT()
  return <StepRow at={at} steps={[t("Order", "Đặt đơn"), t("Payment", "Thanh toán"), t("Your card", "Thông tin thẻ")]} />
}
