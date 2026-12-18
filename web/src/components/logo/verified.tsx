// The mark of an official brand page: the brand proved it owns its domain (a DNS TXT record, /claim/)
// and Rin checked its files. Shown only when the brand's data has `verified` (data/brands.json or
// banks.json, added by hand after review); without it, nothing renders.
import { BadgeCheckIcon } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Verified } from "@/lib/data"
import { LOCALE, useLang, useT, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** "2026-12-12" → "12/12/2026" in Vietnamese, "12 Dec 2026" in English, each other language its own way. Read as a date in UTC, so every clock agrees. */
const day = (d: string, lang: Lang) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString(lang === "en" ? "en-GB" : LOCALE[lang], { timeZone: "UTC", day: lang === "vi" ? "2-digit" : "numeric", month: lang === "vi" ? "2-digit" : "short", year: "numeric" })

/** Beside the official-website pill on a logo page: "Official · verified by GS25 · 12 Dec 2026". */
export function VerifiedMark({ name, verified }: { name: string; verified: Verified }) {
  const t = useT()
  const when = day(verified.date, useLang())
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span tabIndex={0}
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/[.07] py-[5px] pr-3 pl-2 text-[13px] font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <BadgeCheckIcon className="size-4 text-gold" aria-hidden="true" />
          {t(<>Official<span className="text-muted-foreground"> · verified by {name}</span></>, <>Chính chủ<span className="text-muted-foreground"> · đã xác minh</span></>)}
          <time dateTime={verified.date} className="font-mono text-[11.5px] text-muted-foreground">{when}</time>
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-[18rem]">
        {t(`${name} proved it owns ${verified.domain} and sent its official files; vnlogos checked them on ${when}.`,
          `${name} đã chứng minh sở hữu ${verified.domain} và gửi file chính thức; vnlogos đã kiểm tra ngày ${when}.`)}
      </TooltipContent>
    </Tooltip>
  )
}

/** The small tick in a corner of a logo card. */
export function VerifiedTick({ className }: { className?: string }) {
  const t = useT()
  const label = t("Official, verified by the brand", "Chính chủ, đã xác minh")
  return <BadgeCheckIcon className={cn("lc-ok", className)} role="img" aria-label={label}><title>{label}</title></BadgeCheckIcon>
}
