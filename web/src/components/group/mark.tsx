// A logo as a small square mark, for the rows and cards of the ecosystem pages: a brand's tile, a tech
// logo on its white square, a bank's round mark (its wordmark cannot be read at 28px). The class gives
// the size ("!size-7"): LogoArt's own sizes are for the logo cards.
import { LogoArt } from "@/components/site/logo-card"
import type { Member } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Mark({ entry, className }: { entry: Member; className?: string }) {
  const round = entry.kind === "bank" ? entry.e.logos.round : undefined
  if (round) return <img src={`/logos/${round.file}`} alt="" width={64} height={64} loading="lazy" decoding="async" className={cn("flex-none rounded-full", className)} />
  return <LogoArt entry={entry} className={cn("flex-none !rounded-[28%] !shadow-none [&.lc-plate]:!px-[10%] [&.lc-tech>img]:!size-[62%]", className)} />
}
