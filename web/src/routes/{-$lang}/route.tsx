// Every public page: /<path> in English, /vi/<path> in Vietnamese (and /ko/, /ja/, /zh/, /fr/ for the
// pages in src/i18n/wide.json), inside the header and footer,
// with the sponsor rail in the right margin (or the launch offer floating on narrower screens).
import { Outlet, createFileRoute, notFound, useRouterState } from "@tanstack/react-router"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { OfferFloat, SponsorRail } from "@/components/site/sponsor-rail"
import { hasPage, stripLang, toLang } from "@/lib/i18n"
import { loadLangContent } from "@/lib/lang-content"

export const Route = createFileRoute("/{-$lang}")({
  beforeLoad: async ({ params, location }) => {
    const lang = toLang(params.lang)
    if (params.lang !== undefined && lang === "en") throw notFound()
    // A dictionary language has only the wide pages.
    if (!hasPage(lang, stripLang(location.pathname))) throw notFound()
    await loadLangContent(lang, location.pathname)
  },
  component: Layout,
})

function Layout() {
  // Studio is an app shell that fills the window under the header, so it has no footer.
  const path = useRouterState({ select: (s) => s.location.pathname })
  const studio = /^\/studio(\/|$)/.test(stripLang(path))
  // No rail where it would be in the way: Studio fills the window, the sponsor pages sell the
  // card themselves (or are paying for it), and the order page is a checkout and a receipt.
  const rail = !studio && !/^\/(sponsor|order)(\/|$)/.test(stripLang(path))
  return (
    <>
      <SiteHeader />
      <Outlet />
      {!studio && <SiteFooter />}
      {rail && <div className="contents print:hidden"><SponsorRail /><OfferFloat /></div>}
    </>
  )
}
