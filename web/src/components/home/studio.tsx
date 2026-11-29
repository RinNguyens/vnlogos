// Logo Studio: one SVG string drives the preview, the SVG and PNG downloads, and the HTML.
// It takes only the drawings made for vnlogos (dishes and line icons): brand and bank logos
// belong to their owners and are shown as they made them.
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { DownloadIcon, SearchIcon } from "lucide-react"
import { Sec, SecHead } from "@/components/home/section"
import { CodeBlock } from "@/components/site/code"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { saveFile } from "@/lib/actions"
import { CDN, dishById, items, lineById, maskVar, search, type Item } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const S = 512 // the drawing's own size; sliders are in these units
const LINE_BG = "#F6EEDF", LINE_INK = "#B04A17"
const PX = [128, 256, 512, 1024] as const
const START = ["pho-bo", "line:chua-mot-cot", "bun-bo-hue", "line:ao-dai-hue", "banh-mi-hoi-an", "line:chua-cau-hoi-an", "com-tam", "line:cho-ben-thanh", "ca-phe-sua-da", "line:trang-an", "banh-xeo", "line:den-long-hoi-an"]

// What can be restyled, and how each kind behaves.
const pickable = items.filter((it) => it.kind === "dish" || it.kind === "line")
const byKey = new Map(pickable.map((it) => [it.key, it]))
const start = START.map((k) => byKey.get(k)).filter((x): x is Item => !!x)
type Kind = { file: string; bg: string; tint?: string; line?: boolean; pad: number }
function kindOf(it: Item): Kind {
  if (it.kind === "dish") { const d = dishById.get(it.id)!; return { file: d.logos.icon.file, bg: d.background, pad: 8 } }
  return { file: lineById.get(it.id)!.logo.file, bg: LINE_BG, tint: LINE_INK, line: true, pad: 20 }
}

type State = { tint: string; bg: string; radius: number; pad: number; border: number; bcolor: string; stroke: number }
type Art = { text: string; uri: string }

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)
const n = (v: number) => +v.toFixed(2)
const lineInner = (text: string) => text.replace(/<\?xml[^>]*>/, "").replace(/<title>[\s\S]*?<\/title>/, "").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").trim()

// Files, loaded once each: the SVG as text and as a data URL (an SVG drawn as an image can't fetch).
const cache = new Map<string, Promise<Art>>()
function load(file: string) {
  if (!cache.has(file)) {
    const p = fetch(`/logos/${file}`).then(async (r) => {
      if (!r.ok) throw new Error(file)
      const text = await r.text()
      return { text, uri: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}` }
    })
    p.catch(() => cache.delete(file))
    cache.set(file, p)
  }
  return cache.get(file)!
}

// Geometry shared by the SVG and the HTML.
function geo(st: State) {
  const b = st.border, rx = (st.radius / 100) * S, inner = S - 2 * b, pad = (st.pad / 100) * inner, size = inner - 2 * pad
  return { b, rx, pad, size, x: b + pad }
}
const tintOf = (st: State, k: Kind) => st.tint || k.tint || ""
const groundOf = (st: State, k: Kind) => (st.bg === "none" ? "none" : st.bg || k.bg)

function toSvg(st: State, k: Kind, it: Item, art: Art) {
  const g = geo(st), bg = groundOf(st, k), tint = tintOf(st, k)
  const frame = `<rect x="${n(g.b / 2)}" y="${n(g.b / 2)}" width="${n(S - g.b)}" height="${n(S - g.b)}" rx="${n(Math.max(0, g.rx - g.b / 2))}" fill="${bg}"${g.b ? ` stroke="${st.bcolor}" stroke-width="${g.b}"` : ""}/>`
  const logo = k.line
    ? `<svg x="${n(g.x)}" y="${n(g.x)}" width="${n(g.size)}" height="${n(g.size)}" viewBox="0 0 24 24" fill="none" stroke="${tint}" stroke-width="${st.stroke}" stroke-linecap="round" stroke-linejoin="round">${lineInner(art.text).replace(/currentColor/g, tint)}</svg>`
    : `<image x="${n(g.x)}" y="${n(g.x)}" width="${n(g.size)}" height="${n(g.size)}" preserveAspectRatio="xMidYMid meet" href="${art.uri}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><title>${esc(it.name)}</title>${frame}${logo}</svg>`
}

// The same tile as plain HTML at 128 px, pointing at the files on the CDN.
function toHtml(st: State, k: Kind, it: Item, art: Art) {
  const g = geo(st), r = 128 / S, px = (v: number) => `${n(v * r)}px`, bg = groundOf(st, k), name = esc(it.name), tint = tintOf(st, k)
  const css = ["width:128px; height:128px; box-sizing:border-box;", `display:grid; place-items:center;${g.pad ? ` padding:${px(g.pad)};` : ""}`]
  const look = [bg !== "none" && `background:${bg};`, g.b && `border:${px(g.b)} solid ${st.bcolor};`, g.rx && `border-radius:${g.rx >= S / 2 ? "50%" : px(g.rx)};`, "overflow:hidden"].filter(Boolean).join(" ")
  css.push(look)
  const inside = k.line
    ? `  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"\n    stroke="${tint}" stroke-width="${st.stroke}" stroke-linecap="round"\n    stroke-linejoin="round" role="img" aria-label="${name}">\n    ${lineInner(art.text).replace(/currentColor/g, tint).replace(/>\s*</g, ">\n    <")}\n  </svg>`
    : `  <img src="${CDN}/logos/${k.file}"\n    alt="${name}" style="width:100%; height:100%; object-fit:contain">`
  return `<div style="${css[0]}\n  ${css[1]}\n  ${css[2]}">\n${inside}\n</div>`
}

// ---- Small parts.
const SW = "relative size-[26px] flex-none rounded-full p-0 shadow-[inset_0_0_0_1px_rgb(127_127_127/.35)] transition-transform outline-none hover:scale-110 active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50"
const SW_ON = "shadow-[inset_0_0_0_1px_rgb(127_127_127/.35),0_0_0_2px_var(--background),0_0_0_4px_var(--gold)]"
const RAINBOW: CSSProperties = { background: "conic-gradient(#e33, #ec3, #3c5, #3be, #44e, #c3c, #e33)" }

function Tip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function Swatch({ color, label, on, onClick, own, none }: { color: string; label: string; on: boolean; onClick: () => void; own?: boolean; none?: boolean }) {
  const style: CSSProperties = none
    ? { background: "linear-gradient(135deg, transparent 46%, var(--vermilion) 46% 54%, transparent 54%), var(--plate)" }
    : { background: color || "transparent" }
  return (
    <Tip label={label}>
      <button
        type="button" aria-pressed={on} aria-label={label} onClick={onClick} style={style}
        className={cn(SW, on && SW_ON, own && "after:absolute after:inset-[7px] after:rounded-full after:border-[1.5px] after:border-white after:mix-blend-difference after:content-['']")}
      />
    </Tip>
  )
}

function ColourPick({ value, label, tip, on, onChange, className }: { value: string; label: string; tip: string; on: boolean; onChange: (v: string) => void; className?: string }) {
  return (
    <Tip label={tip}>
      <label className={cn(SW, "inline-grid overflow-hidden focus-within:ring-3 focus-within:ring-ring/50", on && SW_ON, className)} style={RAINBOW}>
        <input type="color" value={value} aria-label={label} onChange={(e) => onChange(e.target.value)} className="size-full cursor-pointer border-0 p-0 opacity-0" />
      </label>
    </Tip>
  )
}

function Row({ label, children, hidden, id }: { label: string; children: ReactNode; hidden?: boolean; id?: string }) {
  if (hidden) return null
  return (
    <div id={id} className="flex min-h-[46px] flex-wrap items-center gap-x-3 gap-y-2 py-2 sm:py-1">
      <span className="w-full flex-none text-[13px] font-medium text-secondary-foreground sm:w-[86px]">{label}</span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

/** A shadcn Slider whose thumb is named by the row label (the shadcn wrapper doesn't pass aria-label to the thumb). */
function Range({ label, value, min, max, step = 1, unit = "", onChange, extra }: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void; extra?: ReactNode
}) {
  const id = useId()
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const thumb = box.current?.querySelector("[role=slider]")
    thumb?.setAttribute("aria-labelledby", id)
    thumb?.setAttribute("aria-valuetext", `${value}${unit}`)
  })
  return (
    <div className="flex min-h-[46px] flex-wrap items-center gap-x-3 gap-y-2 py-2 sm:py-1">
      <span id={id} className="w-full flex-none text-[13px] font-medium text-secondary-foreground sm:w-[86px]">{label}</span>
      <div ref={box} className="flex min-w-[120px] flex-1 items-center">
        <Slider value={[value]} min={min} max={max} step={step} onValueChange={([v]) => onChange(v)} className="py-2 [&_[data-slot=slider-range]]:bg-gold [&_[data-slot=slider-thumb]]:size-4 [&_[data-slot=slider-thumb]]:border-gold" />
      </div>
      <output className="w-10 text-right font-mono text-xs text-muted-foreground tabular-nums" aria-hidden="true">{value}{unit}</output>
      {extra}
    </div>
  )
}

// ---- The studio.
export function LogoStudio() {
  const t = useT()
  const [it, setIt] = useState<Item>(start[0])
  const k = useMemo(() => kindOf(it), [it])
  const [st, setSt] = useState<State>({ tint: "", bg: "", radius: 22, pad: k.pad, border: 0, bcolor: "#e7b14c", stroke: 1.75 })
  const [px, setPx] = useState(512)
  const [q, setQ] = useState("")
  const [art, setArt] = useState<{ file: string; art: Art } | null>(null)
  const [url, setUrl] = useState("")
  const set = (p: Partial<State>) => setSt((s) => ({ ...s, ...p }))

  function pick(next: Item) {
    setIt(next)
    setSt((s) => ({ ...s, tint: "", bg: "", pad: kindOf(next).pad }))
  }

  // The drawing for the picked icon, fetched on the client.
  useEffect(() => {
    let live = true
    load(k.file).then((a) => { if (live) setArt({ file: k.file, art: a }) }).catch(() => {})
    return () => { live = false }
  }, [k.file])
  const ready = art && art.file === k.file ? art.art : null
  const svg = useMemo(() => (ready ? toSvg(st, k, it, ready) : ""), [ready, st, k, it])
  const html = useMemo(() => (ready ? toHtml(st, k, it, ready) : ""), [ready, st, k, it])

  // One object URL feeds the big preview, the six small ones and the PNG.
  useEffect(() => {
    if (!svg) return
    const u = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
    setUrl(u)
    return () => { setTimeout(URL.revokeObjectURL, 1000, u) }
  }, [svg])

  const found = q.trim() ? search(q, pickable).slice(0, 12) : start
  const key = it.key
  const fileName = key.replace(":", "-")
  const shape = st.radius <= 0 ? "square" : st.radius >= 50 ? "circle" : "rounded"
  const TINTS: [string, string][] = [["#FFFFFF", t("White", "Trắng")], ["#17120E", t("Ink", "Mực")], ["#DA251D", t("Red", "Đỏ")], ["#E7B14C", t("Gold", "Vàng")], ["#0A8FD1", t("Blue", "Xanh dương")], ["#2F7D4F", t("Green", "Xanh lá")]]
  const GROUNDS: [string, string][] = [["#FFFFFF", t("White", "Trắng")], ["#F6EEDF", t("Cream", "Kem")], ["#17120E", t("Ink", "Mực")], ["#DA251D", t("Red", "Đỏ")], ["#FFCD00", t("Yellow", "Vàng")], ["#0E3B2E", t("Forest", "Xanh rêu")]]
  const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase()
  const tintListed = st.tint === "" || TINTS.some(([c]) => same(c, st.tint))
  const bgListed = st.bg === "" || st.bg === "none" || GROUNDS.some(([c]) => same(c, st.bg))

  async function savePng() {
    if (!url) return
    const img = new Image()
    img.src = url
    await img.decode()
    const c = document.createElement("canvas")
    c.width = c.height = px
    c.getContext("2d")!.drawImage(img, 0, 0, px, px)
    c.toBlob((b) => { if (b) saveFile(b, `${fileName}-${px}.png`, ["download", key]) }, "image/png")
  }
  const saveSvg = () => { if (svg) saveFile(new Blob([svg], { type: "image/svg+xml" }), `${fileName}.svg`, ["download", key]) }

  const small = (bg: string, cls: string) => (
    <span className={cn("flex h-[84px] items-center justify-center gap-[18px] rounded-xl border", cls)} style={{ background: bg }}>
      {[56, 36, 22].map((s) => url
        ? <img key={s} src={url} alt="" width={s} height={s} style={{ width: s, height: s }} />
        : <span key={s} className="rounded-md bg-current opacity-10" style={{ width: s, height: s }} />)}
    </span>
  )

  return (
    <Sec id="studio" aria-labelledby="studio-title">
      <SecHead
        id="studio-title" eyebrow="Logo Studio"
        title={t("Make an icon your own", "Chỉnh icon theo ý bạn")}
        lead={t(
            "Pick a dish or a line icon drawn for vnlogos, then set its colour, background, shape and border. Take it away as SVG or PNG, or copy the HTML. Brand and bank logos belong to their owners, so they stay as they are and are not in the studio.",
            "Chọn một món ăn hoặc line icon vẽ riêng cho vnlogos, rồi đổi màu, nền, hình dạng và viền. Tải về dạng SVG hoặc PNG, hoặc chép mã HTML. Logo thương hiệu và ngân hàng thuộc về chủ sở hữu nên được giữ nguyên, không chỉnh ở đây.",
          )}
      />

      <div id="ls" className="grid items-start gap-8 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Preview and downloads */}
        <div className="grid gap-3.5 min-[900px]:sticky min-[900px]:top-[84px]">
          <div
            className="grid aspect-[1.15] place-items-center overflow-hidden rounded-2xl border"
            style={{ background: "repeating-conic-gradient(color-mix(in srgb, var(--foreground) 5%, transparent) 0 25%, transparent 0 50%) 0 0 / 22px 22px, radial-gradient(70% 70% at 50% 45%, color-mix(in srgb, var(--gold) 9%, var(--panel)), var(--panel))" }}
          >
            {url
              ? <img key="big" src={url} alt={t(`${it.name}, restyled in Logo Studio`, `${it.name}, chỉnh trong Logo Studio`)} width={280} height={280} className="aspect-square h-auto w-[min(280px,62%)] drop-shadow-[0_22px_30px_rgb(0_0_0/.28)] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95" />
              : <span className="aspect-square w-[min(280px,62%)] animate-pulse rounded-[22%] bg-foreground/5" aria-hidden="true" />}
          </div>
          <div className="grid grid-cols-2 gap-2" aria-hidden="true">
            {small("#ffffff", "text-black")}
            {small("#141110", "text-white")}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToggleGroup
              type="single" variant="outline" spacing={0} value={String(px)} onValueChange={(v) => v && setPx(+v)}
              aria-label={t("PNG size", "Cỡ PNG")} className="w-full sm:mr-auto sm:w-auto"
            >
              {PX.map((p) => <ToggleGroupItem key={p} value={String(p)} className="flex-1 font-mono text-xs data-[state=on]:bg-gold/15 data-[state=on]:text-foreground sm:flex-none">{p}</ToggleGroupItem>)}
            </ToggleGroup>
            <Button variant="outline" className="flex-1 sm:flex-none" onClick={savePng} disabled={!url}><DownloadIcon />PNG</Button>
            <Button className="flex-1 sm:flex-none" onClick={saveSvg} disabled={!svg}><DownloadIcon />SVG</Button>
          </div>
        </div>

        {/* Controls */}
        <div className="grid min-w-0 gap-4">
          <div className="grid gap-2.5">
            <InputGroup className="h-[42px] rounded-xl">
              <InputGroupAddon><SearchIcon /></InputGroupAddon>
              <label htmlFor="ls-q" className="sr-only">{t("Find a dish or line icon", "Tìm món ăn hoặc line icon")}</label>
              <InputGroupInput
                id="ls-q" type="search" value={q} autoComplete="off" spellCheck={false}
                placeholder={t("Find a dish or icon: phở, áo dài, hội an…", "Tìm món ăn hoặc icon: phở, áo dài, hội an…")}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (found[0]) pick(found[0]) } else if (e.key === "Escape") setQ("") }}
              />
            </InputGroup>
            <div id="ls-picks" role="group" aria-label={t("Icons to restyle", "Icon để chỉnh")} className="flex min-h-[34px] flex-wrap gap-1.5">
              {found.length ? found.map((p) => (
                <Toggle
                  key={p.key} variant="outline" pressed={p.key === key} onPressedChange={() => pick(p)}
                  className="h-[34px] max-w-[220px] gap-[7px] rounded-[9px] bg-card pr-[11px] pl-[5px] text-[12.5px] font-normal text-secondary-foreground hover:text-foreground active:scale-[.97] data-[state=on]:border-gold data-[state=on]:bg-gold/12 data-[state=on]:text-foreground"
                >
                  {p.kind === "line"
                    ? <span className="mask-art size-6 flex-none text-foreground" style={maskVar(p.line!)} aria-hidden="true" />
                    : <img src={p.img} alt="" loading="lazy" width={24} height={24} className="size-6 flex-none rounded-md object-cover" style={{ background: p.bg }} />}
                  <span className="truncate">{p.name}</span>
                </Toggle>
              )) : <p className="m-0 self-center text-[13px] text-muted-foreground">{t(`No dish or line icon matches “${q}”.`, `Không có món ăn hay line icon nào khớp “${q}”.`)}</p>}
            </div>
          </div>

          <div className="grid divide-y rounded-[14px] border bg-panel px-3.5 py-1.5">
            <Row id="ls-tint-row" label={t("Colour", "Màu nét")} hidden={!k.line}>
              <Swatch own color={k.tint || ""} label={t("The icon's own colour", "Màu gốc của icon")} on={st.tint === ""} onClick={() => set({ tint: "" })} />
              {TINTS.map(([c, l]) => <Swatch key={c} color={c} label={l} on={same(c, st.tint)} onClick={() => set({ tint: c })} />)}
              <ColourPick value={st.tint && st.tint.length === 7 ? st.tint.toLowerCase() : "#ffffff"} label={t("Any logo colour", "Chọn màu logo")} tip={t("Any colour", "Màu bất kỳ")} on={!tintListed} onChange={(v) => set({ tint: v })} />
            </Row>
            <Row label={t("Background", "Nền")}>
              <Swatch own color={k.bg} label={t("The drawing's own colour", "Màu gốc của hình")} on={st.bg === ""} onClick={() => set({ bg: "" })} />
              {GROUNDS.map(([c, l]) => <Swatch key={c} color={c} label={l} on={same(c, st.bg)} onClick={() => set({ bg: c })} />)}
              <Swatch none color="" label={t("No background", "Không nền")} on={st.bg === "none"} onClick={() => set({ bg: "none" })} />
              <ColourPick value={st.bg.length === 7 ? st.bg.toLowerCase() : "#ffffff"} label={t("Any background colour", "Chọn màu nền")} tip={t("Any colour", "Màu bất kỳ")} on={!bgListed} onChange={(v) => set({ bg: v })} />
            </Row>
            <Row label={t("Shape", "Hình")}>
              <ToggleGroup
                type="single" variant="outline" spacing={0} value={shape} aria-label={t("Shape", "Hình dạng")}
                onValueChange={(v) => { if (v) set({ radius: { square: 0, rounded: 22, circle: 50 }[v as "square"] }) }}
              >
                {([["square", t("Square", "Vuông")], ["rounded", t("Rounded", "Bo góc")], ["circle", t("Circle", "Tròn")]] as const).map(([v, l]) => (
                  <ToggleGroupItem key={v} value={v} className="px-3 text-[13px] data-[state=on]:bg-gold/15 data-[state=on]:text-foreground">{l}</ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Row>
            {st.radius > 0 && st.radius < 50 && <Range label={t("Corners", "Bo góc")} value={st.radius} min={0} max={50} unit="%" onChange={(v) => set({ radius: v })} />}
            <Range label={t("Padding", "Lề trong")} value={st.pad} min={0} max={40} unit="%" onChange={(v) => set({ pad: v })} />
            <Range
              label={t("Border", "Viền")} value={st.border} min={0} max={48} step={2} onChange={(v) => set({ border: v })}
              extra={<ColourPick className="ml-1" value={st.bcolor} label={t("Border colour", "Màu viền")} tip={t("Border colour", "Màu viền")} on={false} onChange={(v) => setSt((s) => ({ ...s, bcolor: v, border: s.border || 8 }))} />}
            />
            {k.line && <Range label={t("Stroke", "Nét")} value={st.stroke} min={1} max={3} step={0.25} onChange={(v) => set({ stroke: v })} />}
          </div>

          <CodeBlock title="logo.html" code={html} track={["copy-code", key]} />
        </div>
      </div>
    </Sec>
  )
}
