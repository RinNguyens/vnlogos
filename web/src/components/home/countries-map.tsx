// The two cards of the "countries" section: the globe (globe.ts) with its Globe/Map switch, the name
// of the country it points at and the key to the shades; and the list of every country with its flag.
// A row turns the globe to its country.
import { useEffect, useMemo, useRef, useState } from "react"
import { flagOf } from "@/components/stats/flags"
import { FOCUS } from "@/components/logo/controls"
import { LOCALE, useLang, useT } from "@/lib/i18n"
import { useTheme } from "@/lib/theme"
import { cn } from "@/lib/utils"
import { shadeOf, startGlobe, type Globe, type Ink } from "./globe"
import { reducedMotion } from "./section"
import { useOnScreen } from "./motion"

/** A country (ISO alpha-2) and its shade, 1 to 10. */
export type Shade = { k: string; s: number }

// The page's own greys: a country runs from mid grey to ink, one with no visit stays close to the sea.
const INK: Record<"light" | "dark", Ink> = {
  light: { sea: "#f1f1f1", line: "#e3e3e3", none: "#dcdcdc", edge: "#ffffff", low: [172, 172, 172], high: [23, 23, 23], mark: "#171717" },
  dark: { sea: "#1f1f1f", line: "#303030", none: "#3d3d3d", edge: "#2a2a2a", low: [110, 110, 110], high: [245, 245, 245], mark: "#f5f5f5" },
}
const CARD = "relative min-h-0 min-w-0 overflow-hidden rounded-[26px] bg-card"

function Flag({ code, className }: { code: string; className?: string }) {
  const src = flagOf(code)
  const box = cn("h-[15px] w-5 flex-none rounded-[3px] object-cover shadow-[0_0_0_1px_rgb(0_0_0/.12)]", className)
  return src ? <img src={src} alt="" width={20} height={15} loading="lazy" decoding="async" className={box} /> : <span aria-hidden="true" className={cn(box, "bg-well")} />
}

export default function CountriesMap({ rows }: { rows: Shade[] }) {
  const t = useT()
  const lang = useLang()
  const theme = useTheme()
  const [box, live] = useOnScreen<HTMLDivElement>("0px")
  const canvas = useRef<HTMLCanvasElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  const globe = useRef<Globe | null>(null)
  const first = useRef(theme)
  const [flat, setFlat] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const list = useMemo(() => {
    // Full names ("Hoa Kỳ", not "Mỹ"), but Hong Kong and Macao without "SAR China".
    const names = (style: "long" | "short") => new Intl.DisplayNames([LOCALE[lang]], { type: "region", style })
    const long = names("long"), short = names("short")
    return rows.map((r) => ({ ...r, name: (r.k === "HK" || r.k === "MO" ? short : long).of(r.k) ?? r.k }))
      .sort((a, b) => b.s - a.s || a.name.localeCompare(b.name, LOCALE[lang]))
  }, [rows, lang])

  useEffect(() => {
    if (!canvas.current) return
    const g = startGlobe(canvas.current, {
      shades: new Map(rows.map((r) => [r.k, r.s])), ink: INK[first.current], still: reducedMotion(),
      // Called on every frame: the label is moved by hand, and React hears only of a new country.
      onPick(p) {
        const el = tip.current, w = canvas.current?.clientWidth ?? 0
        if (el) {
          el.style.opacity = p ? "1" : "0"
          if (p) el.style.transform = `translate(${Math.max(el.offsetWidth / 2 + 8, Math.min(w - el.offsetWidth / 2 - 8, p.x)).toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, calc(-100% - 14px))`
        }
        if (p) setCode(p.code)
      },
    })
    globe.current = g
    return () => { g.stop(); globe.current = null }
  }, [rows])
  useEffect(() => globe.current?.play(live), [live, rows])
  useEffect(() => { first.current = theme; globe.current?.ink(INK[theme]) }, [theme])

  const name = list.find((r) => r.k === code)?.name
  const ink = INK[theme]
  return (
    <div ref={box} className="grid h-full grid-rows-[minmax(0,1fr)_300px] gap-2 md:grid-cols-[minmax(0,1fr)_320px] md:grid-rows-1">
      <div className={cn(CARD, "flex flex-col")}>
        <div role="group" aria-label={t("View", "Kiểu xem")} className="m-2.5 flex gap-0.5 self-start rounded-[16px] bg-well p-1">
          {[t("Globe", "Quả địa cầu"), t("Map", "Bản đồ")].map((label, i) => (
            <button key={i} type="button" aria-pressed={flat === (i === 1)} onClick={() => { setFlat(i === 1); globe.current?.view(i === 1) }}
              className={cn("h-9 rounded-[12px] px-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground dark:aria-pressed:bg-muted", FOCUS)}>{label}</button>
          ))}
        </div>
        <div className="relative min-h-0 flex-1">
          <canvas ref={canvas} role="img" aria-label={t(`World map: vnlogos.com has been opened from ${rows.length} countries and territories`, `Bản đồ thế giới: vnlogos.com đã được mở từ ${rows.length} quốc gia và vùng lãnh thổ`)}
            className={cn("absolute inset-0 size-full touch-pan-y select-none", flat ? "max-md:cursor-grab" : "cursor-grab", "data-grab:cursor-grabbing")} />
          <div ref={tip} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 flex items-center gap-2 rounded-[12px] bg-primary px-3 py-2 text-sm font-semibold whitespace-nowrap text-primary-foreground opacity-0 transition-opacity">
            {code && <Flag code={code} />}{name}
          </div>
        </div>
        <div className="flex items-center gap-2.5 px-5 pt-2 pb-4 text-[12.5px] leading-[18px] font-medium text-muted-foreground">
          {t("Fewer views", "Ít lượt xem")}
          <span aria-hidden="true" className="h-2 max-w-40 flex-1 rounded-full" style={{ background: `linear-gradient(90deg, ${[1, 3, 5, 7, 10].map((s) => shadeOf(s, ink)).join(", ")})` }} />
          {t("More views", "Nhiều lượt xem")}
        </div>
      </div>
      <div className={cn(CARD, "flex flex-col")}>
        <p className="flex items-baseline gap-2.5 px-5 pt-4 pb-3">
          <strong className="text-[32px] leading-10 font-bold tracking-[-0.8px]">{rows.length}</strong>
          <span className="text-sm leading-5 font-medium text-muted-foreground">{t("countries and territories", "quốc gia và vùng lãnh thổ")}</span>
        </p>
        <ul className="hp-lands min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2" aria-label={t("Countries and territories", "Quốc gia và vùng lãnh thổ")}>
          {list.map((r) => (
            <li key={r.k}>
              <button type="button" aria-pressed={r.k === code} onClick={() => globe.current?.focus(r.k)}
                className={cn("flex h-10 w-full items-center gap-3 rounded-[14px] px-3 text-left text-sm font-medium transition-colors hover:bg-well aria-pressed:bg-well aria-pressed:font-semibold", FOCUS)}>
                <Flag code={r.k} /><span className="min-w-0 flex-1 truncate">{r.name}</span>
                <span aria-hidden="true" className="size-2.5 flex-none rounded-full" style={{ background: shadeOf(r.s, ink) }} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
