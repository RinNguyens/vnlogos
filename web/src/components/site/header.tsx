// The top bar: brand, five sections in a tray (each with its icon, the open one a white pill), the
// support tray (the sponsor button in a foil ring, the GitHub star count in ink), then language,
// theme, cart, account and search.
// The other sections (icons, payments, skills, requests, sponsoring) are in the menu on a phone and
// in the footer.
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

export type Section = "logos" | "groups" | "icons" | "heritage" | "payments" | "skills" | "docs" | "guides" | "license" | "request" | "sponsor" | ""

// The sections' icons, drawn for this bar: a grid, an orbit, a drop of ink, an open book, a page.
const Glyph = ({ children, className }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn("size-4 flex-none", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
const GLYPH: Partial<Record<Section, ReactNode>> = {
  logos: <><rect x="4" y="4" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="2" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" /></>,
  groups: <><circle cx="12" cy="12" r="2.8" /><path d="M16.2 5.2a8 8 0 1 0 2.6 2.6" /><circle cx="17.7" cy="6.3" r="1.3" /></>,
  heritage: <path d="M12 4c3.5 4 5.5 6.5 5.5 9.5a5.5 5.5 0 0 1-11 0C6.5 10.500 8.5 8 12 4z" />,
  docs: <path d="M12 6.5C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13" />,
  license: <><rect x="5" y="4" width="14" height="16" rx="3" /><path d="M9 9h6M9 13h6M9 16.5h3" /></>,
}

export function SiteHeader() {
  const t = useT()
  const lang = useLang()
  const stars = useStars()
  // The full count for screen readers ("1,234 stars"), where the button shows "1.2k".
  const starCount = stars === null ? "" : `${stars.toLocaleString(LOCALE[lang])} ${t(stars === 1 ? "star" : "stars", "sao")}`
  const starLabel = t("Star vnlogos on GitHub", "Gắn sao vnlogos trên GitHub") + (starCount && `, ${starCount}`)
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const langLinks = useLangLinks()
  const rest = stripLang(pathname)
  const active: Section = rest.startsWith("/groups/") || rest.startsWith("/group/") || rest.startsWith("/tech/group/") ? "groups" : rest.startsWith("/logos/") || rest.startsWith("/logo/") || rest.startsWith("/tech/") || rest.startsWith("/flags/") || rest.startsWith("/category/") ? "logos" : rest.startsWith("/icons/") ? "icons" : rest.startsWith("/heritage/") ? "heritage" : (rest.startsWith("/payments/") || rest.startsWith("/qr/") || rest.startsWith("/lucky-money/")) ? "payments" : rest.startsWith("/skills/") ? "skills" : rest.startsWith("/docs/") ? "docs" : rest.startsWith("/guides/") ? "guides" : rest.startsWith("/license/") ? "license" : rest.startsWith("/request/") ? "request" : rest.startsWith("/sponsor/") ? "sponsor" : ""
  // The bar's five. The line icons are part of the library, so their pages light the library's pill.
  const nav: [Section, string, string][] = [
    ["logos", "logos/", t("Library", "Thư viện")],
    ["groups", "groups/", t("Ecosystems", "Hệ sinh thái")],
    ["heritage", "heritage/", t("Heritage", "Di sản")],
    ["docs", "docs/", t("Docs", "Tài liệu")],
    ["license", "license/", t("License", "Giấy phép")],
  ]
  const sponsorLabel = <span key="sp" className="inline-flex items-center gap-1.5"><TienDongIcon className="size-3.5 text-gold" aria-hidden="true" />{t("Sponsor", "Tài trợ")}</span>
  // The menu on a phone has every section.
  const all: [Section, string, ReactNode][] = [
    ...nav.slice(0, 2), ["icons", "icons/", t("Icons", "Icon")], nav[2],
    ["payments", "payments/", t("Payments", "Thanh toán")], ["skills", "skills/", t("Skills", "Skills")], nav[3], ["guides", "guides/", t("Guides", "Bài viết")],
    ["request", "request/", t("Request", "Yêu cầu")], nav[4], ["sponsor", "sponsor/", sponsorLabel],
  ]
  const on = (s: Section) => active === s || (s === "logos" && active === "icons")
  // French and Japanese write the sections longer: there the icons and the word "Sponsor" wait
  // for a wider bar. The bar is as wide as the page's own column (narrower on the home page and the
  // docs), so it opens out by its own width (a container query), not the window's.
  const long = lang === "fr" || lang === "ja"
  // The white pill springs in under the pointer and stays under the open section.
  const link = (s: Section, to: string, label: string) => (
    <SiteLink key={s} to={to} aria-current={on(s) ? "page" : undefined}
      className="group/nv relative isolate inline-flex h-9 items-center gap-[7px] rounded-full px-3 text-sm font-semibold whitespace-nowrap text-muted-foreground outline-none transition-[color,scale] duration-200 before:absolute before:inset-0 before:-z-10 before:scale-x-[.72] before:scale-y-[.8] before:rounded-full before:bg-card before:opacity-0 before:transition-[transform,opacity] before:duration-300 before:ease-[cubic-bezier(.34,1.56,.64,1)] hover:text-foreground hover:before:scale-100 hover:before:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] aria-[current=page]:text-foreground aria-[current=page]:before:scale-100 aria-[current=page]:before:opacity-100 motion-reduce:before:transition-none">
      <Glyph className={cn("hidden", long ? "@[1080px]:block" : "@[1000px]:block")}>{GLYPH[s]}</Glyph>
      {label}
    </SiteLink>
  )
  const sheetLink = (s: Section, to: string, label: ReactNode) => (
    <SiteLink key={s} to={to} aria-current={active === s ? "page" : undefined}
      className="rounded-lg px-3 py-2 text-base whitespace-nowrap text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:text-foreground">
      {label}
    </SiteLink>
  )
  // The way to the sponsor page, in the foil of the sponsors' cards (styles.css, .foil-ring). `word`
  // is the word's classes; without it the heart stands alone.
  const sponsor = (word?: string) => (
    <SiteLink to="sponsor/" aria-label={t("Sponsor vnlogos", "Tài trợ vnlogos")} title={t("Sponsor vnlogos", "Tài trợ vnlogos")} aria-current={active === "sponsor" ? "page" : undefined}
      className="foil-ring group/sp inline-flex h-9 flex-none rounded-full p-[2.5px] text-foreground outline-none transition-[scale] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97]">
      <span className="foil-in inline-flex h-full min-w-[31px] items-center justify-center gap-[7px] rounded-full bg-card px-[7.5px]">
        <svg viewBox="0 0 24 24" className="foil-heart size-4 flex-none text-[#e8477f]" aria-hidden="true"><path fill="currentColor" d="M12 20.5C5.5 16.2 3 12.7 3 9.2 3 6.3 5.2 4.2 7.8 4.2c1.7 0 3.3.9 4.2 2.5.9-1.6 2.5-2.5 4.2-2.5C18.8 4.2 21 6.3 21 9.2c0 3.5-2.5 7-9 11.3Z" /></svg>
        {word && <span className={cn("whitespace-nowrap", word)}>{t("Sponsor", "Tài trợ")}</span>}
      </span>
    </SiteLink>
  )
  // The count rolls up to the next one on hover, as if your star were added; only the digits that change
  // move. When both have different lengths ("999" and "1k"), it stays still.
  const now = stars === null ? "" : starText(stars), then = stars === null ? "" : starText(stars + 1)

  return (
    <header className="sticky top-0 z-50 print:hidden bg-background/85 backdrop-blur-xl backdrop-saturate-150">
      <div className="group/hd @container mx-auto flex h-[68px] max-w-frame items-center gap-3 px-4 max-[359px]:px-3 sm:px-6 2xl:px-12">
        <SiteLink to="" className="group/home inline-flex min-h-11 items-center gap-2.5 text-xl font-bold tracking-[-0.4px]" aria-label={t("vnlogos home", "Trang chủ vnlogos")}>
          <span className="inline-flex transition-transform duration-700 ease-[cubic-bezier(.3,.8,.3,1)] group-hover/home:rotate-[60deg] motion-reduce:transition-none"><DrumMark size={36} /></span><span>vnlogos</span>
        </SiteLink>

        {/* The sections and the support tray sit together in the middle of the bar. */}
        <div className="mx-auto hidden items-center gap-2 min-[1100px]:flex">
          <nav aria-label={t("Main", "Chính")} className="flex h-11 items-center rounded-full bg-muted px-1">{nav.map(([s, to, l]) => link(s, to, l))}</nav>
          <div className="flex h-11 items-center gap-1 rounded-full bg-muted p-1 text-sm font-semibold">
            {/* With a cart or an account in the bar, the word waits for a wider bar still. */}
            {sponsor(cn("hidden pr-[3px] @max-[1200px]:group-has-[.hd-x>*]/hd:hidden!", long ? "@[1240px]:inline" : "@[1080px]:inline"))}
            <a href={REPO} aria-label={starLabel}
              className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-primary pr-[13px] pl-[11px] text-primary-foreground outline-none transition-[background-color,scale] hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97]">
              {/* A hollow star that fills on hover, with a little overshoot; still under reduced motion. */}
              <StarIcon className="size-[15px] fill-transparent transition-[fill,color,scale] duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:scale-120 group-hover:fill-current motion-reduce:transition-none motion-reduce:group-hover:scale-100" aria-hidden="true" />
              {stars === null ? <GitHubIcon className="size-[17px]" /> : (
                <span className="inline-flex h-[15px] overflow-hidden text-sm leading-[15px] tabular-nums" aria-hidden="true">
                  {[...now].map((c, i) => (
                    <span key={i} className={cn("flex flex-col", now.length === then.length && c !== then[i] && "transition-transform duration-450 ease-[cubic-bezier(.3,1.3,.5,1)] group-hover:-translate-y-[15px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0")} style={{ transitionDelay: `${i * 40}ms` }}>
                      <span>{c}</span>{now.length === then.length && <span>{then[i]}</span>}
                    </span>
                  ))}
                </span>
              )}
            </a>
          </div>
        </div>

        {/* Under 360px the cart and the round icons fill the row: a little less gap there. */}
        <div className="ml-auto flex items-center gap-1.5 min-[1100px]:ml-0">
          {/* On a phone the tray is two round buttons; the star, then the heart, give way when the row is full. */}
          <div className="hidden h-11 items-center gap-1 rounded-full bg-muted p-1 @[328px]:flex @max-[440px]:group-has-[.hd-x>*]/hd:hidden min-[1100px]:hidden!">
            {sponsor()}
            <a href={REPO} aria-label={starLabel} className="hidden size-9 items-center justify-center rounded-full bg-primary text-primary-foreground outline-none transition-[background-color,scale] hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] @[380px]:inline-flex @max-[490px]:group-has-[.hd-x>*]/hd:hidden"><StarIcon className="size-[17px]" aria-hidden="true" /></a>
          </div>
          <LangMenu className="hidden sm:block" />
          <ThemeToggle />
          <span className="hd-x contents"><CartLink /><AccountButton /></span>
          {/* Opens the same search as ⌘K; the key hint shows where there is room. */}
          <button type="button" onClick={() => openPalette()} aria-label={t("Search logos", "Tìm logo")} title={t("Search logos (⌘K)", "Tìm logo (⌘K)")}
            className="group/fs relative inline-flex h-11 min-w-11 items-center justify-center gap-[9px] rounded-full bg-muted px-3 font-semibold text-muted-foreground outline-none transition-[background-color,color,scale] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[.97] sm:pr-1.5 sm:pl-4">
            <SearchIcon className="size-[17px]" aria-hidden="true" />
            <kbd className="hidden h-8 items-center rounded-full bg-card px-[11px] font-sans text-xs font-semibold text-foreground sm:inline-flex" aria-hidden="true">⌘K</kbd>
          </button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 rounded-2xl bg-muted hover:bg-accent min-[1100px]:hidden" aria-label={t("Menu", "Menu")}><MenuIcon /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader><SheetTitle className="flex items-center gap-2"><DrumMark size={22} />vnlogos</SheetTitle></SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label={t("Main", "Chính")}>
                {all.map(([s, to, l]) => sheetLink(s, to, l))}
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
