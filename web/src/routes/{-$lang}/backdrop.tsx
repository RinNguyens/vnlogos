// Logo on a background: pick a logo, give it a colour or a photo, and see which of its versions can be
// seen there, where on the photo it reads best, how much room to leave and how small it can go. The photo
// stays in the browser. The logo, version and colour live in the address (?l=vcb&c=1F4E8C&v=white).
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { CrosshairIcon, DownloadIcon, ImageIcon, LinkIcon } from "lucide-react"
import { Seg } from "@/components/logo/parts"
import { CARD, FOCUS, NOTE, PAGE, PILL, PILL_INK, PageTop, SectionTop, TRAY, WELL } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { LogoPicker } from "@/components/tools/logo-picker"
import { copyText, saveFile } from "@/lib/actions"
import { SPACE, choose, drawnOf, mapOf, pngOf, readingOf, spotOf, type Drawn, type Ground, type Place } from "@/lib/backdrop"
import { tFor, toLang, useT } from "@/lib/i18n"
import { BUSY, type Field, type Verdict } from "@/lib/logo-ground"
import { entryOf, openPicture, readRef, type Picture } from "@/lib/logo-library"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/backdrop")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "backdrop/",
      title: t("Put a logo on your background: which version, where, how small · vnlogos", "Đặt logo lên nền của bạn: bản nào, ở đâu, nhỏ cỡ nào · vnlogos"),
      description: t("Choose a colour or a photo and see which version of a logo can be read on it, the best spot to place it, the space to leave and the smallest size. For banks, brands and tech logos.", "Chọn màu hoặc ảnh nền để biết bản logo nào nhìn rõ, đặt chỗ nào đẹp nhất, chừa bao nhiêu khoảng trống và cỡ nhỏ nhất. Cho logo ngân hàng, thương hiệu và công nghệ."),
    })
  },
  component: Backdrop,
})

const OFFER = ["bank:vcb", "bank:tcb", "brand:momo", "brand:highlands", "tech:github", "tech:visa", "tech:react"]
const COLOURS = ["#FFFFFF", "#000000", "#1F4E8C", "#DA251D", "#FFD400", "#0B6B3A", "#808080"]
const HEX = /^#?([0-9a-f]{6})$/i
/** How wide the logo is, as a share of the picture. */
const WIDE = [0.15, 0.25, 0.4]
const MIDDLE = 9 / 16

type Photo = { pic: Picture; url: string; field: Field }

function Backdrop() {
  const t = useT()
  const [ref, setRef] = useState("bank:vcb")
  const [hex, setHex] = useState("#1F4E8C")
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [list, setList] = useState<Drawn[] | null>(null)
  const [key, setKey] = useState<string | null>(null)
  const [wide, setWide] = useState(0.25)
  const [at, setAt] = useState<Place | null>(null)
  const [space, setSpace] = useState(true)
  const [note, setNote] = useState("")
  const [ready, setReady] = useState(false)
  const input = useRef<HTMLInputElement>(null), stage = useRef<HTMLDivElement>(null)
  const entry = useMemo(() => entryOf(ref), [ref])

  useEffect(() => {
    const q = new URLSearchParams(location.search), r = readRef(q.get("l") ?? ""), c = HEX.exec(q.get("c") ?? "")
    if (r) setRef(r)
    if (c) setHex(`#${c[1].toUpperCase()}`)
    setKey(q.get("v"))
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready || !entry) return
    let gone = false
    setList(null)
    drawnOf(entry).then((l) => { if (!gone) setList(l) }, () => { if (!gone) setList([]) })
    return () => { gone = true }
  }, [entry, ready])

  const ground: Ground = useMemo(() => (photo ? { field: photo.field } : { hex }), [photo, hex])
  const shape = photo ? photo.pic.h / photo.pic.w : MIDDLE
  // What would be chosen, and what is: the picked version when this logo has it.
  const advice = useMemo(() => (list?.length ? choose(list, ground, wide) : null), [list, ground, wide])
  const drawn = list?.find((d) => d.version.key === key) ?? advice?.drawn ?? null
  const centre = useCallback((d: Drawn): Place => ({ x: 0.5 - wide / 2, y: 0.5 - wide / d.ratio / shape / 2 }), [wide, shape])
  // Each version goes to its own best spot, until the person puts the logo somewhere: then all are read there.
  const spots = useMemo(() => new Map((list ?? []).map((d) => [d, (photo && spotOf(d, photo.field, wide)) ?? centre(d)])), [list, photo, wide, centre])
  const reads = useMemo(() => new Map([...spots].map(([d, spot]) => { const where = at ?? spot; return [d, { where, reading: readingOf(d, ground, where, wide) }] })), [spots, ground, at, wide])
  const place = drawn && reads.get(drawn)!.where, reading = drawn && reads.get(drawn)!.reading

  useEffect(() => {
    if (!ready) return
    const q = new URLSearchParams({ l: readRef(ref.split(":")[1]) === ref ? ref.split(":")[1] : ref, ...(photo ? {} : { c: hex.slice(1) }), ...(key ? { v: key } : {}) })
    history.replaceState(history.state, "", `${location.pathname}?${q.toString().replace("%3A", ":")}`)
  }, [ref, hex, key, photo, ready])

  const open = useCallback(async (file: File) => {
    try {
      const pic = await openPicture(file)
      setPhoto((old) => { if (old) URL.revokeObjectURL(old.url); return { pic, url: URL.createObjectURL(file), field: mapOf(pic) } })
      setAt(null); setKey(null); setNote("")
    } catch { setNote(t("This picture couldn't be opened. Try a JPG, PNG or WebP.", "Không mở được ảnh này. Hãy thử JPG, PNG hoặc WebP.")) }
  }, [t])
  useEffect(() => {
    const take = (e: Event, f?: File) => { if (f?.type.startsWith("image/")) { e.preventDefault(); void open(f) } }
    const paste = (e: ClipboardEvent) => take(e, e.clipboardData?.files[0]), drop = (e: DragEvent) => take(e, e.dataTransfer?.files[0])
    const drag = (e: DragEvent) => { if (e.dataTransfer?.types.includes("Files")) e.preventDefault() }
    document.addEventListener("paste", paste); document.addEventListener("drop", drop); document.addEventListener("dragover", drag)
    return () => { document.removeEventListener("paste", paste); document.removeEventListener("drop", drop); document.removeEventListener("dragover", drag) }
  }, [open])

  const colour = (c: string) => { setHex(c.toUpperCase()); setPhoto(null); setAt(null); setKey(null) }
  const within = (p: Place): Place => { const h = drawn ? wide / drawn.ratio / shape : 0; return { x: Math.max(0, Math.min(1 - wide, p.x)), y: Math.max(0, Math.min(1 - h, p.y)) } }
  const grab = (e: React.PointerEvent) => {
    if (!photo || !place || !stage.current) return
    e.preventDefault()
    const box = stage.current.getBoundingClientRect(), from = { x: e.clientX, y: e.clientY }, was = place
    const move = (m: PointerEvent) => setAt(within({ x: was.x + (m.clientX - from.x) / box.width, y: was.y + (m.clientY - from.y) / box.height }))
    const up = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up) }
    addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up)
  }
  const nudge = (e: React.KeyboardEvent) => {
    const by = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, [number, number] | undefined>)[e.key]
    if (!by || !photo || !place) return
    e.preventDefault()
    setAt(within({ x: place.x + by[0] * 0.01, y: place.y + by[1] * 0.01 }))
  }

  const names: Record<string, string> = {
    color: t("Colour", "Bản màu"), icon: t("Colour", "Bản màu"), wordmark: t("With the name", "Có tên"), dark: t("For dark grounds", "Cho nền tối"),
    white: t("White", "Trắng"), black: t("Black", "Đen"), round: t("Round icon", "Icon tròn"), tile: t("Tile", "Ô vuông"), cut: t("Without its tile", "Đã bỏ nền"),
  }
  const words: Record<Verdict, string> = { good: t("Clear", "Rõ"), weak: t("Weak", "Hơi chìm"), lost: t("Lost", "Chìm") }
  const save = () => { if (drawn && place) pngOf(drawn, photo ? { photo: photo.pic } : { hex }, place, wide).then((b) => saveFile(b, `${drawn.version.file}-on-background.png`, ["download", "backdrop"]), () => {}) }
  const better = drawn && reading && reading.verdict !== "good" ? [...reads].find(([d, r]) => d !== drawn && r.reading.verdict === "good")?.[0] : undefined
  const busy = reading && "busy" in reading && reading.busy > BUSY && reading.verdict === "weak" && reading.clear >= 0.85
  const H = drawn ? wide / drawn.ratio / shape : 0
  // A quarter of the logo's height, in shares of the stage's width and height.
  const padX = H * SPACE * shape, padY = H * SPACE
  const sizes = drawn ? [...new Set([drawn.least, 16, 24, 32, 48, 64])].sort((a, b) => a - b) : []

  return (
    <main id="main" className={PAGE}>
      <PageTop id="h-back" label={t("For banners, slides, jerseys and posters", "Cho banner, slide, áo thi đấu và poster")} title={t("Put a logo on your background", "Đặt logo lên nền của bạn")}
        lead={<p>{t("Give it a colour or a photo. It picks the version that can be seen there, finds the calmest spot for it, and shows the space to leave and the smallest size that still reads.", "Chọn một màu hoặc một tấm ảnh. Công cụ chọn bản logo nhìn rõ trên nền đó, tìm chỗ thoáng nhất để đặt, và cho biết khoảng trống cần chừa cùng cỡ nhỏ nhất còn đọc được.")}</p>} />

      <section aria-label={t("Logo on a background", "Logo trên nền")} className="mt-10 grid gap-4 max-md:mt-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className={cn(TRAY, "flex min-w-0 flex-col gap-2 lg:sticky lg:top-20 lg:self-start")}>
          <div ref={stage} className="relative mx-auto w-full overflow-hidden rounded-[27px] shadow-[inset_0_0_0_1px_var(--border)]" style={{ aspectRatio: String(1 / shape), maxWidth: `calc(66svh / ${shape})`, background: photo ? undefined : hex }}>
            {photo && <img src={photo.url} alt={t("Your photo", "Ảnh của bạn")} className="absolute inset-0 size-full" draggable={false} />}
            {drawn && place && (
              <div role={photo ? "button" : undefined} tabIndex={photo ? 0 : undefined} aria-label={photo ? t(`${entry!.name} logo: drag it, or move it with the arrow keys`, `Logo ${entry!.name}: kéo, hoặc dùng phím mũi tên để di chuyển`) : undefined}
                onPointerDown={grab} onKeyDown={nudge} className={cn("absolute", photo && "cursor-grab touch-none active:cursor-grabbing", FOCUS)}
                style={{ left: `${place.x * 100}%`, top: `${place.y * 100}%`, width: `${wide * 100}%`, aspectRatio: String(drawn.ratio) }}>
                <img src={drawn.url} alt={photo ? "" : t(`${entry!.name} logo`, `Logo ${entry!.name}`)} className="size-full" draggable={false} />
              </div>
            )}
            {drawn && place && space && (
              <span aria-hidden="true" className="pointer-events-none absolute border border-dashed border-white mix-blend-difference"
                style={{ left: `${(place.x - padX) * 100}%`, top: `${(place.y - padY) * 100}%`, width: `${(wide + padX * 2) * 100}%`, height: `${(H + padY * 2) * 100}%` }} />
            )}
            {!drawn && <p role="status" className="absolute inset-0 grid place-items-center"><span className="rounded-full bg-card px-4 py-2 text-sm">{list ? t("This logo has no file yet.", "Logo này chưa có file.") : t("Opening the logo…", "Đang mở logo…")}</span></p>}
          </div>
          <div className={cn(CARD, "p-5")}>
            <div role="status" className="min-h-[52px]">
              {drawn && reading && <>
                <p className="text-xl leading-7 font-bold tracking-[-.4px]">
                  {drawn.version.tile ? t("Reads anywhere: it brings its own ground", "Đặt đâu cũng rõ: bản này có nền riêng")
                    : reading.verdict === "good" ? t("Clear on this background", "Nhìn rõ trên nền này")
                    : busy ? t("The photo is too busy here", "Ảnh chỗ này quá rối")
                    : reading.verdict === "weak" ? t("Parts of it fade into this background", "Một phần logo bị chìm vào nền") : t("It gets lost on this background", "Logo bị chìm trên nền này")}
                </p>
                {!drawn.version.tile && <p className="mt-0.5 text-[14.5px] leading-6 text-muted-foreground">
                  {t(`${Math.round(reading.clear * 100)}% of its outline has a contrast of 3 : 1 or more.`, `${Math.round(reading.clear * 100)}% đường viền có độ tương phản từ 3 : 1 trở lên.`)}
                </p>}
              </>}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={PILL_INK} disabled={!drawn} onClick={save}><DownloadIcon aria-hidden="true" /> PNG</button>
              {better && <button type="button" className={PILL} onClick={() => { setKey(better.version.key); setAt(null) }}>{t(`Use “${names[better.version.key]}” instead`, `Dùng “${names[better.version.key]}”`)}</button>}
              {photo && at && <button type="button" className={PILL} onClick={() => setAt(null)}><CrosshairIcon aria-hidden="true" /> {t("Best spot", "Chỗ đẹp nhất")}</button>}
              {!photo && <button type="button" className={PILL} onClick={() => copyText(location.href, t("Copied the link", "Đã chép link"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-url", "backdrop"])}><LinkIcon aria-hidden="true" /> {t("Copy link", "Chép link")}</button>}
              {entry && <SiteLink to={entry.to} className={PILL}>{t(`${entry.name} files`, `File ${entry.name}`)}</SiteLink>}
            </div>
          </div>
        </div>

        <div className={cn(TRAY, "flex min-w-0 flex-col gap-2")}>
          <Panel title={t("Background", "Nền")}>
            <div className="flex flex-wrap items-center gap-2">
              {COLOURS.map((c) => (
                <button key={c} type="button" aria-label={c} aria-pressed={!photo && hex === c} onClick={() => colour(c)}
                  className={cn("size-11 rounded-full shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_18%,transparent)] ring-offset-2 ring-offset-card aria-pressed:ring-2 aria-pressed:ring-foreground", FOCUS)} style={{ background: c }} />
              ))}
              <label className={cn(PILL, "cursor-pointer pl-2.5 has-focus-visible:ring-3 has-focus-visible:ring-ring/50")}>
                <input type="color" value={hex.toLowerCase()} onChange={(e) => colour(e.target.value)} className="size-7 cursor-pointer appearance-none rounded-full border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0" aria-label={t("Another colour", "Màu khác")} />
                <span className="font-mono text-[13.5px] tabular-nums">{hex}</span>
              </label>
            </div>
            <button type="button" className={cn(PILL, "mt-3 w-full")} onClick={() => input.current?.click()}><ImageIcon aria-hidden="true" /> {photo ? t("Another photo", "Ảnh khác") : t("Use a photo", "Dùng một tấm ảnh")}</button>
            <input ref={input} type="file" accept="image/*" className="hidden" aria-label={t("Background photo", "Ảnh nền")} onChange={(e) => { const f = e.target.files?.[0]; if (f) void open(f); e.target.value = "" }} />
            <p className={cn(NOTE, "mt-2.5")}>{note || t("You can also drop or paste one. It stays in this browser.", "Thả hoặc dán ảnh vào trang cũng được. Ảnh không rời khỏi trình duyệt.")}</p>
          </Panel>
          <Panel title="Logo">
            {entry && <p className="-mt-1.5 mb-3 text-[14.5px] text-muted-foreground">{entry.name}</p>}
            <LogoPicker offer={OFFER.filter((r) => r !== ref)} onPick={(r) => { setRef(r); setKey(null); setAt(null) }} />
          </Panel>
          <Panel title={t("Version", "Phiên bản")}>
            <ul className="grid grid-cols-2 gap-1.5">
              {(list ?? []).map((d) => {
                const { where, reading: r } = reads.get(d)!, logoW = Math.min(116, 44 * d.ratio)
                return (
                  <li key={d.version.key}>
                    <button type="button" aria-pressed={d === drawn} onClick={() => setKey(d.version.key)} className={cn(WELL, "block w-full p-1.5 text-left aria-pressed:shadow-[inset_0_0_0_2px_var(--foreground)]", FOCUS)}>
                      <span className="relative grid h-[72px] place-items-center overflow-hidden rounded-[14px] shadow-[inset_0_0_0_1px_var(--border)]" style={photo ? undefined : { background: hex }}>
                        {/* The part of the photo this version would stand on. */}
                        {photo && <img src={photo.url} alt="" className="absolute top-1/2 left-1/2 max-w-none" style={{ width: logoW / wide, transform: `translate(${-(where.x + wide / 2) * 100}%, ${-(where.y + wide / d.ratio / shape / 2) * 100}%)` }} />}
                        <img src={d.url} alt="" className="relative" style={{ width: logoW }} />
                      </span>
                      <span className="flex items-center justify-between gap-2 px-1.5 pt-2 pb-1 text-[13px] leading-4"><b className="font-semibold">{names[d.version.key]}</b><span className="text-muted-foreground">{words[r.verdict]}</span></span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Panel>
          <Panel title={t("Size and space", "Cỡ và khoảng trống")}>
            <div className="flex flex-wrap gap-2">
              <Seg<number> label={t("Logo width", "Bề rộng logo")} value={wide} onChange={(v) => { setWide(v); setAt(null) }} options={WIDE.map((w, i) => [w, [t("Small", "Nhỏ"), t("Medium", "Vừa"), t("Large", "Lớn")][i]])} />
              <Seg<string> label={t("Clear space", "Khoảng trống")} value={space ? "on" : "off"} onChange={(v) => setSpace(v === "on")} options={[["on", t("Show space", "Hiện khoảng trống")], ["off", t("Hide", "Ẩn")]]} />
            </div>
            <p className={cn(NOTE, "mt-2.5")}>{t("The dashed line leaves a quarter of the logo's height free on every side. Use the brand's own rule if it has one.", "Đường nét đứt chừa một phần tư chiều cao logo ở mỗi phía. Nếu hãng có quy định riêng thì theo hãng.")}</p>
          </Panel>
        </div>
      </section>

      {drawn && (
        <section aria-labelledby="h-small">
          <SectionTop id="h-small" title={t(`Keep it at least ${drawn.least} px tall`, `Giữ chiều cao từ ${drawn.least} px`)} lead={t("Under that, thin strokes break up and small gaps fill in on an ordinary screen. Shown here at true size.", "Nhỏ hơn mức này, nét mảnh bị đứt và khe hẹp bị bít trên màn hình thường. Dưới đây là kích thước thật.")} />
          <div className={TRAY}>
            <ul className="flex flex-wrap items-end gap-x-10 gap-y-6 rounded-[27px] p-7 shadow-[inset_0_0_0_1px_var(--border)]" style={{ background: photo ? "#ffffff" : hex }}>
              {sizes.map((h) => (
                <li key={h} className="grid justify-items-start gap-3">
                  <img src={drawn.url} alt={t(`${h} px tall`, `cao ${h} px`)} style={{ height: h, width: h * drawn.ratio }} className="max-w-none" />
                  <span className={cn("rounded-full bg-card px-2.5 py-1 text-[12.5px] leading-4 font-semibold tabular-nums", h < drawn.least && "text-muted-foreground line-through")}>{h} px</span>
                </li>
              ))}
            </ul>
          </div>
          <p className={cn(NOTE, "mt-4 max-w-[72ch]")}>
            {t(<>These are measurements, not the brand's permission: some owners forbid one-colour or photo use. Check their guidelines first. <SiteLink to="legal/#trademarks">Trademark notes</SiteLink>. Have a logo file already? <SiteLink to="check/">Check it first</SiteLink>.</>,
              <>Đây là số đo, không phải sự cho phép của hãng: có hãng cấm dùng bản một màu hoặc đặt trên ảnh. Hãy xem quy chuẩn của họ trước. <SiteLink to="legal/#trademarks">Ghi chú về nhãn hiệu</SiteLink>. Đã có sẵn file logo? <SiteLink to="check/">Kiểm tra trước</SiteLink>.</>)}
          </p>
        </section>
      )}
    </main>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className={cn(CARD, "p-5")}><h2 className="mb-3.5 text-[15px] leading-5 font-semibold">{title}</h2>{children}</div>
}
