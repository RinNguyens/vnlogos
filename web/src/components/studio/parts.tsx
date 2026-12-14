// Shared pieces of the Studio page: the section frame, the stage a tool draws on, the controls
// beside it, and the export row (copy SVG, copy CSS, download).
import { useId, type ReactNode } from "react"
import { DownloadIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { copyText } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function Tool({ id, n, title, lead, children }: { id: string; n: string; title: ReactNode; lead: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="scroll-mt-32 border-t px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mb-7 max-w-[44rem]">
        <span className="eyebrow mb-3">{n}</span>
        <h2 id={`h-${id}`} className="mb-2 text-[clamp(24px,3vw,34px)] leading-[1.1] font-[650] tracking-[-0.03em] text-balance">{title}</h2>
        <p className="max-w-[38em] text-pretty text-muted-foreground">{lead}</p>
      </div>
      {children}
    </section>
  )
}

/** A named piece inside a tool: small heading, then the demo. */
export function Piece({ title, note, children, className }: { title: ReactNode; note?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <h3 className="mb-1 text-[15px] font-semibold">{title}</h3>
      {note && <p className="mb-3 max-w-[40em] text-sm text-muted-foreground">{note}</p>}
      {children}
    </div>
  )
}

export function Stage({ className, children, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("relative overflow-hidden rounded-xl border bg-card", className)} {...props}>{children}</div>
}

/** Stage on the left, controls on the right (stacked on a phone). */
export function Bench({ stage, children }: { stage: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0">{stage}</div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  )
}

export function Range({ label, value, min, max, step = 1, unit = "", onChange }: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void
}) {
  // The label names the slider by id: wrapped round both, it would name the <output>, which comes first.
  const id = useId()
  return (
    <div className="text-[13px]">
      <span className="mb-1 flex justify-between"><label htmlFor={id}>{label}</label><output htmlFor={id} className="font-mono text-xs text-muted-foreground tabular-nums">{value}{unit}</output></span>
      <input id={id} type="range" className="st-range w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </div>
  )
}

export function Chips<TValue extends string>({ label, value, options, onChange }: {
  label: string; value: TValue; options: [TValue, string][]; onChange: (v: TValue) => void
}) {
  return (
    <fieldset className="text-[13px]">
      <legend className="mb-1.5">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map(([v, name]) => (
          <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}
            className="rounded-lg border border-input px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-gold aria-pressed:bg-accent aria-pressed:text-foreground">
            {name}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function Swatches({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <fieldset className="text-[13px]">
      <legend className="mb-1.5">{label}</legend>
      <div className="flex flex-wrap items-center gap-1.5">
        {options.map((c) => (
          <button key={c} type="button" aria-pressed={c === value} aria-label={c} title={c} onClick={() => onChange(c)}
            className="size-7 rounded-full border border-input ring-offset-2 ring-offset-background aria-pressed:ring-2 aria-pressed:ring-gold" style={{ background: c }} />
        ))}
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className="size-7 cursor-pointer rounded-full border border-input bg-transparent p-0" />
      </div>
    </fieldset>
  )
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-[13px]">
      <input type="checkbox" className="size-4 accent-[var(--gold)]" checked={checked} onChange={(e) => onChange(e.target.checked)} />{label}
    </label>
  )
}

export const svgDataUri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27").replace(/"/g, "%22")}")`

function save(name: string, text: string) {
  const a = document.createElement("a")
  a.href = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

/** Copy SVG, copy CSS (when the art tiles as a background), download. */
export function Export({ name, svg, css }: { name: string; svg: () => string; css?: () => string }) {
  const t = useT()
  const copy = (text: string) => copyText(text, t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."))
  return (
    <div className="mt-1 flex flex-wrap gap-2 border-t pt-4">
      <Button variant="outline" size="sm" onClick={() => copy(svg())}>{t("Copy SVG", "Chép SVG")}</Button>
      {css && <Button variant="outline" size="sm" onClick={() => copy(css())}>{t("Copy CSS", "Chép CSS")}</Button>}
      <Button size="sm" onClick={() => save(`${name}.svg`, svg())}><DownloadIcon />{t("Download", "Tải về")}</Button>
    </div>
  )
}
