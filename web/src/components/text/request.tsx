// The submit page (/request/): a file, a name and its source on the left, the file as it will look and
// what is wrong with it on the right. The form opens a pre-filled GitHub issue (template request.yml),
// the SVG's code in it. Nothing is posted from here, and the file is only read in the browser. Under it,
// the board lists the open requests from the GitHub API, most 👍 first.
import { ArrowUpRightIcon, CheckIcon, ChevronDownIcon, CopyIcon, ImageIcon, UploadIcon } from "lucide-react"
import { useEffect, useId, useMemo, useRef, useState, type DragEvent, type FormEvent, type ReactNode } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { GitHubIcon } from "@/components/site/header"
import { CARD, CARD_SM, FOCUS, PILL, PILL_INK, PILL_ON_TRAY, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { copyText } from "@/lib/actions"
import { REPO, catName, catSlug as slug, categories, fold, search, type Item } from "@/lib/data"
import { LOCALE, tFor, useLang, type Lang, type Duo } from "@/lib/i18n"
import { lum, ratioOf } from "@/lib/logo-check"
import { artOf, readOn } from "@/lib/logo-ground"
import { issueUrl, nameFromFile, readSvg, svgUri, whiteSvg, type SvgFile } from "@/lib/svg-file"
import { cn } from "@/lib/utils"

export type Kind = "brand" | "own" | "icon"
// The dropdown options of request.yml, word for word: GitHub pre-selects the one that matches.
const KIND_OPT: Record<Kind, string> = {
  brand: "A brand or bank logo · Logo thương hiệu / ngân hàng",
  own: "My own startup's logo · Logo startup của tôi",
  icon: "A new icon or drawing · Icon hoặc hình vẽ mới",
}

// i18n
const UI = {
  en: {
    kindShort: { brand: "Logo", own: "Startup", icon: "Icon" },
    comments1: "1 comment", comments: "{n} comments", empty: "No open requests yet. Yours can be the first.",
    error: "Couldn't load the list from GitHub right now.", errorLink: "See the requests on GitHub",
  },
  vi: {
    kindShort: { brand: "Logo", own: "Startup", icon: "Icon" },
    comments1: "1 bình luận", comments: "{n} bình luận", empty: "Chưa có yêu cầu nào đang mở. Yêu cầu của bạn có thể là cái đầu tiên.",
    error: "Lúc này chưa tải được danh sách từ GitHub.", errorLink: "Xem các yêu cầu trên GitHub",
  },
} satisfies Record<Duo, unknown>

const repo = REPO.split("github.com/")[1]
export const listUrl = `${REPO}/issues?q=${encodeURIComponent("is:issue is:open label:request")}`

// ---------- The file ----------
/** The two grounds every logo is held against: the light well and the site's ink. */
const LIGHT = "#f1f1f1", DARK = "#171717"
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number]

/** How the file looks once drawn: whether the browser can draw it, and the grounds its outline is lost on. */
type Look = { drawn: boolean; onLight: boolean; onDark: boolean }

/** Draws the file small and holds its outline against both grounds (lib/logo-ground.ts). */
function useLook(code: string): Look | null {
  const [look, setLook] = useState<{ code: string; look: Look } | null>(null)
  useEffect(() => {
    if (!code) return
    let live = true
    const done = (l: Look) => { if (live) setLook({ code, look: l }) }
    const img = new Image()
    img.onerror = () => done({ drawn: false, onLight: true, onDark: true })
    img.onload = () => {
      const size = 160, w = img.naturalWidth || size, h = img.naturalHeight || size, k = size / Math.max(w, h)
      const c = Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.round(w * k)), height: Math.max(1, Math.round(h * k)) })
      try {
        const g = c.getContext("2d", { willReadFrequently: true })!
        g.drawImage(img, 0, 0, c.width, c.height)
        const art = artOf({ data: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height })
        // Library logos lose nothing of their outline or over a tenth of it: a small part gone is a part of the logo gone.
        const seen = (hex: string) => art.pieces === 0 || readOn(art, lum(...rgb(hex))).gone < 0.04
        done({ drawn: true, onLight: seen(LIGHT), onDark: seen(DARK) })
      } catch { done({ drawn: true, onLight: true, onDark: true }) }
    }
    img.src = svgUri(code)
    return () => { live = false }
  }, [code])
  return look?.code === code ? look.look : null
}

/** The file's colour that sinks deepest into a ground. */
const sunkIn = (f: SvgFile, ground: string) => {
  const g = lum(...rgb(ground))
  return [...f.colors].sort((a, b) => ratioOf(lum(...rgb(a)), g) - ratioOf(lum(...rgb(b)), g))[0]
}

// ---------- Its pieces, in the measures of the canvas ----------
const STEP = cn(CARD, "flex flex-col gap-[18px] px-7 pt-[26px] pb-7 max-sm:px-4 max-sm:pt-5 max-sm:pb-5")
const H2 = "text-[19px] leading-7 font-bold tracking-[-.3px]"
const FIELD = cn("h-12 w-full min-w-0 rounded-[16px] bg-well px-4 text-base font-medium placeholder:text-muted-foreground aria-invalid:ring-2 aria-invalid:ring-destructive sm:text-[15px]", FOCUS)
const LABEL = "text-sm leading-5 font-semibold"
const SMALL = "text-[13px] leading-[19px] text-muted-foreground"
const TICK = cn("mt-px size-5 shrink-0 cursor-pointer rounded accent-primary", FOCUS)

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  const id = useId()
  return (
    <section aria-labelledby={id} className={STEP}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-[13.5px] font-bold text-primary-foreground tabular-nums">{n}</span>
        <h2 id={id} className={H2}>{title}</h2>
      </div>
      {children}
    </section>
  )
}

/** One ground of the preview, with its name under it. The colours are the grounds' own, in both themes. */
function Ground({ label, bg, children }: { label: string; bg?: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[19px] bg-well transition-colors motion-reduce:transition-none" style={bg ? { background: bg } : undefined}>{children}</div>
      <span className="pl-1.5 text-[13px] leading-5 text-muted-foreground">{label}</span>
    </div>
  )
}

function Check({ state, children }: { state: "ok" | "bad" | "wait"; children: ReactNode }) {
  return (
    <li className={cn("flex items-start gap-2.5 text-sm leading-[21px]", state === "bad" && "text-destructive", state === "wait" && "text-muted-foreground")}>
      <span aria-hidden="true" className={cn("grid size-5 shrink-0 place-items-center rounded-full text-xs font-bold", state === "ok" ? "bg-primary text-primary-foreground" : state === "bad" ? "bg-destructive/12" : "bg-muted")}>
        {state === "ok" ? <CheckIcon className="size-3" strokeWidth={3} /> : state === "bad" ? "!" : null}
      </span>
      <span>{children}</span>
    </li>
  )
}

// ---------- The page's form ----------
type Field = "file" | "name" | "source" | "sure"

export function RequestForm() {
  const lang = useLang()
  const t = tFor(lang)
  const [kind, setKind] = useState<Kind>("brand")
  const [code, setCode] = useState("")
  const [file, setFile] = useState("")
  const [name, setName] = useState("")
  const [cat, setCat] = useState("")
  const [main, setMain] = useState("")
  const [source, setSource] = useState("")
  const [use, setUse] = useState("")
  const [sure, setSure] = useState(false)
  const [over, setOver] = useState(false)
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState("")
  const [techs, setTechs] = useState<Item[]>([])
  const top = useRef<HTMLHeadingElement>(null)
  const refs = { file: useRef<HTMLInputElement>(null), name: useRef<HTMLInputElement>(null), source: useRef<HTMLInputElement>(null), sure: useRef<HTMLInputElement>(null) }
  const icon = kind === "icon"

  // ?name= and ?kind= fill the form, so "Request it" links elsewhere carry the search.
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    const k = p.get("kind")
    if (k && Object.hasOwn(KIND_OPT, k)) setKind(k as Kind)
    const n = p.get("name")
    if (n) setName(n.slice(0, 80))
  }, [])

  // The tech logos are a list of their own, loaded once a name is there to look up.
  const naming = name.trim().length > 1
  useEffect(() => { if (naming) import("@/lib/tech").then((m) => setTechs(m.techItems), () => { /* the rest still answers */ }) }, [naming])

  const art = useMemo(() => (code.trim() ? readSvg(code) : null), [code])
  const look = useLook(art?.is ? code : "")
  const good = !!art?.is && look?.drawn !== false
  const src = good ? svgUri(code) : ""
  const brandHex = art && art.colors.includes(main) ? main : art?.main ?? ""

  // Is it already in the library? The same name stops the form, near ones are only shown.
  const q = name.trim()
  // By the start of a word: "opay" is not Zalopay. A name that is both a brand and a tech logo shows once.
  const starts = (it: Item) => it.id === slug(q) || ` ${fold(it.name)}`.includes(` ${fold(q)}`) || !fold(it.name).includes(fold(q))
  const hits = q.length >= 2 && kind !== "own" ? [...search(q), ...search(q, techs)].filter((it, i, all) => starts(it) && all.findIndex((x) => fold(x.name) === fold(it.name)) === i).map((it) => (it.kind === "tech" ? { ...it, url: `tech/${it.id}/` } : it)) : []
  const same = kind === "brand" ? hits.find((it) => fold(it.name) === fold(q) || it.id === slug(q)) : undefined

  const miss: { field: Field; msg: string } | null =
    !icon && code.trim() && !art?.is ? { field: "file", msg: t("That isn't an SVG. Choose another file, or remove it.", "Đây không phải SVG. Hãy chọn file khác, hoặc bỏ nó ra.") }
    : !icon && look && !look.drawn ? { field: "file", msg: t("The browser can't draw this file. Export it again, or choose another.", "Trình duyệt không vẽ được file này. Hãy xuất lại, hoặc chọn file khác.") }
    : !icon && art && !art.safe ? { field: "file", msg: t("The file has code that runs inside it. Take that out first.", "File có mã chạy bên trong. Hãy gỡ ra trước.") }
    : !q ? { field: "name", msg: icon ? t("Say what you need drawn.", "Hãy ghi bạn cần hình gì.") : t("The brand's name is missing.", "Còn thiếu tên thương hiệu.") }
    : same ? { field: "name", msg: t(`${same.name} is already in vnlogos.`, `${same.name} đã có trong vnlogos rồi.`) }
    : !icon && !source.trim() ? { field: "source", msg: t("The link to the official source is missing.", "Còn thiếu link nguồn chính thức.") }
    : !icon && art && !sure ? { field: "sure", msg: t("Tick the box that says the file is the brand's own.", "Hãy tích ô xác nhận đây là file của hãng.") }
    : null

  const category = cat && catName("en", cat) + " · " + catName("vi", cat)
  const about = [icon && use.trim(), !icon && category && `Category · Nhóm: ${category}`, !icon && art && `Colour · Màu chính: ${brandHex}`].filter(Boolean).join("\n")
  const issue = issueUrl(REPO, { title: `[Request] ${q}`, kind: KIND_OPT[kind], name: q, source: source.trim(), use: about }, icon || !art ? "" : code)

  const note = sent || miss?.msg || (
    icon || !art ? t("Opens a filled-in request in a new tab. Nothing is posted until you press Create.", "Mở một yêu cầu đã điền sẵn ở tab mới. Chưa có gì được đăng cho tới khi bạn bấm Create.")
    : issue.whole ? t("Opens a filled-in request with your SVG in it. Nothing is posted until you press Create.", "Mở một yêu cầu đã điền sẵn, kèm mã SVG. Chưa có gì được đăng cho tới khi bạn bấm Create.")
    : t("This file is too long for the address, so its code is copied: paste it in the SVG box on GitHub, then press Create.", "File này dài quá nên mã được chép sẵn: dán vào ô SVG trên GitHub rồi bấm Create."))

  const put = (text: string, from: string) => {
    setCode(text); setFile(from); setMain(""); setSent(""); setOver(false)
    if (from && !name.trim()) setName(readSvg(text).title || nameFromFile(from))
  }
  const take = (f: File | undefined) => { setOver(false); if (f) f.text().then((s) => put(s, f.name), () => { /* unreadable */ }) }
  const drop = (e: DragEvent) => { e.preventDefault(); take(e.dataTransfer.files[0]) }
  const edit = <TValue,>(set: (v: TValue) => void) => (v: TValue) => { set(v); setSent("") }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (miss) { setTried(true); refs[miss.field].current?.focus(); return }
    const copied = issue.whole ? null : copyText(code, "", t("Couldn't copy", "Không chép được"))
    const w = window.open(issue.url, "_blank")
    if (w) {
      w.opener = null
      setSent(t("Your request is open in a new tab. Press Create on GitHub to post it.", "Yêu cầu đã mở ở tab mới. Bấm Create trên GitHub để đăng."))
      void copied?.then((ok) => setSent(ok
        ? t("Your request is open in a new tab. Paste the SVG code, already copied, in its SVG box, then press Create.", "Yêu cầu đã mở ở tab mới. Dán mã SVG vừa được chép vào ô SVG ở đó, rồi bấm Create.")
        : t("Your request is open in a new tab. Drop the file in its SVG box, then press Create.", "Yêu cầu đã mở ở tab mới. Thả file vào ô SVG ở đó, rồi bấm Create.")))
    }
    else location.href = issue.url
  }
  const swap = (k: Kind) => { setKind(k); setSent(""); setTried(false); top.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }) }
  const bad = (f: Field) => (tried && miss?.field === f ? { "aria-invalid": true as const, "aria-describedby": "rq-note" } : {})

  const facts = art?.is ? [
    `${(art.bytes / 1024).toLocaleString(LOCALE[lang], { maximumFractionDigits: 1, minimumFractionDigits: 1 })} KB`, art.box,
    art.colors.length === 1 ? t("1 colour", "1 màu") : t(`${art.colors.length} colours`, `${art.colors.length} màu`),
  ].filter(Boolean).join(" · ") : ""
  const lost = look && art && (!look.onDark ? "dark" : !look.onLight ? "light" : null)
  const hex = art && lost ? sunkIn(art, lost === "dark" ? DARK : LIGHT) : ""

  const nameField = (
    <div className="grid content-start gap-2">
      <label htmlFor="rq-name" className={LABEL}>{icon ? t("What it is called", "Tên") : t("Brand name", "Tên")}</label>
      <input ref={refs.name} id="rq-name" name="name" autoComplete="off" spellCheck={false} maxLength={80} className={FIELD} value={name} onChange={(e) => edit(setName)(e.target.value)}
        placeholder={icon ? "Cầu Rồng Đà Nẵng, bánh xèo, VietQR…" : "Phúc Long, MoMo, Vietjet…"} {...bad("name")} />
      {hits.length > 0 ? (
        <p id="rq-have" className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground">
          {t("Already in vnlogos:", "Đã có trong vnlogos:")}
          {(same ? [same] : hits.slice(0, 4)).map((it) => (
            <SiteLink key={it.key} to={it.url} className={cn("inline-flex min-h-8 items-center rounded-full bg-well px-3 font-semibold text-foreground transition-colors hover:bg-accent", FOCUS)}>{it.name}</SiteLink>
          ))}
        </p>
      ) : !icon && <span className={SMALL}>{t("Id in the library:", "Mã trong thư viện:")} <b className="font-semibold text-foreground">{slug(name) || "…"}</b></span>}
    </div>
  )
  const picture = (big: string, from = src) => (from
    ? <img key={from} src={from} alt="" className={cn(big, "object-contain motion-safe:animate-in motion-safe:duration-300 motion-safe:zoom-in-90")} />
    : <ImageIcon aria-hidden="true" className="size-6 text-[#8a8a8a]" strokeWidth={1.6} />)

  return (
    <>
      <section aria-labelledby="h-rq" className="flex flex-wrap items-end gap-x-10 gap-y-5 pt-[42px]">
        <div className="min-w-0 flex-[1_1_520px] max-[600px]:basis-full">
          <h1 id="h-rq" ref={top} tabIndex={-1} className="text-[34px] leading-[1.08] font-bold tracking-[-1.4px] text-balance outline-none min-[861px]:text-[46px]">
            {icon ? t("Ask for a new icon", "Xin một icon mới") : t("Submit a logo", "Gửi một logo")}
          </h1>
          <p className="mt-3.5 max-w-[58ch] text-[17px] leading-7 text-pretty text-muted-foreground">
            {icon
              ? t("A place, a dish or an object from Vietnam, drawn for vnlogos and free under MIT. Say what you need, and a filled-in request opens on GitHub for you to post.", "Một địa danh, món ăn hay đồ vật Việt Nam, vẽ riêng cho vnlogos và dùng miễn phí theo MIT. Ghi bạn cần gì, trang sẽ mở sẵn yêu cầu trên GitHub cho bạn bấm gửi.")
              : t("Drop the official SVG, then give its name and source. This page checks the file on the spot and opens a filled-in request on GitHub for you to post.", "Thả file SVG chính thức, ghi tên và nguồn. Trang này soát file ngay tại chỗ, rồi mở sẵn yêu cầu trên GitHub cho bạn bấm gửi.")}
          </p>
        </div>
        <a href={listUrl} className={PILL}><GitHubIcon className="size-4" />{t("Open requests", "Yêu cầu đang mở")}</a>
      </section>

      <form id="rq-form" noValidate onSubmit={submit} aria-labelledby="h-rq" className="mt-9 grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className={cn(TRAY, "grid grid-cols-[minmax(0,1fr)] gap-2")}>
          {!icon && (
            <Step n={1} title={t("SVG file", "File SVG")}>
              <label onDrop={drop} onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
                className={cn("relative flex min-h-32 cursor-pointer items-center gap-[18px] rounded-[19px] px-[22px] py-[18px] transition-colors hover:bg-accent has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 max-sm:gap-3.5 max-sm:px-4", over ? "bg-accent" : "bg-well")}>
                <span className={cn("grid size-[84px] shrink-0 place-items-center rounded-[22px] max-sm:size-[68px]", src ? "bg-white" : "bg-card")}>
                  {src ? <img src={src} alt="" className="size-[54px] object-contain max-sm:size-11" /> : <UploadIcon aria-hidden="true" className="size-6" />}
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block text-[15.5px] leading-6 font-semibold wrap-anywhere">{code.trim() ? file || t("Pasted code", "Mã vừa dán") : t("Drop an SVG here", "Thả file SVG vào đây")}</b>
                  <span className="mt-0.5 block text-sm leading-[21px] text-muted-foreground">{facts || t("From the brand's own site or press kit.", "Lấy từ website hoặc trang báo chí của hãng.")}</span>
                  <span className="mt-2 block text-sm leading-[21px] text-muted-foreground">{code.trim() ? t("Drop another file here, or click to choose.", "Kéo file khác vào đây hoặc bấm để chọn.") : t("Or click to choose. No file? A name and a link will do.", "Hoặc bấm để chọn. Chưa có file thì tên và link là đủ.")}</span>
                </span>
                <input ref={refs.file} type="file" accept=".svg,image/svg+xml" aria-label={t("Choose an SVG file", "Chọn file SVG")} {...bad("file")}
                  className="absolute inset-0 size-full cursor-pointer opacity-0" onChange={(e) => { take(e.target.files?.[0]); e.target.value = "" }} />
              </label>
              <div className="flex items-start justify-between gap-3">
                <details className="group min-w-0 flex-1">
                  <summary className={cn("inline-flex min-h-7 cursor-pointer list-none items-center gap-1.5 rounded-md text-sm font-semibold [&::-webkit-details-marker]:hidden", FOCUS)}>
                    <ChevronDownIcon aria-hidden="true" className="size-4 -rotate-90 transition-transform group-open:rotate-0 motion-reduce:transition-none" />{t("Paste SVG code instead", "Dán mã SVG thay cho file")}
                  </summary>
                  <textarea aria-label={t("SVG code", "Mã SVG")} spellCheck={false} value={code} onChange={(e) => put(e.target.value, "")}
                    className={cn("mt-2 block h-[120px] w-full resize-y rounded-[16px] bg-well px-4 py-3.5 font-mono text-[13px] leading-5", FOCUS)} />
                </details>
                {code.trim() && <button type="button" onClick={() => { put("", ""); setSure(false) }} className={cn("min-h-7 shrink-0 rounded-md text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground", FOCUS)}>{t("Remove", "Bỏ file")}</button>}
              </div>
            </Step>
          )}

          <Step n={icon ? 1 : 2} title={icon ? t("The drawing", "Hình bạn cần") : t("Brand", "Thương hiệu")}>
            {icon ? nameField : (
              <div className="grid grid-cols-[minmax(0,1fr)] gap-[18px] sm:grid-cols-2">
                {nameField}
                <div className="grid content-start gap-2">
                  <label htmlFor="rq-cat" className={LABEL}>{t("Category", "Nhóm")}</label>
                  <span className="relative">
                    <select id="rq-cat" value={cat} onChange={(e) => edit(setCat)(e.target.value)} className={cn(FIELD, "cursor-pointer appearance-none pr-11")}>
                      <option value="">{t("Not sure", "Chưa rõ")}</option>
                      {["Banks", ...categories].map((c) => [c, catName(lang, c)] as const).sort((a, b) => a[1].localeCompare(b[1], LOCALE[lang])).map(([c, label]) => <option key={c} value={c}>{label}</option>)}
                    </select>
                    <ChevronDownIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2" />
                  </span>
                </div>
              </div>
            )}
            {icon && (
              <div className="grid gap-2">
                <label htmlFor="rq-use" className={LABEL}>{t("What is it for?", "Dùng vào việc gì?")}</label>
                <textarea id="rq-use" rows={3} value={use} onChange={(e) => edit(setUse)(e.target.value)} className={cn(FIELD, "h-auto resize-y py-3 leading-6")}
                  placeholder={t("The app or screen, and the size or style you need", "App hay màn hình nào, kích thước hoặc kiểu bạn cần")} />
              </div>
            )}
            {!icon && art?.is && (
              <div className="grid gap-2">
                <span id="rq-hex" className={LABEL}>{t("Colours read from the file", "Màu đọc được từ file")}</span>
                <div role="group" aria-labelledby="rq-hex" className="flex flex-wrap gap-2">
                  {art.colors.slice(0, 12).map((c) => (
                    <button key={c} type="button" aria-pressed={c === brandHex} onClick={() => edit(setMain)(c)}
                      className={cn("inline-flex min-h-11 items-center gap-2 rounded-full pr-3.5 pl-[9px] text-[13.5px] font-semibold transition-colors", FOCUS, c === brandHex ? "bg-primary text-primary-foreground" : "bg-well hover:bg-accent")}>
                      <span aria-hidden="true" className="size-[26px] rounded-full ring-1 ring-black/10" style={{ background: c }} />{c}
                    </button>
                  ))}
                </div>
                <span className={SMALL}>{t("Pick the brand's main colour.", "Bấm để chọn màu chính của hãng.")}</span>
              </div>
            )}
          </Step>

          <Step n={icon ? 2 : 3} title={icon ? t("Reference", "Tham khảo") : t("Official source", "Nguồn chính thức")}>
            <div className="grid gap-2">
              <label htmlFor="rq-source" className={LABEL}>{icon ? t("A reference photo or link, if you have one", "Ảnh hoặc link tham khảo, nếu có") : t("Link to where the brand publishes its logo", "Link tới nơi hãng đăng logo")}</label>
              <input ref={refs.source} id="rq-source" name="source" type="url" inputMode="url" autoComplete="off" spellCheck={false} className={FIELD} value={source} onChange={(e) => edit(setSource)(e.target.value)}
                placeholder={icon ? "https://…" : t("https://… press page, website or app icon", "https://… trang báo chí, website hoặc icon app")} {...bad("source")} />
            </div>
            {!icon && (
              <div className="grid gap-3 text-[14.5px] leading-[22px]">
                <label className="flex cursor-pointer items-start gap-3"><input ref={refs.sure} type="checkbox" checked={sure} onChange={(e) => edit(setSure)(e.target.checked)} className={TICK} {...bad("sure")} />{t("This is the brand's own file. I haven't redrawn or recoloured it.", "Đây là file của hãng, mình không vẽ lại hay đổi màu.")}</label>
                <label className="flex cursor-pointer items-start gap-3"><input type="checkbox" checked={kind === "own"} onChange={(e) => edit(setKind)(e.target.checked ? "own" : "brand")} className={TICK} />{t("It's my own startup's logo.", "Đây là logo startup của mình.")}</label>
              </div>
            )}
          </Step>
        </div>

        <aside aria-label={icon ? t("Send", "Gửi") : t("Preview and checks", "Xem thử và soát file")} className={cn(TRAY, "grid grid-cols-[minmax(0,1fr)] gap-2", !icon && "lg:sticky lg:top-3")}>
          {!icon && (
            <>
              <div className={cn(CARD, "flex flex-col gap-4 p-5 max-sm:p-4")}>
                <h2 className={cn(H2, "pl-1.5")}>{t("Preview", "Xem thử")}</h2>
                <div className="grid grid-cols-2 gap-3">
                  <Ground label={t("On light", "Nền sáng")} bg={src ? LIGHT : undefined}>{picture("h-[56%] w-[58%]")}</Ground>
                  <Ground label={t("On dark", "Nền tối")} bg={DARK}>{picture("h-[56%] w-[58%]")}</Ground>
                  <Ground label={t("On its colour", "Trên màu hãng")} bg={src ? brandHex : undefined}>{picture("h-[56%] w-[58%]", src && svgUri(whiteSvg(code)))}</Ground>
                  <Ground label={t("At 48, 28 and 16", "Cỡ 48, 28, 16")} bg={src ? LIGHT : undefined}>
                    {src ? <span className="flex items-end gap-3.5"><img src={src} alt="" className="size-12 object-contain" /><img src={src} alt="" className="size-7 object-contain" /><img src={src} alt="" className="size-4 object-contain" /></span> : picture("")}
                  </Ground>
                </div>
              </div>
              <div className={cn(CARD, "flex flex-col gap-4 px-6 pt-[22px] pb-6 max-sm:px-5")}>
                <h2 className={H2}>{t("File check", "Soát file")}</h2>
                <ul aria-live="polite" className="grid gap-2.5">
                  {art?.is ? (
                    <>
                      <Check state={art.box ? "ok" : "bad"}>{art.box ? t(`Has a viewBox, ${art.box}`, `Có viewBox, ${art.box}`) : t("No viewBox, so it won't scale", "Thiếu viewBox, logo sẽ không co giãn")}</Check>
                      <Check state={art.safe ? "ok" : "bad"}>{art.safe ? t("No code runs inside it", "Không có mã chạy bên trong") : t("Code runs inside it; take that out", "Có mã chạy bên trong, cần gỡ ra")}</Check>
                      <Check state={art.vector ? "ok" : "bad"}>{art.vector ? t("A real vector drawing, no photo inside", "Là hình vector thật, không nhúng ảnh") : t("No vector shapes, or a photo inside", "Không có hình vector, hoặc có ảnh nhúng")}</Check>
                      <Check state={!look ? "wait" : !look.drawn || lost ? "bad" : "ok"}>
                        {!look ? t("Looking at it on light and dark…", "Đang xem trên nền sáng và nền tối…")
                          : !look.drawn ? t("The browser can't draw it", "Trình duyệt không vẽ được")
                          : lost === "dark" ? t(`${hex} sinks into a dark ground; add a dark version if the brand has one`, `Màu ${hex} bị chìm trên nền tối, nên gửi thêm bản nền tối nếu hãng có`)
                          : lost === "light" ? t(`${hex} sinks into a light ground; add a light version if the brand has one`, `Màu ${hex} bị chìm trên nền sáng, nên gửi thêm bản nền sáng nếu hãng có`)
                          : t("Clear on both light and dark", "Rõ trên cả nền sáng và nền tối")}
                      </Check>
                    </>
                  ) : code.trim() ? <Check state="bad">{t("That isn't an SVG", "Đây không phải SVG")}</Check> : (
                    <>
                      <Check state="wait">{t("Has a viewBox, so it scales", "Có viewBox để co giãn")}</Check>
                      <Check state="wait">{t("No code runs inside it", "Không có mã chạy bên trong")}</Check>
                      <Check state="wait">{t("A real vector drawing, no photo inside", "Là hình vector thật, không nhúng ảnh")}</Check>
                      <Check state="wait">{t("Clear on both light and dark", "Rõ trên cả nền sáng và nền tối")}</Check>
                    </>
                  )}
                </ul>
              </div>
            </>
          )}
          <div className="grid gap-2 p-2">
            <button type="submit" aria-describedby="rq-note" className={cn(PILL_INK, "min-h-[52px] text-[15.5px]", miss && "opacity-45")}><GitHubIcon className="size-[17px]" />{t("Continue on GitHub", "Tiếp tục trên GitHub")}</button>
            {!icon && (
              <button type="button" className={PILL_ON_TRAY} onClick={() => copyText([q, category, source.trim(), code.trim()].filter(Boolean).join("\n"), t("Copied", "Đã chép"), t("Couldn't copy", "Không chép được"))}>
                <CopyIcon className="size-4" />{t("Copy the submission", "Chép nội dung")}
              </button>
            )}
            <p id="rq-note" role="status" className={cn("mx-2 mt-1.5 mb-0.5 text-[13px] leading-[19px] text-muted-foreground", tried && miss && "font-semibold text-destructive")}>{note}</p>
          </div>
        </aside>
      </form>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-[14.5px] font-semibold max-sm:basis-full">{t("Something else", "Việc khác")}</span>
        <a href={`${REPO}/issues/new?template=outdated.yml`} className={PILL}>{t("Update an old logo", "Cập nhật logo cũ")}</a>
        <button type="button" className={PILL} onClick={() => swap(icon ? "brand" : "icon")}>{icon ? t("Submit a logo", "Gửi một logo") : t("Ask for a new icon", "Xin icon mới")}</button>
        <a href="mailto:hello@vnlogos.com" className={PILL}>{t("Have your brand's logo removed", "Chủ thương hiệu muốn gỡ logo")}</a>
      </div>
    </>
  )
}

// ---------- Board ----------
type Issue = {
  title: string; body: string; html_url: string; state: string; state_reason: string | null
  labels: { name: string }[]; reactions: { "+1": number }; comments: number
  created_at: string; closed_at: string | null; pull_request: boolean
}

// A request is an issue labelled request or add-logo, or titled [Request] / [Add] (labels are
// only applied when they exist in the repo).
const isRequest = (i: Issue) => !i.pull_request && (i.labels.some((l) => ["request", "add-logo"].includes(l.name)) || /^\[(request|add)\]/i.test(i.title))
const kindOf = (i: Issue): Kind => (/startup/i.test(i.body || "") ? "own" : /icon or drawing|hình vẽ mới/i.test(i.body || "") ? "icon" : "brand")
const titleOf = (i: Issue) => i.title.replace(/^\[(request|add)\]\s*/i, "") || i.title
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- the GitHub API omits reactions on some issues
const votes = (i: Issue) => i.reactions?.["+1"] || 0

function agoFor(lang: Lang) {
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" })
  return (d: string) => {
    const s = (new Date(d).getTime() - Date.now()) / 1000
    for (const [u, n] of [["year", 31536e3], ["month", 2592e3], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]] as const)
      if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u)
    return rtf.format(0, "minute")
  }
}

// Cached for 10 minutes: the API allows 60 unauthenticated calls an hour.
const KEY = "vn-requests", TTL = 6e5
type State = { at: "loading" } | { at: "error" } | { at: "done"; issues: Issue[] }

function useIssues(): State {
  const [found, setState] = useState<State>({ at: "loading" })
  useEffect(() => {
    let cached: { at: number; issues: Issue[] } | null = null
    try { cached = JSON.parse(sessionStorage.getItem(KEY) || "null") } catch { /* none */ }
    if (cached && Date.now() - cached.at < TTL) { setState({ at: "done", issues: cached.issues }); return }
    let live = true
    fetch(`https://api.github.com/repos/${repo}/issues?state=all&per_page=100&sort=updated`, { headers: { accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((all: any[]) => {
        const issues: Issue[] = all.map(({ title, body, html_url, state, state_reason, labels, reactions, comments, created_at, closed_at, pull_request }) =>
          ({ title, body: (body || "").slice(0, 400), html_url, state, state_reason, labels: labels.map((l: { name: string }) => ({ name: l.name })), reactions: { "+1": reactions?.["+1"] || 0 }, comments, created_at, closed_at, pull_request: !!pull_request }))
        try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), issues })) } catch { /* none */ }
        if (live) setState({ at: "done", issues })
      })
      .catch(() => { if (live) setState(cached ? { at: "done", issues: cached.issues } : { at: "error" }) })
    return () => { live = false }
  }, [])
  return found
}

/** The link beside the board's title. */
export function AllRequests() {
  const t = tFor(useLang())
  return (
    <a href={listUrl} className={cn("inline-flex min-h-8 items-center gap-1 rounded-md font-semibold text-foreground underline-offset-3 hover:underline", FOCUS)}>
      {t("All on GitHub", "Xem trên GitHub")} <ArrowUpRightIcon className="size-4" aria-hidden="true" />
    </a>
  )
}

export function RequestBoard() {
  const lang = useLang()
  const t = tFor(lang)
  const ui = t(UI.en, UI.vi)
  const state = useIssues()
  const ago = agoFor(lang)

  const reqs = state.at === "done" ? state.issues.filter(isRequest) : []
  const open = reqs.filter((i) => i.state === "open")
    .sort((a, b) => votes(b) - votes(a) || new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  const done = reqs.filter((i) => i.state === "closed" && i.state_reason === "completed")
    .sort((a, b) => new Date(b.closed_at!).getTime() - new Date(a.closed_at!).getTime()).slice(0, 5)

  return (
    <div className={cn(TRAY, "grid grid-cols-[minmax(0,1fr)] gap-1.5")}>
      <ol id="rq-list" aria-busy={state.at === "loading" || undefined} className={cn("grid grid-cols-[minmax(0,1fr)] gap-1.5", (state.at === "loading" || open.length > 1) && "md:grid-cols-2")}>
        {state.at === "loading" && Array.from({ length: 4 }, (_, i) => (
          <li key={i} className={cn(CARD_SM, "flex items-center gap-3 p-2.5")}>
            <Skeleton className="size-11 rounded-[14px]" />
            <div className="grid flex-1 gap-1.5"><Skeleton className="h-3.5 w-2/3" /><Skeleton className="h-3 w-1/3" /></div>
          </li>
        ))}
        {state.at === "error" && (
          <li className={cn(CARD_SM, "p-5 text-[14px] leading-[21px] text-muted-foreground")}>
            {ui.error} <a className="text-foreground underline underline-offset-3" href={`${REPO}/issues?q=is%3Aissue+is%3Aopen+label%3Arequest`}>{ui.errorLink}</a>
          </li>
        )}
        {state.at === "done" && !open.length && <li className={cn(CARD_SM, "p-5 text-[14px] leading-[21px] text-muted-foreground")}>{ui.empty}</li>}
        {open.slice(0, 12).map((i) => {
          const v = votes(i), c = i.comments
          const meta = [ui.kindShort[kindOf(i)], ago(i.created_at), c ? (c === 1 ? ui.comments1 : ui.comments.replace("{n}", String(c))) : ""].filter(Boolean).join(" · ")
          return (
            <li key={i.html_url}>
              <a href={i.html_url} className={cn(CARD_SM, FOCUS, "flex items-center gap-3 p-2.5 transition-colors hover:bg-well")}>
                <span className={cn("grid size-11 shrink-0 place-items-center content-center rounded-[14px] bg-muted", !v && "text-muted-foreground")}>
                  <b className="text-sm leading-none font-bold tabular-nums">{v}</b><small className="text-[11px] leading-none">👍</small>
                </span>
                <span className="grid min-w-0 gap-0.5">
                  <b className="truncate text-[14.5px] leading-5 font-semibold">{titleOf(i)}</b>
                  <small className="truncate text-[12.5px] leading-[18px] text-muted-foreground">{meta}</small>
                </span>
              </a>
            </li>
          )
        })}
      </ol>

      {done.length > 0 && (
        <div id="rq-shipped" className="px-3.5 pt-4 pb-3">
          <h3 className="mb-2 text-[14.5px] leading-5 font-bold">{t("Recently made", "Mới làm xong")}</h3>
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
            {done.map((i) => (
              <li key={i.html_url} className="flex items-baseline justify-between gap-3 text-sm">
                <a href={i.html_url} className="min-w-0 truncate hover:underline">{titleOf(i)}</a>
                <small className="shrink-0 text-xs text-muted-foreground">{ago(i.closed_at!)}</small>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
