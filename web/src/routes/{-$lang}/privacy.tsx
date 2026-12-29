// /privacy/ and /vi/privacy/: text from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { TextPage } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/privacy")({
  // Loaded with the page: a head is in the script every page starts with, and this one needs the page's whole text.
  head: async (ctx) => (await import("@/components/text/text-page")).textHead("privacy")(ctx),
  component: () => <TextPage slug="privacy" />,
})
