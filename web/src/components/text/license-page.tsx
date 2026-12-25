// /license/: three kinds of terms side by side (what is vnlogos's own, under MIT; the bank and brand
// logos, their owners' trademarks; the paid Di sản packs), what the one you pick lets you do, then the
// license text. The wording is the site's own: the lists, paragraphs and table cells are read out of
// the license and legal texts in content/text-pages.ts, so every language keeps its translation.
// All three panels are in the HTML; the two not picked are only hidden.
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, CopyIcon, XIcon } from "lucide-react"
import { useRef, useState, type ReactNode } from "react"
import { DrumMark } from "@/components/site/drum"
import { SiteLink } from "@/components/site/site-link"
import { useProseLinks } from "@/components/text/prose"
import { TranslationNote } from "@/components/text/text-page"
import { EDITIONS, ICON_COUNT, SEAL_COUNT, TIERS, iconSrc, tierName, tierUse, type Edition } from "@/content/heritage"
import { PAGES, textPage, updatedIn, type TextPage } from "@/content/text-pages"
import { copyText } from "@/lib/actions"
import { REPO, bankById, banks, brandById, brands, dishById, dishes, lineCount, maskVar } from "@/lib/data"
import { tFor, useLang } from "@/lib/i18n"
import { lineById } from "@/lib/lines"
import { cn } from "@/lib/utils"

// ---- Reading the text pages. Their bodies are HTML with a fixed shape: h2 sections of p, ul and table.
const htmlOf = (p: TextPage) => p.parts.map((x) => (x.t === "html" ? x.html : "")).join("\n")
/** What stands between an h2 and the next one. */
const section = (html: string, id: string) => html.match(new RegExp(`<h2 id="${id}"[^>]*>[\\s\\S]*?</h2>([\\s\\S]*?)(?=<h2 |$)`))?.[1] ?? ""
/** The inner HTML of every <tag> in a piece. */
const each = (html: string, tag: string) => [...html.matchAll(new RegExp(`<${tag}(?: [^>]*)?>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => m[1].trim())
const rows = (html: string) => each(html, "tr").map((r) => each(r, "td")).filter((r) => r.length)
const unlink = (html: string) => html.replace(/<\/?a(?: [^>]*)?>/g, "")
const upper = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1)

type Mark = "yes" | "no" | "dot"
type Column = { title: string; mark: Mark; items: string[] }
/**
 * The legal notice's Do and Don't list as two columns. Where each line opens with its word in bold
 * ("<b>Do</b> show…"), the word names the column and leaves the line; where a language weaves the
 * word into the sentence, the lines stay whole and the first half is Do.
 */
function doDont(items: string[], yes: string, no: string): Column[] {
  const cut = items.map((li) => li.match(/^<b>([\s\S]*?)<\/b>\s*([\s\S]*)$/))
  if (items.length && cut.every(Boolean)) {
    const cols: Column[] = []
    for (const m of cut) {
      const title = m![1].replace(/[\s:：]+$/, "")
      const col = cols.find((c) => c.title === title) ?? cols[cols.push({ title, mark: cols.length ? "no" : "yes", items: [] }) - 1]
      col.items.push(upper(m![2]))
    }
    return cols
  }
  const half = Math.ceil(items.length / 2)
  return [{ title: yes, mark: "yes", items: items.slice(0, half) }, { title: no, mark: "no", items: items.slice(half) }]
}

type Choice = "mit" | "tm" | "pro"
type Card = { id: Choice; tag: string; title: string; desc: string; art: ReactNode }
type Panel = { id: Choice; eyebrow: string; title: string; chips: string[]; cols: Column[]; note: ReactNode }

// The pictures on a choice: three to a card, 38px each. The white tiles keep black ink in both themes.
const ART = "size-[38px] shrink-0"
const Tile = ({ children }: { children: ReactNode }) => <span className={cn(ART, "grid place-items-center rounded-xl bg-white text-[#171717]")}>{children}</span>
const Img = ({ src, className }: { src: string; className?: string }) => <img src={src} alt="" width={38} height={38} decoding="async" className={cn(ART, "object-contain", className)} />

const MARK: Record<Mark, ReactNode> = {
  yes: <CheckIcon className="size-[13px]" strokeWidth={2.6} aria-hidden="true" />,
  no: <XIcon className="size-[13px]" strokeWidth={2.6} aria-hidden="true" />,
  dot: <span className="size-1.5 rounded-full bg-foreground" />,
}
const EYEBROW = "text-[13.5px] leading-5 font-semibold text-muted-foreground"
const HTML = "[&_a]:underline [&_a]:decoration-dotted [&_a]:underline-offset-3 [&_a:hover]:decoration-solid [&_b]:font-bold [&_code]:font-mono [&_code]:text-[.88em]"

export function LicensePage() {
  const lang = useLang()
  const t = tFor(lang)
  const onLinks = useProseLinks()
  const [pick, setPick] = useState<Choice>("mit")
  // The panel rises into place on a change, not on the first paint.
  const [moved, setMoved] = useState(false)
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const lic = textPage(lang, "license"), legal = textPage(lang, "legal")
  const licHtml = htmlOf(lic), legalHtml = htmlOf(legal)
  const covers = section(licHtml, "covers"), youCan = section(licHtml, "you-can")
  const marks = section(legalHtml, "trademarks")
  const table = rows(covers)
  const fullText = lic.parts.find((p) => p.t === "code")?.code ?? ""
  // The file breaks its lines at 78 characters; on the page each paragraph runs to the card's width
  // instead, so a narrow screen does not break them twice. Copy gives the file as it is.
  const shownText = fullText.split(/\n{2,}/).map((par) => par.replace(/\s*\n\s*/g, " ")).join("\n\n")
  const head = (p: TextPage, id: string) => p.heads.find((h) => h.id === id)?.text ?? ""
  const pageName = (slug: string) => { const n = PAGES.find(([s]) => s === slug)?.[1]; return n ? t(n.en, n.vi) : slug }
  // "Copyright (c) 2026 Nguyễn Văn Rin" in the file; the legal notice names the owners in full.
  const year = fullText.match(/Copyright \(c\) (\d{4})/)?.[1]
  const owners = rows(section(legalHtml, "summary"))[0]?.[1]

  const dish = dishById.get("pho-bo"), line = lineById.get("khue-van-cac"), vcb = bankById.get("vcb")
  const tile = (id: string) => (brandById.has(id) ? <Img key={id} src={`/thumbs/brands/${id}.png`} className="rounded-[10px]" /> : null)
  const packs = [EDITIONS.at(0), EDITIONS.at(1), EDITIONS.at(17) ?? EDITIONS.at(2)].filter((e): e is Edition => !!e && e.icons.length > 0)
  const perPack = EDITIONS[0]?.icons.length ?? 0, sealsPerPack = EDITIONS[0]?.seals.length ?? 0
  const evenPacks = EDITIONS.every((e) => e.icons.length === perPack && e.seals.length === sealsPerPack)
  const extended = TIERS.find((x) => x.id === "extended")
  const keep = t("Keep in mind", "Cần nhớ")

  const cards: Card[] = [
    { id: "mit", tag: "MIT", title: t("vnlogos's own", "Của vnlogos"),
      desc: t(`Code and data, with ${dishes.length} dishes and ${lineCount} line icons drawn for vnlogos`, `Mã nguồn, dữ liệu, ${dishes.length} hình món ăn và ${lineCount} line icon`),
      art: <>
        {dish && <Img src={`/logos/${dish.logos.icon.file}`} />}
        {line && <Tile><span className="mask-art block size-6" style={maskVar(`/logos/${line.logo.file}`)} /></Tile>}
        <Tile><DrumMark size={26} /></Tile>
      </> },
    { id: "tm", tag: t("Trademarks", "Nhãn hiệu"), title: t("Their owners'", "Của chủ thương hiệu"),
      desc: t(`The logos of ${banks.length} banks and ${brands.length} brands`, `${banks.length} logo ngân hàng và ${brands.length} logo thương hiệu`),
      art: <>
        {vcb?.logos.round && <Img src={`/logos/${vcb.logos.round.file}`} className="rounded-full" />}
        {tile("highlands")}{tile("momo")}
      </> },
    { id: "pro", tag: t("Paid", "Trả phí"), title: t("Heritage packs", "Bộ Di sản"),
      desc: t(`Illustrated icons and seals of ${EDITIONS.length} provinces and cities`, `Icon minh hoạ và con dấu của ${EDITIONS.length} tỉnh, thành`),
      art: <>{packs.map((e) => <Img key={e.id} src={iconSrc(e, e.icons[0].id)} className="rounded-[10px]" />)}</> },
  ]

  const panels: Panel[] = [
    { id: "mit", eyebrow: lic.title, title: t("Everything vnlogos makes itself is free to use", "Mọi thứ vnlogos tự làm ra đều dùng tự do"),
      chips: table.map((r) => r[0]).filter(Boolean),
      cols: [
        { title: head(lic, "you-can"), mark: "yes", items: each(youCan, "li") },
        { title: keep, mark: "dot", items: [...each(youCan, "p"), ...each(section(legalHtml, "accuracy"), "p").slice(1).map(unlink)] },
      ],
      note: <span dangerouslySetInnerHTML={{ __html: each(covers, "p")[0] ?? "" }} /> },
    { id: "tm", eyebrow: head(legal, "trademarks"), title: t("A logo is there only to identify its bank or brand", "Logo chỉ để nhận ra đúng ngân hàng hay thương hiệu"),
      chips: table.map((r) => r[1]).filter(Boolean),
      cols: doDont(each(marks, "li"), t("Do", "Nên"), t("Don't", "Không")),
      note: <>
        <span dangerouslySetInnerHTML={{ __html: each(marks, "p")[0] ?? "" }} />{" "}
        <SiteLink to="legal/#trademarks" className="font-semibold whitespace-nowrap underline decoration-dotted underline-offset-3 hover:decoration-solid">{pageName("legal")}</SiteLink>
      </> },
    { id: "pro", eyebrow: t("A separate, paid license", "Giấy phép riêng, trả phí"), title: t("The Heritage packs are not under MIT: each tier has its own range of uses", "Bộ Di sản không theo MIT, mỗi gói một phạm vi dùng"),
      chips: [
        evenPacks ? t(`${perPack} illustrated icons per province`, `${perPack} icon minh hoạ mỗi tỉnh`) : t(`${ICON_COUNT} illustrated icons`, `${ICON_COUNT} icon minh hoạ`),
        evenPacks ? t(`${sealsPerPack} seals per province`, `${sealsPerPack} con dấu mỗi tỉnh`) : t(`${SEAL_COUNT} seals`, `${SEAL_COUNT} con dấu`),
        t(`${EDITIONS.length} provinces and cities`, `${EDITIONS.length} tỉnh, thành`),
      ],
      cols: [
        { title: t("By the tier you buy", "Theo gói bạn mua"), mark: "yes", items: TIERS.map((x) => `<b>${tierName(lang, x)}.</b> ${tierUse(lang, x)}`) },
        { title: keep, mark: "dot", items: [
          t("Previews carry a watermark; the files you buy do not.", "Ảnh xem trước có đóng dấu; file mua về thì không."),
          ...(extended ? [t(`Printing on goods for sale needs the ${tierName(lang, extended)} tier.`, `In lên hàng hoá để bán thì cần gói ${tierName(lang, extended)}.`)] : []),
        ] },
      ],
      note: <>
        {t("The license is in every zip", "Giấy phép nằm trong mỗi file zip")}. {t("The line icons of every province are free, under MIT.", "Line icon của mọi tỉnh thì miễn phí, theo MIT.")}{" "}
        <SiteLink to="heritage/" className="font-semibold whitespace-nowrap underline decoration-dotted underline-offset-3 hover:decoration-solid">{t("See the Heritage packs", "Xem các gói Di sản")}</SiteLink>
      </> },
  ]

  const copy = async () => {
    if (!(await copyText(fullText, t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-code", ""]))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  const more: { name: string; desc: string; to?: string; ext?: string }[] = [
    { name: pageName("legal"), desc: t("What is covered by what, and where the logos come from", "Phần nào theo điều khoản nào, logo lấy từ đâu"), to: "legal/" },
    { name: head(legal, "removal"), desc: t("For brand owners who want a logo changed or removed", "Dành cho chủ thương hiệu muốn sửa hoặc gỡ logo"), ext: `${REPO}/issues/new?template=removal.yml` },
    { name: pageName("privacy"), desc: t("What the site keeps when you use it and when you buy", "Trang lưu gì khi bạn dùng và khi bạn mua"), to: "privacy/" },
  ]
  const moreCls = "doc-go flex min-w-0 flex-[1_1_240px] flex-col gap-1 rounded-3xl bg-muted px-5 pt-[18px] pb-[19px] text-foreground no-underline outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

  return (
    <main id="main" className="lic mx-auto max-w-frame px-4 font-medium sm:px-6 2xl:px-12" onClick={onLinks}>
      <div className="mx-auto max-w-[1216px] pb-24">
        <section className="flex flex-wrap items-end gap-x-12 gap-y-6 pt-9 min-[861px]:pt-14">
          <div className="min-w-0 flex-[1.6_1_460px]">
            <p className={EYEBROW}>{lic.title}</p>
            <h1 className="mt-1.5 text-4xl leading-[1.06] font-bold tracking-[-1.6px] text-balance min-[861px]:text-[50px]">{t("Free to use, copy, change and sell", "Dùng, chép, sửa và bán tự do")}</h1>
            <p className="mt-4 max-w-[60ch] text-[17.5px] leading-[29px] text-pretty text-muted-foreground">{lic.intro}</p>
            <p className="mt-3 font-mono text-xs font-normal text-muted-foreground">{t("Last updated", "Cập nhật lần cuối")} {updatedIn(lang)}</p>
          </div>
          <div className="min-w-0 flex-[1_1_250px] rounded-[26px] bg-muted p-1.5">
            <div className="rounded-[20px] bg-card px-5 pt-4 pb-[17px]">
              <p className="font-mono text-[12.5px] leading-[18px] font-normal text-muted-foreground">package.json</p>
              <p className="mt-1.5 font-mono text-sm leading-[22px] font-normal">"license": <b className="font-bold">"MIT"</b></p>
              {year && <p className="mt-2.5 text-[13.5px] leading-5 text-muted-foreground" dangerouslySetInnerHTML={{ __html: `© ${year} ${owners || "Nguyễn Văn Rin"}` }} />}
            </div>
          </div>
        </section>
        {lang !== "en" && lang !== "vi" && <TranslationNote slug="license" className="mt-8" />}

        <section id="covers" aria-label={t("Three kinds of terms", "Ba loại điều khoản")} className="mt-10 rounded-[34px] bg-muted p-2 min-[861px]:mt-12">
          <div role="group" aria-label={t("Pick what you plan to use", "Chọn thứ bạn định dùng")} className="flex flex-wrap gap-2">
            {cards.map((c) => {
              const on = c.id === pick
              return (
                <button key={c.id} type="button" aria-pressed={on} aria-controls={`license-${c.id}`} onClick={() => { setMoved(moved || !on); setPick(c.id) }}
                  className={cn("lic-pick flex min-w-0 flex-[1_1_250px] flex-col gap-4 rounded-[27px] p-[22px_24px] text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50", on ? "bg-primary text-primary-foreground" : "bg-card text-foreground")}>
                  <span className="flex items-center justify-between gap-2.5">
                    <span className="lic-art flex gap-1.5">{c.art}</span>
                    <span className={cn("h-[26px] rounded-full px-[11px] text-[12.5px] leading-[26px] font-semibold whitespace-nowrap", on ? "bg-primary-foreground/15" : "bg-muted")}>{c.tag}</span>
                  </span>
                  <span>
                    <span className="block text-[22px] leading-7 font-bold tracking-[-.4px]">{c.title}</span>
                    <span className={cn("mt-[3px] block text-[14.5px] leading-[22px]", on ? "text-primary-foreground/70" : "text-muted-foreground")}>{c.desc}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <div id="you-can">
            {panels.map((p) => (
              <div key={p.id} id={`license-${p.id}`} hidden={p.id !== pick} className={cn("mt-2 rounded-[27px] bg-card p-[24px_20px_22px] min-[861px]:p-[28px_30px_30px]", moved && "doc-rise")}>
                <p className={EYEBROW}>{p.eyebrow}</p>
                <h2 className="mt-0.5 text-[26px] leading-[1.18] font-bold tracking-[-.7px] text-balance min-[861px]:text-[30px]">{p.title}</h2>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.chips.map((c) => <li key={c} className={cn("rounded-full bg-muted px-3 py-1.5 text-[13px] leading-[18px]", HTML)} dangerouslySetInnerHTML={{ __html: c }} />)}
                </ul>
                <div className="mt-[26px] flex flex-wrap gap-x-12 gap-y-7">
                  {p.cols.map((col) => (
                    <div key={col.title} className="min-w-0 flex-[1_1_320px]">
                      <h3 className="text-base leading-[22px] font-bold">{col.title}</h3>
                      <ul className="mt-3">
                        {col.items.map((item) => (
                          <li key={item} className="mt-3 flex gap-[11px] text-[15px] leading-6">
                            <span className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full bg-muted">{MARK[col.mark]}</span>
                            <span className={cn("min-w-0 text-pretty", HTML)} dangerouslySetInnerHTML={{ __html: item }} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className={cn("mt-[26px] rounded-[18px] bg-background px-[18px] py-3.5 text-[14.5px] leading-[23px] text-pretty", HTML)}>{p.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap items-start gap-x-12 gap-y-6 pt-14 min-[861px]:pt-[72px]">
          <div className="min-w-0 flex-[1_1_280px]">
            <p className={EYEBROW}>{t("Full text", "Toàn văn")}</p>
            <h2 id="text" className="mt-1 text-[26px] leading-[1.18] font-bold tracking-[-.7px] min-[861px]:text-[30px]">{lic.title}</h2>
            {each(section(licHtml, "text"), "p").map((html) => <p key={html} className={cn("mt-3 text-[15px] leading-6 text-pretty text-muted-foreground", HTML)} dangerouslySetInnerHTML={{ __html: html }} />)}
            <div className="mt-[18px] flex flex-wrap gap-2">
              <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-[17px] text-[14.5px] font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50">
                {copied ? <CheckIcon className="size-4" aria-hidden="true" /> : <CopyIcon className="size-4" aria-hidden="true" />}
                <span aria-live="polite">{copied ? t("Copied", "Đã chép") : t("Copy the full text", "Chép toàn văn")}</span>
              </button>
              <a href={`${REPO}/blob/main/LICENSE`} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-muted px-4 text-[14.5px] font-semibold text-foreground no-underline transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
                {t("View on GitHub", "Xem trên GitHub")}<ArrowUpRightIcon className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="min-w-0 flex-[2_1_480px] rounded-[28px] bg-muted p-1.5">
            <p className="px-3.5 pt-[9px] pb-2.5 font-mono text-[12.5px] leading-[18px] font-normal text-muted-foreground">LICENSE</p>
            <pre tabIndex={0} lang="en" aria-label={head(lic, "text") || lic.title}
              className="m-0 rounded-[22px] bg-card px-[18px] py-4 font-mono text-[12.5px] leading-[21px] font-normal whitespace-pre-wrap text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 min-[861px]:px-6 min-[861px]:py-5">{shownText}</pre>
          </div>
        </section>

        <nav aria-label={t("Related pages", "Trang liên quan")} className="mt-14 flex flex-wrap gap-2.5">
          {more.map((m) => {
            const inner = <>
              <span className="flex items-center justify-between gap-2 text-[15.5px] leading-[22px] font-bold">{m.name}{m.ext ? <ArrowUpRightIcon className="size-[17px] shrink-0" aria-hidden="true" /> : <ArrowRightIcon className="size-[17px] shrink-0" aria-hidden="true" />}</span>
              <span className="text-[13.5px] leading-5 text-muted-foreground">{m.desc}</span>
            </>
            return m.ext ? <a key={m.name} href={m.ext} className={moreCls}>{inner}</a> : <SiteLink key={m.name} to={m.to!} className={moreCls}>{inner}</SiteLink>
          })}
        </nav>
      </div>
    </main>
  )
}
