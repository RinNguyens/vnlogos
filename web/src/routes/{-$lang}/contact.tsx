// /contact/ and /vi/contact/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage, textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/contact")({
  head: textHead("contact"),
  component: () => <TextPage slug="contact" />,
})
