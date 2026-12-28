// /commission/ and /vi/commission/: Đặt vẽ riêng. Order a custom line-icon set or seal from Rin, in the
// vnlogos line style, with a commercial licence. What you get, samples (free files only), the four
// steps, the packages, the order form, what is not taken on, and a FAQ.
// Settings: web/src/content/commission.ts (values in commission.json). While `open` is false the page
// is noindex and unlinked, and the form is replaced by an "Opening soon" note. Server: worker/commission.js.
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ArrowRightIcon, ClockIcon, LoaderIcon } from "lucide-react"
import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { CARD, NOTE, PAGE, PILL, PILL_INK, PageTop, TRAY } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { CHOICE, CHOICES, CHOICE_DOT, FIELD_LABEL, FORM_CARD, FORM_ERROR, Faq, HINT, Notice, Section, SideSection, Steps, TICK_BOX, TickPair } from "@/components/text/offer"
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
      title: t("Commission custom line icons or a seal · vnlogos", "Đặt vẽ riêng bộ line icon, con dấu cho quán, sản phẩm · vnlogos"),
      description: t("Have Rin make a set of 6 or 12 line icons, or a seal, for your shop, product, company or hometown, with AI and in the vnlogos line style. You get SVG, PNG and a commercial licence.", "Đặt Rin làm một bộ 6 hoặc 12 line icon, hoặc một con dấu, cho quán, sản phẩm, công ty hay quê của bạn, vẽ bằng AI, cùng nét với thư viện vnlogos. Nhận SVG, PNG và giấy phép dùng thương mại."),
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
    [t("Drawing", "Vẽ"), t(`Drawn with AI, checked at real size, then sent as a preview. ${rounds} of changes included.`, `Vẽ bằng AI, soát ở đúng cỡ thật, rồi gửi bản xem trước. Có ${revisions} vòng sửa.`)],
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
    <main id="main" className={PAGE}>
      {/* The offer on the left, the style on the right (free files from the library). */}
      <PageTop
        className="items-start" id="h-dv" label={t("Commission a drawing", "Đặt vẽ riêng")}
        title={t("Custom icons for your shop, product or hometown", "Bộ icon riêng cho quán, sản phẩm hay quê của bạn")}
        lead={t("Rin, who makes the line icons of vnlogos, makes a set of 6 or 12 icons, or a seal, just for you, with AI and in the same line style as the library. You get SVG and PNG files and a commercial licence.",
          "Rin, người làm các line icon của vnlogos, làm riêng cho bạn một bộ 6 hoặc 12 icon, hoặc một con dấu, vẽ bằng AI, cùng nét với thư viện. Bạn nhận file SVG, PNG và giấy phép dùng thương mại.")}
        actions={<>
          {open ? (
            <a href="#order" className={PILL_INK}>{t("Order a set", "Đặt vẽ")} <ArrowRightIcon aria-hidden="true" /></a>
          ) : (
            <span className={cn(PILL, "pointer-events-none")}><ClockIcon aria-hidden="true" /> {t("Opening soon", "Sắp mở")}</span>
          )}
          <a href="#packages" className={PILL}>{t("See the packages", "Xem các gói")}</a>
        </>}
        aside={<Samples />}
      />

      {/* What you get. */}
      <Section id="what-you-get" label={t("What you get", "Bạn nhận được gì")} title={t("A small set that looks like it belongs to you", "Một bộ hình nhỏ, nhìn là biết của bạn")}>
        <TickPair
          left={[
            t("Drawn with AI from your references: the real bowl, the real shopfront, the real dish.", "Vẽ bằng AI từ ảnh tham khảo của bạn: đúng cái bát, đúng mặt tiền quán, đúng món ăn."),
            t(<>Line icons as 24 × 24 SVG in <code className="font-mono text-[0.9em]">currentColor</code>, on the grid of the library and of Lucide, so they sit beside the icons you already use.</>,
              <>Line icon là SVG 24 × 24 bằng <code className="font-mono text-[0.9em]">currentColor</code>, cùng lưới với thư viện và Lucide, nên đứng cạnh các icon bạn đang dùng.</>),
            t("Transparent PNG at 512 px for every drawing, for menus, posts and print.", "PNG nền trong suốt 512 px cho từng hình, để in menu, đăng bài, in ấn."),
          ]}
          right={[
            t("A commercial licence made out to you or your company.", "Giấy phép thương mại đứng tên bạn hoặc công ty."),
            t(`${rounds} of changes after the preview.`, `${revisions} vòng sửa sau bản xem trước.`),
            t(`At most ${perMonth} orders a month, so each one is drawn with care.`, `Tối đa ${perMonth} đơn mỗi tháng, để đơn nào cũng được vẽ kỹ.`),
          ]}
        />
      </Section>

      {/* How it works. */}
      <Section id="how-it-works" label={t("How it works", "Cách làm")} title={t("Four steps, all by email after the first", "Bốn bước, từ bước hai là qua email")}>
        <Steps items={steps} className="sm:grid-cols-2 lg:grid-cols-4" />
      </Section>

      {/* Packages. The large set stands in ink. */}
      <Section id="packages" label={t("Packages", "Các gói")} title={t("Pick the size of the set", "Chọn cỡ bộ hình")}
        lead={!open && t("Planned prices: they may still change before orders open.", "Giá dự kiến: có thể còn thay đổi trước khi mở nhận đơn.")}>
        <div className={cn(TRAY, "grid gap-2 md:grid-cols-3")}>
          {packages.map((p) => {
            const ink = p.icons === 12
            const quiet = ink ? "text-primary-foreground/70" : "text-muted-foreground"
            return (
              <div key={p.id} className={cn(CARD, "flex flex-col p-6", ink && "bg-primary text-primary-foreground")}>
                <span className="text-base leading-6 font-bold">{packageName(p, t)}</span>
                <span className="mt-2 text-[34px] leading-10 font-bold tracking-[-1px]">{vnd(p.vnd)}</span>
                <span className={cn("mt-1 text-[13px] leading-[19px]", quiet)}>
                  {!vi && `about US$${p.usd} · `}{t(`${p.days} working days`, `${p.days} ngày làm việc`)}{!open && t(" · planned", " · dự kiến")}
                </span>
                <p className={cn("mt-4 text-[15px] leading-[23px]", quiet)}>{what(p, t)}</p>
              </div>
            )
          })}
        </div>
      </Section>

      {/* The order form, or why it isn't here. */}
      <SideSection id="order" label={t("Order", "Đặt vẽ")} title={open && !full ? t("Tell Rin what to draw", "Kể Rin nghe cần vẽ gì") : t("Not taking orders right now", "Chưa nhận đơn lúc này")}>
        {!open ? (
          <Notice>
            <b className="text-foreground">{t("Opening soon.", "Sắp mở.")}</b>{" "}
            {t(<>Prices and the drawing calendar are being set. Until then, ask for a free icon on the <SiteLink to="request/" className="text-foreground underline underline-offset-3">requests page</SiteLink>: the most-voted are drawn first.</>,
              <>Rin đang chốt giá và lịch vẽ. Trong lúc chờ, bạn có thể xin một icon miễn phí ở <SiteLink to="request/" className="text-foreground underline underline-offset-3">trang Yêu cầu</SiteLink>: cái nào nhiều bình chọn được vẽ trước.</>)}
          </Notice>
        ) : full ? (
          <Notice>
            <b className="text-foreground">{(perMonth === 1 ? t("This month is full (1 order a month).", "Tháng này đã đủ 1 đơn.") : t(`This month is full (${perMonth} orders a month).`, `Tháng này đã đủ ${perMonth} đơn.`))}</b>{" "}
            {avail?.next && t(`Orders open again on ${openingDate(avail.next, lang)}.`, `Đợt sau mở ngày ${openingDate(avail.next, true)}.`)}{" "}
            {t(<>Meanwhile, the <SiteLink to="request/" className="text-foreground underline underline-offset-3">requests page</SiteLink> takes free icon requests.</>,
              <>Trong lúc chờ, <SiteLink to="request/" className="text-foreground underline underline-offset-3">trang Yêu cầu</SiteLink> vẫn nhận yêu cầu icon miễn phí.</>)}
          </Notice>
        ) : (
          <OrderForm left={avail?.left ?? null} />
        )}
      </SideSection>

      {/* Not taken on. */}
      <Section id="not-taken" label={t("Not taken on", "Không nhận")} title={t("What Rin doesn't draw", "Những gì Rin không vẽ")}>
        <TickPair icon="x"
          left={[
            t("Redrawing someone else's logo, or a “version” of a brand's logo.", "Vẽ lại logo của người khác, hay một “phiên bản” logo của thương hiệu."),
            t("Trademarks, mascots or characters you don't own, or names you have no right to use.", "Nhãn hiệu, linh vật, nhân vật bạn không sở hữu, hay tên bạn không có quyền dùng."),
            t("State emblems, flags, and the seals of agencies or organisations.", "Quốc huy, cờ, con dấu của cơ quan, tổ chức."),
          ]}
          right={[
            t("Real people drawn without their consent.", "Vẽ người thật khi chưa có sự đồng ý của họ."),
            t("Gambling, adult content, or anything meant to mislead.", "Cờ bạc, nội dung người lớn, hay bất cứ gì nhằm gây hiểu nhầm."),
            t("A full brand identity (palette, type, guidelines): the set is icons or a seal.", "Bộ nhận diện thương hiệu đầy đủ (màu, font, hướng dẫn): ở đây chỉ vẽ icon hoặc con dấu."),
          ]}
        />
      </Section>

      <SideSection id="faq" label={t("FAQ", "Hỏi đáp")} title={t("Questions before you order", "Hỏi trước khi đặt")}>
        <Faq items={faq} />
      </SideSection>
    </main>
  )
}

/** The style, from free files only: six line icons from logos/lines/ and two dish seals from logos/dishes/. */
function Samples() {
  const t = useT()
  return (
    <figure className={TRAY}>
      <ul className="grid grid-cols-3 gap-2">
        {SAMPLE_ICONS.map((id) => {
          const name = lineById.get(id)?.name ?? id
          return (
            <li key={id}>
              <SiteLink to={`icons/${id}/`} title={name} className={cn(CARD, "flex aspect-square flex-col items-center justify-center gap-2.5 p-2 transition-colors outline-none hover:bg-well focus-visible:ring-3 focus-visible:ring-ring/50")}>
                <span aria-hidden="true" className="mask-art size-10 text-foreground sm:size-12" style={maskVar(`/logos/lines/${id}.svg`)} />
                <span className="line-clamp-2 text-center text-balance text-[12.5px] leading-[18px] font-semibold text-muted-foreground">{name}</span>
              </SiteLink>
            </li>
          )
        })}
      </ul>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {SAMPLE_SEALS.map((id) => {
          const name = dishById.get(id)?.name ?? id
          return (
            <SiteLink key={id} to={`logo/${id}/`} title={name} className={cn(CARD, "grid aspect-square place-items-center p-3 transition-colors outline-none hover:bg-well focus-visible:ring-3 focus-visible:ring-ring/50")}>
              <img src={`/logos/dishes/${id}-seal.svg`} alt={t(`Seal: ${name}`, `Con dấu ${name}`)} width={96} height={96} loading="lazy" className="size-full max-w-24" />
            </SiteLink>
          )
        })}
        <span className="grid place-items-center p-3 text-center text-[13px] leading-[19px] font-semibold text-balance text-muted-foreground">
          {t("Yours: your name around the ring.", "Của bạn: tên quán chạy quanh vòng.")}
        </span>
      </div>
      <figcaption className={cn(NOTE, "px-3.5 pt-3 pb-2")}>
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
    <form noValidate onSubmit={submit} className={TRAY}><div className={cn(FORM_CARD, "grid gap-6")}>
      <fieldset className="grid gap-2.5">
        <legend id="dv-pkg" className={cn(FIELD_LABEL, "mb-2.5")}>{t("Package", "Gói")}</legend>
        <RadioGroup name="package" value={pkg} onValueChange={setPkg} aria-labelledby="dv-pkg" className={cn(CHOICES, "sm:grid-cols-3")}>
          {packages.map((p) => (
            <Label key={p.id} htmlFor={`dv-p-${p.id}`} className={CHOICE}>
              <RadioGroupItem id={`dv-p-${p.id}`} value={p.id} className={CHOICE_DOT} />
              <span className="grid gap-1">
                <b className="text-[14.5px] font-semibold">{packageName(p, t)}</b>
                <small className={HINT}>{vnd(p.vnd)}</small>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="dv-brief" className={FIELD_LABEL}>{t("What to draw", "Vẽ gì")}</Label>
        <Textarea id="dv-brief" rows={5} maxLength={BRIEF_MAX} value={brief} onChange={(e) => { setBrief(e.target.value); clear() }} {...invalid("brief")}
          placeholder={chosen.seal
            ? t("The name on the seal, what it is (a shop, a product, a village), and the one thing to draw in the middle.", "Tên trên con dấu, đó là gì (quán, sản phẩm, làng quê), và một hình muốn vẽ ở giữa.")
            : t("The shop, product or place, what the set should show (e.g. the bowl, the grill, the herb basket, the paper fan), and where you'll use it (menu, app, packaging).", "Tên quán, sản phẩm hay nơi chốn, bộ hình cần có gì (ví dụ: bát bún, bếp nướng, rổ rau, quạt nan), và dùng ở đâu (menu, app, bao bì).")} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="dv-refs" className={FIELD_LABEL}>{t("Reference links (optional)", "Link tham khảo (không bắt buộc)")}</Label>
        <Textarea id="dv-refs" rows={3} value={refs} onChange={(e) => { setRefs(e.target.value); clear() }} {...invalid("refs")} spellCheck={false}
          placeholder={"https://…\nhttps://…"} className="font-mono text-[13px]" />
        <small className={HINT}>
          {t(`Photos of the shop or product, a map, a shared folder. One per line, up to ${MAX_REFS}. No uploads: links only.`, `Ảnh quán, sản phẩm, bản đồ, thư mục chia sẻ. Mỗi dòng một link, tối đa ${MAX_REFS}. Không tải file lên, chỉ gửi link.`)}
        </small>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="dv-name" className={FIELD_LABEL}>{t("Your name", "Tên của bạn")}</Label>
          <Input id="dv-name" placeholder="Nguyễn Văn An" autoComplete="name" maxLength={80} className="h-11" value={name}
            onChange={(e) => { setName(e.target.value); clear() }} {...invalid("name")} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="dv-email" className={FIELD_LABEL}>{t("Email for the files", "Email nhận file")}</Label>
          <Input id="dv-email" placeholder={t("you@example.com", "ban@example.com")} type="email" inputMode="email" autoComplete="email" maxLength={120} className="h-11" value={email}
            onChange={(e) => { setEmail(e.target.value); clear() }} {...invalid("email")} />
        </div>
      </div>

      <label className="flex items-start gap-3 text-[14px] leading-[21px]">
        <input id="dv-agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); clear() }} {...invalid("agree")}
          className={TICK_BOX} />
        <span className="text-muted-foreground">
          {t("The name and pictures in this brief are mine, or I'm allowed to use them. This isn't a redraw of someone else's logo.", "Tên và hình trong brief là của tôi, hoặc tôi được phép dùng. Đây không phải vẽ lại logo của người khác.")}
        </span>
      </label>

      {err && <p id="dv-err" role="alert" className={FORM_ERROR}>{err.msg}</p>}

      <div className="grid gap-2.5 sm:flex sm:items-center sm:gap-4">
        <button disabled={busy} className={cn(PILL_INK, "sm:flex-none sm:whitespace-nowrap")}>
          {busy && <LoaderIcon className="animate-spin" aria-hidden="true" />}
          {t(`Send and pay ${vnd(chosen.vnd)}`, `Gửi brief, thanh toán ${vnd(chosen.vnd)}`)} <ArrowRightIcon aria-hidden="true" />
        </button>
        <span className={HINT}>
          {t("By VietQR. If Rin can't take it on, you get it all back.", "Bằng VietQR. Nếu Rin không nhận, bạn được hoàn lại toàn bộ.")}
          {left !== null && left > 0 && t(` ${left} of ${perMonth} places left this month.`, ` Tháng này còn ${left}/${perMonth} suất.`)}
        </span>
      </div>
      <p className={HINT}>
        {t(<>What is kept and for how long: <SiteLink to="privacy/#commission" className="underline underline-offset-2">privacy</SiteLink>.</>,
          <>Lưu gì và trong bao lâu: xem <SiteLink to="privacy/#commission" className="underline underline-offset-2">quyền riêng tư</SiteLink>.</>)}
      </p>
    </div></form>
  )
}
