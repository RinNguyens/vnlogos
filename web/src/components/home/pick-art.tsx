// One of the home page's small logos (picks.ts) as an image: a brand thumbnail on its tile colour, a
// bank's round mark, a dish icon, or a tech logo with its other file for the dark theme.
import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import type { Pick } from "./picks"

export function PickArt({ p, size, className, style, lazy }: {
  p: Pick; size: number; className?: string; style?: CSSProperties
  /** For images that wait out of sight (inside a clipped loop a lazy image would only load as it slides in). */
  lazy?: boolean
}) {
  const img = { alt: "", width: size, height: size, draggable: false, decoding: "async", loading: lazy ? "lazy" : "eager" } as const
  // Two files and the theme picks one, so neither theme sees a swap after the page opens.
  if (p.dark) return (
    <>
      <img {...img} src={p.src} style={style} className={cn("dark:hidden", className)} />
      <img {...img} src={p.dark} style={style} className={cn("hidden dark:block", className)} />
    </>
  )
  return <img {...img} src={p.src} style={p.bg ? { background: p.bg, ...style } : style} className={className} />
}
