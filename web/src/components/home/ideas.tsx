// Ideas (#ideas): a month of card payments matched to brands, as a phone screen, and four
// things to build with the data.
import type { ReactNode } from "react"
import { Card } from "@/components/ui/card"
import { SiteLink } from "@/components/site/site-link"
import { bankById, catName, dishes, matchBrand, type Bank, type Brand } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { Sec, SecHead, vnd } from "./section"

// A card statement, as banks print it. Every line must match through matchBrand().
const STMT = ([
  ["02/11", "POS GS25 NGUYEN TRAI Q1", 45000],
  ["04/11", "HIGHLANDS COFFEE BEN THANH", 59000],
  ["07/11", "GRAB* A-5XKQ2 HCMC", 87000],
  ["11/11", "SHOPEEPAY*SHOPEE VN", 249000],
  ["15/11", "PHUC LONG LE LOI", 65000],
  ["19/11", "BANH MI HUYNH HOA Q1", 68000],
  ["22/11", "PETROLIMEX CHXD SO 12", 100000],
  ["26/11", "CGV VINCOM DONG KHOI", 190000],
] as const).map(([d, text, amount]) => ({ d, text, amount, brand: matchBrand(text) })).filter((l): l is typeof l & { brand: Brand } => !!l.brand)
const TOTAL = STMT.reduce((n, l) => n + l.amount, 0)
const BY_CAT = [...STMT.reduce((m, l) => m.set(l.brand.category, (m.get(l.brand.category) || 0) + l.amount), new Map<string, number>())].sort((a, b) => b[1] - a[1])
const TOP = BY_CAT[0]?.[1] || 1
const BIGGEST = STMT.slice().sort((a, b) => b.amount - a.amount).slice(0, 5)
const PICKER = ["vcb", "tcb", "mbb", "bidv"].map((id) => bankById.get(id)).filter((b): b is Bank => !!b?.logos.color)

const sq = "size-[30px] rounded-lg shadow-[0_0_0_2px_var(--panel)] not-first:-ml-3"
const Tiny = ({ b }: { b: Brand }) => <img className={sq} src={`/thumbs/brands/${b.id}.png`} alt={b.name} width={30} height={30} loading="lazy" style={{ background: b.background }} />
const Plate = ({ b }: { b: Bank }) => (
  <span className="grid h-[30px] place-items-center rounded-[7px] bg-plate px-2">
    <img className="h-3.5 w-auto max-w-[70px]" src={`/logos/${b.logos.color!.file}`} alt={b.name} width={b.logos.color!.width} height={b.logos.color!.height} loading="lazy" />
  </span>
)

function Phone() {
  const t = useT()
  const lang = useLang()
  return (
    <figure
      aria-label={t("Sample spending screen built from a month of card payments", "Màn hình chi tiêu mẫu dựng từ một tháng giao dịch thẻ")}
      className="hm-phone relative w-full max-w-[360px] justify-self-center rounded-[34px] border border-input bg-popover px-4 pt-5.5 pb-4.5 md:max-w-none"
    >
      <div className="grid gap-0.5 px-1.5 pt-2 pb-3.5">
        <span className="text-[12.5px] text-muted-foreground">{t("Spending in November", "Chi tiêu tháng 11")}</span>
        <b className="text-[26px] tracking-[-0.03em] tabular-nums">{vnd(TOTAL)}</b>
      </div>
      <ol className="grid gap-2.25 rounded-2xl border bg-panel p-3">
        {BY_CAT.map(([c, n]) => (
          <li key={c} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-1 text-xs">
            <span>{catName(lang, c)}</span>
            <em className="font-mono text-[11px] text-muted-foreground not-italic">{vnd(n)}</em>
            <i className="col-span-full h-1.5 rounded-full bg-linear-to-r from-vermilion to-gold" style={{ width: `${Math.max(6, Math.round((n / TOP) * 100))}%` }} />
          </li>
        ))}
      </ol>
      <ol className="mt-2.5 grid">
        {BIGGEST.map((l) => (
          <li key={l.d} className="grid grid-cols-[30px_minmax(0,1fr)_auto] items-center gap-2.5 border-b px-1 py-2 text-[13px] font-[550] last:border-b-0">
            <img className="rounded-lg" src={`/thumbs/brands/${l.brand.id}.png`} alt="" width={30} height={30} loading="lazy" style={{ background: l.brand.background }} />
            <span className="min-w-0 truncate">
              {l.brand.name}
              <small className="block font-mono text-[11px] font-normal text-muted-foreground">{l.d} · {catName(lang, l.brand.category)}</small>
            </span>
            <b className="tabular-nums">−{vnd(l.amount)}</b>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export function Ideas() {
  const t = useT()
  const lang = useLang()
  const ideas: [string, string, string, ReactNode, ReactNode?][] = [
    [t("Expense tracker", "Theo dõi chi tiêu"), t("Turn raw statement lines into brands, logos and categories with one call, then group them by month.", "Biến từng dòng sao kê thành thương hiệu, logo và nhóm chi tiêu chỉ bằng một lệnh, rồi gom theo tháng."), "matchBrand(line.text)",
      STMT.slice(0, 5).map((l) => <Tiny key={l.d} b={l.brand} />)],
    [t("Bank picker", "Chọn ngân hàng"), t("A checkout or transfer form where people pick their bank by its logo, not by a code they have to remember.", "Form thanh toán hay chuyển khoản cho người dùng chọn ngân hàng bằng logo, không phải nhớ mã."), "<BankLogo bank={id} height={20} />",
      PICKER.map((b) => <Plate key={b.id} b={b} />),
      <SiteLink to="payments/" className="text-[13px] text-foreground underline underline-offset-3">{t("Or make a “We accept” strip of banks, wallets and cards", "Hoặc tạo dải “Chấp nhận thanh toán” gồm ngân hàng, ví, thẻ")}</SiteLink>],
    [t("Spending by category", "Chi tiêu theo nhóm"), t("Sort a month of statement lines into coffee, groceries and fuel, using the category each brand belongs to.", "Xếp sao kê cả tháng vào cà phê, siêu thị, xăng xe, dựa vào nhóm của từng thương hiệu."), "matchBrand(line.text)?.category",
      ["Coffee & tea", "Supermarkets", "Restaurants"].map((c) => <span key={c} className="rounded-md border border-input bg-popover px-1.75 py-1.25 text-[11.5px] leading-none text-secondary-foreground">{catName(lang, c)}</span>)],
    [t("Menus and food apps", "Thực đơn và app ẩm thực"), t("Drawn dish icons and round seals for menus, food blogs, recipe apps and travel guides, north to south.", "Icon món ăn vẽ tay và con dấu tròn cho thực đơn, blog ẩm thực, app công thức và cẩm nang du lịch, từ Bắc vào Nam."), '<DishLogo dish="pho-bo" tile />',
      dishes.slice(0, 5).map((d) => <img key={d.id} className={sq} src={`/logos/${d.logos.icon.file}`} alt={d.name} width={30} height={30} loading="lazy" style={{ background: d.background }} />)],
  ]
  return (
    <Sec id="ideas" aria-labelledby="ideas-title">
      <SecHead
        eyebrow={t("Build with it", "Làm gì với nó")} id="ideas-title"
        title={t("Ideas for your next app", "Ý tưởng cho app tiếp theo của bạn")}
        lead={t("A month of card payments, matched to brands and grouped by category, is most of a budgeting app already. Here is that screen, and three more ideas the data is ready for.", "Một tháng giao dịch thẻ, khớp với thương hiệu và gom theo nhóm chi tiêu, đã gần thành một app quản lý tiền. Đây là màn hình đó, và thêm ba ý tưởng mà dữ liệu đã sẵn sàng.")}
      />
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,330px)_minmax(0,1fr)]">
        <Phone />
        <div className="grid gap-3 sm:grid-cols-2">
          {ideas.map(([title, text, api, art, link]) => (
            <Card key={title} className="min-w-0 gap-1.5 rounded-[14px] bg-panel p-4.5 ring-border transition-[box-shadow] hover:ring-input">
              <div className="flex min-h-9 flex-wrap items-center gap-1.5">{art}</div>
              <h3 className="mt-2 text-base font-semibold tracking-[-0.01em]">{title}</h3>
              <p className="flex-1 text-[13.5px] text-muted-foreground">{text}</p>
              {link}
              <code className="mt-1.5 max-w-full self-start truncate rounded-md border bg-code px-1.5 py-0.5 font-mono text-[12px] text-secondary-foreground">{api}</code>
            </Card>
          ))}
        </div>
      </div>
    </Sec>
  )
}
