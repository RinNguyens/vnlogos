// Community (#shared, with the map at #countries): who uses vnlogos and what they said. On the left
// the stats page's world map (Fig. 10, components/stats/geo.tsx) for everyone, since launch and
// without its numbers: /api/countries sends each country with a shade from 1 to 10, no counts. Beside
// it, the words: the launch post in the Facebook group "Vibe Code kiếm cơm", what people wrote under
// it, and the posts about vnlogos on X, in a column that drifts past slowly, the posts from X first.
// Every card is a real comment or post (content/testimonials.ts), linked to where it was said. Hover
// or focus holds the drift, and it rests while the section is off screen.
// The map, the atlas and the flags are a chunk of their own, loaded as the section comes near; when
// the list of countries can't be had the map is left out and the words take the whole width.
import { Suspense, lazy, useEffect, useRef, useState, type CSSProperties } from "react"
import { ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { THREAD, THREAD_STATS, TESTIMONIALS, X_POSTS, type Testimonial } from "@/content/testimonials"
import { useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import type { Shade } from "./countries-map"
import { Sec, SecHead, rv } from "./section"

const CountriesMap = lazy(() => import("./countries-map"))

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
          <span className="block truncate text-[14.5px] leading-tight font-semibold">{t.name}</span>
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
function Column({ cards, seconds, reverse, className }: { cards: Testimonial[]; seconds: number; reverse?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="wall-col" style={{ "--wall-s": `${seconds}s`, animationDirection: reverse ? "reverse" : undefined } as CSSProperties}>
        <ul className="grid gap-3 pb-3">{cards.map((q) => <li key={q.url}><Card t={q} /></li>)}</ul>
        <ul className="grid gap-3 pb-3" aria-hidden="true">{cards.map((q) => <li key={q.url}><Card t={q} copy /></li>)}</ul>
      </div>
    </div>
  )
}

/** Deal the cards into n columns, round-robin, so each column mixes long and short quotes. */
const deal = <T,>(list: T[], n: number) => Array.from({ length: n }, (_, c) => list.filter((_item, i) => i % n === c))

// The posts from X lead, one at the head of each column.
const ALL = [...X_POSTS, ...TESTIMONIALS]
const TWO = deal(ALL, 2), THREE = deal(ALL, 3)

/** The countries from /api/countries, asked for as the box comes near; `failed` when they can't be had. */
function useCountries() {
  const box = useRef<HTMLDivElement>(null)
  const [rows, setRows] = useState<Shade[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const stop = new AbortController()
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      fetch("/api/countries", { signal: stop.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((j: { countries?: unknown }) => {
          // Only well-formed rows: one odd code would make Intl.DisplayNames throw and take the page with it.
          const got = (Array.isArray(j.countries) ? j.countries : []).filter((r): r is Shade => /^[A-Z]{2}$/.test(r?.k) && r.s >= 1 && r.s <= 10)
          if (got.length) setRows(got)
          else setFailed(true)
        })
        .catch(() => { if (!stop.signal.aborted) setFailed(true) })
    }, { rootMargin: "900px 0px" })
    io.observe(el)
    return () => { stop.abort(); io.disconnect() }
  }, [])
  return { box, rows, failed }
}

export function Community() {
  const t = useT()
  const { box, rows, failed } = useCountries()
  const wait = <div className="aspect-[960/500] w-full" />
  return (
    <Sec id="shared" aria-labelledby="shared-title">
      <SecHead
        id="shared-title"
        title={t("Shared by builders.", "Được dân làm sản phẩm chia sẻ.")}
        lead={t(
          `vnlogos launched with one post in the Vibe Code kiếm cơm group. People who build apps passed it on ${THREAD_STATS.shares} times and left ${THREAD_STATS.comments} comments. Others posted about it on X. These are their words, unedited, each linked to where it was said.`,
          `vnlogos ra mắt bằng một bài đăng trong nhóm Vibe Code kiếm cơm. Anh em làm app đã chia sẻ ${THREAD_STATS.shares} lần và để lại ${THREAD_STATS.comments} bình luận. Có người còn đăng lên X. Đây là lời của họ, giữ nguyên văn, bấm vào để xem tận nơi.`,
        )}
        action={
          <Button asChild size="lg" className="h-10 bg-vermilion-deep px-3.5 font-semibold text-white hover:bg-vermilion-deep hover:brightness-110">
            <a href={THREAD} target="_blank" rel="noreferrer"><FbMark /> {t("Read the thread", "Đọc bài gốc")} <ArrowRightIcon /></a>
          </Button>
        }
      />
      <div ref={box} className={cn("grid gap-x-6 gap-y-8", !failed && "lg:grid-cols-[minmax(0,1fr)_340px] 2xl:grid-cols-[minmax(0,1fr)_400px]")}>
        {!failed && (
          <figure id="countries" className="rv min-w-0 scroll-mt-24" style={rv(1)}>
            {rows ? <Suspense fallback={wait}><CountriesMap rows={rows} list={false} /></Suspense> : wait}
            <figcaption className="mt-3 text-[13.5px] text-pretty text-muted-foreground">
              <b className="font-semibold text-foreground">{t("Where vnlogos is used", "Người dùng vnlogos đến từ đâu")}.</b>{" "}
              {t("The countries people have opened vnlogos.com from since it launched on 29 November 2026. Point at one, or tap it, to see its name.", "Các quốc gia đã dùng vnlogos từ ngày ra mắt, 29/11/2026. Rê chuột hoặc chạm vào một nước để xem tên.")}
            </figcaption>
          </figure>
        )}
        {/* Beside the map the words are one column as tall as it; alone they are dealt into two or three. */}
        <div className={cn("wall rv", !failed && "lg:h-auto lg:min-h-[28rem]")} style={rv(2)}>
          {failed ? (
            <div className="grid h-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Column cards={ALL} seconds={150} className="sm:hidden" />
              {TWO.map((cards, c) => <Column key={c} cards={cards} seconds={96 + c * 18} reverse={c === 1} className="max-sm:hidden lg:hidden" />)}
              {THREE.map((cards, c) => <Column key={c} cards={cards} seconds={80 + c * 14} reverse={c === 1} className="max-lg:hidden" />)}
            </div>
          ) : (
            <div className="grid h-full gap-3 max-lg:sm:grid-cols-2 lg:absolute lg:inset-0">
              <Column cards={ALL} seconds={150} className="max-lg:sm:hidden" />
              {TWO.map((cards, c) => <Column key={c} cards={cards} seconds={96 + c * 18} reverse={c === 1} className="max-sm:hidden lg:hidden" />)}
            </div>
          )}
        </div>
      </div>
    </Sec>
  )
}
