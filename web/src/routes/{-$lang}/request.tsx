// Request a logo or icon. For startups and people building apps: a form that opens a pre-filled
// GitHub issue (.github/ISSUE_TEMPLATE/request.yml), and the open requests, most 👍 first.
import { createFileRoute } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { PAGE, PageTop } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { Faq, Section, SideSection, Steps } from "@/components/text/offer"
import { RequestBoard, RequestForm } from "@/components/text/request"
import { useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/request")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "request/",
      title: t("Request a Vietnamese logo or icon · vnlogos", "Yêu cầu logo, icon Việt Nam · vnlogos"),
      description: t("Missing a Vietnamese brand, bank, dish or place icon for your app? Ask for it. Requests are public on GitHub, and the most-voted are made first.", "Thiếu logo thương hiệu, ngân hàng, món ăn hay icon địa danh Việt Nam cho app của bạn? Gửi yêu cầu. Yêu cầu được đăng công khai trên GitHub, cái nào nhiều bình chọn nhất được làm trước."),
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
    ["Can I add my own startup's logo?", "Yes. Pick “My startup's logo”, link the official file (an SVG, or a square PNG of at least 512 px), and tick the box on GitHub that says you represent the brand."],
    ["I don't have a GitHub account.", <>Requests live on GitHub so anyone can follow them and vote, and a free account takes a minute. If you already have the file, you can also send it as a pull request: see the <A to="contributing/">contributing guide</A>.</>],
    ["What can't be requested?", "A redrawn or fan-made version of a brand's logo, or a logo with no official source. A new drawing of a place, a dish or an object is fine."],
  ], [
    ["Có mất phí không?", <>Không. Gửi yêu cầu và dùng file đều miễn phí. Hình vẽ theo MIT; logo ngân hàng và thương hiệu vẫn là nhãn hiệu của chủ sở hữu, nên hãy dùng để nhận diện thương hiệu. <A to="legal/#trademarks">Đọc ghi chú về nhãn hiệu</A>.</>],
    ["Bao lâu thì có?", "Logo có file chính thức thường có trong bản phát hành kế tiếp. Hình vẽ mới mất lâu hơn. Yêu cầu nhiều 👍 nhất được làm trước."],
    ["Tôi thêm logo startup của mình được không?", "Được. Chọn “Logo startup của tôi”, gửi link file chính thức (SVG, hoặc PNG vuông tối thiểu 512 px), và đánh dấu ô xác nhận bạn đại diện cho thương hiệu trên GitHub."],
    ["Tôi chưa có tài khoản GitHub.", <>Yêu cầu nằm trên GitHub để ai cũng theo dõi và bình chọn được, và tạo tài khoản miễn phí chỉ mất một phút. Nếu đã có file, bạn cũng có thể gửi pull request: xem <A to="contributing/">hướng dẫn đóng góp</A>.</>],
    ["Những gì không nhận?", "Bản vẽ lại hay bản tự chế logo của một thương hiệu, hoặc logo không có nguồn chính thức. Hình vẽ mới về địa danh, món ăn hay đồ vật thì được."],
  ])
  const steps: [string, ReactNode][] = t([
    ["Ask", "Fill in the form. It opens a GitHub issue with everything filled in, ready to post."],
    ["Vote", "Others who need the same logo add a 👍. The list on this page is sorted by them."],
    ["Ship", <>It goes out in the next npm release with colours and aliases, and the issue is closed with its id, so <code>npx vnlogos add &lt;id&gt;</code> works.</>],
  ], [
    ["Yêu cầu", "Điền form. Nó mở một issue GitHub đã điền sẵn, chỉ việc đăng."],
    ["Bình chọn", "Ai cần cùng logo thì thả 👍. Danh sách trên trang này xếp theo số 👍."],
    ["Phát hành", <>Logo có trong bản npm kế tiếp, kèm màu và bí danh, và issue được đóng kèm id, để <code>npx vnlogos add &lt;id&gt;</code> chạy được.</>],
  ])
  const code = "rounded-[9px] bg-muted px-2 py-0.5 font-mono text-[0.8em] tracking-normal"

  return (
    <main id="main" className={PAGE}>
      <PageTop
        id="h-rq" label={t("For startups and anyone building an app", "Cho startup và người đang làm app")}
        title={t("Ask for the logo your app is missing", "App còn thiếu logo nào? Cứ yêu cầu")}
        lead={t("Building a payment flow, a food delivery MVP or a weekend vibe-coded app, and can’t find the Vietnamese brand, bank, dish or place you need? Ask here. Every request is public on GitHub, and the ones with the most 👍 get made first.", "Đang làm luồng thanh toán, MVP giao đồ ăn hay app vibe code cuối tuần mà không tìm thấy thương hiệu, ngân hàng, món ăn hay địa danh Việt Nam bạn cần? Gửi yêu cầu ở đây. Mọi yêu cầu đều công khai trên GitHub, cái nào nhiều 👍 nhất được làm trước.")}
      />

      <section aria-label={t("Request form and open requests", "Form yêu cầu và các yêu cầu đang mở")}
        className="mt-9 grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <RequestForm />
        <RequestBoard />
      </section>

      <Section id="how" label={t("How it works", "Cách hoạt động")}
        title={t(<>From request to <code className={code}>npx vnlogos add</code></>, <>Từ yêu cầu tới <code className={code}>npx vnlogos add</code></>)}>
        <Steps items={steps} className="md:grid-cols-3" />
      </Section>

      <SideSection id="faq" title={t("FAQ", "Hỏi đáp")}>
        <Faq items={faq} />
      </SideSection>
    </main>
  )
}
