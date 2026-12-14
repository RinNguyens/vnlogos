// Studio · the three visual editors: Background Studio, Seal maker and Texture Lab. Each one
// draws an SVG string from make.ts onto its stage and hands the same string to Copy and Download.
import { useEffect, useMemo, useState } from "react"
import { ShuffleIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { background, backgroundTile, seal, texture, type Frame, type Pattern, type Texture } from "@/components/studio/make"
import { Bench, Check, Chips, Export, Range, Stage, Swatches, Tool, svgDataUri } from "@/components/studio/parts"
import { lineById } from "@/lib/lines"
import { useT } from "@/lib/i18n"

const reseed = () => 1 + Math.floor(Math.random() * 9999)

// ---- Background Studio
const BG_PRESETS: Record<Pattern, { fg: string; bg: string; scale: number; weight: number; opacity: number }> = {
  "song-nuoc": { fg: "#2f6f8f", bg: "#f3f7f6", scale: 44, weight: 1.4, opacity: 0.55 },
  "gach-bong": { fg: "#a8462c", bg: "#f6eedf", scale: 72, weight: 1.6, opacity: 0.6 },
  "tho-cam": { fg: "#e7b14c", bg: "#1f1a2b", scale: 48, weight: 1.6, opacity: 0.8 },
  "trong-dong": { fg: "#c9973a", bg: "#16130d", scale: 56, weight: 1.2, opacity: 0.85 },
  cham: { fg: "#1c1b19", bg: "#faf8f4", scale: 56, weight: 1.6, opacity: 0.7 },
}

export function BackgroundStudio() {
  const t = useT()
  const [pattern, setPattern] = useState<Pattern>("trong-dong")
  const [o, setO] = useState(BG_PRESETS["trong-dong"])
  const [seed, setSeed] = useState(7)
  const opts = useMemo(() => ({ pattern, ...o, seed }), [pattern, o, seed])
  const svg = useMemo(() => background(opts), [opts])
  const pick = (p: Pattern) => { setPattern(p); setO(BG_PRESETS[p]) }
  const css = () => {
    const tl = backgroundTile(opts)
    return tl
      ? `background-color: ${o.bg};\nbackground-image: ${svgDataUri(tl.svg)};\nbackground-size: ${tl.w}px ${tl.h}px;`
      : `background: ${o.bg} ${svgDataUri(svg)} center / cover no-repeat;`
  }
  return (
    <Tool id="backgrounds" n="03 · Background Studio" title={t("Backgrounds from Vietnamese ornament", "Nền từ hoa văn Việt")}
      lead={t("Water waves from Lý–Trần stone, cement tile, highland brocade, the face of a Đông Sơn drum, and free stippling. Tune it, then take the SVG or the CSS.", "Sóng nước thời Lý–Trần, gạch bông, thổ cẩm, mặt trống đồng Đông Sơn và chấm tự do. Chỉnh xong thì lấy SVG hoặc CSS.")}>
      <Bench stage={
        <Stage className="aspect-[2/1] min-h-56 w-full" style={{ background: `${o.bg} ${svgDataUri(svg)} center / cover no-repeat` }}>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7" style={{ color: o.fg }}>
            <p className="text-[clamp(20px,3vw,32px)] leading-tight font-[650] tracking-tight">{t("Websites people remember", "Trang web người ta nhớ")}</p>
            <p className="mt-1 text-sm opacity-80">{t("Sample text, to judge the contrast.", "Chữ mẫu, để xem độ tương phản.")}</p>
          </div>
        </Stage>
      }>
        <Chips label={t("Pattern", "Hoa văn")} value={pattern} onChange={pick} options={[["trong-dong", t("Bronze drum", "Trống đồng")], ["song-nuoc", t("Water waves", "Sóng nước")], ["gach-bong", t("Cement tile", "Gạch bông")], ["tho-cam", t("Brocade", "Thổ cẩm")], ["cham", t("Stipple", "Chấm")]]} />
        <Swatches label={t("Line colour", "Màu nét")} value={o.fg} onChange={(fg) => setO({ ...o, fg })} options={["#c9973a", "#a8462c", "#2f6f8f", "#1c1b19", "#f6eedf"]} />
        <Swatches label={t("Ground", "Màu nền")} value={o.bg} onChange={(bg) => setO({ ...o, bg })} options={["#16130d", "#1f1a2b", "#f6eedf", "#f3f7f6", "#faf8f4"]} />
        <Range label={t("Size", "Cỡ")} value={o.scale} min={24} max={120} step={2} onChange={(scale) => setO({ ...o, scale })} />
        <Range label={t("Line weight", "Độ dày nét")} value={o.weight} min={0.6} max={4} step={0.2} onChange={(weight) => setO({ ...o, weight })} />
        <Range label={t("Strength", "Độ đậm")} value={o.opacity} min={0.1} max={1} step={0.05} onChange={(opacity) => setO({ ...o, opacity })} />
        {pattern === "cham" && <Button variant="outline" size="sm" className="self-start" onClick={() => setSeed(reseed())}><ShuffleIcon />{t("Scatter again", "Rắc lại")}</Button>}
        <Export name={`vnlogos-${pattern}`} svg={() => svg} css={css} />
      </Bench>
    </Tool>
  )
}

// ---- Seal maker
const ICONS = ["", "chua-mot-cot", "khue-van-cac", "trong-dong-ngoc-lu", "den-long-hoi-an", "cho-noi-cai-rang", "ngo-mon-hue"].filter((id) => !id || lineById.has(id))

function useIconBody(id: string) {
  const [body, setBody] = useState<Record<string, string>>({})
  useEffect(() => {
    if (!id || id in body) return
    let on = true
    fetch(`/logos/lines/${id}.svg`).then((r) => (r.ok ? r.text() : "")).then((s) => {
      const inner = s.replace(/<title>[\s\S]*?<\/title>/, "").match(/<svg[^>]*>([\s\S]*)<\/svg>/)?.[1].trim() ?? ""
      if (on) setBody((b) => ({ ...b, [id]: inner }))
    }).catch(() => {})
    return () => { on = false }
  }, [id, body])
  return id && id in body ? body[id] : ""
}

export function SealMaker() {
  const t = useT()
  const [top, setTop] = useState("Phở Thìn Lò Đúc")
  const [bottom, setBottom] = useState("Hà Nội · 1979")
  const [middle, setMiddle] = useState("")
  const [icon, setIcon] = useState("chua-mot-cot")
  const [frame, setFrame] = useState<Frame>("tron")
  const [ink, setInk] = useState("#b3261e")
  const [double, setDouble] = useState(true)
  const [worn, setWorn] = useState(18)
  const [seed, setSeed] = useState(11)
  const paper = "#f6eedf"
  const body = useIconBody(icon)
  const svg = useMemo(() => seal({ top, bottom, middle, icon: body, frame, ink, paper, double, worn, seed }), [top, bottom, middle, body, frame, ink, double, worn, seed])
  const field = "h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-gold"
  return (
    <Tool id="shapes" n="04 · Shape" title={t("Make a seal", "Tạo con dấu")}
      lead={t("A shop's name round the rim, a landmark in the middle, ink a little worn. For a menu, a label, a footer, a receipt.", "Tên quán chạy quanh viền, một địa danh ở giữa, mực hơi mòn. Dùng cho thực đơn, nhãn hàng, chân trang, hoá đơn.")}>
      <Bench stage={
        <Stage className="st-paper flex aspect-square max-h-[520px] w-full items-center justify-center p-6">
          <div role="img" aria-label={t(`Seal: ${top}, ${bottom}`, `Con dấu: ${top}, ${bottom}`)} className="aspect-square w-full max-w-[380px] -rotate-6 [&_svg]:size-full" dangerouslySetInnerHTML={{ __html: svg }} />
        </Stage>
      }>
        <label className="block text-[13px]"><span className="mb-1 block">{t("Top line", "Dòng trên")}</span><input className={field} value={top} placeholder="Phở Thìn Lò Đúc" maxLength={28} onChange={(e) => setTop(e.target.value)} /></label>
        <label className="block text-[13px]"><span className="mb-1 block">{t("Bottom line", "Dòng dưới")}</span><input className={field} value={bottom} placeholder="Hà Nội · 1979" maxLength={30} onChange={(e) => setBottom(e.target.value)} /></label>
        <label className="block text-[13px]"><span className="mb-1 block">{t("Middle text (optional)", "Chữ ở giữa (không bắt buộc)")}</span><input className={field} value={middle} placeholder={t("e.g. 1979", "VD: 1979")} maxLength={10} onChange={(e) => setMiddle(e.target.value)} /></label>
        <fieldset className="text-[13px]">
          <legend className="mb-1.5">{t("Picture in the middle", "Hình ở giữa")}</legend>
          <div className="flex flex-wrap gap-1.5">
            {ICONS.map((id) => (
              <button key={id || "none"} type="button" aria-pressed={id === icon} aria-label={id ? lineById.get(id)?.name : t("None", "Không")} title={id ? lineById.get(id)?.name : t("None", "Không")} onClick={() => setIcon(id)}
                className="flex size-9 items-center justify-center rounded-lg border border-input text-xs text-muted-foreground aria-pressed:border-gold aria-pressed:bg-accent aria-pressed:text-foreground">
                {id ? <span className="st-mask size-5" style={{ "--m": `url("/logos/lines/${id}.svg")` } as React.CSSProperties} /> : "∅"}
              </button>
            ))}
          </div>
        </fieldset>
        <Chips label={t("Frame", "Khung")} value={frame} onChange={setFrame} options={[["tron", t("Round", "Tròn")], ["canh-sen", t("Lotus", "Cánh sen")], ["bat-giac", t("Octagon", "Bát giác")], ["vuong", t("Square", "Vuông")]]} />
        <Swatches label={t("Ink", "Màu mực")} value={ink} onChange={setInk} options={["#b3261e", "#1c2541", "#1c1b19", "#0f5132", "#93650f"]} />
        <Check label={t("Double rim", "Viền đôi")} checked={double} onChange={setDouble} />
        <Range label={t("Worn ink", "Mực mòn")} value={worn} min={0} max={60} onChange={(v) => { setWorn(v); setSeed(reseed()) }} />
        <Export name="vnlogos-seal" svg={() => svg} />
        <p className="text-xs text-muted-foreground">{t("The letters use the page's font (Be Vietnam Pro). Outline them in a design tool before sending the file to print.", "Chữ dùng font của trang (Be Vietnam Pro). Hãy chuyển chữ thành nét trong phần mềm thiết kế trước khi gửi in.")}</p>
      </Bench>
    </Tool>
  )
}

// ---- Texture Lab
const TEX_PRESETS: Record<Texture, { base: string; grain: number; scale: number }> = {
  "giay-do": { base: "#efe3c8", grain: 55, scale: 4 },
  diep: { base: "#f4ecd9", grain: 60, scale: 5 },
  "vai-bo": { base: "#d9c9a8", grain: 55, scale: 3 },
  "nhieu-in": { base: "#c8402f", grain: 45, scale: 3 },
}

export function TextureLab() {
  const t = useT()
  const [kind, setKind] = useState<Texture>("giay-do")
  const [o, setO] = useState(TEX_PRESETS["giay-do"])
  const [seed, setSeed] = useState(3)
  const svg = useMemo(() => texture({ kind, ...o, seed }), [kind, o, seed])
  const pick = (k: Texture) => { setKind(k); setO(TEX_PRESETS[k]) }
  return (
    <Tool id="textures" n="05 · Texture Lab" title={t("Paper, shell and cloth", "Giấy, điệp và vải")}
      lead={t("Dó paper with its bark fibres, the shell-dust ground of a Đông Hồ print, coarse cloth, and the grain of a woodblock that did not take ink everywhere.", "Giấy dó còn thấy xơ vỏ cây, nền điệp của tranh Đông Hồ, vải bố, và hạt của bản khắc gỗ chỗ ăn mực chỗ không.")}>
      <Bench stage={
        <Stage className="flex aspect-[3/2] min-h-56 w-full items-center justify-center" style={{ background: `${o.base} ${svgDataUri(svg)} center / cover` }}>
          <div className="max-w-[80%] text-center text-[#2b2118]">
            <p className="font-serif text-[clamp(22px,3.4vw,38px)] leading-tight">{t("Paper you can almost feel", "Tờ giấy gần như sờ được")}</p>
            <p className="mt-2 text-sm opacity-75">{t("Lay it under a card, a hero or a whole page.", "Đặt dưới một thẻ, một hero hay cả trang.")}</p>
          </div>
        </Stage>
      }>
        <Chips label={t("Texture", "Chất liệu")} value={kind} onChange={pick} options={[["giay-do", t("Dó paper", "Giấy dó")], ["diep", t("Shell ground", "Nền điệp")], ["vai-bo", t("Coarse cloth", "Vải bố")], ["nhieu-in", t("Woodblock grain", "Hạt bản khắc")]]} />
        <Swatches label={t("Colour", "Màu")} value={o.base} onChange={(base) => setO({ ...o, base })} options={["#efe3c8", "#f4ecd9", "#d9c9a8", "#c8402f", "#3d5a45", "#1c2541"]} />
        <Range label={t("Grain", "Độ hạt")} value={o.grain} min={0} max={100} step={5} onChange={(grain) => setO({ ...o, grain })} />
        <Range label={t("Coarseness", "Độ thô")} value={o.scale} min={1} max={10} onChange={(scale) => setO({ ...o, scale })} />
        <Button variant="outline" size="sm" className="self-start" onClick={() => setSeed(reseed())}><ShuffleIcon />{t("Another sheet", "Tờ khác")}</Button>
        <Export name={`vnlogos-${kind}`} svg={() => svg} css={() => `background: ${o.base} ${svgDataUri(svg)} center / cover;`} />
      </Bench>
    </Tool>
  )
}
