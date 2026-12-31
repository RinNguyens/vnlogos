// /guides/ and /vi/guides/: the list of guides (content/guides.ts).
import { createFileRoute } from "@tanstack/react-router"
import { GuideList } from "@/components/guides/guide-list"
import { tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/guides/")({
  head: ({ params }) => {
    const lang = toLang(params.lang), t = tFor(lang)
    return seo({
      lang, path: "guides/",
      title: t("Guides: logos, colours and addresses in Vietnam · vnlogos", "Bài viết về logo, màu sắc và địa chỉ ở Việt Nam · vnlogos"),
      description: t("Guides from the vnlogos library, with numbers and sources: bank logo colours, logos in dark mode, repeated ward names, and finding an official logo file.", "Bài viết từ thư viện vnlogos, có số liệu và nguồn: màu logo ngân hàng, logo trên nền tối, tên phường trùng nhau, cách tìm file logo chính thức."),
    })
  },
  component: GuideList,
})
