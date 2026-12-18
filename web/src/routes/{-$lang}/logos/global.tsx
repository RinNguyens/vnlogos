// /logos/global/ and /vi/logos/global/: the brand catalogue, on its international tab: every brand
// with `global: true` in data/brands.json (Nike, BMW, OPPO…). It was /global/ until Dec 2026; the
// Worker sends that address here (worker/index.js, MOVED).
import { createFileRoute } from "@tanstack/react-router"
import { BRAND_TABS } from "@/components/logos/catalog"
import { LogosPage, logosHead } from "@/components/logos/page"
import { toLang } from "@/lib/i18n"

export const Route = createFileRoute("/{-$lang}/logos/global")({
  head: ({ params }) => logosHead(toLang(params.lang), "global", BRAND_TABS.global),
  component: () => <LogosPage tab="global" data={BRAND_TABS.global} />,
})
