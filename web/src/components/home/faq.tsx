// FAQ (#faq): the questions people ask before they start, one open at a time, each a tray with a
// white button that turns from a plus to a cross.
// Every answer stays in the page for search engines; closed ones are only hidden (styles/home.css).
import type { ReactNode } from "react"
import { PlusIcon } from "lucide-react"
import { Accordion } from "radix-ui"
import { SiteLink } from "@/components/site/site-link"
import { REPO } from "@/lib/data"
import { useT, type T } from "@/lib/i18n"
import { Head, Part } from "./head"

const C = ({ children }: { children: ReactNode }) => <code className="rounded-md bg-muted px-1.5 py-px font-mono text-[0.86em] text-foreground [overflow-wrap:anywhere]">{children}</code>
const link = "font-semibold text-foreground underline decoration-muted-foreground decoration-dotted underline-offset-4 hover:text-muted-foreground"
const A = ({ href, children }: { href: string; children?: ReactNode }) => <a href={href} className={link}>{children}</a>
const L = ({ to, children }: { to: string; children?: ReactNode }) => <SiteLink to={to} className={link}>{children}</SiteLink>

function faq(t: T): [string, ReactNode][] {
  return [
    [t("Is it free?", "Dùng có mất phí không?"),
      t(<>Yes. The logos, the dishes and the line icons in the library are free, and the code and the data are MIT. Only the <L to="heritage/">Heritage set</L> is paid.</>,
        <>Không. Logo, món ăn và line icon trong thư viện đều miễn phí, mã nguồn và dữ liệu theo giấy phép MIT. Chỉ <L to="heritage/">bộ Di sản</L> là trả phí.</>)],
    [t("Are the icons made with AI?", "Icon có vẽ bằng AI không?"),
      t("Yes. The dishes, the line icons, the Heritage set and the Tết art are made with AI, starting from real photos.",
        "Có. Món ăn, line icon, bộ Di sản và tranh Tết đều được vẽ bằng AI, bắt đầu từ ảnh thật.")],
    [t("Can I use these logos in a commercial app?", "Có được dùng các logo này trong app thương mại không?"),
      t(<>The code and data are MIT. The bank and brand logos stay trademarks of their owners: use them to identify the bank or shop, as next to a card or a transaction, and follow the owner's brand guidelines. The dish drawings were made for vnlogos and are MIT with the code. <A href={`${REPO}/blob/main/TRADEMARKS.md`}>Read the trademark notes</A>.</>,
        <>Mã nguồn và dữ liệu theo MIT. Logo ngân hàng và thương hiệu vẫn là nhãn hiệu của chủ sở hữu: dùng chúng để chỉ đúng ngân hàng hay cửa hàng, như cạnh một thẻ hay một giao dịch, và theo hướng dẫn thương hiệu của chủ sở hữu. Hình món ăn vẽ riêng cho vnlogos và theo MIT cùng mã nguồn. <A href={`${REPO}/blob/main/TRADEMARKS.md`}>Đọc ghi chú về nhãn hiệu</A>.</>)],
    [t("How do I add a logo to my project?", "Thêm logo vào dự án thế nào?"),
      t(<>Run <C>npx vnlogos add vcb highlands pho-bo</C>. It writes a React, Vue or Svelte component into your project, with the logo inside the file. The <L to="docs/">docs</L> have the package, the CDN and the other ways.</>,
        <>Chạy <C>npx vnlogos add vcb highlands pho-bo</C>. Lệnh này ghi component React, Vue hoặc Svelte vào dự án, logo nằm sẵn trong file. <L to="docs/">Tài liệu</L> có cả gói npm, CDN và các cách khác.</>)],
    [t("Can my coding agent use it?", "Coding agent dùng được không?"),
      <>
        {t("vnlogos is also an MCP server. Claude Code, Cursor, Copilot, Codex and Windsurf search the library, add a logo as a component and match statement lines on their own, on your machine and offline. Chat apps like ChatGPT and Grok do not run a local server, so they read the index at vnlogos.com/llms.txt instead.",
          "vnlogos cũng là một MCP server. Claude Code, Cursor, Copilot, Codex và Windsurf tự tìm trong thư viện, thêm logo thành component và khớp dòng sao kê, ngay trên máy bạn và không cần mạng. Các app chat như ChatGPT, Grok không chạy server cục bộ, nên đọc bản mục lục ở vnlogos.com/llms.txt.")}{" "}
        {t(<>In Claude Code, run <C>claude mcp add vnlogos -- npx -y vnlogos mcp</C> once; the <L to="docs/#mcp">docs</L> have the setup for the other editors, and the <L to="skills/">Agent Skills</L> teach an agent to draw Vietnam right.</>,
          <>Với Claude Code, chạy <C>claude mcp add vnlogos -- npx -y vnlogos mcp</C> một lần; <L to="docs/#mcp">tài liệu</L> có cấu hình cho các editor khác, và bộ <L to="skills/">Agent Skills</L> dạy agent vẽ Việt Nam cho đúng.</>)}
      </>],
    [t("Missing a logo?", "Logo mình cần chưa có thì sao?"),
      t(<>Ask for it on the <L to="request/">request page</L>: name the bank, brand, dish or icon you need. You can also add it yourself with a pull request, as the <L to="contributing/">contributing guide</L> says.</>,
        <>Gửi ở <L to="request/">trang yêu cầu logo</L>: ghi tên ngân hàng, thương hiệu, món ăn hay icon bạn cần. Bạn cũng có thể tự thêm bằng một pull request, theo <L to="contributing/">hướng dẫn đóng góp</L>.</>)],
    [t("Where do the logos come from?", "Logo lấy từ đâu?"),
      t("Brand tiles are mostly the brand's own app icon from the Vietnamese App Store, or its official logo set on a square tile. Bank logos come from each bank's website or Wikimedia Commons.",
        "Tile thương hiệu phần lớn là icon ứng dụng chính thức của thương hiệu trên App Store Việt Nam, hoặc bộ logo chính thức đặt trên nền vuông. Logo ngân hàng lấy từ website của từng ngân hàng hoặc Wikimedia Commons.")],
    [t("Do I have to type the accents to search?", "Tìm kiếm có cần gõ dấu không?"),
      t(<>No. Search folds accents and đ, so <C>pho</C> finds Phở, <C>banh mi</C> finds Bánh mì Huỳnh Hoa, and a statement line in capitals still matches its brand.</>,
        <>Không. Bộ tìm kiếm bỏ dấu và đ, nên <C>pho</C> ra Phở, <C>banh mi</C> ra Bánh mì Huỳnh Hoa, và một dòng sao kê viết hoa vẫn khớp đúng thương hiệu.</>)],
    [t("Does it work offline?", "Có chạy offline được không?"),
      t(<>Yes. The files ship inside the npm package, <C>vnlogos/inline</C> gives every logo as a data URI, and <C>npx vnlogos add</C> writes the image into the component file itself. Nothing is fetched at runtime.</>,
        <>Được. File nằm sẵn trong gói npm, <C>vnlogos/inline</C> cho mọi logo dạng data URI, và <C>npx vnlogos add</C> ghi ảnh thẳng vào file component. Không có gì phải tải lúc chạy.</>)],
    [t("I own a brand and want it changed or removed.", "Tôi là chủ thương hiệu và muốn sửa hoặc gỡ logo."),
      t(<>Open a <A href={`${REPO}/issues/new?template=removal.yml`}>removal request</A>. Requests from the owner are handled in the next release.</>,
        <>Hãy mở một <A href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu gỡ logo</A>. Yêu cầu từ chủ sở hữu được xử lý ngay trong bản phát hành kế tiếp.</>)],
  ]
}

export function Faq() {
  const t = useT()
  return (
    <Part id="faq" aria-labelledby="faq-title" gap="pt-11 md:pt-28">
      <Head id="faq-title" title={t("FAQ", "Hỏi nhanh")} lead={t("What people ask before they start.", "Những câu hay gặp trước khi dùng.")} />
      <Accordion.Root type="single" collapsible defaultValue="faq-0" className="hp-faq mx-auto mt-9 flex max-w-2xl flex-col gap-2">
        {faq(t).map(([q, a], i) => (
          <Accordion.Item key={i} value={`faq-${i}`} className="rounded-[18px] bg-muted">
            <Accordion.Header className="text-[15px] leading-[19px] font-semibold">
              <Accordion.Trigger className="group flex min-h-[50px] w-full items-center justify-between gap-3 rounded-[18px] py-2 pr-2.5 pl-[18px] text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <span>{q}</span>
                <span className="grid size-[30px] flex-none place-items-center rounded-[10px] bg-card transition-transform duration-200 group-data-[state=open]:rotate-45 motion-reduce:transition-none" aria-hidden="true"><PlusIcon className="size-4" /></span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content forceMount className="pr-14 pb-[18px] pl-[18px] text-[15px] leading-6 font-medium text-pretty text-muted-foreground">{a}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Part>
  )
}
