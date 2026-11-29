import { createRouter as createTanStackRouter } from "@tanstack/react-router"
import { NotFoundBody } from "@/components/site/not-found"
import { routeTree } from "./routeTree.gen"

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
  })

  return router
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
