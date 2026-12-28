import { useEffect } from "react"
import { fixOldAnchor } from "@/lib/old-anchors"
import { HeadContent, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { NotFound } from "@/components/site/not-found"
import { Palette } from "@/components/site/palette"
import { count, pageItem } from "@/lib/actions"
import { THEME_SCRIPT } from "@/lib/theme"
import { LANG_TAG, langOf, tFor } from "@/lib/i18n"
import appCss from "../styles.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#000000" },
      { title: "vnlogos" },
    ],
    links: [
      // Google Search wants a square favicon at a multiple of 48px.
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/assets/favicon-96.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/assets/favicon-192.png" },
      { rel: "icon", type: "image/svg+xml", href: "/assets/favicon.svg" },
      { rel: "apple-touch-icon", href: "/assets/apple-touch-icon.png" },
      // Most logos load from the npm package on jsDelivr (lib/tech-file.ts).
      { rel: "preconnect", href: "https://cdn.jsdelivr.net" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=JetBrains+Mono:wght@400;500&family=Playwrite+VN:wght@400&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

/** A page view on every page, counted once per path (vnlogos.com only). */
function PageViews() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  useEffect(() => { count("view", pageItem(pathname)); fixOldAnchor() }, [pathname])
  return null
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const t = tFor(langOf(pathname))
  const lang = LANG_TAG[langOf(pathname)]
  return (
    <html lang={lang} style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* minkview: page views, visits and page-load speed, first party, nothing stored in the browser (see /privacy/) */}
        <script defer src="/mv/s.js" data-api="/mv/e" data-vitals="" />
        {/* AdSense: proves the site is ours without loading anything from Google; the ad script itself loads only after the visitor agrees (components/site/ad-consent.tsx) */}
        <meta name="google-adsense-account" content="ca-pub-2552944839642873" />
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <TooltipProvider delayDuration={300}>
          {children}
          <Palette />
          <Toaster position="bottom-center" containerAriaLabel={t("Notifications", "Thông báo")} />
          <PageViews />
        </TooltipProvider>
        <Scripts />
      </body>
    </html>
  )
}
