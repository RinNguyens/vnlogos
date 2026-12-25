// The footer: the link columns as four trays, the trademark note, and to close the page the name set as
// wide as the page over Ninh Bình in dots (Muôn loài on the Di sản pages).
// None on the logo catalogue, /logos/, nor on a logo or icon page (/logo/<id>/, /tech/<id>/, /icons/<id>/).
import { useEffect, useRef, useState } from "react"
import { useRouterState } from "@tanstack/react-router"
import { BracesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CatToggle } from "@/components/site/cat-cursor"
import { GitHubIcon } from "@/components/site/header"
import { SiteLink } from "@/components/site/site-link"
import { COMMISSION } from "@/content/commission"
import { CLAIM } from "@/content/claim"
import { NPM, REPO, VERSION } from "@/lib/data"
import { useLang, useT, stripLang, LOCALE } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const NpmIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M3 3h18v18H3zM6.5 6.5v11h5.25V9.75H14.5v7.75h3v-11z" /></svg>

/** The name over the scene: solid ink, or see-through so the dots go on behind it. */
const Name = ({ solid }: { solid?: boolean }) => <div aria-hidden="true" className={cn("nb-name", solid && "is-solid")}>vnlogos</div>

function NinhBinh() {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => lazyStart(ref.current, (el) => import("@/components/site/ninh-binh").then((m) => m.startNinhBinh(el))), [])
  return (
    <div className="nb" ref={ref}>
      <canvas role="img" aria-label={t("Ninh Bình drawn in dots: the limestone towers of Tràng An, boats on the river at Tam Cốc, the stairs and stone dragon of Hang Múa, and the pagoda tower of Bái Đính.", "Ninh Bình vẽ bằng chấm: núi đá vôi Tràng An, thuyền trên sông Tam Cốc, bậc đá và rồng đá Hang Múa, tháp chùa Bái Đính.")} />
      <Name solid />
      <div className="nb-tags" aria-hidden="true"><span>Tràng An</span><span>Tam Cốc</span><span>Hang Múa</span><span>Bái Đính</span></div>
      <div className="nb-note pointer-events-none absolute top-2 max-w-[230px] sm:top-5 sm:max-w-[300px]">
        <span className="mb-1 block text-[13.5px] leading-5 font-semibold text-foreground">Ninh Bình</span>
        <p className="text-xs text-muted-foreground sm:text-[13px] [&_b]:font-semibold [&_b]:text-secondary-foreground [&_b]:tabular-nums">
          {t(<>Tràng An, Tam Cốc, Hang Múa and Bái Đính, drawn in <b className="nb-n">thousands of</b> dots.</>,
            <>Tràng An, Tam Cốc, Hang Múa và Bái Đính, vẽ bằng <b className="nb-n">hàng nghìn</b> chấm.</>)}
        </p>
      </div>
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
      <Name />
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
  // The catalogue and the logo and icon pages end on their own note: no scene, no columns. Group pages
  // (/tech/category/…, /icons/province/…) and the icon index keep them.
  const catalogue = useRouterState({ select: (s) => /^\/(?:logos(?:\/|$)|logo\/[^/]+|tech\/(?!category\/)[^/]+|icons\/(?!province\/)[^/]+)/.test(stripLang(s.location.pathname)) })
  const cols: [string, [string, string][]][] = [
    [t("Library", "Thư viện"), [["#logos", t("All logos", "Mọi logo")], ["logos/", t("Vietnamese brands", "Thương hiệu Việt Nam")], ["logos/global/", t("Global brands", "Thương hiệu quốc tế")], ["groups/", t("Ecosystems", "Hệ sinh thái")], ["category/dishes/", t("Dishes", "Món ăn")], ["icons/", t("Line icons", "Line icon")], ["logos/tech/", t("Tech logos", "Logo công nghệ")], ["heritage/", t("Heritage packs", "Bộ Di sản")], ["payments/", t("Payment strip maker", "Tạo dải thanh toán")], ["qr/", t("Shop QR stand maker", "Tạo bảng QR cho quán")], ["lucky-money/", t("Lì xì QR card", "Thiệp lì xì QR")], ["#shared", t("What people say", "Người dùng nói gì")], ["open/", t("Open numbers", "Số liệu mở")]]],
    [t("Developers", "Lập trình"), [["docs/", t("Docs", "Tài liệu")], ["docs/#cli", "CLI"], ["docs/#components", t("React components", "Component React")], [NPM, t("npm package", "Gói npm")], ["docs/#shadcn", "shadcn registry"], ["skills/", t("Agent Skills", "Agent Skills")], ["vietnam/", t("Building for Vietnam", "Làm sản phẩm cho người Việt")], ["docs/#cdn", t("CDN and JSON", "CDN và JSON")], ["changes/", t("Logo changes", "Logo đã đổi")]]],
    [t("Project", "Dự án"), [[REPO, "GitHub"], ["request/", t("Request a logo or icon", "Yêu cầu logo, icon")], ...(COMMISSION.open ? [["commission/", t("Commission a drawing", "Đặt vẽ riêng")] as [string, string]] : []), ...(CLAIM.open ? [["claim/", t("Claim your brand's page", "Nhận trang chính chủ")] as [string, string]] : []), ["contributing/", t("Contributing", "Đóng góp")], ["sponsor/", t("Support vnlogos", "Ủng hộ vnlogos")], [`${REPO}/issues/new`, t("Report a problem", "Báo lỗi")]]],
    [t("Legal", "Pháp lý"), [["legal/", t("Legal notice", "Thông tin pháp lý")], ["legal/#trademarks", t("Trademarks", "Nhãn hiệu")], ["license/", t("MIT license", "Giấy phép MIT")], ["privacy/", t("Privacy", "Quyền riêng tư")], ["legal/#removal", t("Request removal", "Yêu cầu gỡ logo")]]],
  ]
  const a = (to: string, label: string) => {
    const cls = "block py-[5px] text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
    return <li key={to}>{/^https?:/.test(to) ? <a href={to} className={cls}>{label}</a> : <SiteLink to={to} className={cls}>{label}</SiteLink>}</li>
  }
  // One icon per column: a grid, code brackets, a plus, a page.
  const glyphs = [
    <><rect x="4" y="4" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="2" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" /></>,
    <path d="M8.5 7.5L4 12l4.500 4.500M15.500 7.500L20 12l-4.500 4.500" />,
    <path d="M12 6v12M6 12h12" />,
    <><rect x="5" y="4" width="14" height="16" rx="3" /><path d="M9 9h6M9 13h6M9 16.5h3" /></>,
  ]
  if (catalogue) return null
  return (
    <>
      <footer className="mx-auto mt-10 max-w-frame print:hidden min-[1220px]:mt-0">
        <div className="px-4 pt-14 max-[359px]:px-3 sm:px-6 2xl:px-12">
          {/* Each column is a tray: its title on a white cap set inside the
              tray (flush with its edge the cap would vanish on the white page), its links below. */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(160px,100%),1fr))] items-start gap-3">
            {cols.map(([title, links], i) => (
              <nav key={title} aria-label={title} className="rounded-[22px] bg-muted pt-[5px]">
                <h2 className="mx-[5px] flex items-center gap-[9px] rounded-[17px] bg-card px-[11px] py-2.5 text-sm font-semibold">
                  <svg viewBox="0 0 24 24" className="size-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{glyphs[i]}</svg>
                  {title}
                </h2>
                <ul className="px-4 pt-2 pb-3">{links.map(([to, label]) => a(to, label))}</ul>
              </nav>
            ))}
          </div>
          <div className="mt-[18px] flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-4 text-[13px] leading-5 text-muted-foreground [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-foreground">
            <div className="max-w-[640px] space-y-2 text-pretty">
              <p>{t(<>Bank and brand names and logos belong to their owners. They are shown here only to identify the bank or shop, and their use does not imply endorsement. Owners can ask for a change or removal with a <SiteLink to="legal/#removal">removal request</SiteLink>. The dish drawings and line icons are original and <SiteLink to="license/">MIT licensed</SiteLink>.</>,
          <>Tên và logo ngân hàng, thương hiệu thuộc về chủ sở hữu. Chúng chỉ có ở đây để nhận ra ngân hàng hay cửa hàng, và việc dùng chúng không có nghĩa là được chủ sở hữu bảo trợ. Chủ sở hữu có thể gửi <SiteLink to="legal/#removal">yêu cầu sửa hoặc gỡ</SiteLink>. Hình món ăn và line icon là tranh vẽ riêng, theo <SiteLink to="license/">giấy phép MIT</SiteLink>.</>)}</p>
              <p>{t(<>Code and data open source on <a href={REPO}>GitHub</a> · Made in Vietnam by <a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> · v{VERSION}</>,
          <>Mã nguồn và dữ liệu mở trên <a href={REPO}>GitHub</a> · Làm tại Việt Nam bởi <a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> · v{VERSION}</>)}</p>
            </div>
            <div className="flex gap-2 text-foreground">
              <CatToggle />
              <Button variant="ghost" size="icon" className="rounded-full bg-muted hover:bg-accent" asChild><a href={REPO} aria-label={t("vnlogos on GitHub", "vnlogos trên GitHub")}><GitHubIcon /></a></Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-muted hover:bg-accent" asChild><a href={NPM} aria-label={t("vnlogos on npm", "vnlogos trên npm")}><NpmIcon /></a></Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-muted hover:bg-accent" asChild><a href="/meta.json" aria-label={t("All the data as JSON", "Toàn bộ dữ liệu dạng JSON")}><BracesIcon /></a></Button>
            </div>
          </div>
        </div>
      </footer>
      {heritage ? <MuonLoai key="muon-loai" /> : <NinhBinh key="ninh-binh" />}
    </>
  )
}
