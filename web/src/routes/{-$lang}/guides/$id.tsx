// /guides/<id>/ and /vi/guides/<id>/: one guide (content/guides.ts), drawn by components/guides/guide-page.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { GuidePage, guideHead } from "@/components/guides/guide-page"
import { guideById } from "@/content/guides"
import { toLang } from "@/lib/i18n"

export const Route = createFileRoute("/{-$lang}/guides/$id")({
  loader: ({ params }) => {
    if (!guideById.has(params.id)) throw notFound()
    return null
  },
  head: ({ params }) => {
    const g = guideById.get(params.id)
    return g ? guideHead(toLang(params.lang), g) : {}
  },
  component: GuideRoute,
})

function GuideRoute() {
  const { id } = Route.useParams()
  return <GuidePage key={id} id={id} />
}
