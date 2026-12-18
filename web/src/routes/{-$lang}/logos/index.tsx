// /logos/ and /vi/logos/: the brand catalogue, on its Vietnamese tab (brands and banks).
// The other tab, international brands, is /logos/global/ (components/logos/).
import { createFileRoute } from "@tanstack/react-router"
import { LogosPage, logosHead } from "@/components/logos/page"

export const Route = createFileRoute("/{-$lang}/logos/")({
  head: ({ params }) => logosHead(params.lang === "vi" ? "vi" : "en", "vn"),
  component: () => <LogosPage tab="vn" />,
})
