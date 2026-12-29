// The footer: the name, the trademark note and the link columns, and to close the page the bronze drum
// with logos riding round its rim (drum-rim.tsx; Muôn loài in dots on the Di sản pages).
// None on the logo catalogue, /logos/, nor on a logo or icon page (/logo/<id>/, /tech/<id>/, /icons/<id>/).
import { Suspense, lazy, useEffect, useRef, useState } from "react"
import { useRouterState } from "@tanstack/react-router"
import { BracesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DrumMark } from "@/components/site/drum"
import { GitHubIcon } from "@/components/site/header"
import { SiteLink } from "@/components/site/site-link"
import { COMMISSION } from "@/content/commission"
import { CLAIM } from "@/content/claim"
import { NPM, REPO, VERSION } from "@/lib/data"
import { useLang, useT, stripLang, LOCALE } from "@/lib/i18n"

const NpmIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M3 3h18v18H3zM6.5 6.5v11h5.25V9.75H14.5v7.75h3v-11z" /></svg>

const Rim = lazy(() => import("@/components/site/drum-rim"))

/** The drum and its logos, drawn once the footer is within a screen of the window. The name stands on it from the start. */
function DrumScene() {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: "800px" })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return (
    <div className="rim print:hidden" ref={ref} aria-hidden="true">
      {near && <Suspense><Rim /></Suspense>}
      <div className="rim-name"><span>vnlogos</span></div>
    </div>
  )
}

// The dots canvases are big drawing code, loaded once the footer is on the page (not in the main bundle).
// A footer gone before its code arrives never starts; one that started is stopped on unmount.
function lazyStart(el: HTMLElement | null, load: (el: HTMLElement) => Promise<() => void>) {
  if (!el) return undefined
  let stop: (() => void) | undefined, gone = false
  load(el).then((f) => (gone ? f() : (stop = f))).catch(() => {})
  return () => { gone = true; stop?.() }
}

// Muôn loài in the order the drawing places them, forest to sea (SPECS in muon-loai.ts).
// i18n
const ANIMAL_NAMES: Record<string, [string, string]> = {
  voi: ["Asian elephant", "Voi châu Á"], trau: ["Swamp buffalo", "Trâu ta"], ho: ["Indochinese tiger", "Hổ Đông Dương"], ran: ["King cobra", "Rắn hổ mang chúa"],
  "co-trang": ["Little egret", "Cò trắng"], khi: ["Red-shanked douc", "Voọc chà vá chân nâu"], chim: ["Red-whiskered bulbul", "Chào mào"], seu: ["Sarus crane", "Sếu đầu đỏ"],
  en: ["Barn swallow", "Chim én"], "ca-voi": ["Bryde's whale", "Cá voi Bryde"], "ca-heo": ["Bottlenose dolphin", "Cá heo mũi chai"], "ca-map": ["Blacktip reef shark", "Cá mập vây đen"],
  "ca-duoi": ["Reef manta ray", "Cá đuối manta"], vich: ["Green sea turtle", "Vích"], "ca-ngu": ["Yellowfin tuna", "Cá ngừ vây vàng"], "muc-ong": ["Squid", "Mực ống"],
  "ca-chep": ["Carp", "Cá chép"], "bach-tuoc": ["Octopus", "Bạch tuộc"], sua: ["Jellyfish", "Sứa"], "ca-ngua": ["Seahorse", "Cá ngựa"],
  cua: ["Mud crab", "Cua bùn"], "tom-su": ["Tiger prawn", "Tôm sú"],
}
const ANIMALS = Object.keys(ANIMAL_NAMES)

// The dots, named by their content (scripts/art-muon-loai.mjs prints the name to put here).
const DOTS = "/art/muon-loai/dan-56b7a0c6.svg"

// On the Di sản pages the footer shows Muôn loài instead: twenty-two stippled animals, forest to sea and sky.
export function MuonLoai() {
  const t = useT()
  const lang = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)
  useEffect(() => lazyStart(ref.current, (el) => import("@/components/site/muon-loai").then((m) => m.startMuonLoai(el, DOTS, setCount))), [])
  const names = ANIMALS.map((id) => t(ANIMAL_NAMES[id][0], ANIMAL_NAMES[id][1]))
  const n = <b>{count ? count.toLocaleString(LOCALE[lang]) : t("thousands of", "hàng chục nghìn")}</b>
  return (
    <div className="nb" ref={ref}>
      <canvas role="img" aria-label={t(`Animals of Vietnam drawn in dots, from forest to sea: ${names.join(", ")}.`, `Muôn loài Việt Nam vẽ bằng chấm, từ rừng ra biển: ${names.join(", ")}.`)} />
      <div aria-hidden="true" className="nb-name">vnlogos</div>
      <div className="nb-tags" aria-hidden="true">{ANIMALS.map((id, i) => <span key={id} data-tag={id}>{names[i]}</span>)}</div>
      <div className="nb-note pointer-events-none absolute top-2 max-w-[230px] sm:top-5 sm:max-w-[300px]">
        <span className="mb-1 block text-[13.5px] leading-5 font-semibold text-foreground">{t("Animals of Vietnam", "Muôn loài")}</span>
        <p className="text-xs text-muted-foreground sm:text-[13px] [&_b]:font-semibold [&_b]:text-secondary-foreground [&_b]:tabular-nums">
          {t(<>Twenty-two animals from forest to sea and sky, drawn in {n} dots. Drag to look around.</>, <>Hai mươi hai loài từ rừng ra biển, lên trời, vẽ bằng {n} chấm. Kéo để xoay xem.</>)}
        </p>
      </div>
    </div>
  )
}

export function SiteFooter() {
  const t = useT()
  const heritage = useRouterState({ select: (s) => /\/heritage(\/|$)/.test(s.location.pathname) })
  // The catalogue, the flags and the logo and icon pages end on their own note: no scene, no columns. Group pages
  // (/tech/category/…, /icons/province/…) and the icon index keep them.
  const catalogue = useRouterState({ select: (s) => /^\/(?:logos(?:\/|$)|flags(?:\/|$)|logo\/[^/]+|tech\/(?!category\/)[^/]+|icons\/(?!province\/)[^/]+)/.test(stripLang(s.location.pathname)) })
  const cols: [string, [string, string][]][] = [
    [t("Library", "Thư viện"), [["#logos", t("All logos", "Mọi logo")], ["logos/", t("Vietnamese brands", "Thương hiệu Việt")], ["logos/global/", t("Global brands", "Thương hiệu quốc tế")], ["groups/", t("Ecosystems", "Hệ sinh thái")], ["category/dishes/", t("Dishes", "Món ăn")], ["icons/", t("Line icons", "Line icon")], ["logos/tech/", t("Tech logos", "Logo công nghệ")], ["flags/", t("Country flags", "Quốc kỳ")], ["heritage/", t("Heritage packs", "Bộ Di sản")], ["payments/", t("Payment strip maker", "Tạo dải thanh toán")], ["qr/", t("Shop QR stand maker", "Tạo bảng QR cho quán")], ["lucky-money/", t("Lì xì QR card", "Thiệp lì xì QR")], ["check/", t("Logo file check", "Kiểm tra file logo")], ["backdrop/", t("Logo on a background", "Đặt logo lên nền")], ["#shared", t("What people say", "Người dùng nói gì")], ["open/", t("Open numbers", "Số liệu mở")]]],
    [t("Developers", "Lập trình"), [["docs/", t("Docs", "Tài liệu")], ["docs/#cli", "CLI"], ["docs/#components", t("React components", "Component React")], [NPM, t("npm package", "Gói npm")], ["docs/#shadcn", "shadcn registry"], ["skills/", t("Agent Skills", "Agent Skills")], ["guides/", t("Guides", "Bài viết")], ["vietnam/", t("Building for Vietnam", "Làm cho người Việt")], ["docs/#cdn", t("CDN and JSON", "CDN và JSON")], ["changes/", t("Logo changes", "Logo đã đổi")]]],
    [t("Project", "Dự án"), [["about/", t("About vnlogos", "Giới thiệu vnlogos")], ["contact/", t("Contact", "Liên hệ")], [REPO, "GitHub"], ["request/", t("Request a logo or icon", "Yêu cầu logo, icon")], ...(COMMISSION.open ? [["commission/", t("Commission a drawing", "Đặt vẽ riêng")] as [string, string]] : []), ...(CLAIM.open ? [["claim/", t("Claim your brand's page", "Nhận trang chính chủ")] as [string, string]] : []), ["contributing/", t("Contributing", "Đóng góp")], ["sponsor/", t("Support vnlogos", "Ủng hộ vnlogos")], [`${REPO}/issues/new`, t("Report a problem", "Báo lỗi")]]],
    [t("Legal", "Pháp lý"), [["legal/", t("Legal notice", "Thông tin pháp lý")], ["legal/#trademarks", t("Trademarks", "Nhãn hiệu")], ["license/", t("MIT license", "Giấy phép MIT")], ["privacy/", t("Privacy", "Quyền riêng tư")], ["legal/#removal", t("Request removal", "Yêu cầu gỡ logo")]]],
  ]
  const a = (to: string, label: string) => {
    const cls = "ft-link inline-block py-1 text-sm leading-5 font-medium text-muted-foreground transition-colors hover:text-foreground pointer-coarse:py-[7px]"
    return <li key={to}>{/^https?:/.test(to) ? <a href={to} className={cls}><span>{label}</span></a> : <SiteLink to={to} className={cls}><span>{label}</span></SiteLink>}</li>
  }
  if (catalogue) return null
  return (
    <>
      <footer className="mx-auto mt-10 max-w-frame print:hidden min-[1220px]:mt-0">
        <div className="px-4 pt-14 max-[359px]:px-3 sm:px-6 2xl:px-12">
          <div className="grid gap-x-12 gap-y-10 xl:grid-cols-[256px_minmax(0,1fr)]">
          <div className="text-[13px] leading-5 text-muted-foreground max-xl:max-w-[640px] [&_p_a]:underline [&_p_a]:underline-offset-2 hover:[&_p_a]:text-foreground">
            <SiteLink to="" className="inline-flex items-center gap-2.5 text-xl font-bold tracking-[-.4px] text-foreground"><DrumMark size={34} />vnlogos</SiteLink>
            <div className="mt-3 space-y-2 text-pretty">
              <p>{t(<>Bank and brand names and logos belong to their owners. They are shown here only to identify the bank or shop, and their use does not imply endorsement. Owners can ask for a change or removal with a <SiteLink to="legal/#removal">removal request</SiteLink>. The dish drawings and line icons are original and <SiteLink to="license/">MIT licensed</SiteLink>.</>,
          <>Tên và logo ngân hàng, thương hiệu thuộc về chủ sở hữu. Chúng chỉ có ở đây để nhận ra ngân hàng hay cửa hàng, và việc dùng chúng không có nghĩa là được chủ sở hữu bảo trợ. Chủ sở hữu có thể gửi <SiteLink to="legal/#removal">yêu cầu sửa hoặc gỡ</SiteLink>. Hình món ăn và line icon là tranh vẽ riêng, theo <SiteLink to="license/">giấy phép MIT</SiteLink>.</>)}</p>
              <p>{t(<>Code and data open source on <a href={REPO}>GitHub</a> · Made in Vietnam by <a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> · v{VERSION}</>,
          <>Mã nguồn và dữ liệu mở trên <a href={REPO}>GitHub</a> · Làm tại Việt Nam bởi <a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> · v{VERSION}</>)}</p>
            </div>
            <div className="mt-4 -ml-1 flex gap-2 text-foreground">
              <Button variant="ghost" size="icon" className="rounded-full bg-muted hover:bg-accent" asChild><a href={REPO} aria-label={t("vnlogos on GitHub", "vnlogos trên GitHub")}><GitHubIcon /></a></Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-muted hover:bg-accent" asChild><a href={NPM} aria-label={t("vnlogos on npm", "vnlogos trên npm")}><NpmIcon /></a></Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-muted hover:bg-accent" asChild><a href="/meta.json" aria-label={t("All the data as JSON", "Toàn bộ dữ liệu dạng JSON")}><BracesIcon /></a></Button>
            </div>
          </div>
          {/* The library's list is twice as long as the others, so it stands in two. On a phone Legal goes under Project, beside the longer Developers. */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-[repeat(4,auto)] sm:justify-between">
            {cols.map(([title, links], i) => (
              <nav key={title} aria-label={title} className={i === 0 ? "max-sm:col-span-2" : i === 1 ? "max-sm:row-span-2" : undefined}>
                <h2 className="mb-2.5 text-sm leading-5 font-bold">{title}</h2>
                <div className={i ? undefined : "grid grid-cols-2 gap-x-4 sm:grid-cols-[auto_auto] sm:gap-x-5"}>
                  {(i ? [links] : [links.slice(0, 8), links.slice(8)]).map((part) => <ul key={part[0][0]}>{part.map(([to, label]) => a(to, label))}</ul>)}
                </div>
              </nav>
            ))}
          </div>
          </div>
        </div>
      </footer>
      {heritage ? <MuonLoai key="muon-loai" /> : <DrumScene key="drum" />}
    </>
  )
}
