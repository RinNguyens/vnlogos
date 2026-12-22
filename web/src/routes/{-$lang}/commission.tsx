// /commission/ and /vi/commission/: Đặt vẽ riêng. Order a hand-drawn line-icon set or seal from Rin, in the
// vnlogos line style, with a commercial licence. What you get, samples (free files only), the four
// steps, the packages, the order form, what is not taken on, and a FAQ.
// Settings: web/src/content/commission.ts (values in commission.json). While `open` is false the page
// is noindex and unlinked, and the form is replaced by an "Opening soon" note. Server: worker/commission.js.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, ClockIcon, LoaderIcon, XIcon } from "lucide-react"
import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { SiteLink } from "@/components/site/site-link"
import { COMMISSION, SAMPLE_ICONS, SAMPLE_SEALS, openingDate, type Package } from "@/content/commission"
import { vnd } from "@/content/heritage"
import { ApiError, availability, createCommission, saveCommission, type Availability } from "@/lib/commission-api"
import { dishById, maskVar } from "@/lib/data"
import { lineById } from "@/lib/lines"
import { href, tr, useLang, useT, type T, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/commission")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "commission/", noindex: !COMMISSION.open,
      title: t("Commission hand-drawn line icons or a seal · vnlogos", "Đặt vẽ riêng bộ line icon, con dấu cho quán, sản phẩm · vnlogos"),
      description: t("Have Rin draw a set of 6 or 12 line icons, or a seal, for your shop, product, company or hometown, in the vnlogos line style. You get SVG, PNG and a commercial licence.", "Đặt Rin vẽ tay một bộ 6 hoặc 12 line icon, hoặc một con dấu, cho quán, sản phẩm, công ty hay quê của bạn, cùng nét với thư viện vnlogos. Nhận SVG, PNG và giấy phép dùng thương mại."),
    })
  },
  component: Commission,
})

const { open, packages, perMonth, reviewDays, revisions, rights } = COMMISSION
const BRIEF_MIN = 10, BRIEF_MAX = 1200, MAX_REFS = 5 // the same limits as worker/commission.js
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const packageName = (p: Package, t: T) => t(p.name.en, p.name.vi)
const what = (p: Package, t: T) =>
  p.seal
    ? t("One round seal: your name around the ring, one drawing in the middle, in two colours.", "Một con dấu tròn: tên của bạn chạy quanh vòng, một hình vẽ ở giữa, hai màu.")
    : t(`${p.icons} line icons on the 24 px grid of the library, drawn from your shop, product or place.`, `${p.icons} line icon trên lưới 24 px như thư viện, vẽ từ chính quán, sản phẩm hay nơi chốn của bạn.`)

function Section({ id, eyebrow, title, children, className }: { id: string; eyebrow: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className={cn("scroll-mt-20 border-t px-5 py-14 sm:px-8 lg:px-12", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={`h-${id}`} className="mt-3 max-w-[22em] text-[clamp(24px,3vw,32px)] leading-tight font-semibold tracking-tight text-balance">{title}</h2>
      {children}
    </section>
  )
}

function Ticks({ items, icon = "check" }: { items: ReactNode[]; icon?: "check" | "x" }) {
  const Icon = icon === "check" ? CheckIcon : XIcon
  return (
    <ul className="grid gap-2.5">
      {items.map((x, i) => (
        <li key={i} className="grid grid-cols-[18px_minmax(0,1fr)] gap-2 text-[14px] leading-snug">
          <Icon className={cn("mt-0.5 size-4", icon === "check" ? "text-gold" : "text-muted-foreground")} aria-hidden="true" />
          <span className="text-muted-foreground">{x}</span>
        </li>
      ))}
    </ul>
  )
}

/** Has the month room for one more order? Asked of the Worker only when the page is open. */
function useAvailability() {
  const [a, setA] = useState<Availability | null>(null)
  useEffect(() => {
    if (!open) return
    availability().then(setA, () => setA(null))
  }, [])
  return a
}

function Commission() {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const avail = useAvailability()
  const full = Boolean(avail && avail.open && avail.left === 0)
  const rounds = revisions === 1 ? t("One round", "Một vòng") : t(`${revisions} rounds`, `${revisions} vòng`)

  const steps: [string, string][] = [
    [t("Send the brief", "Gửi brief"), t("What to draw, a few reference links, your name and email. Then pay the package by VietQR.", "Vẽ gì, vài link tham khảo, tên và email của bạn. Rồi chuyển khoản gói đã chọn bằng VietQR.")],
    [t("Confirm", "Chốt brief"), t(`Rin reads it and replies by email within ${reviewDays} working days: the list of drawings, or a question. If it can't be taken on, you get all the money back.`, `Rin đọc và trả lời qua email trong ${reviewDays} ngày làm việc: danh sách hình sẽ vẽ, hoặc câu hỏi thêm. Nếu không nhận được, bạn được hoàn lại toàn bộ.`)],
    [t("Drawing", "Vẽ"), t(`Drawn by hand, checked at real size, then sent as a preview. ${rounds} of changes included.`, `Vẽ tay, soát ở đúng cỡ thật, rồi gửi bản xem trước. Có ${revisions} vòng sửa.`)],
    [t("Files", "Nhận file"), t("SVG and PNG for every drawing, and the licence, by email.", "SVG và PNG của từng hình, kèm giấy phép, gửi qua email.")],
  ]

  const faq: [string, ReactNode][] = [
    [t("How is this different from the free line icons?", "Khác gì bộ line icon miễn phí?"),
      t("The free icons are about provinces and are MIT: anyone can use them. A commissioned set is about your shop, product or place, drawn in the same style, and comes with a licence made out to you.",
        "Bộ miễn phí vẽ về các tỉnh, theo MIT, ai dùng cũng được. Bộ đặt vẽ vẽ về chính quán, sản phẩm hay nơi chốn của bạn, cùng nét với thư viện, và có giấy phép đứng tên bạn.")],
    [t("What does the commercial licence cover?", "Giấy phép thương mại gồm những gì?"),
      <>
        {t("Use the drawings anywhere for your own business, with no limit on copies: website, app, menu, packaging, signs, clothes, social media and ads. You can't resell them as an icon pack.",
          "Dùng hình ở mọi chỗ cho việc kinh doanh của bạn, không giới hạn số lượng: website, app, menu, bao bì, biển hiệu, áo, mạng xã hội và quảng cáo. Không được bán lại chúng như một bộ icon.")}{" "}
        {rights.exclusive
          ? t("The set is yours alone: it is never sold or given to anyone else, and never goes into the free library.", "Bộ hình chỉ của bạn: không bán, không tặng ai khác, không đưa vào thư viện miễn phí.")
          : t("Rin keeps the copyright and may reuse generic subjects (a bowl of phở, a conical hat) in the library later; your name, lettering and anything only yours are never reused.", "Rin giữ quyền tác giả và có thể dùng lại những chủ đề chung (một bát phở, một chiếc nón) trong thư viện về sau; tên, chữ và những gì chỉ của riêng bạn thì không bao giờ.")}{" "}
        {rights.portfolio && t("Rin may show the work in his portfolio unless you ask him not to.", "Rin có thể đưa bộ hình vào portfolio, trừ khi bạn dặn trước là không.")}
      </>],
    [t("Is the seal a legal company seal?", "Con dấu có phải con dấu pháp nhân không?"),
      t("No. It is a drawing in the shape of a seal, for a logo, a sticker or packaging. It is not the seal a company stamps on documents.", "Không. Đó là hình vẽ theo kiểu con dấu, để làm logo, sticker hay in lên bao bì. Không phải con dấu doanh nghiệp đóng lên giấy tờ.")],
    [t("How long does it take?", "Bao lâu thì xong?"),
      t(`A reply to the brief within ${reviewDays} working days. Then ${packages.map((p) => t(`${p.days} working days for ${lang === "en" ? p.name.en.replace(/^A /, "a ") : tr(lang, p.name.en)}`, "")).join(", ")}. Only ${perMonth} orders are taken each month, so each gets the time it needs.`,
        `Trả lời brief trong ${reviewDays} ngày làm việc. Sau đó ${packages.map((p) => `${p.name.vi.toLowerCase()} mất ${p.days} ngày làm việc`).join(", ")}. Mỗi tháng chỉ nhận ${perMonth} đơn, để đơn nào cũng đủ thời gian.`)],
    [t("What if I want more changes, or more icons?", "Muốn sửa thêm, hay thêm icon thì sao?"),
      t(`${rounds} of changes come with every package. More rounds or more drawings are quoted by email before any work starts.`, `Gói nào cũng có ${revisions} vòng sửa. Sửa thêm hay vẽ thêm hình thì Rin báo giá qua email trước khi làm.`)],
    [t("Can I get a refund?", "Có được hoàn tiền không?"),
      t("If Rin can't take the brief on, you get the whole amount back. Once the brief is confirmed and drawing has started, there is no refund, but you always get the finished files.", "Nếu Rin không nhận brief, bạn được hoàn lại toàn bộ. Khi đã chốt brief và bắt đầu vẽ thì không hoàn tiền, nhưng bạn luôn nhận đủ file.")],
    [t("I'm paying from abroad, or need an invoice.", "Tôi trả từ nước ngoài, hoặc cần hoá đơn."),
      t(<>For now, payment is by VietQR transfer from a Vietnamese bank. Ask first on the <SiteLink to="request/" className="text-foreground underline underline-offset-3">requests page</SiteLink> if you need another way.</>,
        <>Hiện chỉ nhận chuyển khoản VietQR từ ngân hàng Việt Nam. Cần cách khác thì hỏi trước ở <SiteLink to="request/" className="text-foreground underline underline-offset-3">trang Yêu cầu</SiteLink>.</>)],
  ]

  return (
    <main id="main" className="frame mx-auto max-w-frame border-x">
      {/* Hero: the offer on the left, the style on the right (free files from the library). */}
      <section aria-labelledby="h-dv" className="grid items-center gap-10 px-5 pt-14 pb-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-12">
        <div>
          <span className="eyebrow block">{t("Commission a drawing", "Đặt vẽ riêng")}</span>
          <h1 id="h-dv" className="mt-3 max-w-[14em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
            {t("Hand-drawn icons for your shop, product or hometown", "Bộ icon vẽ tay cho quán, sản phẩm hay quê của bạn")}
          </h1>
          <p className="mt-4 max-w-[36em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
            {t("Rin, who draws the line icons of vnlogos, draws a set of 6 or 12 icons, or a seal, just for you, in the same line style as the library. You get SVG and PNG files and a commercial licence.",
              "Rin, người vẽ các line icon của vnlogos, vẽ riêng cho bạn một bộ 6 hoặc 12 icon, hoặc một con dấu, cùng nét với thư viện. Bạn nhận file SVG, PNG và giấy phép dùng thương mại.")}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {open ? (
              <a href="#order" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85">
                {t("Order a set", "Đặt vẽ")} <ArrowRightIcon className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-gold/60 bg-gold/[.06] px-4 text-sm font-medium">
                <ClockIcon className="size-4 text-gold" aria-hidden="true" /> {t("Opening soon", "Sắp mở")}
              </span>
            )}
            <a href="#packages" className="inline-flex h-10 items-center rounded-lg border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted">
              {t("See the packages", "Xem các gói")}
            </a>
          </div>
        </div>
        <Samples />
      </section>

      {/* What you get. */}
      <Section id="what-you-get" eyebrow={t("What you get", "Bạn nhận được gì")} title={t("A small set that looks like it belongs to you", "Một bộ hình nhỏ, nhìn là biết của bạn")}>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <Ticks items={[
            t("Drawn by hand from your references, not generated: the real bowl, the real shopfront, the real dish.", "Vẽ tay từ ảnh tham khảo của bạn, không phải ảnh AI: đúng cái bát, đúng mặt tiền quán, đúng món ăn."),
            t(<>Line icons as 24 × 24 SVG in <code className="font-mono text-[0.9em]">currentColor</code>, on the grid of the library and of Lucide, so they sit beside the icons you already use.</>,
              <>Line icon là SVG 24 × 24 bằng <code className="font-mono text-[0.9em]">currentColor</code>, cùng lưới với thư viện và Lucide, nên đứng cạnh các icon bạn đang dùng.</>),
            t("Transparent PNG at 512 px for every drawing, for menus, posts and print.", "PNG nền trong suốt 512 px cho từng hình, để in menu, đăng bài, in ấn."),
          ]} />
          <Ticks items={[
            t("A commercial licence made out to you or your company.", "Giấy phép thương mại đứng tên bạn hoặc công ty."),
            t(`${rounds} of changes after the preview.`, `${revisions} vòng sửa sau bản xem trước.`),
            t(`At most ${perMonth} orders a month, so each one is drawn with care.`, `Tối đa ${perMonth} đơn mỗi tháng, để đơn nào cũng được vẽ kỹ.`),
          ]} />
        </div>
      </Section>

      {/* How it works. */}
      <Section id="how-it-works" eyebrow={t("How it works", "Cách làm")} title={t("Four steps, all by email after the first", "Bốn bước, từ bước hai là qua email")}>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([b, s], i) => (
            <li key={b} className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 gap-y-0.5">
              <span aria-hidden="true" className="row-span-2 grid size-[30px] place-items-center rounded-full border border-gold font-mono text-[13px] text-gold">{i + 1}</span>
              <b className="text-[14.5px] font-semibold">{b}</b>
              <span className="text-[13.5px] leading-relaxed text-muted-foreground">{s}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Packages. */}
      <Section id="packages" eyebrow={t("Packages", "Các gói")} title={t("Pick the size of the set", "Chọn cỡ bộ hình")}>
        {!open && (
          <p className="mt-4 max-w-[39em] text-[14px] leading-relaxed text-muted-foreground">
            {t("Planned prices: they may still change before orders open.", "Giá dự kiến: có thể còn thay đổi trước khi mở nhận đơn.")}
          </p>
        )}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {packages.map((p) => (
            <div key={p.id} className={cn("flex flex-col rounded-2xl border bg-card p-5", p.icons === 12 && "border-gold/60 ring-1 ring-gold/30")}>
              <span className="font-semibold">{packageName(p, t)}</span>
              <span className="mt-3 text-[26px] leading-none font-bold tracking-tight">{vnd(p.vnd)}</span>
              <span className="mt-1 font-mono text-[11.5px] text-muted-foreground">
                {!vi && `about US$${p.usd} · `}{t(`${p.days} working days`, `${p.days} ngày làm việc`)}{!open && t(" · planned", " · dự kiến")}
              </span>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{what(p, t)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* The order form, or why it isn't here. */}
      <Section id="order" eyebrow={t("Order", "Đặt vẽ")} title={open && !full ? t("Tell Rin what to draw", "Kể Rin nghe cần vẽ gì") : t("Not taking orders right now", "Chưa nhận đơn lúc này")}>
        {!open ? (
          <Note>
            <b className="text-foreground">{t("Opening soon.", "Sắp mở.")}</b>{" "}
            {t(<>Prices and the drawing calendar are being set. Until then, ask for a free icon on the <SiteLink to="request/" className="text-foreground underline underline-offset-3">requests page</SiteLink>: the most-voted are drawn first.</>,
              <>Rin đang chốt giá và lịch vẽ. Trong lúc chờ, bạn có thể xin một icon miễn phí ở <SiteLink to="request/" className="text-foreground underline underline-offset-3">trang Yêu cầu</SiteLink>: cái nào nhiều bình chọn được vẽ trước.</>)}
          </Note>
        ) : full ? (
          <Note>
            <b className="text-foreground">{(perMonth === 1 ? t("This month is full (1 order a month).", "Tháng này đã đủ 1 đơn.") : t(`This month is full (${perMonth} orders a month).`, `Tháng này đã đủ ${perMonth} đơn.`))}</b>{" "}
            {avail?.next && t(`Orders open again on ${openingDate(avail.next, lang)}.`, `Đợt sau mở ngày ${openingDate(avail.next, true)}.`)}{" "}
            {t(<>Meanwhile, the <SiteLink to="request/" className="text-foreground underline underline-offset-3">requests page</SiteLink> takes free icon requests.</>,
              <>Trong lúc chờ, <SiteLink to="request/" className="text-foreground underline underline-offset-3">trang Yêu cầu</SiteLink> vẫn nhận yêu cầu icon miễn phí.</>)}
          </Note>
        ) : (
          <OrderForm left={avail?.left ?? null} />
        )}
      </Section>

      {/* Not taken on. */}
      <Section id="not-taken" eyebrow={t("Not taken on", "Không nhận")} title={t("What Rin doesn't draw", "Những gì Rin không vẽ")}>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <Ticks icon="x" items={[
            t("Redrawing someone else's logo, or a “version” of a brand's logo.", "Vẽ lại logo của người khác, hay một “phiên bản” logo của thương hiệu."),
            t("Trademarks, mascots or characters you don't own, or names you have no right to use.", "Nhãn hiệu, linh vật, nhân vật bạn không sở hữu, hay tên bạn không có quyền dùng."),
            t("State emblems, flags, and the seals of agencies or organisations.", "Quốc huy, cờ, con dấu của cơ quan, tổ chức."),
          ]} />
          <Ticks icon="x" items={[
            t("Real people drawn without their consent.", "Vẽ người thật khi chưa có sự đồng ý của họ."),
            t("Gambling, adult content, or anything meant to mislead.", "Cờ bạc, nội dung người lớn, hay bất cứ gì nhằm gây hiểu nhầm."),
            t("A full brand identity (palette, type, guidelines): the set is icons or a seal.", "Bộ nhận diện thương hiệu đầy đủ (màu, font, hướng dẫn): ở đây chỉ vẽ icon hoặc con dấu."),
          ]} />
        </div>
      </Section>

      <Section id="faq" eyebrow={t("FAQ", "Hỏi đáp")} title={t("Questions before you order", "Hỏi trước khi đặt")}>
        <Accordion type="multiple" defaultValue={["q0"]} className="mt-8 max-w-[52em] rounded-xl border bg-card">
          {faq.map(([q, a], i) => (
            <AccordionItem key={i} value={`q${i}`} className="px-4">
              <AccordionTrigger className="py-3.5 text-[14.5px] hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </main>
  )
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-[40em] rounded-2xl border border-dashed border-gold/70 bg-gold/[.06] p-5 text-[14.5px] leading-relaxed text-muted-foreground">{children}</p>
}

/** The style, from free files only: six line icons from logos/lines/ and two dish seals from logos/dishes/. */
function Samples() {
  const t = useT()
  return (
    <figure className="overflow-hidden rounded-2xl border bg-muted/40 p-4 sm:p-5">
      <ul className="grid grid-cols-3 gap-2.5">
        {SAMPLE_ICONS.map((id) => {
          const name = lineById.get(id)?.name ?? id
          return (
            <li key={id}>
              <SiteLink to={`icons/${id}/`} title={name} className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border bg-card p-2 transition-colors hover:border-gold">
                <span aria-hidden="true" className="mask-art size-10 text-foreground sm:size-12" style={maskVar(`/logos/lines/${id}.svg`)} />
                <span className="line-clamp-1 text-center text-[11px] text-muted-foreground">{name}</span>
              </SiteLink>
            </li>
          )
        })}
      </ul>
      <div className="mt-2.5 grid grid-cols-[repeat(2,minmax(0,1fr))_minmax(0,1fr)] gap-2.5">
        {SAMPLE_SEALS.map((id) => {
          const name = dishById.get(id)?.name ?? id
          return (
            <SiteLink key={id} to={`logo/${id}/`} title={name} className="grid aspect-square place-items-center rounded-xl border bg-card p-3 transition-colors hover:border-gold">
              <img src={`/logos/dishes/${id}-seal.svg`} alt={t(`Seal: ${name}`, `Con dấu ${name}`)} width={96} height={96} loading="lazy" className="size-full max-w-24" />
            </SiteLink>
          )
        })}
        <span className="flex items-center rounded-xl border border-dashed p-3 text-[12px] leading-snug text-muted-foreground">
          {t("Yours: your name around the ring.", "Của bạn: tên quán chạy quanh vòng.")}
        </span>
      </div>
      <figcaption className="mt-4 flex items-start gap-2 text-[12.5px] leading-snug text-muted-foreground">
        <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-gold" />
        {t("Free icons and seals from the library. A commissioned set is drawn the same way, about you.", "Line icon và con dấu miễn phí trong thư viện. Bộ đặt vẽ được vẽ cùng cách, về chính bạn.")}
      </figcaption>
    </figure>
  )
}

type Field = "brief" | "refs" | "name" | "email" | "agree"

function OrderForm({ left }: { left: number | null }) {
  const t = useT()
  const lang = useLang()
  const navigate = useNavigate()
  const [pkg, setPkg] = useState(packages[0].id)
  const [brief, setBrief] = useState("")
  const [refs, setRefs] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [agree, setAgree] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<{ field?: Field; msg: string } | null>(null)
  const chosen = packages.find((p) => p.id === pkg) ?? packages[0]

  const msg: Record<Field, string> = {
    brief: t("Say what to draw, in a sentence or two.", "Hãy viết vài câu về những gì cần vẽ."),
    refs: t(`Links only (https://…), one per line, at most ${MAX_REFS}.`, `Chỉ ghi link (https://…), mỗi dòng một link, tối đa ${MAX_REFS}.`),
    name: t("Write your name, so Rin knows whose transfer it is.", "Hãy ghi tên của bạn, để Rin biết khoản chuyển khoản là của ai."),
    email: t("That email doesn't look right.", "Email này chưa đúng."),
    agree: t("Tick the box to confirm the name and pictures are yours to use.", "Đánh dấu ô xác nhận tên và hình là của bạn, hoặc bạn được phép dùng."),
  }

  function check(): Field | null {
    if (brief.trim().length < BRIEF_MIN) return "brief"
    const list = refs.split(/\s+/).filter(Boolean)
    if (list.length > MAX_REFS || list.some((l) => !/^https?:\/\/\S+$/i.test(l))) return "refs"
    if (name.trim().length < 2) return "name"
    if (!EMAIL.test(email.trim())) return "email"
    if (!agree) return "agree"
    return null
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const bad = check()
    if (bad) { setErr({ field: bad, msg: msg[bad] }); document.getElementById(`dv-${bad}`)?.focus(); return }
    setBusy(true)
    setErr(null)
    try {
      const o = await createCommission({ package: pkg, brief: brief.trim(), refs: refs.trim(), name: name.trim(), email: email.trim(), agree, lang })
      saveCommission(o.code, o.token)
      navigate({ to: href(lang, "order/") as never, search: { code: o.code, t: o.token } as never })
    } catch (error) {
      const c = error instanceof ApiError ? error.code : "server"
      const next = (error as { next?: string }).next
      setErr(c in msg ? { field: c as Field, msg: msg[c as Field] }
        : { msg: c === "full" ? t(`This month's places were just taken.${next ? ` Orders open again on ${openingDate(next, lang)}.` : ""}`, `Vừa hết suất của tháng này.${next ? ` Đợt sau mở ngày ${openingDate(next, true)}.` : ""}`)
          : c === "closed" ? t("Orders aren't open right now.", "Hiện chưa nhận đơn.")
          : c === "network" ? t("Can't reach the server. Check your connection.", "Không kết nối được máy chủ. Kiểm tra mạng.")
          : t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút.") })
    } finally {
      setBusy(false)
    }
  }

  const invalid = (f: Field) => (err?.field === f ? { "aria-invalid": true, "aria-describedby": "dv-err" } : {})
  const clear = () => err && setErr(null)

  return (
    <form noValidate onSubmit={submit} className="mt-8 grid max-w-[46em] gap-6">
      <fieldset className="grid gap-2.5">
        <legend id="dv-pkg" className="mb-2.5 text-sm font-semibold">{t("Package", "Gói")}</legend>
        <RadioGroup name="package" value={pkg} onValueChange={setPkg} aria-labelledby="dv-pkg" className="grid gap-2 sm:grid-cols-3">
          {packages.map((p) => (
            <Label key={p.id} htmlFor={`dv-p-${p.id}`}
              className="relative flex cursor-pointer items-start gap-3 rounded-xl border bg-card p-3.5 font-normal transition-colors hover:border-muted-foreground has-[[data-state=checked]]:border-gold has-[[data-state=checked]]:bg-gold/8 has-[[data-state=checked]]:ring-1 has-[[data-state=checked]]:ring-gold has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-gold/30">
              <RadioGroupItem id={`dv-p-${p.id}`} value={p.id} className="mt-0.5 data-[state=checked]:border-gold data-[state=checked]:bg-gold" />
              <span className="grid gap-1">
                <b className="text-sm font-semibold">{packageName(p, t)}</b>
                <small className="font-mono text-[12.5px] text-muted-foreground">{vnd(p.vnd)}</small>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="dv-brief">{t("What to draw", "Vẽ gì")}</Label>
        <Textarea id="dv-brief" rows={5} maxLength={BRIEF_MAX} value={brief} onChange={(e) => { setBrief(e.target.value); clear() }} {...invalid("brief")}
          placeholder={chosen.seal
            ? t("The name on the seal, what it is (a shop, a product, a village), and the one thing to draw in the middle.", "Tên trên con dấu, đó là gì (quán, sản phẩm, làng quê), và một hình muốn vẽ ở giữa.")
            : t("The shop, product or place, what the set should show (e.g. the bowl, the grill, the herb basket, the paper fan), and where you'll use it (menu, app, packaging).", "Tên quán, sản phẩm hay nơi chốn, bộ hình cần có gì (ví dụ: bát bún, bếp nướng, rổ rau, quạt nan), và dùng ở đâu (menu, app, bao bì).")} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="dv-refs">{t("Reference links (optional)", "Link tham khảo (không bắt buộc)")}</Label>
        <Textarea id="dv-refs" rows={3} value={refs} onChange={(e) => { setRefs(e.target.value); clear() }} {...invalid("refs")} spellCheck={false}
          placeholder={"https://…\nhttps://…"} className="font-mono text-[13px]" />
        <small className="text-[12.5px] text-muted-foreground">
          {t(`Photos of the shop or product, a map, a shared folder. One per line, up to ${MAX_REFS}. No uploads: links only.`, `Ảnh quán, sản phẩm, bản đồ, thư mục chia sẻ. Mỗi dòng một link, tối đa ${MAX_REFS}. Không tải file lên, chỉ gửi link.`)}
        </small>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="dv-name">{t("Your name", "Tên của bạn")}</Label>
          <Input id="dv-name" placeholder="Nguyễn Văn An" autoComplete="name" maxLength={80} className="h-10" value={name}
            onChange={(e) => { setName(e.target.value); clear() }} {...invalid("name")} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="dv-email">{t("Email for the files", "Email nhận file")}</Label>
          <Input id="dv-email" placeholder={t("you@example.com", "ban@example.com")} type="email" inputMode="email" autoComplete="email" maxLength={120} className="h-10" value={email}
            onChange={(e) => { setEmail(e.target.value); clear() }} {...invalid("email")} />
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-[13.5px] leading-snug">
        <input id="dv-agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); clear() }} {...invalid("agree")}
          className="mt-0.5 size-4 shrink-0 accent-[var(--gold)]" />
        <span className="text-muted-foreground">
          {t("The name and pictures in this brief are mine, or I'm allowed to use them. This isn't a redraw of someone else's logo.", "Tên và hình trong brief là của tôi, hoặc tôi được phép dùng. Đây không phải vẽ lại logo của người khác.")}
        </span>
      </label>

      {err && <p id="dv-err" role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{err.msg}</p>}

      <div className="grid gap-2.5 sm:flex sm:items-center sm:gap-4">
        <button disabled={busy} className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
          {busy && <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />}
          {t(`Send and pay ${vnd(chosen.vnd)}`, `Gửi brief, thanh toán ${vnd(chosen.vnd)}`)} <ArrowRightIcon className="size-4" aria-hidden="true" />
        </button>
        <span className="text-[12.5px] text-muted-foreground">
          {t("By VietQR. If Rin can't take it on, you get it all back.", "Bằng VietQR. Nếu Rin không nhận, bạn được hoàn lại toàn bộ.")}
          {left !== null && left > 0 && t(` ${left} of ${perMonth} places left this month.`, ` Tháng này còn ${left}/${perMonth} suất.`)}
        </span>
      </div>
      <p className="text-[12px] leading-relaxed text-muted-foreground">
        {t(<>What is kept and for how long: <SiteLink to="privacy/#commission" className="underline underline-offset-2">privacy</SiteLink>.</>,
          <>Lưu gì và trong bao lâu: xem <SiteLink to="privacy/#commission" className="underline underline-offset-2">quyền riêng tư</SiteLink>.</>)}
      </p>
    </form>
  )
}
