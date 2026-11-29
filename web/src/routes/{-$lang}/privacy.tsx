// /privacy/ and /vi/privacy/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage, textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/privacy")({
  head: textHead("privacy"),
  component: () => <TextPage slug="privacy" />,
})
