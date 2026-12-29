// One file on /check/: which logo it is, what happened to it on the way, and a clean file to take instead.
// Everything is read in the browser (lib/logo-library.ts); the file itself is never sent anywhere.
import { useEffect, useMemo, useState, type ReactNode } from "react"
import { CheckIcon, DownloadIcon, XIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { CARD, FOCUS, NOTE, PILL, PILL_INK, TRAY, WELL } from "@/components/site/page-kit"
import { LogoPicker } from "@/components/tools/logo-picker"
import { saveFile } from "@/lib/actions"
import { useT } from "@/lib/i18n"
import { hexOf } from "@/lib/logo-check"
import { MAYBE, canvasOf, entryOf, libraryBlob, matchesOf, openPicture, pixelsOf, reportOf, sureMatch, toBlob, type Match, type Picture, type Report } from "@/lib/logo-library"
import { marksOf, type Mark, type Pixels, type Rgb } from "@/lib/logo-print"
import { cn } from "@/lib/utils"

/** The long side a file is read at. */
const SIDE = 1200
/** Under this many pixels across, a logo is small for a page or a slide. */
const SMALL = 240

type Opened = { pic: Picture; url: string; read: Pixels; marks: Mark[]; matches: Match[]; traced: boolean; typed: boolean }
type State = { at: "reading" } | { at: "failed" } | { at: "empty"; url: string } | ({ at: "read" } & Opened)

// Files are read one after another: each takes the main thread for a moment.
let line: Promise<unknown> = Promise.resolve()
const inLine = <T,>(job: () => Promise<T>): Promise<T> => {
  const p = line.then(job)
  line = p.catch(() => {})
  return p
}

async function openFile(file: File, url: string): Promise<State> {
  const type = /\.svg$/i.test(file.name) ? "image/svg+xml" : file.type
  const blob = type === file.type ? file : new Blob([file], { type })
  const pic = await openPicture(blob)
  const read = pixelsOf(pic, pic.svg ? 512 : SIDE), marks = marksOf(read)
  if (!marks.length) return { at: "empty", url }
  const text = pic.svg ? await blob.text() : ""
  return { at: "read", pic, url, read, marks, matches: await matchesOf(marks), traced: /<image[\s>]/i.test(text), typed: /<text[\s>]/i.test(text) }
}

export function FileCheck({ file, onRemove }: { file: File; onRemove: () => void }) {
  const t = useT()
  const [state, setState] = useState<State>({ at: "reading" })
  const [picked, setPicked] = useState<string | null>(null)
  const [report, setReport] = useState<Report | null>(null)
  const [choosing, setChoosing] = useState(false)

  useEffect(() => {
    let gone = false
    const url = URL.createObjectURL(file)
    inLine(() => (gone ? Promise.resolve(null) : openFile(file, url))).then((s) => { if (!gone && s) setState(s) }, () => { if (!gone) setState({ at: "failed" }) })
    return () => { gone = true; URL.revokeObjectURL(url) }
  }, [file])

  const match = useMemo((): Match | null => {
    if (state.at !== "read") return null
    if (picked) {
      const known = state.matches.find((m) => m.entry.ref === picked), entry = known ? null : entryOf(picked)
      return known ?? (entry && { entry, version: entry.versions.find((v) => !v.cut)!, score: 0 })
    }
    return sureMatch(state.matches)
  }, [state, picked])

  useEffect(() => {
    setReport(null)
    if (state.at !== "read" || !match) return
    let gone = false
    inLine(() => reportOf(state.pic, state.read, state.marks, match)).then((r) => { if (!gone) setReport(r) }, () => { if (!gone) setState({ at: "failed" }) })
    return () => { gone = true }
  }, [state, match])

  const pick = (ref: string) => { setPicked(ref); setChoosing(false) }
  const maybe = state.at === "read" ? state.matches.filter((m) => m.score >= MAYBE).slice(0, 5).map((m) => m.entry.ref) : []

  return (
    <article className={cn(TRAY, "flex flex-col gap-2")} aria-label={file.name}>
      <header className="flex items-center gap-3 pt-1 pr-1 pl-4">
        <p className="min-w-0 flex-1 truncate text-sm font-semibold">{file.name}{state.at === "read" && <span className="ml-2 font-medium text-muted-foreground tabular-nums">{Math.round(state.pic.w)} × {Math.round(state.pic.h)}</span>}</p>
        <button type="button" onClick={onRemove} aria-label={t(`Remove ${file.name}`, `Bỏ ${file.name}`)} className={cn("inline-grid size-11 flex-none place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-4", FOCUS)}><XIcon /></button>
      </header>

      {state.at === "reading" && <div className={cn(CARD, "px-5 py-12 text-center text-[15px] text-muted-foreground")} role="status">{t("Reading the file…", "Đang đọc file…")}</div>}
      {state.at === "failed" && <div className={cn(CARD, "px-5 py-12 text-center text-[15px] text-muted-foreground")} role="alert">{t("This file couldn't be read. Try a PNG, JPG, WebP or SVG.", "Không đọc được file này. Hãy thử PNG, JPG, WebP hoặc SVG.")}</div>}
      {state.at === "empty" && <div className={cn(CARD, "px-5 py-12 text-center text-[15px] text-muted-foreground")} role="alert">{t("There is nothing drawn in this file: it is one flat colour or fully clear.", "File này không có hình: chỉ một màu phẳng hoặc trong suốt hoàn toàn.")}</div>}

      {state.at === "read" && !match && (
        <div className="grid gap-2 md:grid-cols-2">
          <div className={cn(CARD, "grid min-h-[260px] place-items-center p-8")}><img src={state.url} alt="" className="max-h-[260px] max-w-full" /></div>
          <div className={cn(CARD, "p-6")}>
            <h2 className="text-xl leading-7 font-bold tracking-[-.4px]">{maybe.length ? t("Is it one of these?", "Có phải một trong số này?") : t("No match in the library", "Không thấy trong thư viện")}</h2>
            <p className="mt-1.5 mb-4 text-[15px] leading-6 text-pretty text-muted-foreground">
              {maybe.length ? t("The file is close to these logos, but not close enough to be sure. Pick the right one and the check goes on.", "File này gần giống các logo dưới đây nhưng chưa đủ chắc. Chọn đúng logo để kiểm tra tiếp.")
                : t("The library may not have this logo, or the file holds more than the logo. If you know which it is, search for it.", "Có thể thư viện chưa có logo này, hoặc trong file còn thứ khác ngoài logo. Nếu biết là logo nào, hãy tìm ở đây.")}
            </p>
            <LogoPicker offer={maybe} onPick={pick} />
          </div>
        </div>
      )}

      {state.at === "read" && match && !report && <div className={cn(CARD, "px-5 py-12 text-center text-[15px] text-muted-foreground")} role="status">{t(`Comparing with ${match.entry.name}…`, `Đang so với ${match.entry.name}…`)}</div>}
      {state.at === "read" && match && report && (
        <div className="grid gap-2 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <Compare state={state} r={report} />
          <div className={cn(CARD, "flex flex-col p-6")}>
            <Findings state={state} r={report} />
            <Clean state={state} r={report} name={file.name} />
            <div className="mt-4 border-t pt-4">
              {choosing ? <LogoPicker offer={state.matches.filter((m) => m.entry.ref !== match.entry.ref).slice(0, 5).map((m) => m.entry.ref)} onPick={pick} />
                : <button type="button" onClick={() => setChoosing(true)} className={cn("min-h-9 rounded-md text-[13.5px] font-medium text-muted-foreground underline underline-offset-3 hover:text-foreground", FOCUS)}>{t("Not this logo?", "Không phải logo này?")}</button>}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

/** The two files on one spot, the same height, with a line to drag between them. */
function Compare({ state, r }: { state: Opened; r: Report }) {
  const t = useT()
  const [at, setAt] = useState(50)
  const { pic, url } = state
  const [lib, setLib] = useState<{ url: string; w: number; h: number } | null>(null)
  useEffect(() => {
    let gone = false
    libraryBlob(r.match.version.src).then(openPicture).then((p) => { if (!gone) setLib({ url: r.match.version.src, w: p.w, h: p.h }) }, () => {})
    return () => { gone = true }
  }, [r])
  const ratio = (s: Report["yours"], w: number, h: number) => (s.w * w) / (s.h * h)
  const wide = Math.max(ratio(r.yours, pic.w, pic.h), lib ? ratio(r.theirs, lib.w, lib.h) : 0)
  const place = (s: Report["yours"], w: number, h: number): React.CSSProperties => {
    const H = `(var(--mark) / ${s.h})`, W = `(${H} * ${w / h})`
    return { height: `calc(${H})`, width: `calc(${W})`, left: `calc(50% - ${W} * ${s.x + s.w / 2})`, top: `calc(50% - ${H} * ${s.y + s.h / 2})`, maxWidth: "none" }
  }
  const tag = "absolute bottom-3 z-[2] rounded-full bg-muted px-3 py-1.5 text-[12.5px] leading-4 font-semibold text-muted-foreground"
  return (
    <div className="lg-canvas relative min-h-[300px] overflow-hidden rounded-[27px] [container-type:size] max-md:h-[300px]" data-bg={r.dark ? "dark" : "light"}
      style={{ "--mark": `min(56cqh, ${78 / wide}cqw)` } as React.CSSProperties}>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}><img src={url} alt="" className="absolute" style={place(r.yours, pic.w, pic.h)} /></div>
      {lib && <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${at}%)` }}><img src={lib.url} alt="" className="absolute" style={place(r.theirs, lib.w, lib.h)} /></div>}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-[2] w-px bg-foreground/60" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 grid h-9 w-5 -translate-1/2 place-items-center rounded-full bg-primary text-primary-foreground"><i className="h-3 w-[5px] border-x border-current opacity-70" /></span>
      </span>
      <span className={cn(tag, "left-3")}>{t("Yours", "Của bạn")}</span>
      <span className={cn(tag, "right-3")}>{t("Library", "Thư viện")}</span>
      <input type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label={t("Compare your file with the library's", "So file của bạn với file trong thư viện")}
        className="absolute inset-0 z-[3] m-0 size-full cursor-ew-resize opacity-0 focus-visible:opacity-20" />
    </div>
  )
}

const Swatch = ({ rgb }: { rgb: Rgb }) => (
  <span className="inline-flex items-center gap-1.5 font-mono text-[12.5px] tabular-nums"><i className="size-4 rounded-full shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_25%,transparent)]" style={{ background: hexOf(rgb) }} />{hexOf(rgb)}</span>
)

function Finding({ bad, title, children }: { bad?: boolean; title: string; children?: ReactNode }) {
  const t = useT()
  return (
    <li className="flex gap-3">
      <span className={cn("mt-px grid size-[22px] flex-none place-items-center rounded-full text-[13px] font-bold [&_svg]:size-3.5", bad ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
        {bad ? <><span aria-hidden="true">!</span><span className="sr-only">{t("To fix:", "Cần sửa:")}</span></> : <CheckIcon aria-hidden="true" />}
      </span>
      <div className="min-w-0"><p className="text-[15px] leading-6 font-semibold">{title}</p>{children && <div className="text-[13.5px] leading-5 text-pretty text-muted-foreground">{children}</div>}</div>
    </li>
  )
}

/** What a width in pixels prints at, 300 dots to the inch. */
const mm = (px: number) => Math.max(1, Math.round((px / 300) * 25.4))

function Findings({ state, r }: { state: Opened; r: Report }) {
  const t = useT()
  const { entry, score } = r.match, { pic, traced, typed } = state
  // The user named a logo the file does not look like: the measures would mean nothing.
  const other = score < MAYBE
  const off = Math.round(Math.abs(r.stretch - 1) * 100)
  const stretched = r.stretch !== 1 && off >= 3
  const small = !pic.svg && r.detail < SMALL
  const drawn = !other && score < 0.86 && r.detail >= SMALL
  const issues = other ? 0 : [stretched, r.colours.verdict === "off", r.blown > 1 || small || traced, r.boxed !== null, typed, drawn].filter(Boolean).length
  return (
    <>
      <p className="text-[13.5px] leading-5 font-semibold text-muted-foreground">{other ? t("Compared as you asked", "So theo logo bạn chọn") : issues ? t(`Looks like this logo, with ${issues} ${issues === 1 ? "thing" : "things"} to fix`, `Giống logo này, có ${issues} điểm cần sửa`) : t("Looks like this logo, nothing to fix", "Giống logo này, không có gì cần sửa")}</p>
      <h2 className="mt-1 text-[26px] leading-8 font-bold tracking-[-.7px] text-balance"><SiteLink to={entry.to} className="underline-offset-4 hover:underline">{entry.name}</SiteLink></h2>
      <ul className="mt-4 grid gap-3.5">
        {other ? (
          <Finding bad title={t("This doesn't look like the library's logo", "Không giống logo trong thư viện")}>{t("It may be another logo, an old one, or a file with more in it than the logo. The clean file below is still the library's.", "Có thể là logo khác, logo cũ, hoặc file còn thứ khác ngoài logo. File sạch bên dưới vẫn là của thư viện.")}</Finding>
        ) : <>
          {stretched
            ? <Finding bad title={r.stretch > 1 ? t(`Stretched: ${off}% too wide`, `Bị kéo ngang: rộng hơn ${off}%`) : t(`Squeezed: ${off}% too narrow`, `Bị bóp ngang: hẹp hơn ${off}%`)}>{t("Its width and height no longer match the original drawing.", "Chiều rộng và chiều cao không còn đúng tỉ lệ bản gốc.")}</Finding>
            : <Finding title={t("Right proportions", "Đúng tỉ lệ")} />}
          {r.colours.verdict === "off"
            ? <Finding bad title={t("Colours are off", "Sai màu")}><ul className="mt-1.5 grid gap-1.5">{r.colours.off.slice(0, 4).map((o) => <li key={hexOf(o.yours)} className="flex flex-wrap items-center gap-2 text-foreground"><Swatch rgb={o.yours} /><span aria-hidden="true" className="text-muted-foreground">→</span><span className="sr-only">{t("should be", "phải là")}</span><Swatch rgb={o.library} /></li>)}</ul></Finding>
            : r.colours.verdict === "one"
              ? <Finding title={t("In one colour", "Bản một màu")}>{t("The library's has its own colours. One colour is fine where you print in one.", "Bản trong thư viện có màu riêng. Bản một màu vẫn ổn khi in một màu.")}</Finding>
              : <Finding title={t("Right colours", "Đúng màu")} />}
          {traced ? <Finding bad title={t("Not a real vector", "Không phải vector thật")}>{t("This SVG only wraps a picture made of pixels, so it blurs when enlarged.", "File SVG này chỉ bọc một ảnh điểm, nên phóng to vẫn mờ.")}</Finding>
            : pic.svg ? <Finding title={t("Vector: sharp at any size", "Vector: nét ở mọi cỡ")} />
            : r.blown > 1 ? <Finding bad title={t(`Blown up: about ${r.detail} px of real detail`, `Bị phóng to: chỉ còn khoảng ${r.detail} px chi tiết thật`)}>{t(`The logo is ${r.across} px wide in the file, but its edges are as soft as a ${r.detail} px one enlarged. In print it holds to about ${mm(r.detail)} mm.`, `Logo rộng ${r.across} px trong file, nhưng nét mờ như ảnh ${r.detail} px bị phóng lên. In ra chỉ nét tới khoảng ${mm(r.detail)} mm.`)}</Finding>
            : small ? <Finding bad title={t(`Small: ${r.detail} px wide`, `Nhỏ: rộng ${r.detail} px`)}>{t(`Sharp up to that width on screen, and about ${mm(r.detail)} mm in print.`, `Chỉ nét tới cỡ đó trên màn hình, và khoảng ${mm(r.detail)} mm khi in.`)}</Finding>
            : <Finding title={t(`Sharp up to ${r.detail} px`, `Nét tới ${r.detail} px`)}>{t(`About ${mm(r.detail)} mm wide in print at 300 dpi.`, `In 300 dpi được khoảng ${mm(r.detail)} mm chiều rộng.`)}</Finding>}
          {r.boxed && <Finding bad title={t("Sits on a box", "Còn nguyên khung nền")}><span className="flex flex-wrap items-center gap-2">{t("The background is part of the file:", "Nền dính liền trong file:")} <Swatch rgb={r.boxed} /></span></Finding>}
          {typed && <Finding bad title={t("Text is not outlined", "Chữ chưa chuyển thành nét vẽ")}>{t("The SVG holds live text, so it changes on a computer without the font.", "SVG còn chữ sống, nên máy không có font sẽ hiện chữ khác.")}</Finding>}
          {drawn && <Finding bad title={t("The drawing differs a little", "Nét vẽ hơi khác")}>{t("It may be an older version or another layout. Drag the line to see where.", "Có thể là bản cũ hoặc cách xếp khác. Kéo vạch để xem khác ở đâu.")}</Finding>}
        </>}
      </ul>
    </>
  )
}

/** The library's file, whole or drawn on a canvas like the person's own so it drops into the same place. */
function Clean({ state, r, name }: { state: Opened; r: Report; name: string }) {
  const t = useT()
  const { pic } = state, { version, entry, score } = r.match
  // A small canvas is made larger by whole steps, so the shape stays exactly the same.
  const k = pic.svg ? 1 : Math.max(1, Math.min(8, Math.ceil(1000 / Math.max(pic.w, pic.h))))
  const w = Math.round(pic.w * k), h = Math.round(pic.h * k)
  const fits = score >= MAYBE && !pic.svg && w <= 8000 && h <= 8000
  const saveWhole = () => libraryBlob(version.src).then((b) => saveFile(b, `${version.file}.${version.svg ? "svg" : "png"}`, ["download", "check"]), () => {})
  const saveFitted = async () => {
    const lib = await openPicture(await libraryBlob(version.src)), [c, x] = canvasOf(w, h)
    // The mark goes where theirs was, as large as fits there without stretching.
    const markW = r.theirs.w * lib.w, markH = r.theirs.h * lib.h
    const s = Math.min((r.yours.w * w) / markW, (r.yours.h * h) / markH)
    const cx = (r.yours.x + r.yours.w / 2) * w, cy = (r.yours.y + r.yours.h / 2) * h
    x.drawImage(lib.img, cx - (r.theirs.x + r.theirs.w / 2) * lib.w * s, cy - (r.theirs.y + r.theirs.h / 2) * lib.h * s, lib.w * s, lib.h * s)
    saveFile(await toBlob(c), `${name.replace(/\.[a-z0-9]+$/i, "")}-clean.png`, ["download", "check"])
  }
  return (
    <div className="mt-auto pt-6">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={PILL_INK} onClick={saveWhole}><DownloadIcon aria-hidden="true" /> {version.svg ? t("Clean SVG", "SVG sạch") : t("Clean PNG", "PNG sạch")}</button>
        {fits && <button type="button" className={PILL} onClick={() => { saveFitted().catch(() => {}) }}><DownloadIcon aria-hidden="true" /> PNG {w} × {h}</button>}
        <SiteLink to={`backdrop/?l=${entry.ref}`} className={PILL}>{t("Try on a background", "Thử trên nền")}</SiteLink>
      </div>
      {fits && <p className={cn(NOTE, WELL, "mt-3 px-3.5 py-2.5")}>{t(k > 1 ? `The PNG has your file's shape at ${k}× its size, with the logo in the same place, so it can replace yours as it is.` : "The PNG has your file's exact size, with the logo in the same place, so it can replace yours as it is.", k > 1 ? `PNG có cùng khung với file của bạn, lớn gấp ${k} lần, logo nằm đúng chỗ cũ, nên thay thẳng được.` : "PNG đúng kích thước file của bạn, logo nằm đúng chỗ cũ, nên thay thẳng được.")}</p>}
    </div>
  )
}
