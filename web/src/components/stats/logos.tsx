// Which logos are used: every logo jsDelivr lists, split by format, then the versions being fetched,
// the kinds of logo and the calendar of downloads. Counted from the files jsDelivr lists for the most
// used versions (the first 100 of each), so a logo's numbers are its files' numbers, not every call.
import { cn } from "@/lib/utils"
import { TRAY } from "@/components/site/page-kit"
import { Bar, Empty, Heat, Panel, pct, Problem, sum } from "@/components/stats/plots"
import { type Model, semver } from "@/components/stats/numbers"
import { techById, techUrl } from "@/lib/tech"
import { dayLabel, failed, fmt, metaOf, type Board, type Cdn, type Row } from "@/lib/stats"

type Kind = "brand" | "bank" | "dish" | "tech"
export type LogoUse = { id: string; kind: Kind; name: string; img?: string; svg: number; png: number; mono: number; t: number }
const FOLDER: Record<string, Kind> = { brands: "brand", banks: "bank", dishes: "dish", tech: "tech" }

/** jsDelivr's top files, added up per logo and format. Files of other folders (icons, code, data) are left out. */
export function logoUses(files: Row[]): LogoUse[] {
  const m = new Map<string, LogoUse>()
  for (const f of files) {
    const x = /^\/logos\/(brands|banks|dishes|tech)\/([a-z0-9-]+?)(?:-(mono|color|white|black|dark|wordmark|seal))?\.(svg|png|webp)$/.exec(f.k)
    if (!x) continue
    const kind = FOLDER[x[1]], id = x[2], key = `${kind}:${id}`
    let row = m.get(key)
    if (!row) {
      const tech = kind === "tech" ? techById.get(id) : undefined
      const meta = kind === "tech" ? tech && { name: tech.name, img: techUrl(tech) } : metaOf(id)
      if (!meta) continue
      row = { id, kind, name: meta.name, img: meta.img, svg: 0, png: 0, mono: 0, t: 0 }
      m.set(key, row)
    }
    row[x[4] !== "svg" ? "png" : x[3] === "mono" ? "mono" : "svg"] += f.n
    row.t += f.n
  }
  return [...m.values()].sort((a, b) => b.t - a.t)
}

const PARTS = [["svg", "SVG màu", "var(--sv-1)"], ["png", "PNG", "var(--sv-2)"], ["mono", "SVG một màu", "var(--sv-3)"]] as const
export const cdnWindow = (cdn: Cdn) => `${({ day: "1 ngày", week: "7 ngày", month: "30 ngày", quarter: "90 ngày", year: "365 ngày" } as Record<string, string>)[cdn.period ?? "month"] ?? "30 ngày"}${cdn.through ? ` tới ${dayLabel(cdn.through)}` : ""}`

function Uses({ title, rows, note }: { title: string; rows: LogoUse[]; note: string }) {
  const max = rows[0]?.t || 1, total = sum(rows.map((r) => r.t))
  return (
    <Panel title={title} note={note} aside={<span className="text-[13px] text-muted-foreground tabular-nums">{fmt(total)} lượt</span>}>
      {!rows.length ? <Empty>jsDelivr chưa trả file nào.</Empty> : (
        <ol className="sv-cols sm:columns-2 lg:columns-3 2xl:columns-4">
          {rows.map((r, i) => (
            <li key={r.id} className="flex items-center gap-3 py-[7px]" title={PARTS.filter(([k]) => r[k]).map(([k, l]) => `${l}: ${fmt(r[k])}`).join(", ")}>
              <span className="w-6 flex-none text-right text-[12.5px] text-muted-foreground tabular-nums">{i + 1}</span>
              <span className="grid size-9 flex-none place-items-center overflow-hidden rounded-[11px] bg-white shadow-[0_0_0_1px_var(--border)]">
                {r.img ? <img src={r.img} alt="" loading="lazy" className="size-7 object-contain" /> : <span className="text-xs font-bold text-[#171717]">{r.name.slice(0, 2)}</span>}
              </span>
              <span className="grid min-w-0 flex-1 grid-cols-1 gap-1.5">
                <span className="flex items-baseline gap-2 text-[14px] leading-[18px]"><span className="min-w-0 [overflow-wrap:anywhere] flex-1 font-semibold">{r.name}</span><span className="tabular-nums">{fmt(r.t)}</span></span>
                <span className="block h-1.5 overflow-hidden rounded-full bg-well">
                  <span className="sv-bar flex h-full gap-px" style={{ width: `${Math.max(1.5, (r.t / max) * 100)}%` }}>
                    {PARTS.map(([k, , c]) => (r[k] ? <span key={k} className="h-full" style={{ width: `${(r[k] / r.t) * 100}%`, background: c }} /> : null))}
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}

const KIND: Record<string, string> = { tech: "Công nghệ", brands: "Thương hiệu", banks: "Ngân hàng", dishes: "Món ăn", lines: "Icon nét", seals: "Con dấu", wordmarks: "Chữ logo" }

export function Logos({ data, m }: { data: Board; m: Model }) {
  const cdn = data.cdn
  if (failed(cdn)) return <div className={TRAY}><Panel><Problem text={cdn.error} /></Panel></div>
  const uses = logoUses(cdn.files), when = cdnWindow(cdn)
  const files = cdn.files.filter((f) => /^\/logos\/[a-z]+\//.test(f.k))
  const total = sum(files.map((f) => f.n))
  const tally = (name: (k: string) => string) => {
    const t = new Map<string, number>()
    for (const f of files) t.set(name(f.k), (t.get(name(f.k)) || 0) + f.n)
    return [...t].sort((a, b) => b[1] - a[1])
  }
  const kinds = tally((k) => KIND[k.split("/")[2]] ?? "Loại khác")
  const formats = tally((k) => (!k.endsWith(".svg") ? "PNG" : /-mono\.svg$/.test(k) ? "SVG một màu" : "SVG màu"))
  const versions = cdn.versions, all = sum(versions.map((v) => v.n)), top = versions[0]?.n || 1
  const latest = [...versions].sort((x, y) => semver(y.k, x.k)).at(0)
  return (
    <div className={cn(TRAY, "grid gap-2")}>
      <Uses title="Ngân hàng, thương hiệu, món ăn" rows={uses.filter((u) => u.kind !== "tech")} note={`Mọi logo có trong danh sách của jsDelivr, ${when}.`} />
      <Uses title="Logo công nghệ" rows={uses.filter((u) => u.kind === "tech")} note={`Mọi logo công nghệ có trong danh sách của jsDelivr, ${when}.`} />
      <p className="flex flex-wrap gap-x-5 gap-y-1 px-4 py-1.5 text-[13px] text-muted-foreground">
        <span>Thanh chia theo định dạng:</span>
        {PARTS.map(([, l, c]) => <span key={l} className="flex items-center gap-2"><span className="size-2.5 rounded-[3px] shadow-[0_0_0_1px_var(--card)]" style={{ background: c }} />{l}</span>)}
      </p>
      <div className="grid gap-2 lg:grid-cols-2 xl:grid-cols-3">
        <Panel title="Phiên bản đang được tải" note={`${fmt(all)} lượt tải CDN chia theo bản npm, ${when}.`}>
          {!versions.length ? <Empty /> : (
            <table className="w-full text-[14px] tabular-nums">
              <thead><tr className="text-[12.5px] text-muted-foreground"><th scope="col" className="pb-2 text-left font-medium">Bản</th><th scope="col" className="pb-2 text-left font-medium">Phát hành</th><th aria-hidden className="w-2/5 max-sm:hidden" /><th scope="col" className="pb-2 pl-3 text-right font-medium">Lượt</th><th scope="col" className="w-16 pb-2 text-right font-medium">Tỉ lệ</th></tr></thead>
              <tbody>
                {versions.map((v) => (
                  <tr key={v.k}>
                    <td className="py-[5px] pr-3 font-semibold">{v.k}</td>
                    <td className="py-[5px] pr-3 text-muted-foreground">{m.released[v.k] ? dayLabel(m.released[v.k]) : ""}</td>
                    <td aria-hidden className="py-[5px] max-sm:hidden"><Bar share={v.n / top} /></td>
                    <td className="py-[5px] pl-3 text-right">{fmt(v.n)}</td>
                    <td className="py-[5px] text-right text-muted-foreground">{pct(v.n, all)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {latest && versions[0].k !== latest.k && <p className="mt-4 text-[13px] leading-[19px] text-pretty text-muted-foreground">Link ghim phiên bản (vnlogos@{versions[0].k}) không tự lên bản mới. Dùng vnlogos@{latest.k.split(".")[0]} thì người dùng nhận được bản vá logo.</p>}
        </Panel>
        <Panel title="Loại logo và định dạng" note={`${fmt(total)} lượt tải của các file đứng đầu mỗi phiên bản.`}>
          {!total ? <Empty /> : (
            <div className="grid gap-7">
              {[kinds, formats].map((rows, i) => (
                <ul key={i} className="grid gap-3">
                  {rows.map(([l, n]) => (
                    <li key={l} className="grid gap-1.5">
                      <span className="flex items-baseline gap-3 text-[14px] leading-5 tabular-nums"><span className="flex-1 font-semibold">{l}</span>{fmt(n)}<span className="w-14 text-right text-muted-foreground">{pct(n, total)}</span></span>
                      <Bar share={n / total} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          )}
        </Panel>
        <Panel title="Lịch tải CDN" note="Mỗi ô một ngày, màu càng mạnh càng nhiều lượt (thang log). Ngày phát hành ghi số phiên bản." className="lg:col-span-2 xl:col-span-1">
          <Heat data={m.measures.cdn.days} marks={m.releases} />
        </Panel>
      </div>
    </div>
  )
}
