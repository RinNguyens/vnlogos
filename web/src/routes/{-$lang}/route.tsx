// Every public page: /<path> in English, /vi/<path> in Vietnamese, inside the header and footer,
// with the sponsor rail in the right margin (or the launch offer floating on narrower screens).
import { Outlet, createFileRoute, notFound, useRouterState } from "@tanstack/react-router"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { OfferFloat, SponsorRail } from "@/components/site/sponsor-rail"

export const Route = createFileRoute("/{-$lang}")({
  beforeLoad: ({ params }) => {
    if (params.lang !== undefined && params.lang !== "vi") throw notFound()
  },
  component: Layout,
})

function Layout() {
  // Studio is an app shell that fills the window under the header, so it has no footer.
  const path = useRouterState({ select: (s) => s.location.pathname })
  const studio = /^(\/vi)?\/studio(\/|$)/.test(path)
  // No rail where it would be in the way: Studio fills the window, the sponsor pages sell the
  // card themselves (or are paying for it), and the order page is a checkout and a receipt.
  const rail = !studio && !/^(\/vi)?\/(sponsor|order)(\/|$)/.test(path)
  return (
    <>
      <SiteHeader />
      <Outlet />
      {!studio && <SiteFooter />}
      {rail && <div className="contents print:hidden"><SponsorRail /><OfferFloat /></div>}
    </>
  )
}
