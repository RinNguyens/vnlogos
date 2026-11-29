// /contributing/ and /vi/contributing/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage, textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/contributing")({
  head: textHead("contributing"),
  component: () => <TextPage slug="contributing" />,
})
