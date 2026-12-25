// The blocks the pages with a form share (requests, official pages, commissions): a section with its
// head on the left and its tray on the right, lists of what is and isn't included, numbered steps,
// questions, a quiet note, a table, and the choice cards and tick box of the forms. The two guides
// (skills, building for Vietnam) use its sections and table too.
import { CheckIcon, XIcon } from "lucide-react"
import type { ReactNode } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CARD, CARD_SM, SectionTop, TRAY, TRAY_SM } from "@/components/site/page-kit"
import { cn } from "@/lib/utils"

/** A section: its head, then what it holds, full width. */
export function Section({ id, label, title, lead, children }: { id: string; label?: ReactNode; title: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="scroll-mt-5">
      <SectionTop id={`h-${id}`} label={label} title={title} lead={lead} />
      {children}
    </section>
  )
}

/** A section with its head on the left and one block on the right, as the licence page's full text. */
export function SideSection({ id, label, title, lead, children }: { id: string; label?: ReactNode; title: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="grid scroll-mt-5 grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 pt-[88px] max-md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
      <SectionTop id={`h-${id}`} label={label} title={title} lead={lead} className="pt-0 pb-0 max-md:pt-0 max-md:pb-0" />
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Ticks({ items, icon }: { items: ReactNode[]; icon: "check" | "x" }) {
  const Icon = icon === "check" ? CheckIcon : XIcon
  return (
    <ul className={cn(CARD, "grid content-start gap-3.5 p-6 max-sm:p-5")}>
      {items.map((x, i) => (
        <li key={i} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3 text-[15px] leading-[23px]">
          <span aria-hidden="true" className="grid size-[22px] place-items-center rounded-full bg-muted"><Icon className="size-3" /></span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  )
}

/** What is included ("check") or not ("x"): two white cards on a tray. */
export const TickPair = ({ left, right, icon = "check" }: { left: ReactNode[]; right: ReactNode[]; icon?: "check" | "x" }) => (
  <div className={cn(TRAY, "grid gap-2 md:grid-cols-2")}>
    <Ticks items={left} icon={icon} />
    <Ticks items={right} icon={icon} />
  </div>
)

/** Numbered steps, a white card each. `className` sets the columns. */
export const Steps = ({ items, className }: { items: [string, ReactNode][]; className?: string }) => (
  <ol className={cn(TRAY, "grid gap-2", className)}>
    {items.map(([b, s], i) => (
      <li key={b} className={cn(CARD, "flex flex-col p-5")}>
        <span aria-hidden="true" className="grid size-[30px] place-items-center rounded-full bg-muted text-[13px] font-bold tabular-nums">{i + 1}</span>
        <b className="mt-4 text-base leading-6 font-bold">{b}</b>
        <span className="mt-1 text-[14px] leading-[21px] text-muted-foreground [&_code]:font-mono [&_code]:text-[0.92em] [&_code]:text-foreground">{s}</span>
      </li>
    ))}
  </ol>
)

/** Questions, the first one open. */
export const Faq = ({ items }: { items: [string, ReactNode][] }) => (
  <Accordion type="multiple" defaultValue={["q0"]}>
    {items.map(([q, a], i) => (
      <AccordionItem key={i} value={`q${i}`}>
        <AccordionTrigger>{q}</AccordionTrigger>
        <AccordionContent>{a}</AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
)

/** Said in place of a form, when there is none to show. */
export const Notice = ({ children }: { children: ReactNode }) => (
  <p className="rounded-[28px] bg-muted p-6 text-[15px] leading-6 text-muted-foreground max-sm:p-5">{children}</p>
)

/** The white card a form stands on, on its tray. */
export const FORM_CARD = cn(CARD, "p-7 max-sm:p-4")
export const FIELD_LABEL = "text-[14.5px] leading-5 font-semibold"
export const HINT = "text-[13px] leading-[19px] text-muted-foreground"
export const FORM_ERROR = "rounded-[14px] bg-destructive/10 px-4 py-3 text-[14px] leading-5 font-semibold text-destructive"
export const TICK_BOX = "mt-0.5 size-[18px] shrink-0 accent-primary"

/** A pick of one: a tray whose chosen option is white. */
export const CHOICES = "grid gap-1 rounded-[20px] bg-muted p-1.5"
export const CHOICE = "relative flex cursor-pointer items-start gap-2.5 rounded-[15px] p-3.5 leading-5 font-medium transition-colors hover:bg-accent has-[[data-state=checked]]:bg-card has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50"
export const CHOICE_DOT = "mt-0.5 border-muted-foreground bg-card focus-visible:ring-0 data-[state=checked]:border-primary data-[state=checked]:bg-primary"

/** A table on its tray: quiet column names, then rows on one white card. The first `mono` columns are code. */
export function DataTable({ head, rows, mono = 0 }: { head: ReactNode[]; rows: ReactNode[][]; mono?: number }) {
  return (
    <div className={TRAY_SM}>
      <div className={cn(CARD_SM, "overflow-x-auto [scrollbar-width:thin]")}>
        <table className="w-full min-w-[600px] text-left text-[15px] leading-[23px]">
          <thead className="text-[13px] leading-5 text-muted-foreground">
            <tr>{head.map((h, i) => <th key={i} className="px-5 pt-4 pb-2 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t align-top">
                {row.map((c, j) => <td key={j} className={cn("px-5 py-3", j < mono && "font-mono text-[13px] whitespace-nowrap", j === row.length - 1 && "text-muted-foreground")}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
