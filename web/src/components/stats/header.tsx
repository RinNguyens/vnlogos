// The bar over the private pages under /stats/: the brand, the pages, the theme and the way out.
import { LogOutIcon, MoonIcon, SunIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { DrumMark } from "@/components/site/drum"
import { FOCUS, PAGE_X } from "@/components/site/page-kit"
import { setTheme, useTheme } from "@/lib/theme"
import { forgetStats } from "@/lib/stats"

const ROUND = cn("inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-muted px-3.5 text-sm font-semibold transition-colors hover:bg-accent [&_svg]:size-[17px]", FOCUS)
const PAGES = [["/stats/", "Thống kê"], ["/stats/sites/", "Website dùng"], ["/stats/orders/", "Đơn hàng"], ["/stats/searches/", "Tìm không thấy"], ["/stats/match/", "Khớp sao kê"]] as const

export function StatsHeader({ at }: { at: (typeof PAGES)[number][0] }) {
  const theme = useTheme()
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-xl">
      <div className={cn("mx-auto flex max-w-frame flex-wrap items-center gap-x-3 py-3", PAGE_X)}>
        <a href="/" className={cn("inline-flex min-h-11 items-center gap-2.5 rounded-full text-xl font-bold tracking-[-0.4px]", FOCUS)}><DrumMark size={36} />vnlogos</a>
        <nav aria-label="Trang thống kê khác" className="order-last flex w-full overflow-x-auto rounded-full bg-muted p-1 [scrollbar-width:none] md:order-none md:mx-auto md:w-auto">
          {PAGES.map(([href, l]) => (
            <a key={href} href={href} aria-current={href === at ? "page" : undefined} className={cn("inline-flex h-9 flex-1 flex-none items-center justify-center rounded-full px-3.5 text-sm font-semibold whitespace-nowrap max-md:grow", href === at ? "bg-card" : "text-muted-foreground hover:text-foreground", FOCUS)}>{l}</a>
          ))}
        </nav>
        <div className="ml-auto flex gap-1.5 max-md:mb-2 md:ml-0">
          <button type="button" className={ROUND} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>{theme === "dark" ? <SunIcon /> : <MoonIcon />}</button>
          <form method="post" action="/stats/logout" onSubmit={forgetStats}><button type="submit" className={ROUND} aria-label="Đăng xuất"><LogOutIcon /><span className="max-lg:hidden">Đăng xuất</span></button></form>
        </div>
      </div>
    </header>
  )
}
