// The stats page's last four figures, from the "vnlogos v2" board: where the page views come from
// (Fig. 10, a choropleth and every country with its flag, in a list that scrolls), the most viewed pages
// (Fig. 11), the referrers grouped by kind (Fig. 12) and the repository's GitHub traffic (Fig. 13).
// Page views, referrers and countries are the site's own events (/stats/api); GitHub keeps 14 days.
import { useEffect, useMemo, useState, type ReactNode } from "react"
import { flagOf } from "@/components/stats/flags"
import { MAP_H, MAP_W, SEA, worldMap } from "@/components/stats/world"
import { compact, fullDay } from "@/components/stats/v2"
import { dayLabel, failed, fmt, LAUNCH, type GhDay, type Lists, type Row, type Stats } from "@/lib/stats"

const pct1 = (a: number, b: number) => (b ? `${(Math.round((a / b) * 1000) / 10).toLocaleString("vi-VN", { minimumFractionDigits: 1 })}%` : "–")
const SHORT: Record<string, string> = { HK: "Hồng Kông", MO: "Ma Cao" }
let region: Intl.DisplayNames | null = null
export function cname(k: string) {
  if (SHORT[k]) return SHORT[k]
  try { region ||= new Intl.DisplayNames(["vi"], { type: "region" }) } catch { /* old browser */ }
  return (k && k !== "?" && region?.of(k)) || "Không rõ"
}

/** A real ISO country: Cloudflare marks unknown as XX and Tor as T1, and an empty country is "?". */
const known = (k: string) => /^[A-Z]{2}$/.test(k) && k !== "XX" && k !== "T1"
/** Countries by views, most first (ties by name); every unknown origin merged into one "?" row at the end. */
export function orderCountries(rows: Row[]): Row[] {
  const m = new Map<string, number>()
  for (const r of rows) { const k = known(r.k) ? r.k : "?"; m.set(k, (m.get(k) || 0) + r.n) }
  const out = [...m].filter(([k]) => k !== "?").map(([k, n]) => ({ k, n })).sort((a, b) => b.n - a.n || cname(a.k).localeCompare(cname(b.k), "vi"))
  return m.has("?") ? [...out, { k: "?", n: m.get("?") ?? 0 }] : out
}

/** A count on a log scale from 1 to the largest, as the map's ramp: pale, coral, vermilion, oxblood. */
function heat(n: number, max: number) {
  const t = Math.max(0, Math.min(1, Math.log(Math.max(1, n)) / Math.log(Math.max(2, max))))
  if (t < 0.45) return `color-mix(in srgb, var(--sv-map-mid) ${Math.round((t / 0.45) * 100)}%, var(--sv-map-lo))`
  if (t < 0.8) return `color-mix(in srgb, var(--sv-red) ${Math.round(((t - 0.45) / 0.35) * 100)}%, var(--sv-map-mid))`
  return `color-mix(in srgb, var(--sv-heat-hi) ${Math.round(((t - 0.8) / 0.2) * 100)}%, var(--sv-red))`
}

function Flag({ code, size = 22 }: { code: string; size?: number }) {
  const src = flagOf(code)
  const h = Math.round((size * 3) / 4)
  if (!src) return <span className="shrink-0 rounded-[3px]" style={{ width: size, height: h, background: "var(--sv-soft)" }} aria-hidden />
  return <img src={src} alt="" width={size} height={h} loading="lazy" className="shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_rgb(23_20_15/.12)]" style={{ width: size, height: h }} />
}

/** True from Tailwind's md breakpoint up. */
function useWide() {
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const q = window.matchMedia("(min-width: 768px)")
    const on = () => setWide(q.matches)
    on()
    q.addEventListener("change", on)
    return () => q.removeEventListener("change", on)
  }, [])
  return wide
}

function Seg<T extends string>({ value, options, onChange, label, className = "" }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string; className?: string }) {
  return (
    <div className={`sv-seg ${className}`} role="group" aria-label={label}>
      {options.map(([k, l]) => <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)}>{l}</button>)}
    </div>
  )
}

const Head = ({ fig, title, desc, big, children }: { fig: string; title: string; desc: ReactNode; big?: boolean; children?: ReactNode }) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <div className="grid max-w-[760px] gap-2">
      <p className="sv-fig">{fig}</p>
      <h2 className={big ? "text-[26px] leading-[1.1] font-bold tracking-[-0.04em] sm:text-[38px]" : "text-2xl font-bold tracking-[-0.035em] sm:text-[30px]"}>{title}</h2>
      <p className="text-[13px] leading-relaxed sm:text-[15px]" style={{ color: "var(--sv-ink-3)" }}>{desc}</p>
    </div>
    {children}
  </div>
)

const Problem = ({ text }: { text: string }) => <p className="rounded-xl p-4 text-sm" style={{ background: "var(--sv-down-bg)", color: "var(--sv-down)" }}>{text}</p>

// ---------------------------------------------------------------- Fig. 10–12
export function Geo({ data }: { data: Stats }) {
  const ev = data.events
  const [gp, setGp] = useState<"7" | "all">("all")
  if (failed(ev)) return (
    <section id="nguon" className="scroll-mt-28 border-b py-10 sv-rule">
      <Head fig="Fig. 10 · Choropleth + BarList" title="Người dùng vnlogos đến từ đâu" desc="Lượt xem trang theo quốc gia, trang và nguồn dẫn tới." big />
      <div className="mt-6"><Problem text={ev.error} /></div>
    </section>
  )
  const G: Lists = gp === "7" && ev.week ? ev.week : ev
  const views = G.views ?? G.countries.reduce((s, r) => s + r.n, 0)
  const range = gp === "7" ? `7 ngày tới ${fullDay(new Date().toISOString().slice(0, 10))}` : `${fullDay((ev.from ?? LAUNCH).slice(0, 10))} – ${fullDay(new Date().toISOString().slice(0, 10))}, từ ngày ra mắt`
  return (
    <section id="nguon" className="grid scroll-mt-28 gap-7 border-b pt-10 pb-10 sv-rule sm:pt-12">
      <Head fig="Fig. 10 · Choropleth + BarList" title="Người dùng vnlogos đến từ đâu" big
        desc={<>Lượt xem trang trên vnlogos.com theo quốc gia, trang và nguồn dẫn tới, {range}. <span className="hidden sm:inline">Rê chuột lên một nước hay một dòng để xem số.</span><span className="sm:hidden">Chạm một nước hay một dòng để xem số.</span></>}>
        <Seg value={gp} onChange={setGp} label="Khoảng ngày của phần này" options={[["7", "7 ngày"], ["all", "Từ ra mắt"]]} />
      </Head>
      {G.countries.length ? <Countries key={gp} rows={orderCountries(G.countries)} views={views} /> : <p className="text-sm text-muted-foreground">Chưa có lượt xem nào trong khoảng này.</p>}
      <div className="grid gap-6 lg:grid-cols-2">
        <Pages key={`p${gp}`} rows={G.pages} views={views} range={range} />
        <Refs key={`r${gp}`} rows={G.refs} views={views} />
      </div>
    </section>
  )
}

function Countries({ rows, views }: { rows: Row[]; views: number }) {
  const map = useMemo(worldMap, [])
  const [hi, setHi] = useState<string | null>(null)
  const [zoom, setZoom] = useState<"world" | "sea">("world")
  const by = new Map(rows.map((r, i) => [r.k, { n: r.n, rank: i + 1 }]))
  const max = rows[0]?.n || 1
  const pick = hi && by.has(hi) ? hi : rows[0].k
  const at = map.at(pick)
  const cur = by.get(pick)!
  const abroad = rows.slice(1).reduce((s, r) => s + r.n, 0)
  const second = rows.at(1)
  const vn = by.get("VN")
  // The zoom is a phone control (md:hidden): from md up the inset shows Southeast Asia, so the map stays whole.
  const wide = useWide()
  const sea = zoom === "sea" && !wide
  const set = (k: string) => () => { if (by.has(k)) setHi(k) }
  const chips: { code?: string; big: string; text: string; red?: boolean }[] = [
    vn ? { code: "VN", big: pct1(vn.n, views), text: "lượt xem từ Việt Nam", red: true } : { code: rows[0].k, big: pct1(rows[0].n, views), text: `lượt xem từ ${cname(rows[0].k)}`, red: true },
    { big: fmt(rows[0].k === "VN" ? abroad : views - (vn?.n ?? 0)), text: `lượt xem từ ${rows.filter((r) => known(r.k)).length - 1} nước khác` },
    ...(second ? [{ code: second.k, big: cname(second.k), text: `đứng thứ hai, ${fmt(second.n)} lượt (${pct1(second.n, views)})` }] : []),
  ]
  const paths = (inset: boolean) => map.countries.map((c, i) => {
    const has = c.a2 && by.has(c.a2)
    const on = c.a2 === pick
    return (
      <path key={i} d={c.d} onMouseEnter={has && !inset ? set(c.a2!) : undefined} onClick={has ? set(c.a2!) : undefined}
        style={{ fill: has ? heat(by.get(c.a2!)!.n, max) : "var(--sv-map-none)", stroke: on ? "var(--sv-ink)" : "var(--sv-surface)", strokeWidth: on ? 1.3 : 0.5, cursor: has ? "pointer" : "default", transition: "fill .45s cubic-bezier(.85,0,.15,1)" }}
        vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    )
  })
  const dots = (scale: number) => map.dots.filter((d) => by.has(d.a2)).map((d) => (
    <circle key={d.a2} cx={d.x} cy={d.y} r={(5 + Math.sqrt(by.get(d.a2)!.n / max) * 10) / scale} onMouseEnter={set(d.a2)} onClick={set(d.a2)}
      style={{ fill: heat(by.get(d.a2)!.n, max), stroke: d.a2 === pick ? "var(--sv-ink)" : "var(--sv-surface)", cursor: "pointer" }} strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
  ))
  const S = 2.2, IW = 214, IH = 156, IX = 14, IY = MAP_H - IH - 18
  const tipLeft = at ? (at.x / MAP_W) * 100 : 50, tipTop = at ? (at.y / MAP_H) * 100 : 50
  return (
    <div id="ban-do" className="grid scroll-mt-28 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="grid min-w-0 gap-3.5">
        <div className="sv-snap -mx-4 flex gap-2.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {chips.map((c, i) => (
            <span key={i} className="sv-in flex w-[64%] shrink-0 flex-col gap-1 rounded-[14px] border px-3.5 py-2.5 sv-rule sm:w-auto sm:flex-row sm:items-baseline sm:gap-2 sm:rounded-xl" style={{ background: "var(--sv-surface)", animationDelay: `${i * 70}ms` }}>
              <span className="flex items-center gap-2">
                {c.code && <span className="self-center"><Flag code={c.code} size={20} /></span>}
                <strong className="text-[22px] tracking-[-0.03em] sm:text-xl" style={{ color: c.red ? "var(--sv-red-text)" : "var(--sv-ink)" }}>{c.big}</strong>
              </span>
              <span className="text-[12.5px] leading-snug sm:text-[13px]" style={{ color: "var(--sv-ink-3)" }}>{c.text}</span>
            </span>
          ))}
        </div>
        <Seg value={zoom} onChange={setZoom} label="Vùng bản đồ" className="w-full md:hidden [&>button]:flex-1" options={[["world", "Thế giới"], ["sea", "Đông Nam Á"]]} />
        <div className="relative overflow-hidden rounded-[18px] border px-1.5 pt-2.5 pb-1.5 sv-rule sm:px-3.5 sm:pt-4.5 sm:pb-3" style={{ background: "var(--sv-surface)" }} onMouseLeave={() => setHi(null)}>
          <svg viewBox={sea ? `${SEA.x} ${SEA.y} ${SEA.w} ${SEA.h}` : `0 0 ${MAP_W} ${MAP_H}`} className="block h-auto w-full" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }} role="img" aria-label={`Bản đồ lượt xem trang theo quốc gia; ${cname(rows[0].k)} nhiều nhất với ${fmt(rows[0].n)} lượt`}>
            <defs>
              <pattern id="sv-geo-grid" width={24} height={24} patternUnits="userSpaceOnUse"><circle cx={1} cy={1} r={0.9} fill="var(--sv-line)" /></pattern>
              <clipPath id="sv-sea-clip"><rect x={IX} y={IY} width={IW} height={IH} rx={12} /></clipPath>
            </defs>
            {!sea && <rect width={MAP_W} height={MAP_H} fill="url(#sv-geo-grid)" />}
            <g key={sea ? "sea" : "world"} className="sv-in">{paths(false)}</g>
            {dots(sea ? 4.5 : 1)}
            {/* Southeast Asia, enlarged, in the bottom-left corner (wide screens only). */}
            {!sea && (
              <g className="hidden md:inline">
                <rect x={IX} y={IY} width={IW} height={IH} rx={12} fill="var(--sv-surface)" stroke="var(--sv-line)" />
                <g clipPath="url(#sv-sea-clip)">
                  <g transform={`translate(${IX + IW / 2 - (SEA.x + SEA.w / 2) * S} ${IY + IH / 2 + 6 - (SEA.y + SEA.h / 2) * S}) scale(${S})`}>{paths(true)}{dots(S)}</g>
                </g>
                <text x={IX + 10} y={IY + 16} fontSize={10} fill="var(--sv-ink-4)" className="sv-mono">ĐÔNG NAM Á · ×2,2</text>
              </g>
            )}
            {at && (
              <g style={{ pointerEvents: "none" }}>
                <circle cx={at.x} cy={at.y} r={sea ? 1 : 4} fill="none" stroke="var(--sv-ink)" strokeWidth={1.6} vectorEffect="non-scaling-stroke" className="sv-pulse" />
                <circle cx={at.x} cy={at.y} r={sea ? 0.8 : 3.2} fill="var(--sv-ink)" stroke="var(--sv-surface)" strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
              </g>
            )}
          </svg>
          {at && !sea && (
            <div className="pointer-events-none absolute hidden rounded-xl px-3 py-2.5 whitespace-nowrap shadow-[0_12px_28px_-14px_rgb(0_0_0/.55)] transition-[left,top] duration-300 md:block"
              style={{ left: `${tipLeft}%`, top: `${tipTop}%`, transform: `translate(${at.x > 760 ? "-88%" : at.x < 180 ? "-12%" : "-50%"}, calc(-100% - 14px))`, background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }}>
              <div className="sv-mono text-[10.5px] opacity-70">#{cur.rank} · {pick}</div>
              <div className="flex items-center gap-2 text-[15px] font-semibold"><Flag code={pick} size={24} />{cname(pick)}</div>
              <div className="text-[13px] opacity-90"><strong>{fmt(cur.n)}</strong> lượt xem · {pct1(cur.n, views)} lượt xem</div>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1.5 pt-3 text-xs" style={{ color: "var(--sv-ink-3)" }}>
            <span className="flex flex-1 items-center gap-2.5 sm:flex-none"><span className="sv-mono">1</span><span className="h-2 flex-1 rounded-full sm:w-44 sm:flex-none" style={{ background: "linear-gradient(90deg, var(--sv-map-lo), var(--sv-map-mid) 45%, var(--sv-red) 80%, var(--sv-heat-hi))" }} /><span className="sv-mono">{fmt(max)}</span><span>lượt xem, thang log</span></span>
            <span className="hidden items-center gap-2 sm:flex"><span className="size-3 rounded-[3px]" style={{ background: "var(--sv-map-none)" }} />chưa có lượt xem</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-3 md:hidden" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }} aria-live="polite">
          <Flag code={pick} size={28} />
          <span className="grid min-w-0 flex-1"><span className="truncate text-[15px] font-semibold">{cname(pick)}</span><span className="sv-mono text-[10.5px] opacity-70">hạng {cur.rank} · {pick}</span></span>
          <span className="grid justify-items-end"><strong className="text-[17px]">{fmt(cur.n)}</strong><span className="sv-mono text-[10.5px]" style={{ color: "var(--sv-gold)" }}>{pct1(cur.n, views)} lượt xem</span></span>
        </div>
      </div>
      <div className="sv-card grid gap-1 p-2 sm:p-4.5">
        <div className="flex items-baseline justify-between px-1.5 pt-1.5 pb-2.5 sm:pt-0"><strong className="text-[15px]">{rows.filter((r) => known(r.k)).length} quốc gia</strong><span className="sv-mono text-[11px] text-muted-foreground">lượt xem · tỉ lệ</span></div>
        {/* Every country; the list scrolls inside the card, the 10 first in view. */}
        <div className="sv-scroll -mr-1 grid max-h-[400px] content-start gap-1 overflow-y-auto overscroll-contain pr-1 sm:max-h-[456px]" tabIndex={0} aria-label="Lượt xem theo quốc gia">
        {rows.map((r, i) => (
          <button key={r.k} type="button" onMouseEnter={set(r.k)} onClick={set(r.k)}
            className="grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-x-2.5 gap-y-1 rounded-[10px] px-2 py-2.5 text-left transition-colors sm:py-2"
            style={{ background: r.k === pick ? "var(--sv-sunk)" : "transparent" }}>
            <span className="sv-mono text-[11px] text-muted-foreground">{known(r.k) ? i + 1 : "–"}</span>
            <span className="flex min-w-0 items-center gap-2.5"><Flag code={r.k} /><span className="truncate text-sm font-medium">{cname(r.k)}</span></span>
            <span className="sv-mono text-right text-xs sm:text-[12.5px]">{fmt(r.n)} <span className="text-muted-foreground">{pct1(r.n, views)}</span></span>
            <span />
            <span className="col-span-2 h-1 overflow-hidden rounded-full" style={{ background: "var(--sv-sunk)" }}>
              <span className="sv-grow block h-full rounded-full" style={{ width: `${Math.max(1.5, (r.n / max) * 100)}%`, background: heat(r.n, max), animationDelay: `${Math.min(i, 12) * 45}ms` }} />
            </span>
          </button>
        ))}
        </div>
      </div>
    </div>
  )
}

const SECTION: [RegExp, string][] = [
  [/^\/$/, "Trang chủ"], [/^\/icons\//, "Icon"], [/^\/logos\/tech\//, "Logo công nghệ"], [/^\/tech\//, "Logo công nghệ"], [/^\/logos\//, "Duyệt logo"],
  [/^\/logo\//, "Một logo"], [/^\/category\//, "Danh mục"], [/^\/docs\//, "Tài liệu"], [/^\/request\//, "Xin logo"], [/^\/(di-san|heritage)\//, "Di sản"],
  [/^\/sponsor\/pay\//, "Trả tiền tài trợ"], [/^\/sponsor\//, "Tài trợ"], [/^\/stats\//, "Thống kê"], [/^\/payments\//, "Logo thanh toán"],
  [/^\/skills\//, "Skills cho AI"], [/^\/claim\//, "Nhận logo"],
]
const tagOf = (p: string) => SECTION.find(([re]) => re.test(p.replace(/^\/vi(?=\/)/, "") || "/"))?.[1] ?? "Khác"

function Pages({ rows, views, range }: { rows: Row[]; views: number; range: string }) {
  if (!rows.length) return <div id="trang-xem" className="sv-card scroll-mt-28 p-6"><p className="text-sm text-muted-foreground">Chưa có lượt xem trang nào.</p></div>
  const top = rows.reduce((s, r) => s + r.n, 0)
  const vi = rows.filter((r) => r.k.startsWith("/vi/")).reduce((s, r) => s + r.n, 0)
  const logo = rows.filter((r) => /^\/(vi\/)?logo\//.test(r.k))
  const home = rows.find((r) => r.k === "/")
  const max = rows[0].n
  const shown = rows.slice(0, 12)
  const chips = [
    { big: home ? pct1(home.n, views) : "–", text: "lượt xem rơi vào trang chủ" },
    { big: pct1(vi, top), text: `của ${rows.length} trang đầu là bản tiếng Việt /vi/` },
    { big: fmt(logo.reduce((s, r) => s + r.n, 0)), text: `lượt ở ${logo.length} trang logo riêng trong ${rows.length} trang đầu` },
  ]
  return (
    <div id="trang-xem" className="grid min-w-0 scroll-mt-28 content-start gap-4 sm:rounded-[18px] sm:border sv-rule sm:bg-[var(--sv-surface)] sm:p-6">
      <div className="grid gap-1.5">
        <p className="sv-fig">Fig. 11 · BarList</p>
        <h3 className="text-2xl font-bold tracking-[-0.03em]">Trang được xem nhiều</h3>
        <p className="text-[13px] sm:text-[13.5px]" style={{ color: "var(--sv-ink-3)" }}>{shown.length} trong {rows.length} trang đầu · {range}</p>
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {chips.map((c) => (
          <div key={c.text} className="grid content-start gap-0.5 rounded-[11px] border p-2.5 sv-rule sm:border-0 sm:px-3" style={{ background: "var(--sv-sunk)" }}>
            <span className="text-[17px] font-bold tracking-[-0.03em] sm:text-xl">{c.big}</span>
            <span className="text-[10.5px] leading-snug sm:text-xs" style={{ color: "var(--sv-ink-3)" }}>{c.text}</span>
          </div>
        ))}
      </div>
      <div className="grid gap-0.5">
        {shown.map((r, i) => (
          <div key={r.k} className="grid grid-cols-[minmax(0,1fr)_52px] items-center gap-3 rounded-lg sm:grid-cols-[minmax(0,1fr)_64px]">
            <span className="relative min-w-0 px-2.5 py-2 sm:py-1.5">
              <span className="sv-grow absolute inset-y-0 left-0 rounded-r-[7px]" style={{ width: `${Math.max(1, (r.n / max) * 100)}%`, background: "color-mix(in srgb, var(--sv-mist) 22%, transparent)", animationDelay: `${i * 40}ms` }} />
              <span className="relative flex min-w-0 items-center gap-2">
                <span className="sv-mono truncate text-xs sm:text-[12.5px]">{r.k}</span>
                <span className="shrink-0 rounded-md border px-1.5 text-[10.5px] sv-rule sm:text-[11px]" style={{ background: "var(--sv-surface)", color: "var(--sv-ink-3)" }}>{tagOf(r.k)}</span>
                {r.k.startsWith("/vi/") && <span className="sv-mono shrink-0 rounded-[5px] px-1 text-[9.5px] sm:text-[10px]" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }}>VI</span>}
              </span>
            </span>
            <span className="sv-mono text-right text-[12.5px] sm:text-[13px]">{fmt(r.n)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const RG: { id: string; label: string; color: string; ink: string; test: (k: string) => boolean }[] = [
  { id: "fb", label: "Facebook", color: "var(--sv-brown)", ink: "var(--sv-paper)", test: (k) => /(^|\.)facebook\.com$/.test(k) },
  { id: "gg", label: "Google tìm kiếm", color: "var(--sv-red)", ink: "#fff", test: (k) => k === "www.google.com" || k === "google.com" || k === "com.google.android.googlequicksearchbox" },
  { id: "gh", label: "GitHub", color: "var(--sv-ink)", ink: "var(--sv-paper)", test: (k) => k === "github.com" || k.endsWith(".github.io") },
  { id: "ai", label: "Trợ lý AI", color: "var(--sv-gold)", ink: "#17140f", test: (k) => ["chatgpt.com", "gemini.google.com", "l.meta.ai", "claude.ai", "www.perplexity.ai", "perplexity.ai", "copilot.microsoft.com"].includes(k) },
  { id: "se", label: "Tìm kiếm khác", color: "var(--sv-green)", ink: "#fff", test: (k) => /(^|\.)bing\.com$|coccoc\.com$|baidu\.com$|duckduckgo\.com$|yandex\./.test(k) },
  { id: "so", label: "Mạng xã hội, chat", color: "var(--sv-teal)", ink: "#fff", test: (k) => ["t.co", "x.com", "l.threads.com", "chat.zalo.me", "www.reddit.com", "out.reddit.com", "l.instagram.com", "www.linkedin.com", "lnkd.in"].includes(k) },
  { id: "ot", label: "Trang khác", color: "var(--sv-mist)", ink: "#fff", test: () => true },
]
const groupOf = (k: string) => RG.find((g) => g.test(k))!

function Refs({ rows, views }: { rows: Row[]; views: number }) {
  const [hi, setHi] = useState<string | null>(null)
  if (!rows.length) return <div id="nguon-truy-cap" className="sv-card scroll-mt-28 p-6"><p className="text-sm text-muted-foreground">Chưa có lượt xem nào đến từ trang khác.</p></div>
  const tot = rows.reduce((s, r) => s + r.n, 0)
  const sums = new Map<string, number>()
  for (const r of rows) sums.set(groupOf(r.k).id, (sums.get(groupOf(r.k).id) || 0) + r.n)
  const groups = RG.filter((g) => sums.get(g.id)).sort((a, b) => sums.get(b.id)! - sums.get(a.id)!)
  const max = rows[0].n
  const op = (id: string) => (!hi || hi === id ? 1 : 0.35)
  return (
    <div id="nguon-truy-cap" className="grid min-w-0 scroll-mt-28 content-start gap-4 sm:rounded-[18px] sm:border sv-rule sm:bg-[var(--sv-surface)] sm:p-6" onMouseLeave={() => setHi(null)}>
      <div className="grid gap-1.5">
        <p className="sv-fig">Fig. 12 · Thanh 100% + BarList</p>
        <h3 className="text-2xl font-bold tracking-[-0.03em]">Nguồn truy cập</h3>
        <p className="text-[13px] leading-relaxed sm:text-[13.5px]" style={{ color: "var(--sv-ink-3)" }}>Ít nhất {pct1(tot, views)} lượt xem đến từ một trang khác. Phần còn lại vào thẳng (gõ địa chỉ, bookmark, app) nên không có nguồn. Nhóm tính trên {rows.length} nguồn đầu.</p>
      </div>
      <div className="flex h-[38px] gap-[3px] overflow-hidden rounded-[11px] sm:h-11 sm:rounded-xl">
        {groups.map((g, i) => {
          const s = sums.get(g.id)! / tot
          return (
            <span key={g.id} title={g.label} onMouseEnter={() => setHi(g.id)} onClick={() => setHi(g.id)}
              className="sv-grow flex cursor-pointer items-center overflow-hidden px-2 text-[11px] font-semibold whitespace-nowrap transition-opacity sm:px-2.5 sm:text-xs"
              style={{ width: `${s * 100}%`, background: g.color, color: g.ink, opacity: op(g.id), animationDelay: `${i * 90}ms` }}>
              <span className="sm:hidden">{s > 0.18 ? pct1(sums.get(g.id)!, tot) : ""}</span>
              <span className="hidden sm:inline">{s > 0.11 ? `${g.label} ${pct1(sums.get(g.id)!, tot)}` : ""}</span>
            </span>
          )
        })}
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-3 sm:gap-x-3.5 sm:gap-y-1.5">
        {groups.map((g) => (
          <button key={g.id} type="button" onMouseEnter={() => setHi(g.id)} onClick={() => setHi(hi === g.id ? null : g.id)}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12.5px] transition-colors sm:px-1.5 sm:py-1" style={{ background: hi === g.id ? "var(--sv-sunk)" : "transparent" }}>
            <span className="size-2.5 shrink-0 rounded-[3px]" style={{ background: g.color }} />
            <span className="flex-1 truncate">{g.label}</span>
            <span className="sv-mono" style={{ color: "var(--sv-ink-3)" }}>{pct1(sums.get(g.id)!, tot)}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-0.5">
        {rows.slice(0, 10).map((r, i) => {
          const g = groupOf(r.k)
          return (
            <div key={r.k} className="grid grid-cols-[minmax(0,1fr)_52px] items-center gap-3 transition-opacity sm:grid-cols-[minmax(0,1fr)_64px]" style={{ opacity: op(g.id) }}>
              <span className="relative min-w-0 px-2.5 py-2 sm:py-1.5">
                <span className="sv-grow absolute inset-y-0 left-0 rounded-r-[7px]" style={{ width: `${Math.max(1, (r.n / max) * 100)}%`, background: `color-mix(in srgb, ${g.color} 16%, transparent)`, animationDelay: `${i * 40}ms` }} />
                <span className="relative flex min-w-0 items-center gap-2"><span className="size-2 shrink-0 rounded-full" style={{ background: g.color }} /><span className="sv-mono truncate text-xs sm:text-[12.5px]">{r.k}</span></span>
              </span>
              <span className="sv-mono text-right text-[12.5px] sm:text-[13px]">{fmt(r.n)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- Fig. 13
const REPO = "/RinNguyens/vnlogos"
function ghLabel(k: string) {
  const p = k.replace(REPO, "")
  if (!p) return "Trang repo"
  let m
  if ((m = /^\/issues\/(\d+)$/.exec(p))) return `Issue #${m[1]}`
  if ((m = /^\/pull\/(\d+)$/.exec(p))) return `PR #${m[1]}`
  return ({ "/issues": "Issues", "/pulls": "Pull requests", "/tree/main": "Mã nguồn", "/tree/main/logos": "Thư mục logos", "/releases": "Releases", "/discussions": "Thảo luận" } as Record<string, string>)[p] ?? p
}

export function GitHubTraffic({ data }: { data: Stats }) {
  const g = data.github
  const [tab, setTab] = useState<"views" | "clones">("views")
  const ok = !failed(g) && !("note" in g)
  const gh = ok ? g : null
  const vd = gh?.viewsDaily ?? [], cd = gh?.clonesDaily ?? []
  const days = vd.length ? vd : cd
  const span = days.length ? `${dayLabel(days[0].d)} tới ${fullDay(days.at(-1)!.d)}` : ""
  const peak = vd.length > 1 ? vd.slice(1).reduce((b, d, i) => (d.n + vd[i].n > b.n ? { i, n: d.n + vd[i].n } : b), { i: 0, n: vd[0].n + vd[1].n }) : null
  return (
    <section id="github" className="grid scroll-mt-28 gap-5 border-b py-10 sv-rule sm:gap-6">
      <Head fig="Fig. 13 · BarChart + LineChart" title="GitHub · RinNguyens/vnlogos"
        desc={gh ? <>GitHub chỉ giữ 14 ngày lưu lượng{span ? `: ${span}` : ""}. Cột là lượt, đường là số người khác nhau. <span className="hidden sm:inline">Rê chuột lên một ngày.</span><span className="sm:hidden">Chạm một cột.</span></> : "Lưu lượng repo 14 ngày gần nhất."}>
        {peak && peak.n > 0 && vd.length >= 7 && <span className="sv-mono hidden rounded-lg px-2.5 py-1.5 text-xs sm:inline" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }}>{dayLabel(vd[peak.i].d).slice(0, 2)}–{dayLabel(vd[peak.i + 1].d)}: {fmt(peak.n)} lượt xem, {pct1(peak.n, vd.reduce((s, d) => s + d.n, 0))} của {vd.length} ngày</span>}
      </Head>
      {failed(g) ? <Problem text={g.error} /> : "note" in g ? <p className="text-sm text-muted-foreground">{g.note}</p> : gh && (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-0 sm:overflow-hidden sm:rounded-[18px] sm:border sv-rule" style={{ background: "transparent" }}>
            {([
              ["Lượt xem repo", fmt(gh.views), `${vd.length || 14} ngày`, "var(--sv-mist)"],
              ["Người xem", fmt(gh.uniques), "tài khoản khác nhau", "var(--sv-ink)"],
              ["Lượt clone", fmt(gh.clones), "gồm cả CI và bot", "var(--sv-teal)"],
              ["Người clone", gh.cloners != null ? fmt(gh.cloners) : "–", `khác nhau, ${cd.length || 14} ngày`, "var(--sv-ink)"],
              ["Sao · fork", gh.stars != null ? `${fmt(gh.stars)} · ${fmt(gh.forks)}` : "–", `tới ${fullDay(data.generated.slice(0, 10))}`, "var(--sv-gold)"],
            ] as const).map(([l, v, n, c], i) => (
              <div key={l} className={`sv-in grid content-start gap-1 rounded-[14px] border p-3.5 sv-rule sm:gap-1.5 sm:rounded-none sm:border-0 sm:border-r sm:px-5 sm:py-4.5 ${i === 4 ? "col-span-2 sm:col-span-1 sm:border-r-0" : ""}`} style={{ background: "var(--sv-surface)", animationDelay: `${i * 60}ms` }}>
                <span className="flex items-center gap-2 text-xs sm:text-[13px]" style={{ color: "var(--sv-ink-3)" }}><span className="size-2 rounded-[2px]" style={{ background: c }} />{l}</span>
                <span className="text-2xl font-bold tracking-[-0.04em] sm:text-[30px]">{v}</span>
                <span className="sv-mono text-[10px] text-muted-foreground sm:text-[11px]">{n}</span>
              </div>
            ))}
          </div>
          {days.length > 1 && (
            <>
              <Seg value={tab} onChange={setTab} label="Chọn biểu đồ" className="w-full lg:hidden [&>button]:flex-1" options={[["views", "Lượt xem repo"], ["clones", "Lượt clone"]]} />
              <div className="grid gap-6 lg:grid-cols-2">
                <GhChart className={tab === "views" ? "" : "hidden lg:grid"} title="Lượt xem repo mỗi ngày" rows={vd} color="var(--sv-mist)" barL="Lượt xem" lineL="Người xem" unit="lượt xem" />
                <GhChart className={tab === "clones" ? "" : "hidden lg:grid"} title="Lượt clone mỗi ngày" rows={cd} color="var(--sv-teal)" barL="Lượt clone" lineL="Người clone" unit="lượt clone" />
              </div>
            </>
          )}
          <div className="grid gap-6 lg:grid-cols-2">
            <GhList title="Trang xem nhiều trên GitHub" rows={gh.paths.slice(0, 8)} label={ghLabel} path />
            <GhList title="Nguồn dẫn tới repo" rows={gh.refs.slice(0, 8)} label={(k) => k} />
          </div>
        </>
      )}
    </section>
  )
}

function GhChart({ title, rows, color, barL, lineL, unit, className }: { title: string; rows: GhDay[]; color: string; barL: string; lineL: string; unit: string; className: string }) {
  const [hi, setHi] = useState<number | null>(null)
  if (rows.length < 2) return <div className={`sv-card p-6 text-sm text-muted-foreground ${className}`}>{title}: chưa có số.</div>
  const w = 600, h = 240, top = 14, bottom = 26, left = 8, right = 8, n = rows.length
  const step = (w - left - right) / n, bw = step * 0.66
  const raw = Math.max(1, ...rows.map((r) => r.n))
  const p = 10 ** Math.floor(Math.log10(raw))
  const ymax = [1, 2, 2.5, 5, 10].map((m) => m * p).find((m) => m >= raw)!
  const Y = (v: number) => h - bottom - (v / ymax) * (h - bottom - top)
  const cx = (i: number) => left + step * i + step / 2
  const pts = rows.map((r, i) => [cx(i), Y(r.people)] as const)
  let d = `M${pts[0].join(",")}`
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}` }
  const at = hi ?? rows.reduce((b, r, i) => (r.n > rows[b].n ? i : b), 0)
  const xl = [0, Math.round((n - 1) / 3), Math.round(((n - 1) * 2) / 3), n - 1]
  return (
    <div className={`sv-card grid min-w-0 content-start gap-3 px-3 pt-3.5 pb-2.5 sm:px-5.5 sm:pt-5.5 sm:pb-3.5 ${className}`} onMouseLeave={() => setHi(null)}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <strong className="hidden text-base sm:block">{title}</strong>
        <span className="flex gap-3.5 text-xs" style={{ color: "var(--sv-ink-3)" }}>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px]" style={{ background: color }} />{barL}</span>
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-3.5" style={{ background: "var(--sv-ink)" }} />{lineL}</span>
        </span>
      </div>
      <div className="flex items-center gap-2.5 rounded-[11px] px-3 py-2.5 sm:hidden" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }} aria-live="polite">
        <span className="sv-mono text-[11px] opacity-70">{fullDay(rows[at].d)}</span>
        <span className="ml-auto text-sm font-semibold">{fmt(rows[at].n)} {unit} · {fmt(rows[at].people)} người</span>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full overflow-visible" role="img" aria-label={`${title}: cao nhất ${fmt(raw)} ${unit}`}>
          {[0, 0.5, 1].map((t) => (
            <g key={t}>
              <line x1={left} x2={w - right} y1={Y(ymax * t)} y2={Y(ymax * t)} stroke="var(--sv-line-2)" strokeDasharray="4,4" />
              <text x={left} y={Y(ymax * t) - 6} fontSize={11} fill="var(--sv-ink-4)" className="sv-mono">{compact(ymax * t)}</text>
            </g>
          ))}
          {rows.map((r, i) => (
            <rect key={r.d} x={cx(i) - bw / 2} y={Y(r.n)} width={bw} height={Math.max(1, h - bottom - Y(r.n))} rx={4} className="sv-grow-y"
              style={{ fill: i === at ? color : `color-mix(in srgb, ${color} 35%, transparent)`, animationDelay: `${i * 30}ms`, transition: "fill .2s" }} />
          ))}
          <path d={d} fill="none" stroke="var(--sv-ink)" strokeWidth={2.2} strokeLinecap="round" className="sv-reveal" style={{ animationDelay: "300ms" }} />
          <circle cx={cx(at)} cy={Y(rows[at].people)} r={4.5} fill="var(--sv-ink)" stroke="var(--sv-surface)" strokeWidth={2} />
          {xl.map((i) => <text key={i} x={cx(i)} y={h - 4} textAnchor="middle" fontSize={11} fill="var(--sv-ink-4)" className="sv-mono">{dayLabel(rows[i].d)}</text>)}
          {rows.map((r, i) => <rect key={`h${r.d}`} x={left + step * i} y={0} width={step} height={h - bottom} fill="transparent" onMouseEnter={() => setHi(i)} onClick={() => setHi(i)} style={{ cursor: "pointer" }} />)}
        </svg>
        <div className="pointer-events-none absolute hidden rounded-[10px] px-2.5 py-2 whitespace-nowrap sm:block"
          style={{ left: `${(cx(at) / w) * 100}%`, top: `${(Math.min(Y(rows[at].n), Y(rows[at].people)) / h) * 100}%`, transform: `translate(${at > n - 3 ? "-85%" : at < 2 ? "-15%" : "-50%"}, calc(-100% - 10px))`, background: "var(--sv-tip)", color: "var(--sv-tip-ink)", transition: "left .2s, top .2s" }}>
          <div className="sv-mono text-[10px] opacity-70">{fullDay(rows[at].d)}</div>
          <div className="text-[13px] font-semibold">{fmt(rows[at].n)} {unit} · {fmt(rows[at].people)} người</div>
        </div>
      </div>
    </div>
  )
}

function GhList({ title, rows, label, path }: { title: string; rows: Row[]; label: (k: string) => string; path?: boolean }) {
  const max = rows[0]?.n || 1
  return (
    <div className="grid min-w-0 content-start gap-2 sm:rounded-[18px] sm:border sv-rule sm:bg-[var(--sv-surface)] sm:gap-3 sm:p-5.5">
      <strong className="text-[15px] sm:text-base">{title}</strong>
      {!rows.length ? <p className="text-sm text-muted-foreground">Chưa có.</p> : (
        <div className="grid gap-0.5">
          {rows.map((r, i) => (
            <div key={r.k} className="grid grid-cols-[minmax(0,1fr)_48px] items-center gap-2.5 sm:grid-cols-[minmax(0,1fr)_56px]">
              <span className="relative min-w-0 px-2.5 py-1.5">
                <span className="sv-grow absolute inset-y-0 left-0 rounded-r-[7px]" style={{ width: `${Math.max(1, (r.n / max) * 100)}%`, background: "color-mix(in srgb, var(--sv-ink) 8%, transparent)", animationDelay: `${i * 45}ms` }} />
                <span className="relative flex min-w-0 items-center gap-2">
                  <span className="text-[13px] font-medium whitespace-nowrap">{label(r.k)}</span>
                  {path && <span className="sv-mono truncate text-[11px] text-muted-foreground">{r.k.replace(REPO, "") || "/"}</span>}
                </span>
              </span>
              <span className="sv-mono text-right text-[12.5px]">{fmt(r.n)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

