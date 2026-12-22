// 404. Cloudflare (and GitHub Pages at the old address) serve /404.html for any missing path.
// NotFoundBody is the content alone (inside the page layout); NotFound adds the header and footer.
// As the old site: the message, Search / Home / Docs / Request, and six dish seals to start from.
import { SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { openPalette } from "@/components/site/palette"
import { SiteLink } from "@/components/site/site-link"
import { dishes } from "@/lib/data"
import { useT } from "@/lib/i18n"

/** A <meta> in the 404 pages' <head>, with their language: tells src/router.tsx the document is a 404. */
export const NOT_FOUND_META = "vnlogos:404"

const pick = dishes.filter((_, i) => i % 6 === 0).slice(0, 6)

export function NotFoundBody() {
  const t = useT()
  return (
    <main id="main" className="frame mx-auto grid min-h-[62vh] max-w-frame place-items-center border-x px-6 py-18 text-center">
      <div className="grid max-w-[620px] justify-items-center">
        <span className="eyebrow">{t("404 · page not found", "404 · không tìm thấy trang")}</span>
        <h1 className="mt-3 text-[clamp(32px,5vw,52px)] leading-[1.05] font-semibold tracking-tight text-balance">
          {t("This page took a wrong turn", "Trang này đi lạc rồi")}
        </h1>
        <p className="mt-4 text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
          {t("The link may be old, or the logo may have a new id. Search the library, or start from one of these.", "Link có thể đã cũ, hoặc logo đã đổi id. Hãy tìm trong thư viện, hoặc bắt đầu từ một trong những hình dưới đây.")}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button onClick={() => openPalette()}><SearchIcon />{t("Search logos", "Tìm logo")}</Button>
          <Button variant="outline" asChild><SiteLink to="">{t("Home", "Trang chủ")}</SiteLink></Button>
          <Button variant="outline" asChild><SiteLink to="docs/">{t("Docs", "Tài liệu")}</SiteLink></Button>
          <Button variant="outline" asChild><SiteLink to="request/">{t("Request a logo", "Yêu cầu logo")}</SiteLink></Button>
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-2.5">
          {pick.map((d) => (
            <SiteLink key={d.id} to={`logo/${d.id}/`} title={d.name} className="lost-seal rounded-full outline-offset-4">
              <img src={`/logos/${d.logos.seal.file}`} alt={d.name} width={84} height={84} loading="lazy" decoding="async" />
            </SiteLink>
          ))}
        </div>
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
