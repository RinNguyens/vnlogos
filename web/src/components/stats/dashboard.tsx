// The private stats page (/stats/, behind Cloudflare Access): page views, copies and downloads
// counted on vnlogos.com, Cloudflare visitors, jsDelivr and npm downloads, GitHub traffic.
// Drawn as "vnlogos v2" (styles/stats.css, components/stats/v2.tsx): the same numbers from
// /stats/api as before, laid out as figures, with nothing on the page that the API does not give.
import { useCallback, useEffect, useState, type ReactNode } from "react"
import { LogOutIcon, MoonIcon, RefreshCwIcon, SunIcon, TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { DrumMark } from "@/components/site/drum"
import { TopItems } from "@/components/stats/leaderboard"
import { AreaTrend, Columns, Donut, Funnel, Heat, Overview, Rings, Spark, fullDay, type Share } from "@/components/stats/v2"
import { setTheme, useTheme } from "@/lib/theme"
import { countryName, dayLabel, failed, LAUNCH, fetchStats, fmt, series, type Cdn, type Day, type Failed, type Npm, type Row, type Stats } from "@/lib/stats"

const PERIODS = [[1, "24 giờ"], [7, "7 ngày"], [30, "30 ngày"], [90, "90 ngày"]] as const
const C = {
  view: "var(--sv-ink)", ip: "var(--sv-mist)", svg: "var(--sv-red)", link: "var(--sv-gold)", dl: "var(--sv-brown)",
  cdn: "var(--sv-teal)", npm: "var(--sv-green)",
}
const pct = (a: number, b: number) => (b ? `${(Math.round((a / b) * 1000) / 10).toLocaleString("vi-VN")}%` : "–")
const sum = (d: Day[]) => d.reduce((s, x) => s + (x.n ?? 0), 0)
const countedOf = (d: Day[]) => d.filter((x) => x.n != null) as { d: string; n: number }[]

export function StatsDashboard() {
  const [days, setDays] = useState(30)
  const [data, setData] = useState<Stats | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const theme = useTheme()
  // The period reaches back before launch: say the charts start at launch instead.
  const cut = new Date(Date.now() - ((days === 1 ? 2 : days) - 1) * 864e5).toISOString().slice(0, 10) < LAUNCH

  const load = useCallback(async () => {
    setLoading(true)
    setError("")
    try { setData(await fetchStats(days)) } catch (e) { setError((e as Error).message) } finally { setLoading(false) }
  }, [days])
  useEffect(() => { load() }, [load])

  return (
    <div className="sv2 min-h-screen">
      <header className="border-b sv-rule">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-2.5">
            <DrumMark size={28} />
            <span className="text-[17px] font-bold tracking-tight">vnlogos</span>
            <span className="rounded-md px-2 py-0.5 text-xs font-medium" style={{ background: "var(--sv-soft)", color: "var(--sv-ink-2)" }}>Thống kê</span>
          </a>
          {data?.sample && <span className="sv-chip" style={{ background: "color-mix(in srgb, var(--sv-gold) 18%, transparent)", color: "var(--sv-gold-text)" }}>Dữ liệu mẫu</span>}
          <nav aria-label="Trang thống kê khác" className="ml-auto flex flex-wrap items-center gap-1 text-sm">
            {[["/stats/sites/", "Website dùng vnlogos"], ["/stats/orders/", "Đơn hàng"], ["/stats/match/", "Khớp sao kê"]].map(([href, l]) => (
              <a key={href} href={href} className="rounded-lg px-3 py-2 text-[color:var(--sv-ink-3)] transition-colors hover:bg-[color:var(--sv-soft)] hover:text-[color:var(--sv-ink)]">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <IconButton onClick={load} disabled={loading} label="Tải lại"><RefreshCwIcon className={loading ? "size-4 animate-spin" : "size-4"} /></IconButton>
            <IconButton onClick={() => setTheme(theme === "dark" ? "light" : "dark")} label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>
              {theme === "dark" ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
            </IconButton>
            <form method="post" action="/stats/logout">
              <button type="submit" className="flex h-9 items-center gap-2 rounded-[10px] border px-3 text-sm sv-rule transition-colors hover:bg-[color:var(--sv-soft)]" style={{ background: "var(--sv-surface)" }}>
                <LogOutIcon className="size-4" /> Đăng xuất
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-4 pb-20 sm:px-8">
        <section id="tong-quan" className="flex flex-wrap items-end justify-between gap-6 pt-10 pb-6 sm:pt-14">
          <div className="grid max-w-3xl gap-4">
            <p className="sv-in sv-mono flex items-center gap-2.5 text-xs text-muted-foreground">
              <span className="relative size-2">
                <span className="sv-pulse absolute inset-0 rounded-full" style={{ background: "var(--sv-red)" }} />
                <span className="absolute inset-0 rounded-full" style={{ background: "var(--sv-red)" }} />
              </span>
              {loading ? "Đang tải…" : data ? `Cập nhật ${new Date(data.generated).toLocaleString("vi-VN")}` : "Chưa có số liệu"}
            </p>
            <h1 className="sv-in text-[34px] leading-[1.05] font-bold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[60px]" style={{ animationDelay: "80ms" }}>
              Logo nào đang được dùng nhiều nhất?
            </h1>
            <p className="sv-in text-base leading-relaxed sm:text-lg" style={{ color: "var(--sv-ink-3)", animationDelay: "160ms" }}>
              Lượt xem, copy và tải trên vnlogos.com, IP khác nhau theo Cloudflare, lượt tải qua jsDelivr và npm, lượt xem repo trên GitHub. Mọi số tính từ ngày ra mắt {dayLabel(LAUNCH)}/{LAUNCH.slice(0, 4)}.
            </p>
          </div>
          <div className="sv-in grid justify-items-start gap-2 sm:justify-items-end" style={{ animationDelay: "240ms" }}>
            <div className="sv-seg" role="group" aria-label="Khoảng thời gian">
              {PERIODS.map(([v, l]) => <button key={v} type="button" aria-pressed={days === v} onClick={() => setDays(v)}>{l}</button>)}
            </div>
            {data && <PeriodLabel data={data} days={days} />}
          </div>
        </section>

        {error && (
          <Alert variant="destructive" className="mb-5">
            <TriangleAlertIcon />
            <AlertTitle>Không tải được số liệu</AlertTitle>
            <AlertDescription>{error}. Nếu phiên đăng nhập đã hết hạn, tải lại trang để đăng nhập lại.</AlertDescription>
          </Alert>
        )}
        {cut && <Note>vnlogos.com ra mắt ngày {dayLabel(LAUNCH)}/{LAUNCH.slice(0, 4)}, nên mọi số liệu tính từ ngày đó: khoảng đang chọn bắt đầu từ {dayLabel(LAUNCH)} thay vì {days} ngày trước.</Note>}
        {data?.sample && <Note>Số bịa để xem giao diện khi chạy <code className="sv-mono text-xs">wrangler dev</code>; trên vnlogos.com trang hiện số thật.</Note>}

        {!data ? <Loading /> : <Dashboard data={data} days={days} />}
      </main>
    </div>
  )
}

function PeriodLabel({ data, days }: { data: Stats; days: number }) {
  const d = series(days, [])
  if (!d.length) return null
  return <span className="sv-mono text-xs text-muted-foreground">{fullDay(d[0].d)} – {fullDay(d.at(-1)!.d)} · {d.length} ngày{data.sample ? " · mẫu" : ""}</span>
}

function IconButton({ onClick, disabled, label, children }: { onClick: () => void; disabled?: boolean; label: string; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label}
      className="grid size-9 place-items-center rounded-[10px] border sv-rule transition-colors hover:bg-[color:var(--sv-soft)] disabled:opacity-60" style={{ background: "var(--sv-surface)" }}>
      {children}
    </button>
  )
}

const Note = ({ children }: { children: ReactNode }) => <p className="mb-4 text-sm" style={{ color: "var(--sv-ink-3)" }}>{children}</p>

function Loading() {
  return (
    <div className="grid gap-4 pt-2">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">{Array.from({ length: 7 }, (_, i) => <Skeleton key={i} className="h-36 rounded-2xl" />)}</div>
      <Skeleton className="h-[460px] rounded-2xl" />
      <div className="grid gap-4 md:grid-cols-2"><Skeleton className="h-72 rounded-2xl" /><Skeleton className="h-72 rounded-2xl" /></div>
    </div>
  )
}

// ---------------------------------------------------------------- the figures
type Metric = { k: string; label: string; unit: string; color: string; data: Day[]; ok: boolean; sub: string; error?: string }

function Dashboard({ data, days }: { data: Stats; days: number }) {
  const { events: ev, zone, cdn, npm } = data
  const evDaily = failed(ev) ? [] : ev.daily
  const evErr = failed(ev) ? ev.error : ""
  const evSeries = (pick: (a: string) => boolean) => series(days, evDaily.filter((r) => pick(r.a)))
  const views = evSeries((a) => a === "view")
  const svg = evSeries((a) => a === "copy-svg")
  const link = evSeries((a) => a === "copy-url" || a === "copy-hex" || a === "copy-code")
  const dl = evSeries((a) => a === "download")
  const visitors = series(days, failed(zone) ? [] : zone.map((z) => ({ d: z.d, n: z.uniques })))
  // jsDelivr and npm count a day only after it ends (often hours later), so each stops at its own
  // last counted day; the days after it show as "chưa có số", not as zero.
  const cdnDays = series(days, failed(cdn) ? [] : cdn.daily, failed(cdn) ? undefined : cdn.through)
  const npmDays = series(days, failed(npm) ? [] : npm.daily, failed(npm) ? undefined : npm.through)
  const upTo = (x: Cdn | Npm | Failed) => (!failed(x) && x.through ? `đến hết ${dayLabel(x.through)}` : "")

  const metrics: Metric[] = [
    { k: "view", label: "Xem trang", unit: "lượt xem", color: C.view, data: views, ok: !evErr, sub: evErr ? "chưa cài" : "trang logo, icon, docs…", error: evErr },
    { k: "ip", label: "IP khác nhau", unit: "IP", color: C.ip, data: visitors, ok: !failed(zone), sub: failed(zone) ? "chưa cài" : "Cloudflare, kể cả bot, cộng theo ngày", error: failed(zone) ? zone.error : "" },
    { k: "svg", label: "Copy SVG", unit: "lượt", color: C.svg, data: svg, ok: !evErr, sub: "nút Copy SVG", error: evErr },
    { k: "link", label: "Copy link / màu", unit: "lượt", color: C.link, data: link, ok: !evErr, sub: "link CDN, mã màu, đoạn mã", error: evErr },
    { k: "dl", label: "Tải về", unit: "lượt", color: C.dl, data: dl, ok: !evErr, sub: "file SVG / PNG", error: evErr },
    { k: "cdn", label: "jsDelivr", unit: "lượt tải", color: C.cdn, data: cdnDays, ok: !failed(cdn), sub: failed(cdn) ? "lỗi" : upTo(cdn) || "cdn.jsdelivr.net", error: failed(cdn) ? cdn.error : "" },
    { k: "npm", label: "npm", unit: "lượt tải", color: C.npm, data: npmDays, ok: !failed(npm) && !npm.note, sub: failed(npm) ? "lỗi" : npm.note ? "npm chưa có số" : npm.stale ? `${upTo(npm)}, số lưu lúc ${new Date(npm.stale).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}` : upTo(npm) || "npmjs.com", error: failed(npm) ? npm.error : "" },
  ]
  const dates = views.map((d) => d.d)
  const totalOf = (k: string) => sum(metrics.find((m) => m.k === k)!.data)

  return (
    <>
      <SectionNav />

      <section aria-label="Số tổng" className="grid grid-cols-2 border-b sv-rule sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {metrics.map((m, i) => <KpiTile key={m.k} m={m} days={days} delay={i * 60} />)}
      </section>

      <Trend key={days} metrics={metrics} />

      <Insights data={data} metrics={metrics} />

      <section className="grid border-b sv-rule md:grid-cols-2">
        <Figure id="hanh-dong" fig="Fig. 03 · BarChart xếp chồng" title="Copy và tải mỗi ngày" desc="Các nút trên trang logo và icon" className="md:border-r md:pr-8">
          {evErr ? <Problem text={evErr} /> : (
            <>
              <Legend items={[["Copy SVG", C.svg], ["Copy link / màu", C.link], ["Tải về", C.dl]]} />
              <Columns days={dates} unit="lượt" series={[{ label: "Copy SVG", color: C.svg, values: svg.map((d) => d.n) }, { label: "Copy link / màu", color: C.link, values: link.map((d) => d.n) }, { label: "Tải về", color: C.dl, values: dl.map((d) => d.n) }]} />
            </>
          )}
        </Figure>
        <Figure id="goi" fig="Fig. 04 · BarChart + ReferenceLine" title="Lượt tải qua jsDelivr và npm" desc="npm xử lý số mỗi ngày sau 0 giờ UTC; jsDelivr công bố trễ tới 48 giờ. Đây là lượt tải file, không phải số người." className="md:pl-8">
          {failed(cdn) && failed(npm) ? <Problem text={`${cdn.error}; ${npm.error}`} /> : (
            <>
              <Legend items={[["jsDelivr", C.cdn, upTo(cdn)], ["npm", C.npm, upTo(npm)]]} />
              <Columns days={dates} unit="lượt tải" mean series={[{ label: "jsDelivr", color: C.cdn, values: cdnDays.map((d) => d.n) }, { label: "npm", color: C.npm, values: npmDays.map((d) => d.n) }]} />
            </>
          )}
        </Figure>
      </section>

      <div id="top-logo" className="scroll-mt-20 border-b pt-10 pb-10 sv-rule">
        <p className="sv-fig mb-3">Fig. 05 · BarChart xếp chồng theo cách dùng</p>
        <TopItems data={data} />
      </div>

      <section className="grid border-b sv-rule lg:grid-cols-2">
        <Versions cdn={cdn} className="lg:border-r lg:pr-8" />
        <Files cdn={cdn} className="lg:pl-8" />
      </section>

      <section className="grid border-b sv-rule lg:grid-cols-2">
        <Figure id="lich" fig="Fig. 08 · Heatmap" title="Lịch tải qua jsDelivr" desc="Mỗi ô một ngày đã đếm, đậm hơn là nhiều hơn (thang log). Bấm một ô để xem số." className="lg:border-r lg:pr-8">
          {failed(cdn) ? <Problem text={cdn.error} /> : <Heat data={cdnDays} unit="lượt tải" />}
        </Figure>
        <Figure id="tren-site" fig="Fig. 09 · FunnelChart" title="Từ xem tới dùng" desc="Trên vnlogos.com, trong khoảng đang chọn. Tỉ lệ tính trên lượt xem trang, chiều cao theo thang log." className="lg:pl-8">
          {evErr ? <Problem text={evErr} /> : <SiteFunnel views={totalOf("view")} dl={totalOf("dl")} link={totalOf("link")} svg={totalOf("svg")} />}
        </Figure>
      </section>

      <section id="nguon" className="scroll-mt-20 pt-10">
        <p className="sv-fig">Fig. 10 · Danh sách</p>
        <h2 className="mt-2 mb-5 text-2xl font-bold tracking-[-0.035em] sm:text-3xl">Người dùng đến từ đâu</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <ListCard title="Trang được xem nhiều" desc="vnlogos.com" rows={failed(ev) ? ev : ev.pages} mono color={C.view} />
          <ListCard title="Nguồn truy cập" desc="Trang web dẫn người dùng tới vnlogos.com" rows={failed(ev) ? ev : ev.refs} mono color={C.link} />
          <ListCard title="Quốc gia" desc="Theo lượt xem trang" rows={failed(ev) ? ev : ev.countries} label={countryName} color={C.svg} />
          <ListCard title="File tải nhiều qua jsDelivr" desc="cdn.jsdelivr.net/npm/vnlogos" rows={failed(cdn) ? cdn : cdn.files} mono color={C.cdn} />
          <GitHubCard data={data} />
        </div>
      </section>

      <section className="mt-12 grid gap-6 border-t pt-8 text-[13px] leading-relaxed sv-rule sm:grid-cols-2 lg:grid-cols-4" style={{ color: "var(--sv-ink-3)" }}>
        <p><strong className="font-semibold" style={{ color: "var(--sv-ink)" }}>Trên site.</strong> Lượt xem, copy và tải đếm trên vnlogos.com theo ngày UTC. IP khác nhau là số Cloudflare đếm mỗi ngày, kể cả bot và lượt gọi file, nên cộng lại lớn hơn số người.</p>
        <p><strong className="font-semibold" style={{ color: "var(--sv-ink)" }}>Gói.</strong> jsDelivr và npm chỉ đếm một ngày sau khi ngày đó hết; những ngày chưa đếm hiện là “chưa có số”, không phải 0.</p>
        <p><strong className="font-semibold" style={{ color: "var(--sv-ink)" }}>Theo file.</strong> Phiên bản, định dạng và loại logo tính trên danh sách file jsDelivr trả về cho khoảng này, nên tổng của chúng có thể nhỏ hơn tổng lượt tải.</p>
        <p><strong className="font-semibold" style={{ color: "var(--sv-ink)" }}>Biểu đồ.</strong> Toán của bklit UI: curveMonotoneX và curveBumpX của d3-shape, scaleBand và scaleLinear của d3-scale. Bật Giảm chuyển động thì mọi hình đứng yên.</p>
      </section>
    </>
  )
}

function SectionNav() {
  const links = [["tong-quan", "Tổng quan"], ["theo-ngay", "Theo ngày"], ["doc-nhanh", "Đọc nhanh"], ["hanh-dong", "Copy và tải"], ["top-logo", "Top logo"], ["phien-ban", "Phiên bản"], ["file", "File"], ["lich", "Lịch"], ["tren-site", "Trên site"], ["nguon", "Nguồn truy cập"]]
  return (
    <nav aria-label="Các phần" className="sticky top-0 z-20 -mx-4 flex gap-1 overflow-x-auto border-y px-4 py-2 backdrop-blur-md [scrollbar-width:none] sv-rule sm:-mx-8 sm:px-8" style={{ background: "color-mix(in srgb, var(--sv-paper) 90%, transparent)" }}>
      {links.map(([id, l]) => (
        <a key={id} href={`#${id}`} className="shrink-0 rounded-lg px-3 py-1.5 text-sm whitespace-nowrap transition-colors hover:bg-[color:var(--sv-soft)]" style={{ color: "var(--sv-ink-3)" }}>{l}</a>
      ))}
    </nav>
  )
}

/** The last 7 counted days against the 7 before them, when the period has 14 counted days. */
function weekDelta(d: Day[]) {
  const c = countedOf(d)
  if (c.length < 14) return null
  const now = c.slice(-7).reduce((s, x) => s + x.n, 0), before = c.slice(-14, -7).reduce((s, x) => s + x.n, 0)
  if (!before) return null
  return { up: now >= before, text: `${now >= before ? "▲" : "▼"} ${pct(Math.abs(now - before), before)}`, title: `${fullDay(c.at(-7)!.d)}–${fullDay(c.at(-1)!.d)} so với 7 ngày trước đó` }
}

function KpiTile({ m, days, delay }: { m: Metric; days: number; delay: number }) {
  const total = m.ok && countedOf(m.data).length ? sum(m.data) : null
  const delta = m.ok ? weekDelta(m.data) : null
  return (
    <div className="sv-tile sv-in flex min-w-0 flex-col gap-2 border-r border-b px-4 pt-5 pb-4 sv-rule xl:border-b-0" style={{ animationDelay: `${delay}ms` }}>
      <span className="flex items-center gap-2 truncate text-[13px]" style={{ color: "var(--sv-ink-3)" }}>
        <span className="size-2 shrink-0 rounded-[2px]" style={{ background: m.color }} />{m.label}
      </span>
      <span className="text-[28px] leading-none font-bold tracking-[-0.04em] tabular-nums">{fmt(total)}</span>
      {delta ? <span className={`sv-chip self-start ${delta.up ? "sv-up" : "sv-down"}`} title={delta.title}>{delta.text} · 7 ngày</span> : <span className="sv-chip sv-flat self-start">{m.ok ? (days >= 14 ? "chưa đủ 14 ngày" : "chọn 30 ngày để so") : "không có số"}</span>}
      {days >= 7 && m.ok ? <Spark data={m.data} color={m.color} /> : <div className="h-[34px]" />}
      <span className="sv-mono truncate text-[11px] text-muted-foreground" title={m.sub}>{m.sub}</span>
    </div>
  )
}

function Trend({ metrics }: { metrics: Metric[] }) {
  const [k, setK] = useState("view")
  const m = metrics.find((x) => x.k === k)!
  const n = m.data.length
  const [from, setFrom] = useState(0)
  const [to, setTo] = useState(Math.max(1, n - 1))
  const win = m.data.slice(from, to + 1)
  const c = countedOf(win)
  const vals = c.map((x) => x.n)
  const sorted = [...vals].sort((a, b) => a - b)
  const med = sorted.length ? (sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2) : 0
  const peak = c.reduce((a, b) => (b.n > a.n ? b : a), c[0] ?? { d: "", n: 0 })
  const low = c.reduce((a, b) => (b.n < a.n ? b : a), c[0] ?? { d: "", n: 0 })
  const total = vals.reduce((s, v) => s + v, 0)
  const summary = c.length ? [
    ["Tổng", `${fmt(total)} ${m.unit}`, `${c.length} ngày có số${win.length > c.length ? `, ${win.length - c.length} ngày chưa có` : ""}`],
    ["Trung bình mỗi ngày", (Math.round((total / c.length) * 10) / 10).toLocaleString("vi-VN"), m.unit],
    ["Trung vị", fmt(med), "một nửa số ngày thấp hơn"],
    ["Ngày cao nhất", fmt(peak.n), fullDay(peak.d)],
    ["Ngày thấp nhất", fmt(low.n), fullDay(low.d)],
  ] : []
  return (
    <section id="theo-ngay" className="scroll-mt-20 border-b py-10 sv-rule">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <p className="sv-fig">Fig. 01 · AreaChart + Brush</p>
          <h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-3xl">{m.label} mỗi ngày</h2>
          <p className="text-sm" style={{ color: "var(--sv-ink-3)" }}>{m.sub}</p>
        </div>
        <div className="sv-seg" role="group" aria-label="Chọn số liệu">
          {metrics.map((x) => <button key={x.k} type="button" aria-pressed={x.k === k} onClick={() => setK(x.k)}>{x.label}</button>)}
        </div>
      </div>
      <div className="sv-card overflow-hidden">
        <div className="px-3 pt-6 pb-2 sm:px-6">
          {m.error ? <Problem text={m.error} /> : <AreaTrend id={`${k}-${from}-${to}`} data={win} color={m.color} unit={m.unit} />}
        </div>
        {summary.length > 0 && (
          <div className="grid grid-cols-2 border-t sv-rule sm:grid-cols-3 lg:grid-cols-5">
            {summary.map(([l, v, note], i) => (
              <div key={l} className={`grid gap-1 border-r border-b px-5 py-3.5 sv-rule lg:border-b-0 ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                <span className="text-xs" style={{ color: "var(--sv-ink-3)" }}>{l}</span>
                <span className="text-lg font-semibold tracking-tight tabular-nums sm:text-xl">{v}</span>
                <span className="sv-mono text-[10.5px] text-muted-foreground">{note}</span>
              </div>
            ))}
          </div>
        )}
        {n > 2 && (
          <div className="grid gap-2 border-t px-4 pt-3 pb-4 sv-rule sm:px-6" style={{ background: "var(--sv-sunk)" }}>
            <div className="flex justify-between gap-3 text-xs" style={{ color: "var(--sv-ink-3)" }}>
              <span>Kéo hai tay nắm để xem một đoạn</span>
              <span className="sv-mono">{fullDay(m.data[from].d)} – {fullDay(m.data[to].d)} · {to - from + 1} ngày</span>
            </div>
            <Overview data={m.data} color={m.color} from={from} to={to} onFrom={setFrom} onTo={setTo} />
            <div className="sv-mono flex justify-between text-[10.5px] text-muted-foreground"><span>{dayLabel(m.data[0].d)}</span><span>{dayLabel(m.data[n - 1].d)}</span></div>
          </div>
        )}
      </div>
    </section>
  )
}

/** Four facts read off the period, each computed from the numbers above; a fact the data cannot give is left out. */
function Insights({ data, metrics }: { data: Stats; metrics: Metric[] }) {
  const { cdn } = data
  const out: { fig: string; href: string; big: string; text: string }[] = []
  const cdnM = metrics.find((m) => m.k === "cdn")!
  const cc = countedOf(cdnM.data), ct = cc.reduce((s, x) => s + x.n, 0)
  if (cdnM.ok && ct > 0 && cc.length > 1) {
    const top = cc.reduce((a, b) => (b.n > a.n ? b : a))
    out.push({ fig: "Theo ngày", href: "#theo-ngay", big: pct(top.n, ct), text: `lượt tải qua jsDelivr của khoảng này rơi vào một ngày: ${fullDay(top.d)}, với ${fmt(top.n)} lượt.` })
  }
  if (!failed(cdn) && cdn.versions.length) {
    const vt = cdn.versions.reduce((s, r) => s + r.n, 0), v = cdn.versions[0]
    out.push({ fig: "Phiên bản", href: "#phien-ban", big: pct(v.n, vt), text: `lượt tải jsDelivr gọi bản ${v.k}${cdn.versions.length > 1 ? `; còn ${cdn.versions.length - 1} bản khác chia phần còn lại` : ""}.` })
  }
  const kinds = failed(cdn) ? [] : kindShares(cdn.files)
  if (kinds.length) {
    const kt = kinds.reduce((s, k) => s + k.n, 0)
    out.push({ fig: "File", href: "#file", big: pct(kinds[0].n, kt), text: `lượt tải ở các file đứng đầu là ${kinds[0].label.toLowerCase()}.` })
  }
  const views = sum(metrics[0].data), acts = sum(metrics[2].data) + sum(metrics[3].data) + sum(metrics[4].data)
  if (metrics[0].ok && views > 0) out.push({ fig: "Trên site", href: "#tren-site", big: pct(acts, views), text: `lượt xem trang dẫn tới một lần copy SVG, copy link hay màu, hoặc tải file.` })
  if (!out.length) return null
  return (
    <section id="doc-nhanh" className="scroll-mt-20 border-b py-10 sv-rule">
      <p className="sv-fig">Fig. 02 · Đọc nhanh</p>
      <h2 className="mt-2 mb-5 text-2xl font-bold tracking-[-0.035em] sm:text-3xl">{out.length} điều số liệu đang nói</h2>
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-4">
        {out.map((x, i) => (
          <a key={x.fig} href={x.href} className="sv-card sv-lift sv-in grid w-[78%] shrink-0 snap-start content-start gap-2.5 p-5 sm:w-auto" style={{ animationDelay: `${i * 70}ms` }}>
            <span className="sv-fig">0{i + 1} · {x.fig}</span>
            <span className="text-4xl font-bold tracking-[-0.045em]" style={{ color: "var(--sv-red-text)" }}>{x.big}</span>
            <span className="text-[15px] leading-relaxed" style={{ color: "var(--sv-ink-2)" }}>{x.text}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Figure({ id, fig, title, desc, className = "", children }: { id: string; fig: string; title: string; desc: string; className?: string; children: ReactNode }) {
  return (
    <div id={id} className={`grid min-w-0 scroll-mt-20 grid-cols-[minmax(0,1fr)] content-start gap-4 border-b py-10 sv-rule last:border-b-0 md:border-b-0 ${className}`}>
      <div className="grid gap-2">
        <p className="sv-fig">{fig}</p>
        <h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-3xl">{title}</h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--sv-ink-3)" }}>{desc}</p>
      </div>
      {children}
    </div>
  )
}

function Legend({ items }: { items: [string, string, string?][] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]" style={{ color: "var(--sv-ink-2)" }}>
      {items.map(([l, c, note]) => (
        <li key={l} className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px]" style={{ background: c }} />{l}{note && <span className="text-muted-foreground">{note}</span>}</li>
      ))}
    </ul>
  )
}

const RING = ["var(--sv-red)", "var(--sv-gold)", "var(--sv-brown)", "var(--sv-mist)", "var(--sv-teal)"]

function Versions({ cdn, className }: { cdn: Cdn | Failed; className: string }) {
  const rows = failed(cdn) ? [] : cdn.versions
  const total = rows.reduce((s, r) => s + r.n, 0)
  const top: Share[] = rows.slice(0, 5).map((r, i) => ({ label: r.k, n: r.n, color: RING[i] }))
  const rest = rows.slice(5).reduce((s, r) => s + r.n, 0)
  return (
    <Figure id="phien-ban" fig="Fig. 06 · RingChart" title="Bản nào đang được tải" desc={`Lượt tải qua jsDelivr chia theo phiên bản npm${total ? `, ${fmt(total)} lượt` : ""}`} className={className}>
      {failed(cdn) ? <Problem text={cdn.error} /> : !rows.length ? <Empty /> : (
        <div className="flex flex-wrap items-center gap-8">
          <Rings items={top} size={240} center={<><div className="text-2xl leading-none font-bold tracking-tight">{rows.length}</div><div className="mt-1 text-[11px] text-muted-foreground">phiên bản</div></>} />
          <table className="min-w-60 flex-1 text-sm">
            <thead><tr className="text-xs text-muted-foreground"><th scope="col" className="pb-2 text-left font-medium">Bản</th><th scope="col" className="pb-2 text-right font-medium">Lượt</th><th scope="col" className="pb-2 pl-3 text-right font-medium">Tỉ lệ</th></tr></thead>
            <tbody>
              {[...top, ...(rest ? [{ label: `${rows.length - 5} bản khác`, n: rest, color: "var(--sv-line)" }] : [])].map((v) => (
                <tr key={v.label} className="border-t sv-rule">
                  <td className="py-2"><span className="flex items-center gap-2"><span className="size-2.5 rounded-[3px]" style={{ background: v.color }} /><span className="sv-mono">{v.label}</span></span></td>
                  <td className="sv-mono py-2 text-right tabular-nums">{fmt(v.n)}</td>
                  <td className="sv-mono py-2 pl-3 text-right text-muted-foreground tabular-nums">{pct(v.n, total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Figure>
  )
}

const KIND: Record<string, string> = { brands: "Thương hiệu", banks: "Ngân hàng", dishes: "Món ăn", lines: "Icon nét", tech: "Công nghệ", seals: "Con dấu", wordmarks: "Chữ logo" }

/** jsDelivr's top files by the folder under /logos/ (anything else is the package's code and data). */
function kindShares(files: Row[]): Share[] {
  const m = new Map<string, number>()
  for (const f of files) {
    const seg = f.k.match(/^\/logos\/([a-z]+)\//)?.[1]
    const label = seg ? KIND[seg] || "Logo khác" : "Mã và dữ liệu"
    m.set(label, (m.get(label) || 0) + f.n)
  }
  const colors = ["var(--sv-red)", "var(--sv-gold)", "var(--sv-brown)", "var(--sv-teal)", "var(--sv-mist)", "var(--sv-green)", "var(--sv-ink-4)"]
  return [...m].sort((a, b) => b[1] - a[1]).map(([label, n], i) => ({ label, n, color: colors[i % colors.length] }))
}
function formatShares(files: Row[]): Share[] {
  const m = new Map<string, number>()
  for (const f of files) {
    const ext = f.k.match(/\.([a-z0-9]+)$/)?.[1] || ""
    const label = ext === "svg" ? (/-mono\.svg$/.test(f.k) ? "SVG một màu" : "SVG màu") : ext === "png" ? "PNG" : ext === "webp" ? "WebP" : "Khác (JS, JSON…)"
    m.set(label, (m.get(label) || 0) + f.n)
  }
  const colors: Record<string, string> = { "SVG màu": "var(--sv-red)", PNG: "var(--sv-gold)", "SVG một màu": "var(--sv-brown)", WebP: "var(--sv-teal)", "Khác (JS, JSON…)": "var(--sv-mist)" }
  return [...m].sort((a, b) => b[1] - a[1]).map(([label, n]) => ({ label, n, color: colors[label] }))
}

function Files({ cdn, className }: { cdn: Cdn | Failed; className: string }) {
  const files = failed(cdn) ? [] : cdn.files
  const kinds = kindShares(files), formats = formatShares(files)
  const total = files.reduce((s, f) => s + f.n, 0)
  return (
    <Figure id="file" fig="Fig. 07 · PieChart + thanh 100%" title="Loại logo và định dạng" desc={`Tính trên ${fmt(files.length)} file jsDelivr đếm nhiều nhất trong khoảng này`} className={className}>
      {failed(cdn) ? <Problem text={cdn.error} /> : !files.length ? <Empty /> : (
        <>
          <div className="flex flex-wrap items-center gap-6">
            <Donut items={kinds} size={200} center={<><div className="text-lg font-bold tracking-tight">{fmt(total)}</div><div className="text-[10px] text-muted-foreground">lượt</div></>} />
            <ul className="grid min-w-52 flex-1 gap-2">
              {kinds.map((k) => (
                <li key={k.label} className="grid grid-cols-[0.75rem_minmax(0,1fr)_4rem_3.5rem] items-center gap-2 text-sm">
                  <span className="size-2.5 rounded-[3px]" style={{ background: k.color }} /><span className="truncate">{k.label}</span>
                  <span className="sv-mono text-right text-[12.5px] tabular-nums">{fmt(k.n)}</span><span className="sv-mono text-right text-[12.5px] text-muted-foreground tabular-nums">{pct(k.n, total)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-2.5 pt-2">
            <span className="text-[13px]" style={{ color: "var(--sv-ink-3)" }}>Định dạng file</span>
            <div className="flex h-10 gap-0.5 overflow-hidden rounded-[10px]">
              {formats.map((f, i) => (
                <span key={f.label} className="sv-grow flex items-center overflow-hidden px-2.5 text-xs font-semibold whitespace-nowrap" title={`${f.label}: ${fmt(f.n)}`}
                  style={{ width: `${(f.n / total) * 100}%`, background: f.color, color: f.color === "var(--sv-gold)" ? "#17140f" : "var(--sv-paper)", animationDelay: `${i * 120}ms` }}>
                  {f.n / total > 0.08 ? pct(f.n, total) : ""}
                </span>
              ))}
            </div>
            <Legend items={formats.map((f) => [f.label, f.color, `${fmt(f.n)} · ${pct(f.n, total)}`] as [string, string, string])} />
          </div>
        </>
      )}
    </Figure>
  )
}

function SiteFunnel({ views, dl, link, svg }: { views: number; dl: number; link: number; svg: number }) {
  const stages = [{ label: "Xem trang", n: views }, { label: "Tải file", n: dl }, { label: "Copy link, màu", n: link }, { label: "Copy mã SVG", n: svg }]
  if (!views) return <Empty />
  return (
    <>
      <Funnel stages={stages} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stages.map((s, i) => (
          <div key={s.label} className="grid gap-0.5 rounded-xl p-3" style={{ background: "var(--sv-surface)", border: "1px solid var(--sv-line)" }}>
            <span className="text-xs" style={{ color: "var(--sv-ink-3)" }}><span className="sv-mono mr-1.5 text-[10px] text-muted-foreground">0{i + 1}</span>{s.label}</span>
            <span className="text-xl font-bold tracking-tight tabular-nums">{fmt(s.n)}</span>
            <span className="sv-mono text-[10.5px]" style={{ color: "var(--sv-red-text)" }}>{i ? `${pct(s.n, views)} lượt xem` : "100% · gốc"}</span>
          </div>
        ))}
      </div>
    </>
  )
}

const Problem = ({ text }: { text: string }) => (
  <Alert variant="destructive"><TriangleAlertIcon /><AlertDescription className="break-words">{text}</AlertDescription></Alert>
)
const Empty = ({ text = "Chưa có số liệu trong khoảng này." }: { text?: string }) => <p className="py-6 text-center text-sm text-muted-foreground">{text}</p>

function ListCard({ title, desc, rows, mono, color, label = (k) => k }: { title: string; desc: string; rows: Row[] | Failed; mono?: boolean; color: string; label?: (k: string) => string }) {
  return (
    <div className="sv-card grid content-start gap-4 p-5">
      <div><h3 className="font-semibold">{title}</h3><p className="text-sm text-muted-foreground">{desc}</p></div>
      {failed(rows) ? <Problem text={rows.error} /> : !rows.length ? <Empty /> : <BarList rows={rows} mono={mono} color={color} label={label} />}
    </div>
  )
}

/** Rows with a light bar behind each label, as long as its share of the top row. */
function BarList({ rows, mono, color, label = (k) => k }: { rows: Row[]; mono?: boolean; color: string; label?: (k: string) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.n))
  return (
    <ul className="grid gap-1">
      {rows.slice(0, 10).map((r, i) => (
        <li key={r.k} className="flex items-center gap-3 text-sm">
          <span className="relative min-w-0 flex-1 py-1.5 pl-2.5">
            <span className="sv-grow absolute inset-y-0 left-0 rounded-r-md" style={{ width: `${Math.max(1, (r.n / max) * 100)}%`, background: `color-mix(in srgb, ${color} 16%, transparent)`, animationDelay: `${i * 40}ms` }} />
            <span className={`relative block truncate ${mono ? "sv-mono text-xs" : ""}`} title={label(r.k)}>{label(r.k)}</span>
          </span>
          <span className="sv-mono w-16 text-right text-[13px] tabular-nums">{fmt(r.n)}</span>
        </li>
      ))}
    </ul>
  )
}

function GitHubCard({ data }: { data: Stats }) {
  const g = data.github
  return (
    <div className="sv-card grid content-start gap-4 p-5">
      <div><h3 className="font-semibold">GitHub</h3><p className="text-sm text-muted-foreground">14 ngày gần nhất, GitHub tự giới hạn</p></div>
      {failed(g) ? <Problem text={g.error} /> : "note" in g ? <p className="text-sm text-muted-foreground">{g.note}</p> : (
        <>
          <div className="grid grid-cols-3 gap-2">
            {([["Lượt xem repo", g.views], ["Người xem", g.uniques], ["Lượt clone", g.clones]] as const).map(([l, v]) => (
              <div key={l} className="rounded-xl p-3" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }}>
                <p className="text-xs opacity-70">{l}</p><p className="text-xl font-bold tabular-nums">{fmt(v)}</p>
              </div>
            ))}
          </div>
          {g.refs.length ? <BarList rows={g.refs} mono color={C.view} /> : <Empty />}
        </>
      )}
    </div>
  )
}
