// The frame of every Studio page. On a wide screen it is an app shell: the site header, the left
// rail with all the components and (on the catalogue) the right rail stay put, and only the page
// between them scrolls. On a narrow screen it is an ordinary page.
import { useEffect, useRef } from "react"
import { Outlet, createFileRoute, useRouterState } from "@tanstack/react-router"
import { StudioRail, StudioSidebar, StudioStrip } from "@/components/studio/bits"
import { stripLang } from "@/lib/i18n"

// Studio is hidden: no link in the site header, and search engines are told to stay out.
export const Route = createFileRoute("/{-$lang}/studio")({
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }),
  component: StudioLayout,
})

function StudioLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const page = useRef<HTMLDivElement>(null)
  // The router restores the window's scroll; this pane is not the window, so a new page starts at its top.
  useEffect(() => { page.current?.scrollTo(0, 0) }, [pathname])
  const catalogue = /^\/studio\/?$/.test(stripLang(pathname))
  return (
    <div className="mx-auto flex w-full max-w-[1680px] lg:h-[calc(100dvh-3.75rem-1px)] lg:overflow-hidden">
      <StudioSidebar />
      <div ref={page} className="min-w-0 flex-1 lg:overflow-y-auto lg:overscroll-contain">
        <StudioStrip />
        <Outlet />
      </div>
      {catalogue && <StudioRail />}
    </div>
  )
}
