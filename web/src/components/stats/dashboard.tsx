// The private stats page (/stats/, behind Cloudflare Access): page views, copies and downloads
// counted on vnlogos.com, Cloudflare visitors, jsDelivr and npm downloads, GitHub traffic.
import { useCallback, useEffect, useState, type ReactNode } from "react"
import { LogOutIcon, MoonIcon, RefreshCwIcon, SunIcon, TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DrumMark } from "@/components/site/drum"
import { Legend, LineChart, Sparkline, StackedColumns, type Slot } from "@/components/stats/charts"
import { TopItems } from "@/components/stats/leaderboard"
import { setTheme, useTheme } from "@/lib/theme"
import { countryName, dayLabel, failed, LAUNCH, fetchStats, fmt, series, type Cdn, type Day, type Failed, type Npm, type Row, type Stats } from "@/lib/stats"

const PERIODS = [["1", "24 giờ"], ["7", "7 ngày"], ["30", "30 ngày"], ["90", "90 ngày"]] as const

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
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b py-5">
        <a href="/" className="flex items-center gap-2.5">
          <DrumMark size={30} />
          <span>
            <span className="block text-lg leading-tight font-semibold tracking-tight">vnlogos <span className="font-normal text-muted-foreground">· Thống kê</span></span>
            <span className="block text-xs text-muted-foreground">{loading ? "Đang tải…" : data ? `Cập nhật ${new Date(data.generated).toLocaleString("vi-VN")}` : ""}</span>
          </span>
        </a>
        {data?.sample && <Badge variant="outline" className="border-gold/40 text-gold">Dữ liệu mẫu</Badge>}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <ToggleGroup type="single" variant="outline" size="sm" value={String(days)} onValueChange={(v) => v && setDays(+v)} aria-label="Khoảng thời gian">
            {PERIODS.map(([v, l]) => <ToggleGroupItem key={v} value={v} className="px-3">{l}</ToggleGroupItem>)}
          </ToggleGroup>
          <Button variant="outline" size="sm" asChild><a href="/stats/sites/">Website dùng vnlogos</a></Button>
          <Button variant="outline" size="sm" asChild><a href="/stats/orders/">Đơn hàng</a></Button>
          <Button variant="outline" size="sm" asChild><a href="/stats/match/">Khớp sao kê</a></Button>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}><RefreshCwIcon className={loading ? "animate-spin" : ""} /> Tải lại</Button>
          <Button variant="outline" size="icon-sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>
          <form method="post" action="/stats/logout">
            <Button variant="outline" size="sm" type="submit"><LogOutIcon /> Đăng xuất</Button>
          </form>
        </div>
      </header>

      {error && (
        <Alert variant="destructive" className="mt-5">
          <TriangleAlertIcon />
          <AlertTitle>Không tải được số liệu</AlertTitle>
          <AlertDescription>{error}. Nếu phiên đăng nhập đã hết hạn, tải lại trang để đăng nhập lại.</AlertDescription>
        </Alert>
      )}
      {cut && <p className="mt-4 text-sm text-muted-foreground">vnlogos.com ra mắt ngày {dayLabel(LAUNCH)}/{LAUNCH.slice(0, 4)}, nên mọi số liệu tính từ ngày đó: khoảng đang chọn bắt đầu từ {dayLabel(LAUNCH)} thay vì {days} ngày trước.</p>}
      {data?.sample && <p className="mt-4 text-sm text-muted-foreground">Số bịa để xem giao diện khi chạy <code className="font-mono text-xs">wrangler dev</code>; trên vnlogos.com trang hiện số thật.</p>}

      {!data ? <Loading /> : <Dashboard data={data} days={days} />}
    </div>
  )
}

function Loading() {
  return (
    <div className="mt-6 grid gap-3">
      <div className="grid gap-3 lg:grid-cols-[5fr_2fr]"><Skeleton className="h-32" /><Skeleton className="h-32" /></div>
      <div className="grid gap-3 md:grid-cols-2">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-72" />)}</div>
      <Skeleton className="h-96" />
    </div>
  )
}

type Tile = { label: string; value: number | null; sub: string; trend: Day[] }

function Dashboard({ data, days }: { data: Stats; days: number }) {
  const { events: ev, zone, cdn, npm } = data
  const evDaily = failed(ev) ? [] : ev.daily
  const evErr = failed(ev) ? ev.error : ""
  const total = (d: Day[], ok = true) => (ok ? d.reduce((s, x) => s + (x.n ?? 0), 0) : null)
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

  const site: Tile[] = [
    { label: "Lượt xem trang", value: total(views, !evErr), sub: evErr ? "chưa cài" : "trang logo, icon, docs…", trend: views },
    { label: "IP khác nhau", value: failed(zone) ? null : total(visitors), sub: failed(zone) ? "chưa cài" : "Cloudflare, kể cả bot, cộng theo ngày", trend: visitors },
    { label: "Copy SVG", value: total(svg, !evErr), sub: "nút Copy SVG", trend: svg },
    { label: "Copy link / màu", value: total(link, !evErr), sub: "link CDN, mã màu, đoạn mã", trend: link },
    { label: "Tải về", value: total(dl, !evErr), sub: "file SVG / PNG", trend: dl },
  ]
  const pkg: Tile[] = [
    { label: "Tải file qua jsDelivr", value: failed(cdn) ? null : total(cdnDays), sub: failed(cdn) ? "lỗi" : upTo(cdn) || "cdn.jsdelivr.net", trend: cdnDays },
    { label: "Tải gói npm", value: failed(npm) ? null : total(npmDays), sub: failed(npm) ? "lỗi" : npm.note ? "npm chưa có số" : upTo(npm) || "npmjs.com", trend: npmDays },
  ]
  const dates = views.map((d) => d.d)

  return (
    <>
      <div className="mt-6 grid gap-3 lg:grid-cols-[5fr_2fr]">
        <TileGroup title="Trên vnlogos.com" tiles={site} days={days} className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" />
        <TileGroup title="Qua jsDelivr và npm" tiles={pkg} days={days} className="grid-cols-2" />
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <ChartCard title="Lượt xem trang mỗi ngày" desc="Đếm trên vnlogos.com, theo ngày UTC" error={evErr}>
          <LineChart slot="chart-1" label="Lượt xem" data={views} />
        </ChartCard>
        <ChartCard title="IP khác nhau mỗi ngày" desc="Cloudflare đếm IP khác nhau theo ngày, kể cả bot và lượt gọi file" error={failed(zone) ? zone.error : ""}>
          <LineChart slot="chart-1" label="IP" data={visitors} />
        </ChartCard>
        <ChartCard title="Copy và tải mỗi ngày" desc="Các nút trên trang logo và icon" error={evErr}
          legend={<Legend items={[{ label: "Copy SVG", slot: "chart-2" }, { label: "Copy link / màu", slot: "chart-3" }, { label: "Tải về", slot: "chart-4" }]} />}>
          <StackedColumns days={dates} unit="lượt" series={[
            { label: "Copy SVG", slot: "chart-2", values: svg.map((d) => d.n) },
            { label: "Copy link / màu", slot: "chart-3", values: link.map((d) => d.n) },
            { label: "Tải về", slot: "chart-4", values: dl.map((d) => d.n) },
          ]} />
        </ChartCard>
        <ChartCard title="Lượt tải qua CDN và npm mỗi ngày" desc="npm tính số theo ngày UTC, xử lý một lần mỗi ngày sau 0 giờ UTC; jsDelivr công bố trễ 48 giờ. Đây là lượt tải file, không phải số người."
          error={failed(cdn) && failed(npm) ? `${cdn.error}; ${npm.error}` : ""}
          legend={<Legend items={[{ label: "jsDelivr", slot: "chart-5", note: upTo(cdn) }, { label: "npm", slot: "chart-7", note: upTo(npm) }]} />}>
          <StackedColumns days={dates} unit="lượt tải" series={[
            { label: "jsDelivr", slot: "chart-5", values: cdnDays.map((d) => d.n) },
            { label: "npm", slot: "chart-7", values: npmDays.map((d) => d.n) },
          ]} />
        </ChartCard>
      </div>

      <TopItems data={data} />

      <h2 className="mt-8 mb-3 text-sm font-medium text-muted-foreground">Người dùng đến từ đâu</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <ListCard title="Trang được xem nhiều" desc="vnlogos.com" rows={failed(ev) ? ev : ev.pages} mono />
        <ListCard title="Nguồn truy cập" desc="Trang web dẫn người dùng tới vnlogos.com" rows={failed(ev) ? ev : ev.refs} mono />
        <ListCard title="Quốc gia" desc="Theo lượt xem trang" rows={failed(ev) ? ev : ev.countries} label={countryName} />
        <ListCard title="File tải nhiều qua jsDelivr" desc="cdn.jsdelivr.net/npm/vnlogos" rows={failed(cdn) ? cdn : cdn.files} mono slot="chart-5" />
        <GitHubCard data={data} />
      </div>
    </>
  )
}

function TileGroup({ title, tiles, days, className }: { title: string; tiles: Tile[]; days: number; className: string }) {
  return (
    <Card size="sm" className="gap-3">
      <CardHeader><CardDescription className="text-xs font-medium tracking-wide uppercase">{title}</CardDescription></CardHeader>
      <CardContent className={`grid gap-x-5 gap-y-4 ${className}`}>
        {tiles.map((t) => (
          <div key={t.label} className="grid min-w-0 content-start gap-0.5">
            <p className="truncate text-sm text-muted-foreground">{t.label}</p>
            <p className="text-2xl leading-tight font-semibold">{fmt(t.value)}</p>
            <p className="truncate text-xs text-muted-foreground" title={t.sub}>{t.sub}</p>
            {days >= 7 && t.value != null && <div className="mt-1.5"><Sparkline data={t.trend} /></div>}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function ChartCard({ title, desc, error, legend, children }: { title: string; desc: string; error?: string; legend?: ReactNode; children: ReactNode }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle><CardDescription>{desc}</CardDescription></CardHeader>
      <CardContent className="grid gap-3">{error ? <Problem text={error} /> : <>{legend}{children}</>}</CardContent>
    </Card>
  )
}
const Problem = ({ text }: { text: string }) => (
  <Alert variant="destructive"><TriangleAlertIcon /><AlertDescription className="break-words">{text}</AlertDescription></Alert>
)
const Empty = ({ text = "Chưa có số liệu trong khoảng này." }: { text?: string }) => <p className="py-6 text-center text-sm text-muted-foreground">{text}</p>

function ListCard({ title, desc, rows, mono, slot, label = (k) => k }: { title: string; desc: string; rows: Row[] | Failed; mono?: boolean; slot?: Slot; label?: (k: string) => string }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle><CardDescription>{desc}</CardDescription></CardHeader>
      <CardContent>{failed(rows) ? <Problem text={rows.error} /> : !rows.length ? <Empty /> : <BarList rows={rows} mono={mono} slot={slot} label={label} />}</CardContent>
    </Card>
  )
}

/** Rows with a light bar behind each label, as long as its share of the top row. */
function BarList({ rows, mono, slot = "chart-1", label = (k) => k }: { rows: Row[]; mono?: boolean; slot?: Slot; label?: (k: string) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.n))
  return (
    <ul className="grid gap-1">
      {rows.slice(0, 10).map((r) => (
        <li key={r.k} className="flex items-center gap-3 text-sm">
          <span className="relative min-w-0 flex-1 py-1.5 pl-2">
            <span className="absolute inset-y-0 left-0 rounded-r-[4px] opacity-15" style={{ width: `${Math.max(1, (r.n / max) * 100)}%`, background: `var(--${slot})` }} />
            <span className={`relative block truncate ${mono ? "font-mono text-xs" : ""}`} title={label(r.k)}>{label(r.k)}</span>
          </span>
          <span className="w-14 text-right tabular-nums">{fmt(r.n)}</span>
        </li>
      ))}
    </ul>
  )
}

function GitHubCard({ data }: { data: Stats }) {
  const g = data.github
  return (
    <Card>
      <CardHeader><CardTitle>GitHub</CardTitle><CardDescription>14 ngày gần nhất, GitHub tự giới hạn</CardDescription></CardHeader>
      <CardContent className="grid gap-4">
        {failed(g) ? <Problem text={g.error} /> : "note" in g ? <p className="text-sm text-muted-foreground">{g.note}</p> : (
          <>
            <div className="grid grid-cols-3 gap-3">
              {([["Lượt xem repo", g.views], ["Người xem", g.uniques], ["Lượt clone", g.clones]] as const).map(([l, v]) => (
                <div key={l} className="rounded-lg bg-muted p-3"><p className="text-xs text-muted-foreground">{l}</p><p className="text-xl font-semibold tabular-nums">{fmt(v)}</p></div>
              ))}
            </div>
            {g.refs.length ? <BarList rows={g.refs} mono /> : <Empty />}
          </>
        )}
      </CardContent>
    </Card>
  )
}
