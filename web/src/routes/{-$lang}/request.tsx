// Submit a logo, or ask for an icon: a form that checks the SVG in the browser and opens a pre-filled
// GitHub issue (.github/ISSUE_TEMPLATE/request.yml), then the open requests, most 👍 first.
import { createFileRoute } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { PAGE } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { Faq, SideSection } from "@/components/text/offer"
import { AllRequests, RequestBoard, RequestForm } from "@/components/text/request"
import { useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/request")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "request/",
      title: t("Submit or request a logo · vnlogos", "Gửi logo, yêu cầu icon Việt Nam · vnlogos"),
      description: t("Submit an official SVG logo to vnlogos, or ask for the Vietnamese brand, bank, dish or place icon your app is missing. The file is checked in your browser, and requests are public on GitHub.", "Gửi logo SVG chính thức cho vnlogos, hoặc yêu cầu logo thương hiệu, ngân hàng, icon món ăn, địa danh Việt Nam mà app của bạn còn thiếu. File được soát ngay trong trình duyệt, yêu cầu công khai trên GitHub."),
    })
  },
  component: Request,
})

const A = ({ to, children }: { to: string; children: ReactNode }) => <SiteLink to={to} className="text-foreground underline underline-offset-3">{children}</SiteLink>

function Request() {
  const t = useT()
  const faq: [string, ReactNode][] = t([
    ["Is it free?", <>Yes. Asking costs nothing and so do the files. Drawn icons are MIT; bank and brand logos stay trademarks of their owners, so use them to identify the brand. <A to="legal/#trademarks">Read the trademark notes</A>.</>],
    ["How long does it take?", "A logo with an official file usually goes out in the next release. A new drawing takes longer. Requests with the most 👍 are made first."],
    ["Can I add my own startup's logo?", "Yes. Drop its SVG, tick “It's my own startup's logo”, then tick the box on GitHub that says you represent the brand."],
    ["I don't have a GitHub account.", <>Requests live on GitHub so anyone can follow them and vote, and a free account takes a minute. If you already have the file, you can also send it as a pull request: see the <A to="contributing/">contributing guide</A>.</>],
    ["What can't be requested?", "A redrawn or fan-made version of a brand's logo, or a logo with no official source. A new drawing of a place, a dish or an object is fine."],
  ], [
    ["Có mất phí không?", <>Không. Gửi yêu cầu và dùng file đều miễn phí. Hình vẽ theo MIT; logo ngân hàng và thương hiệu vẫn là nhãn hiệu của chủ sở hữu, nên hãy dùng để nhận diện thương hiệu. <A to="legal/#trademarks">Đọc ghi chú về nhãn hiệu</A>.</>],
    ["Bao lâu thì có?", "Logo có file chính thức thường có trong bản phát hành kế tiếp. Hình vẽ mới mất lâu hơn. Yêu cầu nhiều 👍 nhất được làm trước."],
    ["Tôi thêm logo startup của mình được không?", "Được. Thả file SVG, tích “Đây là logo startup của mình”, rồi đánh dấu ô xác nhận bạn đại diện cho thương hiệu trên GitHub."],
    ["Tôi chưa có tài khoản GitHub.", <>Yêu cầu nằm trên GitHub để ai cũng theo dõi và bình chọn được, và tạo tài khoản miễn phí chỉ mất một phút. Nếu đã có file, bạn cũng có thể gửi pull request: xem <A to="contributing/">hướng dẫn đóng góp</A>.</>],
    ["Những gì không nhận?", "Bản vẽ lại hay bản tự chế logo của một thương hiệu, hoặc logo không có nguồn chính thức. Hình vẽ mới về địa danh, món ăn hay đồ vật thì được."],
  ])
  return (
    <main id="main" className={PAGE}>
      <RequestForm />

      <SideSection id="open" title={t("Open requests", "Yêu cầu đang mở")} lead={<>
        <p>{t("Most 👍 first. Need one of these too? Add a 👍 to it on GitHub.", "Nhiều 👍 nhất ở trên. Bạn cũng cần? Thả 👍 cho nó trên GitHub.")}</p>
        <p className="mt-2"><AllRequests /></p>
      </>}>
        <RequestBoard />
      </SideSection>

      <SideSection id="faq" title={t("FAQ", "Hỏi đáp")}>
        <Faq items={faq} />
      </SideSection>
    </main>
  )
}
