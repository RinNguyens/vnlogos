// The home page's section frame: a top rule with gold diamonds where it meets the side borders
// (the old .cross), the padding, and the eyebrow / heading / lead block, which rises in line by
// line as it scrolls into view (SenUI Scroll Reveal).
import type { ComponentProps, ReactNode } from "react"
import { ScrollReveal } from "@/components/sen/scroll-reveal"
import { cn } from "@/lib/utils"

export function Sec({ className, children, ...props }: ComponentProps<"section">) {
  return (
    <section className={cn("hm-cross relative border-t px-4 py-11 sm:px-5 sm:py-13 lg:px-8 lg:py-16 2xl:px-12 2xl:py-20", className)} {...props}>
      {children}
    </section>
  )
}

export function SecHead({ eyebrow, id, title, lead, className }: { eyebrow: ReactNode; id: string; title: ReactNode; lead?: ReactNode; className?: string }) {
  return (
    <ScrollReveal className={cn("mb-6.5 max-w-[46rem] 2xl:mb-9", className)} stagger={80} distance={18}>
      <span className="eyebrow mb-3">{eyebrow}</span>
      <h2 id={id} className="mb-2 text-[clamp(26px,3.2vw,36px)] 2xl:text-[42px] leading-[1.1] font-[650] tracking-[-0.035em] text-balance">{title}</h2>
      {lead && <p className="max-w-[36em] text-pretty text-muted-foreground">{lead}</p>}
    </ScrollReveal>
  )
}

export const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches

/** 1234567 → "1.234.567 ₫", the same on the server and in every browser. */
export const vnd = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ₫`
