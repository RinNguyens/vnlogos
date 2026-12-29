// /license/ and /vi/license/: the license as three choices and the full text (components/text/license-page.tsx).
// The words and the head come from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { LicensePage } from "@/components/text/license-page"

export const Route = createFileRoute("/{-$lang}/license")({
  // Loaded with the page: a head is in the script every page starts with, and this one needs the page's whole text.
  head: async (ctx) => (await import("@/components/text/text-page")).textHead("license")(ctx),
  component: LicensePage,
})
