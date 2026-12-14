// The wall (#wall): what developers said when vnlogos launched, in three columns that drift past
// slowly. Every card is a real comment from the launch post in "Vibe Code kiếm cơm"
// (content/testimonials.ts), linked to the comment itself. Hover or focus holds the drift still.
import { useState } from "react"
import { ArrowRightIcon, PauseIcon, PlayIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { THREAD, THREAD_STATS, TESTIMONIALS, type Testimonial } from "@/content/testimonials"
import { useT } from "@/lib/i18n"
import { Sec, SecHead } from "./section"

/** Avatar colours: the same name always gets the same one. */
// Each one holds white initials at 4.6:1 or more.
const HUES = ["#d43d2a", "#3474cf", "#25845b", "#966d16", "#7556cf", "#b35d21", "#23827c", "#c2417a"]
function hue(name: string) {
  let h = 2166136261
  for (const ch of name) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return HUES[(h >>> 0) % HUES.length]
}
/** Vietnamese names end with the given name, so that is the letter on the avatar. */
const initial = (name: string) => name.trim().split(/\s+/).pop()!.charAt(0).toUpperCase()

const FbMark = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.23 2.68.23v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" /></svg>
)

function Card({ t, copy }: { t: Testimonial; copy?: boolean }) {
  return (
    <a href={t.url} target="_blank" rel="noreferrer" tabIndex={copy ? -1 : undefined} className="wall-card">
      <span className="flex items-center gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-full text-[15px] font-semibold text-white" style={{ background: hue(t.name) }} aria-hidden="true">{initial(t.name)}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14.5px] font-semibold leading-tight">{t.name}</span>
          <span className="block truncate font-mono text-[11px] text-muted-foreground">Vibe Code kiếm cơm</span>
        </span>
        <span className="wall-fb"><FbMark /></span>
      </span>
      <span className="mt-3 block whitespace-pre-line text-[14.5px] leading-relaxed" lang="vi">{t.quote}</span>
    </a>
  )
}

/** A column that drifts forever: its cards twice over, moved by half, so the loop has no seam. */
function Column({ cards, seconds, reverse, className }: { cards: Testimonial[]; seconds: number; reverse?: boolean; className: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="wall-col" style={{ "--wall-s": `${seconds}s`, animationDirection: reverse ? "reverse" : undefined } as React.CSSProperties}>
        <ul className="grid gap-3 pb-3">{cards.map((q) => <li key={q.url}><Card t={q} /></li>)}</ul>
        <ul className="grid gap-3 pb-3" aria-hidden="true">{cards.map((q) => <li key={q.url}><Card t={q} copy /></li>)}</ul>
      </div>
    </div>
  )
}

/** Deal the cards into n columns, round-robin, so each column mixes long and short quotes. */
const deal = <T,>(list: T[], n: number) => Array.from({ length: n }, (_, c) => list.filter((_, i) => i % n === c))

export function Wall() {
  const t = useT()
  const cols = deal(TESTIMONIALS, 3)
  // Hover and focus already hold the wall; a phone has neither, so it gets a button (WCAG 2.2.2).
  const [paused, setPaused] = useState(false)
  return (
    <Sec id="wall" aria-labelledby="wall-title">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <SecHead
          id="wall-title" className="mb-0" eyebrow={t("What people say", "Người dùng nói gì")}
          title={t("The wall is open.", "Bức tường đã mở.")}
          lead={t(
            `When vnlogos launched in the Vibe Code kiếm cơm group, ${THREAD_STATS.comments} people commented. These are their words, unedited, each linked to where it was said.`,
            `Ngày vnlogos ra mắt trong nhóm Vibe Code kiếm cơm, ${THREAD_STATS.comments} người đã bình luận. Đây là lời của họ, giữ nguyên văn, bấm vào để xem tận nơi.`,
          )}
        />
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="lg" className="h-10 px-3.5 motion-reduce:hidden" aria-controls="wall-cols" onClick={() => setPaused((p) => !p)}>
            {paused ? <PlayIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}
            {paused ? t("Play", "Chạy tiếp") : t("Pause", "Tạm dừng")}
          </Button>
          <Button asChild variant="outline" size="lg" className="h-10 px-3.5">
            <a href={THREAD} target="_blank" rel="noreferrer"><FbMark /> {t("Read the thread", "Đọc bài gốc")} <ArrowRightIcon /></a>
          </Button>
        </div>
      </div>
      <p className="mt-3 font-mono text-[12px] text-muted-foreground">
        {t(`${THREAD_STATS.reactions} reactions · ${THREAD_STATS.comments} comments · ${THREAD_STATS.shares} shares`, `${THREAD_STATS.reactions} cảm xúc · ${THREAD_STATS.comments} bình luận · ${THREAD_STATS.shares} lượt chia sẻ`)}
      </p>
      <div id="wall-cols" className="wall mt-7" data-paused={paused || undefined}>
        {/* Phones get one column with every comment; wider screens deal them into two or three. */}
        <div className="grid h-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Column cards={TESTIMONIALS} seconds={150} className="sm:hidden" />
          {cols.map((cards, c) => (
            <Column key={c} cards={cards} seconds={70 + c * 14} reverse={c === 1} className={c === 2 ? "max-sm:hidden max-lg:hidden" : "max-sm:hidden"} />
          ))}
        </div>
      </div>
    </Sec>
  )
}
