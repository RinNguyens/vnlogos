// The Customise rows under a line icon's preview, on the stage's tray: stroke colour and a drop
// shadow, remembered per browser under "vn-tune". The page applies them to the preview, Copy SVG, the downloads, the
// source panel and the React code (see svg.ts).
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { TUNE_COLOURS, TUNE_DEF, type Tune } from "@/components/logo/svg"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** The saved choice, read after the page has shown (the prerendered HTML has the defaults). */
export function useTune(): [Tune, (next: Tune) => void] {
  const [T, setT] = useState<Tune>(TUNE_DEF)
  useEffect(() => {
    try { setT({ ...TUNE_DEF, ...JSON.parse(localStorage.getItem("vn-tune") || "{}") }) } catch { /* none */ }
  }, [])
  const set = (next: Tune) => {
    setT(next)
    try { localStorage.setItem("vn-tune", JSON.stringify(next)) } catch { /* none */ }
  }
  return [T, set]
}

/** shadcn's Slider has no label on its thumb: give it one. */
function NamedSlider({ label, ...props }: React.ComponentProps<typeof Slider> & { label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.querySelector("[role=slider]")?.setAttribute("aria-label", label) }, [label])
  return <div ref={ref} className="contents"><Slider {...props} /></div>
}

const ROW = "flex min-h-9 flex-wrap items-center gap-x-3 gap-y-2.5"
const LABEL = "w-[52px] flex-none text-sm leading-none font-semibold text-muted-foreground"

export function TunePanel({ T, set }: { T: Tune; set: (next: Tune) => void }) {
  const t = useT()
  const custom = Boolean(T.color) && !TUNE_COLOURS.includes(T.color)
  const sliders: [("x" | "y" | "blur" | "opacity"), string, number, number, number][] = [
    ["x", "X", -4, 4, 0.25], ["y", "Y", -4, 4, 0.25], ["blur", t("Blur", "Nhoè"), 0, 6, 0.25], ["opacity", t("Opacity", "Độ đậm"), 0, 100, 5],
  ]
  return (
    <div className="grid gap-2 px-[19px] pt-2 pb-2.5">
      <div className={ROW}>
        <span className={LABEL}>{t("Colour", "Màu")}</span>
        <div role="group" aria-label={t("Stroke colour", "Màu nét")} className="flex flex-wrap items-center gap-[7px]">
          <button type="button" className="lg-sw is-auto" aria-pressed={!T.color} onClick={() => set({ ...T, color: "" })}
            title={t("Text colour (currentColor)", "Màu chữ (currentColor)")} aria-label={t("Text colour", "Màu chữ")} />
          {TUNE_COLOURS.map((c) => (
            <button key={c} type="button" className="lg-sw" aria-pressed={T.color === c} onClick={() => set({ ...T, color: c })}
              style={{ "--c": c } as React.CSSProperties} title={c} aria-label={c} />
          ))}
          <label className={cn("lg-sw is-pick", custom && "is-on")} title={t("Any colour", "Màu bất kỳ")}>
            <input type="color" value={T.color ? T.color.toLowerCase() : "#a8541f"} aria-label={t("Pick a stroke colour", "Chọn màu nét")}
              onChange={(e) => set({ ...T, color: e.target.value.toUpperCase() })} />
          </label>
        </div>
        <code className="font-mono text-[12.5px] text-muted-foreground tabular-nums sm:ml-auto">{T.color || "currentColor"}</code>
      </div>
      <div className={ROW}>
        <span className={LABEL}>{t("Shadow", "Bóng")}</span>
        <div className="flex items-center gap-2">
          <Switch id="tune-shadow" checked={T.shadow} onCheckedChange={(v) => set({ ...T, shadow: v })} />
          <Label htmlFor="tune-shadow" className="text-sm font-semibold text-foreground">{t("Drop shadow", "Đổ bóng")}</Label>
        </div>
        {T.shadow && (
          <label className="lg-sw is-pick" title={t("Shadow colour", "Màu bóng")}>
            <input type="color" value={T.sc.toLowerCase()} aria-label={t("Pick a shadow colour", "Chọn màu bóng")}
              onChange={(e) => set({ ...T, sc: e.target.value.toUpperCase() })} />
          </label>
        )}
        <Button variant="ghost" size="sm" className="ml-auto h-[34px] rounded-xl bg-card px-3 text-[13px] font-semibold text-foreground hover:bg-accent pointer-coarse:h-10" onClick={() => set({ ...TUNE_DEF })}>{t("Reset", "Đặt lại")}</Button>
      </div>
      {T.shadow && (
        <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2 sm:pl-16">
          {sliders.map(([k, label, min, max, step]) => (
            <div key={k} className="grid min-h-8 grid-cols-[54px_minmax(0,1fr)_40px] items-center gap-2.5 text-[13px] font-medium text-muted-foreground">
              <span>{label}</span>
              <NamedSlider label={label} min={min} max={max} step={step} value={[T[k]]} onValueChange={([v]) => set({ ...T, [k]: v })} />
              <output className="text-right font-mono text-xs text-foreground tabular-nums">{T[k]}{k === "opacity" ? "%" : ""}</output>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
