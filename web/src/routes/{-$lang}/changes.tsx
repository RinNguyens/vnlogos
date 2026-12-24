// /changes/ and /vi/changes/: the logos each release added, redrawn, renamed or removed. Data:
// src/generated/changes.json, written by scripts/web-assets.mjs from data/changes.json (which
// scripts/changes.mjs reads from the git history between v* tags). The same list is the Atom feed
// at /changes.xml.
import { createFileRoute } from "@tanstack/react-router"
import { RssIcon } from "lucide-react"
import { Fragment, type ReactNode } from "react"
import releasesJson from "@/generated/changes.json"
import { AdSlot } from "@/components/site/ad-slot"
import { PmTabs, RUN } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { FRAME } from "@/components/logo/parts"
import { SITE, bankById, maskVar } from "@/lib/data"
import { LOCALE, useLang, useT, type Lang, type T, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { siteFile } from "@/lib/tech-file"

type ChangeKind = "bank" | "brand" | "dish" | "line" | "tech"
/** [id, name] or [id, name, 1] when the logo has no page any more. */
type Ref = [string, string] | [string, string, 1]
type Group = Partial<Record<ChangeKind, Ref[]>>
type Release = { version: string; date: string; redrawn: Group; added: Group; renamed: { from: [ChangeKind, ...Ref]; to: [ChangeKind, ...Ref] }[]; removed: Group }
const releases = releasesJson as unknown as Release[]

export const Route = createFileRoute("/{-$lang}/changes")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    const page = seo({
      lang: toLang(params.lang), path: "changes/",
      title: t("Logo changes in each vnlogos release · vnlogos", "Logo nào đã đổi trong từng bản vnlogos · vnlogos"),
      description: t("Banks and brands rebrand more often than you'd think. Here is every logo and line icon each vnlogos release added, redrawn, renamed or removed, and npx vnlogos check to find the old files in your project.", "Ngân hàng và thương hiệu đổi logo thường hơn ta nghĩ. Đây là danh sách logo và line icon được thêm, vẽ lại, đổi tên hay gỡ trong từng bản vnlogos, kèm lệnh npx vnlogos check để tìm file cũ trong dự án."),
    })
    return { ...page, links: [...page.links, { rel: "alternate", type: "application/atom+xml", title: "vnlogos: logo changes", href: `${SITE}changes.xml` }] }
  },
  component: Changes,
})

const count = (g: Group) => Object.values(g).reduce((n, l) => n + l.length, 0)
const pageOf = (k: ChangeKind, id: string) => `${k === "line" ? "icons" : k === "tech" ? "tech" : "logo"}/${id}/`
const KIND_NAME = (t: T): Record<ChangeKind, string> => t(
  { bank: "Banks", brand: "Brands", dish: "Dishes", line: "Line icons", tech: "Tech logos" },
  { bank: "Ngân hàng", brand: "Thương hiệu", dish: "Món ăn", line: "Line icon", tech: "Logo công nghệ" },
)
/** A list longer than this shows its first part, and the rest behind "Show all". */
const SHORT = 36

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const day = (iso: string, lang: Lang) => {
  const [y, m, d] = iso.split("-").map(Number)
  if (lang === "vi") return `${d}/${m}/${y}`
  if (lang === "en") return `${d} ${MONTHS[m - 1]} ${y}`
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(LOCALE[lang], { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })
}

/** The logo as it is now, small: what a redrawn logo looks like today. */
function Thumb({ k, id }: { k: ChangeKind; id: string }) {
  const box = "size-6 shrink-0 rounded"
  if (k === "line") return <span className="grid size-6 shrink-0 place-items-center rounded bg-muted"><span className="mask-art size-4 text-foreground" style={maskVar(`/logos/lines/${id}.svg`)} /></span>
  if (k === "bank") {
    const file = bankById.get(id)?.logos.color?.file
    return <span className="grid h-6 w-10 shrink-0 place-items-center rounded bg-white px-1">{file && <img src={`/logos/${file}`} alt="" loading="lazy" className="max-h-3.5 w-auto max-w-full" />}</span>
  }
  const src = k === "brand" ? `/thumbs/brands/${id}.png` : k === "dish" ? `/logos/dishes/${id}.svg` : siteFile(`/logos/tech/${id}.svg`)
  return <img src={src} alt="" loading="lazy" width={24} height={24} className={k === "tech" ? "size-6 shrink-0 object-contain" : box} />
}

function Chip({ k, item, thumb }: { k: ChangeKind; item: Ref; thumb: boolean }) {
  const [id, name, gone] = item
  const inner = <>{thumb && !gone && <Thumb k={k} id={id} />}<span className="truncate">{name}</span></>
  const cls = "inline-flex max-w-full items-center gap-2 rounded-md border px-2 py-1 text-[13px]"
  return gone
    ? <span className={`${cls} text-muted-foreground line-through decoration-muted-foreground/50`} title={id}>{inner}</span>
    : <SiteLink to={pageOf(k, id)} className={`${cls} transition-colors hover:border-foreground/40 hover:bg-muted`}>{inner}</SiteLink>
}

function Chips({ k, items, thumb }: { k: ChangeKind; items: Ref[]; thumb: boolean }) {
  const t = useT()
  const list = (part: Ref[]) => <ul className="flex flex-wrap gap-1.5">{part.map((it) => <li key={it[0]} className="max-w-full"><Chip k={k} item={it} thumb={thumb} /></li>)}</ul>
  if (items.length <= SHORT) return list(items)
  return (
    <>
      {list(items.slice(0, SHORT))}
      <details className="group mt-1.5">
        <summary className="cursor-pointer py-1 text-[13px] text-muted-foreground hover:text-foreground">{t(`Show all ${items.length}`, `Xem cả ${items.length}`)}</summary>
        <div className="mt-1.5">{list(items.slice(SHORT))}</div>
      </details>
    </>
  )
}

function Part({ title, note, group, thumb }: { title: string; note?: ReactNode; group: Group; thumb: boolean }) {
  const t = useT()
  const names = KIND_NAME(t)
  const n = count(group)
  if (!n) return null
  return (
    <div className="space-y-3">
      <h3 className="text-[15px] font-semibold">{title} <span className="font-mono text-xs font-normal text-muted-foreground tabular-nums">{n}</span></h3>
      {note && <p className="max-w-[38em] text-sm text-muted-foreground">{note}</p>}
      {(Object.entries(group) as [ChangeKind, Ref[]][]).map(([k, items]) => (
        <div key={k} className="space-y-1.5">
          <h4 className="font-mono text-xs text-muted-foreground">{names[k]}</h4>
          <Chips k={k} items={items} thumb={thumb} />
        </div>
      ))}
    </div>
  )
}

function ReleaseSection({ r, first }: { r: Release; first: boolean }) {
  const t = useT()
  const lang = useLang()
  const names = KIND_NAME(t)
  const empty = !count(r.redrawn) && !count(r.added) && !r.renamed.length && !count(r.removed)
  const initial = r === releases.at(-1)
  return (
    <section id={`v${r.version}`} aria-labelledby={`h-v${r.version}`} className="grid scroll-mt-20 gap-x-10 gap-y-4 border-t px-5 py-10 sm:px-8 md:grid-cols-[180px_1fr] lg:px-12">
      <div>
        <h2 id={`h-v${r.version}`} className="font-mono text-xl font-semibold tracking-tight md:sticky md:top-20">
          <a href={`#v${r.version}`} className="hover:underline">{r.version}</a>
          <span className="mt-1 block font-sans text-sm font-normal text-muted-foreground">{day(r.date, lang)}</span>
          {first && <span className="mt-2 inline-block rounded-full border px-2 py-0.5 font-sans text-xs font-medium">{t("Latest", "Mới nhất")}</span>}
        </h2>
      </div>
      <div className="min-w-0 space-y-8">
        {empty && <p className="text-sm text-muted-foreground">{t("No logo changed: code, components and docs only.", "Không logo nào đổi: chỉ có code, component và tài liệu.")}</p>}
        <Part title={t("Redrawn", "Vẽ lại")} group={r.redrawn} thumb
          note={t("A new file: the brand changed its logo, the drawing was fixed, or the file got lighter. Update the copies in your project.", "File mới: thương hiệu đổi logo, hình được sửa, hoặc file nhẹ hơn. Hãy cập nhật bản trong dự án của bạn.")} />
        {r.renamed.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-[15px] font-semibold">{t("Renamed or moved", "Đổi tên hoặc chuyển nhóm")} <span className="font-mono text-xs font-normal text-muted-foreground tabular-nums">{r.renamed.length}</span></h3>
            <ul className="space-y-1.5 text-sm">
              {r.renamed.map(({ from, to }) => (
                <li key={`${from[0]}:${from[1]}`} className="flex flex-wrap items-center gap-2">
                  <code className="text-muted-foreground">{names[from[0]]} · {from[1]}</code>
                  <span aria-label={t("now", "nay là")}>→</span>
                  <Chip k={to[0]} item={to.slice(1) as Ref} thumb />
                  <code className="text-muted-foreground">{names[to[0]]}</code>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Part title={t("Removed", "Đã gỡ")} group={r.removed} thumb={false}
          note={t("Gone from vnlogos, often at the owner's request. Delete the files you have.", "Không còn trong vnlogos, thường theo yêu cầu của chủ sở hữu. Hãy xoá các file bạn đang có.")} />
        <Part title={initial ? t("In the first release", "Trong bản đầu tiên") : t("Added", "Thêm mới")} group={r.added} thumb={count(r.added) <= 120} />
      </div>
    </section>
  )
}

function Changes() {
  const t = useT()
  const latest = releases[0]
  const touched = count(latest.redrawn) + latest.renamed.length + count(latest.removed)
  return (
    <main id="main" className={FRAME}>
      <section aria-labelledby="h-changes" className="px-5 pt-14 pb-12 sm:px-8 lg:px-12">
        <span className="eyebrow">{t("Changelog", "Nhật ký thay đổi")}</span>
        <h1 id="h-changes" className="mt-3 max-w-[16em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
          {t("Which logos changed, release by release", "Logo nào đã đổi, qua từng bản")}
        </h1>
        <p className="mt-4 max-w-[38em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
          {t(`Banks and brands rebrand more often than people expect, and apps keep shipping the old logo. Every logo and line icon a release added, redrew, renamed or removed is listed here. ${latest.version} changed ${touched} that may already be in your project.`,
            `Ngân hàng và thương hiệu đổi logo thường hơn ta nghĩ, còn app thì vẫn mang logo cũ. Mọi logo và line icon mà một bản vnlogos thêm, vẽ lại, đổi tên hay gỡ đều có ở đây. Bản ${latest.version} đổi ${touched} logo có thể đang nằm trong dự án của bạn.`)}
        </p>
        <div className="mt-8 grid max-w-[720px] gap-3">
          <PmTabs cmd={(p) => `${RUN[p]} vnlogos@latest check`} foot={
            <span className="text-xs text-muted-foreground">
              {t(<>Finds the components and files you added with vnlogos that a newer release changed, and prints the command to update them. Exits with 1, so it can run in CI. <SiteLink to="docs/#check" className="underline underline-offset-2 hover:text-foreground">How it works</SiteLink></>,
                <>Tìm các component và file bạn đã thêm bằng vnlogos mà bản mới hơn đã đổi, rồi in lệnh để cập nhật. Thoát với mã 1, nên chạy được trong CI. <SiteLink to="docs/#check" className="underline underline-offset-2 hover:text-foreground">Cách hoạt động</SiteLink></>)}
            </span>
          } />
          <p className="text-sm text-muted-foreground">
            <a href="/changes.xml" className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-foreground"><RssIcon className="size-3.5" aria-hidden="true" />{t("Follow the Atom feed", "Theo dõi qua Atom feed")}</a>
            {" · "}
            {t("Releases on ", "Bản phát hành trên ")}<a href="https://github.com/RinNguyens/vnlogos/releases" className="underline underline-offset-2 hover:text-foreground">GitHub</a>
          </p>
        </div>
      </section>
      {releases.map((r, i) => (
        <Fragment key={r.version}>
          {i === 1 && <AdSlot place="list" className="border-t px-5 py-10 sm:px-8 lg:px-12" />}
          <ReleaseSection r={r} first={i === 0} />
        </Fragment>
      ))}
    </main>
  )
}
