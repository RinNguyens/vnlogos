// /claim/ and /vi/claim/: official brand pages. A brand or bank claims its vnlogos page: it proves it
// owns the domain on its page with a DNS TXT record, sends its official files and colours, and once Rin
// has read the claim, its page shows a verified mark. What claiming gives, what it doesn't, the steps,
// the claim itself and a FAQ. Free to claim. `#brand=<id>` picks the brand (the link on each logo page):
// after a #, so crawlers see one /claim/ and not one address per brand. Older `?brand=<id>` links still work.
// Settings: web/src/content/claim.ts (values in claim.json). While `open` is false the page is noindex and
// unlinked, and the claim form is replaced by an "Opening soon" note. Server: worker/claim.js.
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, ClockIcon, CopyIcon, LoaderIcon, XIcon } from "lucide-react"
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { LogoArt } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { CLAIM, claimCopy, claimDomains } from "@/content/claim"
import { copyText } from "@/lib/actions"
import { ApiError, claimCheck, claimSubmit, claimToken, type ClaimDone, type ClaimToken } from "@/lib/claim-api"
import { REPO, banks, brands, fold, type Bank, type Brand } from "@/lib/data"
import { useLang, useT, type T, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/claim")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "claim/", noindex: !CLAIM.open,
      title: t("Claim your brand's official page on vnlogos", "Nhận trang chính chủ cho thương hiệu trên vnlogos"),
      description: t("Is your brand or bank on vnlogos? Prove your domain with one DNS record, send your official logo files and colours, and your page gets an Official mark. Free.", "Thương hiệu hay ngân hàng của bạn có trên vnlogos? Chứng minh tên miền bằng một bản ghi DNS, gửi file logo và màu chính thức, và trang của bạn có dấu Chính chủ. Miễn phí."),
    })
  },
  component: Claim,
})

const { open, record, prefix, reviewDays, maxFiles, maxColours, noteMax } = CLAIM
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const HEX = /^#?[0-9a-f]{6}$/i

/** Every bank and brand that can be claimed: those with an official website on vnlogos. */
type Claimable = { kind: "brand"; e: Brand; domains: string[] } | { kind: "bank"; e: Bank; domains: string[] }
const CLAIMABLE: Claimable[] = [
  ...banks.map((e) => ({ kind: "bank" as const, e, domains: claimDomains(e) })),
  ...brands.map((e) => ({ kind: "brand" as const, e, domains: claimDomains(e) })),
].filter((c) => c.domains.length > 0)

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="scroll-mt-20 border-t px-5 py-14 sm:px-8 lg:px-12">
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

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-[40em] rounded-2xl border border-dashed border-gold/70 bg-gold/[.06] p-5 text-[14.5px] leading-relaxed text-muted-foreground">{children}</p>
}

const Code = ({ children }: { children: ReactNode }) => <code className="font-mono text-[0.9em] break-all text-foreground">{children}</code>
const A = ({ to, children }: { to: string; children: ReactNode }) => <SiteLink to={to} className="text-foreground underline underline-offset-3">{children}</SiteLink>

function Claim() {
  const t = useT()
  const lang = useLang()

  const steps: [string, ReactNode][] = [
    [t("Find your page", "Tìm trang của bạn"), t("Pick your brand or bank. The domain is the official website already on its page.", "Chọn thương hiệu hay ngân hàng. Tên miền là website chính thức đang có trên trang đó.")],
    [t("Add one DNS record", "Thêm một bản ghi DNS"), <>{t("A TXT record named", "Một bản ghi TXT tên")} <Code>{record}.&lt;domain&gt;</Code> {t("with the value vnlogos gives you. It changes each month.", "với giá trị vnlogos đưa. Giá trị đổi mỗi tháng.")}</>],
    [t("Check", "Kiểm tra"), t("vnlogos reads the record through public DNS. It can take a few minutes, sometimes hours, to show.", "vnlogos đọc bản ghi qua DNS công khai. Có thể mất vài phút, đôi khi vài giờ mới thấy.")],
    [t("Send files and colours", "Gửi file và màu"), t("Links to your SVG or PNG logo on your own site or a press kit, your brand colours, and a work email.", "Link file logo SVG hoặc PNG trên website của bạn hay một bộ press kit, màu thương hiệu, và email công việc.")],
    [t("Review and mark", "Duyệt và gắn dấu"), t(`Rin reads it by hand and replies within ${reviewDays} days. Once your files are in, the page shows the mark.`, `Rin đọc từng yêu cầu và trả lời trong ${reviewDays} ngày. Khi file mới đã vào, trang hiện dấu Chính chủ.`)],
  ]

  const faq: [string, ReactNode][] = [
    [t("Does it cost anything?", "Có mất phí không?"),
      t("No. Claiming your page, the review and the mark are free, and the library stays free for everyone. Paid extras for official pages may come later; nothing is priced today, and anything already claimed stays claimed.",
        "Không. Nhận trang, duyệt và dấu Chính chủ đều miễn phí, và thư viện vẫn miễn phí cho mọi người. Sau này có thể có thêm phần trả phí cho trang chính chủ; hiện chưa có giá nào, và trang đã nhận vẫn giữ nguyên.")],
    [t("Is this a licence to use our trademark, or from us to vnlogos?", "Đây có phải giấy phép nhãn hiệu không?"),
      t(<>Neither. Your logo stays your trademark, and the mark does not mean vnlogos is affiliated with you or that you endorse anyone's use of it. It only says the files and colours on the page came from you. The <A to="legal/#trademarks">trademark notes</A> still apply.</>,
        <>Không, theo cả hai chiều. Logo vẫn là nhãn hiệu của bạn, và dấu này không có nghĩa vnlogos liên kết với bạn hay bạn bảo trợ việc ai đó dùng logo. Nó chỉ cho biết file và màu trên trang đến từ chính bạn. <A to="legal/#trademarks">Ghi chú về nhãn hiệu</A> vẫn áp dụng.</>)],
    [t("Why DNS and not an email?", "Sao lại dùng DNS mà không phải email?"),
      t("Only someone who runs your domain can add a record to it, so it proves more than an address that looks right. Nobody at vnlogos needs access to anything, and the record can come off once the page is marked.",
        "Chỉ người quản lý tên miền mới thêm được bản ghi vào đó, nên nó chứng minh chắc hơn một địa chỉ email trông có vẻ đúng. vnlogos không cần quyền truy cập gì, và bản ghi có thể gỡ khi trang đã có dấu.")],
    [t("Our domain isn't the one on the page.", "Tên miền của chúng tôi không phải cái trên trang."),
      t(<>Only the official website shown on the page can claim it. If that website is wrong or out of date, <a href={`${REPO}/issues/new?template=outdated.yml`} className="text-foreground underline underline-offset-3">tell us</a> first and it will be corrected.</>,
        <>Chỉ website chính thức đang hiện trên trang mới nhận được trang đó. Nếu website đó sai hoặc đã cũ, hãy <a href={`${REPO}/issues/new?template=outdated.yml`} className="text-foreground underline underline-offset-3">báo vnlogos</a> trước để sửa.</>)],
    [t("Our brand isn't in vnlogos yet.", "Thương hiệu của chúng tôi chưa có trên vnlogos."),
      t(<>Ask for it on the <A to="request/">requests page</A> with a link to the official file. Once it is in, you can claim the page.</>,
        <>Gửi yêu cầu ở <A to="request/">trang Yêu cầu</A> kèm link file chính thức. Khi đã có trên vnlogos, bạn nhận trang được.</>)],
    [t("What is kept about us?", "vnlogos lưu gì về chúng tôi?"), claimCopy("kept", lang)],
    [t("Can we have the logo removed instead?", "Chúng tôi muốn gỡ logo thì sao?"),
      t(<>Yes, that is a separate request: <a href={`${REPO}/issues/new?template=removal.yml`} className="text-foreground underline underline-offset-3">ask for a removal</a>.</>,
        <>Được, đó là một yêu cầu khác: <a href={`${REPO}/issues/new?template=removal.yml`} className="text-foreground underline underline-offset-3">yêu cầu gỡ</a>.</>)],
  ]

  return (
    <main id="main" className="frame mx-auto max-w-frame border-x">
      <section aria-labelledby="h-claim" className="grid items-center gap-10 px-5 pt-14 pb-12 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:px-12">
        <div>
          <span className="eyebrow block">{t("Official brand pages", "Trang chính chủ")}</span>
          <h1 id="h-claim" className="mt-3 max-w-[14em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
            {t("Your brand's page, with your own files", "Trang thương hiệu của bạn, bằng chính file của bạn")}
          </h1>
          <p className="mt-4 max-w-[36em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
            {t("Developers copy brand and bank logos from vnlogos into apps every day. Claim your page to make sure they get the right file and colours from the source, and an Official mark that says so. Free.",
              "Mỗi ngày lập trình viên chép logo thương hiệu, ngân hàng từ vnlogos vào app. Nhận trang của bạn để họ lấy đúng file và màu từ nguồn, kèm dấu Chính chủ cho biết điều đó. Miễn phí.")}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {open ? (
              <a href="#claim" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85">
                {t("Claim your page", "Nhận trang")} <ArrowRightIcon className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-gold/60 bg-gold/[.06] px-4 text-sm font-medium">
                <ClockIcon className="size-4 text-gold" aria-hidden="true" /> {t("Opening soon", "Sắp mở")}
              </span>
            )}
            <a href="#how-it-works" className="inline-flex h-10 items-center rounded-lg border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted">
              {t("See the steps", "Xem các bước")}
            </a>
          </div>
        </div>
        <Preview />
      </section>

      <Section id="what-you-get" eyebrow={t("What claiming gives", "Nhận trang được gì")} title={t("The right logo, from the source", "Đúng logo, từ chính nguồn")}>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <Ticks items={[
            t("Your official files replace ours: the SVG or PNG from your own site or press kit, checked at real size.", "File chính thức của bạn thay file đang có: SVG hoặc PNG từ website hay press kit của bạn, soát ở cỡ thật."),
            t("Your brand colours, as you publish them, in the swatches people copy.", "Màu thương hiệu đúng như bạn công bố, ở các ô màu mọi người chép."),
            t("An Official mark on your page, with the date it was checked.", "Dấu Chính chủ trên trang, kèm ngày kiểm tra."),
          ]} />
          <Ticks items={[
            t("A say in how the logo is shown: which version, on which ground, a link to your brand guidelines.", "Có tiếng nói về cách logo được hiển thị: phiên bản nào, trên nền nào, link tới hướng dẫn thương hiệu."),
            t("The same files in the npm package, the CLI, the Python package and the shadcn registry at the next release.", "Cùng file đó có trong gói npm, CLI, gói Python và shadcn registry ở bản phát hành kế tiếp."),
            t("A person, not a bot: Rin reads every claim and replies.", "Một người thật, không phải bot: Rin đọc từng yêu cầu và trả lời."),
          ]} />
        </div>
      </Section>

      <Section id="what-it-isnt" eyebrow={t("What it isn't", "Không phải là")} title={t("A mark, not a licence or a paywall", "Một dấu xác minh, không phải giấy phép hay tường phí")}>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <Ticks icon="x" items={[
            t("Not a trademark licence, either way: your logo stays yours, and vnlogos is still not affiliated with you.", "Không phải giấy phép nhãn hiệu, theo cả hai chiều: logo vẫn là của bạn, và vnlogos vẫn không liên kết với bạn."),
            t("Not a way to take the logo off the free library or charge for it: it stays free for everyone.", "Không phải cách để rút logo khỏi thư viện miễn phí hay thu phí: logo vẫn miễn phí cho mọi người."),
          ]} />
          <Ticks icon="x" items={[
            t("Not a ranking or an advert: a claimed page is not shown above others.", "Không phải xếp hạng hay quảng cáo: trang đã nhận không được đẩy lên trên trang khác."),
            t("Not open to resellers, agencies without the brand's say, or fan pages.", "Không dành cho đại lý, agency chưa được thương hiệu đồng ý, hay trang người hâm mộ."),
          ]} />
        </div>
      </Section>

      <Section id="how-it-works" eyebrow={t("How it works", "Cách làm")} title={t("Five steps, about ten minutes of your time", "Năm bước, chừng mười phút của bạn")}>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([b, s], i) => (
            <li key={b} className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 gap-y-0.5">
              <span aria-hidden="true" className="row-span-2 grid size-[30px] place-items-center rounded-full border border-gold font-mono text-[13px] text-gold">{i + 1}</span>
              <b className="text-[14.5px] font-semibold">{b}</b>
              <span className="text-[13.5px] leading-relaxed text-muted-foreground">{s}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="claim" eyebrow={t("Claim", "Nhận trang")} title={open ? t("Claim your page", "Nhận trang của bạn") : t("Not taking claims yet", "Chưa nhận yêu cầu")}>
        {open ? <ClaimFlow /> : (
          <Note>
            <b className="text-foreground">{t("Opening soon.", "Sắp mở.")}</b>{" "}
            {t(<>Official pages are being set up. Until then, if a logo on vnlogos is wrong or out of date, <a href={`${REPO}/issues/new?template=outdated.yml`} className="text-foreground underline underline-offset-3">tell us</a> with a link to the official file.</>,
              <>Trang chính chủ đang được chuẩn bị. Trong lúc chờ, nếu logo trên vnlogos sai hoặc đã cũ, hãy <a href={`${REPO}/issues/new?template=outdated.yml`} className="text-foreground underline underline-offset-3">báo vnlogos</a> kèm link file chính thức.</>)}
          </Note>
        )}
      </Section>

      <Section id="faq" eyebrow={t("FAQ", "Hỏi đáp")} title={t("Questions before you claim", "Hỏi trước khi nhận trang")}>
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

/** What a claimed page looks like: the record to add, and the mark it ends with. Illustration only. */
function Preview() {
  const t = useT()
  return (
    <figure className="overflow-hidden rounded-2xl border bg-muted/40 p-4 sm:p-5">
      <div className="rounded-xl border bg-card p-4 font-mono text-[12.5px] leading-relaxed">
        <span className="text-muted-foreground">TXT</span>{" "}
        <span className="break-all text-foreground">{record}.yourbrand.vn</span>
        <span className="mt-1 block break-all text-gold">"{prefix}3f9c…e1"</span>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl border bg-card p-4">
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#097bb4] text-[13px] font-bold text-white">YB</span>
        <span className="grid gap-1">
          <b className="text-sm font-semibold">{t("Your Brand logo", "Logo Your Brand")}</b>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/50 bg-gold/[.07] px-2 py-[3px] text-[12px]">
            <CheckIcon className="size-3.5 text-gold" aria-hidden="true" />
            {t("Official · verified by Your Brand", "Chính chủ · đã xác minh")}
          </span>
        </span>
      </div>
      <figcaption className="mt-4 flex items-start gap-2 text-[12.5px] leading-snug text-muted-foreground">
        <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-gold" />
        {t("One DNS record proves the domain; the mark shows once your files are in.", "Một bản ghi DNS chứng minh tên miền; dấu hiện khi file của bạn đã vào.")}
      </figcaption>
    </figure>
  )
}

// ---------- The claim itself (only while open) ----------

const ERRORS = (t: T, domain: string): Record<string, string> => ({
  brand: t("That brand isn't in vnlogos.", "Không có thương hiệu đó trên vnlogos."),
  "no-domain": t("This page has no official website yet, so there is no domain to prove.", "Trang này chưa có website chính thức, nên không có tên miền để chứng minh."),
  domain: t("That isn't the domain on the brand's page.", "Đó không phải tên miền trên trang của thương hiệu."),
  "dns-missing": t(`No ${prefix} record at ${record}.${domain} yet. New records can take a few minutes to a few hours to show: check again later.`, `Chưa thấy bản ghi ${prefix} ở ${record}.${domain}. Bản ghi mới có thể mất từ vài phút tới vài giờ mới hiện: lát nữa kiểm tra lại.`),
  "dns-wrong": t("There is a vnlogos-claim record, but its value isn't this brand's token for this month. Copy the value again.", "Có bản ghi vnlogos-claim nhưng giá trị không phải mã của thương hiệu này trong tháng. Hãy chép lại giá trị."),
  "dns-lookup": t("DNS couldn't be read just now. Try again in a minute.", "Chưa đọc được DNS. Thử lại sau một phút."),
  name: t("Write your name.", "Hãy ghi tên của bạn."),
  email: t("That email doesn't look right.", "Email này chưa đúng."),
  "email-domain": t(`Use a work email at ${domain}, so Rin can reply there.`, `Dùng email công việc ở ${domain}, để Rin trả lời về đó.`),
  files: t(`Links to SVG or PNG files on ${domain} (https), up to ${maxFiles}, or a press-kit link.`, `Link file SVG hoặc PNG trên ${domain} (https), tối đa ${maxFiles}, hoặc một link press kit.`),
  presskit: t("The press-kit link must start with https://.", "Link press kit phải bắt đầu bằng https://."),
  colours: t(`Colours as hex codes like #E30613, up to ${maxColours}.`, `Màu dạng mã hex như #E30613, tối đa ${maxColours} màu.`),
  agree: t("Tick the box to confirm you can act for the brand.", "Đánh dấu ô xác nhận bạn được thay mặt thương hiệu."),
  closed: t("Claims aren't open right now.", "Hiện chưa nhận yêu cầu."),
  mail: t("Your claim couldn't be sent. Nothing was saved, so try again in a minute.", "Chưa gửi được yêu cầu. Không có gì được lưu, nên thử lại sau một phút."),
  network: t("Can't reach the server. Check your connection.", "Không kết nối được máy chủ. Kiểm tra mạng."),
  server: t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."),
})
const errorOf = (e: unknown) => (e instanceof ApiError ? (e.status === 429 ? "busy" : e.status === 503 ? "server" : e.code) : "server")

function ClaimFlow() {
  const t = useT()
  const lang = useLang()
  const [id, setId] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const picked = CLAIMABLE.find((c) => c.e.id === id) ?? null
  const [domain, setDomain] = useState("")
  const [tok, setTok] = useState<ClaimToken | null>(null)
  const [proven, setProven] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [done, setDone] = useState<ClaimDone | null>(null)

  // #brand=<id>, from "Claim this page" on a logo page; ?brand=<id> on links from before.
  useEffect(() => {
    const b = new URLSearchParams(location.hash.slice(1)).get("brand") ?? new URLSearchParams(location.search).get("brand")
    if (b && CLAIMABLE.some((c) => c.e.id === b)) choose(b)
  }, [])

  function choose(next: string | null) {
    setId(next)
    setDomain(CLAIMABLE.find((c) => c.e.id === next)?.domains[0] ?? "")
    setTok(null); setProven(false); setErr(null); setDone(null)
  }

  const matches = useMemo(() => {
    const q = fold(query.trim())
    if (!q) return []
    return CLAIMABLE.filter((c) => fold(c.e.name).includes(q) || c.e.id.includes(q) || c.domains.some((d) => d.includes(q))).slice(0, 6)
  }, [query])

  const messages = ERRORS(t, domain)
  const say = (code: string) => setErr(code === "busy" ? t("Too many tries at once. Wait a minute.", "Thử quá nhiều lần. Đợi một phút.") : messages[code] ?? messages.server)

  async function getRecord() {
    if (!picked) return
    setBusy(true); setErr(null)
    try { setTok(await claimToken(picked.e.id, domain)) } catch (e) { say(errorOf(e)) } finally { setBusy(false) }
  }
  async function check() {
    if (!picked) return
    setBusy(true); setErr(null)
    try { await claimCheck(picked.e.id, domain); setProven(true) } catch (e) { say(errorOf(e)) } finally { setBusy(false) }
  }

  if (done) {
    return (
      <div role="status" className="mt-8 max-w-[40em] rounded-2xl border border-gold/60 bg-gold/[.06] p-5">
        <b className="flex items-center gap-2 text-[15px]"><CheckIcon className="size-4 text-gold" aria-hidden="true" />{t("Claim sent", "Đã gửi yêu cầu")}</b>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{done.message}</p>
        <p className="mt-3 font-mono text-[13px]">{t("Reference", "Mã")}: <span className="text-foreground">{done.ref}</span></p>
      </div>
    )
  }

  return (
    <div className="mt-8 grid max-w-[46em] gap-8">
      {/* 1. The brand */}
      <div className="grid gap-2.5">
        <Label htmlFor="cl-brand" className="text-sm font-semibold">{t("1. Your brand or bank", "1. Thương hiệu hay ngân hàng của bạn")}</Label>
        {picked ? (
          <div className="flex items-center gap-3 rounded-xl border bg-card p-3">
            <span className="grid size-12 shrink-0 place-items-center overflow-hidden [&_.lc-plate]:h-auto [&_.lc-plate]:w-12 [&_.lc-sq]:size-12">
              <LogoArt entry={picked.kind === "brand" ? { kind: "brand", e: picked.e } : { kind: "bank", e: picked.e }} />
            </span>
            <span className="grid min-w-0 flex-1 gap-0.5">
              <b className="truncate text-sm font-semibold">{picked.e.name}</b>
              <span className="truncate font-mono text-[12px] text-muted-foreground">{picked.domains.join(" · ")}</span>
            </span>
            <button type="button" onClick={() => choose(null)} className="rounded-md px-2 py-1 text-[13px] text-muted-foreground underline underline-offset-3 hover:text-foreground">{t("Change", "Đổi")}</button>
          </div>
        ) : (
          <>
            <Input id="cl-brand" className="h-10" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off"
              placeholder={t("Name or website, e.g. GS25 or gs25.com.vn", "Tên hoặc website, ví dụ GS25 hay gs25.com.vn")} aria-describedby="cl-brand-hint" />
            {matches.length > 0 && (
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {matches.map((c) => (
                  <li key={c.e.id}>
                    <button type="button" onClick={() => choose(c.e.id)} className="flex w-full items-center justify-between gap-3 rounded-lg border bg-card px-3 py-2 text-left text-[13.5px] transition-colors hover:border-gold">
                      <span className="truncate font-medium">{c.e.name}</span>
                      <span className="truncate font-mono text-[11.5px] text-muted-foreground">{c.domains[0]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <small id="cl-brand-hint" className="text-[12.5px] text-muted-foreground">
              {query.trim() && !matches.length
                ? t(<>Not found among pages with an official website. <A to="request/">Ask for your brand</A> first.</>, <>Không thấy trong các trang có website chính thức. <A to="request/">Gửi yêu cầu thêm thương hiệu</A> trước.</>)
                : t(`${CLAIMABLE.length} pages with an official website can be claimed.`, `Có ${CLAIMABLE.length} trang có website chính thức nhận được.`)}
            </small>
          </>
        )}
        {picked && picked.domains.length > 1 && (
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("Domain", "Tên miền")}>
            {picked.domains.map((d) => (
              <button key={d} type="button" role="radio" aria-checked={d === domain} onClick={() => { setDomain(d); setTok(null); setProven(false) }}
                className={cn("rounded-full border px-3 py-1 font-mono text-[12.5px]", d === domain ? "border-gold bg-gold/10" : "bg-card")}>{d}</button>
            ))}
          </div>
        )}
      </div>

      {/* 2. The DNS record */}
      {picked && (
        <div className="grid gap-3">
          <b className="text-sm font-semibold">{t("2. Add the DNS record", "2. Thêm bản ghi DNS")}</b>
          {!tok ? (
            <button type="button" disabled={busy} onClick={getRecord} className="flex h-10 w-fit items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
              {busy && <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />}{t(`Get the record for ${domain}`, `Lấy bản ghi cho ${domain}`)}
            </button>
          ) : (
            <>
              <dl className="divide-y rounded-xl border bg-card text-[13px]">
                {([[t("Type", "Loại"), "TXT"], [t("Name", "Tên"), tok.record.name], [t("Value", "Giá trị"), tok.record.value]] as [string, string][]).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-2 px-3 py-2.5">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-mono break-all text-foreground">{v}</dd>
                    {v !== "TXT" ? (
                      <button type="button" aria-label={`${t("Copy", "Chép")} ${k}`} onClick={() => copyText(v, t("Copied", "Đã chép"), t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."))}
                        className="grid size-8 place-items-center rounded-md border hover:bg-muted"><CopyIcon className="size-3.5" aria-hidden="true" /></button>
                    ) : <span />}
                  </div>
                ))}
              </dl>
              <small className="text-[12.5px] leading-relaxed text-muted-foreground">
                {t(<>At many DNS providers the name field takes only <Code>{record}</Code>: they add <Code>.{domain}</Code> themselves. Any TTL is fine. The value works this month and next.</>,
                  <>Ở nhiều nhà cung cấp DNS, ô tên chỉ cần <Code>{record}</Code>: họ tự thêm <Code>.{domain}</Code>. TTL bao nhiêu cũng được. Giá trị dùng được trong tháng này và tháng sau.</>)}
              </small>
              {!proven && (
                <button type="button" disabled={busy} onClick={check} className="flex h-10 w-fit items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
                  {busy && <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />}{t("Check DNS", "Kiểm tra DNS")}
                </button>
              )}
              {proven && (
                <p className="flex items-center gap-2 text-[14px]"><CheckIcon className="size-4 text-gold" aria-hidden="true" />{t(`Found: ${domain} is yours.`, `Đã thấy: ${domain} là của bạn.`)}</p>
              )}
            </>
          )}
        </div>
      )}

      {err && !proven && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{err}</p>}

      {/* 3. Files, colours and who you are */}
      {picked && proven && <ClaimDetails brand={picked.e.id} domain={domain} lang={lang} onDone={setDone} />}

      <p className="text-[12px] leading-relaxed text-muted-foreground">{claimCopy("kept", lang)}</p>
    </div>
  )
}

type Field = "name" | "email" | "files" | "presskit" | "colours" | "agree"

function ClaimDetails({ brand, domain, lang, onDone }: { brand: string; domain: string; lang: string; onDone: (d: ClaimDone) => void }) {
  const t = useT()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [files, setFiles] = useState("")
  const [presskit, setPresskit] = useState("")
  const [colours, setColours] = useState("")
  const [note, setNote] = useState("")
  const [agree, setAgree] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<{ field?: Field; msg: string } | null>(null)
  const messages = ERRORS(t, domain)
  const swatches = colours.split(/[\s,;]+/).filter((c) => HEX.test(c)).map((c) => `#${c.replace("#", "").toUpperCase()}`)

  function check(): Field | null {
    if (name.trim().length < 2) return "name"
    if (!EMAIL.test(email.trim())) return "email"
    const list = files.split(/\s+/).filter(Boolean)
    if (list.length > maxFiles || list.some((l) => !/^https:\/\/\S+\.(svg|png)(\?\S*)?$/i.test(l))) return "files"
    if (presskit.trim() && !/^https:\/\/\S+$/i.test(presskit.trim())) return "presskit"
    if (!list.length && !presskit.trim()) return "files"
    const cs = colours.split(/[\s,;]+/).filter(Boolean)
    if (cs.length > maxColours || cs.some((c) => !HEX.test(c))) return "colours"
    if (!agree) return "agree"
    return null
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const bad = check()
    if (bad) { setErr({ field: bad, msg: messages[bad] }); document.getElementById(`cl-${bad}`)?.focus(); return }
    setBusy(true); setErr(null)
    try {
      onDone(await claimSubmit({ brand, domain, name: name.trim(), email: email.trim(), files: files.trim(), presskit: presskit.trim(), colours: colours.trim(), note: note.trim(), agree, lang }))
    } catch (error) {
      const c = errorOf(error)
      const field = (["name", "email", "files", "presskit", "colours", "agree"] as string[]).includes(c) ? c as Field : c === "email-domain" ? "email" : undefined
      setErr({ field, msg: c === "busy" ? t("Too many tries at once. Wait a minute.", "Thử quá nhiều lần. Đợi một phút.") : messages[c] ?? messages.server })
    } finally {
      setBusy(false)
    }
  }

  const invalid = (f: Field) => (err?.field === f ? { "aria-invalid": true, "aria-describedby": "cl-err" } : {})
  const clear = () => err && setErr(null)

  return (
    <form noValidate onSubmit={submit} className="grid gap-6">
      <b className="text-sm font-semibold">{t("3. Your files, colours and contact", "3. File, màu và liên hệ")}</b>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="cl-name">{t("Your name", "Tên của bạn")}</Label>
          <Input id="cl-name" placeholder="Nguyễn Văn An" className="h-10" maxLength={80} autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); clear() }} {...invalid("name")} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="cl-email">{t("Work email", "Email công việc")}</Label>
          <Input id="cl-email" type="email" inputMode="email" autoComplete="email" maxLength={120} className="h-10" placeholder={`${t("you", "ban")}@${domain}`}
            value={email} onChange={(e) => { setEmail(e.target.value); clear() }} {...invalid("email")} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cl-files">{t("Official logo files", "File logo chính thức")}</Label>
        <Textarea id="cl-files" rows={3} spellCheck={false} className="font-mono text-[13px]" value={files} onChange={(e) => { setFiles(e.target.value); clear() }} {...invalid("files")}
          placeholder={`https://${domain}/…/logo.svg`} />
        <small className="text-[12.5px] text-muted-foreground">{t(`SVG or PNG links on ${domain}, one per line, up to ${maxFiles}. No uploads: links only.`, `Link SVG hoặc PNG trên ${domain}, mỗi dòng một link, tối đa ${maxFiles}. Không tải file lên, chỉ gửi link.`)}</small>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cl-presskit">{t("Press kit or brand guidelines (optional)", "Press kit hoặc hướng dẫn thương hiệu (không bắt buộc)")}</Label>
        <Input id="cl-presskit" type="url" className="h-10 font-mono text-[13px]" spellCheck={false} placeholder="https://…" value={presskit} onChange={(e) => { setPresskit(e.target.value); clear() }} {...invalid("presskit")} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cl-colours">{t("Brand colours (optional)", "Màu thương hiệu (không bắt buộc)")}</Label>
        <Input id="cl-colours" className="h-10 font-mono text-[13px]" spellCheck={false} placeholder="#E30613, #FFFFFF" value={colours} onChange={(e) => { setColours(e.target.value); clear() }} {...invalid("colours")} />
        {swatches.length > 0 && (
          <span className="flex flex-wrap gap-1.5" aria-hidden="true">
            {swatches.map((c) => <i key={c} className="size-6 rounded-md border" style={{ background: c }} title={c} />)}
          </span>
        )}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cl-note">{t("Anything else (optional)", "Ghi chú thêm (không bắt buộc)")}</Label>
        <Textarea id="cl-note" rows={3} maxLength={noteMax} value={note} onChange={(e) => setNote(e.target.value)}
          placeholder={t("Which version to show, on which ground, what changed and when.", "Hiển thị phiên bản nào, trên nền nào, đã đổi gì và từ khi nào.")} />
      </div>
      <label className="flex items-start gap-2.5 text-[13.5px] leading-snug">
        <input id="cl-agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); clear() }} {...invalid("agree")} className="mt-0.5 size-4 shrink-0 accent-[var(--gold)]" />
        <span className="text-muted-foreground">
          {t("I can act for this brand. I understand the mark is not a trademark licence and the logo stays free in the library.", "Tôi được thay mặt thương hiệu này. Tôi hiểu dấu Chính chủ không phải giấy phép nhãn hiệu và logo vẫn miễn phí trong thư viện.")}
        </span>
      </label>
      {err && <p id="cl-err" role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{err.msg}</p>}
      <button disabled={busy} className="flex h-10 w-fit items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
        {busy && <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />}{t("Send the claim", "Gửi yêu cầu")} <ArrowRightIcon className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
