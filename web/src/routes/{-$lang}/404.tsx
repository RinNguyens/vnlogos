// /404 and /<lang>/404 are prerendered to /404.html and /<lang>/404.html. For a missing path,
// Cloudflare serves the nearest one (/ja/x/ gets /ja/404.html), and src/router.tsx hydrates it as
// this route, not as the missing path, so React finds the same page the prerender wrote.
import { createFileRoute } from "@tanstack/react-router"
import { NOT_FOUND_META, NotFoundBody } from "@/components/site/not-found"
import { tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/404")({
  head: ({ params }) => {
    const lang = toLang(params.lang)
    const t = tFor(lang)
    const page = seo({ lang, path: "404.html", title: t("Page not found · vnlogos", "Không tìm thấy trang · vnlogos"), description: t("This page does not exist.", "Trang này không tồn tại."), noindex: true })
    return { ...page, meta: [...page.meta, { name: NOT_FOUND_META, content: lang }] }
  },
  component: NotFoundBody,
})
