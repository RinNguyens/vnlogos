// /logos/tech/ and /vi/logos/tech/: the logo catalogue, on its Công nghệ tab: programming languages,
// frameworks, cloud, AI and dev tools (data/tech.json). Each logo keeps its own page at /tech/<id>/.
// Only this route loads the list (components/logos/tech.ts).
import { createFileRoute } from "@tanstack/react-router"
import { LogosPage, logosHead } from "@/components/logos/page"
import { TECH_TAB } from "@/components/logos/tech"

export const Route = createFileRoute("/{-$lang}/logos/tech")({
  head: ({ params }) => logosHead(params.lang === "vi" ? "vi" : "en", "tech", TECH_TAB),
  component: () => <LogosPage tab="tech" data={TECH_TAB} />,
})
