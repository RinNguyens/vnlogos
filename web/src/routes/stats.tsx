// /stats/: the private stats page. Prerendered as an empty shell; the Worker serves it only
// behind Cloudflare Access and fills it from /stats/api. Not in the sitemap, not indexed.
import { createFileRoute } from "@tanstack/react-router"
import { StatsDashboard } from "@/components/stats/dashboard"

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [{ title: "Thống kê · vnlogos" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: StatsDashboard,
})
