// Every public page: /<path> in English, /vi/<path> in Vietnamese, inside the header and footer.
import { Outlet, createFileRoute, notFound, useRouterState } from "@tanstack/react-router"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"

export const Route = createFileRoute("/{-$lang}")({
  beforeLoad: ({ params }) => {
    if (params.lang !== undefined && params.lang !== "vi") throw notFound()
  },
  component: Layout,
})

function Layout() {
  // Studio is an app shell that fills the window under the header, so it has no footer.
  const studio = useRouterState({ select: (s) => /^(\/vi)?\/studio(\/|$)/.test(s.location.pathname) })
  return (
    <>
      <SiteHeader />
      <Outlet />
      {!studio && <SiteFooter />}
    </>
  )
}
