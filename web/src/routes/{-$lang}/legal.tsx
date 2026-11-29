// /legal/ and /vi/legal/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage, textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/legal")({
  head: textHead("legal"),
  component: () => <TextPage slug="legal" />,
})
