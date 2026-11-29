// Every public page: /<path> in English, /vi/<path> in Vietnamese, inside the header and footer.
import { Outlet, createFileRoute, notFound } from "@tanstack/react-router"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"

export const Route = createFileRoute("/{-$lang}")({
  beforeLoad: ({ params }) => {
    if (params.lang !== undefined && params.lang !== "vi") throw notFound()
  },
  component: Layout,
})

function Layout() {
  return (
    <>
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </>
  )
}
