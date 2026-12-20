import { createRouter as createTanStackRouter } from "@tanstack/react-router"
import { NOT_FOUND_META, NotFoundBody } from "@/components/site/not-found"
import { routeTree } from "./routeTree.gen"

/**
 * In the browser, on a 404 page (Cloudflare's /404.html or /<lang>/404.html, served for a missing
 * path): the path the router reads as the 404 route the page was prerendered from, and back. React
 * then hydrates the same page the HTML holds, while the address bar keeps the missing path.
 */
function notFoundRewrite() {
  if (typeof document === "undefined") return undefined
  const lang = document.querySelector<HTMLMetaElement>(`meta[name="${NOT_FOUND_META}"]`)?.content
  if (lang === undefined) return undefined
  const missing = location.pathname
  const page = lang === "en" ? "/404" : `/${lang}/404`
  return {
    input: ({ url }: { url: URL }) => (url.pathname === missing ? Object.assign(url, { pathname: page }) : undefined),
    output: ({ url }: { url: URL }) => (url.pathname.replace(/\/$/, "") === page ? Object.assign(url, { pathname: missing }) : undefined),
  }
}

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    // Every page path ends with a slash, like the old static site (/logo/vcb/), so links keep working.
    trailingSlash: "always",
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    // Inside the page layout, so only the content: the layout already has the header and footer.
    defaultNotFoundComponent: NotFoundBody,
    rewrite: notFoundRewrite(),
  })

  return router
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
