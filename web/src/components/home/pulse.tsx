// Pulse (#pulse): vnlogos since launch, in the public numbers of /api/pulse (worker/index.js): page
// views, unique IPs a day (Cloudflare's "visitors": bots and file fetches too, so it is labelled as
// IPs, not people), copies and downloads on the site, jsDelivr and npm downloads, day by day. The
// totals roll in with SenUI's NumberFlow when the section comes into view; pick one and the chart
// below draws its days. Until /api/pulse answers (and if it fails), it shows content/pulse.json, a
// snapshot of the same numbers taken from /stats/, so the prerendered page already has real ones.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { NumberFlow } from "@/components/sen/number-flow"
import { SiteLink } from "@/components/site/site-link"
import SNAPSHOT from "@/content/pulse.json"
import { useLang, useT, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Sec, SecHead } from "./section"

type Key = "view" | "visitors" | "svg" | "link" | "download" | "cdn" | "npm"
type Row = { d: string } & Record<Key, number | null>
type Data = { launch: string; generated: string; sample?: boolean; daily: Row[] }
export type Point = { d: string; n: number | null }

const KEYS: Key[] = ["view", "visitors", "svg", "link", "download", "cdn", "npm"]

/** "2026-11-29" → "29/11" */
export const ddmm = (d: string) => d.slice(5).split("-").reverse().join("/")

export function Pulse() {
  const t = useT()
  const lang = useLang()
  const [data, setData] = useState<Data | null>(SNAPSHOT as Data)
  const [sel, setSel] = useState<Key>("view")
  const [seen, setSeen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let live = true
    fetch("/api/pulse")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      // Made-up numbers from `wrangler dev` never replace the real snapshot, nor older numbers newer ones.
      .then((j: Data) => { if (live && !j.sample && j.daily.length) setData((d) => (!d || j.generated > d.generated ? j : d)) })
      .catch(() => { /* keep the snapshot */ })
    return () => { live = false }
  }, [])

  // Roll the numbers and draw the line once the report is on screen.
  useEffect(() => {
    const el = box.current
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const words: Record<Key, [string, string]> = {
    view: [t("Page views", "Lượt xem trang"), t("logo, icon and docs pages", "trang logo, icon, docs")],
    visitors: [t("Unique IPs", "IP khác nhau"), t("Cloudflare, bots included, summed by day", "Cloudflare, kể cả bot, cộng theo ngày")],
    svg: [t("SVG copies", "Copy SVG"), t("the Copy SVG button", "nút Copy SVG")],
    link: [t("Links and colours", "Copy link / màu"), t("CDN links, hex codes, snippets", "link CDN, mã màu, đoạn mã")],
    download: [t("Downloads", "Tải về"), t("SVG and PNG files", "file SVG / PNG")],
    cdn: [t("Files via jsDelivr", "Tải file qua jsDelivr"), "cdn.jsdelivr.net"],
    npm: [t("npm installs", "Tải gói npm"), "npmjs.com"],
  }

  const series = useMemo(() => {
    const out = {} as Record<Key, { points: Point[]; total: number; through?: string; missing: boolean }>
    for (const k of KEYS) {
      const points = (data?.daily ?? []).map((r) => ({ d: r.d, n: r[k] }))
      const counted = points.filter((p) => p.n != null)
      out[k] = { points, total: counted.reduce((s, p) => s + (p.n ?? 0), 0), through: counted.at(-1)?.d, missing: !!data && !counted.length }
    }
    return out
  }, [data])

  const shown = KEYS.filter((k) => !series[k].missing)
  const cur = shown.includes(sel) ? sel : shown[0] ?? "view"
  const locale = lang === "vi" ? "vi-VN" : "en-US"
  const days = data?.daily.length ?? 0
  const late = (k: Key) => (k === "cdn" || k === "npm") && series[k].through && series[k].through !== data?.daily.at(-1)?.d

  return (
    <Sec id="pulse" aria-labelledby="pulse-title">
      <SecHead
        eyebrow={t("Open numbers", "Số liệu mở")} id="pulse-title"
        title={t("vnlogos since launch", "vnlogos từ ngày ra mắt")}
        lead={t(
          `Counted on vnlogos.com, by Cloudflare, jsDelivr and npm, every day since ${data ? ddmm(data.launch) : "29/11"}. Pick a number to see its days.`,
          `Đếm trên vnlogos.com, qua Cloudflare, jsDelivr và npm, từng ngày kể từ ${data ? ddmm(data.launch) : "29/11"}. Chọn một số để xem từng ngày của nó.`,
        )}
      />
      <div ref={box}>
        <div role="group" id="pulse-totals" aria-label={t("Totals since launch", "Tổng từ ngày ra mắt")}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border bg-border sm:grid-cols-4 lg:grid-cols-7">
          {(data ? shown : KEYS).map((k, i, all) => {
            const on = data && k === cur
            const s = series[k]
            return (
              <button key={k} type="button" aria-pressed={!!on} disabled={!data} onClick={() => setSel(k)}
                className={cn(
                  "group relative flex min-w-0 flex-col gap-1 bg-background px-4 pt-4.5 pb-3.5 text-left transition-colors outline-none hover:bg-panel focus-visible:bg-panel focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset",
                  on && "bg-panel",
                  i === all.length - 1 && all.length % 2 === 1 && "col-span-2 sm:col-span-1",
                )}>
                <span aria-hidden className={cn("absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]", on && "scale-x-100")} />
                <span className="text-[13px] leading-snug font-[550] text-balance text-secondary-foreground">{words[k][0]}</span>
                {data ? (
                  <NumberFlow value={seen ? s.total : 0} locales={locale} duration={1100}
                    className={cn("text-[clamp(24px,2.4vw,30px)] leading-[1.15] font-bold tracking-[-0.04em] transition-colors", on && "text-gold")} />
                ) : (
                  <span className="my-1 h-6 w-20 animate-pulse rounded-md bg-muted" />
                )}
                <small className="font-mono text-[11px] leading-snug text-muted-foreground">
                  {late(k) ? `${t("through", "đến hết")} ${ddmm(series[k].through!)}` : words[k][1]}
                </small>
                <span className="mt-auto" />
                <Spark points={s.points} on={!!on} seen={seen} />
              </button>
            )
          })}
        </div>

        <div className="mt-3 grid gap-5 rounded-[14px] border bg-panel p-4.5 sm:p-5.5 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-base font-semibold tracking-[-0.01em]">{words[cur][0]} <span className="font-normal text-muted-foreground">{t("each day", "mỗi ngày")}</span></h3>
              {data && <span className="font-mono text-[11.5px] text-muted-foreground">{ddmm(data.daily[0]?.d ?? data.launch)} – {ddmm(data.daily.at(-1)?.d ?? data.launch)} · UTC</span>}
            </div>
            <DayChart key={cur} points={series[cur].points} label={words[cur][0]} locale={locale} lang={lang} seen={seen && !!data} />
          </div>
          <Summary points={series[cur].points} locale={locale} seen={seen && !!data} days={days} generated={data?.generated} lang={lang} />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          <SiteLink to="open/" className="underline underline-offset-2 hover:text-foreground">{t("The last 30 days, PyPI and GitHub too, each with its source", "30 ngày gần nhất, cả PyPI và GitHub, kèm nguồn từng số")}</SiteLink> →
        </p>
      </div>
    </Sec>
  )
}

/** Total, daily average and best day of the picked number. */
function Summary({ points, locale, seen, days, generated, lang }: { points: Point[]; locale: string; seen: boolean; days: number; generated?: string; lang: Lang }) {
  const t = (en: string, vi: string) => (lang === "vi" ? vi : en)
  const counted = points.filter((p) => p.n != null) as { d: string; n: number }[]
  const total = counted.reduce((s, p) => s + p.n, 0)
  const best = counted.reduce<{ d: string; n: number } | null>((b, p) => (!b || p.n > b.n ? p : b), null)
  const avg = counted.length ? Math.round(total / counted.length) : 0
  const rows: [string, number, string?][] = [
    [t("Daily average", "Trung bình mỗi ngày"), avg],
    [t("Best day", "Ngày cao nhất"), best?.n ?? 0, best ? ddmm(best.d) : undefined],
  ]
  return (
    <dl className="grid grid-cols-3 content-start gap-x-3 gap-y-4 border-t pt-4 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-6">
      <div>
        <dt className="text-[13px] text-muted-foreground">{t(`Total, ${days} days`, `Tổng ${days} ngày`)}</dt>
        <dd><NumberFlow value={seen ? total : 0} locales={locale} className="text-[clamp(22px,3.4vw,42px)] leading-[1.1] font-bold tracking-[-0.04em] text-gold" /></dd>
      </div>
      {rows.map(([label, n, note]) => (
        <div key={label}>
          <dt className="text-[13px] text-muted-foreground">{label}{note && <span className="ml-1.5 font-mono text-[11px]">{note}</span>}</dt>
          <dd><NumberFlow value={seen ? n : 0} locales={locale} className="text-[clamp(17px,2vw,20px)] leading-tight font-semibold tracking-[-0.02em]" /></dd>
        </div>
      ))}
      {generated && (
        <p className="col-span-3 font-mono text-[11px] leading-snug text-muted-foreground lg:col-span-1">
          {t("Updated hourly · last at", "Cập nhật mỗi giờ · lần cuối")} {new Date(generated).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh", timeZoneName: "short" })}
        </p>
      )}
    </dl>
  )
}

/** A small line of the number's days, under its total. */
function Spark({ points, on, seen }: { points: Point[]; on: boolean; seen: boolean }) {
  const pts = points.map((p, i) => [i, p.n] as const).filter((p): p is readonly [number, number] => p[1] != null)
  if (points.length < 3 || pts.length < 2) return <span className="mt-1 hidden h-7 sm:block" />
  const w = 100, h = 28, max = Math.max(1, ...pts.map((p) => p[1]))
  const xy = pts.map(([i, n]) => [(i / (points.length - 1)) * w, h - 2 - (n / max) * (h - 4)] as const)
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden className={cn("mt-1 hidden h-7 w-full overflow-visible transition-colors sm:block", on ? "text-gold" : "text-muted-foreground", !seen && "pulse-wait")}>
      <path className="pulse-area" d={`${line}L${xy.at(-1)![0]} ${h}L${xy[0][0]} ${h}Z`} fill="currentColor" opacity={on ? 0.16 : 0.08} />
      <path className="pulse-line" d={line} pathLength={1} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

/** Monotone cubic (Fritsch–Carlson): a smooth line that never overshoots between days. */
function monotone(p: [number, number][]) {
  const n = p.length
  if (n < 2) return n ? `M${p[0][0]},${p[0][1]}` : ""
  const dx: number[] = [], s: number[] = [], m: number[] = []
  for (let i = 0; i < n - 1; i++) { dx[i] = p[i + 1][0] - p[i][0]; s[i] = (p[i + 1][1] - p[i][1]) / (dx[i] || 1) }
  m[0] = s[0]; m[n - 1] = s[n - 2]
  for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / s[i - 1] + (dx[i] + 2 * dx[i - 1]) / s[i])
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3
    d += `C${(p[i][0] + h).toFixed(1)},${(p[i][1] + m[i] * h).toFixed(1)} ${(p[i + 1][0] - h).toFixed(1)},${(p[i + 1][1] - m[i + 1] * h).toFixed(1)} ${p[i + 1][0].toFixed(1)},${p[i + 1][1].toFixed(1)}`
  }
  return d
}

/** A round top for the axis: 1, 2, 2.5 or 5 times a power of ten. */
function nice(v: number) {
  if (v <= 0) return 1
  const e = 10 ** Math.floor(Math.log10(v))
  return ([1, 2, 2.5, 5, 10].find((k) => k * e >= v) ?? 10) * e
}

/** The picked number, day by day: the line draws in, the area fades up, the last day pulses.
 *  Read it day by day with the pointer, or focus it and use the arrow keys. Also on /open/. */
export function DayChart({ points, label, locale, lang, seen, height = 240 }: { points: Point[]; label: string; locale: string; lang: Lang; seen: boolean; height?: number }) {
  const plot = useRef<HTMLDivElement>(null)
  // Until the plot is measured (the prerendered page, before hydration) the chart is drawn 640 wide
  // and scaled down by its viewBox to fit, at its full height so nothing moves once it is measured:
  // a fixed 640 px svg would scroll a phone sideways.
  const [measured, setW] = useState<number | null>(null)
  const w = measured ?? 640
  const [hover, setHover] = useState<number | null>(null)
  const H = height, pad = { t: 14, b: 26 }, ih = H - pad.t - pad.b
  const fill = `pulse-fill-${useId().replace(/[^\w-]/g, "")}`

  useLayoutEffect(() => {
    const el = plot.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(200, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fmt = useMemo(() => new Intl.NumberFormat(locale), [locale])
  const compact = useMemo(() => new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }), [locale])
  const counted = points.map((p, i) => [i, p.n] as const).filter((p): p is readonly [number, number] => p[1] != null)
  const top = nice(Math.max(0, ...counted.map((p) => p[1])) * 1.1)
  const n = points.length
  const X = (i: number) => (n <= 1 ? w / 2 : 6 + (i / (n - 1)) * (w - 12))
  const Y = (v: number) => pad.t + ih - (v / top) * ih
  const xy = counted.map(([i, v]) => [X(i), Y(v)] as [number, number])
  const line = monotone(xy)
  const area = xy.length ? `${line}L${xy.at(-1)![0].toFixed(1)},${pad.t + ih}L${xy[0][0].toFixed(1)},${pad.t + ih}Z` : ""
  const last = xy.at(-1)
  const xl = n ? [...new Set([0, Math.floor((n - 1) / 2), n - 1])] : []
  const hp = hover != null && points[hover]?.n != null ? hover : null
  const tipW = 140
  const tx = hp == null ? 0 : Math.max(0, Math.min(w - tipW, X(hp) - tipW / 2))
  const t = (en: string, vi: string) => (lang === "vi" ? vi : en)

  const pick = (i: number) => setHover(Math.max(0, Math.min(n - 1, i)))
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    pick(Math.round(((e.clientX - r.left - 6) / (w - 12)) * (n - 1)))
  }
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const h = hover ?? (counted.at(-1)?.[0] ?? 0)
    const go = e.key === "ArrowLeft" ? h - 1 : e.key === "ArrowRight" ? h + 1 : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null
    if (go == null) { if (e.key === "Escape") setHover(null); return }
    e.preventDefault()
    pick(go)
  }
  const said = hp != null ? `${ddmm(points[hp].d)}: ${fmt.format(points[hp].n!)}` : ""
  const summary = counted.length ? `${label}, ${ddmm(points[0].d)} – ${ddmm(points[n - 1].d)}: ${counted.map(([i, v]) => `${ddmm(points[i].d)} ${fmt.format(v)}`).join(", ")}` : label

  return (
    <div ref={plot} tabIndex={0} role="img" aria-label={summary}
      className={cn("relative mt-4 touch-pan-y rounded-lg text-gold outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-panel", !seen && "pulse-wait")}
      onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHover(null)} onKeyDown={key} onBlur={() => setHover(null)}>
      <svg width={w} height={H} viewBox={measured == null ? `0 0 ${w} ${H}` : undefined} preserveAspectRatio="xMinYMid meet" className={cn("block overflow-visible", measured == null && "max-w-full")} aria-hidden>
        <defs>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".28" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map((k) => (
          <g key={k}>
            <line x1={0} x2={w} y1={Y(k * top)} y2={Y(k * top)} className="stroke-border" strokeDasharray={k ? "2 4" : undefined} />
            {k ? <text x={0} y={Y(k * top) - 5} className="fill-muted-foreground font-mono text-[10.5px]">{(top < 1e5 ? fmt : compact).format(k * top)}</text> : null}
          </g>
        ))}
        {xl.map((i, j) => (
          <text key={i} x={X(i)} y={H - 6} textAnchor={j === 0 ? "start" : j === xl.length - 1 ? "end" : "middle"} className="fill-muted-foreground font-mono text-[10.5px]">{ddmm(points[i].d)}</text>
        ))}
        {/* Days the source has not counted yet: a faint dashed run to the end of the axis. */}
        {last && counted.at(-1)![0] < n - 1 && <line x1={last[0]} x2={X(n - 1)} y1={pad.t + ih} y2={pad.t + ih} stroke="currentColor" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="1 5" strokeLinecap="round" />}
        <path className="pulse-area" d={area} fill={`url(#${fill})`} />
        <path className="pulse-line" d={line} pathLength={1} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
        {last && hp == null && (
          <g className="pulse-dot">
            <circle className="pulse-ring" cx={last[0]} cy={last[1]} r={4.5} fill="currentColor" />
            <circle cx={last[0]} cy={last[1]} r={4.5} className="fill-panel" stroke="currentColor" strokeWidth={2.5} />
          </g>
        )}
        {hp != null && (
          <g>
            <line x1={X(hp)} x2={X(hp)} y1={pad.t} y2={pad.t + ih} className="stroke-muted-foreground" strokeOpacity={0.5} />
            <circle cx={X(hp)} cy={Y(points[hp].n!)} r={4.5} className="fill-panel" stroke="currentColor" strokeWidth={2.5} />
          </g>
        )}
      </svg>
      {hp != null && (
        <div aria-hidden className="pointer-events-none absolute top-0 z-10 rounded-[10px] border bg-popover px-2.5 py-2 text-[12.5px] whitespace-nowrap text-foreground shadow-[0_10px_28px_-10px_rgba(0,0,0,.35)] transition-transform duration-100 ease-out"
          style={{ width: tipW, transform: `translate(${tx}px, ${Math.max(0, Y(points[hp].n!) - 64)}px)` }}>
          <div className="font-mono text-[11px] text-muted-foreground">{ddmm(points[hp].d)}</div>
          <div className="flex items-baseline gap-2"><span className="truncate text-muted-foreground">{label}</span><b className="ml-auto tabular-nums">{fmt.format(points[hp].n!)}</b></div>
        </div>
      )}
      {!counted.length && <p className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">{t("Nothing counted yet.", "Chưa có số liệu.")}</p>}
      <span className="sr-only" aria-live="polite">{said}</span>
    </div>
  )
}
