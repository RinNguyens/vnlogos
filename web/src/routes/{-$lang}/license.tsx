// /license/ and /vi/license/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage, textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/license")({
  head: textHead("license"),
  component: () => <TextPage slug="license" />,
})
