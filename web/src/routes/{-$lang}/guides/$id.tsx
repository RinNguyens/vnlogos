// /guides/<id>/ and /vi/guides/<id>/: one guide (content/guides.ts), drawn by components/guides/guide-page.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { GuidePage } from "@/components/guides/guide-page"
import { guideById } from "@/content/guides/list"
import { toLang } from "@/lib/i18n"

export const Route = createFileRoute("/{-$lang}/guides/$id")({
  loader: ({ params }) => {
    if (!guideById.has(params.id)) throw notFound()
    return null
  },
  // Loaded with the page: a head is in the script every page starts with, and this one needs the guides' whole text.
  head: async ({ params }) => {
    const g = guideById.get(params.id)
    return g ? (await import("@/components/guides/guide-page")).guideHead(toLang(params.lang), g) : {}
  },
  component: GuideRoute,
})

function GuideRoute() {
  const { id } = Route.useParams()
  return <GuidePage key={id} id={id} />
}
