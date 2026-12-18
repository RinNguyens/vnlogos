// /logos/ and /vi/logos/: the logo catalogue, on its Vietnamese tab (brands and banks).
// The other tabs are /logos/global/ (international brands) and /logos/tech/ (components/logos/).
import { createFileRoute } from "@tanstack/react-router"
import { BRAND_TABS } from "@/components/logos/catalog"
import { LogosPage, logosHead } from "@/components/logos/page"

export const Route = createFileRoute("/{-$lang}/logos/")({
  head: ({ params }) => logosHead(params.lang === "vi" ? "vi" : "en", "vn", BRAND_TABS.vn),
  component: () => <LogosPage tab="vn" data={BRAND_TABS.vn} />,
})
