// "Logo và icon được dùng nhiều nhất": a ranked bar list with each logo's picture beside its bar.
// A bar is split by how the logo was used (copy SVG, copy link, download, jsDelivr), so the length
// says how much and the colours say how. The full table sits behind the "Bảng" toggle.
import { useMemo, useState } from "react"
import { ArrowDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Legend, type Slot } from "@/components/stats/charts"
import { maskVar, type Kind } from "@/lib/data"
import { failed, fmt, itemHref, itemRows, KIND_LABEL, type ItemRow, type Stats } from "@/lib/stats"

type Part = "svg" | "url" | "dl" | "cdn"
const PARTS: { k: Part; label: string; slot: Slot }[] = [
  { k: "svg", label: "Copy SVG", slot: "chart-2" },
  { k: "url", label: "Copy link / màu", slot: "chart-3" },
  { k: "dl", label: "Tải về", slot: "chart-4" },
  { k: "cdn", label: "jsDelivr", slot: "chart-5" },
]
type SortKey = "view" | Part | "use"
const COLS: [SortKey, string][] = [["view", "Xem trang"], ["svg", "Copy SVG"], ["url", "Copy link/màu"], ["dl", "Tải về"], ["cdn", "jsDelivr"], ["use", "Tổng dùng"]]
const STEP = 12

export function TopItems({ data }: { data: Stats }) {
  const [kind, setKind] = useState<"" | Kind>("")
  const [by, setBy] = useState<"use" | "view">("use")
  const [mode, setMode] = useState<"chart" | "table">("chart")
  const [shown, setShown] = useState(STEP)
  const all = useMemo(() => itemRows(data.events, data.cdn), [data])
  const pool = all.filter((r) => !kind || r.meta?.kind === kind)
  const ranked = [...pool].filter((r) => r[by] > 0).sort((a, b) => b[by] - a[by] || b.use - a.use || b.view - a.view)

  return (
    <Card className="mt-3">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="grid gap-1">
            <CardTitle>Logo và icon được dùng nhiều nhất</CardTitle>
            <CardDescription>
              {by === "use" ? "Lượt dùng = copy SVG + copy link hay màu + tải file trên site + lượt tải file đó qua jsDelivr." : "Lượt mở trang chi tiết của logo hoặc icon trên vnlogos.com."}
            </CardDescription>
          </div>
          <ToggleGroup type="single" variant="outline" size="sm" value={mode} onValueChange={(v) => v && setMode(v as "chart" | "table")} aria-label="Cách xem">
            <ToggleGroupItem value="chart" className="px-3">Biểu đồ</ToggleGroupItem>
            <ToggleGroupItem value="table" className="px-3">Bảng</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs value={kind || "all"} onValueChange={(v) => { setKind(v === "all" ? "" : (v as Kind)); setShown(STEP) }}>
            <TabsList className="max-w-full overflow-x-auto">
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              {(Object.keys(KIND_LABEL) as Kind[]).map((k) => <TabsTrigger key={k} value={k}>{KIND_LABEL[k]}</TabsTrigger>)}
            </TabsList>
          </Tabs>
          {mode === "chart" && (
            <ToggleGroup type="single" variant="outline" size="sm" value={by} onValueChange={(v) => { if (v) { setBy(v as "use" | "view"); setShown(STEP) } }} aria-label="Xếp theo">
              <ToggleGroupItem value="use" className="px-3">Theo lượt dùng</ToggleGroupItem>
              <ToggleGroupItem value="view" className="px-3">Theo lượt xem</ToggleGroupItem>
            </ToggleGroup>
          )}
        </div>
      </CardHeader>
      <CardContent className="grid gap-4">
        {failed(data.events) && <p className="text-sm text-destructive">Sự kiện trên site: {data.events.error}</p>}
        {mode === "table" ? <ItemTable rows={pool} /> : !ranked.length ? (
          <p className="py-8 text-center text-sm text-muted-foreground">{by === "use" ? "Chưa có lượt dùng nào trong khoảng này." : "Chưa có lượt xem nào trong khoảng này."}</p>
        ) : (
          <>
            {by === "use" ? <Legend items={PARTS} /> : <Legend items={[{ label: "Lượt xem trang", slot: "chart-1" }]} />}
            <TooltipProvider delayDuration={80}>
              <ol className="grid gap-1">
                {ranked.slice(0, shown).map((r, i) => <BarRow key={r.id} row={r} rank={i + 1} by={by} max={ranked[0][by]} />)}
              </ol>
            </TooltipProvider>
            {ranked.length > shown && (
              <Button variant="ghost" size="sm" className="justify-self-start text-muted-foreground" onClick={() => setShown(shown + STEP * 2)}>
                Hiện thêm ({ranked.length - shown} còn lại)
              </Button>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}

function BarRow({ row, rank, by, max }: { row: ItemRow; rank: number; by: "use" | "view"; max: number }) {
  const total = row[by]
  const parts = by === "use" ? PARTS.filter((p) => row[p.k] > 0).map((p) => ({ ...p, n: row[p.k] })) : [{ k: "view", label: "Lượt xem trang", slot: "chart-1" as Slot, n: row.view }]
  const name = row.meta?.name || row.id
  const aside = by === "use" ? (row.view ? `${fmt(row.view)} lượt xem` : "") : (row.use ? `${fmt(row.use)} lượt dùng` : "")
  return (
    <li className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-center gap-x-3 rounded-md px-1 py-1 sm:py-0.5 hover:bg-muted/60 sm:grid-cols-[1.5rem_minmax(0,14rem)_minmax(0,1fr)] md:grid-cols-[1.5rem_minmax(0,14rem)_minmax(0,1fr)_7.5rem]">
      <span className="text-right text-xs text-muted-foreground tabular-nums">{rank}</span>
      <Item row={row} />
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="col-start-2 flex min-w-0 items-center gap-2 pt-1.5 pb-1 outline-none sm:col-start-auto sm:py-2 focus-visible:ring-2 focus-visible:ring-ring/50 rounded-sm" tabIndex={0} aria-label={`${name}: ${parts.map((p) => `${p.label} ${p.n}`).join(", ")}; tổng ${total}`}>
            <div className="flex h-3.5 shrink-0 gap-[2px] overflow-hidden rounded-r-[4px]" style={{ width: `max(4px, calc((100% - 3.5rem) * ${total / max}))` }}>
              {parts.map((p) => <span key={p.k} className="h-full min-w-[2px]" style={{ flexGrow: p.n, flexBasis: 0, background: `var(--${p.slot})` }} />)}
            </div>
            <span className="shrink-0 text-sm font-semibold tabular-nums">{fmt(total)}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="block min-w-44 py-2">
          <p className="mb-1 font-medium">{name}</p>
          {parts.map((p) => (
            <p key={p.k} className="flex items-center gap-2">
              <span className="size-2 rounded-[2px]" style={{ background: `var(--${p.slot})` }} />
              <span className="opacity-80">{p.label}</span><span className="ml-auto pl-3 tabular-nums">{fmt(p.n)}</span>
            </p>
          ))}
          {parts.length > 1 && <p className="mt-1 flex border-t border-background/20 pt-1 font-medium"><span>Tổng</span><span className="ml-auto tabular-nums">{fmt(total)}</span></p>}
        </TooltipContent>
      </Tooltip>
      <span className="hidden text-right text-xs text-muted-foreground tabular-nums md:block">{aside}</span>
    </li>
  )
}

function ItemTable({ rows: pool }: { rows: ItemRow[] }) {
  const [sort, setSort] = useState<SortKey>("use")
  const rows = [...pool].sort((a, b) => b[sort] - a[sort] || b.use - a.use || b.view - a.view).slice(0, 50)
  if (!rows.length) return <p className="py-8 text-center text-sm text-muted-foreground">Chưa có lượt xem hay lượt dùng nào.</p>
  return (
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
            <TableCell><Item row={r} /></TableCell>
            {(["view", "svg", "url", "dl", "cdn"] as const).map((k) => (
              <TableCell key={k} className="text-right tabular-nums">{r[k] ? fmt(r[k]) : <span className="text-muted-foreground">·</span>}</TableCell>
            ))}
            <TableCell className="text-right font-semibold tabular-nums">{fmt(r.use)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function Item({ row }: { row: ItemRow }) {
  const m = row.meta
  return (
    <a href={itemHref(row.id)} target="_blank" rel="noopener" className="group flex min-w-0 items-center gap-2.5">
      <span className={`grid size-8 shrink-0 place-items-center overflow-hidden rounded-md ring-1 ring-foreground/10 ${m?.line ? "bg-muted" : "bg-white"} ${m?.wordmark ? "p-1" : ""}`} style={m?.bg ? { background: m.bg } : undefined}>
        {m?.line ? <span className="mask-art size-5 text-foreground" style={maskVar(m.line)} /> : m?.img ? <img src={m.img} alt="" loading="lazy" className="size-full object-contain" /> : null}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium group-hover:underline">{m?.name || row.id}</span>
        <span className="block truncate text-xs text-muted-foreground">{m ? [KIND_LABEL[m.kind], m.sub].filter(Boolean).join(" · ") : row.id}</span>
      </span>
    </a>
  )
}
