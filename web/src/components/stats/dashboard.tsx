// The private stats page (/stats/, behind Cloudflare Access): page views, copies and downloads
// counted on vnlogos.com, Cloudflare visitors, jsDelivr and npm downloads, GitHub traffic.
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react"
import { ArrowDownIcon, LogOutIcon, MoonIcon, RefreshCwIcon, SunIcon, TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DrumMark } from "@/components/site/drum"
import { BarRanking, LineChart } from "@/components/stats/charts"
import { maskVar, type Kind } from "@/lib/data"
import { setTheme, useTheme } from "@/lib/theme"
import {
  countryName, dayLabel, earliest, failed, fetchStats, fmt, itemHref, itemRows, KIND_LABEL, series,
  type Cdn, type Failed, type ItemRow, type Npm, type Row, type Stats,
} from "@/lib/stats"

const PERIODS = [["1", "24 giờ"], ["7", "7 ngày"], ["30", "30 ngày"], ["90", "90 ngày"]] as const

export function StatsDashboard() {
  const [days, setDays] = useState(30)
  const [data, setData] = useState<Stats | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const theme = useTheme()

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
      {data?.sample && <p className="mt-4 text-sm text-muted-foreground">Số bịa để xem giao diện khi chạy <code className="font-mono text-xs">wrangler dev</code>; trên vnlogos.com trang hiện số thật.</p>}

      {!data ? <Loading /> : <Dashboard data={data} days={days} />}
    </div>
  )
}

function Loading() {
  return (
    <div className="mt-6 grid gap-3">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">{Array.from({ length: 7 }, (_, i) => <Skeleton key={i} className="h-24" />)}</div>
      <div className="grid gap-3 md:grid-cols-2">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-64" />)}</div>
    </div>
  )
}

function Dashboard({ data, days }: { data: Stats; days: number }) {
  const { events: ev, zone, cdn, npm } = data
  const evDaily = failed(ev) ? [] : ev.daily
  const evErr = failed(ev) ? ev.error : ""
  const sum = (pick: (a: string) => boolean) => (failed(ev) ? null : evDaily.filter((r) => pick(r.a)).reduce((s, r) => s + r.n, 0))
  // jsDelivr and npm count a day only after it ends, so their numbers stop a day or two back.
  const upTo = (x: Cdn | Npm | Failed) => (!failed(x) && x.through ? `, đến ${dayLabel(x.through)}` : "")
  const dlThrough = earliest(failed(cdn) ? undefined : cdn.through, failed(npm) ? undefined : npm.through)
  const tiles: [string, number | null, string][] = [
    ["Lượt xem trang", sum((a) => a === "view"), evErr ? "chưa cài" : "vnlogos.com"],
    ["Khách", failed(zone) ? null : zone.reduce((s, r) => s + r.uniques, 0), failed(zone) ? "chưa cài" : "Cloudflare, cộng theo ngày"],
    ["Copy SVG", sum((a) => a === "copy-svg"), "trên site"],
    ["Copy link / màu", sum((a) => a === "copy-url" || a === "copy-hex" || a === "copy-code"), "link CDN, mã màu, đoạn mã"],
    ["Tải về", sum((a) => a === "download"), "file SVG / PNG"],
    ["jsDelivr", failed(cdn) ? null : cdn.total, `lượt tải file qua CDN${upTo(cdn)}`],
    ["npm", failed(npm) ? null : npm.total, !failed(npm) && npm.note ? "npm chưa có số" : `lượt tải gói${upTo(npm)}`],
  ]
  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
        {tiles.map(([label, value, sub]) => (
          <Card key={label} size="sm">
            <CardHeader>
              <CardDescription>{label}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums">{fmt(value)}</CardTitle>
              <p className="text-xs text-muted-foreground">{sub}</p>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <ChartCard title="Lượt xem trang mỗi ngày" desc="Đếm trên vnlogos.com, theo ngày UTC" error={evErr}>
          <LineChart series="chart-1" label="Lượt xem" data={series(days, evDaily.filter((r) => r.a === "view"))} />
        </ChartCard>
        <ChartCard title="Lượt Copy và Tải mỗi ngày" desc="Copy SVG, copy link CDN, copy mã màu, tải file" error={evErr}>
          <LineChart series="chart-2" label="Lượt dùng" data={series(days, evDaily.filter((r) => r.a !== "view"))} />
        </ChartCard>
        <ChartCard title="Khách mỗi ngày" desc="Cloudflare đếm khách duy nhất theo ngày, kể cả bot" error={failed(zone) ? zone.error : ""}>
          <LineChart series="chart-1" label="Khách" data={series(days, failed(zone) ? [] : zone.map((z) => ({ d: z.d, n: z.uniques })))} />
        </ChartCard>
        <ChartCard title="Lượt tải qua CDN và npm mỗi ngày" desc={`jsDelivr cộng npm${dlThrough ? `, đã đếm đến ${dayLabel(dlThrough)}` : ""}`} error={failed(cdn) && failed(npm) ? `${cdn.error}; ${npm.error}` : ""}>
          <LineChart series="chart-2" label="Lượt tải" data={series(days, [...(failed(cdn) ? [] : cdn.daily), ...(failed(npm) ? [] : npm.daily)], dlThrough)} />
        </ChartCard>
      </div>

      <TopItems data={data} />

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <ListCard title="Trang được xem nhiều" desc="vnlogos.com" head="Trang" rows={failed(ev) ? ev : ev.pages} mono />
        <ListCard title="Nguồn truy cập" desc="Trang web dẫn người dùng tới vnlogos.com" head="Trang nguồn" rows={failed(ev) ? ev : ev.refs} mono />
        <ListCard title="Quốc gia" desc="Theo lượt xem trang" head="Quốc gia" rows={failed(ev) ? ev : ev.countries} label={countryName} />
        <ListCard title="File tải nhiều qua jsDelivr" desc="cdn.jsdelivr.net/npm/vnlogos" head="File" rows={failed(cdn) ? cdn : cdn.files} mono />
        <GitHubCard data={data} />
      </div>
    </>
  )
}

function ChartCard({ title, desc, error, children }: { title: string; desc: string; error?: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle><CardDescription>{desc}</CardDescription></CardHeader>
      <CardContent>{error ? <Problem text={error} /> : children}</CardContent>
    </Card>
  )
}
const Problem = ({ text }: { text: string }) => (
  <Alert variant="destructive"><TriangleAlertIcon /><AlertDescription className="break-words">{text}</AlertDescription></Alert>
)
const Empty = ({ text = "Chưa có số liệu trong khoảng này." }: { text?: string }) => <p className="py-6 text-center text-sm text-muted-foreground">{text}</p>

// ---- The ranking: a bar chart of the top ten, then the table.
type SortKey = "view" | "svg" | "url" | "dl" | "cdn" | "use"
const COLS: [SortKey, string][] = [["view", "Xem trang"], ["svg", "Copy SVG"], ["url", "Copy link/màu"], ["dl", "Tải về"], ["cdn", "jsDelivr"], ["use", "Tổng dùng"]]

function TopItems({ data }: { data: Stats }) {
  const [kind, setKind] = useState<"" | Kind>("")
  const [sort, setSort] = useState<SortKey>("use")
  const all = useMemo(() => itemRows(data.events, data.cdn), [data])
  const rows = all.filter((r) => !kind || r.meta?.kind === kind).sort((a, b) => b[sort] - a[sort] || b.use - a.use || b.view - a.view).slice(0, 50)
  const top = rows.filter((r) => r[sort] > 0).slice(0, 10)
  const label = COLS.find(([k]) => k === sort)![1]
  return (
    <Card className="mt-3">
      <CardHeader>
        <CardTitle>Logo và icon được dùng nhiều nhất</CardTitle>
        <CardDescription>“Tổng dùng” = Copy SVG + copy link + tải về trên site + lượt tải file đó qua jsDelivr. Bấm tiêu đề cột để xếp theo cột đó.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Tabs value={kind || "all"} onValueChange={(v) => setKind(v === "all" ? "" : (v as Kind))}>
          <TabsList className="max-w-full overflow-x-auto">
            <TabsTrigger value="all">Tất cả</TabsTrigger>
            {(Object.keys(KIND_LABEL) as Kind[]).map((k) => <TabsTrigger key={k} value={k}>{KIND_LABEL[k]}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        {failed(data.events) && <Problem text={`Sự kiện trên site: ${data.events.error}`} />}
        {!rows.length ? <Empty text="Chưa có lượt xem hay lượt dùng nào." /> : (
          <>
            {top.length > 0 && <BarRanking series="chart-2" label={label} rows={top.map((r) => ({ name: r.meta?.name || r.id, n: r[sort] }))} />}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8">#</TableHead>
                  <TableHead>Logo / icon</TableHead>
                  {COLS.map(([k, l]) => (
                    <TableHead key={k} className="text-right" aria-sort={k === sort ? "descending" : undefined}>
                      <Button variant="ghost" size="sm" className="-mr-2 h-7 px-2 font-medium text-muted-foreground data-[on=true]:text-foreground" data-on={k === sort} onClick={() => setSort(k)}>
                        {l}{k === sort && <ArrowDownIcon className="size-3" />}
                      </Button>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r, i) => (
                  <TableRow key={r.id}>
                    <TableCell className="text-muted-foreground tabular-nums">{i + 1}</TableCell>
                    <TableCell><ItemCell row={r} /></TableCell>
                    {(["view", "svg", "url", "dl", "cdn"] as const).map((k) => (
                      <TableCell key={k} className="text-right tabular-nums">{r[k] ? fmt(r[k]) : <span className="text-muted-foreground">·</span>}</TableCell>
                    ))}
                    <TableCell className="text-right font-semibold tabular-nums">{fmt(r.use)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function ItemCell({ row }: { row: ItemRow }) {
  const m = row.meta
  return (
    <a href={itemHref(row.id)} target="_blank" rel="noopener" className="group flex min-w-48 items-center gap-3">
      <span className={`grid size-8 shrink-0 place-items-center overflow-hidden rounded-md ring-1 ring-foreground/10 ${m?.line ? "bg-muted" : "bg-white"} ${m?.wordmark ? "p-1" : ""}`} style={m?.bg ? { background: m.bg } : undefined}>
        {m?.line ? <span className="mask-art size-5 text-foreground" style={maskVar(m.line)} /> : m?.img ? <img src={m.img} alt="" loading="lazy" className="size-full object-contain" /> : null}
      </span>
      <span className="min-w-0">
        <span className="block font-medium group-hover:underline">{m?.name || row.id}</span>
        <span className="block text-xs text-muted-foreground">{m ? [KIND_LABEL[m.kind], m.sub].filter(Boolean).join(" · ") : row.id}</span>
      </span>
    </a>
  )
}

function ListCard({ title, desc, head, rows, mono, label = (k) => k }: { title: string; desc: string; head: string; rows: Row[] | Failed; mono?: boolean; label?: (k: string) => string }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle><CardDescription>{desc}</CardDescription></CardHeader>
      <CardContent>{failed(rows) ? <Problem text={rows.error} /> : !rows.length ? <Empty /> : <RowTable head={head} rows={rows} mono={mono} label={label} />}</CardContent>
    </Card>
  )
}

function RowTable({ head, rows, mono, label = (k) => k }: { head: string; rows: Row[]; mono?: boolean; label?: (k: string) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.n))
  return (
    <Table className="table-fixed">
      <TableHeader><TableRow><TableHead>{head}</TableHead><TableHead className="w-28 text-right">Lượt</TableHead></TableRow></TableHeader>
      <TableBody>
        {rows.slice(0, 12).map((r) => (
          <TableRow key={r.k}>
            <TableCell className={`truncate ${mono ? "font-mono text-xs" : ""}`} title={label(r.k)}>{label(r.k)}</TableCell>
            <TableCell className="text-right tabular-nums">
              <span className="inline-flex items-center justify-end gap-2">
                <span className="h-1.5 rounded-full bg-chart-1" style={{ width: `${Math.max(2, (r.n / max) * 48)}px` }} />{fmt(r.n)}
              </span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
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
            {g.refs.length ? <RowTable head="Nguồn" rows={g.refs} /> : <Empty />}
          </>
        )}
      </CardContent>
    </Card>
  )
}
