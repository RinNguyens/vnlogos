// Contribute (#contribute): how a logo gets in, and the FAQ.
import type { ReactNode } from "react"
import { ArrowRightIcon } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { DrumMark } from "@/components/site/drum"
import { SiteLink } from "@/components/site/site-link"
import { REPO } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { Sec } from "./section"

const C = ({ children }: { children: ReactNode }) => <code className="rounded-md border bg-muted px-1.25 py-px font-mono text-[0.86em] text-secondary-foreground">{children}</code>
const A = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} className="text-secondary-foreground underline underline-offset-3 hover:text-foreground">{children}</a>

function faq(vi: boolean): [string, ReactNode][] {
  return vi ? [
    ["Có được dùng các logo này trong app thương mại không?", <>Mã nguồn và dữ liệu theo MIT. Logo ngân hàng và thương hiệu vẫn là nhãn hiệu của chủ sở hữu: dùng chúng để chỉ đúng ngân hàng hay cửa hàng, như cạnh một thẻ hay một giao dịch, và theo hướng dẫn thương hiệu của chủ sở hữu. Hình món ăn vẽ riêng cho vnlogos và theo MIT cùng mã nguồn. <A href={`${REPO}/blob/main/TRADEMARKS.md`}>Đọc ghi chú về nhãn hiệu</A>.</>],
    ["Logo lấy từ đâu?", "Tile thương hiệu phần lớn là icon ứng dụng chính thức của thương hiệu trên App Store Việt Nam, hoặc bộ logo chính thức đặt trên nền vuông. Logo ngân hàng lấy từ website của từng ngân hàng hoặc Wikimedia Commons."],
    ["Tìm kiếm có cần gõ dấu không?", <>Không. Bộ tìm kiếm bỏ dấu và đ, nên <C>pho</C> ra Phở, <C>banh mi</C> ra Bánh mì Huỳnh Hoa, và một dòng sao kê viết hoa vẫn khớp đúng thương hiệu. Bạn cũng tìm được theo mã MCC, như <C>5812</C>.</>],
    ["Có chạy offline được không?", <>Được. File nằm sẵn trong gói npm, <C>vnlogos/inline</C> cho mọi logo dạng data URI, và <C>npx vnlogos add</C> ghi ảnh thẳng vào file component. Không có gì phải tải lúc chạy.</>],
    ["Tôi là chủ thương hiệu và muốn sửa hoặc gỡ logo.", <>Hãy mở một <A href={`${REPO}/issues/new?template=removal.yml`}>yêu cầu gỡ logo</A>. Yêu cầu từ chủ sở hữu được xử lý ngay trong bản phát hành kế tiếp.</>],
  ] : [
    ["Can I use these logos in a commercial app?", <>The code and data are MIT. The bank and brand logos stay trademarks of their owners: use them to identify the bank or shop, as next to a card or a transaction, and follow the owner's brand guidelines. The dish drawings were made for vnlogos and are MIT with the code. <A href={`${REPO}/blob/main/TRADEMARKS.md`}>Read the trademark notes</A>.</>],
    ["Where do the logos come from?", "Brand tiles are mostly the brand's own app icon from the Vietnamese App Store, or its official logo set on a square tile. Bank logos come from each bank's website or Wikimedia Commons."],
    ["Do I have to type the accents to search?", <>No. Search folds accents and đ, so <C>pho</C> finds Phở, <C>banh mi</C> finds Bánh mì Huỳnh Hoa, and a statement line in capitals still matches its brand. You can also search by MCC, like <C>5812</C>.</>],
    ["Does it work offline?", <>Yes. The files ship inside the npm package, <C>vnlogos/inline</C> gives every logo as a data URI, and <C>npx vnlogos add</C> writes the image into the component file itself. Nothing is fetched at runtime.</>],
    ["I own a brand and want it changed or removed.", <>Open a <A href={`${REPO}/issues/new?template=removal.yml`}>removal request</A>. Requests from the owner are handled in the next release.</>],
  ]
}

export function Contribute() {
  const t = useT()
  const vi = useLang() === "vi"
  const steps: [string, ReactNode][] = vi ? [
    ["Gửi yêu cầu", "Ghi tên ngân hàng, thương hiệu, món ăn hay icon bạn cần. Startup có thể gửi logo của chính mình."],
    ["Chỉ ra file chính thức", "Website của thương hiệu, icon ứng dụng hoặc bộ tài liệu báo chí. Không nhận logo vẽ lại hay tự chế."],
    ["Có trong bản phát hành kế tiếp", <>Kèm đủ màu, bí danh và mã MCC, và <C>npx vnlogos add</C> dùng được ngay.</>],
  ] : [
    ["Send a request", "Name the bank, brand, dish or icon you need. Startups can bring their own logo."],
    ["Point to an official file", "The brand's website, its app icon or its press kit. No redrawn or fan-made logos."],
    ["It ships in the next release", <>With colours, aliases and MCCs filled in, and <C>npx vnlogos add</C> picks it up.</>],
  ]
  return (
    <Sec id="contribute" aria-labelledby="help-title">
      <div className="grid gap-9 md:grid-cols-2 md:gap-12">
        <div className="min-w-0">
          <span className="eyebrow mb-3">{t("Contribute", "Đóng góp")}</span>
          <h2 id="help-title" className="mb-2 text-[clamp(26px,3.2vw,36px)] leading-[1.1] font-[650] tracking-[-0.035em] text-balance">{t("Missing a logo? Bring it in", "Thiếu logo? Thêm vào nhé")}</h2>
          <p className="max-w-[36em] text-muted-foreground">{t("The library grows one issue at a time. If you saw it on a shop sign, a menu or a statement and it is not here, it should be.", "Thư viện lớn dần theo từng issue. Bạn thấy nó trên biển hiệu, thực đơn hay sao kê mà ở đây chưa có, thì nó nên có.")}</p>
          <ol className="my-5.5 grid gap-2.5">
            {steps.map(([b, s], i) => (
              <li key={i} className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 gap-y-0.5">
                <span className="row-span-2 grid size-7.5 place-items-center rounded-full border border-gold font-mono text-[13px] text-gold" aria-hidden="true">{i + 1}</span>
                <b className="text-[14.5px] font-semibold">{b}</b>
                <span className="text-[13.5px] text-muted-foreground">{s}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="lg" className="h-10 px-3.5">
              <SiteLink to="request/"><DrumMark size={16} />{t("Request a logo or icon", "Yêu cầu logo, icon")}</SiteLink>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-10 px-3.5">
              <a href={`${REPO}/blob/main/CONTRIBUTING.md`}>{t("Contributing guide", "Hướng dẫn đóng góp")} <ArrowRightIcon data-icon="inline-end" /></a>
            </Button>
          </div>
        </div>
        <div className="min-w-0">
          <span className="eyebrow mb-3">{t("FAQ", "Hỏi đáp")}</span>
          <Accordion type="multiple" defaultValue={["faq-0"]} className="hm-faq overflow-hidden rounded-[14px] border bg-panel">
            {faq(vi).map(([q, a], i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-border">
                <AccordionTrigger className="rounded-none px-4.5 py-3.75 text-[14.5px] font-[550] hover:bg-accent/60 hover:no-underline **:data-[slot=accordion-trigger-icon]:text-gold">{q}</AccordionTrigger>
                <AccordionContent forceMount className="px-4.5 pb-4 text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Sec>
  )
}
