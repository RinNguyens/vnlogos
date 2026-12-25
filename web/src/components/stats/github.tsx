// The repository's traffic on GitHub, which keeps 14 days: views and clones a day with the people
// behind them, and every page and referrer it lists.
import { useState } from "react"
import { cn } from "@/lib/utils"
import { TRAY } from "@/components/site/page-kit"
import { Bar, compact, Empty, fullDay, Panel, Problem } from "@/components/stats/plots"
import { dayLabel, failed, fmt, type Board, type GhDay, type Row } from "@/lib/stats"

const REPO = "/RinNguyens/vnlogos"
function pageLabel(k: string) {
  const p = k.replace(REPO, "")
  const m = /^\/(issues|pull)\/(\d+)$/.exec(p)
  if (m) return `${m[1] === "pull" ? "PR" : "Issue"} #${m[2]}`
  return ({ "": "Trang repo", "/issues": "Issues", "/pulls": "Pull requests", "/tree/main": "Mã nguồn", "/tree/main/logos": "Thư mục logos", "/releases": "Releases", "/discussions": "Thảo luận" } as Record<string, string>)[p] ?? p
}

export function GitHubTraffic({ data }: { data: Board }) {
  const g = data.github
  if (failed(g)) return <div className={TRAY}><Panel><Problem text={g.error} /></Panel></div>
  if ("note" in g) return <div className={TRAY}><Panel><p className="text-sm text-muted-foreground">{g.note}</p></Panel></div>
  return (
    <div className={cn(TRAY, "grid gap-2 lg:grid-cols-2")}>
      <Traffic title="Lượt xem repo" people="Người xem" rows={g.viewsDaily ?? []} />
      <Traffic title="Lượt clone" people="Máy clone" rows={g.clonesDaily ?? []} />
      <List title="Trang xem nhiều" rows={g.paths} label={pageLabel} />
      <List title="Nguồn dẫn tới repo" rows={g.refs} label={(k) => k} />
    </div>
  )
}

/** Two bars a day on one scale: the count, and the different people inside it. */
function Traffic({ title, people, rows }: { title: string; people: string; rows: GhDay[] }) {
  const [hi, setHi] = useState<number | null>(null)
  const max = Math.max(1, ...rows.map((r) => r.n))
  const at = rows[hi ?? rows.length - 1] as GhDay | undefined
  return (
    <Panel title={title} aside={at && <span className="text-[13px] text-muted-foreground tabular-nums" aria-live="polite">{fullDay(at.d)}: <strong className="text-foreground">{fmt(at.n)}</strong> lượt, <strong className="text-foreground">{fmt(at.people)}</strong> khác nhau</span>}>
      {!rows.length ? <Empty /> : (
        <>
          <ol className="flex h-[210px] gap-1 sm:gap-2" onMouseLeave={() => setHi(null)}>
            {rows.map((r, i) => (
              <li key={r.d} className={cn("flex min-w-0 flex-1 flex-col items-center gap-1.5 transition-opacity", hi != null && hi !== i && "opacity-45")} onMouseEnter={() => setHi(i)} onClick={() => setHi(i)} title={`${fullDay(r.d)}: ${fmt(r.n)} lượt, ${fmt(r.people)} khác nhau`}>
                <span className="flex w-full flex-1 flex-col justify-end">
                  <span className="mb-1 text-center text-[11.5px] leading-4 font-semibold tabular-nums max-sm:hidden">{compact(r.n)}</span>
                  <span className="flex items-end justify-center gap-0.5" style={{ height: `${(r.n / max) * 88}%` }}>
                    <span className="h-full w-1/2 max-w-5 rounded-t-[4px] bg-(--sv-3)" />
                    <span className="w-1/2 max-w-5 rounded-t-[4px] bg-(--sv-1)" style={{ height: `${r.n ? Math.max(2, (r.people / r.n) * 100) : 0}%` }} />
                  </span>
                </span>
                <span className={cn("text-[11.5px] leading-4 whitespace-nowrap text-muted-foreground tabular-nums", i % 2 && "max-xl:invisible", i % 4 && "max-sm:invisible")}>{dayLabel(r.d)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex gap-5 text-[13px] text-muted-foreground">
            <span className="flex items-center gap-2"><span className="size-2.5 rounded-[3px] bg-(--sv-3)" />{title}</span>
            <span className="flex items-center gap-2"><span className="size-2.5 rounded-[3px] bg-(--sv-1)" />{people}</span>
          </p>
        </>
      )}
    </Panel>
  )
}

function List({ title, rows, label }: { title: string; rows: Row[]; label: (k: string) => string }) {
  return (
    <Panel title={title} aside={<span className="text-[13px] text-muted-foreground">14 ngày</span>}>
      {!rows.length ? <Empty /> : (
        <ol>
          {rows.map((r) => (
            <li key={r.k} className="grid grid-cols-1 gap-1.5 py-[6px]">
              <span className="flex items-baseline gap-3 text-[14px] leading-5"><span className="min-w-0 [overflow-wrap:anywhere] flex-1 font-semibold" title={r.k}>{label(r.k)}</span><span className="tabular-nums">{fmt(r.n)}</span></span>
              <Bar share={r.n / rows[0].n} />
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}
