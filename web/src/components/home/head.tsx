// A section of the new home page and its centred heading: a title and one line under it.
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"

/** `gap` is the room above the section: the design gives each its own. */
export function Part({ gap = "pt-11 md:pt-32", className, ...props }: ComponentProps<"section"> & { gap?: string }) {
  return <section className={cn("scroll-mt-16", gap, className)} {...props} />
}

export function Head({ id, title, lead }: { id: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h2 id={id} className="text-[30px] leading-[1.15] font-bold tracking-[-0.8px] text-balance md:text-[32px]">{title}</h2>
      {lead && <p className="max-w-[40em] text-base leading-normal font-medium text-balance text-muted-foreground">{lead}</p>}
    </div>
  )
}

/** A line icon of the library in the text colour (/logos/lines/<id>.svg). */
export function LineIcon({ id, className }: { id: string; className?: string }) {
  return <span aria-hidden="true" className={cn("mask-art block size-[30px] flex-none", className)} style={{ "--m": `url("/logos/lines/${id}.svg")` } as React.CSSProperties} />
}
