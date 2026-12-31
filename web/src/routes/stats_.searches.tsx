// /stats/searches/: searches on the site that found no logo. Prerendered as an empty shell; the Worker
// serves it only after the /stats/ sign-in and fills it from /stats/searches/api (worker/searches.js).
// Not in the sitemap, not indexed.
import { createFileRoute } from "@tanstack/react-router"
import { SearchesPage } from "@/components/stats/searches"

export const Route = createFileRoute("/stats_/searches")({
  head: () => ({
    meta: [{ title: "Tìm không thấy · vnlogos" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: SearchesPage,
})
