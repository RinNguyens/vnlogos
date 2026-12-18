// The browser's entry: TanStack Start's own, with the page's dictionary (and translated text) loaded
// first. Hydration doesn't run the layout route's beforeLoad again, and a Korean page must render in
// Korean the first time, as the prerender did, or React would find other text than the HTML's.
import { StrictMode, startTransition } from "react"
import { hydrateRoot } from "react-dom/client"
import { StartClient } from "@tanstack/react-start/client"
import { langOf } from "@/lib/i18n"
import { loadLangContent } from "@/lib/lang-content"

loadLangContent(langOf(location.pathname), location.pathname).finally(() => {
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <StartClient />
      </StrictMode>,
    )
  })
})
