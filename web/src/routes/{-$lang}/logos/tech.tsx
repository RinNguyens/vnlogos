// /logos/tech/ and /vi/logos/tech/: the logo catalogue, on its Công nghệ tab: programming languages,
// frameworks, cloud, AI and dev tools (data/tech.json). Each logo keeps its own page at /tech/<id>/.
// Only this route loads the list (components/logos/tech.ts).
import { createFileRoute } from "@tanstack/react-router"
import { LogosPage, logosHead } from "@/components/logos/page"
import { TECH_TAB } from "@/components/logos/tech"
import { toLang } from "@/lib/i18n"

export const Route = createFileRoute("/{-$lang}/logos/tech")({
  // The head stays in the bundle every page loads, so it imports the list when it runs.
  head: async ({ params }) => logosHead(toLang(params.lang), "tech", (await import("@/components/logos/tech")).TECH_TAB),
  component: () => <LogosPage tab="tech" data={TECH_TAB} />,
})
