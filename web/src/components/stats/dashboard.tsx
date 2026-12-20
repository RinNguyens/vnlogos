// The private stats page (/stats/, behind Cloudflare Access), drawn as board "02 · Thống kê (bklit)"
// of the "vnlogos v2" canvas: six sources a day since launch (jsDelivr downloads and bandwidth, npm,
// PyPI, page views and Cloudflare visitors), then thirteen figures. One request, /stats/api?days=all;
// the period buttons and the brush only pick days out of it, so every tile recomputes at once.
// Days run to yesterday (UTC): today is not over. A day a source has not counted yet is "chưa có số",
// never 0. Styles: styles/stats.css; charts: components/stats/v2.tsx.
import { useCallback, useEffect, useState, type ReactNode } from "react"
import { LogOutIcon, MoonIcon, RefreshCwIcon, SunIcon, TriangleAlertIcon } from "lucide-react"
import { line, curveMonotoneX } from "d3-shape"
import { scaleLinear } from "d3-scale"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { DrumMark } from "@/components/site/drum"
import { Top10, logoUses } from "@/components/stats/top10"
import { Geo, GitHubTraffic } from "@/components/stats/geo"
import { AreaTrend, Columns, Donut, Funnel, Heat, Overview, Rings, Spark, type Mark, type Share } from "@/components/stats/v2"
import { setTheme, useTheme } from "@/lib/theme"
import { dayLabel, failed, LAUNCH, fetchStats, fmt, type Cdn, type Day, type Row, type Stats } from "@/lib/stats"

const DAY = 864e5
const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10)
const n1 = (v: number) => v.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const pct = (a: number, b: number) => (b ? `${n1((a / b) * 100)}%` : "–")
const pctD = (x: number, y: number) => (y ? `${x >= y ? "▲" : "▼"} ${n1(Math.abs(x / y - 1) * 100)}%` : "—")
const sumOf = (a: (number | null)[]) => a.reduce<number>((s, v) => s + (v ?? 0), 0)
const defd = (a: (number | null)[]) => a.filter((v): v is number => v != null)
/** Semantic versions, oldest first. */
const semver = (a: string, b: string) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] }

type Key = "cdn" | "bw" | "npm" | "pypi" | "view" | "visitors"
type Metric = { k: Key; label: string; title: string; sub: string; unit: string; color: string; dec?: boolean; v: (number | null)[]; error?: string; kpi: string; note: string }

export function StatsDashboard() {
  const [data, setData] = useState<Stats | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const theme = useTheme()
  const load = useCallback(async () => {
    setLoading(true)
    setError("")
    try { setData(await fetchStats("all")) } catch (e) { setError((e as Error).message) } finally { setLoading(false) }
  }, [])
  useEffect(() => { load() }, [load])

  return (
    <div className="sv2 min-h-screen">
      <header className="border-b sv-rule">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-5 gap-y-3 px-4 py-3.5 sm:px-8 sm:py-4">
          <a href="/" className="flex items-center gap-2.5">
            <DrumMark size={28} />
            <span className="text-[17px] font-bold tracking-tight">vnlogos</span>
            <span className="rounded-md px-2 py-0.5 text-xs font-medium" style={{ background: "var(--sv-soft)", color: "var(--sv-ink-2)" }}>Thống kê</span>
          </a>
          {data?.sample && <span className="sv-chip" style={{ background: "color-mix(in srgb, var(--sv-gold) 18%, transparent)", color: "var(--sv-gold-text)" }}>Dữ liệu mẫu</span>}
          <nav aria-label="Trang thống kê khác" className="order-last -mx-1 flex w-full gap-1 overflow-x-auto text-sm [scrollbar-width:none] md:order-none md:mx-0 md:ml-auto md:w-auto">
            {[["/stats/sites/", "Website dùng vnlogos"], ["/stats/orders/", "Đơn hàng"], ["/stats/match/", "Khớp sao kê"]].map(([href, l]) => (
              <a key={href} href={href} className="shrink-0 rounded-lg px-3 py-2 text-[color:var(--sv-ink-3)] transition-colors hover:bg-[color:var(--sv-soft)] hover:text-[color:var(--sv-ink)]">{l}</a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5 md:ml-0">
            <IconButton onClick={load} disabled={loading} label="Tải lại"><RefreshCwIcon className={loading ? "size-4 animate-spin" : "size-4"} /></IconButton>
            <IconButton onClick={() => setTheme(theme === "dark" ? "light" : "dark")} label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>
              {theme === "dark" ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
            </IconButton>
            <form method="post" action="/stats/logout">
              <button type="submit" className="flex h-9 items-center gap-2 rounded-[10px] border px-3 text-sm sv-rule transition-colors hover:bg-[color:var(--sv-soft)]" style={{ background: "var(--sv-surface)" }}>
                <LogOutIcon className="size-4" /> <span className="hidden sm:inline">Đăng xuất</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-8 sm:pb-20">
        {error && (
          <Alert variant="destructive" className="mt-6">
            <TriangleAlertIcon />
            <AlertTitle>Không tải được số liệu</AlertTitle>
            <AlertDescription>{error}. Nếu phiên đăng nhập đã hết hạn, tải lại trang để đăng nhập lại.</AlertDescription>
          </Alert>
        )}
        {!data ? <Loading /> : <Board data={data} loading={loading} />}
      </main>
    </div>
  )
}

function IconButton({ onClick, disabled, label, children }: { onClick: () => void; disabled?: boolean; label: string; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label}
      className="grid size-9 place-items-center rounded-[10px] border sv-rule transition-colors hover:bg-[color:var(--sv-soft)] disabled:opacity-60" style={{ background: "var(--sv-surface)" }}>
      {children}
    </button>
  )
}

function Loading() {
  return (
    <div className="grid gap-4 pt-12">
      <Skeleton className="h-16 max-w-2xl rounded-2xl" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}</div>
      <Skeleton className="h-[460px] rounded-2xl" />
    </div>
  )
}

// ---------------------------------------------------------------- the board
function Board({ data, loading }: { data: Stats; loading: boolean }) {
  const { events: ev, zone, cdn, npm, github: gh } = data
  const pypi = data.pypi ?? { error: "Worker cũ: chưa có PyPI" }
  const rel = data.releases && !failed(data.releases) ? data.releases : []
  const end = addDays(data.generated.slice(0, 10), -1)
  const dates: string[] = []
  for (let d = LAUNCH; d <= end; d = addDays(d, 1)) dates.push(d)
  const N = dates.length
  const yr = end.slice(0, 4)
  const dm = (i: number) => (dates[i] ? dayLabel(dates[i]) : "")

  /** One value a day: null after `through`, before `from`, and everywhere if the source failed. */
  const col = (list: { d: string; n: number }[] | null, through?: string, from?: string) => {
    if (!list) return dates.map(() => null)
    const m = new Map<string, number>()
    for (const r of list) m.set(r.d, (m.get(r.d) || 0) + r.n)
    return dates.map((d) => ((through && d > through) || (from && d < from) ? null : m.get(d) ?? 0))
  }
  const cdnT = failed(cdn) ? undefined : cdn.through, npmT = failed(npm) ? undefined : npm.through, pyT = failed(pypi) ? undefined : pypi.through
  const evDaily = failed(ev) ? null : ev.daily
  const upto = (t?: string) => (t ? `${dm(0)} tới ${dayLabel(t)}` : "")
  const S: Metric[] = [
    { k: "cdn", label: "Tải CDN", kpi: "Lượt tải qua CDN", title: "Lượt tải qua jsDelivr mỗi ngày", sub: `File logo, dữ liệu và bản build gọi qua cdn.jsdelivr.net, ${upto(cdnT)}`, unit: "lượt", color: "var(--sv-red)",
      v: col(failed(cdn) ? null : cdn.daily, cdnT), error: failed(cdn) ? cdn.error : undefined, note: !failed(cdn) && cdn.rank ? `hạng ${fmt(cdn.rank)} trong gói npm` : "cdn.jsdelivr.net" },
    { k: "bw", label: "Băng thông", kpi: "Băng thông CDN", title: "Băng thông jsDelivr mỗi ngày", sub: `Megabyte gửi đi qua CDN, ${upto(cdnT)}`, unit: "MB", dec: true, color: "var(--sv-brown)",
      v: col(failed(cdn) || !cdn.bandwidth ? null : cdn.bandwidth.daily.map((x) => ({ d: x.d, n: x.n / 1e6 })), cdnT), error: failed(cdn) ? cdn.error : !cdn.bandwidth ? "Worker cũ: chưa có băng thông" : undefined, note: "jsDelivr, megabyte" },
    { k: "npm", label: "npm", kpi: "Tải gói npm", title: "Lượt tải gói npm mỗi ngày", sub: `npm install vnlogos, ${upto(npmT)}`, unit: "lượt", color: "var(--sv-gold)",
      v: col(failed(npm) || npm.note ? null : npm.daily, npmT), error: failed(npm) ? npm.error : npm.note,
      note: !failed(npm) && npm.stale ? `số lưu lúc ${new Date(npm.stale).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}` : "npm install vnlogos" },
    { k: "pypi", label: "PyPI", kpi: "Tải gói PyPI", title: "Lượt tải gói PyPI mỗi ngày", sub: `pip install vnlogos, không tính mirror, ${!failed(pypi) && pypi.daily[0] ? `${dayLabel(pypi.daily[0].d)} tới ${dayLabel(pyT ?? end)}` : ""}`, unit: "lượt", color: "var(--sv-green)",
      v: col(failed(pypi) ? null : pypi.daily, pyT, failed(pypi) ? undefined : pypi.daily[0]?.d), error: failed(pypi) ? pypi.error : undefined, note: "pip, không tính mirror" },
    { k: "view", label: "Xem trang", kpi: "Lượt xem trang", title: "Lượt xem trang mỗi ngày", sub: `Trang logo, icon và docs trên vnlogos.com, ${dm(0)} tới ${dm(N - 1)}`, unit: "lượt xem", color: "var(--sv-mist)",
      v: col(evDaily && evDaily.filter((r) => r.a === "view")), error: failed(ev) ? ev.error : undefined, note: "trên vnlogos.com" },
    { k: "visitors", label: "Khách", kpi: "Khách truy cập", title: "Khách truy cập mỗi ngày", sub: `IP khác nhau mỗi ngày theo Cloudflare, kể cả bot, ${dm(0)} tới ${dm(N - 1)}`, unit: "khách", color: "var(--sv-ink)",
      v: col(failed(zone) ? null : zone.map((z) => ({ d: z.d, n: z.uniques }))), error: failed(zone) ? zone.error : undefined, note: "IP khác nhau, cộng theo ngày" },
  ]
  const byKey = Object.fromEntries(S.map((m) => [m.k, m])) as Record<Key, Metric>
  const act = (pick: (a: string) => boolean) => col(evDaily && evDaily.filter((r) => pick(r.a)))
  const site = { view: byKey.view.v, dl: act((a) => a === "download"), link: act((a) => a === "copy-url" || a === "copy-hex" || a === "copy-code"), svg: act((a) => a === "copy-svg") }

  // Releases: the last one of each day, by its index in `dates`.
  const relAt: Record<number, string> = {}
  const relDay: Record<string, string> = {}
  for (const r of rel) { const i = dates.indexOf(r.at.slice(0, 10)); if (i >= 0) { relAt[i] = `v${r.k}`; relDay[dates[i]] = `v${r.k}` } }
  const relDate = Object.fromEntries(rel.map((r) => [r.k, r.at.slice(0, 10)]))

  // The periods end on the last day every package source has counted, so they compare like with like.
  const ends = [cdnT, npmT, pyT].filter((t): t is string => !!t).map((t) => dates.indexOf(t)).filter((i) => i >= 0)
  const e = Math.min(N - 1, ...(ends.length ? ends : [N - 1]))
  const PER: Record<string, [number, number]> = { "1": [N - 1, N - 1], "7": [Math.max(0, e - 6), e], "14": [Math.max(0, e - 13), e], all: [0, N - 1] }
  const [[a, b], setAB] = useState<[number, number]>(PER.all)
  const per = Object.keys(PER).find((k) => PER[k][0] === a && PER[k][1] === b) ?? ""
  const single = a === b
  const rangeLabel = single ? `${a === N - 1 ? "Hôm qua · " : ""}${dm(a)}/${yr} · 1 ngày` : `${dm(a)} – ${dm(b)}/${yr} · ${b - a + 1} ngày`
  const through = [cdnT && `jsDelivr tới ${dayLabel(cdnT)}`, npmT && pyT && npmT === pyT ? `npm, PyPI tới ${dayLabel(npmT)}/${yr}` : [npmT && `npm tới ${dayLabel(npmT)}`, pyT && `PyPI tới ${dayLabel(pyT)}`].filter(Boolean).join(" · ")].filter(Boolean).join(" · ")

  return (
    <>
      <section id="tong-quan" className="flex flex-wrap items-end justify-between gap-6 pt-8 pb-6 sm:gap-8 sm:pt-14 sm:pb-8">
        <div className="grid max-w-[780px] gap-3 sm:gap-4">
          <p className="sv-in sv-mono flex items-center gap-2.5 text-[11px] text-muted-foreground sm:text-xs">
            <span className="relative size-2 shrink-0">
              <span className="sv-pulse absolute inset-0 rounded-full" style={{ background: "var(--sv-red)" }} />
              <span className="absolute inset-0 rounded-full" style={{ background: "var(--sv-red)" }} />
            </span>
            {loading ? "Đang tải lại…" : <>Thống kê · {through || `cập nhật ${new Date(data.generated).toLocaleString("vi-VN")}`}</>}
          </p>
          <h1 className="sv-in text-[38px] leading-[1.03] font-bold tracking-[-0.045em] text-balance sm:text-[clamp(40px,5vw,64px)]" style={{ animationDelay: "80ms" }}>Logo nào đang được dùng nhiều nhất?</h1>
          <p className="sv-in text-[15px] leading-relaxed sm:text-lg" style={{ color: "var(--sv-ink-3)", animationDelay: "160ms" }}>
            Số liệu thật từ jsDelivr, npm, PyPI, GitHub và sự kiện trên vnlogos.com, tính từ ngày ra mắt {dayLabel(LAUNCH)}/{LAUNCH.slice(0, 4)}.<span className="hidden sm:inline"> Chọn khoảng ngày ở đây hoặc kéo hai tay nắm dưới biểu đồ: mọi ô số sẽ tính lại theo khoảng đó.</span>
          </p>
          {data.sample && <p className="text-sm" style={{ color: "var(--sv-gold-text)" }}>Số bịa để xem giao diện khi chạy <code className="sv-mono text-xs">wrangler dev</code>; trên vnlogos.com trang hiện số thật.</p>}
        </div>
        <div className="sv-in grid w-full gap-2.5 sm:w-auto sm:justify-items-end" style={{ animationDelay: "240ms" }}>
          <div className="sv-seg grid w-full grid-cols-4 sm:inline-flex sm:w-auto [&>button]:h-10 sm:[&>button]:h-[38px] sm:[&>button]:px-4 sm:[&>button]:text-sm" role="group" aria-label="Khoảng ngày">
            {([["1", "Hôm qua"], ["7", "7 ngày"], ["14", "14 ngày"], ["all", "Từ ra mắt"]] as const).map(([k, l]) => (
              <button key={k} type="button" aria-pressed={per === k} onClick={() => setAB(PER[k])}>{l}</button>
            ))}
          </div>
          <span className="sv-mono text-center text-xs sm:text-right" style={{ color: "var(--sv-ink-3)" }}>{rangeLabel}</span>
        </div>
      </section>

      <SectionNav />

      <section aria-label="Số tổng" className="grid grid-cols-2 gap-2.5 pt-5 sm:grid-cols-3 sm:gap-0 sm:border-b sm:pt-0 sv-rule xl:grid-cols-6">
        {S.map((m, i) => <Kpi key={m.k} m={m} a={a} b={b} dm={dm} delay={i * 60} />)}
      </section>

      <Trend key={`${a}-${b}`} S={S} a={a} b={b} N={N} dates={dates} dm={dm} relAt={relAt} yr={yr} onRange={(x, y) => setAB([x, y])} />

      <Insights S={byKey} cdn={cdn} site={site} a={a} b={b} dm={dm} relAt={relAt} />

      {failed(cdn) ? <Section id="top-10" fig="Fig. 03 · BarChart xếp chồng" title="Top 10 logo"><Problem text={cdn.error} /></Section> : <Top10 files={cdn.files} window={cdnWindow(cdn)} />}

      <section className="grid border-b sv-rule lg:grid-cols-2">
        <Versions cdn={cdn} relDate={relDate} className="lg:border-r lg:pr-8" />
        <Formats cdn={cdn} className="lg:pl-8" />
      </section>

      <section className="grid border-b sv-rule lg:grid-cols-2">
        <Figure id="lich" fig="Fig. 06 · Heatmap" title="Lịch tải CDN" desc="Mỗi ô một ngày, đậm hơn là nhiều hơn (thang log). Ô có viền là ngày phát hành. Bấm một ô để xem số." className="lg:border-r lg:pr-8">
          {byKey.cdn.error ? <Problem text={byKey.cdn.error} /> : <Heat data={dates.map((d, i) => ({ d, n: byKey.cdn.v[i] }))} unit="lượt tải" marks={relDay} />}
        </Figure>
        <Bandwidth m={byKey.bw} cdn={cdn} dates={dates} relAt={relAt} className="lg:pl-8" />
      </section>

      <section className="grid border-b sv-rule lg:grid-cols-2">
        <Figure id="tren-site" fig="Fig. 08 · FunnelChart" title="Từ xem tới dùng" desc={`Sự kiện trên vnlogos.com, ${dm(a)} tới ${dm(b)}. Tỉ lệ tính trên lượt xem trang, chiều cao theo thang log.`} className="lg:border-r lg:pr-8">
          {failed(ev) ? <Problem text={ev.error} /> : <SiteFunnel views={sumOf(site.view.slice(a, b + 1))} dl={sumOf(site.dl.slice(a, b + 1))} link={sumOf(site.link.slice(a, b + 1))} svg={sumOf(site.svg.slice(a, b + 1))} />}
        </Figure>
        <Channels S={byKey} dates={dates} dm={dm} gh={gh} className="lg:pl-8" />
      </section>

      <Geo data={data} />
      <GitHubTraffic data={data} />

      <section className="grid gap-5 pt-9 text-[13px] leading-relaxed sm:grid-cols-2 sm:gap-7 lg:grid-cols-4" style={{ color: "var(--sv-ink-3)" }}>
        <p><B>Nguồn.</B> Lượt tải gói, băng thông, phiên bản và từng file: data.jsdelivr.com{!failed(cdn) ? `, kỳ ${cdnWindow(cdn).replace(/^trong /, "")}` : ""}. npm: api.npmjs.org. PyPI: pypistats.org, không tính mirror. Ngày phát hành: registry.npmjs.org. Sao, fork và lưu lượng repo (14 ngày): API của GitHub.</p>
        <p><B>Sự kiện trên site.</B> Lượt xem, copy và tải đếm trên vnlogos.com theo ngày UTC, tới hết hôm qua. Quốc gia là mọi nước có lượt xem; trang và nguồn truy cập là 30 trang và 20 nguồn đầu. Khách là số IP khác nhau Cloudflare đếm mỗi ngày, kể cả bot, nên cộng lại lớn hơn số người.</p>
        <p><B>Cách đếm theo logo.</B> jsDelivr trả 100 file đầu cho mỗi phiên bản. Số theo logo cộng sáu phiên bản được tải nhiều nhất và gộp SVG, PNG, bản một màu của cùng logo, nên nhỏ hơn tổng của cả gói. Những ngày nguồn chưa đếm hiện là “chưa có số”, không phải 0.</p>
        <p><B>Biểu đồ.</B> Toán của bklit UI: curveMonotoneX và curveBumpX của d3-shape, scaleBand và scaleLinear của d3-scale, hiện ra trong 1.100 ms theo cubic-bezier(0.85, 0, 0.15, 1). Bản đồ: world-atlas 110m, Equal Earth của d3-geo. Quốc kỳ: flag-icons. Bật Giảm chuyển động thì mọi hình đứng yên.</p>
      </section>
    </>
  )
}

const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold" style={{ color: "var(--sv-ink)" }}>{children}</strong>
const cdnWindow = (cdn: Cdn) => `trong ${({ day: "1 ngày", week: "7 ngày", month: "30 ngày", quarter: "90 ngày", year: "365 ngày" } as Record<string, string>)[cdn.period ?? "month"] ?? "30 ngày"}${cdn.through ? ` tới ${dayLabel(cdn.through)}` : ""}`

function SectionNav() {
  const links = [["tong-quan", "Tổng quan"], ["theo-ngay", "Theo ngày"], ["doc-nhanh", "Đọc nhanh"], ["top-10", "Top 10"], ["phien-ban", "Phiên bản"], ["dinh-dang", "Định dạng"], ["lich", "Lịch"], ["bang-thong", "Băng thông"], ["tren-site", "Trên site"], ["kenh", "Các kênh"], ["ban-do", "Bản đồ"], ["trang-xem", "Trang xem nhiều"], ["nguon-truy-cap", "Nguồn truy cập"], ["github", "GitHub"]]
  return (
    <nav aria-label="Các phần" className="sticky top-0 z-20 -mx-4 flex gap-1.5 overflow-x-auto border-y px-4 py-2.5 backdrop-blur-md [scrollbar-width:none] sv-rule sm:mx-0 sm:gap-0 sm:px-0 sm:py-2 lg:justify-between" style={{ background: "color-mix(in srgb, var(--sv-paper) 92%, transparent)" }}>
      {links.map(([id, l]) => (
        <a key={id} href={`#${id}`} className="shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-colors sv-rule hover:bg-[color:var(--sv-soft)] sm:rounded-lg sm:border-0 sm:px-2.5 lg:px-[3px] lg:text-[12.5px] xl:px-2 xl:text-sm" style={{ color: "var(--sv-ink-3)" }}>{l}</a>
      ))}
    </nav>
  )
}

// ---------------------------------------------------------------- KPI tiles
/** The last counted day at i or the one before it (sources are a day late), or -1. */
const lastDef = (v: (number | null)[], i: number) => { for (let j = i; j >= Math.max(0, i - 1); j--) if (v[j] != null) return j; return -1 }

function Kpi({ m, a, b, dm, delay }: { m: Metric; a: number; b: number; dm: (i: number) => string; delay: number }) {
  const f = (v: number) => (m.dec ? n1(v) : fmt(Math.round(v)))
  let value = "—", delta = "chưa có số liệu", tone = "sv-flat", note = m.note, spark: Day[] = []
  if (m.error) { delta = "lỗi nguồn"; note = m.error }
  else if (a === b) {
    const j = lastDef(m.v, a)
    if (j >= 0) {
      const v = m.v[j] ?? 0, pv = j > 0 ? m.v[j - 1] : null
      value = f(v)
      delta = pv == null ? "chưa có ngày trước" : `${pctD(v, pv)} so với ${dm(j - 1)}`
      tone = pv == null ? "sv-flat" : v >= pv ? "sv-up" : "sv-down"
      note = j < a ? `số ngày ${dm(j)}: nguồn chậm 1 ngày` : `ngày ${dm(j)} · đường là 7 ngày gần nhất`
      spark = m.v.slice(Math.max(0, j - 6), j + 1).map((n, i) => ({ d: String(i), n }))
    } else note = `theo ngày chưa có ${dm(a)}`
  } else {
    const cur = m.v.slice(a, b + 1), len = b - a + 1
    const prev = a - len >= 0 ? m.v.slice(a - len, a) : []
    const has = defd(cur).length > 0
    const full = prev.length === len && defd(prev).length === len && defd(cur).length === len
    const d = full && sumOf(prev) > 0 ? sumOf(cur) / sumOf(prev) - 1 : null
    value = has ? f(sumOf(cur)) : "—"
    delta = d == null ? (has ? "chưa có kỳ trước" : "chưa có số liệu") : `${d >= 0 ? "▲" : "▼"} ${n1(Math.abs(d) * 100)}% so với kỳ trước`
    tone = d == null ? "sv-flat" : d >= 0 ? "sv-up" : "sv-down"
    spark = cur.map((n, i) => ({ d: String(i), n }))
  }
  return (
    <div className="sv-tile sv-in flex min-w-0 flex-col gap-2 rounded-[14px] border p-3.5 sv-rule sm:gap-2.5 bg-[var(--sv-surface)] sm:rounded-none sm:border-0 sm:border-r sm:bg-transparent sm:px-5 sm:pt-6 sm:pb-4.5" style={{ animationDelay: `${delay}ms` }}>
      <span className="flex items-center gap-2 truncate text-xs sm:text-[13px]" style={{ color: "var(--sv-ink-3)" }}><span className="size-2 shrink-0 rounded-[2px]" style={{ background: m.color }} />{m.kpi}</span>
      <span className="text-[26px] leading-none font-bold tracking-[-0.04em] tabular-nums sm:text-[32px]">{value}{m.dec && value !== "—" && <span className="ml-1 text-[13px] font-medium tracking-normal sm:text-[15px]" style={{ color: "var(--sv-ink-3)" }}>MB</span>}</span>
      <span className={`sv-chip self-start truncate ${tone}`}>{delta}</span>
      <Spark data={spark} color={m.color} h={30} />
      <span className="sv-mono truncate text-[10.5px] text-muted-foreground sm:text-[11px]" title={note}>{note}</span>
    </div>
  )
}

// ---------------------------------------------------------------- Fig. 01
function Trend({ S, a, b, N, dates, dm, relAt, yr, onRange }: { S: Metric[]; a: number; b: number; N: number; dates: string[]; dm: (i: number) => string; relAt: Record<number, string>; yr: string; onRange: (a: number, b: number) => void }) {
  const [k, setK] = useState<Key>("cdn")
  const m = S.find((x) => x.k === k)!
  const single = a === b
  const f = (v: number) => (m.dec ? n1(v) : fmt(Math.round(v)))
  let i0 = a, i1 = b
  if (single) {
    const dj = lastDef(m.v, a)
    if (dj >= 0) { i1 = dj; i0 = Math.max(0, dj - 6); while (i0 < i1 && m.v[i0] == null) i0++ } else { i0 = 1; i1 = 0 }
  } else {
    while (i0 <= i1 && m.v[i0] == null) i0++
    while (i1 >= i0 && m.v[i1] == null) i1--
  }
  const has = !m.error && i1 - i0 >= 1
  const win: Day[] = has ? dates.slice(i0, i1 + 1).map((d, j) => ({ d, n: m.v[i0 + j] })) : []
  const vals = defd(win.map((x) => x.n))
  const peakJ = vals.indexOf(Math.max(...vals, 0))
  const sorted = [...vals].sort((x, y) => x - y)
  const med = sorted.length ? (sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2) : 0
  const minJ = vals.indexOf(sorted[0])
  const total = sumOf(vals)
  const marks: Mark[] = Object.entries(relAt).map(([i, label]) => ({ i: +i - i0, label })).filter((x) => x.i >= 0 && x.i < win.length)
  let summary: [string, string, string][] = has ? [
    ["Tổng", `${f(total)} ${m.unit}`, `${vals.length} ngày có số liệu`],
    ["Trung bình mỗi ngày", n1(total / vals.length), m.unit],
    ["Trung vị", f(med), "một nửa số ngày thấp hơn"],
    ["Ngày cao nhất", f(vals[peakJ]), `${dm(i0 + peakJ)}${relAt[i0 + peakJ] ? ` · ${relAt[i0 + peakJ]}` : ""}`],
    ["Ngày thấp nhất", f(vals[minJ]), dm(i0 + minJ)],
  ] : []
  if (single && has) {
    const L = vals.length - 1, dv = vals[L], pv = L > 0 ? vals[L - 1] : null, mean = total / vals.length
    summary = [
      [`${i1 === a && a === N - 1 ? "Hôm qua, " : "Ngày "}${dm(i1)}`, `${f(dv)} ${m.unit}`, relAt[i1] ? `phát hành ${relAt[i1]}` : i1 < a ? `nguồn chậm 1 ngày, chưa có ${dm(a)}` : "một ngày"],
      ["So với ngày trước", pv == null ? "—" : pctD(dv, pv), pv == null ? "" : `${dm(i1 - 1)}: ${f(pv)}`],
      [`Trung bình ${vals.length} ngày`, n1(mean), `${dm(i0)} – ${dm(i1)}`],
      ["So với trung bình", pctD(dv, mean), `ngày này với ${vals.length} ngày`],
      [`Cao nhất ${vals.length} ngày`, f(vals[peakJ]), `${dm(i0 + peakJ)}${relAt[i0 + peakJ] ? ` · ${relAt[i0 + peakJ]}` : ""}`],
    ]
  }
  const sub = single ? (has ? (i1 < a ? `Nguồn này chưa có số ngày ${dm(a)} (chậm 1 ngày), nên hiện ${dm(i1)} và 6 ngày trước đó` : `Ngày ${dm(i1)} và 6 ngày trước đó`) : m.sub) : m.sub
  const ticks = [0, Math.round((N - 1) / 3), Math.round(((N - 1) * 2) / 3), N - 1]
  return (
    <section id="theo-ngay" className="grid scroll-mt-28 gap-4 border-b py-7 sv-rule sm:gap-5 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-5">
        <div className="grid gap-2">
          <p className="sv-fig">Fig. 01 · AreaChart + ChartMarkers + Brush</p>
          <h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-[30px]">{m.title}</h2>
          <p className="text-[13px] sm:text-sm" style={{ color: "var(--sv-ink-3)" }}>{sub}</p>
        </div>
        <div className="sv-seg max-w-full sm:flex-wrap" role="group" aria-label="Chọn số liệu">
          {S.map((x) => <button key={x.k} type="button" aria-pressed={x.k === k} onClick={() => setK(x.k)}>{x.label}</button>)}
        </div>
      </div>
      <div className="sv-card overflow-hidden">
        <div className="px-2 pt-5 pb-2 sm:px-6 sm:pt-6">
          {m.error ? <Problem text={m.error} /> : has
            ? <AreaTrend id={`${k}-${i0}-${i1}`} data={win} color={m.color} unit={m.unit} marks={marks} format={f} extra={(j) => (relAt[i0 + j] ? `Phát hành ${relAt[i0 + j]}` : undefined)} focus={single ? win.length - 1 : undefined} />
            : <div className="grid h-[260px] place-items-center text-center"><div className="grid gap-1.5"><span className="text-lg font-semibold">Chưa có số liệu {m.label} trong khoảng này</span><span className="text-sm" style={{ color: "var(--sv-ink-3)" }}>{m.sub}</span></div></div>}
        </div>
        {summary.length > 0 && (
          <div className="grid grid-cols-2 border-t sv-rule sm:grid-cols-3 lg:grid-cols-5">
            {summary.map(([l, v, note], i) => (
              <div key={l} className={`grid content-start gap-1 border-r border-b px-4 py-3.5 sv-rule sm:px-5 lg:border-b-0 ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                <span className="text-xs" style={{ color: "var(--sv-ink-3)" }}>{l}</span>
                <span className="text-lg font-semibold tracking-[-0.02em] tabular-nums sm:text-xl">{v}</span>
                <span className="sv-mono text-[10.5px] text-muted-foreground">{note}</span>
              </div>
            ))}
          </div>
        )}
        {N > 2 && (
          <div className="hidden gap-2 border-t px-6 pt-3.5 pb-4.5 sv-rule sm:grid" style={{ background: "var(--sv-sunk)" }}>
            <div className="flex justify-between gap-3 text-xs" style={{ color: "var(--sv-ink-3)" }}>
              <span>Kéo hai tay nắm để chọn khoảng ngày</span>
              <span className="sv-mono">{single ? `${dm(a)}/${yr} · 1 ngày` : `${dm(a)} – ${dm(b)}/${yr} · ${b - a + 1} ngày`}</span>
            </div>
            <Overview data={dates.map((d, i) => ({ d, n: m.v[i] }))} color={m.color} from={a} to={b} onFrom={(x) => onRange(x, b)} onTo={(y) => onRange(a, y)} />
            <div className="sv-mono flex justify-between text-[10.5px] text-muted-foreground">{ticks.map((i) => <span key={i}>{dm(i)}</span>)}</div>
          </div>
        )}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- Fig. 02
type Site = Record<"view" | "dl" | "link" | "svg", (number | null)[]>
function Insights({ S, cdn, site, a, b, dm, relAt }: { S: Record<Key, Metric>; cdn: Stats["cdn"]; site: Site; a: number; b: number; dm: (i: number) => string; relAt: Record<number, string> }) {
  const out: { fig: string; href: string; big: string; text: string }[] = []
  // 01 · how much of the period's CDN traffic one day took
  const cv = S.cdn.v.slice(a, b + 1), cd = defd(cv)
  if (!S.cdn.error && cd.length > 1 && sumOf(cd) > 0) {
    const t = sumOf(cd), top = cv.indexOf(Math.max(...cd))
    const relDays = Object.keys(relAt).map(Number).filter((i) => i >= a && i <= b && i !== a + top && S.cdn.v[i] != null)
    const last = relDays.at(-1)
    out.push({ fig: "Theo ngày", href: "#theo-ngay", big: pct(cv[top] ?? 0, t),
      text: `lượt tải CDN của cả ${cd.length} ngày rơi vào một ngày: ${dm(a + top)}${relAt[a + top] ? `, đúng hôm phát hành ${relAt[a + top]}` : ""}.${last != null ? ` Lần phát hành ${relAt[last]} ngày ${dm(last)} kéo thêm ${fmt(S.cdn.v[last])} lượt.` : ""}` })
  }
  // 02 · old versions
  if (!failed(cdn) && cdn.versions.length >= 3) {
    const vs = [...cdn.versions].sort((x, y) => semver(y.k, x.k))
    const tot = cdn.versions.reduce((s, r) => s + r.n, 0)
    const latest = vs[0], prev = vs[1], top = cdn.versions[0]
    const older = vs.filter((v) => semver(v.k, prev.k) < 0).reduce((s, r) => s + r.n, 0)
    out.push({ fig: "Phiên bản", href: "#phien-ban", big: pct(older, tot),
      text: `lượt tải CDN vẫn gọi bản cũ hơn ${prev.k}.${top.k !== latest.k ? ` Riêng ${top.k} chiếm ${pct(top.n, tot)}, bản mới nhất ${latest.k} mới có ${pct(latest.n, tot)}.` : ` Bản mới nhất ${latest.k} chiếm ${pct(latest.n, tot)}.`}` })
  }
  // 03 · which kind of logo the top files are
  if (!failed(cdn)) {
    const uses = logoUses(cdn.files), tot = uses.reduce((s, r) => s + r.t, 0)
    if (tot) {
      const of = (k: string) => uses.filter((r) => r.kind === k).reduce((s, x) => s + x.t, 0)
      const kinds = ([["logo công nghệ", of("tech")], ["logo thương hiệu", of("brand")], ["logo ngân hàng", of("bank")], ["logo món ăn", of("dish")]] as [string, number][]).sort((x, y) => y[1] - x[1])
      const vn = uses.filter((r) => r.kind !== "tech").slice(0, 2)
      const only = (r: (typeof uses)[number]) => (r.png === r.t ? "PNG" : r.svg === r.t ? "SVG màu" : r.mono === r.t ? "SVG một màu" : "")
      const same = vn.length === 2 && only(vn[0]) && only(vn[0]) === only(vn[1]) ? `, cả hai chỉ được gọi bản ${only(vn[0])}` : ""
      out.push({ fig: "Top 10", href: "#top-10", big: pct(kinds[0][1], tot),
        text: `lượt tải ở các file đứng đầu là ${kinds[0][0]}.${vn.length ? ` Logo Việt dẫn đầu là ${vn.map((r) => r.name).join(" và ")}${same}.` : ""}` })
    }
  }
  // 04 · what a page view leads to
  const views = sumOf(site.view.slice(a, b + 1))
  if (!S.view.error && views > 0) {
    const dl = sumOf(site.dl.slice(a, b + 1)), link = sumOf(site.link.slice(a, b + 1)), svg = sumOf(site.svg.slice(a, b + 1))
    out.push({ fig: "Trên site", href: "#tren-site", big: pct(dl + link + svg, views), text: `lượt xem trang dẫn tới một hành động: tải file ${pct(dl, views)}, copy link hay màu ${pct(link, views)}, copy mã SVG ${pct(svg, views)}.` })
  }
  if (!out.length) return null
  return (
    <section id="doc-nhanh" className="grid scroll-mt-28 gap-4 border-b py-7 sv-rule sm:gap-5 sm:py-10">
      <div className="grid gap-2">
        <p className="sv-fig">Fig. 02 · Đọc nhanh</p>
        <h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-[30px]">{["", "Một", "Hai", "Ba", "Bốn"][out.length]} điều số liệu đang nói</h2>
      </div>
      <div className="sv-snap -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-3.5 sm:overflow-visible sm:px-0 xl:grid-cols-4">
        {out.map((x, i) => (
          <a key={x.fig} href={x.href} className="sv-card sv-lift sv-in grid w-[82%] shrink-0 content-start gap-2.5 rounded-2xl p-5 sm:w-auto sm:p-5.5" style={{ animationDelay: `${i * 70}ms` }}>
            <span className="sv-fig">0{i + 1} · {x.fig}</span>
            <span className="text-4xl font-bold tracking-[-0.045em] sm:text-[40px]" style={{ color: "var(--sv-red-text)" }}>{x.big}</span>
            <span className="text-[14.5px] leading-relaxed sm:text-[15px]" style={{ color: "var(--sv-ink-2)" }}>{x.text}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- layout pieces
function Figure({ id, fig, title, desc, className = "", children }: { id: string; fig: string; title: string; desc: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div id={id} className={`grid min-w-0 scroll-mt-28 grid-cols-[minmax(0,1fr)] content-start gap-4 border-b py-7 sv-rule last:border-b-0 sm:gap-5 sm:py-10 lg:border-b-0 ${className}`}>
      <div className="grid gap-2">
        <p className="sv-fig">{fig}</p>
        <h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-[30px]">{title}</h2>
        <p className="text-[13px] leading-relaxed sm:text-sm" style={{ color: "var(--sv-ink-3)" }}>{desc}</p>
      </div>
      {children}
    </div>
  )
}
const Section = ({ id, fig, title, children }: { id: string; fig: string; title: string; children: ReactNode }) => (
  <section id={id} className="grid scroll-mt-28 gap-4 border-b py-10 sv-rule"><p className="sv-fig">{fig}</p><h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-[30px]">{title}</h2>{children}</section>
)
const Problem = ({ text }: { text: string }) => (
  <Alert variant="destructive"><TriangleAlertIcon /><AlertDescription className="break-words">{text}</AlertDescription></Alert>
)
const Empty = ({ text = "Chưa có số liệu trong khoảng này." }: { text?: string }) => <p className="py-6 text-center text-sm text-muted-foreground">{text}</p>

// ---------------------------------------------------------------- Fig. 04, 05
const RING = ["var(--sv-red)", "var(--sv-gold)", "var(--sv-brown)", "var(--sv-mist)", "var(--sv-ink-4)"]

function Versions({ cdn, relDate, className }: { cdn: Stats["cdn"]; relDate: Record<string, string>; className: string }) {
  const rows = failed(cdn) ? [] : cdn.versions
  const total = rows.reduce((s, r) => s + r.n, 0)
  const top: Share[] = rows.slice(0, 5).map((r, i) => ({ label: r.k, n: r.n, color: RING[i] }))
  const restRows = rows.slice(5)
  const rest = restRows.reduce((s, r) => s + r.n, 0)
  const restDates = restRows.map((r) => relDate[r.k]).filter(Boolean).sort()
  const date = (k: string) => (relDate[k] ? dayLabel(relDate[k]) : "")
  const latest = [...rows].sort((x, y) => semver(y.k, x.k)).at(0)
  const table = [...top.map((v) => ({ ...v, date: date(v.label) })), ...(rest ? [{ label: `${restRows.length} bản khác`, n: rest, color: "var(--sv-line)", date: restDates.length ? `${dayLabel(restDates[0])} – ${dayLabel(restDates.at(-1)!)}` : "" }] : [])]
  return (
    <Figure id="phien-ban" fig="Fig. 04 · RingChart" title="Bản nào đang được tải" desc={failed(cdn) ? "" : `${fmt(total)} lượt tải CDN chia theo phiên bản npm, ${cdnWindow(cdn).replace(/^trong /, "")}`} className={className}>
      {failed(cdn) ? <Problem text={cdn.error} /> : !rows.length ? <Empty /> : (
        <>
          <div className="flex flex-wrap items-center justify-center gap-7 sm:justify-start">
            <Rings items={top} size={240} center={<><div className="text-[26px] leading-none font-bold tracking-[-0.03em]">{rows.length}</div><div className="mt-1 text-[11px] text-muted-foreground">phiên bản</div></>} />
            <table className="min-w-60 flex-1 text-[13.5px]">
              <thead><tr className="text-xs" style={{ color: "var(--sv-ink-3)" }}><th scope="col" className="pb-2 text-left font-medium">Bản</th><th scope="col" className="pb-2 text-left font-medium">Phát hành</th><th scope="col" className="pb-2 text-right font-medium">Lượt</th><th scope="col" className="pb-2 pl-3 text-right font-medium">Tỉ lệ</th></tr></thead>
              <tbody>
                {table.map((v) => (
                  <tr key={v.label} className="border-t sv-rule">
                    <td className="py-2"><span className="flex items-center gap-2"><span className="size-2.5 rounded-[3px]" style={{ background: v.color }} /><span className="sv-mono">{v.label}</span></span></td>
                    <td className="sv-mono py-2 text-xs" style={{ color: "var(--sv-ink-3)" }}>{v.date}</td>
                    <td className="sv-mono py-2 text-right tabular-nums">{fmt(v.n)}</td>
                    <td className="sv-mono py-2 pl-3 text-right tabular-nums" style={{ color: "var(--sv-ink-3)" }}>{pct(v.n, total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {latest && rows[0].k !== latest.k && <p className="text-[13px] leading-relaxed" style={{ color: "var(--sv-ink-3)" }}>Link CDN ghim phiên bản (vnlogos@{rows[0].k}) không tự lên bản mới. Nên khuyên dùng vnlogos@{latest.k.split(".")[0]} trong docs để người dùng nhận bản vá logo.</p>}
        </>
      )}
    </Figure>
  )
}

const KIND: Record<string, string> = { tech: "Công nghệ", brands: "Thương hiệu", banks: "Ngân hàng", dishes: "Món ăn", lines: "Line icon", seals: "Con dấu", wordmarks: "Chữ logo" }
const KCOL = ["var(--sv-red)", "var(--sv-gold)", "var(--sv-brown)", "var(--sv-mist)", "var(--sv-ink-4)", "var(--sv-teal)", "var(--sv-green)"]
const FC: Record<string, [string, string]> = { "SVG màu": ["var(--sv-red)", "#fff"], PNG: ["var(--sv-gold)", "#17140f"], "SVG một màu": ["var(--sv-brown)", "var(--sv-paper)"] }

function Formats({ cdn, className }: { cdn: Stats["cdn"]; className: string }) {
  const files: Row[] = failed(cdn) ? [] : cdn.files.filter((f) => /^\/logos\/[a-z]+\//.test(f.k))
  const total = files.reduce((s, f) => s + f.n, 0)
  const km = new Map<string, number>(), fm = new Map<string, number>()
  for (const f of files) {
    const k = KIND[f.k.split("/")[2]] ?? "Logo khác"
    km.set(k, (km.get(k) || 0) + f.n)
    const fk = f.k.endsWith(".svg") ? (/-mono\.svg$/.test(f.k) ? "SVG một màu" : "SVG màu") : "PNG"
    fm.set(fk, (fm.get(fk) || 0) + f.n)
  }
  const kinds: Share[] = [...km].sort((x, y) => y[1] - x[1]).map(([label, n], i) => ({ label, n, color: KCOL[i % KCOL.length] }))
  const formats = [...fm].sort((x, y) => y[1] - x[1])
  return (
    <Figure id="dinh-dang" fig="Fig. 05 · PieChart + thanh 100%" title="Loại logo và định dạng" desc="Cộng lượt tải của các file đứng đầu mỗi phiên bản" className={className}>
      {failed(cdn) ? <Problem text={cdn.error} /> : !files.length ? <Empty /> : (
        <>
          <div className="flex flex-wrap items-center justify-center gap-7 sm:justify-start">
            <Donut items={kinds} size={220} />
            <ul className="grid min-w-52 flex-1 gap-2.5">
              {kinds.map((k) => (
                <li key={k.label} className="grid grid-cols-[14px_minmax(0,1fr)_54px_48px] items-center gap-2 text-sm">
                  <span className="size-2.5 rounded-[3px]" style={{ background: k.color }} /><span className="truncate">{k.label}</span>
                  <span className="sv-mono text-right text-[12.5px] tabular-nums">{fmt(k.n)}</span><span className="sv-mono text-right text-[12.5px] tabular-nums" style={{ color: "var(--sv-ink-3)" }}>{pct(k.n, total)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-2.5 pt-1.5">
            <span className="text-[13px]" style={{ color: "var(--sv-ink-3)" }}>Định dạng file logo được tải · {fmt(total)} lượt</span>
            <div className="flex h-10 gap-0.5 overflow-hidden rounded-[10px]">
              {formats.map(([l, n], i) => (
                <span key={l} className="sv-grow flex items-center overflow-hidden px-2.5 text-xs font-semibold whitespace-nowrap" title={`${l}: ${fmt(n)}`}
                  style={{ width: `${(n / total) * 100}%`, background: FC[l][0], color: FC[l][1], animationDelay: `${i * 120}ms` }}>{n / total > 0.08 ? pct(n, total) : ""}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-4.5 gap-y-1 text-[13px]">
              {formats.map(([l, n]) => <span key={l} className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px]" style={{ background: FC[l][0] }} />{l}<span className="sv-mono" style={{ color: "var(--sv-ink-3)" }}>{fmt(n)} · {pct(n, total)}</span></span>)}
            </div>
          </div>
        </>
      )}
    </Figure>
  )
}

// ---------------------------------------------------------------- Fig. 07
function Bandwidth({ m, cdn, dates, relAt, className }: { m: Metric; cdn: Stats["cdn"]; dates: string[]; relAt: Record<number, string>; className: string }) {
  let last = m.v.length - 1
  while (last >= 0 && m.v[last] == null) last--
  const days = dates.slice(0, last + 1), vals = m.v.slice(0, last + 1)
  const total = sumOf(vals)
  const rank = !failed(cdn) ? cdn.bandwidth?.rank : null
  return (
    <Figure id="bang-thong" fig="Fig. 07 · BarChart + ReferenceLine" title="Băng thông CDN" desc={m.error ? "" : `${n1(total)} MB trong ${days.length} ngày${rank ? ` · hạng ${fmt(rank)} về băng thông trong gói npm trên jsDelivr` : ""}`} className={className}>
      {m.error ? <Problem text={m.error} /> : days.length < 2 ? <Empty /> : (
        <Columns days={days} unit="MB" mean height={280} format={n1} extra={(i) => (relAt[i] ? `Phát hành ${relAt[i]}` : undefined)} series={[{ label: "Băng thông", color: "var(--sv-brown)", values: vals }]} />
      )}
    </Figure>
  )
}

// ---------------------------------------------------------------- Fig. 08
function SiteFunnel({ views, dl, link, svg }: { views: number; dl: number; link: number; svg: number }) {
  const stages = [{ label: "Xem trang", n: views }, { label: "Tải file", n: dl }, { label: "Copy link, màu", n: link }, { label: "Copy mã SVG", n: svg }]
  if (!views) return <Empty />
  return (
    <>
      <Funnel stages={stages} height={200} />
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 sm:grid-cols-4">
        {stages.map((s, i) => (
          <div key={s.label} className="grid gap-0.5">
            <span className="text-[12.5px]" style={{ color: "var(--sv-ink-3)" }}>{s.label}</span>
            <span className="text-[22px] font-bold tracking-[-0.03em] tabular-nums">{fmt(s.n)}</span>
            <span className="sv-mono text-[11px]" style={{ color: "var(--sv-red-text)" }}>{i ? `${pct(s.n, views)} lượt xem` : "100% · gốc"}</span>
          </div>
        ))}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- Fig. 09
function Channels({ S, dates, dm, gh, className }: { S: Record<Key, Metric>; dates: string[]; dm: (i: number) => string; gh: Stats["github"]; className: string }) {
  const NAME = { cdn: "jsDelivr CDN", bw: "Băng thông CDN", npm: "npm", pypi: "PyPI" } as const
  const rows = (["cdn", "bw", "npm", "pypi"] as const).map((k) => {
    const m = S[k]
    let L = m.v.length - 1
    while (L >= 0 && m.v[L] == null) L--
    const cur = L >= 6 ? m.v.slice(L - 6, L + 1) : [], prev = L >= 13 ? m.v.slice(L - 13, L - 6) : []
    const now = sumOf(cur), before = sumOf(prev)
    const ok = defd(cur).length === 7 && defd(prev).length === 7 && before > 0
    return {
      k, m, name: NAME[k], window: L >= 6 ? `${dm(L - 6)} – ${dm(L)}` : "chưa đủ 7 ngày",
      value: m.error || L < 6 ? "—" : m.dec ? `${n1(now)} MB` : fmt(now), up: now >= before, delta: ok ? pctD(now, before) : "—",
      spark: m.v.slice(Math.max(0, L - 13), L + 1).map((n, i) => ({ d: String(i), n })),
    }
  })
  const lines = (["cdn", "npm", "pypi"] as const).map((k) => S[k]).filter((m) => !m.error)
  const w = 560, h = 150, top = 12, bottom = 24
  const x = scaleLinear().domain([0, Math.max(1, dates.length - 1)]).range([8, w - 8])
  const g = !failed(gh) && !("note" in gh) ? gh : null
  return (
    <div id="kenh" className={`grid min-w-0 scroll-mt-28 content-start gap-5 py-7 sm:py-10 ${className}`}>
      <div className="grid gap-2">
        <p className="sv-fig">Fig. 09 · Sparkline + LineChart chỉ số</p>
        <h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-[30px]">Các kênh, tuần này so với tuần trước</h2>
        <p className="text-[13px] sm:text-sm" style={{ color: "var(--sv-ink-3)" }}>Bảy ngày gần nhất của từng nguồn, so với bảy ngày liền trước</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead><tr className="text-xs" style={{ color: "var(--sv-ink-3)" }}><th scope="col" className="pb-2.5 text-left font-medium">Kênh</th><th scope="col" className="pb-2.5 text-right font-medium">7 ngày</th><th scope="col" className="pb-2.5 text-right font-medium">Thay đổi</th><th scope="col" className="pb-2.5 pl-3.5 text-right font-medium">Xu hướng</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.k} className="border-t sv-rule">
                <td className="py-3"><span className="grid gap-0.5"><span className="font-semibold">{r.name}</span><span className="sv-mono text-[11px] text-muted-foreground">{r.window}</span></span></td>
                <td className="sv-mono text-right font-medium">{r.value}</td>
                <td className="text-right"><span className={`sv-chip ${r.delta === "—" ? "sv-flat" : r.up ? "sv-up" : "sv-down"}`}>{r.delta}</span></td>
                <td className="w-[136px] pl-3.5"><Spark data={r.spark} color={r.m.color} w={120} h={30} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {lines.length > 0 && dates.length > 2 && (
        <div className="grid gap-2 rounded-[14px] border p-4 sv-rule" style={{ background: "var(--sv-surface)" }}>
          <div className="flex flex-wrap justify-between gap-2.5 text-[12.5px]" style={{ color: "var(--sv-ink-3)" }}>
            <span>Cùng thang 0–100, mỗi đường chia cho đỉnh của nó</span>
            <span className="flex gap-3">{lines.map((m) => <span key={m.k} className="flex items-center gap-1.5"><span className="h-0.5 w-3.5" style={{ background: m.color }} />{m.k === "cdn" ? "CDN" : m.label}</span>)}</span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img" aria-label="So sánh hình dạng các kênh">
            {[top, (top + h - bottom) / 2, h - bottom].map((y, i) => <line key={y} x1={8} x2={w - 8} y1={y} y2={y} stroke="var(--sv-line-2)" strokeDasharray={i < 2 ? "4,4" : undefined} />)}
            {lines.map((m, i) => {
              const y = scaleLinear().domain([0, Math.max(1, ...defd(m.v))]).range([h - bottom, top])
              const pts = m.v.map((n, j) => ({ j, n })).filter((p): p is { j: number; n: number } => p.n != null)
              const d = line<{ j: number; n: number }>().x((p) => x(p.j)).y((p) => y(p.n)).curve(curveMonotoneX)(pts) ?? ""
              return <path key={m.k} d={d} fill="none" stroke={m.color} strokeWidth={2} strokeLinecap="round" className="sv-reveal" style={{ animationDelay: `${i * 150}ms` }} />
            })}
            <text x={8} y={h - 4} fontSize={10.5} fill="var(--sv-ink-4)" className="sv-mono">{dm(0)}</text>
            <text x={w - 8} y={h - 4} textAnchor="end" fontSize={10.5} fill="var(--sv-ink-4)" className="sv-mono">{dm(dates.length - 1)}</text>
          </svg>
        </div>
      )}
      <a href="https://github.com/RinNguyens/vnlogos" className="flex items-center gap-3.5 rounded-[14px] px-4 py-3.5 transition-opacity hover:opacity-90" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }}>
        <svg width={22} height={22} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.6 4 18.6 4.3 18.6 4.3c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" /></svg>
        <span className="flex-1 truncate text-sm">GitHub · RinNguyens/vnlogos</span>
        {g?.stars != null && <span className="sv-mono shrink-0 text-[13px]"><strong className="text-lg">{fmt(g.stars)}</strong> sao · <strong className="text-lg">{fmt(g.forks)}</strong> fork</span>}
      </a>
    </div>
  )
}
