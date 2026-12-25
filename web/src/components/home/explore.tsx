// Explore: the way from the home page into every area of the site, as white cards in one tray.
// The sections that used to stand here (the logo browser, the line icons by province, the
// ecosystems, the collections) live on their own pages; this block links to each of them.
import type { ComponentType } from "react"
import { ArrowUpRightIcon, BookOpenIcon, CodeXmlIcon, CreditCardIcon, GlobeIcon, MapPinnedIcon, NetworkIcon, PaletteIcon, SparklesIcon, StoreIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { EDITIONS } from "@/content/heritage"
import { brands, lineCount, techCount } from "@/lib/data"
import { LOCALE, useLang, useT } from "@/lib/i18n"
import { num } from "./cta"
import { Head, Part } from "./head"

const GLOBAL = brands.filter((b) => b.global).length, VN = brands.length - GLOBAL

export function Explore() {
  const t = useT()
  const locale = LOCALE[useLang()]
  const n = (v: number) => num(v, locale)
  const areas: [to: string, Icon: ComponentType<{ className?: string }>, title: string, line: string][] = [
    ["logos/", StoreIcon, t("Vietnamese brands", "Thương hiệu Việt Nam"), t(`${n(VN)} logos, from cafés and shops to airlines and apps`, `${n(VN)} logo, từ quán cà phê, cửa hàng đến hãng bay và ứng dụng`)],
    ["logos/global/", GlobeIcon, t("Global brands", "Thương hiệu quốc tế"), t(`${n(GLOBAL)} international brands seen in Vietnam`, `${n(GLOBAL)} thương hiệu quốc tế có mặt ở Việt Nam`)],
    ["logos/tech/", CodeXmlIcon, t("Tech logos", "Logo công nghệ"), t(`${n(techCount)} logos of languages, frameworks, cloud, AI and Web3`, `${n(techCount)} logo ngôn ngữ, framework, cloud, AI và Web3`)],
    ["icons/", MapPinnedIcon, t("Line icons of every province", "Line icon của mọi tỉnh, thành"), t(`${n(lineCount)} line icons of places`, `${n(lineCount)} line icon địa danh`)],
    ["groups/", NetworkIcon, t("Ecosystems", "Hệ sinh thái"), t("One group, every logo under it", "Một tập đoàn, mọi logo bên dưới")],
    ["heritage/", PaletteIcon, t("Heritage packs", "Bộ Di sản"), t(`${EDITIONS.length} provinces, drawn by hand`, `${EDITIONS.length} tỉnh, vẽ tay`)],
    ["payments/", CreditCardIcon, t("Payment strip maker", "Tạo dải thanh toán"), t("The banks and wallets you accept, lined up as one image", "Ngân hàng và ví bạn nhận, xếp thành một dải ảnh")],
    ["skills/", SparklesIcon, t("Agent Skills", "Agent Skills"), t("Teach your AI agent to draw Vietnam right", "Dạy AI agent vẽ Việt Nam cho đúng")],
    ["docs/", BookOpenIcon, t("Docs", "Tài liệu"), t("The CLI, components, the MCP server, CDN and JSON", "CLI, component, MCP server, CDN và JSON")],
  ]
  return (
    // #logos: where the footer's "All logos" and the breadcrumbs of the logo pages land.
    <Part id="logos" aria-labelledby="explore-title" gap="pt-14 md:pt-[104px]">
      <Head id="explore-title" title={t("Explore the library", "Khám phá thư viện")} />
      {/* On a phone the cards are small tiles, two to a row: the icon, the name, and the line only for screen readers. */}
      <ul className="mt-8 grid grid-cols-2 gap-1.5 rounded-[30px] bg-muted p-2 sm:gap-2 md:mt-11 lg:grid-cols-3">
        {areas.map(([to, Icon, title, line]) => (
          <li key={to} className="flex min-w-0 max-sm:last:col-span-2">
            <SiteLink to={to} className="hp-card group relative flex min-w-0 flex-1 gap-2.5 rounded-[22px] bg-card p-3.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:flex-col sm:items-center sm:gap-3.5 sm:p-4">
              <span className="grid size-10 flex-none place-items-center rounded-[13px] bg-(--hp-tint) sm:size-11 sm:rounded-[14px]" aria-hidden="true"><Icon className="size-5" /></span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-sm leading-5 font-bold text-pretty sm:text-[15px] sm:leading-[22px]">{title}</span>
                <span className="text-[13.5px] leading-5 font-medium text-pretty text-muted-foreground max-sm:sr-only">{line}</span>
              </span>
              <ArrowUpRightIcon className="size-4 flex-none text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none max-sm:absolute max-sm:top-3.5 max-sm:right-3.5" aria-hidden="true" />
            </SiteLink>
          </li>
        ))}
      </ul>
    </Part>
  )
}
