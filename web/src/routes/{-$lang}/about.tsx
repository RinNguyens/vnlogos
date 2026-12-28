// /about/ and /vi/about/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage, textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/about")({
  head: textHead("about"),
  component: () => <TextPage slug="about" />,
})
