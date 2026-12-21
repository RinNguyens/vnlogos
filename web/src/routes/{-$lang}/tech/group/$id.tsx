// /tech/group/<id>/: a tech company's ecosystem (data/groups.json, "tech": true: Google, Microsoft…),
// its products and the companies it bought, drawn by components/group/group-page like a Vietnamese
// group's /group/<id>/. Under tech/, so English and Vietnamese only, like the tech logos it links to.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { GroupPage, groupHead } from "@/components/group/group-page"
import { groupById } from "@/lib/data"
import { toLang } from "@/lib/i18n"

export const Route = createFileRoute("/{-$lang}/tech/group/$id")({
  loader: ({ params }) => {
    const g = groupById.get(params.id)
    if (!g?.tech) throw notFound()
    return null
  },
  head: ({ params }) => {
    const g = groupById.get(params.id)
    return g?.tech ? groupHead(toLang(params.lang), g) : {}
  },
  component: TechGroupRoute,
})

function TechGroupRoute() {
  const { id } = Route.useParams()
  return <GroupPage key={id} g={groupById.get(id)!} />
}
