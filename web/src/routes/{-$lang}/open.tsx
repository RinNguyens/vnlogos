// /open/ and /vi/open/ ("Số liệu mở"): vnlogos's traffic and use in public numbers, from
// /api/open.json (worker/index.js): the last 30 full days of page views, Cloudflare's unique IPs,
// copies and downloads on the site, jsDelivr and npm, plus npm, jsDelivr and PyPI week and month and
// the GitHub stars. Totals only; nothing per page, logo or person. Until the Worker answers (and if
// it fails), the charts show content/pulse.json, the home page's snapshot of the same daily numbers,
// so the prerendered page already has real ones. The charts are the home page's (components/home/pulse.tsx).
// TODO(Rin): no money figures (sponsor cards, Pro packs) until Rin decides what to show; see openNumbers().
import { createFileRoute } from "@tanstack/react-router"
import { useEffect, useState, type ReactNode } from "react"
import { BracesIcon } from "lucide-react"
import SNAPSHOT from "@/content/pulse.json"
import { DayChart, ddmm, type Point } from "@/components/home/pulse"
import { CARD, NOTE, PAGE, PILL, PageTop, SectionTop, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { site } from "@/lib/data"
import { useLang, useT, type Lang, tFor, toLang, LOCALE } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

type Key = "views" | "ips" | "copies" | "downloads" | "cdn" | "npm"
type Row = { d: string } & Record<Key, number | null>
/** The answer of /api/open.json. A source that failed is null. */
type Open = {
  launch: string; generated: string; sample?: boolean; snapshot?: boolean
  from: string | null; to: string | null; daily: Row[]
  npm: { week: number | null; month: number | null; through: string | null } | null
  jsdelivr: { week: number; month: number; through: string | null } | null
  pypi: { day: number | null; week: number | null; month: number | null } | null
  github: { stars: number } | null
}

const DAYS = 30
const KEYS: Key[] = ["views", "ips", "copies", "downloads", "cdn", "npm"]

/** The home page's snapshot in the shape of /api/open.json: its last 30 full days, the star count of
 *  the build. Week and month totals and PyPI are not in it, so they wait for the Worker. */
function fromSnapshot(): Open {
  const s = SNAPSHOT as { launch: string; generated: string; daily: ({ d: string } & Record<"view" | "visitors" | "svg" | "link" | "download" | "cdn" | "npm", number | null>)[] }
  const daily = s.daily.filter((r) => r.d < s.generated.slice(0, 10)).slice(-DAYS).map((r) => ({
    d: r.d, views: r.view, ips: r.visitors, copies: r.svg == null && r.link == null ? null : (r.svg ?? 0) + (r.link ?? 0), downloads: r.download, cdn: r.cdn, npm: r.npm,
  }))
  return {
    launch: s.launch, generated: s.generated, snapshot: true, from: daily[0]?.d ?? null, to: daily.at(-1)?.d ?? null, daily,
    npm: null, jsdelivr: null, pypi: null, github: site.stars != null ? { stars: site.stars } : null,
  }
}

export const Route = createFileRoute("/{-$lang}/open")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "open/",
      title: t("Open numbers: vnlogos views, downloads and GitHub stars · vnlogos", "Số liệu mở: lượt xem, lượt tải và sao GitHub của vnlogos · vnlogos"),
      description: t("Page views, unique IPs, copies and logo downloads on vnlogos.com over the last 30 days, with npm, jsDelivr and PyPI downloads and GitHub stars. Updated daily, with the source of every number.", "Lượt xem trang, IP duy nhất, lượt copy và tải logo trên vnlogos.com trong 30 ngày qua, cùng lượt tải npm, jsDelivr, PyPI và số sao GitHub. Cập nhật mỗi ngày, kèm nguồn của từng con số."),
      ld: {
        "@type": "Dataset",
        name: t("vnlogos open numbers", "Số liệu mở của vnlogos"),
        description: t("Daily totals: page views, unique IPs, copies, downloads, jsDelivr, npm, PyPI, GitHub stars.", "Tổng theo ngày: lượt xem trang, IP duy nhất, lượt copy, lượt tải, jsDelivr, npm, PyPI, sao GitHub."),
        url: `https://vnlogos.com/${t("", "vi/")}open/`,
        isAccessibleForFree: true,
        distribution: { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: "https://vnlogos.com/api/open.json" },
      },
    })
  },
  component: OpenNumbers,
})

function OpenNumbers() {
  const t = useT()
  const lang = useLang()
  const locale = LOCALE[lang]
  const [data, setData] = useState<Open>(fromSnapshot)
  const [state, setState] = useState<"loading" | "live" | "failed">("loading")
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    let on = true
    setSeen(true)
    fetch("/api/open.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((j: Open) => { if (on && Array.isArray(j.daily)) { setData(j); setState("live") } })
      .catch(() => on && setState("failed"))
    return () => { on = false }
  }, [])

  const words: Record<Key, { name: string; source: ReactNode; avg?: boolean }> = {
    views: { name: t("Page views", "Lượt xem trang"), source: t("vnlogos.com's own counter, no cookies", "bộ đếm của vnlogos.com, không cookie") },
    ips: { name: t("Unique IPs", "IP duy nhất"), source: t("Cloudflare, per day, bots included", "Cloudflare, theo ngày, kể cả bot"), avg: true },
    copies: { name: t("Copies", "Lượt copy"), source: t("the Copy SVG, link, colour and code buttons", "nút Copy SVG, link, mã màu, đoạn mã") },
    downloads: { name: t("Downloads from the site", "Lượt tải từ website"), source: t("SVG and PNG files from vnlogos.com", "file SVG, PNG từ vnlogos.com") },
    cdn: { name: t("jsDelivr hits", "Lượt tải qua jsDelivr"), source: <a href="https://www.jsdelivr.com/package/npm/vnlogos" className="underline underline-offset-2 hover:text-foreground">data.jsdelivr.com</a> },
    npm: { name: t("npm downloads", "Lượt tải npm"), source: <a href="https://www.npmjs.com/package/vnlogos" className="underline underline-offset-2 hover:text-foreground">api.npmjs.org</a> },
  }
  const fmt = (n: number | null | undefined) => (n == null ? "–" : n.toLocaleString(locale))
  const range = data.from && data.to ? `${ddmm(data.from)} – ${ddmm(data.to)}` : ""

  return (
    <main id="main" className={PAGE}>
      <PageTop
        id="h-open" label={t("Open numbers", "Số liệu mở")}
        title={t("How much vnlogos is used, in public", "vnlogos được dùng bao nhiêu, công khai")}
        lead={t("Views and downloads on vnlogos.com, files fetched through jsDelivr, installs from npm and PyPI, and GitHub stars. Daily totals for the last 30 full days (UTC), updated every day. Each number says where it comes from.",
          "Lượt xem và lượt tải trên vnlogos.com, file tải qua jsDelivr, lượt cài từ npm và PyPI, và số sao GitHub. Tổng theo ngày của 30 ngày trọn gần nhất (giờ UTC), cập nhật mỗi ngày. Mỗi con số ghi rõ nguồn.")}
        actions={<div className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-live="polite">
          <a href="/api/open.json" className={PILL}><BracesIcon aria-hidden="true" />/api/open.json</a>
          <span className={NOTE}><Status state={state} data={data} lang={lang} /></span>
        </div>}
      />

      <section aria-labelledby="h-packages">
        <SectionTop id="h-packages" title={t("Packages and repository", "Gói và kho mã")} />
        <div className={cn(TRAY, "grid gap-2 sm:grid-cols-2 lg:grid-cols-4")}>
          <Tile name={t("npm downloads", "Lượt tải npm")} source={<a href="https://www.npmjs.com/package/vnlogos" className="underline underline-offset-2 hover:text-foreground">api.npmjs.org</a>}
            rows={[[t("Last 7 days", "7 ngày qua"), fmt(data.npm?.week)], [t("Last 30 days", "30 ngày qua"), fmt(data.npm?.month)]]}
            note={data.npm?.through ? `${t("through", "đến hết")} ${ddmm(data.npm.through)}` : undefined} />
          <Tile name={t("jsDelivr hits", "Lượt tải qua jsDelivr")} source={<a href="https://www.jsdelivr.com/package/npm/vnlogos" className="underline underline-offset-2 hover:text-foreground">data.jsdelivr.com</a>}
            rows={[[t("Last 7 days", "7 ngày qua"), fmt(data.jsdelivr?.week)], [t("Last 30 days", "30 ngày qua"), fmt(data.jsdelivr?.month)]]}
            note={data.jsdelivr?.through ? `${t("through", "đến hết")} ${ddmm(data.jsdelivr.through)} · ${t("two days late", "trễ hai ngày")}` : undefined} />
          <Tile name={t("PyPI downloads", "Lượt tải PyPI")} source={<a href="https://pypistats.org/packages/vnlogos" className="underline underline-offset-2 hover:text-foreground">pypistats.org</a>}
            rows={[[t("Last day", "Hôm qua"), fmt(data.pypi?.day)], [t("Last 7 days", "7 ngày qua"), fmt(data.pypi?.week)], [t("Last 30 days", "30 ngày qua"), fmt(data.pypi?.month)]]} />
          <Tile name={t("GitHub stars", "Sao GitHub")} source={<a href="https://github.com/RinNguyens/vnlogos" className="underline underline-offset-2 hover:text-foreground">api.github.com</a>}
            rows={[[t("Now", "Hiện tại"), fmt(data.github?.stars)]]} big />
        </div>
      </section>

      <section aria-labelledby="h-days">
        <SectionTop id="h-days" label={range ? `${range} · UTC` : undefined} title={t("Day by day", "Từng ngày")} />
        <div className={cn(TRAY, "grid grid-cols-[minmax(0,1fr)] gap-2 lg:grid-cols-2")}>
          {KEYS.map((k) => {
            const points: Point[] = data.daily.map((r) => ({ d: r.d, n: r[k] }))
            const counted = points.filter((p) => p.n != null) as { d: string; n: number }[]
            const total = counted.reduce((s, p) => s + p.n, 0)
            const avg = counted.length ? Math.round(total / counted.length) : null
            const w = words[k]
            const late = counted.length > 0 && counted.at(-1)!.d !== data.to ? counted.at(-1)!.d : null
            return (
              <article key={k} aria-labelledby={`h-${k}`} className={cn(CARD, "min-w-0 overflow-hidden p-6 max-sm:p-4.5")}>
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                  <div className="min-w-0">
                    <h3 id={`h-${k}`} className="text-base leading-6 font-bold">{w.name}</h3>
                    <p className="text-[13px] leading-[19px] text-muted-foreground">
                      {w.source}{late ? ` · ${t("through", "đến hết")} ${ddmm(late)}` : ""}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-[30px] leading-9 font-bold tracking-[-1px] tabular-nums">{counted.length ? fmt(w.avg ? avg : total) : "–"}</div>
                    <div className="text-[13px] leading-[19px] text-muted-foreground">
                      {w.avg ? t(`a day on average, ${counted.length} days`, `trung bình mỗi ngày, ${counted.length} ngày`) : t(`in ${counted.length} days`, `trong ${counted.length} ngày`)}
                    </div>
                  </div>
                </div>
                <DayChart points={points} label={w.name} locale={locale} lang={lang} seen={seen} height={190} />
              </article>
            )
          })}
        </div>
        <p className={cn(NOTE, "mt-4 max-w-[68em] px-3.5")}>
          {t("Unique IPs are Cloudflare's count of different IP addresses that reached vnlogos.com each day. They are not people: one person can come from several addresses, many people can share one, and bots count too. That is why the card shows a daily average rather than a 30-day sum.",
            "IP duy nhất là số địa chỉ IP khác nhau mà Cloudflare thấy truy cập vnlogos.com mỗi ngày. Đó không phải số người: một người có thể dùng nhiều địa chỉ, nhiều người có thể chung một địa chỉ, và bot cũng được tính. Vì vậy thẻ này ghi trung bình mỗi ngày thay vì cộng 30 ngày.")}
        </p>
      </section>

      <section aria-labelledby="h-how">
        <SectionTop id="h-how" title={t("What is counted, and what is not", "Đếm gì, và không đếm gì")} />
        <ul className={cn(TRAY, "grid gap-2 text-[15px] leading-[23px] md:grid-cols-2 [&>li]:rounded-[27px] [&>li]:bg-card [&>li]:p-6 max-sm:[&>li]:p-5")}>
          <li>{t("Only totals per day are published, and the countries with a rough shade from fewer to more visits, without their numbers: no pages, logos, referrers or IP addresses.", "Chỉ công bố tổng theo ngày, và các quốc gia với độ đậm nhạt ước chừng theo lượt xem, không kèm con số: không có trang, logo, trang giới thiệu hay địa chỉ IP.")}</li>
          <li>{t("Page views, copies and downloads come from the site's own counter, which keeps no cookie and no IP address.", "Lượt xem, lượt copy và lượt tải đến từ bộ đếm riêng của website, không dùng cookie và không giữ địa chỉ IP.")}{" "}
            <SiteLink to="privacy/#counting" className="underline underline-offset-2 hover:text-foreground">{t("What the counter records", "Bộ đếm ghi những gì")}</SiteLink></li>
          <li>{t("npm and jsDelivr count a day only after it ends, jsDelivr about two days late, so the last days of their charts can be empty.", "npm và jsDelivr chỉ đếm xong một ngày khi ngày đó đã qua, jsDelivr trễ khoảng hai ngày, nên vài ngày cuối trên biểu đồ của chúng có thể trống.")}</li>
          <li>{t(`Nothing before ${ddmm(data.launch)}/${data.launch.slice(0, 4)}, the day vnlogos.com went public. The numbers are fetched at most once an hour.`, `Không tính gì trước ${ddmm(data.launch)}/${data.launch.slice(0, 4)}, ngày vnlogos.com ra mắt. Số liệu được lấy lại nhiều nhất mỗi giờ một lần.`)}</li>
        </ul>
      </section>
    </main>
  )
}

function Status({ state, data, lang }: { state: "loading" | "live" | "failed"; data: Open; lang: Lang }) {
  const t = tFor(lang)
  // Written out by hand, so the prerendered page and the browser agree whatever the locale.
  const at = `${data.generated.slice(11, 16)}, ${ddmm(data.generated.slice(0, 10))}`
  if (data.sample) return <span className="rounded-full bg-muted px-3 py-1 font-semibold text-foreground">{t("Made-up numbers from wrangler dev", "Số bịa khi chạy wrangler dev")}</span>
  if (state === "live") return <span>{t("Updated", "Cập nhật")} {at} UTC</span>
  return (
    <span className={cn(state === "failed" && "text-foreground")}>
      {state === "loading" ? t("Loading today's numbers…", "Đang tải số mới…") : t("Couldn't load the latest numbers.", "Không tải được số mới.")}
      {" "}{t(`Showing the snapshot of ${at} UTC.`, `Đang hiện bản chụp lúc ${at} UTC.`)}
    </span>
  )
}

function Tile({ name, source, rows, note, big = false }: { name: string; source: ReactNode; rows: [string, string][]; note?: string; big?: boolean }) {
  return (
    <div className={cn(CARD, "flex min-w-0 flex-col gap-5 p-6 max-sm:p-5")}>
      <div>
        <h3 className="text-base leading-6 font-bold">{name}</h3>
        <p className="text-[13px] leading-[19px] text-muted-foreground">{source}{note ? ` · ${note}` : ""}</p>
      </div>
      <dl className="mt-auto grid gap-1.5">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3">
            <dt className="text-[14px] text-muted-foreground">{label}</dt>
            <dd className={cn("font-bold tabular-nums", big ? "text-[34px] leading-10 tracking-[-1px]" : "text-xl leading-7 tracking-[-.4px]")}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
