// /flags/ and /vi/flags/, /ko/flags/…: the library on its Country flags tab, every flag by continent
// (data/flags.json). Each has its own page at /flags/<code>/. Only this route loads the list
// (components/logos/flags.ts).
import { createFileRoute } from "@tanstack/react-router"
import { FLAGS_TAB } from "@/components/logos/flags"
import { LogosPage, logosHead } from "@/components/logos/page"
import { toLang } from "@/lib/i18n"

export const Route = createFileRoute("/{-$lang}/flags/")({
  // The head stays in the bundle every page loads, so it imports the list when it runs.
  head: async ({ params }) => logosHead(toLang(params.lang), "flags", (await import("@/components/logos/flags")).FLAGS_TAB),
  component: () => <LogosPage tab="flags" data={FLAGS_TAB} />,
})
