// /stats/sites/: the websites and repositories that use vnlogos. Prerendered as an empty shell; the
// Worker serves it only after the /stats/ sign-in and fills it from /stats/sites/api (worker/usedby.js).
// Not in the sitemap, not indexed.
import { createFileRoute } from "@tanstack/react-router"
import { SitesPage } from "@/components/stats/sites"

export const Route = createFileRoute("/stats_/sites")({
  head: () => ({
    meta: [{ title: "Website dùng vnlogos · vnlogos" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: SitesPage,
})
