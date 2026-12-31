// /guides/: every guide, newest first, a card each with a few of the logos or icons it is about.
import { CARD, FOCUS, PAGE, PageTop, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { GUIDES } from "@/content/guides/list"
import { bankById, brandById, maskVar } from "@/lib/data"
import { duo, longDate, useLang, useT } from "@/lib/i18n"
import { logoFile } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

/** "bank:acb", "brand:coteccons" or "line:trang-an" as a small picture. */
function Art({ item }: { item: string }) {
  const [kind, id] = item.split(":")
  if (kind === "line") return <span className="mask-art size-9 text-foreground" style={maskVar(`/logos/lines/${id}.svg`)} />
  const src = kind === "bank" ? bankById.get(id)?.logos.round?.file : brandById.get(id)?.logo.file
  if (!src) return null
  return <img src={kind === "bank" ? `/logos/${src}` : logoFile(src)} alt="" width={36} height={36} className={cn("size-9", kind === "bank" ? "rounded-full" : "rounded-[10px]")} />
}

export function GuideList() {
  const t = useT()
  const lang = useLang(), d = duo(lang)
  return (
    <main id="main" className={PAGE}>
      <PageTop label={t("Guides", "Bài viết")} title={t("Notes from drawing Vietnam's logos", "Ghi chép từ việc làm logo Việt Nam")}
        lead={t("What we found while measuring, drawing and checking the library: colours, dark mode, addresses, sources. Each guide shows its numbers and where they come from.", "Những điều gặp được khi đo, vẽ và kiểm thư viện: màu sắc, nền tối, địa chỉ, nguồn logo. Bài nào cũng kèm số liệu và nguồn.")} />
      <ul className={cn(TRAY, "mt-11 grid gap-2 md:grid-cols-2")}>
        {GUIDES.map((g) => (
          <li key={g.id} className="grid">
            <SiteLink to={`guides/${g.id}/`} className={cn(CARD, FOCUS, "group flex flex-col p-7 no-underline max-sm:p-5")}>
              <span className="flex gap-2" aria-hidden="true">{g.art.map((a) => <Art key={a} item={a} />)}</span>
              <h2 className="mt-6 text-[22px] leading-[1.25] font-bold tracking-[-.4px] text-balance group-hover:underline group-hover:decoration-dotted group-hover:underline-offset-4">{g.title[d]}</h2>
              <p className="mt-2.5 text-[15px] leading-6 text-pretty text-muted-foreground">{g.description[d]}</p>
              <time dateTime={g.date} className="mt-auto pt-5 text-[13px] leading-5 font-semibold text-muted-foreground">{longDate(g.date, lang)}</time>
            </SiteLink>
          </li>
        ))}
      </ul>
    </main>
  )
}
