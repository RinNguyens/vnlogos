// /contributing/ and /vi/contributing/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/contributing")({
  // Loaded with the page: a head is in the script every page starts with, and this one needs the page's whole text.
  head: async (ctx) => (await import("@/components/text/text-page")).textHead("contributing")(ctx),
  component: () => <TextPage slug="contributing" />,
})
