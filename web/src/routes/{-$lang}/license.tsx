// /license/ and /vi/license/: the license as three choices and the full text (components/text/license-page.tsx).
// The words and the head come from web/src/content/text-pages.ts.
import { createFileRoute } from "@tanstack/react-router"
import { LicensePage } from "@/components/text/license-page"
import { textHead } from "@/components/text/text-page"

export const Route = createFileRoute("/{-$lang}/license")({
  head: textHead("license"),
  component: LicensePage,
})
