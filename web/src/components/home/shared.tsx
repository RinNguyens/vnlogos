// Shared by builders (#shared): the launch post in the Facebook group "Vibe Code kiếm cơm", what
// people wrote under it, and the posts about vnlogos on X. On the left the launch post in numbers
// (reactions, comments, shares) with the way to the thread; on the right the words themselves in
// columns that drift past slowly, the posts from X leading each column. Every card is a real
// comment or post (content/testimonials.ts), linked to where it was said. Hover or focus holds the drift.
import { ArrowRightIcon } from "lucide-react"
import { DrumMark } from "@/components/site/drum"
import { Button } from "@/components/ui/button"
import { THREAD, THREAD_STATS, TESTIMONIALS, X_POSTS, type Testimonial } from "@/content/testimonials"
import { useLang, useT } from "@/lib/i18n"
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

const XMark = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z" /></svg>
)
const FbMark = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.23 2.68.23v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" /></svg>
)

/** The words as they were written; on every page but the Vietnamese one, a comment in Vietnamese has
 *  its English translation above it. */
function Card({ t, copy }: { t: Testimonial; copy?: boolean }) {
  const en = useLang() === "vi" ? undefined : t.en
  return (
    <a href={t.url} target="_blank" rel="noreferrer" tabIndex={copy ? -1 : undefined} className="wall-card">
      <span className="flex items-center gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-full text-[15px] font-semibold text-white" style={{ background: hue(t.name) }} aria-hidden="true">{t.initial ?? initial(t.name)}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14.5px] font-semibold leading-tight">{t.name}</span>
          <span className="block truncate font-mono text-[11px] text-muted-foreground">{t.via === "x" ? `${t.handle} · X` : "Vibe Code kiếm cơm"}</span>
        </span>
        <span className={t.via === "x" ? "wall-x" : "wall-fb"}>{t.via === "x" ? <XMark /> : <FbMark />}</span>
      </span>
      {en && <span className="mt-3 block text-[14.5px] leading-relaxed whitespace-pre-line" lang="en">{en}</span>}
      <span className={en ? "mt-2.5 block border-t pt-2.5 text-[12.5px] leading-relaxed whitespace-pre-line text-muted-foreground" : "mt-3 block text-[14.5px] leading-relaxed whitespace-pre-line"} lang={t.via === "x" ? "en" : "vi"}>{t.quote}</span>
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

// The posts from X lead, one at the head of each column.
const ALL = [...X_POSTS, ...TESTIMONIALS]

export function Shared() {
  const t = useT()
  const cols = deal(ALL, 2)
  const stats: [string | number, string][] = [
    [THREAD_STATS.shares, t("shares", "lượt chia sẻ")],
    [THREAD_STATS.comments, t("comments", "bình luận")],
    [THREAD_STATS.reactions, t("reactions", "cảm xúc")],
  ]
  return (
    <Sec id="shared" aria-labelledby="shared-title">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col lg:justify-center">
          <SecHead
            id="shared-title" className="mb-0" eyebrow={<span className="inline-flex items-center gap-2"><FbMark /><XMark /> {t("On Facebook and X", "Trên Facebook và X")}</span>}
            title={t("Shared by builders.", "Được dân làm sản phẩm chia sẻ.")}
            lead={t(
              `vnlogos launched with one post in the Vibe Code kiếm cơm group. People who build apps passed it on ${THREAD_STATS.shares} times and left ${THREAD_STATS.comments} comments. Others posted about it on X. These are their words, unedited, each linked to where it was said.`,
              `vnlogos ra mắt bằng một bài đăng trong nhóm Vibe Code kiếm cơm. Anh em làm app đã chia sẻ ${THREAD_STATS.shares} lần và để lại ${THREAD_STATS.comments} bình luận. Có người còn đăng lên X. Đây là lời của họ, giữ nguyên văn, bấm vào để xem tận nơi.`,
            )}
          />
          {/* The post in numbers, on a card with the drum pressed into its corner. */}
          <div className="relative mt-7 overflow-hidden rounded-[calc(var(--radius)*1.6)] border bg-card">
            <DrumMark size={190} className="pointer-events-none absolute -right-14 -bottom-16 text-gold/[.13]" />
            <p className="flex items-center gap-2.5 border-b px-5 py-3.5 text-[13.5px]">
              <span className="grid size-8 flex-none place-items-center rounded-full bg-[#1877f2] text-white"><FbMark /></span>
              <span className="min-w-0">
                <span className="block truncate font-semibold leading-tight">Vibe Code kiếm cơm</span>
                <span className="block font-mono text-[11px] text-muted-foreground">{t("launch post · 29/11/2026", "bài ra mắt · 29/11/2026")}</span>
              </span>
            </p>
            <dl className="relative grid grid-cols-3 divide-x">
              {stats.map(([n, label], i) => (
                <div key={label} className="flex flex-col-reverse gap-1 px-5 py-5">
                  <dt className="font-mono text-[11.5px] text-muted-foreground">{label}</dt>
                  <dd className={`text-[clamp(26px,3vw,38px)] leading-none font-bold tracking-[-0.04em] tabular-nums ${i === 0 ? "text-gold" : ""}`}>{n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild size="lg" className="h-10 bg-vermilion-deep px-3.5 font-semibold text-white hover:bg-vermilion-deep hover:brightness-110">
              <a href={THREAD} target="_blank" rel="noreferrer"><FbMark /> {t("Read the thread", "Đọc bài gốc")} <ArrowRightIcon /></a>
            </Button>
          </div>
        </div>
        <div className="wall">
          {/* Phones get one column with every comment; wider screens deal them into two. */}
          <div className="grid h-full gap-3 sm:grid-cols-2">
            <Column cards={ALL} seconds={150} className="sm:hidden" />
            {cols.map((cards, c) => <Column key={c} cards={cards} seconds={96 + c * 18} reverse={c === 1} className="max-sm:hidden" />)}
          </div>
        </div>
      </div>
    </Sec>
  )
}
