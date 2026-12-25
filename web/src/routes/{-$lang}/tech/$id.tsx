// A page per tech logo: /tech/<id>/ for every language, framework and dev tool in the Công nghệ set,
// in the layout every logo page shares (components/logo/detail.tsx). On the stage each version
// (as it is or round; in colour, one colour, or for dark backgrounds) on four grounds; beside it the
// facts, the code to use it (npx vnlogos add, the package's <TechLogo>, Vue, Svelte, Swift, Kotlin,
// shadcn, a CDN link), PNG at fixed sizes and the SVG source; under both, other logos from the same
// group. Back links go to the Công nghệ tab of /logos/.
// A logo in a tech company's ecosystem (Gmail in Google's) shows the Family chip that opens it.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowUpRightIcon, DownloadIcon, InfoIcon } from "lucide-react"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { CopyLabel, DOTTED, HexCopy, TRAY_BUTTON } from "@/components/logo/controls"
import { AboutPanel, DetailShell, FileRow, HowToUse, Near, Panel, PngExport, Rows, Stage, VariantPicker, useLine, type UsePane } from "@/components/logo/detail"
import { Mini, Note, ReportLogo, Seg, SideCta, SvgSource, copySvg, savePng, siteLabel, useFileText, type Bg } from "@/components/logo/parts"
import { frameworkPanes, nativePanes, type NativeArg } from "@/components/logo/frameworks"
import { FamilyChip } from "@/components/logo/family"
import { CDN, SHADCN, VERSION, banks, brands, componentName, groupHref as ecoHref, groupIds, groupsOf, maskVar, memberOf } from "@/lib/data"
import { count, downloadClick, fileText } from "@/lib/actions"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, imageLd, ogCard, seo } from "@/lib/seo"
import { cn } from "@/lib/utils"
import { techById, techCatCount, techCatName, techs } from "@/lib/tech"
import { techCatHref, techFile, techUrl, type Tech, type TechVariant } from "@/lib/tech-file"

/** `groups`: its groups' names, from the loader (the head can't reach @/lib/tech, see below). */
function descOf(lang: Lang, l: Tech, groups: string) {
  const t = tFor(lang)
  const vers = 1 + Number(l.mono) + Number(l.dark)
  return t(
    `The ${l.name} logo (${groups}) as SVG${vers > 1 ? ` in ${vers} versions: colour${l.mono ? ", one colour" : ""}${l.dark ? ", for dark backgrounds" : ""}` : ""}. Copy it, download it as SVG or PNG, or add it to a React, Vue, Svelte, Swift or Android app.`,
    `Logo ${l.name} (${groups}) dạng SVG${vers > 1 ? `, ${vers} phiên bản: màu${l.mono ? ", một màu" : ""}${l.dark ? ", cho nền tối" : ""}` : ""}. Chép, tải về SVG hoặc PNG, hoặc thêm vào app React, Vue, Svelte, Swift hay Android.`,
  )
}

export const Route = createFileRoute("/{-$lang}/tech/$id")({
  // The tech data is imported here, not at the top: the loader and head stay in the main bundle,
  // which every page loads, and the logo and its groups reach the head through the loader's data.
  loader: async ({ params }) => {
    const data = await import("@/lib/tech")
    const l = data.techById.get(params.id)
    if (!l) throw notFound()
    const lang: Lang = toLang(params.lang)
    const first = l.categories[0]
    return {
      tech: l, groups: l.categories.map((c) => data.techCatName(lang, c).toLowerCase()).join(tFor(lang)(" and ", " và ")),
      // Its first group's page is the middle step of the breadcrumb.
      first: first ? { slug: first, name: data.techCatName(lang, first) } : null,
    }
  },
  head: ({ params, loaderData }) => {
    const lang: Lang = toLang(params.lang)
    const l = loaderData?.tech
    if (!l) return {}
    const t = tFor(lang)
    const path = `tech/${l.id}/`, description = descOf(lang, l, loaderData.groups), image = techUrl(l)
    // A brand or bank of the same name (AEON the shops, Marvel the films) has this title already: the group tells them apart.
    const taken = loaderData.first && [...brands, ...banks].some((b) => b.name.toLowerCase() === l.name.toLowerCase())
    const name = taken ? `${l.name} (${loaderData.first!.name})` : l.name
    return seo({ lang, path, title: t(`${name} logo vector (SVG, PNG) · vnlogos`, `Logo ${name} vector (SVG, PNG) · vnlogos`), description, image: ogCard("tech", l.id),
      ld: { "@graph": [imageLd({ lang, path, name: t(`${l.name} logo`, `Logo ${l.name}`), description, image }), breadcrumbLd(lang, [...(loaderData.first ? [[loaderData.first.name, techCatHref(loaderData.first.slug)] as [string, string]] : []), [t(`${l.name} logo`, `Logo ${l.name}`), path]])] } })
  },
  component: TechRoute,
})

function TechRoute() {
  const { id } = Route.useParams()
  // A new id remounts the page, so the switches start fresh.
  return <TechPage key={id} l={techById.get(id)!} />
}

function TechPage({ l }: { l: Tech }) {
  const t = useT()
  const lang = useLang()
  const { groups } = Route.useLoaderData()
  const id = `tech:${l.id}`
  const hex = l.hex?.toUpperCase() ?? null
  const brand = hex ?? "#18181b"

  const variants: [TechVariant, string][] = [["icon", t("Default", "Mặc định")], ["round", t("Round", "Tròn")]]
  if (l.mono) variants.push(["mono", t("Mono", "Một màu")])
  if (l.dark) variants.push(["dark", t("Dark", "Nền tối")])
  const [v, setV] = useState<TechVariant>("icon")
  const [bg, setGround] = useState<Bg>("light")
  // Until a ground is picked by hand, the dark version sits on black and the others on white.
  const picked = useRef(false)
  const setBg = (b: Bg) => { picked.current = true; setGround(b) }
  useEffect(() => { if (!picked.current) setGround(v === "dark" ? "dark" : "light") }, [v])

  const file = techUrl(l, v)
  const src = file.replace(/^\//, "")
  const text = useFileText(src)
  const copyNow = () => copySvg(t, l.name, fileText(file), id)

  const first = l.categories[0]
  const tab = "logos/tech/"
  // Its ecosystem, the one it heads first (Google's page is Google's, Gmail's is Google's too).
  const eco = groupsOf(id).at(0)
  const groupHref = `${tab}?cat=${first}`
  const outLink = (url: string) => <a href={url} rel="noopener" target="_blank" className={cn(DOTTED, "inline-flex items-center gap-1")}>{siteLabel(url)} <ArrowUpRightIcon className="size-[13px] flex-none" aria-hidden="true" /></a>
  const infoRows = ([
    ["ID", <code className="font-mono text-[13px] font-medium">{l.id}</code>],
    [t("Category", "Danh mục"), <>{l.categories.map((c, i) => <span key={c}><Mini to={`${tab}?cat=${c}`}>{techCatName(lang, c)}</Mini>{i < l.categories.length - 1 && ","}</span>)}</>],
    eco && [t("Ecosystem", "Hệ sinh thái"), <Mini to={ecoHref(eco)}>{eco.name}</Mini>],
    hex && [t("Colour", "Màu"), <HexCopy hex={hex} id={id} />],
    l.aliases.length > 0 && [t("Other names", "Tên khác"), l.aliases.join(", ")],
    l.website && [t("Website", "Trang chủ"), outLink(l.website)],
    l.guidelines && [t("Brand guidelines", "Hướng dẫn thương hiệu"), outLink(l.guidelines)],
    [t("Formats", "Định dạng"), "SVG, PNG"],
    [t("License", "Giấy phép"), <SiteLink to="legal/" className={DOTTED}>{t("Trademark", "Nhãn hiệu")}</SiteLink>],
    [t("Variants", "Biến thể"), String(variants.length)],
  ].filter(Boolean)) as [ReactNode, ReactNode][]
  // The switch on the stage picks the shape; the one under it, the version's colours (always the default shape).
  const shape: TechVariant = v === "round" ? "round" : "icon"
  const shapes = variants.filter(([k]) => k === "icon" || k === "round")
  const inks: [TechVariant, string][] = [["icon", t("Colour", "Màu gốc")], ...variants.filter(([k]) => k === "mono" || k === "dark")]

  const name = componentName(l.id)
  const ink = "#ffffff"
  const own: [string, string | number][][] = [[["size", 48]],
    ...(l.mono ? [[["variant", "mono"], ["color", ink]] as [string, string][]] : []),
    ...(l.dark ? [[["variant", "dark"]] as [string, string][]] : [])]
  const usage = `import { ${name} } from "@/components/logos/${l.id}";\n\n${own.map((u) => `<${[name, ...u.map(([k, x]) => (typeof x === "number" ? `${k}={${x}}` : `${k}="${x}"`))].join(" ")} />`).join("\n")}`
  const pkgUse = `import { getTech } from "vnlogos";\nimport { TechLogo } from "vnlogos/react";\nimport logo from "vnlogos/tech/${l.id}.svg";\n\ngetTech("${l.id}");\n<TechLogo tech="${l.id}" size={48} />${l.mono ? `\n<TechLogo tech="${l.id}" variant="mono" color="${ink}" />` : ""}`
  const html = `<img src="${CDN}/logos/tech/${l.id}.svg"\n     width="48" height="48" alt="${l.name}">`
  const panes: UsePane[] = [
    { tab: "React", code: usage },
    ...frameworkPanes(t, { add: l.id, name, own, pkg: ["TechLogo", [[["tech", l.id], ["size", 48]]]] }),
    ...nativePanes(t, { view: "TechLogo", id: l.id, version: VERSION, uses: [[["size", "dp", 48]], ...(l.mono ? [[["variant", "variant", "TechLogoVariant.Mono"], ["color", "color", ink]] as NativeArg[]] : [])] }),
    { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${l.id}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${l.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${l.id}</code>.`)} /> },
    { tab: t("Package", "Gói npm"), code: pkgUse, mark: "npm", install: true },
    { tab: "HTML", code: html },
    { tab: "Markdown", code: `![${l.name}](${CDN}/logos/tech/${l.id}.svg)` },
  ]
  const savePngAt = (n: number) => savePng({ src: file }, `${l.id}${v === "icon" ? "" : `-${v}`}-${n}.png`, n, id)

  // The art of a version: the colour file, the one-colour one as a mask in ink, the dark one on black.
  const art = v === "round"
    ? <img className="lg-tech lg-tech-round" src={techUrl(l, "round")} alt={t(`${l.name} round logo`, `Logo tròn ${l.name}`)} width={200} height={200} />
    : v === "mono"
    ? <i className="mask-art lg-tech lg-tech-mask block" style={maskVar(techUrl(l, "mono"))} role="img" aria-label={t(`${l.name} logo in one colour`, `Logo ${l.name} một màu`)} />
    : <img className="lg-tech" src={techUrl(l, v)} alt={t(`${l.name} logo`, `Logo ${l.name}`)} width={200} height={200} />
  const near: Entry[] = techs.filter((x) => x.id !== l.id && x.categories.includes(first)).slice(0, 12).map((x) => ({ kind: "tech", e: x }))

  return (
    <DetailShell
      back={[[t("Tech", "Công nghệ"), tab], [techCatName(lang, first), groupHref]]}
      title={l.name} desc={descOf(lang, l, groups)}
      meta={eco && <FamilyChip group={eco} current={id} />}
      stage={
        <Stage brand={brand} bg={bg} setBg={setBg} brandLabel={t("Brand colour background", "Nền màu thương hiệu")} note="SVG"
          switcher={<VariantPicker label={t("Variant", "Phiên bản")} value={shape} onChange={setV} variants={shapes.map(([key, label]) => ({ key, label }))} />}
          aside={inks.length > 1 && <Seg bare size="lg" label={t("Colour", "Màu")} value={v === "mono" || v === "dark" ? v : "icon"} onChange={(k) => setV(k === "icon" ? shape : k)} options={inks} />}>
          <span key={v} className="lgx-in grid size-full place-items-center">{art}</span>
        </Stage>
      }
      side={<>
        <Panel pad={false} title={t("Information", "Thông tin")} icon={<InfoIcon aria-hidden="true" />}><Rows rows={infoRows} /></Panel>
        <HowToUse id={id} add={`add ${l.id}`} cdn={`${CDN}${techFile(l, v)}`} panes={panes} />
        <section aria-label={t("Download", "Tải về")} className="rounded-[26px] bg-muted p-2">
          <PngExport onSave={savePngAt} variant={v === "icon" ? undefined : variants.find(([k]) => k === v)?.[1]}>
            <CopyLabel label={t("Copy SVG", "Chép SVG")} onCopy={copyNow} className="flex-[1_1_auto]" />
            <a className={cn(TRAY_BUTTON, "flex-[1_1_auto]")} href={file} download={file.split("/").pop()} onClick={(e) => { downloadClick(e, file.split("/").pop()!); count("download", id) }}><DownloadIcon aria-hidden="true" />{t("Download SVG", "Tải SVG")}</a>
          </PngExport>
          <FileRow id={id} files={variants.map(([k, label]) => ({ label: `${label} SVG`, src: techUrl(l, k).replace(/^\//, "") }))} />
        </section>
        <SvgSource className="h-[300px] min-h-0 md:h-[320px] md:min-h-0" id={id} src={src} text={text} onCopy={() => { void copyNow() }} />
        <SideCta title={t("Missing a logo?", "Thiếu logo?")} text={t("Ask for a language, framework or tool and we will add it.", "Yêu cầu một ngôn ngữ, framework hay công cụ, chúng tôi sẽ thêm vào.")} link={t("Request a logo", "Gửi yêu cầu")} to="request/" />
        <ReportLogo id={`tech/${l.id}`} name={l.name} />
      </>}>
      {eco && <Near title={t(`${eco.name} ecosystem`, `Hệ sinh thái ${eco.name}`)} more={t("See the ecosystem", "Xem hệ sinh thái")} to={ecoHref(eco)} list={groupIds(eco).filter((x) => x !== id).slice(0, 12).map(memberOf)} />}
      <Near title={t(`More in ${techCatName(lang, first)}`, `Thêm trong ${techCatName(lang, first)}`)} more={t(`All ${techCatCount.get(first)}`, `Cả ${techCatCount.get(first)} logo`)} to={groupHref} list={near} />
      <AboutPanel title={t(`About the ${l.name} logo`, `Về logo ${l.name}`)} use={useLine(t, l.id)} note={t(
        <>{l.name} and its logo are trademarks of their owner. vnlogos is not affiliated with or endorsed by {l.name}; the logo is here to identify the project or company. Follow the owner's brand guidelines.</>,
        <>{l.name} và logo của nó là nhãn hiệu của chủ sở hữu. vnlogos không liên kết với và không được {l.name} bảo trợ; logo ở đây để nhận ra dự án hay công ty đó. Hãy theo hướng dẫn thương hiệu của chủ sở hữu.</>,
      )} />
    </DetailShell>
  )
}
