// /vietnam/ and /vi/vietnam/: Building for Vietnam, a guide for teams outside Vietnam launching an app
// or shop here. Payment logos, VietQR, the đồng, names, provinces and addresses, card statements and
// line icons, each with code that uses the vnlogos package. Every outside fact is in SOURCES below.
import type { ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { AdSlot } from "@/components/site/ad-slot"
import { CodeBlock } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { REPO, bankById, banks, brandById, dishById, maskVar, provinceCount } from "@/lib/data"
import { useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/vietnam")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "vietnam/",
      title: t("Building for Vietnam: payment logos, VietQR, đồng, names, addresses · vnlogos", "Làm cho Việt Nam: logo thanh toán, VietQR, tiền đồng, tên, địa chỉ · vnlogos"),
      description: t("A short guide for teams launching an app or shop in Vietnam: bank and e-wallet logos, how a VietQR code is built, formatting the đồng, Vietnamese names, the 34 provinces after the 2025 merger, and matching card statements to brands. With code.", "Hướng dẫn ngắn cho đội làm sản phẩm từ nước ngoài vào Việt Nam: logo ngân hàng và ví điện tử, cách dựng mã VietQR, định dạng tiền đồng, tên người, 34 tỉnh thành sau sáp nhập, khớp dòng sao kê với thương hiệu. Có code mẫu."),
    })
  },
  component: Vietnam,
})

// ---- Sources, cited by number in the text.
const SRC = {
  napasSpec: "https://vietqr.net/portal-service/download/documents/QR_Format_T&C_v1.5.2_EN_102022.pdf",
  napas247: "https://en.napas.com.vn/napas-fastfund-247-with-vietqr-code-service",
  emvco: "https://www.emvco.com/emv-technologies/qr-codes/",
  iso4217: "https://www.six-group.com/en/products-services/financial-information/data-standards.html",
  intl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat",
  dong: "https://www.unicode.org/charts/PDF/U20A0.pdf",
  nq202: "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-202-2025-qh15-ve-sap-xep-don-vi-hanh-chinh-cap-tinh-119250612174148722.htm",
  provinces: "https://xaydungchinhsach.chinhphu.vn/chi-tiet-34-don-vi-hanh-chinh-cap-tinh-tu-12-6-2025-119250612141845533.htm",
  law72: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/2025_807-808_72-2025-qh15..pdf",
} as const

const link = "underline underline-offset-2 transition-colors hover:text-foreground"
const Ext = ({ to, children }: { to: string; children: ReactNode }) => <a className={link} href={to}>{children}</a>
const Code = ({ children }: { children: ReactNode }) => <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.88em] text-foreground">{children}</code>

function Section({ id, eyebrow, title, lead, children, className }: { id: string; eyebrow: ReactNode; title: ReactNode; lead?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className={cn("scroll-mt-20 border-t px-5 py-14 sm:px-8 lg:px-12", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={`h-${id}`} className="mt-3 max-w-[22em] text-[clamp(24px,3vw,32px)] leading-tight font-semibold tracking-tight text-balance">{title}</h2>
      {lead && <p className="mt-4 max-w-[39em] text-[15.5px] leading-relaxed text-pretty text-muted-foreground">{lead}</p>}
      {children}
    </section>
  )
}

/** Prose beside a code block: two columns on wide screens. */
function Split({ text, code }: { text: ReactNode; code: ReactNode }) {
  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="grid content-start gap-4 text-[15px] leading-relaxed text-pretty text-muted-foreground [&_b]:font-semibold [&_b]:text-foreground">{text}</div>
      <div className="grid content-start gap-4">{code}</div>
    </div>
  )
}

function Table({ head, rows, mono = 0 }: { head: string[]; rows: ReactNode[][]; mono?: number }) {
  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border">
      <table className="w-full min-w-[600px] text-left text-[14px]">
        <thead className="border-b bg-muted/40 font-mono text-[11.5px] text-muted-foreground">
          <tr>{head.map((h) => <th key={h} className="px-4 py-2.5 font-normal">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b align-top last:border-0">
              {r.map((c, j) => <td key={j} className={cn("px-4 py-3", j < mono && "font-mono text-[13px] whitespace-nowrap", j === r.length - 1 && "text-muted-foreground")}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---- The logos shown on the page, straight from the library's files.
const WALLETS = ["momo", "zalopay", "vnpay"]
const BANKS = ["vcb", "bidv", "tcb", "mbb", "acb"]
const LINES: [string, string][] = [["khue-van-cac", "Khuê Văn Các"], ["chua-mot-cot", "Chùa Một Cột"], ["trang-an", "Tràng An"], ["cho-noi-cai-rang", "Chợ nổi Cái Răng"], ["bun-bo-hue", "Bún bò Huế"]]
const DISHES = ["pho-bo", "banh-mi-hoi-an", "ca-phe-sua-da"]

function PayRow() {
  return (
    <ul className="mt-8 flex flex-wrap items-center gap-2.5" aria-label="MoMo, Zalopay, VNPAY, Vietcombank, BIDV, Techcombank, MB, ACB">
      {WALLETS.map((id) => {
        const b = brandById.get(id)
        return b && <li key={id}><img src={`/logos/${b.logo.file}`} alt="" width={52} height={52} className="size-[52px] rounded-xl border" /></li>
      })}
      {BANKS.map((id) => {
        const b = bankById.get(id)
        const f = b?.logos.color
        return f && (
          <li key={id} className="flex h-[52px] items-center rounded-xl border bg-white px-4">
            <img src={`/logos/${f.file}`} alt="" height={22} className="h-[22px] w-auto" />
          </li>
        )
      })}
    </ul>
  )
}

function FlavourRow() {
  const t = useT()
  return (
    <ul className="mt-8 grid grid-cols-4 gap-2.5 sm:grid-cols-8">
      {LINES.map(([id, name]) => (
        <li key={id} className="flex flex-col items-center gap-2 rounded-2xl border bg-card p-3">
          <span className="mask-art size-10 text-foreground" style={maskVar(`/logos/lines/${id}.svg`)} role="img" aria-label={name} />
          <span lang="vi" className="text-center text-[11.5px] leading-tight text-muted-foreground">{name}</span>
        </li>
      ))}
      {DISHES.map((id) => {
        const d = dishById.get(id)
        return d && (
          <li key={id} className="flex flex-col items-center gap-2 rounded-2xl border bg-card p-3">
            <img src={`/logos/${d.logos.icon.file}`} alt={d.name} width={40} height={40} className="size-10" />
            <span lang="vi" className="text-center text-[11.5px] leading-tight text-muted-foreground">{t(d.english, d.name)}</span>
          </li>
        )
      })}
    </ul>
  )
}

// ---- Code. Kept in one language: code reads the same for everyone; comments are short.
const PAY_CODE = `import { BankLogo, BrandTile, TechLogo } from "vnlogos/react"

<BrandTile brand="momo" size={40} />
<BrandTile brand="zalopay" size={40} />
<BrandTile brand="vnpay" size={40} />
<BankLogo bank="vcb" height={24} />
<BankLogo bank="tcb" variant="mono" tint="#fff" />
<TechLogo tech="visa" size={32} />`

const PAY_CLI = `npx vnlogos list --banks          # ${banks.length} banks: id and name
npx vnlogos add momo zalopay vnpay vcb   # React, Vue or Svelte files`

const QR_CODE = `// Each field: ID, two-digit length, value (EMVCo TLV).
const tlv = (id: string, v: string) => id + String(v.length).padStart(2, "0") + v

// CRC-16/CCITT-FALSE: polynomial 0x1021, start 0xFFFF.
function crc16(s: string) {
  let crc = 0xffff
  for (const byte of new TextEncoder().encode(s)) {
    crc ^= byte << 8
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
  }
  return crc.toString(16).toUpperCase().padStart(4, "0")
}

type Transfer = { bin: string; account: string; amount?: number; note?: string }

export function vietqr({ bin, account, amount, note }: Transfer) {
  const payee = tlv("00", bin) + tlv("01", account)
  const body =
    tlv("00", "01") +
    tlv("01", amount ? "12" : "11") +             // 12: one payment, 11: reusable
    tlv("38", tlv("00", "A000000727") + tlv("01", payee) + tlv("02", "QRIBFTTA")) +
    tlv("53", "704") +                            // VND
    (amount ? tlv("54", String(amount)) : "") +   // whole đồng
    tlv("58", "VN") +
    (note ? tlv("62", tlv("08", note)) : "") +    // plain ASCII, 25 max
    "6304"
  return body + crc16(body)
}

vietqr({ bin: "970436", account: "0123456789", amount: 45000, note: "DH1024" })
// "00020101021238540010A00000072701240006970436011001234567890208QRIBFTTA
//  53037045405450005802VN62100806DH1024630400A1"`

const MONEY_CODE = `const vnd = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" })
vnd.format(45000)                 // "45.000 ₫"  (the space is U+00A0)
vnd.resolvedOptions().maximumFractionDigits   // 0

new Intl.NumberFormat("en-US", { style: "currency", currency: "VND" })
  .format(45000)                  // "₫45,000"
new Intl.NumberFormat("en-US", { style: "currency", currency: "VND", currencyDisplay: "code" })
  .format(45000)                  // "VND 45,000"

// Store whole đồng as an integer. Never multiply by 100.
const price = 45000`

const NAME_CODE = `// One field, in the order people write it.
const words = (name: string) => name.trim().split(/\\s+/)
const given = (name: string) => words(name).at(-1) ?? name

given("Nguyễn Văn An")       // "An": greet with this
words("Nguyễn Văn An")[0]    // "Nguyễn": the family name

// Sort the Vietnamese way: by given name, then the whole name.
const vi = new Intl.Collator("vi").compare
const names = ["Trần Thị Đào", "Nguyễn Văn An", "Lê Minh Dũng"]
names.sort((a, b) => vi(given(a), given(b)) || vi(a, b))
// ["Nguyễn Văn An", "Lê Minh Dũng", "Trần Thị Đào"]`

const FOLD_CODE = `// The fold vnlogos uses for search: tone marks off, đ to d.
const fold = (s: string) => s.normalize("NFD")
  .replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/đ/g, "d")

fold("Đà Nẵng") === fold("da nang")   // true
"đ".normalize("NFD").length         // 1: đ has no mark to strip

// Store what people typed, in NFC; fold only to compare.
const name = input.normalize("NFC")`

const PLACE_CODE = `import { getLine, lines } from "vnlogos"

getLine("trang-an")
// { name: "Tràng An", province: "ninh-binh",
//   provinceName: "Ninh Bình mới", oldProvince: "Ninh Bình",
//   place: "Hoa Lư", region: "bac", … }

// Icons of a province, by its id after the merger
lines.filter((l) => l.province === "hue")

// Or by the name people still write on old addresses
lines.filter((l) => l.oldProvince === "Thừa Thiên Huế")`

const ADDRESS_HTTP = `curl "https://vnlogos.com/api/address?q=ben%20thanh&province=79"
# {"asOf":{"provinces":"2026-12-12","wards":"2026-12-12"},
#  "wards":[{"code":"26743","name":"Bến Thành",
#   "fullName":"Phường Bến Thành","provinceCode":"79", …}]}

curl "https://vnlogos.com/api/address/check?province=01&ward=26743"
# {"ok":false,"reason":"ward-not-in-province", …}`

const MATCH_CODE = `import { matchBrand } from "vnlogos"

matchBrand("POS GS25 HCM")?.id          // "gs25"
matchBrand("Bách hoá xanh Q7")?.name    // "Bách Hoá Xanh"
matchBrand("Corner shop")               // undefined`

const MATCH_HTTP = `curl "https://vnlogos.com/api/match?q=POS%20GS25%20HCM"
# {"q":"POS GS25 HCM","brand":{"id":"gs25","name":"GS25",
#  "category":"Convenience","background":"#0A8FD1","foreground":"#FFFFFF",
#  "logo":"https://vnlogos.com/logos/brands/gs25.png",
#  "page":"https://vnlogos.com/logo/gs25/"}}`

const FLAVOUR_CODE = `import { DishLogo, LineIcon } from "vnlogos/react"

<LineIcon icon="khue-van-cac" />                  // takes the text colour
<LineIcon icon="cho-noi-cai-rang" size={32} color="#A8541F" />
<DishLogo dish="pho-bo" size={48} tile />
<DishLogo dish="bun-bo-hue" variant="seal" size={96} />`

function Vietnam() {
  const t = useT()

  const toc: [string, string][] = t([
    ["payments", "Payment logos"], ["vietqr", "VietQR"], ["money", "The đồng"], ["names", "Names"],
    ["text", "Accents and search"], ["places", "Provinces and addresses"], ["statements", "Card statements"], ["flavour", "Local flavour"], ["sources", "Sources"],
  ], [
    ["payments", "Logo thanh toán"], ["vietqr", "VietQR"], ["money", "Tiền đồng"], ["names", "Tên người"],
    ["text", "Dấu và tìm kiếm"], ["places", "Tỉnh thành, địa chỉ"], ["statements", "Sao kê thẻ"], ["flavour", "Chất Việt"], ["sources", "Nguồn"],
  ])

  const qrRows: ReactNode[][] = t([
    ["00", "01", "Payload format. Always first."],
    ["01", "11 · 12", "11: a code that can be paid many times, like a stand on the counter. 12: a code for one payment."],
    ["38", "00 A000000727", "Merchant account for NAPAS. 00 is the GUID that marks a VietQR code."],
    ["38 · 01", "00 BIN · 01 account", "The receiving bank's six-digit BIN, then the account or card number, up to 19 characters."],
    ["38 · 02", "QRIBFTTA", "Transfer to an account. QRIBFTTC is a transfer to a card number."],
    ["53", "704", "Currency: the ISO 4217 number for VND."],
    ["54", "45000", "Amount, digits only, up to 13. Leave it out and the payer types it."],
    ["58", "VN", "Country."],
    ["62 · 08", "DH1024", "Purpose of the transfer: the note your customer's bank sends with it. Up to 25 plain characters."],
    ["63", "00A1", "CRC-16 over everything before it, including “6304”."],
  ], [
    ["00", "01", "Định dạng dữ liệu. Luôn đứng đầu."],
    ["01", "11 · 12", "11: mã trả được nhiều lần, như bảng QR đặt ở quầy. 12: mã cho một lần thanh toán."],
    ["38", "00 A000000727", "Thông tin tài khoản của NAPAS. Trường 00 là GUID đánh dấu đây là mã VietQR."],
    ["38 · 01", "00 BIN · 01 tài khoản", "BIN sáu số của ngân hàng nhận, rồi số tài khoản hoặc số thẻ, tối đa 19 ký tự."],
    ["38 · 02", "QRIBFTTA", "Chuyển vào tài khoản. QRIBFTTC là chuyển tới số thẻ."],
    ["53", "704", "Tiền tệ: mã số ISO 4217 của VND."],
    ["54", "45000", "Số tiền, chỉ chữ số, tối đa 13. Bỏ trống thì người trả tự gõ."],
    ["58", "VN", "Quốc gia."],
    ["62 · 08", "DH1024", "Mục đích giao dịch: nội dung chuyển khoản đi kèm. Tối đa 25 ký tự không dấu."],
    ["63", "00A1", "CRC-16 tính trên mọi thứ đứng trước, gồm cả “6304”."],
  ])

  const sources: [string, string, string][] = t([
    [SRC.napasSpec, "NAPAS", "Technical Specifications on NAPAS QR Switching, version 1.5.2, Part IV: QR Code Format (10/2022)"],
    [SRC.napas247, "NAPAS", "NAPAS FastFund 247 with VietQR code service"],
    [SRC.emvco, "EMVCo", "QR codes: the EMV QR Code Specification for Payment Systems"],
    [SRC.iso4217, "SIX", "ISO 4217 currency code lists (List One): VND, 704, minor unit 0"],
    [SRC.intl, "MDN", "Intl.NumberFormat"],
    [SRC.dong, "Unicode", "Currency Symbols chart: U+20AB DONG SIGN"],
    [SRC.nq202, "Báo điện tử Chính phủ", "Resolution 202/2025/QH15 on rearranging provincial-level units, full text"],
    [SRC.provinces, "Báo điện tử Chính phủ", "The 34 provincial-level units from 12 June 2025"],
    [SRC.law72, "Công báo", "Law on Organisation of Local Government, 72/2025/QH15"],
  ], [
    [SRC.napasSpec, "NAPAS", "Đặc tả kỹ thuật chuyển mạch QR của NAPAS, phiên bản 1.5.2, phần IV: định dạng mã QR (10/2022, bản tiếng Anh)"],
    [SRC.napas247, "NAPAS", "Dịch vụ NAPAS 247 bằng mã VietQR"],
    [SRC.emvco, "EMVCo", "Mã QR: đặc tả EMV QR Code cho hệ thống thanh toán"],
    [SRC.iso4217, "SIX", "Danh mục mã tiền tệ ISO 4217 (List One): VND, 704, đơn vị lẻ 0"],
    [SRC.intl, "MDN", "Intl.NumberFormat"],
    [SRC.dong, "Unicode", "Bảng ký hiệu tiền tệ: U+20AB DONG SIGN"],
    [SRC.nq202, "Báo điện tử Chính phủ", "Toàn văn Nghị quyết 202/2025/QH15 về sắp xếp đơn vị hành chính cấp tỉnh"],
    [SRC.provinces, "Báo điện tử Chính phủ", "Chi tiết 34 đơn vị hành chính cấp tỉnh từ 12/6/2025"],
    [SRC.law72, "Công báo", "Luật Tổ chức chính quyền địa phương, số 72/2025/QH15"],
  ])

  return (
    <main id="main" className="frame mx-auto max-w-frame border-x">
      <section aria-labelledby="h-vietnam" className="px-5 pt-14 pb-12 sm:px-8 lg:px-12">
        <span className="eyebrow">{t("Guide · for teams new to Vietnam", "Hướng dẫn · cho đội mới vào Việt Nam")}</span>
        <h1 id="h-vietnam" className="mt-3 max-w-[15em] text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-tight text-balance">
          {t("Building for Vietnam", "Làm sản phẩm cho người Việt")}
        </h1>
        <p className="mt-4 max-w-[38em] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
          {t(
            "Launching an app or a shop in Vietnam from somewhere else? This page is what a team usually has to find out in its first weeks: which payment logos people look for, how a VietQR transfer code is built, how to write the đồng, how names and addresses work after the 2025 merger of provinces, and how to turn a card statement line into a brand. The code uses the vnlogos package; the facts link to their sources.",
            "Đội của bạn ở nước ngoài và sắp ra mắt app hay cửa hàng ở Việt Nam? Trang này gom những thứ một đội thường phải tự tìm trong mấy tuần đầu: người dùng tìm logo thanh toán nào, mã VietQR được dựng ra sao, viết tiền đồng thế nào, tên người và địa chỉ sau đợt sáp nhập tỉnh năm 2025, và cách đổi một dòng sao kê thẻ thành thương hiệu. Code dùng gói vnlogos; mỗi dữ kiện đều dẫn nguồn.",
          )}
        </p>
        <CodeBlock className="mt-7 max-w-[34em]" title="npm" plain code="npm install vnlogos" />
        <nav aria-label={t("On this page", "Trong trang này")} className="mt-7">
          <ul className="flex flex-wrap gap-1.5">
            {toc.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="inline-flex rounded-full border bg-background px-3 py-1.5 text-[13px] transition-colors hover:bg-muted">{label}</a></li>
            ))}
          </ul>
        </nav>
      </section>

      <Section id="payments" eyebrow={t("Payments", "Thanh toán")} title={t("Show the wallets and banks people already use", "Đặt đúng ví và ngân hàng người dùng đang xài")}
        lead={t(`Many people here pay with a bank app or an e-wallet rather than a card. A checkout that shows MoMo, Zalopay, VNPAY and the big banks tells them at a glance that their way of paying works. vnlogos has ${banks.length} Vietnamese banks and these three wallets, with their colours.`,
          `Nhiều người ở đây trả tiền bằng app ngân hàng hay ví điện tử thay vì thẻ. Trang thanh toán có MoMo, Zalopay, VNPAY và các ngân hàng lớn cho họ biết ngay cách trả của mình dùng được. vnlogos có ${banks.length} ngân hàng Việt Nam và ba ví này, kèm màu thương hiệu.`)}>
        <PayRow />
        <Split
          text={<>
            <p>{t(<>Wallets are brand tiles (<Code>BrandTile</Code>), banks are wordmarks at a fixed height (<Code>BankLogo</Code>), and Visa, Mastercard and JCB are in the tech logos (<Code>TechLogo</Code>). Bank ids are short codes: <Code>vcb</Code> is Vietcombank, <Code>tcb</Code> Techcombank, <Code>mbb</Code> MB.</>,
              <>Ví là ô thương hiệu (<Code>BrandTile</Code>), ngân hàng là chữ logo với chiều cao cố định (<Code>BankLogo</Code>), còn Visa, Mastercard, JCB nằm trong logo công nghệ (<Code>TechLogo</Code>). Id ngân hàng là mã ngắn: <Code>vcb</Code> là Vietcombank, <Code>tcb</Code> Techcombank, <Code>mbb</Code> MB.</>)}</p>
            <p>{t(<>Need a ready “We accept” row instead? The <SiteLink className={link} to="payments/">payment strip maker</SiteLink> lays them out and gives you SVG, PNG, HTML or React.</>,
              <>Cần sẵn một dải “Chấp nhận thanh toán”? <SiteLink className={link} to="payments/">Trang tạo dải thanh toán</SiteLink> xếp giúp bạn và xuất SVG, PNG, HTML hoặc React.</>)}</p>
            <p>{t(<>Bank and brand logos belong to their owners: use them to show how people can pay, not to suggest a partnership. See <SiteLink className={link} to="legal/#trademarks">trademarks</SiteLink>.</>,
              <>Logo ngân hàng, thương hiệu thuộc về chủ sở hữu: dùng để cho biết khách trả được bằng gì, không để ngụ ý hợp tác. Xem <SiteLink className={link} to="legal/#trademarks">nhãn hiệu</SiteLink>.</>)}</p>
          </>}
          code={<>
            <CodeBlock title="checkout.tsx" code={PAY_CODE} />
            <CodeBlock title="CLI" plain code={PAY_CLI} />
          </>}
        />
      </Section>

      <Section id="vietqr" eyebrow="VietQR" title={t("Get paid by bank transfer with a QR code", "Nhận tiền chuyển khoản bằng mã QR")}
        lead={t(<>VietQR is the bank-transfer QR standard run by NAPAS, the national payment switch. The customer opens any bank app, scans, checks the name and the amount, and confirms; the money moves over NAPAS's 24/7 transfer service. NAPAS says the format follows the EMVCo QR standard <Ext to={SRC.napas247}>[NAPAS]</Ext>. The code is plain text, so you can make it yourself.</>,
          <>VietQR là chuẩn mã QR chuyển khoản do NAPAS, công ty chuyển mạch thanh toán quốc gia, vận hành. Khách mở app ngân hàng bất kỳ, quét, xem tên và số tiền, rồi xác nhận; tiền đi qua dịch vụ chuyển nhanh 24/7 của NAPAS. NAPAS cho biết định dạng theo chuẩn QR của EMVCo <Ext to={SRC.napas247}>[NAPAS]</Ext>. Mã chỉ là một chuỗi chữ, nên bạn tự dựng được.</>)}>
        <Table head={[t("ID", "ID"), t("Example", "Ví dụ"), t("Meaning", "Ý nghĩa")]} rows={qrRows} mono={2} />
        <p className="mt-3 text-[13px] text-muted-foreground">{t(<>From the NAPAS QR specification, version 1.5.2 <Ext to={SRC.napasSpec}>[spec]</Ext>, and the EMVCo merchant-presented QR format <Ext to={SRC.emvco}>[EMVCo]</Ext>.</>,
          <>Theo đặc tả QR của NAPAS, phiên bản 1.5.2 <Ext to={SRC.napasSpec}>[đặc tả]</Ext>, và định dạng QR do người bán xuất của EMVCo <Ext to={SRC.emvco}>[EMVCo]</Ext>.</>)}</p>
        <Split
          text={<>
            <p>{t(<>Every field is an <b>ID</b>, a <b>two-digit length</b> and a <b>value</b>. Field 38 holds three fields of its own, and its 01 holds two more: the bank's <b>BIN</b> and the <b>account number</b>. The code ends with a CRC so a bank app can tell a damaged scan from a real one.</>,
              <>Mỗi trường gồm <b>ID</b>, <b>độ dài hai chữ số</b> và <b>giá trị</b>. Trường 38 chứa ba trường con, trong đó trường 01 lại chứa hai trường: <b>BIN</b> của ngân hàng và <b>số tài khoản</b>. Cuối mã là CRC để app ngân hàng biết mã bị hỏng hay không.</>)}</p>
            <p>{t(<>The BIN is the six-digit number that identifies the bank; the NAPAS spec gives <Code>970403</Code> as its example, and Vietcombank's is <Code>970436</Code>. Ask your bank for yours, and test the code with its own app before you print it.</>,
              <>BIN là dãy sáu số định danh ngân hàng; đặc tả NAPAS lấy <Code>970403</Code> làm ví dụ, còn của Vietcombank là <Code>970436</Code>. Hỏi ngân hàng của bạn, và quét thử bằng chính app của họ trước khi in.</>)}</p>
            <p>{t(<>Put an order number in the note (field 62, sub-field 08) without accents: <Code>DH1024</Code>, not <Code>Đơn hàng 1024</Code>. The note travels with the transfer, so you can match the money to the order.</>,
              <>Ghi mã đơn vào nội dung (trường 62, trường con 08), không dấu: <Code>DH1024</Code>, không phải <Code>Đơn hàng 1024</Code>. Nội dung đi theo khoản chuyển, nhờ vậy bạn khớp được tiền với đơn.</>)}</p>
            <p>{t(<>A QR code only asks for money. To know it arrived, watch the account: your bank's notifications or API, or a service that reads the account's incoming transfers. The vnlogos <SiteLink className={link} to="sponsor/">sponsor checkout</SiteLink> works this way: VietQR with an order code in the note, and each order confirmed by hand once the transfer shows up in the bank app.</>,
              <>Mã QR chỉ là lời đề nghị trả tiền. Muốn biết tiền đã về, phải theo dõi tài khoản: thông báo hay API của ngân hàng, hoặc một dịch vụ đọc giao dịch đến của tài khoản. Trang <SiteLink className={link} to="sponsor/">ủng hộ vnlogos</SiteLink> chạy đúng như vậy: VietQR có mã đơn trong nội dung, và từng đơn được xác nhận bằng tay khi app ngân hàng báo tiền về.</>)}</p>
            <p>{t(<>For a shop counter, the <SiteLink className={link} to="qr/">QR stand maker</SiteLink> prints a card with the bank's logo and a VietQR code from an account number, or from the QR a bank app already gave you.</>,
              <>Cho quầy thu ngân, <SiteLink className={link} to="qr/">trang tạo bảng QR</SiteLink> in một tấm bảng có logo ngân hàng và mã VietQR từ số tài khoản, hoặc từ mã QR app ngân hàng đã cấp.</>)}</p>
          </>}
          code={<CodeBlock title="vietqr.ts" code={QR_CODE} foot={t("Turn the text into a QR image with any QR library, then scan it with a bank app before you print it.", "Đổi chuỗi thành ảnh QR bằng thư viện QR bất kỳ, rồi quét thử bằng app ngân hàng trước khi in.")} />}
        />
      </Section>

      <AdSlot place="list" className="border-t px-5 py-10 sm:px-8 lg:px-12" />
      <Section id="money" eyebrow={t("Money", "Tiền")} title={t("The đồng has no cents", "Tiền đồng không có số lẻ")}
        lead={t(<>ISO 4217 lists the Vietnamese đồng as <Code>VND</Code>, number 704, with <b className="font-semibold text-foreground">0</b> minor units <Ext to={SRC.iso4217}>[ISO 4217]</Ext>. Prices are whole numbers, and large ones: keep them as integers, and check that your payment provider treats VND as a zero-decimal currency rather than dividing by 100.</>,
          <>ISO 4217 ghi đồng Việt Nam là <Code>VND</Code>, mã số 704, với <b className="font-semibold text-foreground">0</b> chữ số lẻ <Ext to={SRC.iso4217}>[ISO 4217]</Ext>. Giá luôn là số nguyên, và số lớn: lưu bằng số nguyên, và kiểm tra cổng thanh toán coi VND là tiền không có số lẻ, không tự chia cho 100.</>)}>
        <Split
          text={<>
            <p>{t(<>In Vietnamese the dot groups thousands and the comma marks decimals, the other way round from English: <Code>45.000</Code> is forty-five thousand. The sign <Code>₫</Code> (U+20AB) goes after the number <Ext to={SRC.dong}>[Unicode]</Ext>.</>,
              <>Trong tiếng Việt, dấu chấm tách hàng nghìn và dấu phẩy là phần thập phân, ngược với tiếng Anh: <Code>45.000</Code> là bốn mươi lăm nghìn. Ký hiệu <Code>₫</Code> (U+20AB) đứng sau số <Ext to={SRC.dong}>[Unicode]</Ext>.</>)}</p>
            <p>{t(<>On menus and shop signs you will also see <Code>45.000đ</Code> with a plain letter đ, or <Code>45k</Code>. For a Vietnamese page, <Code>45.000 đ</Code> or <Code>45.000 ₫</Code> reads right; for a foreign reader, <Code>45,000 VND</Code> is the clearest.</>,
              <>Trên thực đơn và biển hiệu còn có <Code>45.000đ</Code> viết bằng chữ đ, hoặc <Code>45k</Code>. Trang tiếng Việt dùng <Code>45.000 đ</Code> hay <Code>45.000 ₫</Code> là đúng; người đọc nước ngoài thì <Code>45,000 VND</Code> rõ nhất.</>)}</p>
            <p>{t(<><Code>Intl.NumberFormat</Code> already knows all this <Ext to={SRC.intl}>[MDN]</Ext>. It rounds to whole đồng and puts a no-break space before the sign, so compare with U+00A0 in your tests.</>,
              <><Code>Intl.NumberFormat</Code> đã biết sẵn những điều này <Ext to={SRC.intl}>[MDN]</Ext>. Nó làm tròn tới đồng và đặt dấu cách không ngắt dòng trước ký hiệu, nên trong test hãy so với U+00A0.</>)}</p>
          </>}
          code={<CodeBlock title="money.ts" code={MONEY_CODE} />}
        />
      </Section>

      <Section id="names" eyebrow={t("Names", "Tên người")} title={t("Family name first, given name last", "Họ trước, tên sau")}
        lead={t("A Vietnamese name is written family name, middle name, given name: in Nguyễn Văn An, Nguyễn is the family and An is the person. People are called by the given name, so “Hi An” is right and “Hi Nguyễn” is not. A few family names are very common, so the family name alone tells you little.",
          "Tên người Việt viết theo thứ tự họ, tên đệm, tên: trong Nguyễn Văn An, Nguyễn là họ, An là tên. Người ta gọi nhau bằng tên, nên “Chào An” là đúng, “Chào Nguyễn” thì không. Vài họ rất phổ biến, nên chỉ nhìn họ thì gần như không biết là ai.")}>
        <Split
          text={<>
            <p>{t(<>Ask for the whole name in one field, <b>Họ và tên</b> (full name), and greet with its last word. If you must split it, label the parts <b>Họ</b> (family name) and <b>Tên</b> (given name), never “first” and “last”.</>,
              <>Hỏi cả họ tên trong một ô, <b>Họ và tên</b>, và chào bằng chữ cuối. Nếu buộc phải tách, ghi rõ <b>Họ</b> và <b>Tên</b>, đừng dùng “first name”, “last name”.</>)}</p>
            <p>{t(<>Vietnamese lists, like a class register, are sorted by given name. <Code>Intl.Collator("vi")</Code> puts the letters in Vietnamese order, with <Code>Đ</Code> after <Code>D</Code>.</>,
              <>Danh sách ở Việt Nam, như sổ điểm danh, xếp theo tên. <Code>Intl.Collator("vi")</Code> xếp chữ theo thứ tự tiếng Việt, <Code>Đ</Code> sau <Code>D</Code>.</>)}</p>
            <p>{t(<>Bank cards print the name in capitals without accents, <Code>NGUYEN VAN AN</Code>. Keep the accented name for everything people read, and compare the two only after folding (below).</>,
              <>Thẻ ngân hàng in tên viết hoa không dấu, <Code>NGUYEN VAN AN</Code>. Giữ tên có dấu cho mọi chỗ người dùng đọc, và chỉ so hai dạng sau khi bỏ dấu (xem dưới).</>)}</p>
          </>}
          code={<CodeBlock title="names.ts" code={NAME_CODE} />}
        />
      </Section>

      <Section id="text" eyebrow={t("Text", "Chữ")} title={t("Keep the accents, search without them", "Giữ dấu khi lưu, bỏ dấu khi tìm")}
        lead={t("Vietnamese is written in Latin letters with extra ones (ă, â, đ, ê, ô, ơ, ư) and five tone marks, often two marks on one letter: ặ, ở, ữ. Accents change the word, so never strip them from what you store or show. People do type without them when they search, so fold both sides before you compare.",
          "Tiếng Việt viết bằng chữ Latin thêm vài chữ riêng (ă, â, đ, ê, ô, ơ, ư) và năm dấu thanh, nhiều khi hai dấu trên một chữ: ặ, ở, ữ. Bỏ dấu là đổi nghĩa, nên đừng bỏ dấu ở dữ liệu lưu hay hiển thị. Nhưng người ta hay gõ không dấu khi tìm, nên bỏ dấu cả hai phía rồi mới so.")}>
        <Split
          text={<>
            <p>{t(<>The same word can arrive composed (one code point per letter) or decomposed (letter plus marks), depending on the keyboard. Normalize to NFC when text comes in, or equal names will not match.</>,
              <>Cùng một chữ có thể tới ở dạng dựng sẵn (mỗi chữ một mã) hoặc tổ hợp (chữ cộng dấu), tuỳ bộ gõ. Chuẩn hoá về NFC ngay khi nhận, nếu không hai tên giống nhau sẽ không khớp.</>)}</p>
            <p>{t(<>To fold, decompose and drop the marks. <Code>đ</Code> is a letter of its own with no mark to drop, so replace it by hand. This is the fold behind the vnlogos search, the CLI's <Code>list</Code> and <Code>matchBrand</Code>.</>,
              <>Để bỏ dấu, tách dấu ra rồi xoá. <Code>đ</Code> là một chữ riêng, không có dấu để tách, nên phải thay tay. Đây là cách bỏ dấu dùng trong ô tìm của vnlogos, lệnh <Code>list</Code> của CLI và <Code>matchBrand</Code>.</>)}</p>
            <p>{t(<>Pick fonts that cover Vietnamese and check the stacked marks at small sizes. Many web fonts ship a separate Vietnamese subset you have to ask for.</>,
              <>Chọn font có đủ tiếng Việt và xem các chữ hai dấu ở cỡ nhỏ. Nhiều web font tách riêng bộ chữ tiếng Việt, phải chọn mới có.</>)}</p>
          </>}
          code={<CodeBlock title="search.ts" code={FOLD_CODE} />}
        />
      </Section>

      <Section id="places" eyebrow={t("Places", "Địa danh")} title={t("34 provinces since 2025, and no more districts", "34 tỉnh thành từ năm 2025, không còn cấp huyện")}
        lead={t(<>On 12 June 2025 the National Assembly merged Vietnam's 63 provincial-level units into 34: 28 provinces and 6 cities run by the centre, Hà Nội, Hải Phòng, Huế, Đà Nẵng, Hồ Chí Minh City and Cần Thơ <Ext to={SRC.nq202}>[Resolution 202/2025/QH15]</Ext> <Ext to={SRC.provinces}>[list]</Ext>. The new provincial governments started on 1 July 2025. The same reform left local government with two levels, the province and the commune (xã, phường or đặc khu); the district level is gone <Ext to={SRC.law72}>[Law 72/2025/QH15]</Ext>.</>,
          <>Ngày 12/6/2025, Quốc hội sắp xếp 63 đơn vị hành chính cấp tỉnh thành 34: 28 tỉnh và 6 thành phố trực thuộc trung ương là Hà Nội, Hải Phòng, Huế, Đà Nẵng, TP. Hồ Chí Minh và Cần Thơ <Ext to={SRC.nq202}>[Nghị quyết 202/2025/QH15]</Ext> <Ext to={SRC.provinces}>[danh sách]</Ext>. Chính quyền các tỉnh mới hoạt động từ 1/7/2025. Cùng đợt này, chính quyền địa phương còn hai cấp là tỉnh và xã (xã, phường, đặc khu); cấp huyện không còn <Ext to={SRC.law72}>[Luật 72/2025/QH15]</Ext>.</>)}>
        <Split
          text={<>
            <p>{t(<>A new address is <b>house and street, ward or commune, province</b>. Old addresses, with a district and a pre-2025 province, are still on ID cards, invoices and in people's habits, so accept both: keep the address as typed, and don't reject a province because it is not in a list of 34.</>,
              <>Địa chỉ mới gồm <b>số nhà và đường, phường hoặc xã, tỉnh</b>. Địa chỉ cũ, có quận huyện và tên tỉnh trước 2025, vẫn còn trên căn cước, hoá đơn và trong thói quen, nên nhận cả hai: giữ địa chỉ như người dùng gõ, và đừng từ chối một tỉnh chỉ vì nó không nằm trong danh sách 34.</>)}</p>
            <p>{t(<>The vnlogos line icons are grouped by the new provinces, {provinceCount} of the 34 so far. Each icon also keeps the province it was in before the merger, so you can file things by either name. <Code>Ninh Bình mới</Code> (“new Ninh Bình”) marks a province that kept its name but took in its neighbours.</>,
              <>Line icon của vnlogos xếp theo tỉnh mới, đến nay có {provinceCount} trên 34 tỉnh thành. Mỗi icon còn ghi tỉnh trước sáp nhập, nên tra theo tên nào cũng được. <Code>Ninh Bình mới</Code> chỉ tỉnh giữ tên cũ nhưng đã nhập thêm tỉnh bên cạnh.</>)}</p>
            <p>{t(<>For the address form, <Code>vnlogos/address</Code> has the 34 provinces and 3,321 wards with their official codes, and a province → ward picker. A shop on Haravan, Sapo or WordPress can ask the same lists over HTTP, no key: search wards without accents, list a province's wards, and check that a ward is in the province the buyer picked. Details in the <SiteLink className={link} to="docs/#address-api">docs</SiteLink>.</>,
              <>Cho form địa chỉ, <Code>vnlogos/address</Code> có 34 tỉnh thành và 3.321 phường, xã kèm mã chính thức, và ô chọn tỉnh → phường. Shop trên Haravan, Sapo hay WordPress hỏi cùng danh sách đó qua HTTP, không cần key: tìm phường không cần dấu, liệt kê phường của một tỉnh, và kiểm tra phường có thuộc tỉnh người mua chọn không. Chi tiết ở <SiteLink className={link} to="docs/#address-api">tài liệu</SiteLink>.</>)}</p>
          </>}
          code={<>
            <CodeBlock title="places.ts" code={PLACE_CODE} />
            <CodeBlock title="HTTP" plain code={ADDRESS_HTTP} />
          </>}
        />
      </Section>

      <AdSlot place="bottom" className="border-t px-5 py-10 sm:px-8 lg:px-12" />
      <Section id="statements" eyebrow={t("Statements", "Sao kê")} title={t("From “POS GS25 HCM” to a logo", "Từ “POS GS25 HCM” tới logo")}
        lead={t("Card and bank statements print the merchant the way the terminal names it: short, in capitals, with a city code. If you build a banking, budgeting or expense app, matchBrand turns that line into a brand with its colours and logo.",
          "Sao kê thẻ và tài khoản in tên người bán theo cách máy POS đặt: ngắn, viết hoa, kèm mã thành phố. Nếu bạn làm app ngân hàng, quản lý chi tiêu hay báo cáo chi phí, matchBrand đổi dòng đó thành thương hiệu kèm màu và logo.")}>
        <Split
          text={<>
            <p>{t(<>Accents and case don't matter, names must appear as whole words, and the earliest match wins. When nothing fits it returns <Code>undefined</Code>, so you can fall back to a category icon.</>,
              <>Không phân biệt dấu và hoa thường, tên phải đứng thành từ trọn vẹn, khớp sớm nhất thì thắng. Không khớp thì trả về <Code>undefined</Code>, để bạn dùng icon theo nhóm.</>)}</p>
            <p>{t(<>Not in JavaScript? The same matcher answers over HTTP, up to 50 lines at once, no key. It does not keep the lines you send. The Python, Swift and Android packages have it too. Details in the <SiteLink className={link} to="docs/#match">docs</SiteLink>.</>,
              <>Không dùng JavaScript? Cùng bộ khớp đó trả lời qua HTTP, tối đa 50 dòng một lần, không cần khoá. Nó không lưu các dòng bạn gửi. Gói Python, Swift và Android cũng có sẵn. Chi tiết ở <SiteLink className={link} to="docs/#match">tài liệu</SiteLink>.</>)}</p>
          </>}
          code={<>
            <CodeBlock title="statements.ts" code={MATCH_CODE} />
            <CodeBlock title="HTTP" plain code={MATCH_HTTP} />
          </>}
        />
      </Section>

      <Section id="flavour" eyebrow={t("Local flavour", "Chất Việt")} title={t("Line icons and dishes, drawn for vnlogos", "Line icon và món ăn, vẽ riêng cho vnlogos")}
        lead={t("For empty states, onboarding, a city picker or a menu: landmarks, crafts and festivals of each province as 24 px line icons in your text colour, and dishes from the three regions as icons and round seals. They are drawn for vnlogos and MIT licensed, so you can use them freely.",
          "Cho màn hình trống, màn chào, ô chọn thành phố hay thực đơn: địa danh, nghề, lễ hội của từng tỉnh thành line icon 24 px theo màu chữ, và món ăn ba miền dạng icon và con dấu tròn. Tất cả vẽ riêng cho vnlogos, giấy phép MIT, dùng thoải mái.")}>
        <FlavourRow />
        <Split
          text={<>
            <p>{t(<>Browse and copy them on the <SiteLink className={link} to="icons/">line icons page</SiteLink>, or add one as a component with <Code>npx vnlogos add khue-van-cac</Code>.</>,
              <>Xem và chép ở <SiteLink className={link} to="icons/">trang line icon</SiteLink>, hoặc thêm thành component bằng <Code>npx vnlogos add khue-van-cac</Code>.</>)}</p>
            <p>{t(<>Drawing something new for Vietnam? The <SiteLink className={link} to="skills/">Agent Skills</SiteLink> teach a coding agent to draw it from real photographs, not from memory.</>,
              <>Cần vẽ cái mới về Việt Nam? <SiteLink className={link} to="skills/">Agent Skills</SiteLink> dạy agent vẽ theo ảnh thật, không vẽ theo trí nhớ.</>)}</p>
          </>}
          code={<CodeBlock title="flavour.tsx" code={FLAVOUR_CODE} />}
        />
      </Section>

      <Section id="sources" eyebrow={t("Sources", "Nguồn")} title={t("Where the facts come from", "Dữ kiện lấy từ đâu")}
        lead={t(<>Checked in December 2026. Rules change: if something here is out of date, <a className={link} href={`${REPO}/issues/new`}>tell us</a>.</>,
          <>Kiểm tra vào tháng 12/2026. Quy định có thể đổi: nếu thấy chỗ nào đã cũ, <a className={link} href={`${REPO}/issues/new`}>báo cho chúng tôi</a>.</>)}>
        <ol className="mt-8 grid gap-2.5">
          {sources.map(([href, who, what]) => (
            <li key={href} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 rounded-xl border bg-card px-4 py-3 text-[14px]">
              <span className="font-mono text-[11.5px] text-gold">{who}</span>
              <a href={href} className="inline-flex items-center gap-1.5 transition-colors hover:text-gold">{what} <ArrowRightIcon className="size-3.5 shrink-0" aria-hidden="true" /></a>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  )
}
