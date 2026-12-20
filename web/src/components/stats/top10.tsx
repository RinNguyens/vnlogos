// Fig. 03 of the stats page: the ten logos jsDelivr served most in a set (Logo Việt, Ngân hàng,
// Thương hiệu, Công nghệ, Món ăn), each bar split by format: colour SVG, PNG, one-colour SVG.
// Counted from the files jsDelivr lists for the most used versions (the first 100 of each), so
// a logo's numbers are its files' numbers, not every call of the package. A table behind "Bảng".
import { useState } from "react"
import { techById, techUrl } from "@/lib/tech"
import { fmt, metaOf, type Row } from "@/lib/stats"

type Kind = "brand" | "bank" | "dish" | "tech"
export type LogoUse = { id: string; kind: Kind; name: string; img?: string; svg: number; png: number; mono: number; t: number }
const FOLDER: Record<string, Kind> = { brands: "brand", banks: "bank", dishes: "dish", tech: "tech" }
const KIND_VI: Record<Kind, string> = { brand: "thương hiệu", bank: "ngân hàng", dish: "món ăn", tech: "công nghệ" }

/** jsDelivr's top files, added up per logo and format. Files of other folders (icons, code, data) are left out. */
export function logoUses(files: Row[]): LogoUse[] {
  const m = new Map<string, LogoUse>()
  for (const f of files) {
    const x = /^\/logos\/(brands|banks|dishes|tech)\/([a-z0-9-]+?)(?:-(mono|color|white|black|dark|wordmark|seal))?\.(svg|png|webp)$/.exec(f.k)
    if (!x) continue
    const kind = FOLDER[x[1]], id = x[2]
    const key = `${kind}:${id}`
    let row = m.get(key)
    if (!row) {
      if (kind === "tech") {
        const t = techById.get(id)
        if (!t) continue
        row = { id, kind, name: t.name, img: techUrl(t), svg: 0, png: 0, mono: 0, t: 0 }
      } else {
        const meta = metaOf(id)
        if (!meta) continue
        row = { id, kind, name: meta.name, img: meta.img, svg: 0, png: 0, mono: 0, t: 0 }
      }
      m.set(key, row)
    }
    const fmtKey = x[4] !== "svg" ? "png" : x[3] === "mono" ? "mono" : "svg"
    row[fmtKey] += f.n
    row.t += f.n
  }
  return [...m.values()].sort((a, b) => b.t - a.t)
}

const SETS: [string, string, string, (r: LogoUse) => boolean][] = [
  ["vn", "Logo Việt", "logo Việt", (r) => r.kind !== "tech"],
  ["bank", "Ngân hàng", "ngân hàng", (r) => r.kind === "bank"],
  ["brand", "Thương hiệu", "thương hiệu", (r) => r.kind === "brand"],
  ["tech", "Công nghệ", "logo công nghệ", (r) => r.kind === "tech"],
  ["dish", "Món ăn", "món ăn", (r) => r.kind === "dish"],
]
const PARTS = [["svg", "SVG màu", "var(--sv-red)"], ["png", "PNG", "var(--sv-gold)"], ["mono", "SVG một màu", "var(--sv-brown)"]] as const
type Sort = "svg" | "png" | "mono" | "t"
const pct1 = (a: number, b: number) => (b ? `${(Math.round((a / b) * 1000) / 10).toLocaleString("vi-VN", { minimumFractionDigits: 1 })}%` : "–")

export function Top10({ files, window }: { files: Row[]; window: string }) {
  const all = logoUses(files)
  const sets = SETS.filter(([, , , f]) => all.some(f))
  const [set, setSet] = useState(sets[0]?.[0] ?? "vn")
  const [view, setView] = useState<"chart" | "table">("chart")
  const [hov, setHov] = useState<string | null>(null)
  const [sort, setSort] = useState<{ k: Sort; desc: boolean }>({ k: "t", desc: true })
  const cur = sets.find((s) => s[0] === set) ?? sets.at(0)
  const rows = cur ? all.filter(cur[3]).slice(0, 10) : []
  const total = rows.reduce((s, r) => s + r.t, 0)
  const top = rows[0]?.t || 1
  const parts = (r: LogoUse) => [r.svg && `SVG ${fmt(r.svg)}`, r.png && `PNG ${fmt(r.png)}`, r.mono && `mono ${fmt(r.mono)}`].filter(Boolean).join(" · ")
  const table = [...rows].sort((a, b) => (sort.desc ? 1 : -1) * (b[sort.k] - a[sort.k]))
  const COLS: [Sort | "share", string][] = [["svg", "SVG màu"], ["png", "PNG"], ["mono", "Một màu"], ["t", "Tổng"], ["share", "Tỉ lệ"]]
  return (
    <section id="top-10" className="grid scroll-mt-28 gap-5 border-b py-7 sv-rule sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <p className="sv-fig">Fig. 03 · BarChart xếp chồng</p>
          <h2 className="text-2xl font-bold tracking-[-0.035em] sm:text-[30px]">Top 10 {cur?.[2] ?? "logo"}</h2>
          <p className="text-[13px] sm:text-sm" style={{ color: "var(--sv-ink-3)" }}>Lượt tải file qua jsDelivr {window}, tách theo định dạng. <span className="hidden sm:inline">Rê chuột lên một dòng để xem chi tiết.</span></p>
        </div>
        <div className="flex max-w-full flex-wrap gap-2">
          <div className="sv-seg" role="group" aria-label="Chọn nhóm">
            {sets.map(([k, l]) => <button key={k} type="button" aria-pressed={k === set} onClick={() => { setSet(k); setHov(null) }}>{l}</button>)}
          </div>
          <div className="sv-seg hidden sm:inline-flex" role="group" aria-label="Cách xem">
            {([["chart", "Biểu đồ"], ["table", "Bảng"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={k === view} onClick={() => setView(k)}>{l}</button>)}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4.5 gap-y-1 text-[13px]" style={{ color: "var(--sv-ink-2)" }}>
        {PARTS.map(([, l, c]) => <span key={l} className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px]" style={{ background: c }} />{l}</span>)}
        <span className="sv-mono w-full sm:ml-auto sm:w-auto" style={{ color: "var(--sv-ink-3)" }}>Tổng top 10: {fmt(total)} lượt</span>
      </div>
      {!rows.length ? <p className="py-6 text-center text-sm text-muted-foreground">jsDelivr chưa trả file logo nào trong khoảng này.</p> : view === "chart" ? (
        <ol key={set} className="grid gap-x-8 gap-y-1 lg:grid-cols-2" onMouseLeave={() => setHov(null)}>
          {rows.map((r, i) => (
            <li key={r.id} onMouseEnter={() => setHov(r.id)} className="grid grid-cols-[22px_40px_minmax(0,1fr)_56px] items-center gap-3 rounded-xl px-1.5 py-2 transition-colors sm:grid-cols-[26px_44px_minmax(0,1fr)_64px] sm:gap-3.5 sm:px-2.5"
              style={{ background: hov === r.id ? "var(--sv-surface)" : "transparent" }}>
              <span className="sv-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="grid size-10 place-items-center overflow-hidden rounded-[11px] border sv-rule sm:size-11" style={{ background: "#fff" }}>
                {r.img ? <img src={r.img} alt="" loading="lazy" className="size-8 object-contain sm:size-[34px]" /> : <span className="text-xs font-bold">{r.name.slice(0, 2)}</span>}
              </span>
              <div className="grid min-w-0 gap-1.5">
                <span className="flex min-w-0 items-baseline gap-2 text-sm font-medium"><span className="truncate">{r.name}</span><span className="sv-mono shrink-0 text-[10.5px] text-muted-foreground">{hov === r.id ? parts(r) : set === "vn" ? KIND_VI[r.kind] : ""}</span></span>
                <span className="flex h-2.5 overflow-hidden rounded-full" style={{ background: "var(--sv-sunk)" }}>
                  <span className="sv-grow flex h-full" style={{ width: `${(r.t / top) * 100}%`, animationDelay: `${i * 44}ms` }}>
                    {PARTS.map(([k, , c]) => r[k] ? <span key={k} className="h-full" style={{ width: `${(r[k] / r.t) * 100}%`, background: c }} /> : null)}
                  </span>
                </span>
              </div>
              <span className="grid justify-items-end gap-0.5"><span className="sv-mono text-sm font-medium">{fmt(r.t)}</span><span className="sv-mono text-[10.5px] text-muted-foreground">{pct1(r.t, total)}</span></span>
            </li>
          ))}
        </ol>
      ) : (
        <div className="overflow-x-auto rounded-2xl border sv-rule" style={{ background: "var(--sv-surface)" }}>
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr style={{ background: "var(--sv-sunk)" }}>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium" style={{ color: "var(--sv-ink-3)" }}>Hạng</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium" style={{ color: "var(--sv-ink-3)" }}>Logo</th>
                {COLS.map(([k, l]) => {
                  const key: Sort = k === "share" ? "t" : k
                  const on = sort.k === key && k !== "share"
                  return (
                    <th key={k} scope="col" aria-sort={on ? (sort.desc ? "descending" : "ascending") : "none"} className="px-2.5 py-1.5 text-right">
                      <button type="button" onClick={() => setSort({ k: key, desc: sort.k === key ? !sort.desc : true })} className="h-8 rounded-[7px] px-2 text-xs font-medium" style={{ background: on ? "var(--sv-soft)" : "transparent", color: "var(--sv-ink-2)" }}>
                        {l} {on ? (sort.desc ? "↓" : "↑") : ""}
                      </button>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {table.map((r) => (
                <tr key={r.id} className="border-t sv-rule">
                  <td className="sv-mono px-4 py-2.5 text-xs text-muted-foreground">{String(rows.indexOf(r) + 1).padStart(2, "0")}</td>
                  <td className="px-4 py-2.5"><span className="flex items-center gap-2.5">{r.img && <img src={r.img} alt="" loading="lazy" className="size-7 object-contain" />}<span className="font-medium">{r.name}</span><span className="sv-mono text-[11px] text-muted-foreground">{r.id}</span></span></td>
                  {(["svg", "png", "mono"] as const).map((k) => <td key={k} className="sv-mono px-4.5 py-2.5 text-right">{r[k] ? fmt(r[k]) : "·"}</td>)}
                  <td className="sv-mono px-4.5 py-2.5 text-right font-semibold">{fmt(r.t)}</td>
                  <td className="sv-mono px-4.5 py-2.5 text-right" style={{ color: "var(--sv-ink-3)" }}>{pct1(r.t, total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
