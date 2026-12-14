// /stats/orders/: the owner's orders and buyers. Prerendered as an empty shell; the Worker serves it only
// after the /stats/ sign-in and fills it from /stats/orders/api (worker/orders-admin.js). Not in the
// sitemap, not indexed.
import { createFileRoute } from "@tanstack/react-router"
import { OrdersPage } from "@/components/stats/orders"

export const Route = createFileRoute("/stats_/orders")({
  head: () => ({
    meta: [{ title: "Đơn hàng · vnlogos" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: OrdersPage,
})
