// What people say (#shared): four comments from under the launch post (content/testimonials.ts),
// word for word, each linked to where it was written, with one phrase marked. On pages that are
// not Vietnamese the English translation leads and the original stands under it.
import type { ReactNode } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { TESTIMONIALS, THREAD } from "@/content/testimonials"
import { useLang, useT } from "@/lib/i18n"
import { Head, Part } from "./head"

// Who is quoted, and the phrase marked in the original and in its translation.
const SHOWN: [name: string, vi: string, en: string][] = [
  ["Vo Thi Linh Chi", "mỗi lần cần lại phải đi tìm", "Every time I need one I have to go looking"],
  ["Jimmy Tran", "thiết thực như vầy thật hữu ích.", "Something this practical is truly useful."],
  ["Nguyễn Ngọc Bảo", "công đức vô lượng.", "endless good karma."],
  ["Nguyễn Châu", "xin nhận của tại hạ một lạy", "please accept a humble bow from me"],
]
const QUOTES = SHOWN.flatMap(([name, vi, en]) => { const q = TESTIMONIALS.find((x) => x.name === name); return q ? [{ q, vi, en }] : [] })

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
  if (!QUOTES.length) return null
  return (
    <Part id="shared" aria-labelledby="shared-title">
      <Head id="shared-title" title={t("What people say", "Mọi người nói gì")} lead={t("Real comments under the launch post, kept word for word.", "Bình luận thật dưới bài ra mắt, giữ nguyên từng chữ.")} />
      <div className="hp-quotes mx-auto mt-3 grid max-w-[1000px] md:mt-7 md:grid-cols-2">
        {QUOTES.map(({ q, vi: mv, en: me }) => (
          <figure key={q.url} className="flex flex-col justify-between gap-[22px] px-1 py-5 md:px-7 md:py-8">
            <blockquote className="text-lg leading-8 font-medium text-pretty text-muted-foreground">
              {!vi && q.en && <p lang="en">{marked(q.en, me)}</p>}
              <p lang="vi" className={!vi && q.en ? "mt-2 text-sm leading-6" : undefined}>{vi || !q.en ? marked(q.quote, mv) : q.quote}</p>
            </blockquote>
            <figcaption>
              <a href={q.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full pr-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-full bg-primary text-base font-bold text-primary-foreground">{q.initial ?? initial(q.name)}</span>
                <span className="flex flex-col">
                  <span className="text-sm leading-5 font-semibold">{q.name}</span>
                  <span className="inline-flex items-center gap-1 text-[13px] leading-[18px] font-medium text-muted-foreground group-hover:text-foreground">{t("on Facebook", "trên Facebook")}<ArrowUpRightIcon className="size-3.5" aria-hidden="true" /></span>
                </span>
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-center text-sm font-semibold">
        <a href={THREAD} target="_blank" rel="noreferrer" className="rounded-sm underline decoration-muted-foreground decoration-dotted underline-offset-[5px] outline-none hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50">{t("Read the thread", "Đọc bài gốc")}</a>
      </p>
    </Part>
  )
}
