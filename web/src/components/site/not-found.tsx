// 404. Cloudflare (and GitHub Pages at the old address) serve /404.html for any missing path.
// NotFoundBody is the content alone (inside the page layout); NotFound adds the header and footer.
// As the old site: the message, Search / Home / Docs / Request, and six dish seals to start from.
import { SearchIcon } from "lucide-react"
import { FOCUS, PAGE, PILL, PILL_INK, PageTop, TRAY, CARD } from "@/components/site/page-kit"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { openPalette } from "@/components/site/palette"
import { SiteLink } from "@/components/site/site-link"
import { dishes } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** A <meta> in the 404 pages' <head>, with their language: tells src/router.tsx the document is a 404. */
export const NOT_FOUND_META = "vnlogos:404"

const pick = dishes.filter((_, i) => i % 6 === 0).slice(0, 6)

export function NotFoundBody() {
  const t = useT()
  return (
    <main id="main" className={cn(PAGE, "min-h-[62vh]")}>
      <PageTop
        label={t("404 · page not found", "404 · không tìm thấy trang")}
        title={t("This page took a wrong turn", "Trang này đi lạc rồi")}
        lead={t("The link may be old, or the logo may have a new id. Search the library, or start from one of these.", "Link có thể đã cũ, hoặc logo đã đổi id. Hãy tìm trong thư viện, hoặc bắt đầu từ một trong những hình dưới đây.")}
        actions={<>
          <button type="button" onClick={() => openPalette()} className={PILL_INK}><SearchIcon aria-hidden="true" />{t("Search logos", "Tìm logo")}</button>
          <SiteLink to="" className={PILL}>{t("Home", "Trang chủ")}</SiteLink>
          <SiteLink to="docs/" className={PILL}>{t("Docs", "Tài liệu")}</SiteLink>
          <SiteLink to="request/" className={PILL}>{t("Request a logo", "Yêu cầu logo")}</SiteLink>
        </>} />
      <div className={cn(TRAY, "mt-9 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6")}>
        {pick.map((d) => (
          <SiteLink key={d.id} to={`logo/${d.id}/`} title={d.name} className={cn(CARD, "grid place-items-center px-4 py-7 transition-colors hover:bg-card/60", FOCUS)}>
            <img src={`/logos/${d.logos.seal.file}`} alt={d.name} width={112} height={112} loading="lazy" decoding="async" className="lost-seal" />
          </SiteLink>
        ))}
      </div>
    </main>
  )
}

export function NotFound() {
  return (
    <>
      <SiteHeader />
      <NotFoundBody />
      <SiteFooter />
    </>
  )
}
