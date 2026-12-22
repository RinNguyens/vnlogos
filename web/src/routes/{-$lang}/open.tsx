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
import { FRAME } from "@/components/logo/parts"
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
    <main id="main" className={FRAME}>
      <section aria-labelledby="h-open" className="px-5 pt-14 pb-10 sm:px-8 lg:px-12">
        <span className="eyebrow">{t("Open numbers", "Số liệu mở")}</span>
        <h1 id="h-open" className="mt-3 max-w-[16em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
          {t("How much vnlogos is used, in public", "vnlogos được dùng bao nhiêu, công khai")}
        </h1>
        <p className="mt-4 max-w-[38em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
          {t("Views and downloads on vnlogos.com, files fetched through jsDelivr, installs from npm and PyPI, and GitHub stars. Daily totals for the last 30 full days (UTC), updated every day. Each number says where it comes from.",
            "Lượt xem và lượt tải trên vnlogos.com, file tải qua jsDelivr, lượt cài từ npm và PyPI, và số sao GitHub. Tổng theo ngày của 30 ngày trọn gần nhất (giờ UTC), cập nhật mỗi ngày. Mỗi con số ghi rõ nguồn.")}
        </p>
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] text-muted-foreground" aria-live="polite">
          <Status state={state} data={data} lang={lang} />
          <a href="/api/open.json" className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-foreground"><BracesIcon className="size-3.5" aria-hidden="true" />/api/open.json</a>
        </p>
      </section>

      <section aria-labelledby="h-packages" className="border-t px-5 py-10 sm:px-8 lg:px-12">
        <h2 id="h-packages" className="text-xl font-semibold tracking-tight">{t("Packages and repository", "Gói và kho mã")}</h2>
        <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border bg-border sm:grid-cols-2 lg:grid-cols-4">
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

      <section aria-labelledby="h-days" className="border-t px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 id="h-days" className="text-xl font-semibold tracking-tight">{t("Day by day", "Từng ngày")}</h2>
          {range && <span className="font-mono text-[11.5px] text-muted-foreground">{range} · UTC</span>}
        </div>
        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          {KEYS.map((k) => {
            const points: Point[] = data.daily.map((r) => ({ d: r.d, n: r[k] }))
            const counted = points.filter((p) => p.n != null) as { d: string; n: number }[]
            const total = counted.reduce((s, p) => s + p.n, 0)
            const avg = counted.length ? Math.round(total / counted.length) : null
            const w = words[k]
            const late = counted.length > 0 && counted.at(-1)!.d !== data.to ? counted.at(-1)!.d : null
            return (
              <article key={k} aria-labelledby={`h-${k}`} className="min-w-0 overflow-hidden rounded-[14px] border bg-panel p-4.5 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                  <div className="min-w-0">
                    <h3 id={`h-${k}`} className="text-[15px] font-semibold">{w.name}</h3>
                    <p className="mt-0.5 font-mono text-[11.5px] leading-snug text-muted-foreground">
                      {w.source}{late ? ` · ${t("through", "đến hết")} ${ddmm(late)}` : ""}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-[26px] leading-tight font-bold tracking-[-0.03em] text-gold tabular-nums">{counted.length ? fmt(w.avg ? avg : total) : "–"}</div>
                    <div className="text-[12px] text-muted-foreground">
                      {w.avg ? t(`a day on average, ${counted.length} days`, `trung bình mỗi ngày, ${counted.length} ngày`) : t(`in ${counted.length} days`, `trong ${counted.length} ngày`)}
                    </div>
                  </div>
                </div>
                <DayChart points={points} label={w.name} locale={locale} lang={lang} seen={seen} height={190} />
              </article>
            )
          })}
        </div>
        <p className="mt-4 max-w-[40em] text-sm text-muted-foreground">
          {t("Unique IPs are Cloudflare's count of different IP addresses that reached vnlogos.com each day. They are not people: one person can come from several addresses, many people can share one, and bots count too. That is why the card shows a daily average rather than a 30-day sum.",
            "IP duy nhất là số địa chỉ IP khác nhau mà Cloudflare thấy truy cập vnlogos.com mỗi ngày. Đó không phải số người: một người có thể dùng nhiều địa chỉ, nhiều người có thể chung một địa chỉ, và bot cũng được tính. Vì vậy thẻ này ghi trung bình mỗi ngày thay vì cộng 30 ngày.")}
        </p>
      </section>

      <section aria-labelledby="h-how" className="border-t px-5 py-10 sm:px-8 lg:px-12">
        <h2 id="h-how" className="text-xl font-semibold tracking-tight">{t("What is counted, and what is not", "Đếm gì, và không đếm gì")}</h2>
        <ul className="mt-4 max-w-[48em] list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:text-gold">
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
  if (data.sample) return <span className="rounded-full border border-gold/40 px-2 py-0.5 text-gold">{t("Made-up numbers from wrangler dev", "Số bịa khi chạy wrangler dev")}</span>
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
    <div className="flex min-w-0 flex-col gap-3 bg-background p-4.5">
      <div>
        <h3 className="text-[14px] font-semibold">{name}</h3>
        <p className="mt-0.5 font-mono text-[11.5px] text-muted-foreground">{source}{note ? ` · ${note}` : ""}</p>
      </div>
      <dl className="mt-auto grid gap-1.5">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3">
            <dt className="text-[13px] text-muted-foreground">{label}</dt>
            <dd className={cn("font-bold tracking-[-0.02em] tabular-nums", big ? "text-[30px] leading-tight text-gold" : "text-[19px]")}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
