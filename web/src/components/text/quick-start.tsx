// The quick start at the top of Docs' "Getting started": "What are you building with?", eight
// choices, and for the one picked a step or two (a command or a snippet, with Copy) beside a
// "Result" card that draws the very logos the steps give. The React, Vue and Svelte steps add the
// sponsors' logos, like the text under it (@/lib/sponsor-example). GoOn is the row of cards that
// closes the section.
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import { useState, type CSSProperties, type ReactNode } from "react"
import { CodeBlock, PmRun } from "@/components/site/code"
import { CDN, REPO, VERSION, bankById, brandById, dishById, maskVar } from "@/lib/data"
import { useT, type T } from "@/lib/i18n"
import { lineById } from "@/lib/lines"
import { addArgs, startExample, type Example } from "@/lib/sponsor-example"
import { logoFile, techUrl } from "@/lib/tech-file"
import { cn } from "@/lib/utils"

type Step = {
  title: string
  /** The caption of the code: a file name, or where the text goes. */
  file: string; code: string
  /** `vnlogos <args>`, run with the visitor's package manager, in place of `code`. */
  run?: string
  /** Terminal text, or text that is not code: no colouring. */
  shell?: boolean; plain?: boolean
  note?: string
}
/** A picture in the result: a file as it is, or (`ink`) a line icon drawn in that colour. */
type Shot = { src: string; w: number; h: number; round?: string; bg?: string; ink?: string }
type Stack = { id: string; name: string; icon: string; steps: Step[]; shots: Shot[]; text?: string; caption: string }

const brand = (id: string) => logoFile(brandById.get(id)?.logo.file ?? `brands/${id}.png`)
const tile = (id: string, size = 40): Shot => ({ src: brand(id), w: size, h: size })
/** The file a sponsor's example draws: a tile for a brand or a dish, the logo itself otherwise. */
function exampleShot(e: Example): Shot {
  if (e.kind === "bank") { const f = bankById.get(e.id)?.logos.color; return { src: `/logos/${f?.file}`, w: f ? Math.round((24 * f.width) / f.height) : 76, h: 24 } }
  if (e.kind === "line") return { src: `/logos/${lineById.get(e.id)?.logo.file}`, w: 32, h: 32, ink: "currentColor" }
  if (e.kind === "dish") return { src: `/logos/${dishById.get(e.id)?.logos.icon.file}`, w: 40, h: 40, round: "24%", bg: dishById.get(e.id)?.background }
  return { ...tile(e.id), round: "24%", bg: "#fff" }
}

function stacks(t: T): Stack[] {
  const ex = startExample()
  const and = t(" and ", " và ")
  const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")}${and}${xs.at(-1)}` : xs[0])
  const names = list(ex.map((e) => e.sponsor))
  const run = `add ${addArgs(ex)}`
  const added = ex.map(exampleShot)
  const addedCaption = ex.length > 1 ? t(`The logos of ${names}, vnlogos sponsors`, `Logo của ${names}, nhà tài trợ của vnlogos`) : t(`The logo of ${names}, a vnlogos sponsor`, `Logo của ${names}, nhà tài trợ của vnlogos`)
  // "components/logos/senui.tsx and gamikey.tsx": the folder once, then the file names.
  const files = (name: (e: Example) => string, dir = "") => list(ex.map((e, i) => (i ? "" : dir) + name(e)))
  const oneCommand = t("Run one command", "Chạy một lệnh")
  const inPage = t("Use it in a page", "Dùng trong trang")
  const vueProp = (e: Example) => e.prop.replace(/^(\w+)=\{(.+)\}$/, ':$1="$2"')

  const dish = dishById.get("pho-bo"), vcb = bankById.get("vcb"), vcbMark = vcb?.logos.color
  const line = `/logos/${lineById.get("khue-van-cac")?.logo.file ?? "lines/khue-van-cac.svg"}`
  // Swift and Android draw the same four: a brand tile, a dish on its tile, a line icon in a colour, a tech logo.
  const native = (tech: string, ink: string): Shot[] => [
    tile("gs25"),
    { src: `/logos/${dish?.logos.icon.file ?? "dishes/pho-bo.svg"}`, w: 48, h: 48, round: "24%", bg: dish?.background },
    { src: line, w: 32, h: 32, ink },
    { src: techUrl({ id: tech }), w: 32, h: 32 },
  ]
  const nativeCaption = (tech: string) => t(`The GS25 tile, the phở bò dish, the Khuê Văn Các line icon and the logo of ${tech}`, `Tile GS25, món phở bò, line icon Khuê Văn Các và logo ${tech}`)

  return [
    {
      id: "react", name: "React", icon: techUrl({ id: "react" }), shots: added, caption: addedCaption,
      steps: [
        { title: oneCommand, file: "Terminal", code: "", run,
          note: t(`The command writes ${files((e) => `${e.file}.tsx`, "components/logos/")}. The logo is inside the file, so there is nothing else to copy or set up.`,
            `Lệnh ghi ${files((e) => `${e.file}.tsx`, "components/logos/")}. Logo nằm sẵn trong file, không cần chép hay cấu hình gì thêm.`) },
        { title: inPage, file: "page.tsx",
          code: `${ex.map((e) => `import { ${e.name} } from "@/components/logos/${e.file}";`).join("\n")}\n\n${ex.map((e) => `<${e.name} ${e.prop} />`).join("\n")}` },
      ],
    },
    {
      id: "vue", name: "Vue", icon: techUrl({ id: "vue" }), shots: added, caption: addedCaption,
      steps: [
        { title: oneCommand, file: "Terminal", code: "", run,
          note: t(`In a Vue project the same command writes ${files((e) => `${e.name}.vue`)}.`, `Trong dự án Vue, cùng lệnh đó ghi ${files((e) => `${e.name}.vue`)}.`) },
        { title: inPage, file: "App.vue",
          code: `<script setup>\n${ex.map((e) => `import ${e.name} from "@/components/logos/${e.name}.vue";`).join("\n")}\n</script>\n\n<template>\n${ex.map((e) => `  <${e.name} ${vueProp(e)} />`).join("\n")}\n</template>` },
      ],
    },
    {
      id: "svelte", name: "Svelte", icon: techUrl({ id: "svelte" }), shots: added, caption: addedCaption,
      steps: [
        { title: oneCommand, file: "Terminal", code: "", run,
          note: t(`In a Svelte project the same command writes ${files((e) => `${e.name}.svelte`)}.`, `Trong dự án Svelte, cùng lệnh đó ghi ${files((e) => `${e.name}.svelte`)}.`) },
        { title: inPage, file: "+page.svelte",
          code: `<script>\n${ex.map((e) => `  import ${e.name} from "$lib/components/logos/${e.name}.svelte";`).join("\n")}\n</script>\n\n${ex.map((e) => `<${e.name} ${e.prop} />`).join("\n")}` },
      ],
    },
    {
      id: "html", name: "HTML", icon: techUrl({ id: "html5" }),
      shots: [tile("gs25", 44), { src: `/logos/${vcbMark?.file ?? "banks/vcb.svg"}`, w: vcbMark ? Math.round((24 * vcbMark.width) / vcbMark.height) : 68, h: 24 }],
      caption: t("The GS25 tile and the Vietcombank wordmark", "Tile GS25 và logo chữ Vietcombank"),
      steps: [
        { title: t("Nothing to install", "Không cần cài gì"), file: "index.html",
          code: `<img src="${CDN}/logos/brands/gs25.png" width="44" alt="GS25">\n<img src="${CDN}/logos/banks/vcb.svg" height="24" alt="Vietcombank">`,
          note: t("Link the files straight from jsDelivr, pinned to a version. All the data is in one file: dist/meta.json.", "Dẫn file thẳng từ jsDelivr, ghim theo phiên bản. Toàn bộ dữ liệu nằm trong một file: dist/meta.json.") },
      ],
    },
    {
      id: "swift", name: "Swift", icon: techUrl({ id: "swift" }), shots: native("swift", "#FF9500"), caption: nativeCaption("Swift"),
      steps: [
        { title: t("Add the package", "Thêm package"), file: "Xcode", code: REPO, plain: true,
          note: t("In Xcode, choose File › Add Package Dependencies… and paste this address. For iOS 15, macOS 12, tvOS, watchOS and visionOS.", "Trong Xcode, chọn File › Add Package Dependencies… rồi dán địa chỉ này. Dùng cho iOS 15, macOS 12, tvOS, watchOS và visionOS.") },
        { title: t("Use it in a view", "Dùng trong view"), file: "ContentView.swift",
          code: 'import VNLogos\n\nBrandTile("gs25")\nDishLogo("pho-bo", size: 48, tile: true)\nLineIcon("khue-van-cac", size: 32, color: .orange)\nTechLogo("swift", size: 32)' },
      ],
    },
    {
      id: "android", name: "Android", icon: techUrl({ id: "android" }), shots: native("kotlin", "#A8541F"), caption: nativeCaption("Kotlin"),
      steps: [
        { title: t("Add the library", "Thêm thư viện"), file: "Gradle",
          code: `// settings.gradle.kts\ndependencyResolutionManagement {\n  repositories { maven("https://jitpack.io") }\n}\n\n// build.gradle.kts\nimplementation("com.github.RinNguyens:vnlogos:v${VERSION}")`,
          note: t("A Jetpack Compose library, from JitPack. Needs Android 5.0, minSdk 21.", "Thư viện Jetpack Compose, lấy từ JitPack. Cần Android 5.0, minSdk 21.") },
        { title: t("Use it in a screen", "Dùng trong màn hình"), file: "Screen.kt",
          code: 'import com.vnlogos.*\n\nBrandTile("gs25")\nDishLogo("pho-bo", tile = true)\nLineIcon("khue-van-cac", size = 32.dp, color = Color(0xFFA8541F))\nTechLogo("kotlin", size = 32.dp)' },
      ],
    },
    {
      id: "python", name: "Python", icon: techUrl({ id: "python" }), shots: [],
      text: '"/logos/banks/hsbc-mono.svg"\n"data:image/png;base64,..."\n\'<svg ... stroke="currentColor" ...\'',
      caption: t("What the three calls return, in order", "Giá trị ba hàm trả về, theo thứ tự"),
      steps: [
        { title: t("Install the package", "Cài gói"), file: "Terminal", code: "pip install vnlogos", shell: true,
          note: t("Needs Python 3.10 or later. The package holds every file, works offline and needs no other library.", "Cần Python 3.10 trở lên. Gói chứa sẵn mọi file, dùng được offline và không cần thư viện nào khác.") },
        { title: t("Call it in your code", "Gọi trong mã"), file: "logos.py",
          code: 'from vnlogos import data_uri, get_bank, get_line, inline_svg, logo_url\n\nlogo_url(get_bank("hsbc"), variant="mono")\ndata_uri(get_bank("vcb"))\ninline_svg(get_line("khue-van-cac"))' },
      ],
    },
    {
      id: "agent", name: t("AI agent", "Agent AI"), icon: techUrl({ id: "claude" }),
      shots: [{ src: `/logos/${vcb?.logos.round?.file ?? "banks/vcb-round.svg"}`, w: 40, h: 40, round: "50%" }],
      text: "npx vnlogos list --json vietcombank\nnpx vnlogos add vcb",
      caption: t("The two commands the agent runs, and the logo it adds", "Hai lệnh agent tự chạy, và logo nó thêm vào"),
      steps: [
        { title: t("Install the skill for your agent", "Cài skill cho agent"), file: "Terminal", code: "", run: "skill",
          note: t("The command writes .claude/skills/vnlogos/SKILL.md into the project. For Cursor or another agent, add --dir .cursor/skills or .agents/skills.", "Lệnh ghi .claude/skills/vnlogos/SKILL.md vào dự án. Với Cursor hay agent khác, thêm --dir .cursor/skills hoặc .agents/skills.") },
        { title: t("Say what you need", "Nói điều bạn cần"), file: t("Prompt", "Lời nhắn"), plain: true,
          code: t("Put the Vietcombank logo next to the card number", "Thêm logo Vietcombank cạnh số thẻ"),
          note: t("The agent looks the id up with the CLI and adds the real logo, instead of guessing an id or drawing one.", "Agent tự tra id bằng CLI rồi thêm đúng logo thật, thay vì đoán id hay tự vẽ.") },
      ],
    },
  ]
}

// A white card of the tray, and the heading of a step: a numbered ink disc and the title.
const CARD = "min-w-0 rounded-[27px] bg-card px-4 pt-[18px] pb-4"
const Disc = ({ children }: { children: ReactNode }) => (
  <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-primary text-[13px] leading-none text-primary-foreground">{children}</span>
)
// Inside a white card the code sits in a well, and wraps rather than scrolls: the card is narrow.
const CODE = "mt-3.5 [&>pre]:bg-well [&>pre]:whitespace-pre-wrap [&>pre]:[overflow-wrap:anywhere]"

function Picture({ s }: { s: Shot }) {
  const box: CSSProperties = { width: s.w, height: s.h, borderRadius: s.round, background: s.bg }
  if (s.ink) return <span className="mask-art block" style={{ ...maskVar(s.src), width: s.w, height: s.h, color: s.ink }} />
  return <img src={s.src} alt="" width={s.w} height={s.h} decoding="async" className="object-contain" style={box} />
}

export function QuickStart() {
  const t = useT()
  const all = stacks(t)
  const [pick, setPick] = useState(all[0].id)
  // The cards rise into place on a change, not on the first paint.
  const [moved, setMoved] = useState(false)
  const stack = all.find((s) => s.id === pick) ?? all[0]

  return (
    <section aria-label={t("Quick start", "Bắt đầu nhanh")} className="rounded-[34px] bg-muted p-2 leading-normal">
      <div className="rounded-[27px] bg-card px-5 pt-[18px] pb-5">
        <h3 id="quick-start-pick" className="mx-0.5 text-[17px] leading-6 font-bold">{t("What are you building with?", "Bạn đang làm với gì?")}</h3>
        <div role="group" aria-labelledby="quick-start-pick" className="mt-3 flex flex-wrap gap-1.5">
          {all.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === pick} onClick={() => { setMoved(moved || s.id !== pick); setPick(s.id) }}
              className="doc-pick flex h-11 items-center gap-[9px] rounded-full bg-muted pr-4 pl-[11px] text-[14.5px] font-semibold text-foreground transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-[pressed=false]:hover:bg-accent">
              <span className="grid size-[26px] place-items-center rounded-full bg-card"><img src={s.icon} alt="" width={17} height={17} className="size-[17px] object-contain" /></span>
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div key={stack.id} className={cn("mt-2 flex flex-wrap gap-2", moved && "doc-rise")}>
        <div className="flex min-w-0 flex-[2_1_460px] flex-col gap-2">
          {stack.steps.map((p, i) => (
            <div key={i} className={cn(CARD, "flex flex-auto flex-col")}>
              <p className="mx-1 flex items-center gap-2.5 text-base leading-[22px] font-bold"><Disc>{i + 1}</Disc>{p.title}</p>
              {p.run ? <PmRun className={CODE} args={p.run} /> : <CodeBlock className={CODE} title={p.file} code={p.code} plain={p.plain} shell={p.shell} />}
              {p.note && <p className="mx-1 mt-3 text-[13.5px] leading-[21px] text-pretty text-muted-foreground">{p.note}</p>}
            </div>
          ))}
        </div>
        <div className={cn(CARD, "flex flex-[1_1_250px] flex-col")}>
          <p className="mx-1 flex items-center gap-2.5 text-base leading-[22px] font-bold"><Disc><CheckIcon className="size-[15px]" strokeWidth={2.4} aria-hidden="true" /></Disc>{t("Result", "Kết quả")}</p>
          {/* Squared paper, with the pictures at the size the code asks for. The lines are a shade under the well in both themes. */}
          <div className="mt-3.5 flex min-h-[150px] flex-1 flex-col items-center justify-center gap-3.5 overflow-hidden rounded-[19px] bg-well bg-[image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [--grid:var(--muted)] dark:[--grid:var(--card)] bg-[size:16px_16px] bg-center p-4">
            {stack.shots.length > 0 && <div className="flex flex-wrap items-center justify-center gap-3.5 text-foreground">{stack.shots.map((s) => <Picture key={s.src} s={s} />)}</div>}
            {stack.text && <pre className="m-0 max-w-full rounded-[13px] bg-card px-[13px] py-[9px] font-mono text-xs leading-5 font-normal whitespace-pre-wrap text-foreground [overflow-wrap:anywhere]">{stack.text}</pre>}
          </div>
          <p className="mx-1 mt-3 text-[13.5px] leading-[21px] text-pretty text-muted-foreground">{stack.caption}</p>
        </div>
      </div>
    </section>
  )
}

/** "Go on": cards to the topics that follow, each an anchor of the page. `desc` is the line under the topic's name. */
export function GoOn({ links }: { links: { id: string; name: string; desc: string }[] }) {
  const t = useT()
  return (
    <nav aria-label={t("Go on", "Đi tiếp")} className="mt-10 leading-normal">
      <h3 className="mx-1 text-xl leading-[26px] font-bold tracking-[-.3px]">{t("Go on", "Đi tiếp")}</h3>
      <div className="mt-3.5 grid grid-cols-[repeat(auto-fill,minmax(min(230px,100%),1fr))] gap-2.5">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className="doc-go flex flex-col gap-1 rounded-[24px] bg-muted px-[18px] pt-4 pb-[17px] text-foreground no-underline outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <span className="flex items-center justify-between gap-2 text-[15.5px] leading-[22px] font-bold">{l.name}<ChevronRightIcon className="size-[17px] shrink-0" aria-hidden="true" /></span>
            <span className="text-[13.5px] leading-5 text-muted-foreground">{l.desc}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
