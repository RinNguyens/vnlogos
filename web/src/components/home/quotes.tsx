// What people say (#shared): comments from under the launch post (content/testimonials.ts), word for
// word, each linked to where it was written, with one phrase marked. Four show at a time; every two
// seconds one of the four gives way to another, so each stays up for eight and can be read. It
// waits while the pointer or the focus is on the block, and stays put under reduced motion. On pages
// that are not Vietnamese the English translation leads and the original stands under it.
import { useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { TESTIMONIALS, THREAD } from "@/content/testimonials"
import { useLang, useT } from "@/lib/i18n"
import { Head, Part } from "./head"
import { useBeat, useOnScreen } from "./motion"

/** How often one of the four changes. */
const EVERY = 2000
/** The place that changes on each beat: corner to corner, never twice in a row. */
const TURN = [0, 3, 1, 2]

// Who is quoted in each of the four places, in turn, and the phrase marked in the original and in its
// translation. The long ones share the top row, so the bottom row keeps no empty space for them.
const SHOWN: [name: string, vi: string, en: string][][] = [
  [
    ["Vo Thi Linh Chi", "mỗi lần cần lại phải đi tìm", "Every time I need one I have to go looking"],
    ["Nguyễn Tri Long", "đi tìm icon cực điên", "Hunting for icons drives me crazy"],
    ["Home Base", "Repo rất ý nghĩa.", "A really meaningful repo."],
    ["Minh Minh", "đã 1 star git", "I've given it 1 star on git"],
  ],
  [
    ["Jimmy Tran", "thiết thực như vầy thật hữu ích.", "Something this practical is truly useful."],
    ["Nguyễn Lâm Gia Bảo", "cứ dự án như này có phải ok k", "projects like this are the way to go."],
    ["Lê Đặng Hải Nam", "Sản phẩm thật sự hữu ích", "A genuinely useful product"],
    ["Emma So Sleepy", "hữu ích qúa", "so useful"],
  ],
  [
    ["Nguyễn Ngọc Bảo", "công đức vô lượng.", "endless good karma."],
    ["Trung", "Cuối cùng cũng có người đăng thứ gì hữu ích", "Finally someone posts something useful"],
    ["Nguyễn Mai Minh Khôi", "mãi mới thấy gì hay trong nhóm", "It's been ages since I saw something good in this group"],
    ["Steven Nguyen", "chuẩn thứ cần", "exactly what I needed"],
  ],
  [
    ["Nguyễn Châu", "xin nhận của tại hạ một lạy", "please accept a humble bow from me"],
    ["Nguyễn Hiếu Thanh", "Sản phẩm vibe code tuyệt vời nhất", "The best vibe-coded product I've seen"],
    ["Minh Tâm", "phước 3 đời dùng k hết", "more blessings than three lifetimes could use up"],
    ["Linh Hồng Nguyễn", "quá ngon bác ơi", "so good, man"],
  ],
]
const PLACES = SHOWN.map((list) => list.flatMap(([name, vi, en]) => { const q = TESTIMONIALS.find((x) => x.name === name); return q ? [{ q, vi, en }] : [] })).filter((l) => l.length > 0)

/** The text with one phrase on a soft ground; as it is when the phrase is not in it. */
function marked(text: string, phrase: string): ReactNode {
  const at = text.indexOf(phrase)
  if (at < 0) return text
  return <>{text.slice(0, at)}<mark className="rounded-[7px] bg-accent box-decoration-clone px-1.5 py-px font-semibold text-foreground">{phrase}</mark>{text.slice(at + phrase.length)}</>
}
/** Vietnamese names end with the given name, so that is the letter on the avatar. */
const initial = (name: string) => name.trim().split(/\s+/).pop()!.charAt(0).toUpperCase()

export function Quotes() {
  const t = useT()
  const vi = useLang() === "vi"
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const [beat, setBeat] = useState(0)
  const held = useRef(false)
  useBeat(() => { if (!held.current) setBeat((b) => b + 1) }, EVERY, on, EVERY)
  if (!PLACES.length) return null
  return (
    <Part id="shared" aria-labelledby="shared-title">
      <Head id="shared-title" title={t("What people say", "Mọi người nói gì")} lead={t("Real comments under the launch post, kept word for word.", "Bình luận thật dưới bài ra mắt, giữ nguyên từng chữ.")} />
      <div
        ref={ref}
        className="hp-quotes mx-auto mt-7 grid max-w-[1000px] md:grid-cols-2"
        onPointerEnter={(e) => { if (e.pointerType === "mouse") held.current = true }}
        onPointerLeave={() => { held.current = false }}
        onFocus={() => { held.current = true }}
        onBlur={() => { held.current = false }}
      >
        {PLACES.map((list, place) => {
          // How often this place has changed so far: once per round of TURN, from its own beat on.
          const at = Math.floor((beat + TURN.length - 1 - TURN.indexOf(place)) / TURN.length) % list.length
          return (
            // All of a place's comments lie in one grid cell, so it is as tall as the tallest and nothing below moves.
            <div key={list[0].q.url} className="grid">
              {list.map(({ q, vi: mv, en: me }, k) => (
                <figure
                  key={q.url}
                  inert={k !== at}
                  className={cn("hp-quote flex flex-col justify-between gap-[22px] px-1 py-5 [grid-area:1/1] md:px-7 md:py-8", k !== at && (k === (at + list.length - 1) % list.length ? "is-gone" : "is-next"))}
                >
                  <blockquote className="text-lg leading-8 font-medium text-pretty text-muted-foreground">
                    {!vi && q.en && <p lang="en">{marked(q.en, me)}</p>}
                    <p lang="vi" className={!vi && q.en ? "mt-2 text-sm leading-6" : undefined}>{vi || !q.en ? marked(q.quote, mv) : q.quote}</p>
                  </blockquote>
                  <figcaption>
                    <a href={q.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full pr-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                      <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-full bg-primary text-base font-bold text-primary-foreground">{q.initial ?? initial(q.name)}</span>
                      <span className="flex flex-col">
                        <span className="text-sm leading-5 font-semibold">{q.name}</span>
                        <span className="text-[13px] leading-[18px] font-medium text-muted-foreground underline-offset-4 group-hover:text-foreground group-hover:underline">{t("on Facebook", "trên Facebook")}</span>
                      </span>
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-center text-sm font-semibold">
        <a href={THREAD} target="_blank" rel="noreferrer" className="rounded-sm underline decoration-muted-foreground decoration-dotted underline-offset-[5px] outline-none hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50">{t("Read the thread", "Đọc bài gốc")}</a>
      </p>
    </Part>
  )
}
