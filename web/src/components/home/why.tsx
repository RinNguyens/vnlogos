// "Why vnlogos": six plain cells, each a line icon, a real count from the library and one line,
// set apart by hairlines that fade at their ends (styles/home.css, .hp-cells).
import { banks, brands, dishes, lineCount, provinceCount, techCount } from "@/lib/data"
import { LOCALE, useLang, useT } from "@/lib/i18n"
import { num } from "./cta"
import { Head, LineIcon, Part } from "./head"

const GLOBAL = brands.filter((b) => b.global).length, VN = brands.length - GLOBAL

export function Why() {
  const t = useT()
  const locale = LOCALE[useLang()]
  const n = (v: number) => num(v, locale)
  const cells: [icon: string, title: string, line: string][] = [
    ["cho-ben-thanh", t(`${n(brands.length)} brands`, `${n(brands.length)} thương hiệu`),
      t(`${n(VN)} Vietnamese brands and ${n(GLOBAL)} global ones, from cafés to airlines.`, `${n(VN)} thương hiệu Việt và ${n(GLOBAL)} thương hiệu quốc tế, từ quán cà phê đến hãng bay.`)],
    ["bao-li-xi", t(`${n(banks.length)} banks`, `${n(banks.length)} ngân hàng`),
      t("Wordmarks and round marks, ready for VietQR and payment screens.", "Bản chữ và bản tròn, sẵn cho VietQR và màn hình thanh toán.")],
    ["trong-dong-ngoc-lu", t(`${n(techCount)} dev logos`, `${n(techCount)} logo công nghệ`),
      t("Languages, frameworks, cloud, AI and Web3, in their own colours and in one colour.", "Ngôn ngữ, framework, cloud, AI và Web3, đủ màu gốc lẫn một màu.")],
    ["pho-ha-noi", t(`${n(dishes.length)} hand-drawn dishes`, `${n(dishes.length)} món ăn vẽ tay`),
      t("Each dish as an icon on a clear ground and a round seal with its name and hometown.", "Mỗi món là một icon nền trong và một con dấu tròn ghi tên món và quê của món.")],
    ["khue-van-cac", t(`${n(lineCount)} line icons`, `${n(lineCount)} line icon`),
      t(`Temples, bridges, markets and craft villages of ${provinceCount} provinces.`, `Đền chùa, cây cầu, khu chợ, làng nghề của ${provinceCount} tỉnh thành.`)],
    ["ong-do-cau-doi", t("CLI and MCP", "CLI và MCP"),
      t("Add a logo from the terminal, or let your coding agent do it for you.", "Thêm logo từ terminal, hoặc để coding agent của bạn làm hộ.")],
  ]
  return (
    <Part aria-labelledby="why-title" gap="pt-14 md:pt-[132px]">
      <Head id="why-title" title={t("Why vnlogos", "Vì sao dùng vnlogos")} lead={t("Everything you used to pick up one logo at a time, already in one place.", "Gom sẵn những thứ bạn vẫn phải đi lượm từng cái một.")} />
      <ul className="hp-cells mt-6 grid sm:grid-cols-2 md:mt-[52px] lg:grid-cols-3">
        {cells.map(([icon, title, line]) => (
          <li key={icon} className="flex flex-col gap-2 px-1 py-5 sm:px-7 sm:py-9">
            <LineIcon id={icon} className="mb-1 sm:mb-3" />
            <h3 className="text-lg leading-6 font-semibold">{title}</h3>
            <p className="text-[15px] leading-6 font-medium text-pretty text-muted-foreground">{line}</p>
          </li>
        ))}
      </ul>
    </Part>
  )
}
