// The small controls of the logo pages (components/logo/detail.tsx), drawn as the design draws
// them: white buttons that sit on a tray, the ink button for the main download, a copy button whose
// label says what it copies and then "Copied", and the colour chip of the Information rows.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { copyText, type Action } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const FOCUS = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
const PRESS = "transition-[background-color,color,scale] active:scale-[.97] motion-reduce:transition-none motion-reduce:active:scale-100"
/** A white button on a tray: Copy SVG, Download SVG, the wide copy button under the code. */
export const TRAY_BUTTON = cn("inline-flex h-12 min-w-0 items-center justify-center gap-2 rounded-[18px] bg-card px-1.5 text-[14.5px] font-semibold whitespace-nowrap text-foreground hover:bg-accent [&_svg]:size-4 [&_svg]:flex-none", PRESS, FOCUS)
/** The one ink button of a tray: the main download. */
export const INK_BUTTON = cn("inline-flex h-12 min-w-0 items-center justify-center gap-[9px] rounded-[18px] bg-primary px-1.5 text-[14.5px] font-semibold whitespace-nowrap text-primary-foreground hover:bg-primary/85 [&_svg]:size-[17px] [&_svg]:flex-none", PRESS, FOCUS)
/** A small white chip on a tray: one file to take away. */
export const TRAY_CHIP = cn("inline-flex h-9 items-center gap-1.5 rounded-[12px] bg-card px-3 text-[13px] font-semibold text-foreground hover:bg-accent pointer-coarse:h-10 [&_svg]:size-3.5 [&_svg]:flex-none", PRESS, FOCUS)
/** A link in running text or a row: dotted under, quieter on hover. */
export const DOTTED = cn("rounded-sm underline decoration-dotted underline-offset-4 transition-colors hover:text-muted-foreground", FOCUS)
/** The buttons beside the ink one in the download tray (Copy SVG, Download SVG): they share what the ink
 *  button leaves, and go to the next row before a long label is cut. */
export const TRAY_SIDE = "min-w-fit flex-[1_1_110px]"
/**
 * The white cap of a tray (its title, its tabs, a file's name): set in 5px from the tray's edge with
 * a radius that follows the tray's 26px, so the white never runs into the white page around the tray.
 */
export const CAP = "mx-[5px] mt-[5px] rounded-[21px] bg-card"

/** How long the tray with the copied logo stays (logo.css, .cpd). */
export const DROP_MS = 2300
/** On for a moment after `mark()`: a copy button says "Copied", then goes back to its label. It counts
 *  the copies, and is 0 when off; the last of the three turns it off at once. */
export function useCopied(ms = 1600): [number, () => void, () => void] {
  const [on, setOn] = useState(0)
  const times = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const mark = () => {
    setOn(++times.current)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOn(0), ms)
  }
  return [on, mark, () => setOn(0)]
}

/**
 * A copy button that names what it copies ("Copy the command"); `onCopy` resolves to whether it did.
 * The label keeps the width of the longer of its two texts, so the buttons beside it stay put when it says "Copied".
 */
export function CopyLabel({ label, onCopy, onCopied, className, icon }: { label: string; onCopy: () => Promise<boolean>; onCopied?: () => void; className?: string; icon?: ReactNode }) {
  const t = useT()
  const [done, mark] = useCopied()
  const copied = t("Copied", "Đã chép")
  return (
    <button type="button" className={cn(TRAY_BUTTON, className)} onClick={() => { void onCopy().then((ok) => { if (ok) { mark(); onCopied?.() } }) }}>
      {done ? <CheckIcon aria-hidden="true" /> : icon ?? <CopyIcon aria-hidden="true" />}
      <span className="relative">
        <span className="invisible" aria-hidden="true">{label.length >= copied.length ? label : copied}</span>
        <span className="absolute inset-0 text-center" aria-live={onCopied ? undefined : "polite"}>{done ? copied : label}</span>
      </span>
    </button>
  )
}

/** A colour in an Information row: its swatch and hex, copied on a click. */
export function HexCopy({ hex, id }: { hex: string; id: string }) {
  const t = useT()
  const [done, mark] = useCopied()
  const track: [Action, string] = ["copy-hex", id]
  const copy = () => copyText(hex, `${t("Copied", "Đã chép")} ${hex}`, t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), track).then((ok) => { if (ok) mark() })
  return (
    <button type="button" onClick={() => { void copy() }} aria-label={t(`Copy ${hex}`, `Chép ${hex}`)} title={t(`Copy ${hex}`, `Chép ${hex}`)}
      className={cn("-mr-[9px] inline-flex h-[30px] items-center gap-2 rounded-[10px] px-[9px] transition-colors hover:bg-card focus-visible:bg-card pointer-coarse:h-9", FOCUS)}>
      <span aria-hidden="true" className="size-[18px] flex-none rounded-[6px] shadow-[inset_0_0_0_1px_var(--input)]" style={{ background: hex }} />
      <span aria-live="polite" className="font-mono text-[13px] font-medium">{done ? t("Copied", "Đã chép") : hex}</span>
    </button>
  )
}
