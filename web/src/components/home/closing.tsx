// The closing call: an ink tray with the vnlogos drum set in the middle of its top edge, the last
// word and the two buttons, and under them a pit where small logos fall and pile up (pit.ts).
// The logos jump when the mouse comes in; a click in the box or on the drum adds a handful, until the
// box is full. They pass behind the words, which stand on a soft patch of the card (.hp-over).
import { memo } from "react"
import { DrumMark } from "@/components/site/drum"
import { ALL, flagCount, techCount } from "@/lib/data"
import { LOCALE, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { InstallCopy, LibraryButton, num } from "./cta"
import { PickArt } from "./pick-art"
import type { Pick, Picks } from "./picks"
import { usePit } from "./pit"

/** One logo. A full box has hundreds, so a click draws only the new ones. */
const Logo = memo(({ p, i, pop, at }: { p: Pick; i: number; pop: (i: number) => void; at: (i: number) => string | undefined }) => (
  <button type="button" tabIndex={-1} title={p.name} onClick={() => pop(i)} className="hp-lg" style={{ transform: at(i) }}>
    <PickArt p={p} size={24} className={cn("size-6 object-contain", p.kind === "brand" && "rounded-[6px]", p.kind === "bank" && "rounded-full")} />
  </button>
))
Logo.displayName = "Logo"

export function Closing({ picks }: { picks: Picks }) {
  const t = useT()
  const total = num(ALL + techCount + flagCount, LOCALE[useLang()])
  const pool = picks.pit
  const { el, items, pop, seed, pour, hop, kick, at } = usePit(pool.length)
  const more = t("Drop more logos", "Thả thêm logo")
  return (
    <section aria-labelledby="closing-title" className="relative mt-24 rounded-[34px] bg-primary p-2 md:mt-[148px]">
      <button type="button" onClick={seed} aria-label={`vnlogos: ${more}`} title={more}
        className="hp-seed absolute top-1 left-1/2 z-[3] -mt-[38px] -ml-[38px] grid size-[76px] place-items-center rounded-full border-8 border-primary bg-card text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <DrumMark size={50} />
      </button>
      <div onPointerEnter={hop} onPointerMove={kick} className="relative overflow-hidden rounded-[27px] bg-card px-5 pt-14 md:pt-[72px]">
        {/* The logos are for the pointer; the keyboard and screen readers have the drum. */}
        <div ref={el} aria-hidden="true" onClick={pour} className="absolute inset-0">
          {items.map((it, i) => <Logo key={it.k} p={pool[it.p]} i={i} pop={pop} at={at} />)}
        </div>
        <div className="hp-over relative mx-auto flex w-fit flex-col items-center gap-3.5 text-center">
          <h2 id="closing-title" className="text-[30px] leading-[1.15] font-bold tracking-[-0.9px] md:text-4xl">{t("Take the whole set with you", "Lấy cả bộ về dùng")}</h2>
          <p className="max-w-[440px] text-base leading-[25px] font-medium text-balance text-muted-foreground">
            {t(`One command puts ${total} logos and icons in your project. When a release adds more, an update brings them.`, `Một lệnh là có ${total} logo và icon trong dự án. Bản mới thêm gì, cập nhật là có.`)}
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <LibraryButton />
            <InstallCopy className="bg-(--hp-tint) hover:bg-accent" logos={picks.burst} />
          </div>
        </div>
        <div className="h-[92px] md:h-[118px]" />
      </div>
    </section>
  )
}
