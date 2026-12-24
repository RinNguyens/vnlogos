// The home page's section frame: a top rule with gold diamonds where it meets the side borders
// (the old .cross), the padding, and the heading block (title, lead, and an action on the right).
// A section below the fold waits, then comes in once as it is scrolled to: its `.rv` parts rise one
// after another (styles/home.css). It also knows whether it is on screen (useLive), so the loops
// inside it rest while nobody is looking.
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches

const Live = createContext(true)
/** Whether the section this is in is on screen (or near it). True on the server. */
export const useLive = () => useContext(Live)

/**
 * Watches an element. `data-rv="wait"` goes on only from the browser, and only when the element starts
 * below the fold, so the prerendered page and a page without scripts show everything. Returns whether
 * the element is near the screen.
 */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [live, setLive] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return
    let enter: IntersectionObserver | undefined
    if (!reducedMotion() && el.getBoundingClientRect().top > innerHeight * 0.92) {
      el.dataset.rv = "wait"
      enter = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.rv = "in"; enter!.disconnect() } }, { rootMargin: "0px 0px -12% 0px" })
      enter.observe(el)
    }
    const near = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "160px 0px" })
    near.observe(el)
    return () => { enter?.disconnect(); near.disconnect() }
  }, [])
  return [ref, live] as const
}

export function Sec({ className, children, ...props }: ComponentProps<"section">) {
  const [ref, live] = useSeen<HTMLElement>()
  return (
    <section ref={ref} data-live={live ? undefined : "off"} className={cn("hm-sec hm-cross relative border-t px-4 py-11 sm:px-5 sm:py-13 lg:px-8 lg:py-16 2xl:px-12 2xl:py-20", className)} {...props}>
      <Live.Provider value={live}>{children}</Live.Provider>
    </section>
  )
}

/** The nth part of a section to come in: `<div className="rv" style={rv(1)}>`. */
export const rv = (i: number) => ({ "--rv": i }) as CSSProperties

export function SecHead({ id, title, lead, action, className }: { id: string; title: ReactNode; lead?: ReactNode; /** Sits on the right of the heading, on its last line. */ action?: ReactNode; className?: string }) {
  return (
    <div className={cn("rv mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 2xl:mb-9", className)}>
      <div className="max-w-[54rem] min-w-0">
        <h2 id={id} className="text-[clamp(26px,3.2vw,36px)] leading-[1.1] font-[650] tracking-[-0.035em] text-balance 2xl:text-[42px]">{title}</h2>
        {lead && <p className="mt-2.5 max-w-[36em] text-pretty text-muted-foreground">{lead}</p>}
      </div>
      {action}
    </div>
  )
}

/** 1234567 → "1.234.567 ₫", the same on the server and in every browser. */
export const vnd = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ₫`
