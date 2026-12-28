// A page per flag, /flags/<code>/ (/flags/vn/, /flags/gb-eng/), in the layout every logo page shares
// (components/logo/detail.tsx). On the stage its three shapes (4:3, square, round) on four grounds;
// beside it the facts (ISO codes, capital, colours), the code to use it, PNG at fixed sizes and the SVG
// source; under both, other flags of the same continent. The name is the one the page's language uses.
import { useState, type ReactNode } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import type { Entry } from "@/components/site/logo-card"
import { DOTTED, HexCopy } from "@/components/logo/controls"
import { dropArt } from "@/components/logo/copy-drop"
import { AboutPanel, DetailShell, FilesTray, HowToUse, InfoPanel, Near, Stage, VariantPicker, type UsePane } from "@/components/logo/detail"
import { cliPrints } from "@/components/logo/terminal"
import { Mini, Note, ReportLogo, copySvg, savePng, useFileText, type Bg } from "@/components/logo/parts"
import { frameworkPanes } from "@/components/logo/frameworks"
import { CDN, REPO, SHADCN, componentName } from "@/lib/data"
import { fileText } from "@/lib/actions"
import { flagFile, flagGroupName, flagHref, flagName, type Flag, type FlagVariant } from "@/lib/flag-file"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, imageLd, ogCard, seo } from "@/lib/seo"
import { flagByCode, flagGroupCount, flags } from "@/lib/flags"
import { cn } from "@/lib/utils"

const titleOf = (lang: Lang, f: Flag) => tFor(lang)(`${flagName(lang, f)} flag`, `Cờ ${flagName(lang, f)}`)
function descOf(lang: Lang, f: Flag) {
  const name = flagName(lang, f)
  return tFor(lang)(
    `The ${name} flag as SVG in three shapes: 4:3, square and round. Copy it, download it as SVG or PNG, or add it to a React, Vue or Svelte app.`,
    `Cờ ${name} dạng SVG, có ba dạng: 4:3, vuông và tròn. Chép, tải về SVG hoặc PNG, hoặc thêm vào app React, Vue, Svelte.`,
  )
}

export const Route = createFileRoute("/{-$lang}/flags/$code")({
  // The list is imported here, not read in the head: the loader and head stay in the main bundle.
  loader: async ({ params }) => {
    const flag = (await import("@/lib/flags")).flagByCode.get(params.code)
    if (!flag) throw notFound()
    return { flag }
  },
  head: ({ params, loaderData }) => {
    const f = loaderData?.flag
    if (!f) return {}
    const lang = toLang(params.lang), t = tFor(lang)
    const path = flagHref(f), description = descOf(lang, f), image = flagFile(f), title = titleOf(lang, f)
    return seo({ lang, path, title: t(`${flagName(lang, f)} flag vector (SVG, PNG) · vnlogos`, `Cờ ${flagName(lang, f)} vector (SVG, PNG) · vnlogos`), description, image: ogCard("flag", f.code),
      ld: { "@graph": [imageLd({ lang, path, name: title, description, image }), breadcrumbLd(lang, [[t("Country flags", "Quốc kỳ"), "flags/"], [title, path]])] } })
  },
  component: FlagRoute,
})

function FlagRoute() {
  const { code } = Route.useParams()
  // A new code remounts the page, so the switches start fresh.
  return <FlagPage key={code} f={flagByCode.get(code)!} />
}

function FlagPage({ f }: { f: Flag }) {
  const t = useT()
  const lang = useLang()
  const name = flagName(lang, f), title = titleOf(lang, f), group = flagGroupName(lang, f.group)
  const groupHref = `flags/?cat=${f.group}`
  const variants: [FlagVariant, string][] = [["icon", "4:3"], ["square", t("Square", "Vuông")], ["round", t("Round", "Tròn")]]
  const [v, setV] = useState<FlagVariant>("icon")
  const [bg, setBg] = useState<Bg>("light")
  const file = flagFile(f, v), src = file.slice(1)
  const text = useFileText(src)
  const drop = { ...dropArt({ kind: "flag", e: f }), name }
  const parent = f.parent ? flagByCode.get(f.parent) : undefined

  const infoRows = ([
    [t("Code", "Mã"), <code className="font-mono text-[13px] font-medium">{f.code}</code>],
    f.alpha3 && [t("ISO alpha-3 and number", "ISO ba chữ và số"), <code className="font-mono text-[13px] font-medium">{[f.alpha3, f.numeric].filter(Boolean).join(" · ")}</code>],
    [t("Group", "Nhóm"), <Mini to={groupHref}>{group}</Mini>],
    parent && [t("Part of", "Thuộc"), <Mini to={flagHref(parent)}>{flagName(lang, parent)}</Mini>],
    f.capital && [t("Capital", "Thủ đô"), <span lang="en">{f.capital}</span>],
    f.emoji && ["Emoji", f.emoji],
    [t("Colours", "Màu"), <>{f.colors.slice(0, 5).map((c) => <HexCopy key={c} hex={c} id={f.id} />)}</>],
    [t("Formats", "Định dạng"), "SVG, PNG"],
    [t("License", "Giấy phép"), <a href={`${REPO}/blob/main/THIRD_PARTY_NOTICES.md`} target="_blank" rel="noopener" className={DOTTED}>{t("Notices", "Ghi nguồn")}</a>],
  ].filter(Boolean)) as [ReactNode, ReactNode][]

  const comp = componentName(f.id, "flag")
  const own: [string, string | number][][] = [[["height", 32]], [["height", 32], ["variant", "round"]]]
  const usage = `import { ${comp} } from "@/components/logos/${f.id}";\n\n${own.map((u) => `<${[comp, ...u.map(([k, x]) => (typeof x === "number" ? `${k}={${x}}` : `${k}="${x}"`))].join(" ")} />`).join("\n")}`
  const pkgUse = `import { getFlag } from "vnlogos";\nimport { FlagIcon } from "vnlogos/react";\nimport flag from "vnlogos/flags/${f.code}.svg";\n\ngetFlag("${f.code}");\n<FlagIcon flag="${f.code}" height={32} />\n<FlagIcon flag="${f.code}" variant="round" height={32} />`
  const panes: UsePane[] = [
    { tab: "React", code: usage },
    ...frameworkPanes(t, { add: f.id, name: comp, own, pkg: ["FlagIcon", [[["flag", f.code], ["height", 32]]]] }),
    { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${f.id}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${f.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${f.id}</code>.`)} /> },
    { tab: t("Package", "Gói npm"), code: pkgUse, mark: "npm", install: true },
    { tab: "HTML", code: `<img\n  src="${CDN}${flagFile(f)}"\n  alt="${f.name}"\n  width="43" height="32"\n>` },
    { tab: "Markdown", code: `![${f.name}](${CDN}${flagFile(f)})` },
  ]
  const savePngAt = (n: number) => savePng({ src: file }, `${f.id}${v === "icon" ? "" : `-${v}`}-${n}.png`, n, f.id)
  const near: Entry[] = flags.filter((x) => x.code !== f.code && x.group === f.group).slice(0, 12).map((e) => ({ kind: "flag", e }))

  return (
    <DetailShell
      back={[[t("Country flags", "Quốc kỳ"), "flags/"], [group, groupHref]]}
      title={title} desc={descOf(lang, f)}
      stage={
        <Stage brand={f.colors.find((c) => c !== "#FFFFFF") ?? "#18181b"} bg={bg} setBg={setBg} brandLabel={t("Flag colour background", "Nền màu lá cờ")} note="SVG"
          switcher={<VariantPicker label={t("Variant", "Phiên bản")} value={v} onChange={setV} variants={variants.map(([key, label]) => ({ key, label }))} />}>
          <span key={v} className="lgx-in grid size-full place-items-center">
            <img className={cn("lg-flag", v !== "icon" && `is-${v}`)} src={file} alt={title} width={v === "icon" ? 320 : 240} height={240} />
          </span>
        </Stage>
      }
      side={<>
        <InfoPanel rows={infoRows} />
        <HowToUse id={f.id} art={drop} add={`add ${f.id}`} cdn={`${CDN}${file}`} panes={panes} printed={cliPrints(f.id, comp)} compact />
        <FilesTray id={f.id} art={drop} onSave={savePngAt} variant={variants.find(([k]) => k === v)?.[1]} svg={{ src, text, onCopy: () => copySvg(t, name, fileText(file), f.id, true) }}
          files={variants.map(([k, label]) => ({ label: `${label} SVG`, src: flagFile(f, k).slice(1) }))} />
        <ReportLogo id={`flags/${f.code}`} name={f.name} />
      </>}>
      <Near title={t(`More flags in ${group}`, `Cùng nhóm ${group}`)} more={t(`All ${flagGroupCount.get(f.group)}`, `Cả ${flagGroupCount.get(f.group)} lá cờ`)} to={groupHref} list={near} />
      <AboutPanel title={t(`About the ${name} flag`, `Về cờ ${name}`)}
        use={t(`Use it in React, Vue, Svelte or plain HTML through the npm package, the CLI or the CDN: npx vnlogos add ${f.id}.`, `Dùng trong React, Vue, Svelte hoặc HTML thuần qua gói npm, CLI hoặc CDN: npx vnlogos add ${f.id}.`)}
        note={t(
          <>The drawing comes from <a href="https://thesvg.org/collection/flags">thesvg.org</a>, under <a href={`${REPO}/blob/main/THIRD_PARTY_NOTICES.md`}>an open licence</a>. A flag stands for a place, not for a language: in a language menu, write the language's name too.</>,
          <>Hình cờ lấy từ <a href="https://thesvg.org/collection/flags">thesvg.org</a>, theo <a href={`${REPO}/blob/main/THIRD_PARTY_NOTICES.md`}>giấy phép mở</a>. Lá cờ đại diện cho một nơi, không đại diện cho một ngôn ngữ: trong menu chọn ngôn ngữ, hãy ghi cả tên ngôn ngữ.</>,
        )} />
    </DetailShell>
  )
}
