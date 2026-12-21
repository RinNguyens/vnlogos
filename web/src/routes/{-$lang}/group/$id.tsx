// /group/<id>/: a Vietnamese group's ecosystem (data/groups.json), drawn by components/group/group-page.
// A tech company's group (Google, Microsoft…) is at /tech/group/<id>/ instead.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { GroupPage, groupHead } from "@/components/group/group-page"
import { groupById } from "@/lib/data"
import { toLang } from "@/lib/i18n"

export const Route = createFileRoute("/{-$lang}/group/$id")({
  loader: ({ params }) => {
    const g = groupById.get(params.id)
    if (!g || g.tech) throw notFound()
    return null
  },
  head: ({ params }) => {
    const g = groupById.get(params.id)
    return g && !g.tech ? groupHead(toLang(params.lang), g) : {}
  },
  component: GroupRoute,
})

function GroupRoute() {
  const { id } = Route.useParams()
  return <GroupPage key={id} g={groupById.get(id)!} />
}
