// The private stats page (/stats/, behind the Worker's sign-in). Everything is on the page at once:
// no tabs, no period to pick, no list cut short, always from launch day to now. The top part follows
// the site event by event, the rest is asked for again every minute (use-stats.ts). Days are UTC. A day
// a source has not counted yet is "chưa có số", never 0. Marks and colours: styles/stats.css.
import { useMemo, type ReactNode } from "react"
import { LogOutIcon, MoonIcon, SunIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { DrumMark } from "@/components/site/drum"
import { CARD, FOCUS, PAGE_X, SectionTop, TRAY } from "@/components/site/page-kit"
import { Geo } from "@/components/stats/geo"
import { GitHubTraffic } from "@/components/stats/github"
import { LiveNow } from "@/components/stats/live"
import { LiveStatus } from "@/components/stats/live-status"
import { cdnWindow, Logos } from "@/components/stats/logos"
import { clock, model, Readings, Totals } from "@/components/stats/numbers"
import { useStats } from "@/components/stats/use-stats"
import { setTheme, useTheme } from "@/lib/theme"
import { dayLabel, failed, forgetStats, LAUNCH, type Board } from "@/lib/stats"

const ROUND = cn("inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-muted px-3.5 text-sm font-semibold transition-colors hover:bg-accent [&_svg]:size-[17px]", FOCUS)

export function StatsDashboard() {
  const { data, live, error, liveError } = useStats()
  const theme = useTheme()
  const m = useMemo(() => data && model(data), [data])
  return (
    <div className="sv min-h-screen font-medium">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-xl">
        <div className={cn("mx-auto flex max-w-frame flex-wrap items-center gap-x-3 py-3", PAGE_X)}>
          <a href="/" className={cn("inline-flex min-h-11 items-center gap-2.5 rounded-full text-xl font-bold tracking-[-0.4px]", FOCUS)}><DrumMark size={36} />vnlogos</a>
          <nav aria-label="Trang thống kê khác" className="order-last flex w-full overflow-x-auto rounded-full bg-muted p-1 [scrollbar-width:none] md:order-none md:mx-auto md:w-auto">
            {[["/stats/", "Thống kê"], ["/stats/sites/", "Website dùng"], ["/stats/orders/", "Đơn hàng"], ["/stats/match/", "Khớp sao kê"]].map(([href, l], i) => (
              <a key={href} href={href} aria-current={i ? undefined : "page"} className={cn("inline-flex h-9 flex-1 flex-none items-center justify-center rounded-full px-3.5 text-sm font-semibold whitespace-nowrap max-md:grow", i ? "text-muted-foreground hover:text-foreground" : "bg-card", FOCUS)}>{l}</a>
            ))}
          </nav>
          <div className="ml-auto flex gap-1.5 max-md:mb-2 md:ml-0">
            <button type="button" className={ROUND} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>{theme === "dark" ? <SunIcon /> : <MoonIcon />}</button>
            <form method="post" action="/stats/logout" onSubmit={forgetStats}><button type="submit" className={ROUND} aria-label="Đăng xuất"><LogOutIcon /><span className="max-lg:hidden">Đăng xuất</span></button></form>
          </div>
        </div>
      </header>

      <main className={cn("mx-auto max-w-frame pb-20", PAGE_X)}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pt-8 sm:pt-10">
          <h1 className="text-[34px] leading-[1.08] font-bold tracking-[-1.4px] min-[861px]:text-[46px]">vnlogos đang được dùng thế nào</h1>
          <LiveStatus got={live?.got ?? 0} error={liveError || error} idle={data ? `Số lúc ${clock(data.generated)}, đang lấy số mới` : undefined} className="min-h-11 px-4.5 text-[14.5px]" />
        </div>
        {data?.sample && <p className="mt-4 text-sm text-muted-foreground">Đây là số bịa để xem giao diện khi chạy <code>wrangler dev</code>. Trên vnlogos.com trang hiện số thật.</p>}
        {!data && error && <p role="alert" className="mt-6 text-destructive">Không tải được số liệu: {error}. Trang tự thử lại sau vài giây.</p>}

        {data && live ? <LiveNow live={live} data={data} /> : <Blank className="mt-8 h-[620px]" />}
        {data && m ? (
          <>
            <SectionTop id="tong" title="Từ ngày ra mắt" lead={`Mọi số tính từ ${dayLabel(LAUNCH)}/${LAUNCH.slice(0, 4)} tới bây giờ. Mỗi ngày tính theo giờ UTC, tức từ 7 giờ sáng ở Việt Nam.`} />
            <Totals data={data} m={m} />
            <Readings data={data} m={m} />
            <SectionTop id="logo" title="Logo nào được dùng" lead="Đếm từ các file jsDelivr đã gửi đi. SVG, PNG và bản một màu của cùng một logo được cộng lại." />
            <Logos data={data} m={m} />
            <SectionTop id="nguoi-xem" title="Ai đang xem vnlogos.com" lead="Lượt xem trang theo nước, theo nguồn dẫn tới và theo trang, từ ngày ra mắt." />
            <Geo data={data} m={m} />
            <SectionTop id="github" title="Kho mã trên GitHub" lead="GitHub chỉ giữ 14 ngày lưu lượng. Lượt clone gồm cả CI và bot." />
            <GitHubTraffic data={data} />
            <Notes data={data} />
          </>
        ) : <Blank className="mt-20 h-[720px]" />}
      </main>
    </div>
  )
}

const Blank = ({ className }: { className: string }) => <div aria-hidden className={cn(TRAY, "animate-pulse", className)}><div className={cn(CARD, "h-full")} /></div>

function Notes({ data }: { data: Board }) {
  const { cdn, npm, pypi } = data
  const to = (x: unknown) => (x && !failed(x) && (x as { through?: string }).through ? `, hiện tới ${dayLabel((x as { through: string }).through)}` : "")
  const rows: [string, ReactNode][] = [
    ["Mỗi 5 giây", "Lượt xem, tải và copy trên vnlogos.com. Số chạy khi trang đang mở trước mặt; chuyển sang tab khác thì tạm nghỉ, quay lại là chạy tiếp."],
    ["Mỗi phút", "Khách truy cập (Cloudflare), nước, trang, nguồn truy cập, sao và fork trên GitHub."],
    ["Mỗi ngày một lần", `jsDelivr, npm và PyPI chỉ công bố số của một ngày sau khi ngày đó kết thúc. jsDelivr${to(cdn)}; npm${to(npm)}; PyPI${to(pypi)}.`],
    ["Cách đếm logo", `jsDelivr trả 100 file đầu của mỗi phiên bản. Số theo logo cộng sáu phiên bản được tải nhiều nhất${failed(cdn) ? "" : `, ${cdnWindow(cdn)}`}, nên nhỏ hơn tổng của cả gói.`],
  ]
  return (
    <dl className="mt-16 grid gap-x-8 gap-y-6 text-[13.5px] leading-[21px] sm:grid-cols-2 xl:grid-cols-4">
      {rows.map(([t, d]) => <div key={t}><dt className="font-bold">{t}</dt><dd className="mt-1 text-pretty text-muted-foreground">{d}</dd></div>)}
    </dl>
  )
}
