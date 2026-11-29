// The bronze-drum mark, inlined so it takes the text colour and follows the theme.
import favicon from "../../../public/assets/favicon.svg?raw"
import { cn } from "@/lib/utils"

const INNER = (favicon.match(/<g[\s\S]*<\/g>/)?.[0] || "").replace(/\n\s*/g, "")

export function DrumMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg className={cn("shrink-0", className)} viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" dangerouslySetInnerHTML={{ __html: INNER }} />
  )
}
