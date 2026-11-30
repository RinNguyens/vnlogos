// /sponsor/ and /vi/sponsor/: text from web/src/content/text-pages.ts, ways to give from content/sponsor.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage, textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/sponsor")({
  head: textHead("sponsor"),
  component: () => <TextPage slug="sponsor" />,
})
