// A page per tech logo: /tech/<id>/ for every language, framework and dev tool in the Công nghệ set,
// in the layout every logo page shares (components/logo/detail.tsx). Preview each version (colour,
// one colour, for dark backgrounds) on four grounds, the facts, the code to use it (npx vnlogos add,
// the package's <TechLogo>, Vue, Svelte, Swift, Kotlin, shadcn, a CDN link), the SVG source, PNG at
// fixed sizes, and other logos from the same group. Back links go to the Công nghệ tab of /logos/.
// A logo in a tech company's ecosystem (Gmail in Google's) shows the Family chip that opens it.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowUpRightIcon, CopyIcon, DownloadIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CodeTabs } from "@/components/site/code"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { AboutPanel, DetailShell, FileRow, HowToUse, MetaChip, MetaId, Near, Panel, PngExport, Rows, Stage, VariantPicker, useLine } from "@/components/logo/detail"
import { CanvasTools, Mini, Note, ReportLogo, SideCta, SvgSource, copySvg, saveSvg, savePng, siteLabel, useFileText, type Bg } from "@/components/logo/parts"
import { frameworkPanes, nativePanes, type NativeArg } from "@/components/logo/frameworks"
import { FamilyChip } from "@/components/logo/family"
import { CDN, SHADCN, VERSION, componentName, groupHref as ecoHref, groupIds, groupsOf, maskVar, memberOf } from "@/lib/data"
import { count, fileText } from "@/lib/actions"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, imageLd, ogCard, seo } from "@/lib/seo"
import { cn } from "@/lib/utils"
import { techById, techCatCount, techCatName, techs } from "@/lib/tech"
import { techCatHref, techUrl, type Tech, type TechVariant } from "@/lib/tech-file"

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
    return seo({ lang, path, title: t(`${l.name} logo vector (SVG, PNG) · vnlogos`, `Logo ${l.name} vector (SVG, PNG) · vnlogos`), description, image: ogCard("tech", l.id),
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

  type V = TechVariant | "round"
  const variants: [V, string][] = [["icon", t("Default", "Mặc định")], ["round", t("Round", "Tròn")]]
  if (l.mono) variants.push(["mono", t("Mono", "Một màu")])
  if (l.dark) variants.push(["dark", t("Dark", "Nền tối")])
  const [v, setV] = useState<V>("icon")
  const [bg, setGround] = useState<Bg>("light")
  // Until a ground is picked by hand, the dark version sits on black and the others on white.
  const picked = useRef(false)
  const setBg = (b: Bg) => { picked.current = true; setGround(b) }
  useEffect(() => { if (!picked.current) setGround(v === "dark" ? "dark" : "light") }, [v])

  const round = v === "round"
  const file = techUrl(l, round ? "icon" : v)
  const src = file.replace(/^\//, "")
  const text = useFileText(src)
  // The round icon: the colour logo on a white disc, 512 × 512, made here from the logo's own file.
  const roundSvg = async () => {
    const inner = btoa(unescape(encodeURIComponent(await fileText(file))))
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><circle cx="256" cy="256" r="256" fill="#fff"/><image x="108" y="108" width="296" height="296" href="data:image/svg+xml;base64,${inner}"/></svg>`
  }
  const svgNow = async () => (round ? roundSvg() : fileText(file))
  const copyNow = () => copySvg(t, l.name, svgNow(), id)

  const first = l.categories[0]
  const tab = "logos/tech/"
  // Its ecosystem, the one it heads first (Google's page is Google's, Gmail's is Google's too).
  const eco = groupsOf(id).at(0)
  const groupHref = `${tab}?cat=${first}`
  const infoRows: [ReactNode, ReactNode][] = [
    [t("Category", "Danh mục"), <span className="flex flex-wrap justify-end gap-1.5">{l.categories.map((c) => <Mini key={c} to={`${tab}?cat=${c}`}>{techCatName(lang, c)}</Mini>)}</span>],
    ...(eco ? [[t("Ecosystem", "Hệ sinh thái"), <Mini to={ecoHref(eco)}>{eco.name}</Mini>] as [ReactNode, ReactNode]] : []),
    [t("License", "Giấy phép"), <SiteLink to="legal/" className="hover:underline hover:underline-offset-3">{t("Trademark", "Nhãn hiệu")}</SiteLink>],
    [t("Variants", "Biến thể"), String(variants.length)],
  ]
  const linkRows: [ReactNode, ReactNode][] = l.guidelines
    ? [[t("Brand guidelines", "Hướng dẫn thương hiệu"), <a href={l.guidelines} rel="noopener" target="_blank" className="inline-flex items-center gap-[5px] hover:underline hover:underline-offset-3">{siteLabel(l.guidelines)} <ArrowUpRightIcon className="size-[13px]" /></a>]]
    : []

  const name = componentName(l.id)
  const ink = "#ffffff"
  const own: [string, string | number][][] = [[["size", 48]],
    ...(l.mono ? [[["variant", "mono"], ["color", ink]] as [string, string][]] : []),
    ...(l.dark ? [[["variant", "dark"]] as [string, string][]] : [])]
  const usage = `import { ${name} } from "@/components/logos/${l.id}";\n\n${own.map((u) => `<${[name, ...u.map(([k, x]) => (typeof x === "number" ? `${k}={${x}}` : `${k}="${x}"`))].join(" ")} />`).join("\n")}`
  const pkgUse = `import { getTech } from "vnlogos";\nimport { TechLogo } from "vnlogos/react";\nimport logo from "vnlogos/tech/${l.id}.svg";\n\ngetTech("${l.id}");\n<TechLogo tech="${l.id}" size={48} />${l.mono ? `\n<TechLogo tech="${l.id}" variant="mono" color="${ink}" />` : ""}`
  const html = `<img src="${CDN}/logos/tech/${l.id}.svg"\n     width="48" height="48" alt="${l.name}">`
  const panes = [
    { tab: "React", code: usage },
    ...frameworkPanes(t, { add: l.id, name, own, pkg: ["TechLogo", [[["tech", l.id], ["size", 48]]]] }),
    ...nativePanes(t, { view: "TechLogo", id: l.id, version: VERSION, uses: [[["size", "dp", 48]], ...(l.mono ? [[["variant", "variant", "TechLogoVariant.Mono"], ["color", "color", ink]] as NativeArg[]] : [])] }),
    { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${l.id}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${l.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${l.id}</code>.`)} /> },
    { tab: t("Package", "Gói npm"), code: pkgUse },
    { tab: "HTML", code: html },
    { tab: "Markdown", code: `![${l.name}](${CDN}/logos/tech/${l.id}.svg)` },
  ]
  const savePngAt = (n: number) => (round ? roundSvg().then((svg) => savePng({ text: svg }, `${l.id}-round-${n}.png`, n, id)) : savePng({ src: file }, `${l.id}${v === "icon" ? "" : `-${v}`}-${n}.png`, n, id))

  // The art of a version: the colour file, the one-colour one as a mask in ink, the dark one on black.
  const artOf = (k: V, small?: boolean) => k === "round"
    ? <span className={cn("grid place-items-center rounded-full bg-white", small ? "size-[40px]" : "lg-tech-round")}><img className="size-[58%] object-contain" src={techUrl(l)} alt={small ? "" : t(`${l.name} round logo`, `Logo tròn ${l.name}`)} /></span>
    : k === "mono"
    ? <i className={cn("mask-art block", small ? "size-[40px] text-foreground" : "lg-tech lg-tech-mask")} style={maskVar(techUrl(l, "mono"))} role={small ? undefined : "img"} aria-label={small ? undefined : t(`${l.name} logo in one colour`, `Logo ${l.name} một màu`)} />
    : <img className={small ? "size-[40px] object-contain" : "lg-tech"} src={techUrl(l, k)} alt={small ? "" : t(`${l.name} logo`, `Logo ${l.name}`)} width={small ? 40 : 200} height={small ? 40 : 200} />
  const near: Entry[] = techs.filter((x) => x.id !== l.id && x.categories.includes(first)).slice(0, 12).map((x) => ({ kind: "tech", e: x }))

  return (
    <DetailShell
      back={[[t("Tech", "Công nghệ"), tab], [techCatName(lang, first), groupHref]]}
      title={l.name} desc={descOf(lang, l, groups)} website={l.website}
      meta={<>{eco && <FamilyChip group={eco} current={id} />}<MetaId>{l.id}</MetaId>{l.categories.map((c) => <MetaChip key={c} to={`${tab}?cat=${c}`}>{techCatName(lang, c)}</MetaChip>)}</>}
      actions={<>
        <Button variant="outline" className="h-10 gap-2 px-3.5" onClick={copyNow}><CopyIcon />{t("Copy SVG", "Chép SVG")}</Button>
        <Button asChild className="h-10 gap-2 px-4">
          {round
            ? <button type="button" onClick={() => roundSvg().then((x) => saveSvg(x, `${l.id}-round.svg`, id))}><DownloadIcon />{t("Download SVG", "Tải SVG")}</button>
            : <a href={file} download={file.split("/").pop()} onClick={() => count("download", id)}><DownloadIcon />{t("Download SVG", "Tải SVG")}</a>}
        </Button>
      </>}
      stage={
        <Stage id={id} brand={brand} hex={hex} bg={bg} setBg={setBg} brandLabel={t("Brand colour background", "Nền màu thương hiệu")}
          tools={<CanvasTools name={l.name} id={id} svg={svgNow} cdnFile={src.replace(/^logos\//, "")} download={file} />}>
          <span key={v} className="lgx-in grid size-full place-items-center">{artOf(v)}</span>
        </Stage>
      }
      side={<>
        <Panel pad={false}><Rows rows={infoRows} /></Panel>
        {linkRows.length > 0 && <Panel pad={false}><Rows rows={linkRows} /></Panel>}
        <SideCta title={t("Missing a logo?", "Thiếu logo?")} text={t("Ask for a language, framework or tool and we will add it.", "Yêu cầu một ngôn ngữ, framework hay công cụ, chúng tôi sẽ thêm vào.")} link={t("Request a logo", "Gửi yêu cầu")} to="request/" />
        <ReportLogo id={`tech/${l.id}`} name={l.name} />
      </>}>
      {variants.length > 1 && (
        <Panel className="lgx-reveal" title={t("Variants", "Biến thể")}>
          <VariantPicker label={t("Variant", "Phiên bản")} value={v} onChange={setV}
            variants={variants.map(([k, label]) => ({ key: k, label, art: <span className={cn("grid size-full place-items-center", k === "dark" ? "bg-[#0c0c0e]" : "bg-white", k === "mono" && "text-[#111]")}>{artOf(k, true)}</span> }))} />
        </Panel>
      )}
      <HowToUse add={`add ${l.id}`} cdn={`${CDN}/logos/tech/${l.id}.svg`} />
      <div className="lgx-reveal grid min-w-0 gap-3 xl:grid-cols-2">
        <CodeTabs className="flex min-h-[260px] min-w-0 flex-col [&>pre]:flex-1 [&>pre]:whitespace-pre-wrap [&>pre]:[overflow-wrap:anywhere]" panes={panes} />
        <SvgSource id={id} src={src} text={text} onCopy={copyNow} />
      </div>
      <Panel className="lgx-reveal" title={t("Export PNG", "Xuất PNG")} aside={<span className="text-[12px] text-muted-foreground">{variants.find(([k]) => k === v)?.[1]}</span>}>
        <PngExport onSave={savePngAt} preview={round ? <span className="grid size-full place-items-center rounded-full bg-white"><img src={file} alt="" className="size-[58%] object-contain" /></span> : <img src={file} alt="" className="size-full object-contain" />} />
        <FileRow id={id} files={variants.filter(([k]) => k !== "round").map(([k, label]) => ({ label: `${label} SVG`, src: techUrl(l, k as TechVariant).replace(/^\//, "") }))} />
      </Panel>
      {eco && <Near title={t(`${eco.name} ecosystem`, `Hệ sinh thái ${eco.name}`)} more={t("See the ecosystem", "Xem hệ sinh thái")} to={ecoHref(eco)} list={groupIds(eco).filter((x) => x !== id).slice(0, 12).map(memberOf)} />}
      <Near title={t(`More in ${techCatName(lang, first)}`, `Thêm trong ${techCatName(lang, first)}`)} more={t(`All ${techCatCount.get(first)}`, `Cả ${techCatCount.get(first)} logo`)} to={groupHref} list={near} />
      <AboutPanel title={t(`About the ${l.name} logo`, `Về logo ${l.name}`)} use={useLine(t, l.id)} note={t(
        <>{l.name} and its logo are trademarks of their owner. vnlogos is not affiliated with or endorsed by {l.name}; the logo is here to identify the project or company. Follow the owner's brand guidelines.</>,
        <>{l.name} và logo của nó là nhãn hiệu của chủ sở hữu. vnlogos không liên kết với và không được {l.name} bảo trợ; logo ở đây để nhận ra dự án hay công ty đó. Hãy theo hướng dẫn thương hiệu của chủ sở hữu.</>,
      )} />
    </DetailShell>
  )
}
