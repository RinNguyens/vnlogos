// /stats/sites/ (behind the /stats/ sign-in): the websites and GitHub repositories that use vnlogos.
// Sites that fetch files from vnlogos.com (counted by Referer at /_ref/), repositories that name the
// package or link its files (GitHub code search), and what each site's home page says about itself.
// Filled hourly by the Worker's cron; today's fetches per site come live every five seconds, and the
// list again after each cron run. Data and buttons: worker/usedby.js. Canvas: "Stats: website
// đang dùng vnlogos".
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeftIcon, ExternalLinkIcon, LoaderIcon, MoonIcon, PlayIcon, RefreshCwIcon, SunIcon, TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DrumMark } from "@/components/site/drum"
import { SmartTable, type Column } from "@/components/sen/smart-table"
import { LineChart, Sparkline } from "@/components/stats/charts"
import { Ago, LiveStatus } from "@/components/stats/live-status"
import { ask, LIVE, poll } from "@/components/stats/poll"
import { countryName, dayLabel, fileId, fmt, metaOf, series, type Row as KN } from "@/lib/stats"
import { maskVar } from "@/lib/data"
import { setTheme, useTheme } from "@/lib/theme"

type Source = "embed" | "github" | "npm" | "pypi"
/** One site or repository, as worker/usedby.js reports it. */
type One = {
  key: string; kind: "site" | "repo"; sources: Source[]; first_seen: string; last_seen: string; link: string
  title: string; description: string; icon: string; lang: string; generator: string; final_url: string
  found: string[]; found_files: string[]; homepage: string; repo: string; version: string; where: string
  stars: number | null; language: string; pushed_at: string | null; owner_type: string; archived: boolean
  checked_at: string | null; check_status: number | null; hidden: boolean; note: string
  total: number; days: { d: string; n: number }[]; files: KN[]
  pages: (KN & { first: string; last: string })[]; countries: KN[]
  /** This browser's clock at its newest fetch today. */
  seen?: number
}
/** Today's fetches per site, straight from the counter. `stamp`: the last cron run. */
type Today = { now: string; day: string; stamp: string; sites: { key: string; n: number; t: number; files: string[] }[]; got: number }
type Report = { stamp: string; generated: string; from: string; to: string; sample?: boolean; runs: Partial<Record<string, { at: string; note: string; day?: string }>>; sites: One[] }
type TRow = { id: string; name: string; src: string; total: number; first: string; last: string; status: string; s: One }

const SRC: Record<Source, { label: string; cls: string }> = {
  embed: { label: "Nhúng từ vnlogos.com", cls: "bg-chart-1/12 text-[#1d5fae] dark:text-[#8fbaf0]" },
  github: { label: "GitHub", cls: "bg-foreground/6 text-foreground" },
  npm: { label: "npm", cls: "bg-primary/12 text-[#9a3f12] dark:text-primary" },
  pypi: { label: "PyPI", cls: "bg-chart-7/12 text-[#4b3bb5] dark:text-[#b3aaf2]" },
}
const FOUND: Record<string, string> = { jsdelivr: "tải qua jsDelivr", unpkg: "tải qua unpkg", "vnlogos.com": "tải thẳng từ vnlogos.com", name: "có chữ vnlogos" }
const LABELS = {
  search: "Tìm tên miền, repo, tiêu đề…", rows: "{n} mục", selected: "Đã chọn {n}", selectAll: "Chọn cả {total}", selectPage: "Chọn trang này", selectRow: "Chọn",
  clear: "Bỏ chọn", empty: "Không có mục nào khớp “{q}”", emptyHint: "Thử một từ ngắn hơn, hoặc xoá ô tìm.", clearSearch: "Xoá tìm kiếm", prev: "Trang trước",
  next: "Trang sau", range: "{from}–{to} trên {total}", sortedAsc: "Sắp theo {col}, tăng dần", sortedDesc: "Sắp theo {col}, giảm dần",
}
const DAY = 864e5
const ago = (d: string) => Math.round((Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(d)) / DAY)
const time = (iso: string | null) => (iso ? new Date(iso).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "–")
const nameOf = (s: One) => (s.kind === "repo" ? s.key.slice(7) : s.key)

/** Where a site stands: fetching files now, quiet for a while, only in code, or not opening. */
function statusOf(s: One): { label: string; tone: "live" | "quiet" | "code" | "bad" } {
  const quiet = ago(s.last_seen)
  if (s.kind === "site" && s.check_status != null && s.check_status !== 200 && !s.total) return { label: s.check_status === -1 ? "Không mở được (quá giờ)" : `Không mở được (${s.check_status || "lỗi"})`, tone: "bad" }
  if (!s.sources.includes("embed")) return { label: s.archived ? "Repo đã lưu trữ" : "Có trong code", tone: "code" }
  if (quiet <= 3) return { label: "Đang dùng", tone: "live" }
  return { label: `Im lặng ${quiet} ngày`, tone: "quiet" }
}
const TONE = {
  live: "bg-chart-3/15 text-[#0d6e4b] dark:text-[#5fd3a6] [--dot:var(--chart-3)]",
  quiet: "bg-muted text-muted-foreground [--dot:var(--muted-foreground)]",
  code: "bg-foreground/6 text-foreground [--dot:var(--foreground)]",
  bad: "bg-destructive/10 text-destructive [--dot:var(--destructive)]",
}

const blank = (key: string, day: string): One => ({
  key, kind: key.startsWith("github:") ? "repo" : "site", sources: ["embed"], first_seen: day, last_seen: day, link: key.startsWith("github:") ? `https://github.com/${key.slice(7)}` : `https://${key}/`,
  title: "", description: "", icon: "", lang: "", generator: "", final_url: "", found: [], found_files: [], homepage: "", repo: "", version: "", where: "",
  stars: null, language: "", pushed_at: null, owner_type: "", archived: false, checked_at: null, check_status: null, hidden: false, note: "",
  total: 0, days: [], files: [], pages: [], countries: [],
})
/** The hourly report with today's live counts in it. A site seen for the first time today comes first. */
function withToday(r: Report, live: Today | null): Report {
  if (!live) return r
  const by = new Map(live.sites.map((x) => [x.key, x])), known = new Set(r.sites.map((s) => s.key))
  const fresh = live.sites.filter((x) => !known.has(x.key)).map((x) => ({ ...blank(x.key, live.day), files: x.files.map((k) => ({ k, n: 0 })) }))
  const sites = [...fresh, ...r.sites].map((s): One => {
    const x = by.get(s.key)
    if (!x) return s
    // The larger of the two counts: a day only grows.
    const had = s.days.find((d) => d.d === live.day)?.n ?? 0, n = Math.max(had, x.n)
    return {
      ...s, sources: s.sources.includes("embed") ? s.sources : ["embed", ...s.sources], total: s.total + n - had,
      days: [...s.days.filter((d) => d.d !== live.day), { d: live.day, n }], last_seen: live.day, seen: live.got - (Date.parse(live.now) - x.t * 1000),
    }
  })
  return { ...r, to: r.to > live.day ? r.to : live.day, sites }
}

async function call<T>(init?: RequestInit): Promise<T> {
  const r = await fetch("/stats/sites/api", { credentials: "same-origin", ...init })
  if (r.status === 401) location.assign("/stats/login/")
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`)
  return j as T
}
const post = <T,>(body: object) => call<T>({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })

export function SitesPage() {
  const theme = useTheme()
  const [report, setData] = useState<Report | null>(null)
  const [live, setLive] = useState<Today | null>(null)
  const [liveError, setLiveError] = useState("")
  const stamp = useRef<string | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [running, setRunning] = useState<string[] | null>(null)
  const [src, setSrc] = useState<"all" | Source>("all")
  const [showHidden, setShowHidden] = useState(false)
  const [open, setOpen] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError("")
    try {
      const r = await ask<Report>("/stats/sites/api")
      stamp.current = r.stamp
      setData(r)
    } catch (e) { setError((e as Error).message) } finally { setLoading(false) }
  }, [])
  useEffect(() => poll(async () => {
    try {
      const [r] = await Promise.all([ask<Omit<Today, "got">>("/stats/sites/api/live"), stamp.current === null ? load() : null])
      setLive({ ...r, got: Date.now() })
      setLiveError("")
      // The cron has run since: the whole list again.
      if (stamp.current !== null && stamp.current !== r.stamp) await load()
      return true
    } catch (e) {
      // The counter not answering does not hide the list: load() runs on its own.
      setLiveError((e as Error).message)
      return false
    }
  }, LIVE), [load])
  const data = useMemo(() => report && withToday(report, live), [report, live])

  const run = async () => {
    setRunning([])
    try { setRunning((await post<{ log: string[] }>({ action: "run" })).log); await load() } catch (e) { setRunning([(e as Error).message]) }
  }
  const patch = (s: One) => setData((d) => d && { ...d, sites: d.sites.map((x) => (x.key === s.key ? s : x)) })

  const sites = data?.sites ?? []
  const visible = sites.filter((s) => showHidden || !s.hidden)
  const shown = visible.filter((s) => src === "all" || s.sources.includes(src))
  const week = new Date(Date.now() - 7 * DAY).toISOString().slice(0, 10)
  const errors = Object.entries(data?.runs ?? {}).filter(([k]) => k.startsWith("error:"))
  const current = sites.find((s) => s.key === open) ?? null

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b py-5">
        <a href="/stats/" className="flex items-center gap-2.5">
          <DrumMark size={30} />
          <span>
            <span className="block text-lg leading-tight font-semibold tracking-tight">vnlogos <span className="font-normal text-muted-foreground">· Website dùng vnlogos</span></span>
            <span className="block text-xs text-muted-foreground">{!data ? "Đang tải…" : "Lượt tải file chạy trực tiếp, phần còn lại mỗi giờ"}</span>
          </span>
        </a>
        {data?.sample && <Badge variant="outline" className="border-gold/40 text-gold">Dữ liệu mẫu</Badge>}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <LiveStatus got={live?.got ?? 0} error={liveError} className="h-8 px-3 text-xs" />
          <Button variant="outline" size="sm" asChild><a href="/stats/"><ArrowLeftIcon /> Thống kê</a></Button>
          <Button variant="outline" size="sm" onClick={run} disabled={running?.length === 0}>{running?.length === 0 ? <LoaderIcon className="animate-spin" /> : <PlayIcon />} Chạy ngay</Button>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}><RefreshCwIcon className={loading ? "animate-spin" : ""} /> Tải lại</Button>
          <Button variant="outline" size="icon-sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
        <div className="min-w-0 flex-[1_1_520px]">
          <h1 className="text-2xl font-semibold tracking-[-0.015em]">Website đang dùng vnlogos</h1>
          <p className="mt-1.5 max-w-[39em] text-sm leading-relaxed text-muted-foreground">
            Trang tải file từ vnlogos.com (đếm theo Referer, từ 14/12/2026), repo trên GitHub khai báo gói hoặc link file, và những gì trang chủ của mỗi trang tự nói. Không có ai chỉ dùng qua jsDelivr hay npm: hai nơi đó không cho biết ai tải.
          </p>
        </div>
        {data && (
          <p className="text-xs text-muted-foreground">
            Logo, trang và nước tính tới {time(data.runs.cf?.at ?? null)} · GitHub lúc {time(data.runs.github?.at ?? null)}
          </p>
        )}
      </div>

      {error && <Problem title="Không tải được danh sách" text={error} />}
      {errors.map(([k, r]) => r && <Problem key={k} title={`Lần chạy ${time(r.at)}: phần ${k.slice(6)} lỗi`} text={r.note} />)}
      {running && running.length > 0 && (
        <Alert className="mt-4"><AlertTitle>Đã chạy</AlertTitle><AlertDescription>{running.map((l) => <p key={l}>{l}</p>)}</AlertDescription></Alert>
      )}

      {!data ? <Loading /> : (
        <>
          <div className="mt-5 flex flex-wrap gap-3">
            <Tile label="Website" value={visible.filter((s) => s.kind === "site").length} sub={`+${visible.filter((s) => s.kind === "site" && s.first_seen >= week).length} trong 7 ngày`} />
            <Tile label="Repo trên GitHub" value={visible.filter((s) => s.kind === "repo").length} sub="code search, mỗi ngày" />
            <Tile label="Lượt tải file từ trang khác" value={visible.reduce((t, s) => t + s.total, 0)} sub={`${dayLabel(data.from)} – ${dayLabel(data.to)}, theo Referer`} />
            <Tile label="Đang tải file" value={visible.filter((s) => s.seen && live && live.got - s.seen < 300_000).length} sub="trong 5 phút qua" />
            <Tile label="Trang có chữ vnlogos" value={visible.filter((s) => s.found.length).length} sub="khi mở trang chủ" />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <ToggleGroup type="single" variant="outline" size="sm" value={src} onValueChange={(v) => v && setSrc(v as typeof src)} className="flex-wrap" aria-label="Lọc theo nguồn">
              <ToggleGroupItem value="all" className="px-3">Tất cả <span className="text-muted-foreground">{visible.length}</span></ToggleGroupItem>
              {(Object.keys(SRC) as Source[]).map((k) => (
                <ToggleGroupItem key={k} value={k} className="px-3">{k === "embed" ? "Nhúng" : SRC[k].label} <span className="text-muted-foreground">{visible.filter((s) => s.sources.includes(k)).length}</span></ToggleGroupItem>
              ))}
            </ToggleGroup>
            <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              <Switch checked={showHidden} onCheckedChange={setShowHidden} /> Hiện cả mục đã ẩn ({sites.filter((s) => s.hidden).length})
            </label>
          </div>

          <div className="mt-3">
            {!sites.length ? <Empty /> : <SitesTable sites={shown} to={data.to} onOpen={setOpen} />}
          </div>
        </>
      )}

      <Sheet open={!!current} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-[520px]">
          {current && data && <Detail s={current} to={data.to} onChange={patch} />}
        </SheetContent>
      </Sheet>
    </div>
  )
}

function Tile({ label, value, sub }: { label: string; value: number; sub: string }) {
  return (
    <Card size="sm" className="min-w-0 flex-[1_1_200px] gap-0">
      <CardContent className="grid gap-0.5">
        <p className="truncate text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl leading-tight font-semibold tabular-nums">{fmt(value)}</p>
        <p className="truncate text-xs text-muted-foreground" title={sub}>{sub}</p>
      </CardContent>
    </Card>
  )
}

function SitesTable({ sites, to, onOpen }: { sites: One[]; to: string; onOpen: (k: string) => void }) {
  const rows = useMemo<TRow[]>(() => sites.map((s) => ({
    id: s.key, name: `${nameOf(s)} ${s.title}`, src: s.sources.join(" "), total: s.total, first: s.first_seen, last: s.seen ? new Date(s.seen).toISOString() : s.last_seen, status: statusOf(s).label, s,
  })), [sites])
  const columns: Column<TRow>[] = [
    // Takes what the other columns leave, so a long name is cut short instead of pushing "Trạng thái" out.
    { key: "name", label: "Website hoặc repo", width: "100%", render: (r) => <SiteName s={r.s} onOpen={onOpen} /> },
    { key: "src", label: "Nguồn", render: (r) => <Sources list={r.s.sources} /> },
    { key: "files", label: "Logo dùng", sortable: false, render: (r) => <Logos files={r.s.files.map((f) => f.k).concat(r.s.found_files)} /> },
    { key: "total", label: "Lượt 30 ngày", type: "number", align: "right", width: 150, render: (r) => (
      <span className="flex items-center justify-end gap-2.5">
        <span className="w-16">{r.s.days.length > 2 && <Sparkline data={series(30, r.s.days, to)} color="var(--chart-1)" />}</span>
        <span className="min-w-10 tabular-nums">{r.total ? fmt(r.total) : "–"}</span>
      </span>
    ) },
    { key: "first", label: "Lần đầu", width: 90, render: (r) => <span className="tabular-nums text-muted-foreground">{dayLabel(r.first)}</span> },
    { key: "last", label: "Gần nhất", width: 120, render: (r) => <span className="tabular-nums text-muted-foreground">{r.s.seen ? <Ago at={r.s.seen} /> : ago(r.last) <= 1 ? (ago(r.last) ? "Hôm qua" : "Hôm nay") : dayLabel(r.last)}</span> },
    { key: "status", label: "Trạng thái", width: 150, render: (r) => <Status s={r.s} /> },
  ]
  return <SmartTable<TRow> columns={columns} rows={rows} pageSize={25} stackBelow={1064} locale="vi-VN" labels={LABELS} selectable={false} accent="var(--primary)" style={{ background: "var(--card)" }} />
}

function SiteName({ s, onOpen }: { s: One; onOpen: (k: string) => void }) {
  return (
    <button type="button" onClick={() => onOpen(s.key)} title={nameOf(s)} className="group flex w-0 min-w-full items-center gap-2.5 text-left">
      <Icon s={s} />
      <span className="min-w-0">
        <span className={`block truncate font-mono text-[12.5px] font-medium group-hover:underline ${s.hidden ? "text-muted-foreground line-through" : ""}`}>{nameOf(s)}</span>
        <span className="block truncate text-xs text-muted-foreground">{s.title && s.title !== nameOf(s) ? s.title : s.description || (s.kind === "repo" ? s.where : "chưa mở trang")}</span>
      </span>
    </button>
  )
}

function Icon({ s, size = 28 }: { s: One; size?: number }) {
  const [bad, setBad] = useState(false)
  return (
    <span className="grid flex-none place-items-center overflow-hidden rounded-[7px] border bg-muted text-xs font-semibold text-muted-foreground" style={{ width: size, height: size }} aria-hidden>
      {s.icon && !bad ? <img src={s.icon} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-full object-contain" onError={() => setBad(true)} /> : nameOf(s).charAt(0).toUpperCase()}
    </span>
  )
}

const Sources = ({ list }: { list: Source[] }) => (
  <span className="flex flex-wrap gap-1">{list.filter((k) => k in SRC).map((k) => <span key={k} className={`rounded-full px-2 py-0.5 text-[11.5px] whitespace-nowrap ${SRC[k].cls}`}>{SRC[k].label}</span>)}</span>
)

function Status({ s }: { s: One }) {
  const st = statusOf(s)
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs whitespace-nowrap ${TONE[st.tone]}`}><span className="size-1.5 rounded-full bg-(--dot)" />{st.label}</span>
}

/** The logos a site fetches or names, as little tiles; the rest as a count. */
function Logos({ files, max = 4 }: { files: string[]; max?: number }) {
  const ids = [...new Set(files.map((f) => fileId(f)).filter((x): x is string => !!x))]
  if (!ids.length) return <span className="text-xs text-muted-foreground">{files.length ? `${files.length} file` : "–"}</span>
  return (
    <span className="flex items-center gap-1">
      {ids.slice(0, max).map((id) => <LogoTile key={id} id={id} />)}
      {ids.length > max && <span className="ml-0.5 text-xs text-muted-foreground">+{ids.length - max}</span>}
    </span>
  )
}
function LogoTile({ id, size = 26 }: { id: string; size?: number }) {
  const m = metaOf(id)
  return (
    <span title={m?.name ?? id} className="grid flex-none place-items-center overflow-hidden rounded-md border bg-white" style={{ width: size, height: size, background: m?.bg }}>
      {m?.line ? <span className="mask-art size-4 text-foreground" style={maskVar(m.line)} /> : m?.img ? <img src={m.img} alt="" loading="lazy" className="size-full object-contain" /> : null}
    </span>
  )
}

function Detail({ s, to, onChange }: { s: One; to: string; onChange: (s: One) => void }) {
  const [busy, setBusy] = useState("")
  const [note, setNote] = useState(s.note)
  const [err, setErr] = useState("")
  useEffect(() => { setNote(s.note); setErr("") }, [s.key, s.note])
  const act = async (action: string, extra: object = {}) => {
    setBusy(action)
    setErr("")
    try { const r = await post<{ site: One | null }>({ action, key: s.key, ...extra }); if (r.site) onChange(r.site) } catch (e) { setErr((e as Error).message) } finally { setBusy("") }
  }
  const st = statusOf(s)
  const ids = [...new Set([...s.files.map((f) => f.k), ...s.found_files])]

  return (
    <div className="grid gap-6 p-5 pt-2">
      <SheetHeader className="p-0">
        <div className="flex items-start gap-3.5 pr-8">
          <Icon s={s} size={44} />
          <div className="min-w-0 flex-1">
            <SheetTitle className="font-mono text-base font-medium break-all">{nameOf(s)}</SheetTitle>
            <SheetDescription className="mt-0.5">{s.title && s.title !== nameOf(s) ? s.title : s.kind === "repo" ? "Repo trên GitHub" : "Website"}</SheetDescription>
            <div className="mt-2 flex flex-wrap gap-1.5"><Status s={s} /><Sources list={s.sources} /></div>
          </div>
        </div>
        {s.description && <p className="text-sm text-muted-foreground">{s.description}</p>}
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" asChild><a href={s.link} target="_blank" rel="noreferrer noopener">Mở {s.kind === "repo" ? "repo" : "trang"} <ExternalLinkIcon /></a></Button>
          {s.homepage && <Button variant="outline" size="sm" asChild><a href={s.homepage} target="_blank" rel="noreferrer noopener">Trang chủ của repo <ExternalLinkIcon /></a></Button>}
        </div>
      </SheetHeader>

      {err && <Problem title="Không làm được" text={err} />}

      {s.kind === "site" ? (
        <Section title="Trang chủ">
          {!s.checked_at ? <p className="text-sm text-muted-foreground">Chưa mở. Lần chạy tới sẽ mở, hoặc bấm Kiểm lại.</p> : (
            <dl className="grid grid-cols-[8rem_1fr] gap-x-3 gap-y-1.5 text-sm">
              <dt className="text-muted-foreground">Mở lúc</dt><dd>{time(s.checked_at)} · {s.check_status === 200 ? "200 OK" : s.check_status === -1 ? "quá giờ" : s.check_status || "lỗi"}</dd>
              {s.final_url && s.final_url !== s.link && <><dt className="text-muted-foreground">Chuyển tới</dt><dd className="font-mono text-xs break-all">{s.final_url}</dd></>}
              <dt className="text-muted-foreground">vnlogos</dt><dd>{s.found.length ? s.found.map((f) => FOUND[f] ?? f).join(", ") : "trang chủ không nhắc tới (có thể ở trang khác)"}</dd>
              {s.lang && <><dt className="text-muted-foreground">Ngôn ngữ</dt><dd>{s.lang}</dd></>}
              {s.generator && <><dt className="text-muted-foreground">Làm bằng</dt><dd>{s.generator}</dd></>}
              {s.repo && <><dt className="text-muted-foreground">Repo</dt><dd className="font-mono text-xs">{s.repo.slice(7)}</dd></>}
            </dl>
          )}
        </Section>
      ) : (
        <Section title="Repo">
          <dl className="grid grid-cols-[8rem_1fr] gap-x-3 gap-y-1.5 text-sm">
            <dt className="text-muted-foreground">Khai báo ở</dt><dd className="font-mono text-xs break-all">{s.where || "–"}</dd>
            {s.version && <><dt className="text-muted-foreground">Phiên bản</dt><dd className="font-mono text-xs">{s.version}</dd></>}
            <dt className="text-muted-foreground">Sao</dt><dd className="tabular-nums">{fmt(s.stars)}</dd>
            {s.language && <><dt className="text-muted-foreground">Ngôn ngữ</dt><dd>{s.language}</dd></>}
            {s.owner_type && <><dt className="text-muted-foreground">Chủ</dt><dd>{s.owner_type === "Organization" ? "Tổ chức" : "Cá nhân"}</dd></>}
            <dt className="text-muted-foreground">Push gần nhất</dt><dd>{time(s.pushed_at)}</dd>
          </dl>
        </Section>
      )}

      {s.total > 0 && (
        <Section title="Lượt tải file mỗi ngày" aside={<span className="text-lg font-semibold tabular-nums">{fmt(s.total)}</span>}>
          <LineChart slot="chart-1" label="Lượt" data={series(30, s.days, to)} />
        </Section>
      )}

      {ids.length > 0 && (
        <Section title="Logo trang này dùng">
          <ul className="grid gap-1.5">
            {(s.files.length ? s.files : s.found_files.map((k) => ({ k, n: 0 }))).slice(0, 15).map((f) => {
              const id = fileId(f.k), m = id ? metaOf(id) : undefined
              return (
                <li key={f.k} className="flex items-center gap-2.5 text-sm">
                  {id ? <LogoTile id={id} size={24} /> : <span className="size-6 flex-none rounded-md bg-muted" />}
                  <span className="min-w-0 flex-1 truncate">{m?.name ?? <span className="font-mono text-xs">{f.k}</span>}</span>
                  <span className="tabular-nums text-muted-foreground">{f.n ? fmt(f.n) : s.files.length ? "hôm nay" : "trên trang chủ"}</span>
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      {s.pages.length > 0 && (
        <Section title="Trang nào của họ tải file">
          <ul className="grid gap-1">
            {s.pages.slice(0, 12).map((p) => (
              <li key={p.k} className="flex items-center gap-3 text-sm">
                <a href={s.kind === "repo" ? `https://github.com${p.k}` : `https://${p.k}`} target="_blank" rel="noreferrer noopener" className="min-w-0 flex-1 truncate font-mono text-xs hover:underline">{p.k}</a>
                <span className="tabular-nums text-muted-foreground">{fmt(p.n)}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {s.countries.length > 0 && (
        <Section title="Người xem ở đâu" aside={<span className="text-xs text-muted-foreground">theo lượt tải file</span>}>
          <ul className="grid gap-1">
            {s.countries.slice(0, 8).map((c) => <li key={c.k} className="flex justify-between text-sm"><span>{countryName(c.k)}</span><span className="tabular-nums text-muted-foreground">{fmt(c.n)}</span></li>)}
          </ul>
        </Section>
      )}

      <Section title="Thấy lần đầu">
        <p className="text-sm text-muted-foreground">{dayLabel(s.first_seen)}, gần nhất {dayLabel(s.last_seen)}. {st.tone === "quiet" ? "Không tải file nào mấy ngày nay." : ""}</p>
      </Section>

      <div className="grid gap-2">
        <label htmlFor="site-note" className="text-sm font-semibold">Ghi chú riêng</label>
        <Textarea id="site-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ví dụ: đã email chủ trang" />
        {note !== s.note && <Button size="sm" className="justify-self-start" onClick={() => act("note", { note })} disabled={!!busy}>Lưu ghi chú</Button>}
      </div>

      <div className="flex flex-wrap gap-2 border-t pt-4">
        <Button variant="outline" size="sm" onClick={() => act("check")} disabled={!!busy}>{busy === "check" ? <LoaderIcon className="animate-spin" /> : <RefreshCwIcon />} Kiểm lại</Button>
        <Button variant="outline" size="sm" className="ml-auto text-destructive" onClick={() => act(s.hidden ? "show" : "hide")} disabled={!!busy}>{s.hidden ? "Hiện lại" : "Ẩn khỏi danh sách"}</Button>
      </div>
    </div>
  )
}

function Section({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="grid gap-2.5">
      <div className="flex items-baseline gap-2"><h3 className="text-sm font-semibold">{title}</h3><span className="ml-auto">{aside}</span></div>
      {children}
    </section>
  )
}

const Problem = ({ title, text }: { title: string; text: string }) => (
  <Alert variant="destructive" className="mt-4"><TriangleAlertIcon /><AlertTitle>{title}</AlertTitle><AlertDescription className="break-words">{text}</AlertDescription></Alert>
)

function Empty() {
  return (
    <Card><CardContent className="py-10 text-center">
      <p className="font-medium">Chưa thấy website nào dùng vnlogos</p>
      <p className="mx-auto mt-1.5 max-w-[34em] text-sm text-muted-foreground">Cron chạy mỗi giờ. Lần đầu sau khi deploy, bấm Chạy ngay để đọc lượt nhúng và tìm trên GitHub.</p>
    </CardContent></Card>
  )
}

function Loading() {
  return (
    <div className="mt-5 grid gap-3">
      <div className="flex flex-wrap gap-3">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-24 flex-[1_1_200px]" />)}</div>
      <Skeleton className="h-96" />
    </div>
  )
}
