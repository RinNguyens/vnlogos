// The figures inside the guides, placed by <!--fig:name--> in the text (content/guides/<id>.ts).
import type { ReactNode } from "react"
import { encode } from "uqr"
import { CARD_SM, NOTE, TRAY_SM } from "@/components/site/page-kit"
import colours from "@/content/guides/bank-colours.json"
import industries from "@/content/guides/brand-colours.json"
import small from "@/content/guides/highlands-small.json"
import { bankById, brandById, maskVar } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { DEFAULT_OPTS, layout, stripSvg, type Part } from "@/lib/strip-core"
import { logoFile, siteFile } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="mt-7">
      {children}
      <figcaption className={cn(NOTE, "mt-2.5 px-1.5")}>{caption}</figcaption>
    </figure>
  )
}

const FAMILIES = ["blue", "red", "green", "orange", "purple", "yellow"] as const

/** A logo at a height, no wider than its column. The width is set, so a plate around it never closes up. */
const at = (f: { width: number; height: number }, height: number) => ({ width: Math.round((height * f.width) / f.height), aspectRatio: `${f.width} / ${f.height}` })

/** Every logo measured, in a row for the colour that leads in it. On white in both themes, as the logos are drawn for. */
function Colours() {
  const t = useT()
  const name = { blue: t("Blue", "Xanh dương"), red: t("Red", "Đỏ"), green: t("Green", "Xanh lá"), orange: t("Orange", "Cam"), purple: t("Purple, pink", "Tím, hồng"), yellow: t("Yellow", "Vàng") }
  return (
    <Figure caption={t("74 logos by the colour that covers the most area.", "74 logo xếp theo màu chiếm nhiều diện tích nhất. ")}>
      <div className={TRAY_SM}>
        <ul className={cn(CARD_SM, "divide-y divide-black/10 bg-plate px-5 text-[#171717] max-sm:px-3.5")}>
          {FAMILIES.map((family) => {
            const banks = colours.logos.filter((l) => l.lead === family)
            return (
              <li key={family} className="flex gap-4 py-4 max-sm:flex-col max-sm:gap-2.5">
                <span className="flex w-32 shrink-0 items-baseline justify-between gap-2 text-[14.5px] leading-7 font-semibold max-sm:w-auto max-sm:justify-start">
                  {name[family]} <b className="text-[19px] tabular-nums">{banks.length}</b>
                </span>
                <span className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3 max-sm:gap-x-4">
                  {banks.map(({ id }) => {
                    const b = bankById.get(id)
                    const f = b?.logos.color
                    return f && <img key={id} src={`/logos/${f.file}`} alt={b.name} title={b.name} loading="lazy" style={at(f, Math.min(18, (96 * f.height) / f.width))} className="h-auto max-w-full" />
                  })}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}

/** Six logos on the dark ground: as they are, on a white plate, in one colour. The ground is the one measured, in both themes. */
function Dark() {
  const t = useT()
  // One column that may be narrower than the logo: without it a wide logo pushes the page sideways on a phone.
  const cell = "grid min-w-0 grid-cols-[minmax(0,1fr)] place-items-center px-2.5 py-4 sm:px-5"
  return (
    <Figure caption={t("The same six logos on #121212: untouched, on a white plate, and painted one colour. MoMo and Agribank show where the last one fails.", "Cùng sáu logo trên nền #121212: để nguyên, đặt trên tấm nền trắng, và tô một màu. MoMo và Agribank cho thấy chỗ cách cuối bị hỏng.")}>
      <div className={TRAY_SM}>
        <div className="grid grid-cols-3 px-1 pt-1 pb-2 text-center text-[13px] leading-[18px] font-semibold text-muted-foreground">
          <span>{t("Untouched", "Để nguyên")}</span><span>{t("White plate", "Tấm nền trắng")}</span><span>{t("One colour", "Một màu")}</span>
        </div>
        <ul className="divide-y divide-white/10 rounded-[22px] bg-[#121212] text-white">
          {["acb", "bidv", "tcb", "tpb", "agribank", "momo-wallet"].map((id) => {
            const b = bankById.get(id), f = b?.logos.color
            if (!f) return null
            const src = `/logos/${f.file}`, size = at(f, 24)
            return (
              <li key={id} className="grid grid-cols-3">
                <span className={cell}><img src={src} alt={b.name} loading="lazy" style={size} className="h-auto max-w-full" /></span>
                <span className={cell}><span className="grid max-w-full grid-cols-[minmax(0,1fr)] place-items-center rounded-[10px] bg-white px-2.5 py-2 sm:px-3.5"><img src={src} alt="" loading="lazy" style={size} className="h-auto max-w-full" /></span></span>
                <span className={cell}><span aria-hidden="true" className="mask-art block max-w-full" style={{ ...maskVar(src), ...size }} /></span>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}

/** Three logos taken from the cover of a PDF, and which PDF. */
function Sources() {
  const t = useT()
  const from: [string, string][] = [
    ["coteccons", t("Company profile, 2026", "Hồ sơ công ty 2026")],
    ["hoa-phat", t("Annual report, 2025", "Báo cáo thường niên 2025")],
    ["searefico", t("Annual report, 2025", "Báo cáo thường niên 2025")],
  ]
  return (
    <Figure caption={t("Logos in the library whose shapes come from the cover of an official PDF. The links are in the sources below.", "Các logo trong thư viện có nét lấy từ bìa một file PDF chính thức. Link nằm ở phần nguồn bên dưới.")}>
      <ul className={cn(TRAY_SM, "grid gap-1.5 sm:grid-cols-3")}>
        {from.map(([id, doc]) => {
          const b = brandById.get(id)
          return b && (
            <li key={id} className={cn(CARD_SM, "flex items-center gap-3.5 p-4")}>
              <img src={logoFile(b.logo.file)} alt="" width={56} height={56} loading="lazy" className="size-14 rounded-[14px]" />
              <span className="grid text-[14.5px] leading-[21px]"><b className="font-semibold">{b.name}</b><span className="text-[13px] text-muted-foreground">{doc}</span></span>
            </li>
          )
        })}
      </ul>
    </Figure>
  )
}

/** The families of brand-colours.json, in its order, with the ink a number needs on each. */
const SEGMENTS = ["bg-[#d3281f] text-white", "bg-[#f28c28] text-black", "bg-[#f5cc2f] text-black", "bg-[#1f7a45] text-white", "bg-[#2459c9] text-white", "bg-[#8e4ec6] text-white", "bg-[#3f3f3f] text-white dark:bg-[#d4d4d4] dark:text-black"]

/** Ten industries, each a bar cut by the colour that leads in its brands. */
function Industries() {
  const t = useT()
  const families = [t("Red", "Đỏ"), t("Orange", "Cam"), t("Yellow", "Vàng"), t("Green", "Xanh lá"), t("Blue", "Xanh dương"), t("Purple, pink", "Tím, hồng"), t("Black, white, grey", "Đen, trắng, xám")]
  const name: Record<string, string> = {
    eating: t("Eating and drinking out", "Quán ăn, cà phê"), food: t("Food and drink makers", "Hãng đồ ăn, đồ uống"), shops: t("Supermarkets, electronics", "Siêu thị, điện máy"), telecom: t("Telecoms", "Viễn thông"),
    health: t("Health and beauty", "Sức khoẻ, làm đẹp"), universities: t("Universities", "Trường đại học"), securities: t("Securities", "Chứng khoán"), building: t("Construction", "Xây dựng, vật liệu"), architecture: t("Architecture", "Kiến trúc"), fashion: t("Fashion", "Thời trang"),
  }
  return (
    <Figure caption={t("The leading colour of the brands in ten industries. The numbers are brands.", "Màu dẫn đầu của các thương hiệu trong mười ngành. Con số là số thương hiệu.")}>
      <div className={TRAY_SM}>
        <div className={cn(CARD_SM, "p-5 max-sm:p-4")}>
          <ul className="mb-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] leading-5" aria-hidden="true">
            {families.map((f, i) => <li key={f} className="flex items-center gap-1.5"><span className={cn("size-3 rounded-[4px]", SEGMENTS[i])} />{f}</li>)}
          </ul>
          <ul className="grid gap-3">
            {industries.industries.map(({ key, counts }) => {
              const total = counts.reduce((a, b) => a + b, 0)
              return (
                <li key={key} className="grid items-center gap-x-4 gap-y-1 sm:grid-cols-[190px_minmax(0,1fr)]">
                  <span className="flex justify-between gap-2 text-[14px] leading-5 font-semibold">{name[key]} <span className="font-normal text-muted-foreground tabular-nums">{total}</span></span>
                  <span role="img" aria-label={counts.flatMap((n, i) => (n ? [`${families[i]} ${n}`] : [])).join(", ")} className="flex h-7 gap-0.5 overflow-hidden rounded-[8px]">
                    {counts.map((n, i) => n > 0 && (
                      <span key={families[i]} style={{ flexGrow: n }} className={cn("grid min-w-0 basis-0 place-items-center text-[12px] leading-none font-semibold tabular-nums", SEGMENTS[i])}>{n / total >= 0.06 ? n : ""}</span>
                    ))}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Figure>
  )
}

/** Two shelves of brand tiles: hotpot and grill places, and milk. */
function Shelves() {
  const t = useT()
  const rows: [string, string[]][] = [
    [t("Hotpot and grill", "Lẩu và nướng"), ["manwah", "kichi-kichi", "hutong", "haidilao", "king-bbq"]],
    [t("Milk", "Sữa"), ["vinamilk", "th-true-milk", "moc-chau-milk", "dalat-milk", "dutch-lady"]],
  ]
  return (
    <Figure caption={t("Five hotpot and grill chains, and the five milk brands counted above.", "Năm chuỗi lẩu, nướng và năm hãng sữa vừa đếm ở trên.")}>
      <ul className={cn(TRAY_SM, "grid gap-1.5 sm:grid-cols-2")}>
        {rows.map(([label, ids]) => (
          <li key={label} className={cn(CARD_SM, "p-4")}>
            <b className="text-[14.5px] leading-[21px] font-semibold">{label}</b>
            <span className="mt-3 grid grid-cols-5 gap-2">
              {ids.map((id) => {
                const b = brandById.get(id)
                return b && <img key={id} src={logoFile(b.logo.file)} alt={b.name} title={b.name} width={64} height={64} loading="lazy" className="aspect-square h-auto w-full rounded-[22%] ring-1 ring-black/10" />
              })}
            </span>
          </li>
        ))}
      </ul>
    </Figure>
  )
}

/** The logos of the checkout guide: three wallets, three banks, three cards (width over height from each file). */
const CARDS: [string, string, number][] = [["visa", "Visa", 1], ["mastercard", "Mastercard", 1.2864], ["jcb", "JCB", 1.2929]]
function payParts(): Part[] {
  const out: Part[] = []
  for (const id of ["momo", "zalopay", "vnpay"]) {
    const b = brandById.get(id)
    if (b) out.push({ kind: "brand", id, name: b.name, src: `/logos/${b.logo.file}`, ratio: 1, bg: b.background })
  }
  for (const id of ["vcb", "tcb", "acb"]) {
    const b = bankById.get(id), f = b?.logos.color
    if (f) out.push({ kind: "bank", id, name: b.name, src: `/logos/${f.file}`, ratio: f.width / f.height })
  }
  for (const [id, name, ratio] of CARDS) out.push({ kind: "tech", id, name, src: `/logos/tech/${id}.svg`, ratio })
  return out
}

/** The same nine logos at one height, then as the strip maker lays them out. White in both themes, like a checkout. */
function Strips() {
  const t = useT()
  const parts = payParts()
  const o = { ...DEFAULT_OPTS, bg: "none" as const, perRow: 3, align: "start" as const }
  const label = "text-[13.5px] leading-5 font-semibold text-[#171717]"
  return (
    <Figure caption={t("Nine logos, all 24 px high, and the same nine in boxes 36 px high.", "Chín logo cùng cao 24 px, và chính chín logo đó trong các ô cao 36 px.")}>
      <div className={cn(TRAY_SM, "grid gap-1.5 sm:grid-cols-2")}>
        <div className={cn(CARD_SM, "min-w-0 bg-plate p-5")}>
          <p className={label}>{t("Same height", "Cao bằng nhau")}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {parts.map((p) => <img key={p.id} src={siteFile(p.src)} alt={p.name} loading="lazy" style={{ width: Math.round(24 * p.ratio), aspectRatio: String(p.ratio) }} className="h-auto max-w-full" />)}
          </div>
        </div>
        <div className={cn(CARD_SM, "min-w-0 bg-plate p-5")}>
          <p className={label}>{t("Same box, drawing scaled by type", "Ô bằng nhau, hình thu phóng theo loại")}</p>
          <div className="mt-4 [&>svg]:h-auto [&>svg]:max-w-full" dangerouslySetInnerHTML={{ __html: stripSvg(layout(parts, o), o, (p) => siteFile(p.src)) }} />
        </div>
      </div>
    </Figure>
  )
}

/** Two codes at one size, as dense as the shortest and the longest transfer in the guide. They open /qr/, so nobody can pay a stranger. */
function Density() {
  const t = useT()
  const codes: [number, string][] = [[5, t("37 × 37 dots: account number only", "37 × 37 chấm: chỉ có số tài khoản")], [8, t("49 × 49 dots: amount and a long note", "49 × 49 chấm: số tiền và nội dung dài")]]
  return (
    <Figure caption={t("Two codes printed at the same size. These are samples: they open the stand maker, not a transfer.", "Hai mã in cùng một cỡ. Đây là mã mẫu: quét vào sẽ mở trang tạo bảng QR, không phải lệnh chuyển tiền.")}>
      <ul className={cn(TRAY_SM, "grid grid-cols-2 gap-1.5")}>
        {codes.map(([version, label]) => {
          const { data, size } = encode("HTTPS://VNLOGOS.COM/QR/", { ecc: "M", border: 0, minVersion: version })
          const d = data.flatMap((row, y) => row.flatMap((on, x) => (on ? [`M${x} ${y}h1v1h-1z`] : []))).join("")
          // The same share of white around both, so the two codes come out the same size.
          const edge = (size * 4) / 37
          return (
            <li key={version} className={cn(CARD_SM, "bg-plate p-5 text-[#171717] max-sm:p-3.5")}>
              <svg viewBox={`${-edge} ${-edge} ${size + edge * 2} ${size + edge * 2}`} role="img" aria-label={label} shapeRendering="crispEdges" className="mx-auto block w-full max-w-[220px]"><path d={d} fill="#141414" /></svg>
              <p className="mt-2 text-center text-[13.5px] leading-5">{label}</p>
            </li>
          )
        })}
      </ul>
    </Figure>
  )
}

/** One logo from three PNG files, all shown 120 px wide. */
function Sharp() {
  const t = useT()
  const files: [string, string, string][] = [["40 px", "1.7 KB", small[40]], ["120 px", "4.0 KB", small[120]], ["512 px", "39 KB", logoFile("brands/highlands.png")]]
  return (
    <Figure caption={t("Highlands Coffee from three PNG files, all shown at 120 px. On a phone or a high-density screen the middle one is soft too. An SVG looks like the last one at any size.", "Highlands Coffee từ ba file PNG, cùng hiện ở cỡ 120 px. Trên điện thoại hoặc màn hình dày điểm ảnh, bản ở giữa cũng hơi mờ. SVG thì luôn nét như bản cuối, ở mọi cỡ.")}>
      <ul className={cn(TRAY_SM, "grid grid-cols-3 gap-1.5")}>
        {files.map(([size, weight, src]) => (
          <li key={size} className={cn(CARD_SM, "grid justify-items-center gap-3 p-5 max-sm:p-3")}>
            <img src={src} alt="" width={120} height={120} loading="lazy" className="aspect-square h-auto w-[120px] max-w-full rounded-[22%]" />
            <span className="text-center text-[13.5px] leading-5"><b className="font-semibold">{size}</b><br /><span className="text-muted-foreground tabular-nums">{t(weight, weight.replace(".", ","))}</span></span>
          </li>
        ))}
      </ul>
    </Figure>
  )
}

export const FIGURES: Record<string, () => ReactNode> = { colours: Colours, dark: Dark, sources: Sources, industries: Industries, shelves: Shelves, strips: Strips, density: Density, sharp: Sharp }
