// /skills/ and /vi/skills/: the Agent Skills in ../skills. vnlogos finds and adds logos; vn-icon,
// vn-logo and vn-motion teach an agent to draw new Vietnamese things. The live examples on this
// page are the skills' own example files, imported as text, so the page shows what the scripts make.
import { useState, type ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, RotateCcwIcon } from "lucide-react"
import bell from "../../../../skills/vn-motion/assets/vi-du/chuong-rung.svg?raw"
import lanterns from "../../../../skills/vn-motion/assets/vi-du/den-long-dua.svg?raw"
import pavilion from "../../../../skills/vn-motion/assets/vi-du/khue-van-cac-ve.svg?raw"
import incense from "../../../../skills/vn-motion/assets/vi-du/tram-huong-khoi.svg?raw"
import phinSymbol from "../../../../skills/vn-logo/assets/vi-du/symbol.svg?raw"
import phinWord from "../../../../skills/vn-logo/assets/vi-du/wordmark.svg?raw"
import phin from "../../../../skills/vn-logo/assets/vi-du/logo.json"
import { CodeBlock, PmTabs, RUN } from "@/components/site/code"
import { CARD, CARD_SM, NOTE, PAGE, PILL, PILL_INK, PageTop, TRAY, TRAY_SM, WELL } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { DataTable, Section } from "@/components/text/offer"
import { REPO } from "@/lib/data"
import { useT, tFor, toLang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/skills")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "skills/",
      title: t("Agent Skills that draw Vietnam right: icons, logos, motion · vnlogos", "Agent Skills vẽ Việt Nam cho đúng: icon, logo, chuyển động · vnlogos"),
      description: t("Four open Agent Skills for Claude Code, Codex and Cursor: find vnlogos logos, draw culturally accurate Vietnamese icons, make a logo from a real story with its whole identity kit, and animate line icons with SVG and CSS.", "Bốn Agent Skill mã nguồn mở cho Claude Code, Codex, Cursor: tìm logo vnlogos, vẽ icon đúng văn hoá từng vùng miền, làm logo từ câu chuyện thật kèm cả bộ nhận diện, cho line icon chuyển động bằng SVG và CSS."),
    })
  },
  component: Skills,
})

const SKILLS_TREE = `${REPO}/tree/main/skills`
const add = (skill?: string) => (p: Parameters<Parameters<typeof PmTabs>[0]["cmd"]>[0]) => `${RUN[p]} skills add RinNguyens/vnlogos${skill ? ` --skill ${skill}` : ""}`

/** The logo masters mark each shape with data-tone; paint them with the page's CSS variables. */
const toned = (svg: string) => svg
  .replace(/<\?xml[^>]*>\s*/, "")
  .replace(/<title>[^<]*<\/title>/, "")
  .replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"')
  .replace(/data-tone="(\w+)"/g, 'fill="var(--ps-$1)"')
const SYMBOL = toned(phinSymbol)
const WORD = toned(phinWord)
type Tones = { paper: string; ink: string; brand: string; accent: string }
const vars = (p: Tones) => ({ "--ps-ink": p.ink, "--ps-brand": p.brand, "--ps-accent": p.accent, background: p.paper, color: p.ink }) as React.CSSProperties
const MONO = { "--ps-ink": "currentColor", "--ps-brand": "currentColor", "--ps-accent": "currentColor" } as React.CSSProperties

/** The four vn-motion examples, played again on demand by mounting them afresh. */
function MotionStrip() {
  const t = useT()
  const [round, setRound] = useState(0)
  const shows: [string, string, string, string][] = t([
    [lanterns, "Hội An lanterns", "swing", "Each lantern turns on its own hook, the second a beat behind."],
    [bell, "Temple bell", "strike", "A bronze bell does not swing: it shivers in place after the strike."],
    [incense, "Incense", "smoke", "Smoke grows from the tip of the stick, drifts and thins out."],
    [pavilion, "Khuê Văn Các", "draw-on", "Drawn stroke by stroke, roof first, the way a hand would."],
  ], [
    [lanterns, "Đèn lồng Hội An", "đung đưa", "Mỗi đèn xoay quanh móc của nó, đèn thứ hai lệch nửa nhịp."],
    [bell, "Chuông chùa", "rung", "Chuông đồng không lắc qua lại: nó rung tại chỗ sau tiếng gõ."],
    [incense, "Trầm hương", "khói", "Khói mọc ra từ đầu nén, bay lên rồi tan dần."],
    [pavilion, "Khuê Văn Các", "vẽ dần", "Vẽ từng nét, mái trước, như tay người vẽ."],
  ])
  return (
    <div className="mt-9">
      <ul className={cn(TRAY, "grid grid-cols-2 gap-2 lg:grid-cols-4")}>
        {shows.map(([svg, name, recipe, note]) => (
          <li key={name} className={cn(CARD, "flex flex-col p-2")}>
            <div
              key={round} role="img" aria-label={name}
              className={cn(WELL, "flex aspect-[4/3] items-center justify-center text-foreground [&>svg]:size-[46%]")}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
            <span className="mt-3 flex flex-wrap items-baseline gap-x-2 px-3">
              <span lang="vi" className="text-base leading-6 font-bold">{name}</span>
              <span className="text-[13px] leading-5 font-semibold text-muted-foreground">{recipe}</span>
            </span>
            <span className="mt-0.5 px-3 pb-3 text-[14px] leading-[21px] text-muted-foreground">{note}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setRound((r) => r + 1)} className={PILL}>
          <RotateCcwIcon aria-hidden="true" /> {t("Play again", "Chạy lại")}
        </button>
        <span className={cn(NOTE, "min-w-0 flex-[1_1_260px]")}>
          {t(<>Made by <code className="font-mono">vn-motion</code> from vnlogos line icons. Plain SVG and CSS, under 2 KB each, still if your system asks for less motion.</>,
            <>Do <code className="font-mono">vn-motion</code> làm từ line icon vnlogos. Chỉ SVG và CSS, mỗi file dưới 2 KB, đứng yên nếu máy bạn bật giảm chuyển động.</>)}
        </span>
      </div>
    </div>
  )
}

type Skill = { id: string; kind: string; title: string; text: string; asks: string[]; tools: [string, string][]; to: string }

function SkillCard({ s }: { s: Skill }) {
  const t = useT()
  return (
    <article id={s.id} className={cn(CARD, "flex min-w-0 scroll-mt-24 flex-col p-7 max-sm:p-5")}>
      <p className="flex items-center gap-2 font-mono text-[13px] leading-5 font-semibold text-muted-foreground">
        {s.id} <span className="rounded-full bg-muted px-2.5 py-0.5 font-sans text-[12.5px] text-foreground">{s.kind}</span>
      </p>
      <h3 className="mt-2 text-xl leading-7 font-bold tracking-[-.4px] text-balance">{s.title}</h3>
      <p className="mt-2 text-[15px] leading-[23px] text-muted-foreground">{s.text}</p>
      <p className="mt-5 text-[13.5px] leading-5 font-semibold">{t("Ask it", "Cứ nói")}</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {s.asks.map((a) => <li key={a} className="rounded-[14px] bg-muted px-3 py-1.5 text-[13px] leading-5">“{a}”</li>)}
      </ul>
      <dl className="mt-5 grid gap-2 text-[14px] leading-[21px]">
        {s.tools.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[minmax(0,10.5em)_minmax(0,1fr)] gap-3">
            <dt className="font-mono text-[12.5px] [overflow-wrap:anywhere]">{k}</dt>
            <dd className="text-muted-foreground">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-6">
        <code className="block overflow-x-auto rounded-[14px] bg-well px-4 py-3 font-mono text-[12.5px] leading-5 whitespace-nowrap [scrollbar-width:thin]">npx skills add RinNguyens/vnlogos --skill {s.id}</code>
        <a href={s.to} className={cn(PILL, "mt-3")}>
          {t("Read SKILL.md", "Đọc SKILL.md")} <ArrowRightIcon aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

function PhinDemo() {
  const t = useT()
  const lockup = (
    <span className="flex h-full items-center justify-center gap-[5%]">
      <span className="h-[46%] [&>svg]:h-full [&>svg]:w-auto" dangerouslySetInnerHTML={{ __html: SYMBOL }} />
      <span className="h-[19%] [&>svg]:h-full [&>svg]:w-auto" dangerouslySetInnerHTML={{ __html: WORD }} />
    </span>
  )
  const symbol = <span className="flex h-full items-center justify-center [&>svg]:h-[56%] [&>svg]:w-auto" dangerouslySetInnerHTML={{ __html: SYMBOL }} />
  const one = t("One colour", "Một màu") // drawn in the text colour, on the quiet ground
  const tiles: [string, React.CSSProperties, ReactNode, string][] = [
    [t("Lockup · light", "Lockup · nền sáng"), vars(phin.palette.light), lockup, "col-span-2"],
    [t("Lockup · dark", "Lockup · nền tối"), vars(phin.palette.dark), lockup, "col-span-2"],
    [t("App icon", "App icon"), vars(phin.palette.light), symbol, ""],
    [t("Dark", "Tối"), vars(phin.palette.dark), symbol, ""],
    [one, { ...MONO, color: "var(--foreground)" }, symbol, ""],
    [t("Reversed", "Âm bản"), { ...MONO, background: phin.palette.light.brand, color: phin.palette.light.paper }, symbol, ""],
  ]
  const files: string[] = t([
    "symbol, wordmark, horizontal and vertical lockups, each in colour, dark and one colour (currentColor)",
    "favicon.svg that follows the system theme, app icons, a maskable icon, PNGs from 16 to 1024 px",
    "palette.css and tokens.json, with every tone checked for contrast against its paper",
    "A typed React component, and a preview page to check it all at a glance",
  ], [
    "Biểu tượng, chữ, lockup ngang và dọc, mỗi thứ có bản màu, bản tối và bản một màu (currentColor)",
    "favicon.svg tự theo nền sáng tối của máy, app icon, icon maskable, PNG từ 16 đến 1024 px",
    "palette.css và tokens.json, mọi tông màu đã kiểm độ tương phản với nền giấy",
    "Component React có kiểu, và trang xem trước để nhìn cả bộ một lượt",
  ])
  return (
    <div className={cn(TRAY, "grid grid-cols-[minmax(0,1fr)] gap-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]")}>
      <ul className={cn(CARD, "grid grid-cols-4 content-center gap-x-2 gap-y-4 p-5 max-sm:p-3")}>
        {tiles.map(([label, style, art, span]) => (
          <li key={label} className={cn("flex flex-col", span)}>
            <div role="img" aria-label={`Phin Sớm · ${label}`} className={cn("rounded-[19px]", label === one && "bg-well", span ? "aspect-[2/1]" : "aspect-square")} style={style}>{art}</div>
            <span className="mt-2 px-1 text-[13px] leading-[18px] font-semibold text-muted-foreground">{label}</span>
          </li>
        ))}
      </ul>
      <div className={cn(CARD, "min-w-0 p-7 max-sm:p-5")}>
        <p className="text-[15px] leading-[23px] text-muted-foreground">
          {t(<><b className="font-semibold text-foreground">Phin Sớm</b> is a made-up café that opens at five in the morning at the corner of a market. Its mark is a phin over a glass of cà phê sữa: the coffee in brown, the condensed milk left as the paper showing through. One manifest and two drawings, then one command:</>,
            <><b className="font-semibold text-foreground">Phin Sớm</b> là một quán cà phê bịa ra, mở từ 5 giờ sáng ở góc chợ. Biểu tượng là cái phin trên ly cà phê sữa: cà phê màu nâu, sữa đặc là phần giấy nền lộ ra. Một file manifest, hai bản vẽ, rồi một lệnh:</>)}
        </p>
        <CodeBlock className="mt-4" title="vn-logo" plain code={"node scripts/build.mjs logo.json --png\nnode scripts/kiem.mjs logo.json"} />
        <ul className="mt-5 grid gap-3 text-[14.5px] leading-[22px]">
          {files.map((f) => <li key={f} className="flex gap-3"><CheckIcon className="mt-[3px] size-4 shrink-0" aria-hidden="true" />{f}</li>)}
        </ul>
      </div>
    </div>
  )
}

function Skills() {
  const t = useT()
  const skills: Skill[] = t([
    {
      id: "vnlogos", kind: "find", title: "Find and add a logo you already have",
      text: "Looks up the right id among banks, brands, dishes, line icons and tech logos, then adds the logo the way the project already works: components, the npm package, shadcn, or a CDN link. It never draws a missing logo.",
      asks: ["add the Vietcombank logo", "put MoMo and ZaloPay on the checkout"],
      tools: [["npx vnlogos", "list, info, add"]],
      to: `${SKILLS_TREE}/vnlogos/SKILL.md`,
    },
    {
      id: "vn-icon", kind: "draw", title: "Icons and illustrations true to each region",
      text: "Draws icons, line icons and small illustrations of places, food, crafts and customs, North to South, Tây Nguyên to Khmer and Chăm. It works from real photographs and a written dossier, never from memory, and checks the drawing at the sizes people will see it.",
      asks: ["draw the One Pillar Pagoda as an icon", "add line icons for Gia Lai", "the bánh xèo icon looks off"],
      tools: [["scripts/soi.mjs", "renders 16 to 96 px, flags clutter and near-copies"], ["scripts/mat-la.mjs", "a blind test: can a stranger name it?"]],
      to: `${SKILLS_TREE}/vn-icon/SKILL.md`,
    },
    {
      id: "vn-logo", kind: "draw", title: "A logo from a real story, and the whole kit",
      text: "Starts with a short interview about the business, finds a symbol in its own story instead of a trade cliché, and draws it as flat shapes. Vietnamese words are turned into paths from a font that has every accented letter, and the identity kit is built and audited from two master drawings.",
      asks: ["a logo for my mum's phở shop", "does this logo read at 16 px?", "make a dark palette"],
      tools: [["scripts/chu.py", "Vietnamese text to paths, checks 178 letters"], ["scripts/build.mjs", "the identity kit from two masters"], ["scripts/kiem.mjs", "audits files, contrast and code"]],
      to: `${SKILLS_TREE}/vn-logo/SKILL.md`,
    },
    {
      id: "vn-motion", kind: "draw", title: "Line icons that move like the real thing",
      text: "Animates a line icon with plain SVG and CSS: drawn on, appearing, swinging, the tremor of a struck bell, rising smoke. Things turn on their real pivot and settle down, and the still frame is the finished drawing, so nothing breaks without motion.",
      asks: ["make the lantern swing", "a loader that draws Khuê Văn Các"],
      tools: [["scripts/dong.mjs", "builds, renders frames, checks the output"]],
      to: `${SKILLS_TREE}/vn-motion/SKILL.md`,
    },
  ], [
    {
      id: "vnlogos", kind: "tìm", title: "Tìm và thêm logo đã có",
      text: "Tìm đúng id trong ngân hàng, thương hiệu, món ăn, line icon và logo công nghệ, rồi thêm logo theo cách dự án đang dùng: component, gói npm, shadcn hay link CDN. Logo nào chưa có thì nói chưa có, không tự vẽ.",
      asks: ["thêm logo Vietcombank", "đặt MoMo và ZaloPay ở trang thanh toán"],
      tools: [["npx vnlogos", "list, info, add"]],
      to: `${SKILLS_TREE}/vnlogos/SKILL.md`,
    },
    {
      id: "vn-icon", kind: "vẽ", title: "Icon và minh hoạ đúng từng vùng miền",
      text: "Vẽ icon, line icon và minh hoạ nhỏ về địa danh, món ăn, nghề, phong tục, từ Bắc vào Nam, Tây Nguyên, Khmer, Chăm. Vẽ theo ảnh thật và một bộ hồ sơ ghi rõ dấu nhận diện, không vẽ theo trí nhớ, rồi soi ở đúng cỡ người ta sẽ nhìn.",
      asks: ["vẽ icon chùa Một Cột", "thêm line icon cho tỉnh Gia Lai", "icon bánh xèo nhìn chưa giống"],
      tools: [["scripts/soi.mjs", "dựng ảnh 16 đến 96 px, báo chỗ rối và chỗ giống hình có sẵn"], ["scripts/mat-la.mjs", "thử mù: người lạ có gọi đúng tên không?"]],
      to: `${SKILLS_TREE}/vn-icon/SKILL.md`,
    },
    {
      id: "vn-logo", kind: "vẽ", title: "Logo từ câu chuyện thật, kèm cả bộ",
      text: "Bắt đầu bằng vài câu hỏi về quán, về người làm, tìm biểu tượng trong chính câu chuyện đó thay vì hình sáo mòn của ngành, rồi vẽ bằng mảng đặc. Chữ có dấu được đổi thành path từ font đủ dấu, cả bộ nhận diện dựng và kiểm từ hai bản vẽ gốc.",
      asks: ["làm logo cho quán phở của mẹ", "logo này đọc ở 16 px được không?", "đổi bảng màu sang nền tối"],
      tools: [["scripts/chu.py", "chữ Việt thành path, kiểm đủ 178 chữ có dấu"], ["scripts/build.mjs", "dựng cả bộ nhận diện từ hai bản gốc"], ["scripts/kiem.mjs", "kiểm file, độ tương phản, code"]],
      to: `${SKILLS_TREE}/vn-logo/SKILL.md`,
    },
    {
      id: "vn-motion", kind: "vẽ", title: "Line icon chuyển động như vật thật",
      text: "Cho line icon chuyển động bằng SVG và CSS thuần: vẽ dần, hiện ra, đung đưa, chuông rung, khói bay. Vật xoay đúng điểm treo rồi lặng dần, khung đứng yên chính là hình hoàn chỉnh, nên tắt chuyển động cũng không hỏng gì.",
      asks: ["cho đèn lồng đung đưa", "icon tải trang vẽ dần Khuê Văn Các"],
      tools: [["scripts/dong.mjs", "dựng, xuất khung hình, kiểm file"]],
      to: `${SKILLS_TREE}/vn-motion/SKILL.md`,
    },
  ])

  const steps: [string, string][] = t([
    ["Understand", "What is it, where, for which screen and size."],
    ["Field notes", "At least three real photographs, two sources for each fact."],
    ["Dossier", "The marks that make it recognisable, the traps, what is still unsure."],
    ["Shape", "Pick the silhouette and the line before any detail."],
    ["Concept", "You approve the direction before it is drawn in full."],
    ["Draw", "Clean SVG by hand: no text, filters or embedded images."],
    ["Check", "Rendered at real sizes, then shown blind to fresh eyes."],
    ["Deliver", "Files, sources and what is still uncertain, in one report."],
  ], [
    ["Hiểu đề", "Vẽ cái gì, ở đâu, cho màn hình nào, cỡ bao nhiêu."],
    ["Điền dã", "Ít nhất ba ảnh thật, mỗi chi tiết có hai nguồn."],
    ["Hồ sơ", "Dấu nhận diện, bẫy dễ vẽ sai, chỗ còn nghi."],
    ["Dáng", "Chọn dáng và nét trước khi vào chi tiết."],
    ["Duyệt", "Bạn duyệt hướng vẽ trước khi vẽ hoàn chỉnh."],
    ["Vẽ", "SVG viết tay sạch: không chữ, không filter, không ảnh nhúng."],
    ["Soi", "Dựng ở cỡ thật, rồi đưa người chưa xem đoán tên."],
    ["Giao", "File, nguồn ảnh và chỗ còn nghi, trong một bản báo cáo."],
  ])

  const rules: [string, string][] = t([
    ["No drawing from memory", "Every detail comes from a photograph or a source, written down before the first line."],
    ["No mixing cultures", "A Hội An lantern is not a Chinese lantern; the Year of the Goat has no sheep."],
    ["Respect for food and worship", "Chopsticks never stand upright in a bowl. Altars, incense and graves are drawn with care."],
    ["You are the judge", "The skills show their work at every step and wait for your word before going on."],
  ], [
    ["Không vẽ theo trí nhớ", "Mỗi chi tiết có ảnh hoặc nguồn, ghi lại trước khi đặt nét đầu tiên."],
    ["Không trộn văn hoá", "Đèn lồng Hội An không phải đèn lồng Trung Hoa; năm Mùi là con dê, không phải con cừu."],
    ["Giữ lễ với đồ ăn, đồ thờ", "Không bao giờ cắm đũa dựng trong bát. Bàn thờ, nén hương, mồ mả vẽ trang trọng."],
    ["Bạn là người quyết", "Skill bày ra từng bước và chờ bạn gật rồi mới đi tiếp."],
  ])

  const recipes: [string, string, string][] = t([
    ["draw-on", "Strokes appear in order", "page loads, empty states, a first visit"],
    ["appear", "Parts fade and settle in", "lists, cards, small reveals"],
    ["swing", "Turns on its hook and settles", "lanterns, signs, things that hang"],
    ["strike", "A short tremor in place", "bells, gongs, notifications"],
    ["smoke", "Rises from its source and thins", "incense, a bowl of phở, a cup of coffee"],
  ], [
    ["vẽ dần", "Nét hiện theo thứ tự", "trang đang tải, trạng thái trống, lần ghé đầu"],
    ["hiện ra", "Từng phần hiện lên rồi đứng yên", "danh sách, thẻ, hé lộ nhỏ"],
    ["đung đưa", "Xoay quanh móc treo rồi lặng", "đèn lồng, biển hiệu, vật treo"],
    ["rung", "Rung ngắn tại chỗ", "chuông, cồng, thông báo"],
    ["khói", "Bốc lên từ nguồn rồi tan", "nén hương, bát phở, ly cà phê"],
  ])

  const needs: [string, string][] = t([
    ["Node.js 18 or newer", "every script; nothing to install from npm"],
    ["Google Chrome", "renders, PNGs and animation frames (headless)"],
    ["Python 3 and fontTools", "only for chu.py in vn-logo: pip install fonttools"],
  ], [
    ["Node.js 18 trở lên", "cho mọi script; không cần cài gói npm nào"],
    ["Google Chrome", "dựng ảnh, xuất PNG và khung chuyển động (chạy ẩn)"],
    ["Python 3 và fontTools", "chỉ cho chu.py của vn-logo: pip install fonttools"],
  ])

  return (
    <main id="main" className={PAGE}>
      <PageTop
        id="h-skills" label={t("Agent Skills · open source · MIT", "Agent Skills · mã nguồn mở · MIT")}
        title={t("Teach your AI agent to draw Vietnam right", "Dạy AI agent vẽ Việt Nam cho đúng")}
        lead={t("Four skills for Claude Code, Codex, Cursor and any agent that reads SKILL.md. One finds the logos already in vnlogos. Three draw new things: icons true to each region, a logo grown from a real story with its whole kit, and line icons that move like the real thing.",
          "Bốn skill cho Claude Code, Codex, Cursor và mọi agent đọc được SKILL.md. Một skill tìm logo có sẵn trong vnlogos. Ba skill vẽ cái mới: icon đúng từng vùng miền, logo mọc ra từ câu chuyện thật kèm cả bộ nhận diện, và line icon chuyển động như vật thật.")}
        actions={<>
          <a href="#the-set" className={PILL_INK}>{t("See the four skills", "Xem bốn skill")} <ArrowRightIcon aria-hidden="true" /></a>
          <a href={SKILLS_TREE} className={PILL}>{t("Read them on GitHub", "Đọc trên GitHub")}</a>
        </>}
        aside={<PmTabs cmd={add()} foot={t(<>Adds all four. Pick one with <code>--skill vn-logo</code>.</>, <>Cài cả bốn. Chọn một skill bằng <code>--skill vn-logo</code>.</>)} />}
      />
      <MotionStrip />

      <Section id="the-set" label={t("The set", "Bộ skill")} title={t("One to find, three to draw", "Một skill để tìm, ba skill để vẽ")}
        lead={t("Each skill is a folder: a SKILL.md with the rules and the steps, references the agent reads only when a step needs them, and small scripts that check the work and exit with an error when it falls short.",
          "Mỗi skill là một thư mục: SKILL.md ghi luật và các bước, tài liệu tham khảo agent chỉ đọc khi bước đó cần, và vài script nhỏ kiểm bài, báo lỗi khi chưa đạt.")}>
        <div className={cn(TRAY, "grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-2")}>
          {skills.map((s) => <SkillCard key={s.id} s={s} />)}
        </div>
      </Section>

      <Section id="process" label="vn-icon" title={t("Draw from the field, not from memory", "Vẽ từ điền dã, không vẽ theo trí nhớ")}
        lead={t("Ask a model to draw the One Pillar Pagoda and you get a generic pagoda. vn-icon makes the agent work the way an illustrator does, and stop at the points where you should have a say.",
          "Bảo một model vẽ chùa Một Cột, bạn sẽ nhận một ngôi chùa chung chung. vn-icon bắt agent làm như người hoạ sĩ, và dừng lại đúng những chỗ bạn cần được hỏi.")}>
        <ol className={cn(TRAY, "grid gap-2 sm:grid-cols-2 lg:grid-cols-4")}>
          {steps.map(([k, v], i) => (
            <li key={k} className={cn(CARD, "p-5")}>
              <span className="grid size-[30px] place-items-center rounded-full bg-muted text-[13px] font-bold tabular-nums">{i + 1}</span>
              <span className="mt-4 block text-base leading-6 font-bold">{k}</span>
              <span className="mt-1 block text-[14px] leading-[21px] text-muted-foreground">{v}</span>
            </li>
          ))}
        </ol>
        <dl className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {rules.map(([k, v]) => (
            <div key={k}>
              <dt className="text-base leading-6 font-bold">{k}</dt>
              <dd className="mt-1 text-[15px] leading-[23px] text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="logo" label="vn-logo" title={t("From a story to a finished identity kit", "Từ một câu chuyện tới cả bộ nhận diện")}
        lead={t("Two drawings in, a kit out: every lockup, a dark version, one-colour files, favicons, app icons, colour tokens and a React component, all from the same shapes so nothing drifts.",
          "Đưa vào hai bản vẽ, nhận về cả bộ: mọi kiểu lockup, bản tối, bản một màu, favicon, app icon, mã màu và component React, tất cả từ cùng một bộ hình nên không lệch nhau.")}>
        <PhinDemo />
      </Section>

      <Section id="motion" label="vn-motion" title={t("Five ways to move, each from something real", "Năm kiểu chuyển động, kiểu nào cũng từ vật thật")}
        lead={t("No JavaScript, no animation library, no loop that runs forever unless it is smoke. Every file honours reduced motion and stays small enough to inline.",
          "Không JavaScript, không thư viện animation, không lặp mãi trừ khói. File nào cũng tôn trọng chế độ giảm chuyển động và đủ nhỏ để nhúng thẳng vào trang.")}>
        <DataTable mono={1} rows={recipes} head={[t("Recipe", "Kiểu"), t("What moves", "Chuyển động"), t("Good for", "Hợp với")]} />
      </Section>

      <Section id="install" label={t("Install", "Cài đặt")} title={t("Add them to your agent", "Thêm vào agent của bạn")}>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-lg leading-6 font-bold tracking-[-.3px]">{t("Any agent", "Mọi agent")}</h3>
            <p className="mt-1 text-[15px] leading-[23px] text-muted-foreground">{t("Claude Code, Codex, Cursor, Copilot, OpenCode and others.", "Claude Code, Codex, Cursor, Copilot, OpenCode và các agent khác.")}</p>
            <PmTabs className="mt-3" cmd={add("vn-icon")} />
            <h3 className="mt-8 text-lg leading-6 font-bold tracking-[-.3px]">{t("Claude Code plugin", "Plugin Claude Code")}</h3>
            <p className="mt-1 text-[15px] leading-[23px] text-muted-foreground">{t("The three drawing skills as one plugin that updates with each release.", "Ba skill vẽ gộp thành một plugin, tự cập nhật theo mỗi bản phát hành.")}</p>
            <CodeBlock className="mt-3" title="Claude Code" plain code="/plugin install vn-craft --marketplace RinNguyens/vnlogos" />
          </div>
          <div>
            <h3 className="text-lg leading-6 font-bold tracking-[-.3px]">{t("What the scripts need", "Script cần gì")}</h3>
            <dl className={cn(TRAY_SM, "mt-3 grid gap-1.5")}>
              {needs.map(([k, v]) => (
                <div key={k} className={cn(CARD_SM, "px-5 py-3.5")}>
                  <dt className="text-[15px] leading-[22px] font-bold">{k}</dt>
                  <dd className="text-[14px] leading-[21px] text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            <p className={cn(NOTE, "mt-4")}>
              {t(<>The skills are not a trademark search: check a new logo at the <a className="underline underline-offset-2 hover:text-foreground" href="https://ipvietnam.gov.vn">IP Vietnam</a> registry before you print it. Drew something good for the library? <SiteLink className="underline underline-offset-2 hover:text-foreground" to="contributing/">Send it in</SiteLink>.</>,
                <>Skill không tra cứu nhãn hiệu: trước khi in logo mới, hãy tra ở <a className="underline underline-offset-2 hover:text-foreground" href="https://ipvietnam.gov.vn">Cục Sở hữu trí tuệ</a>. Vẽ được icon hay cho thư viện? <SiteLink className="underline underline-offset-2 hover:text-foreground" to="contributing/">Gửi vào vnlogos</SiteLink>.</>)}
            </p>
          </div>
        </div>
      </Section>
    </main>
  )
}
