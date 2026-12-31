// Payment strip maker: pick banks, e-wallets and cards, lay them out as a "We accept" row, and take
// it away as SVG, PNG, HTML or React, or embed it as one image from vnlogos.com/strip.svg (drawn by
// the Worker with the same code, worker/strip.js). The picks and options live in the address
// (?l=momo,visa&…), so a strip can be shared as a link. Layout and writers are in lib/strip.ts.
import { useEffect, useMemo, useRef, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ArrowLeftIcon, ArrowRightIcon, CodeXmlIcon, CopyIcon, DownloadIcon, LinkIcon, PlusIcon, SearchIcon, XIcon } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Input } from "@/components/ui/input"
import { CodeTabs } from "@/components/site/code"
import { ItemIcon } from "@/components/site/palette"
import { SiteLink } from "@/components/site/site-link"
import { CARD, NOTE, PAGE, PILL, PILL_INK, PageTop, SectionTop, TRAY } from "@/components/site/page-kit"
import { Seg } from "@/components/logo/parts"
import { copyText, fileText, saveFile } from "@/lib/actions"
import { svgPng } from "@/lib/cutout"
import { SITE, bankById, banks, brandById, items, search, type Item } from "@/lib/data"
import { techById, techItems } from "@/lib/tech"
import { href, useLang, useT, tFor, toLang } from "@/lib/i18n"
import { useMissedSearch } from "@/lib/missed-search"
import { seo } from "@/lib/seo"
import {
  DEFAULT_OPTS, GAPS, MAX_LOGOS, MAX_TITLE, PER_ROW, PRESETS, SIZES, layout, partOf, readQuery, standaloneSvg, stripEmbed, stripHtml, stripReact, stripSvg, svgRatio, writeQuery,
  type Part, type StripAlign, type StripBg, type StripOpts, type StripStyle, type StripTone,
} from "@/lib/strip"
import { cn } from "@/lib/utils"
import { siteFile } from "@/lib/tech-file"

export const Route = createFileRoute("/{-$lang}/payments")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "payments/",
      title: t("Payment logo strip maker: Vietnamese banks, e-wallets, cards · vnlogos", "Tạo dải logo thanh toán: ngân hàng, ví điện tử, thẻ · vnlogos"),
      description: t(`Pick MoMo, ZaloPay, VNPAY, Visa, Mastercard and ${banks.length} Vietnamese banks, lay them out as a “We accept” strip for your checkout, and take it as SVG, PNG, HTML or React.`, `Chọn MoMo, ZaloPay, VNPAY, Visa, Mastercard và ${banks.length} ngân hàng Việt Nam, xếp thành dải “Chấp nhận thanh toán” cho trang checkout, rồi tải SVG, PNG hoặc chép code HTML, React.`),
    })
  },
  component: Payments,
})

const DEFAULT_IDS = PRESETS[0].ids
const known = (id: string) => (bankById.get(id)?.logos.color ? true : brandById.has(id) || techById.has(id))
/** What can go in a strip: banks with a colour file, every brand, every tech logo. */
const POOL: Item[] = [...items.filter((it) => (it.kind === "bank" && it.img) || it.kind === "brand"), ...techItems]
const PAY_TECH = new Set(techItems.filter((it) => techById.get(it.id)!.categories.includes("payments")).map((it) => it.id))

/** The Worker turns these away in a title (worker/strip.js), so the field never takes them. */
// eslint-disable-next-line no-control-regex -- control characters are what it removes
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g

let ctx: CanvasRenderingContext2D | null = null
/** The title's width in the SVG's font; a fair guess before the browser can measure. */
function measure(text: string, size: number) {
  if (typeof document === "undefined") return text.length * size * 0.56
  ctx ??= document.createElement("canvas").getContext("2d")
  if (!ctx) return text.length * size * 0.56
  ctx.font = `600 ${size}px system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
  return ctx.measureText(text).width
}

function Payments() {
  const t = useT()
  const lang = useLang()
  const [ids, setIds] = useState<string[]>(DEFAULT_IDS)
  const [o, setO] = useState<StripOpts>(DEFAULT_OPTS)
  const [ratios, setRatios] = useState<Map<string, number>>(() => new Map())
  const [ready, setReady] = useState(false)
  const [zoom, setZoom] = useState(1)
  const set = <TKey extends keyof StripOpts>(k: TKey, v: StripOpts[TKey]) => setO((prev) => ({ ...prev, [k]: v }))

  // The address holds the strip: read it once, then keep it up to date.
  useEffect(() => {
    const q = readQuery(location.search)
    if (q.ids) setIds([...new Set(q.ids.filter(known))])
    setO(q.o)
    setReady(true)
  }, [])
  useEffect(() => {
    if (ready) history.replaceState(history.state, "", `${location.pathname}${writeQuery(ids, o)}`)
  }, [ids, o, ready])

  // Tech logos come in many shapes: read each one's viewBox once.
  useEffect(() => {
    for (const id of ids) {
      const tech = techById.get(id)
      if (!tech || ratios.has(id)) continue
      fileText(siteFile(partOf(id, ratios)!.src)).then((text) => {
        const r = svgRatio(text)
        if (r) setRatios((m) => new Map(m).set(id, r))
      }).catch(() => { /* stays square */ })
    }
  }, [ids, ratios])

  const darkPlain = o.bg === "dark" && o.style === "plain"
  const parts = useMemo(() => ids.map((id) => partOf(id, ratios, darkPlain)).filter((p): p is Part => p !== null), [ids, ratios, darkPlain])
  const L = useMemo(() => layout(parts, o, measure), [parts, o])
  const preview = useMemo(() => stripSvg(L, o, (p) => siteFile(p.src)), [L, o])
  const html = useMemo(() => stripHtml(L, o), [L, o])
  const react = useMemo(() => stripReact(L, o), [L, o])
  const embed = useMemo(() => stripEmbed(parts, o, t("We accept", "Chấp nhận thanh toán"), `${SITE.slice(0, -1)}${href(lang, "payments/")}`), [parts, o, t, lang])

  const move = (i: number, by: number) => setIds((list) => {
    const j = i + by
    if (j < 0 || j >= list.length) return list
    const next = [...list]
    ;[next[i], next[j]] = [next[j], next[i]]
    return next
  })
  const remove = (id: string) => setIds((list) => list.filter((x) => x !== id))
  const add = (id: string) => setIds((list) => (list.includes(id) ? list : [...list, id].slice(0, MAX_LOGOS)))

  const fail = t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép.")
  const empty = parts.length === 0
  const saveSvgFile = () => standaloneSvg(L, o).then((s) => saveFile(new Blob([s], { type: "image/svg+xml" }), "vnlogos-payments.svg", ["download", "payments"]))
  const savePngFile = () => standaloneSvg(L, o).then((s) => svgPng({ text: s }, L.w * 3)).then((b) => saveFile(b, "vnlogos-payments@3x.png", ["download", "payments"])).catch(() => { /* the SVG still works */ })
  const copySvgText = () => copyText(standaloneSvg(L, o), t("Copied the SVG", "Đã chép SVG"), fail, ["copy-svg", "payments"])
  const copyEmbed = () => copyText(embed.html, t("Copied the embed code. Paste it in an HTML block.", "Đã chép mã nhúng. Dán vào một khối HTML."), fail, ["copy-code", "payments"])
  const copyLink = () => copyText(location.href, t("Copied the link to this strip", "Đã chép link dải này"), fail, ["copy-url", "payments"])

  return (
    <main id="main" className={PAGE}>
      <PageTop
        id="h-pay" label={t("For checkout pages, receipts and shop windows", "Cho trang checkout, hoá đơn và quầy thu ngân")}
        title={t("Make a payment logo strip", "Tạo dải logo thanh toán")}
        lead={<>
          <p>
            {t(
              `Pick the e-wallets, cards and banks you take, from ${banks.length} Vietnamese banks, MoMo, ZaloPay, VNPAY, Visa, Mastercard and more. Set the size and look, then download an SVG or PNG, or copy the HTML or React code.`,
              `Chọn ví điện tử, thẻ và ngân hàng bạn nhận, từ ${banks.length} ngân hàng Việt Nam, MoMo, ZaloPay, VNPAY, Visa, Mastercard và nhiều hơn nữa. Chỉnh cỡ và kiểu, rồi tải SVG, PNG hoặc chép code HTML, React.`,
            )}
          </p>
          <p className="mt-3 text-[15px] leading-6">
            {t(<>Need a QR code customers scan at the counter? <SiteLink to="qr/" className="underline underline-offset-3">Make a shop QR stand</SiteLink>. For Tết, there's a <SiteLink to="lucky-money/" className="underline underline-offset-3">lì xì card with your QR</SiteLink>.</>,
              <>Cần mã QR cho khách quét ở quầy? <SiteLink to="qr/" className="underline underline-offset-3">Tạo bảng QR cho quán</SiteLink>. Dịp Tết thì có <SiteLink to="lucky-money/" className="underline underline-offset-3">thiệp lì xì kèm mã QR</SiteLink>.</>)}
          </p>
        </>}
      />

      <section aria-label={t("Strip maker", "Trình tạo dải")} className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] max-md:mt-8">
        {/* Preview and downloads */}
        <div className={cn(TRAY, "flex min-w-0 flex-col gap-2 lg:sticky lg:top-20 lg:self-start")}>
          <div className="lg-canvas relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden rounded-[27px] p-6 pt-20 sm:min-h-[380px] sm:p-10 sm:pt-20" data-bg={o.bg === "dark" ? "dark" : "grid"}>
            <div className="absolute top-3 left-3">
              <Seg<number> mono label={t("Preview zoom", "Phóng preview")} value={zoom} onChange={setZoom} options={[[1, "1×"], [2, "2×"]]} />
            </div>
            <span className="absolute top-3 right-3 flex h-11 items-center rounded-full bg-muted px-4 text-[13.5px] font-semibold whitespace-nowrap text-muted-foreground tabular-nums">{L.w} × {L.h}</span>
            {empty
              ? <p className="rounded-full bg-muted px-4 py-2 text-sm text-foreground">{t("Add a logo to start.", "Thêm một logo để bắt đầu.")}</p>
              : <div className="max-w-full [&>svg]:h-auto [&>svg]:max-w-full" style={{ width: L.w * zoom }} dangerouslySetInnerHTML={{ __html: preview.replace(/ width="\d+" height="\d+"/, ` width="${L.w * zoom}" height="${L.h * zoom}"`) }} />}
          </div>
          <div className={cn(CARD, "flex flex-wrap items-center gap-2 p-3")}>
            <button type="button" className={PILL_INK} disabled={empty} onClick={saveSvgFile}><DownloadIcon aria-hidden="true" /> SVG</button>
            <button type="button" className={PILL} disabled={empty} onClick={savePngFile}><DownloadIcon aria-hidden="true" /> PNG @3x</button>
            <button type="button" className={PILL} disabled={empty} onClick={copySvgText}><CopyIcon aria-hidden="true" /> {t("Copy SVG", "Chép SVG")}</button>
            <button type="button" className={PILL} disabled={empty} onClick={copyEmbed}><CodeXmlIcon aria-hidden="true" /> {t("Copy embed", "Chép mã nhúng")}</button>
            <button type="button" className={PILL} onClick={copyLink}><LinkIcon aria-hidden="true" /> {t("Copy link", "Chép link")}</button>
          </div>
        </div>

        {/* Controls */}
        <div className={cn(TRAY, "flex min-w-0 flex-col gap-2")}>
          <Panel title={t("Start from", "Bắt đầu từ")}>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button key={p.key} type="button" className={cn(PILL, "px-4 text-sm")} onClick={() => setIds(p.ids.filter(known))}>{t(p.en, p.vi)}</button>
              ))}
            </div>
          </Panel>
          <Panel title={t(`In the strip (${parts.length})`, `Trong dải (${parts.length})`)} action={parts.length > 0 && (
            <button type="button" className="relative rounded-full px-2 text-[13.5px] leading-5 text-muted-foreground outline-none after:absolute after:-inset-3 hover:text-foreground hover:underline hover:underline-offset-3 focus-visible:ring-3 focus-visible:ring-ring/50" onClick={() => setIds([])}>{t("Clear", "Xoá hết")}</button>
          )}>
            <Picked parts={parts} move={move} remove={remove} />
            <Adder picked={ids} add={add} />
          </Panel>
          <Panel title={t("Look", "Kiểu")}>
            <div className="grid gap-2.5">
              <Row label={t("Style", "Kiểu")}><Seg<StripStyle> label={t("Style", "Kiểu")} value={o.style} onChange={(v) => set("style", v)} options={[["badge", t("Badges", "Thẻ")], ["plain", t("Plain", "Trơn")]]} /></Row>
              <Row label={t("Colour", "Màu")}><Seg<StripTone> label={t("Colour", "Màu")} value={o.tone} onChange={(v) => set("tone", v)} options={[["color", t("Colour", "Màu")], ["gray", t("Grey", "Xám")]]} /></Row>
              <Row label={t("Ground", "Nền")}><Seg<StripBg> label={t("Ground", "Nền")} value={o.bg} onChange={(v) => set("bg", v)} options={[["light", t("White", "Trắng")], ["dark", t("Dark", "Tối")], ["none", t("Clear", "Trong")]]} /></Row>
              <Row label={t("Height", "Cao")}><Seg<number> mono label={t("Height in pixels", "Chiều cao, pixel")} value={o.h} onChange={(v) => set("h", v)} options={SIZES.map((s) => [s, String(s)])} /></Row>
              <Row label={t("Gap", "Cách")}><Seg<number> mono label={t("Gap in pixels", "Khoảng cách, pixel")} value={o.gap} onChange={(v) => set("gap", v)} options={GAPS.map((g) => [g, String(g)])} /></Row>
              <Row label={t("Per row", "Mỗi hàng")}><Seg<number> mono label={t("Logos per row", "Số logo mỗi hàng")} value={o.perRow} onChange={(v) => set("perRow", v)} options={PER_ROW.map((n) => [n, n === 0 ? t("All", "Hết") : String(n)])} /></Row>
              <Row label={t("Align", "Căn")}><Seg<StripAlign> label={t("Align", "Căn")} value={o.align} onChange={(v) => set("align", v)} options={[["center", t("Centre", "Giữa")], ["start", t("Left", "Trái")]]} /></Row>
              <Row label={t("Title", "Tiêu đề")}>
                <Input value={o.title} maxLength={MAX_TITLE} onChange={(e) => set("title", e.target.value.replace(CONTROL, ""))} placeholder={t("We accept", "Chấp nhận thanh toán")}
                  aria-label={t("Title above the logos", "Tiêu đề trên dải logo")} className="h-11 max-w-[260px]" />
              </Row>
            </div>
          </Panel>
        </div>
      </section>

      <section aria-labelledby="h-code">
        <SectionTop id="h-code" title={t("Put it in your site", "Gắn vào trang của bạn")} />
        <div id="embed" className="scroll-mt-24">
          <h3 className="text-xl leading-7 font-bold tracking-[-.4px]">{t("Embed it as one image", "Nhúng thành một ảnh")}</h3>
          <p className="mt-1.5 mb-4 max-w-[68ch] text-[15px] leading-6 text-pretty text-muted-foreground">
            {t("No package to install and no files to upload: one image address draws this strip, with every logo inside the image. It suits shop builders that take a bit of HTML, like Haravan, Sapo, WordPress and Shopify. Change the strip above and the code follows.",
              "Không cần cài gói hay tải file lên: một địa chỉ ảnh vẽ đúng dải này, logo nằm sẵn trong ảnh. Hợp với các nền tảng làm shop nhận một đoạn HTML như Haravan, Sapo, WordPress, Shopify. Sửa dải ở trên thì code đổi theo.")}
          </p>
          {empty ? null : <CodeTabs className="[&>pre]:max-h-[260px]" panes={[
            { tab: "HTML", code: embed.html, note: t(
              <>Haravan, Sapo: in the page or theme editor, switch the text box to HTML (the <code>&lt;&gt;</code> button) and paste. WordPress: a <code>Custom HTML</code> block. Shopify: a <code>Custom Liquid</code> section. The image links back to this maker; please keep the link.</>,
              <>Haravan, Sapo: trong trình sửa trang hoặc giao diện, chuyển ô soạn thảo sang HTML (nút <code>&lt;&gt;</code>) rồi dán. WordPress: khối <code>HTML tùy chỉnh</code> (Custom HTML). Shopify: mục <code>Custom Liquid</code>. Ảnh có link về trang tạo dải này, mong bạn giữ link.</>) },
            { tab: "Markdown", code: embed.md, plain: true, note: t("For a README, a forum post, Notion or anything else that takes Markdown.", "Cho README, bài đăng diễn đàn, Notion hay bất cứ chỗ nào nhận Markdown.") },
          ]} />}
        </div>
        <h3 className="mt-10 text-xl leading-7 font-bold tracking-[-.4px]">{t("Or build it from the files", "Hoặc dựng từ file logo")}</h3>
        <p className="mt-1.5 mb-4 max-w-[68ch] text-[15px] leading-6 text-pretty text-muted-foreground">
          {t(<>The HTML loads the files from the jsDelivr CDN. The React code uses the <code className="font-mono text-[0.9em]">vnlogos</code> package, so the logos ship with your app (<SiteLink to="docs/#components" className="underline underline-offset-3">components</SiteLink>).</>,
            <>Code HTML lấy file từ CDN jsDelivr. Code React dùng gói <code className="font-mono text-[0.9em]">vnlogos</code>, logo đi kèm app của bạn (<SiteLink to="docs/#components" className="underline underline-offset-3">component</SiteLink>).</>)}
        </p>
        {empty ? null : <CodeTabs panes={[{ tab: "HTML", code: html }, { tab: "React", code: react }]} className="[&>pre]:max-h-[420px]" />}
        <p className={cn(NOTE, "mt-3 max-w-[68ch]")}>
          {t(<>Bank, wallet and card names and logos belong to their owners. Show them only for the payment methods you really take. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Trademark notes</SiteLink>.</>,
            <>Tên và logo ngân hàng, ví, thẻ thuộc về chủ sở hữu. Chỉ hiện các phương thức bạn thật sự nhận. <SiteLink to="legal/#trademarks" className="underline underline-offset-3">Ghi chú về nhãn hiệu</SiteLink>.</>)}
        </p>
      </section>
    </main>
  )
}

function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={cn(CARD, "p-5")}>
      <div className="mb-3.5 flex items-center gap-2">
        <h2 className="text-[15px] leading-5 font-semibold">{title}</h2>
        <span className="ml-auto">{action}</span>
      </div>
      {children}
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1.5">
      <span className="w-[68px] flex-none text-[13.5px] text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

/** The logos in the strip, in order, each with move and remove buttons. */
function Picked({ parts, move, remove }: { parts: Part[]; move: (i: number, by: number) => void; remove: (id: string) => void }) {
  const t = useT()
  if (!parts.length) return <p className="mb-3 text-[13px] text-muted-foreground">{t("Nothing yet. Pick a set above or search below.", "Chưa có gì. Chọn một bộ ở trên hoặc tìm bên dưới.")}</p>
  const btn = "inline-grid size-9 flex-none place-items-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-4"
  return (
    <ol className="mb-3 grid max-h-[284px] gap-1 overflow-y-auto rounded-[14px] [scrollbar-width:thin]" aria-label={t("Logos in the strip", "Logo trong dải")}>
      {parts.map((p, i) => (
        <li key={p.id} className="flex h-11 items-center gap-2 rounded-[14px] bg-well pr-1 pl-2">
          <Thumb part={p} />
          <span className="min-w-0 flex-1 truncate text-sm font-semibold">{p.name}</span>
          <button type="button" className={btn} disabled={i === 0} onClick={() => move(i, -1)} aria-label={t(`Move ${p.name} left`, `Đưa ${p.name} sang trái`)}><ArrowLeftIcon /></button>
          <button type="button" className={btn} disabled={i === parts.length - 1} onClick={() => move(i, 1)} aria-label={t(`Move ${p.name} right`, `Đưa ${p.name} sang phải`)}><ArrowRightIcon /></button>
          <button type="button" className={btn} onClick={() => remove(p.id)} aria-label={t(`Remove ${p.name}`, `Bỏ ${p.name}`)}><XIcon /></button>
        </li>
      ))}
    </ol>
  )
}

function Thumb({ part }: { part: Part }) {
  if (part.kind === "brand") return <img src={`/thumbs/brands/${part.id}.png`} alt="" className="size-6 flex-none rounded-[6px]" style={{ background: part.bg }} />
  return <span className="grid h-6 w-10 flex-none place-items-center rounded-[6px] bg-white px-1"><img src={siteFile(part.src)} alt="" className="max-h-[70%] max-w-full" /></span>
}

/** Search banks, brands and tech logos and add one. With nothing typed, it offers wallets and cards. */
function Adder({ picked, add }: { picked: string[]; add: (id: string) => void }) {
  const t = useT()
  const [q, setQ] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const results = useMemo(() => {
    const base = q.trim() ? search(q, POOL) : POOL.filter((it) => (it.kind === "brand" && brandById.get(it.id)!.category === "E-wallets") || (it.kind === "tech" && PAY_TECH.has(it.id)) || it.kind === "bank")
    // Payment logos first among tech hits; the rest keep search order.
    const rank = (it: Item) => (it.kind === "tech" && !PAY_TECH.has(it.id) && q.trim() ? 1 : 0)
    return base.filter((it) => !picked.includes(it.id)).sort((a, b) => rank(a) - rank(b)).slice(0, 10)
  }, [q, picked])
  // A logo already in the strip is left out of the results, and is no miss.
  useMissedSearch(q, Boolean(q.trim()) && results.length === 0 && search(q, POOL).length === 0)
  const pick = (id: string) => { add(id); setQ(""); input.current?.focus() }
  return (
    <div>
      <InputGroup className="h-11">
        <InputGroupAddon className="pl-3.5"><SearchIcon /></InputGroupAddon>
        <InputGroupInput ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Add a bank, wallet or card…", "Thêm ngân hàng, ví, thẻ…")}
          aria-label={t("Search logos to add", "Tìm logo để thêm")}
          onKeyDown={(e) => { if (e.key === "Enter" && results[0]) { e.preventDefault(); pick(results[0].id) } }} />
      </InputGroup>
      <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={q.trim() ? t("Search results", "Kết quả tìm") : t("Suggestions", "Gợi ý")}>
        {results.map((it) => (
          <li key={it.key}>
            <button type="button" onClick={() => pick(it.id)} className={"inline-flex h-11 items-center gap-2 rounded-full bg-muted pr-3.5 pl-2.5 text-[13.5px] font-semibold transition-[background-color,scale] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] motion-reduce:transition-none"}
              aria-label={t(`Add ${it.name}`, `Thêm ${it.name}`)}>
              <ItemIcon it={it} size={22} />
              <span className="max-w-[140px] truncate">{it.name}</span>
              <PlusIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </button>
          </li>
        ))}
        {q.trim() && !results.length && <li className="text-[13px] text-muted-foreground">{t(`Nothing for “${q}”.`, `Không có “${q}”.`)} <SiteLink to="request/" className="underline underline-offset-3">{t("Request it", "Yêu cầu thêm")}</SiteLink></li>}
      </ul>
    </div>
  )
}

