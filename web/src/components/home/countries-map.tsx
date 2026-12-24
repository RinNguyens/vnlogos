// The stats page's choropleth (Fig. 10, components/stats/geo.tsx) for the home page: the same map, ramp,
// Southeast Asia inset, tooltip and list (the home page leaves the list out), in the page's language
// and with no numbers. Its colours are
// the stats page's (.sv2, styles/stats.css).
import { useEffect, useMemo, useState } from "react"
import { flagOf } from "@/components/stats/flags"
import { heatAt, MAP_H, MAP_W, SEA, worldMap } from "@/components/stats/world"
import { LOCALE, useLang, useT } from "@/lib/i18n"

/** A country (ISO alpha-2) and its shade, 1 to 10. */
export type Shade = { k: string; s: number }

function Flag({ code, size = 22 }: { code: string; size?: number }) {
  const src = flagOf(code), h = Math.round((size * 3) / 4)
  if (!src) return <span className="shrink-0 rounded-[3px]" style={{ width: size, height: h, background: "var(--sv-soft)" }} aria-hidden />
  return <img src={src} alt="" width={size} height={h} loading="lazy" className="shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_rgb(23_20_15/.12)]" style={{ width: size, height: h }} />
}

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

export default function CountriesMap({ rows, list: withList = true }: { rows: Shade[]; /** The list of every country beside the map. Off, the map stands alone and names a country when pointed at. */ list?: boolean }) {
  const t = useT()
  const lang = useLang()
  const map = useMemo(worldMap, [])
  const [hi, setHi] = useState<string | null>(null)
  const [zoom, setZoom] = useState<"world" | "sea">("world")
  const by = useMemo(() => new Map(rows.map((r) => [r.k, r.s / 10])), [rows])
  const list = useMemo(() => {
    // Full names ("Hoa Kỳ", not "Mỹ"), but Hong Kong and Macao without "SAR China".
    const names = (style: "long" | "short") => new Intl.DisplayNames([LOCALE[lang]], { type: "region", style })
    const long = names("long"), short = names("short")
    return rows.map((r) => ({ ...r, name: (r.k === "HK" || r.k === "MO" ? short : long).of(r.k) ?? r.k })).sort((a, b) => b.s - a.s || a.name.localeCompare(b.name, LOCALE[lang]))
  }, [rows, lang])
  const pick = hi ?? (by.has("VN") ? "VN" : rows[0].k)
  const name = list.find((r) => r.k === pick)?.name
  const at = map.at(pick)
  // The zoom is a phone control: from md up the inset shows Southeast Asia, so the map stays whole.
  const wide = useWide()
  const sea = zoom === "sea" && !wide
  const set = (k: string) => () => { if (by.has(k)) setHi(k) }

  const paths = (inset: boolean) => map.countries.map((c, i) => {
    const v = c.a2 ? by.get(c.a2) : undefined
    const on = c.a2 === pick
    return (
      <path key={i} d={c.d} onMouseEnter={v && !inset ? set(c.a2!) : undefined} onClick={v ? set(c.a2!) : undefined}
        style={{ fill: v ? heatAt(v) : "var(--sv-map-none)", stroke: on ? "var(--sv-ink)" : "var(--sv-surface)", strokeWidth: on ? 1.3 : 0.5, cursor: v ? "pointer" : "default" }}
        vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    )
  })
  const dots = (scale: number) => map.dots.filter((d) => by.has(d.a2)).map((d) => (
    <circle key={d.a2} cx={d.x} cy={d.y} r={(5 + by.get(d.a2)! * 2) / scale} onMouseEnter={set(d.a2)} onClick={set(d.a2)}
      style={{ fill: heatAt(by.get(d.a2)!), stroke: d.a2 === pick ? "var(--sv-ink)" : "var(--sv-surface)", cursor: "pointer" }} strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
  ))
  const S = 2.2, IW = 214, IH = 156, IX = 14, IY = MAP_H - IH - 18

  return (
    <div className={withList ? "sv2 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_300px] 2xl:grid-cols-[minmax(0,1fr)_360px] 2xl:gap-6" : "sv2"} style={{ background: "none" }}>
      <div className="grid min-w-0 content-start gap-3.5">
        <div className="sv-seg flex w-full md:hidden" role="group" aria-label={t("Map area", "Vùng bản đồ")}>
          {([["world", t("World", "Thế giới")], ["sea", t("Southeast Asia", "Đông Nam Á")]] as const).map(([k, l]) => (
            <button key={k} type="button" className="!flex-1" aria-pressed={zoom === k} onClick={() => setZoom(k)}>{l}</button>
          ))}
        </div>
        <div className="sv-rule relative overflow-hidden rounded-[18px] border px-1.5 pt-2.5 pb-2.5 sm:px-3.5 sm:pt-4.5 sm:pb-3" style={{ background: "var(--sv-surface)" }} onMouseLeave={() => setHi(null)}>
          <svg viewBox={sea ? `${SEA.x} ${SEA.y} ${SEA.w} ${SEA.h}` : `0 0 ${MAP_W} ${MAP_H}`} className="block h-auto w-full" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}
            role="img" aria-label={t("World map of the countries vnlogos is used in", "Bản đồ thế giới các quốc gia đang dùng vnlogos")}>
            <defs>
              <pattern id="cm-grid" width={24} height={24} patternUnits="userSpaceOnUse"><circle cx={1} cy={1} r={0.9} fill="var(--sv-line)" /></pattern>
              <clipPath id="cm-sea"><rect x={IX} y={IY} width={IW} height={IH} rx={12} /></clipPath>
            </defs>
            {!sea && <rect width={MAP_W} height={MAP_H} fill="url(#cm-grid)" />}
            <g key={sea ? "sea" : "world"} className="sv-in">{paths(false)}</g>
            {dots(sea ? 4.5 : 1)}
            {!sea && (
              <g className="hidden md:inline">
                <rect x={IX} y={IY} width={IW} height={IH} rx={12} fill="var(--sv-surface)" stroke="var(--sv-line)" />
                <g clipPath="url(#cm-sea)">
                  <g transform={`translate(${IX + IW / 2 - (SEA.x + SEA.w / 2) * S} ${IY + IH / 2 + 6 - (SEA.y + SEA.h / 2) * S}) scale(${S})`}>{paths(true)}{dots(S)}</g>
                </g>
                <text x={IX + 10} y={IY + 16} fontSize={10} fill="var(--sv-ink-3)" stroke="var(--sv-surface)" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" className="sv-mono uppercase">{t("Southeast Asia", "Đông Nam Á")}</text>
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
              style={{ left: `${(at.x / MAP_W) * 100}%`, top: `${(at.y / MAP_H) * 100}%`, transform: `translate(${at.x > 760 ? "-88%" : at.x < 180 ? "-12%" : "-50%"}, calc(-100% - 14px))`, background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }}>
              <div className="sv-mono text-[10.5px] opacity-70">{pick}</div>
              <div className="flex items-center gap-2 text-[15px] font-semibold"><Flag code={pick} size={24} />{name}</div>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1.5 pt-3 text-xs" style={{ color: "var(--sv-ink-3)" }}>
            <span className="flex flex-1 items-center gap-2.5 sm:flex-none">{t("fewer visits", "ít lượt")}<span className="h-2 flex-1 rounded-full sm:w-44 sm:flex-none" style={{ background: "linear-gradient(90deg, var(--sv-map-lo), var(--sv-map-mid) 45%, var(--sv-red) 80%, var(--sv-heat-hi))" }} />{t("more visits", "nhiều lượt")}</span>
            <span className="hidden items-center gap-2 sm:flex"><span className="size-3 rounded-[3px]" style={{ background: "var(--sv-map-none)" }} />{t("no visits yet", "chưa có lượt xem")}</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-3 md:hidden" style={{ background: "var(--sv-tip)", color: "var(--sv-tip-ink)" }} aria-live="polite">
          <Flag code={pick} size={28} /><span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{name}</span><span className="sv-mono text-[10.5px] opacity-70">{pick}</span>
        </div>
      </div>
      {/* Every country; from lg up the list is as tall as the map and scrolls inside its card. */}
      {withList && <div className="sv-card relative max-lg:h-[320px]">
        <div className="sv-scroll absolute inset-2 grid content-start gap-0.5 overflow-y-auto overscroll-contain pr-1 sm:inset-3" tabIndex={0} role="group" aria-label={t("Where vnlogos is used", "Người dùng vnlogos đến từ đâu")}>
          {list.map((r) => (
            <button key={r.k} type="button" onMouseEnter={set(r.k)} onClick={set(r.k)}
              className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2.5 text-left transition-colors" style={{ background: r.k === pick ? "var(--sv-sunk)" : "transparent" }}>
              <Flag code={r.k} /><span className="min-w-0 flex-1 truncate text-sm font-medium">{r.name}</span>
              <span className="size-2.5 flex-none rounded-full" style={{ background: heatAt(r.s / 10) }} />
            </button>
          ))}
        </div>
      </div>}
    </div>
  )
}
