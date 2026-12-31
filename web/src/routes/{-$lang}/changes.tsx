// /changes/ and /vi/changes/: the logos each release added, redrawn, renamed or removed. Data:
// src/generated/changes.json, written by scripts/web-assets.mjs from data/changes.json (which
// scripts/changes.mjs reads from the git history between v* tags). The same list is the Atom feed
// at /changes.xml.
import { createFileRoute } from "@tanstack/react-router"
import { RssIcon } from "lucide-react"
import type { ReactNode } from "react"
import releasesJson from "@/generated/changes.json"
import { PmTabs, RUN } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { CARD, FOCUS, NOTE, PAGE, PILL, PageTop, TRAY } from "@/components/site/page-kit"
import { SITE, bankById, maskVar } from "@/lib/data"
import { LOCALE, useLang, useT, type Lang, type T, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { flagFile, flagHref } from "@/lib/flag-file"
import { siteFile } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

type ChangeKind = "bank" | "brand" | "dish" | "line" | "tech" | "flag"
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
/** A flag's page and files go by its code: flag-vn is /flags/vn/. */
const codeOf = (id: string) => id.replace(/^flag-/, "")
const pageOf = (k: ChangeKind, id: string) => k === "flag" ? flagHref({ code: codeOf(id) }) : `${k === "line" ? "icons" : k === "tech" ? "tech" : "logo"}/${id}/`
const KIND_NAME = (t: T): Record<ChangeKind, string> => t(
  { bank: "Banks", brand: "Brands", dish: "Dishes", line: "Line icons", tech: "Tech logos", flag: "Country flags" },
  { bank: "Ngân hàng", brand: "Thương hiệu", dish: "Món ăn", line: "Line icon", tech: "Logo công nghệ", flag: "Quốc kỳ" },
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
  const box = "size-6 shrink-0 rounded-[7px]"
  if (k === "line") return <span className="grid size-6 shrink-0 place-items-center"><span className="mask-art size-5 text-foreground" style={maskVar(`/logos/lines/${id}.svg`)} /></span>
  if (k === "bank") {
    const file = bankById.get(id)?.logos.color?.file
    return <span className="grid h-6 w-10 shrink-0 place-items-center rounded-[7px] bg-plate px-1">{file && <img src={`/logos/${file}`} alt="" loading="lazy" className="max-h-3.5 w-auto max-w-full" />}</span>
  }
  if (k === "flag") return <img src={flagFile({ code: codeOf(id) })} alt="" loading="lazy" width={24} height={18} className="h-[18px] w-6 shrink-0 rounded-[3px]" />
  const src = k === "brand" ? `/thumbs/brands/${id}.png` : k === "dish" ? `/logos/dishes/${id}.svg` : siteFile(`/logos/tech/${id}.svg`)
  return <img src={src} alt="" loading="lazy" width={24} height={24} className={k === "tech" ? "size-6 shrink-0 object-contain" : box} />
}

function Chip({ k, item, thumb }: { k: ChangeKind; item: Ref; thumb: boolean }) {
  const [id, name, gone] = item
  const inner = <>{thumb && !gone && <Thumb k={k} id={id} />}<span className="truncate">{name}</span></>
  const cls = "inline-flex min-h-9 max-w-full items-center gap-2 rounded-[12px] bg-well px-2.5 py-1 text-[13.5px] leading-5 font-semibold"
  return gone
    ? <span className={`${cls} text-muted-foreground line-through decoration-muted-foreground/50`} title={id}>{inner}</span>
    : <SiteLink to={pageOf(k, id)} className={cn(cls, FOCUS, "transition-colors hover:bg-muted")}>{inner}</SiteLink>
}

function Chips({ k, items, thumb }: { k: ChangeKind; items: Ref[]; thumb: boolean }) {
  const t = useT()
  const list = (part: Ref[]) => <ul className="flex flex-wrap gap-1.5">{part.map((it) => <li key={it[0]} className="max-w-full"><Chip k={k} item={it} thumb={thumb} /></li>)}</ul>
  if (items.length <= SHORT) return list(items)
  return (
    <>
      {list(items.slice(0, SHORT))}
      <details className="group mt-2.5">
        <summary className={cn(PILL, "cursor-pointer list-none [&::-webkit-details-marker]:hidden group-open:text-muted-foreground")}>{t(`Show all ${items.length}`, `Xem cả ${items.length}`)}</summary>
        <div className="mt-2.5">{list(items.slice(SHORT))}</div>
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
    <div className={cn(CARD, "space-y-4 p-6 max-sm:p-4.5")}>
      <h3 className="text-lg leading-6 font-bold tracking-[-.3px]">{title} <span className="text-[14px] font-semibold tracking-normal text-muted-foreground tabular-nums">{n}</span></h3>
      {note && <p className="-mt-2.5 max-w-[62ch] text-[14px] leading-[21px] text-muted-foreground">{note}</p>}
      {(Object.entries(group) as [ChangeKind, Ref[]][]).map(([k, items]) => (
        <div key={k} className="space-y-2">
          <h4 className="text-[13px] leading-5 font-semibold text-muted-foreground">{names[k]}</h4>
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
    <section id={`v${r.version}`} aria-labelledby={`h-v${r.version}`} className="grid scroll-mt-6 grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 pt-14 md:grid-cols-[180px_minmax(0,1fr)]">
      <div>
        <h2 id={`h-v${r.version}`} className="text-[30px] leading-9 font-bold tracking-[-.9px] tabular-nums md:sticky md:top-[88px]">
          <a href={`#v${r.version}`} className="hover:underline">{r.version}</a>
          <span className="mt-0.5 block text-[14px] leading-5 font-medium tracking-normal text-muted-foreground">{day(r.date, lang)}</span>
          {first && <span className="mt-3 block w-fit rounded-full bg-primary px-3 py-1 text-[13px] leading-5 font-semibold tracking-normal text-primary-foreground">{t("Latest", "Mới nhất")}</span>}
        </h2>
      </div>
      <div className={cn(TRAY, "grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2 self-start")}>
        {empty && <p className={cn(CARD, "px-6 py-5 text-[15px] leading-[23px] text-muted-foreground")}>{t("No logo changed: code, components and docs only.", "Không logo nào đổi: chỉ có code, component và tài liệu.")}</p>}
        <Part title={t("Redrawn", "Vẽ lại")} group={r.redrawn} thumb
          note={t("A new file: the brand changed its logo, the drawing was fixed, or the file got lighter. Update the copies in your project.", "File mới: thương hiệu đổi logo, hình được sửa, hoặc file nhẹ hơn. Hãy cập nhật bản trong dự án của bạn.")} />
        {r.renamed.length > 0 && (
          <div className={cn(CARD, "space-y-4 p-6 max-sm:p-4.5")}>
            <h3 className="text-lg leading-6 font-bold tracking-[-.3px]">{t("Renamed or moved", "Đổi tên hoặc chuyển nhóm")} <span className="text-[14px] font-semibold tracking-normal text-muted-foreground tabular-nums">{r.renamed.length}</span></h3>
            <ul className="space-y-2 text-[14px]">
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
  // The newest release that changed a logo: one can be code only, or files repacked with the same picture.
  const changed = (r: Release) => count(r.redrawn) + r.renamed.length + count(r.removed)
  const latest = releases.find(changed) ?? releases[0]
  const touched = changed(latest)
  return (
    <main id="main" className={PAGE}>
      <PageTop
        id="h-changes" label={t("Changelog", "Nhật ký thay đổi")}
        title={t("Which logos changed, release by release", "Logo nào đã đổi, qua từng bản")}
        lead={t(`Banks and brands rebrand more often than people expect, and apps keep shipping the old logo. Every logo and line icon a release added, redrew, renamed or removed is listed here. ${latest.version} changed ${touched} that may already be in your project.`,
          `Ngân hàng và thương hiệu đổi logo thường hơn ta nghĩ, còn app thì vẫn mang logo cũ. Mọi logo và line icon mà một bản vnlogos thêm, vẽ lại, đổi tên hay gỡ đều có ở đây. Bản ${latest.version} đổi ${touched} logo có thể đang nằm trong dự án của bạn.`)}
        actions={<div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a href="/changes.xml" className={PILL}><RssIcon aria-hidden="true" />{t("Follow the Atom feed", "Theo dõi qua Atom feed")}</a>
          <span className={NOTE}>{t("Releases on ", "Bản phát hành trên ")}<a href="https://github.com/RinNguyens/vnlogos/releases" className="underline underline-offset-2 hover:text-foreground">GitHub</a></span>
        </div>}
        aside={<PmTabs cmd={(p) => `${RUN[p]} vnlogos@latest check`} foot={t(<>Finds the components and files you added with vnlogos that a newer release changed, and prints the command to update them. Exits with 1, so it can run in CI. <SiteLink to="docs/#check" className="underline underline-offset-2 hover:text-foreground">How it works</SiteLink></>,
          <>Tìm các component và file bạn đã thêm bằng vnlogos mà bản mới hơn đã đổi, rồi in lệnh để cập nhật. Thoát với mã 1, nên chạy được trong CI. <SiteLink to="docs/#check" className="underline underline-offset-2 hover:text-foreground">Cách hoạt động</SiteLink></>)} />}
      />
      {releases.map((r, i) => <ReleaseSection key={r.version} r={r} first={i === 0} />)}
    </main>
  )
}
