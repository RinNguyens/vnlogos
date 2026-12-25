// The top bar: brand, the sections in a tray (the open one is the white pill), search, language,
// Sponsor, the GitHub star count in ink, cart, theme and account.
import { useEffect, useState, type ReactNode } from "react"
import { useRouterState } from "@tanstack/react-router"
import { MenuIcon, SearchIcon, StarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { DrumMark } from "@/components/site/drum"
import { SiteLink } from "@/components/site/site-link"
import { TienDongIcon } from "@/components/site/tien-dong-icon"
import { REPO, site, starText } from "@/lib/data"
import { LANG_NAME, LANG_TAG, LOCALE, stripLang, useLang, useT } from "@/lib/i18n"
import { LangMenu, useLangLinks } from "@/components/site/lang-menu"
import { LangFlag } from "@/components/site/lang-flag"
import { CartLink } from "@/components/site/heritage-cart"
import { AccountButton } from "@/components/site/account"
import { openPalette } from "@/components/site/palette"
import { cn } from "@/lib/utils"

export const GitHubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
)

/** Stars from the build, brought up to date in the browser at most once per session. */
function useStars() {
  const [stars, setStars] = useState<number | null>(site.stars)
  useEffect(() => {
    try {
      const cached = sessionStorage.getItem("vn-stars")
      if (cached !== null && !isNaN(+cached)) return setStars(+cached)
    } catch { /* none */ }
    fetch("https://api.github.com/repos/RinNguyens/vnlogos", { headers: { accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (typeof j?.stargazers_count !== "number") return
        setStars(j.stargazers_count)
        try { sessionStorage.setItem("vn-stars", String(j.stargazers_count)) } catch { /* none */ }
      })
      .catch(() => {})
  }, [])
  return stars
}

export type Section = "logos" | "groups" | "icons" | "heritage" | "payments" | "skills" | "docs" | "request" | "sponsor" | ""

export function SiteHeader() {
  const t = useT()
  const lang = useLang()
  const stars = useStars()
  // The full count for screen readers ("1,234 stars"), where the button shows "1.2k".
  const starCount = stars === null ? "" : `${stars.toLocaleString(LOCALE[lang])} ${t(stars === 1 ? "star" : "stars", "sao")}`
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const langLinks = useLangLinks()
  const rest = stripLang(pathname)
  const active: Section = rest.startsWith("/groups/") || rest.startsWith("/group/") || rest.startsWith("/tech/group/") ? "groups" : rest.startsWith("/logos/") || rest.startsWith("/logo/") || rest.startsWith("/tech/") || rest.startsWith("/category/") ? "logos" : rest.startsWith("/icons/") ? "icons" : rest.startsWith("/heritage/") ? "heritage" : (rest.startsWith("/payments/") || rest.startsWith("/qr/") || rest.startsWith("/lucky-money/")) ? "payments" : rest.startsWith("/skills/") ? "skills" : rest.startsWith("/docs/") ? "docs" : rest.startsWith("/request/") ? "request" : rest.startsWith("/sponsor/") ? "sponsor" : ""
  const nav: [Section, string, ReactNode][] = [
    ["logos", "logos/", t("Logos", "Logo")],
    ["groups", "groups/", t("Ecosystems", "Hệ sinh thái")],
    ["icons", "icons/", t("Icons", "Icon")],
    ["heritage", "heritage/", t("Heritage", "Di sản")],
    ["payments", "payments/", t("Payments", "Thanh toán")],
    ["skills", "skills/", t("Skills", "Skills")],
    ["docs", "docs/", t("Docs", "Tài liệu")],
    ["request", "request/", t("Request", "Yêu cầu")],
  ]
  const sponsorLabel = <span key="sp" className="inline-flex items-center gap-1.5"><TienDongIcon className="size-3.5 text-gold" aria-hidden="true" />{t("Sponsor", "Tài trợ")}</span>
  // Between lg and xl the bar has no room for the word in every language (French needs about 90px more),
  // so the button shows the coin alone there; the word stays for screen readers and as a tooltip.
  const sponsorButton = <span className="inline-flex items-center gap-1.5"><TienDongIcon className="size-3.5 text-gold" aria-hidden="true" /><span className="lg:max-xl:sr-only">{t("Sponsor", "Tài trợ")}</span></span>
  // In the bar the sections sit in a tray, and the open one is a white pill on it. The tray needs
  // about 1100px beside the buttons in the longest language (French); under that the menu button has them.
  // The bar is as wide as the page's own column (narrower on the home page and the docs), so it
  // opens out to its roomy form by its own width (a container query), not the window's.
  const link = (s: Section, to: string, label: ReactNode) => (
    <SiteLink key={s} to={to} aria-current={active === s ? "page" : undefined}
      className="inline-flex h-9 items-center rounded-full px-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground outline-none transition-[color,background-color,scale] duration-200 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] aria-[current=page]:bg-card aria-[current=page]:text-foreground @[1340px]:px-3 @[1340px]:text-sm">
      {label}
    </SiteLink>
  )
  const sheetLink = (s: Section, to: string, label: ReactNode) => (
    <SiteLink key={s} to={to} aria-current={active === s ? "page" : undefined}
      className="rounded-lg px-3 py-2 text-base whitespace-nowrap text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:text-foreground">
      {label}
    </SiteLink>
  )
  // The count rolls up to the next one on hover, as if your star were added; only the digits that change
  // move. When both have different lengths ("999" and "1k"), it stays still.
  const now = stars === null ? "" : starText(stars), then = stars === null ? "" : starText(stars + 1)

  return (
    <header className="sticky top-0 z-50 print:hidden bg-background/85 backdrop-blur-xl backdrop-saturate-150">
      <div className="@container mx-auto flex h-16 max-w-frame items-center gap-3 px-4 max-[359px]:px-3 sm:px-6 2xl:px-12">
        <SiteLink to="" className="inline-flex min-h-11 items-center gap-2 text-[17px] font-semibold tracking-tight" aria-label={t("vnlogos home", "Trang chủ vnlogos")}>
          <DrumMark size={28} /><span>vn<span className="font-medium text-muted-foreground">logos</span></span>
        </SiteLink>
        <nav aria-label={t("Main", "Chính")} className="hidden h-11 items-center rounded-full bg-muted p-1 min-[1100px]:flex">{nav.map(([s, to, l]) => link(s, to, l))}</nav>

        {/* Under 360px the cart and the round icons fill the row, and between lg and xl the sections do: a
            little less padding and gap there. */}
        <div className="ml-auto flex items-center gap-2 max-[359px]:gap-1.5 lg:max-xl:gap-1.5">
          {/* Opens the same search as ⌘K; the key hint shows where there is room. */}
          <button type="button" onClick={() => openPalette()} aria-label={t("Search logos", "Tìm logo")} title={t("Search logos (⌘K)", "Tìm logo (⌘K)")}
            className="relative inline-flex h-9 items-center gap-2 rounded-full bg-muted px-3 text-[13.5px] font-medium text-muted-foreground transition-colors outline-none after:absolute after:-inset-[5px] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 @[1340px]:min-w-40">
            <SearchIcon className="size-4" aria-hidden="true" />
            <span className="hidden @[1340px]:inline">{t("Search…", "Tìm kiếm…")}</span>
            <kbd className="ml-auto hidden h-6 items-center rounded-full bg-card px-2 font-mono text-[11px] text-foreground @[1340px]:inline-flex" aria-hidden="true">⌘K</kbd>
          </button>
          <LangMenu className="hidden sm:block" />
          <SiteLink to="sponsor/" aria-current={active === "sponsor" ? "page" : undefined}
            title={t("Sponsor", "Tài trợ")}
            className="hidden h-9 items-center rounded-full bg-muted px-3 text-[13.5px] font-medium whitespace-nowrap text-foreground transition-colors hover:bg-accent aria-[current=page]:bg-accent lg:inline-flex lg:max-xl:px-2.5">
            {sponsorButton}
          </SiteLink>
          <a href={REPO} aria-label={t("Star vnlogos on GitHub", "Gắn sao vnlogos trên GitHub") + (starCount && `, ${starCount}`)}
            className="group hidden h-9 items-center gap-1.5 rounded-full bg-primary px-3 text-primary-foreground transition-colors hover:bg-primary/85 lg:inline-flex">
            <GitHubIcon className="size-[17px]" />
            {stars !== null && (
              <>
                {/* A hollow star that fills with gold on hover, with a little overshoot; still under reduced motion. */}
                <StarIcon className="size-3.5 fill-transparent transition-[fill,color,scale] duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:scale-120 group-hover:fill-current motion-reduce:transition-none motion-reduce:group-hover:scale-100" aria-hidden="true" />
                <span className="inline-flex h-[13px] overflow-hidden font-mono text-[12.5px] leading-[13px] tabular-nums" aria-hidden="true">
                  {[...now].map((c, i) => (
                    <span key={i} className={cn("flex flex-col", now.length === then.length && c !== then[i] && "transition-transform duration-450 ease-[cubic-bezier(.3,1.3,.5,1)] group-hover:-translate-y-[13px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0")} style={{ transitionDelay: `${i * 40}ms` }}>
                      <span>{c}</span>{now.length === then.length && <span>{then[i]}</span>}
                    </span>
                  ))}
                </span>
              </>
            )}
          </a>
          <CartLink />
          <ThemeToggle />
          <AccountButton />
          <Sheet>
            {/* Drawn at 36px like the theme button; the after: box (5px past the 1px border) makes the tap target 44px. */}
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative size-9 after:absolute after:-inset-[5px] min-[1100px]:hidden" aria-label={t("Menu", "Menu")}><MenuIcon /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader><SheetTitle className="flex items-center gap-2"><DrumMark size={22} />vnlogos</SheetTitle></SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label={t("Main", "Chính")}>
                {[...nav, ["sponsor", "sponsor/", sponsorLabel] as [Section, string, ReactNode]].map(([s, to, l]) => sheetLink(s, to, l))}
                {langLinks.filter(([l]) => l !== lang).map(([l, to]) => (
                  <a key={l} href={to} hrefLang={LANG_TAG[l]} lang={LANG_TAG[l]} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-base text-muted-foreground hover:bg-accent hover:text-foreground"><LangFlag lang={l} />{LANG_NAME[l]}</a>
                ))}
                <a href={REPO} aria-label={"GitHub" + (starCount && `, ${starCount}`)} className="rounded-lg px-3 py-2 text-base text-muted-foreground hover:bg-accent hover:text-foreground">GitHub{stars !== null ? ` · ${starText(stars)} ★` : ""}</a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
