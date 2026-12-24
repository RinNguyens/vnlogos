// A page per line icon: /icons/<id>/, in the layout every logo page shares (components/logo/detail.tsx).
// Preview at 24, 48 or 128 px on four grounds with the Customise panel (stroke colour, drop shadow)
// under it, facts, the code to use it, the SVG source, PNG at fixed sizes and icons from the same place.
import { useState, type ReactNode } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { CopyIcon, DownloadIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AdSlot } from "@/components/site/ad-slot"
import { CodeTabs } from "@/components/site/code"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { AboutPanel, DetailShell, HowToUse, MetaChip, MetaId, Near, Panel, PngExport, Rows, Stage } from "@/components/logo/detail"
import { CanvasTools, Mini, Note, Seg, SideCta, SvgSource, copySvg, savePng, saveSvg, type Bg } from "@/components/logo/parts"
import { frameworkPanes, nativePanes } from "@/components/logo/frameworks"
import { isTuned, lineGlyph, publicText, tuneJsx, tunePreview, tuneSvg } from "@/components/logo/svg"
import { TunePanel, useTune } from "@/components/logo/tune"
import { CDN, REGION, REGION_LONG, SHADCN, VERSION, bankById, brandById, camel, componentFile, componentName, dishById, provinceHref, setPage, shortProvince, type Line } from "@/lib/data"
import { lineById, lines } from "@/lib/lines"
import { count } from "@/lib/actions"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, imageLd, ogCard, seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

function descOf(lang: Lang, l: Line) {
  const t = tFor(lang)
  const prov = shortProvince(l)
  if (l.region === "ca-nuoc")
    return t(`${l.name} is a line icon from the ${prov} set${l.place ? ` (${l.place})` : ""}, for all of Vietnam. It is a 24 × 24 stroke drawing in currentColor on the same grid as Lucide, MIT licensed: copy the SVG, download it, or add it to a React app.`,
      `${l.name} là line icon trong bộ ${prov}${l.place ? ` (${l.place})` : ""}, dùng cho cả nước. Nét vẽ 24 × 24 bằng currentColor, cùng lưới với Lucide, giấy phép MIT: chép SVG, tải về hoặc thêm vào app React.`)
  const where = [...new Set([l.place, l.oldProvince].filter(Boolean))].join(", ")
  const now = prov !== l.oldProvince ? t(` (now part of ${prov})`, ` (nay thuộc ${prov})`) : ""
  return t(`${l.name} is a line icon from ${where}${now}, in ${REGION_LONG(lang)[l.region]}. It is a 24 × 24 stroke drawing in currentColor on the same grid as Lucide, MIT licensed: copy the SVG, download it, or add it to a React app.`,
    `${l.name} là line icon về ${where}${now}, ${REGION_LONG(lang)[l.region]}. Nét vẽ 24 × 24 bằng currentColor, cùng lưới với Lucide, giấy phép MIT: chép SVG, tải về hoặc thêm vào app React.`)
}

export const Route = createFileRoute("/{-$lang}/icons/$id")({
  // The line data is imported here, not at the top: the loader and head stay in the main bundle,
  // and the icon reaches the head through the loader's data.
  loader: async ({ params }) => {
    const l = (await import("@/lib/lines")).lineById.get(params.id)
    if (!l) throw notFound()
    return { line: l, svg: await publicText(`logos/${l.logo.file}`) }
  },
  head: ({ params, loaderData }) => {
    const lang: Lang = toLang(params.lang)
    const l = loaderData?.line
    if (!l) return {}
    const path = `icons/${l.id}/`, description = descOf(lang, l)
    return seo({ lang, path, title: tFor(lang)(`${l.name} line icon · SVG and React · vnlogos`, `Line icon ${l.name} · SVG và React · vnlogos`), description, image: ogCard("icon", l.id),
      ld: { "@graph": [imageLd({ lang, path, name: l.name, description, image: `logos/${l.logo.file}`, own: true }), breadcrumbLd(lang, [[tFor(lang)("Line icons", "Line icon"), "icons/"], ...(l.region === "ca-nuoc" ? [] : [[shortProvince(l), provinceHref(l.province)] as [string, string]]), [l.name, path]])] } })
  },
  component: () => {
    const { id } = Route.useParams()
    const { svg } = Route.useLoaderData()
    return <IconPage key={id} l={lineById.get(id)!} svg={svg} />
  },
})

function IconPage({ l, svg }: { l: Line; svg: string }) {
  const t = useT()
  const lang = useLang()
  const name = componentName(l.id, "line"), file = componentFile(l.id, "line")
  const prov = shortProvince(l)
  const src = `logos/${l.logo.file}`
  const clash = bankById.has(l.id) || brandById.has(l.id) || dishById.has(l.id) ? " --lines" : ""
  const [T, setTune] = useTune()
  const [bg, setBg] = useState<Bg>("light")
  const [size, setSize] = useState<24 | 48 | 128>(128)
  const tuned = isTuned(T)
  // What Copy SVG, the downloads and the source panel give out.
  const out = tuneSvg(svg, T, l.id)
  const copyNow = () => copySvg(t, l.name, Promise.resolve(out), `line:${l.id}`)
  const download = (e: React.MouseEvent) => {
    if (!tuned) return count("download", `line:${l.id}`)
    e.preventDefault()
    saveSvg(out, `${l.id}.svg`, `line:${l.id}`)
  }

  const provHref = l.region === "ca-nuoc" ? setPage(l.province) : provinceHref(l.province)
  const infoRows: [ReactNode, ReactNode][] = [
    l.region === "ca-nuoc"
      ? [t("Set", "Bộ"), <Mini to={setPage(l.province)}>{prov}</Mini>]
      : [t("Province", "Tỉnh, thành"), <Mini to={provinceHref(l.province)}>{prov}</Mini>],
    ...(l.region !== "ca-nuoc" && prov !== l.oldProvince ? [[t("Before 1 Jul 2025", "Trước 1/7/2025"), <Mini>{l.oldProvince}</Mini>] as [ReactNode, ReactNode]] : []),
    ...(l.place ? [[t("Place", "Địa danh"), <Mini lang="vi">{l.place}</Mini>] as [ReactNode, ReactNode]] : []),
    [t("Region", "Vùng"), <Mini>{REGION(lang)[l.region]}</Mini>],
    [t("License", "Giấy phép"), <SiteLink to="license/" className="hover:underline hover:underline-offset-3">MIT</SiteLink>],
  ]
  const related: Entry[] = lines.filter((x) => x.province === l.province && x.id !== l.id).slice(0, 12).map((x) => ({ kind: "line", e: x }))
  // The PNG is the icon as it is set up here (colour, shadow), on a clear ground.
  const savePngAt = (n: number) => savePng({ text: out }, `${l.id}-${n}.png`, n, `line:${l.id}`)
  const glyph = (cls: string) => <span className={cn("lg-line", cls)} style={T.color ? { color: T.color } : undefined} dangerouslySetInnerHTML={{ __html: tunePreview(lineGlyph(svg), T, l.id) }} />

  return (
    <DetailShell
      back={[[t("Icons", "Icon"), "icons/"], [prov, provHref]]}
      title={l.name} titleLang="vi" desc={descOf(lang, l)}
      meta={<><MetaId>{l.id}</MetaId><MetaChip to={provHref}>{prov}</MetaChip></>}
      actions={<>
        <Button variant="outline" className="h-10 gap-2 px-3.5" onClick={copyNow}><CopyIcon />{t("Copy SVG", "Chép SVG")}</Button>
        <Button asChild className="h-10 gap-2 px-4">
          <a href={`/${src}`} download={`${l.id}.svg`} onClick={download}><DownloadIcon />{t("Download SVG", "Tải SVG")}</a>
        </Button>
      </>}
      stage={
        <Stage id={`line:${l.id}`} brand="var(--primary)" bg={bg} setBg={setBg} brandLabel={t("Accent background", "Nền màu nhấn")} data={{ "data-size": size }}
          tools={<CanvasTools name={l.name} id={`line:${l.id}`} svg={() => Promise.resolve(out)} cdnFile={l.logo.file} download={`/${src}`} downloadName={`${l.id}.svg`} onDownload={download} />}
          foot={<>
            <div className="flex items-center justify-between gap-2 border-t px-3 py-2.5">
              <span className="font-mono text-[11px] text-muted-foreground">{t("Size", "Cỡ")}</span>
              <Seg mono label={t("Size", "Cỡ")} options={[24, 48, 128].map((n) => [n as 24 | 48 | 128, String(n)])} value={size} onChange={setSize} />
            </div>
            <TunePanel T={T} set={setTune} />
          </>}>
          {glyph("")}
        </Stage>
      }
      side={<>
        <Panel pad={false}><Rows rows={infoRows} /></Panel>
        <SideCta title={t("Missing a place?", "Thiếu địa danh?")} text={t("Ask for an icon and we will draw it.", "Yêu cầu một icon, chúng tôi sẽ vẽ.")} link={t("Request an icon", "Gửi yêu cầu")} to="request/?kind=icon" />
      </>}>
      <HowToUse add={`add ${l.id}${clash}`} cdn={`${CDN}/logos/${l.logo.file}`} />
      <AdSlot key={l.id} place="logo" className="my-4" />
      <div className="lgx-reveal grid min-w-0 gap-3 xl:grid-cols-2">
        <CodeTabs className="flex min-h-[260px] min-w-0 flex-col [&>pre]:flex-1 [&>pre]:whitespace-pre-wrap [&>pre]:[overflow-wrap:anywhere]" panes={[
          { tab: "React", code: tuneJsx(`import { ${name} } from "@/components/logos/${file}";\n\n<${name} />\n<${name} size={32} color="#A8541F" />`, T) },
          ...frameworkPanes(t, { add: `${l.id}${clash}`, name, own: [[], [["size", 32], ["color", "#A8541F"], ["strokeWidth", 1.5]]], pkg: ["LineIcon", [[["icon", l.id], ["size", 32]]]], tune: T }),
          ...nativePanes(t, { view: "LineIcon", id: l.id, version: VERSION, tune: T, uses: [[], [["size", "dp", 32], ["strokeWidth", "float", 1.5], ["color", "color", "#A8541F"]]] }),
          { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${file}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${file}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${file}</code>.`)} /> },
          { tab: t("Package", "Gói npm"), code: tuneJsx(`import { LineIcon } from "vnlogos/react";\nimport ${camel(l.id)} from "vnlogos/inline/lines/${l.id}";\n\n<LineIcon icon="${l.id}" />\n<LineIcon icon="${l.id}" size={32} color="#A8541F" />`, T) },
          { tab: "HTML", code: `<img src="${CDN}/logos/${l.logo.file}"\n     width="24" height="24" alt="${l.name}">`, note: <Note html={t("An <code>&lt;img&gt;</code> draws it black: images can't take <code>currentColor</code>. Paste the SVG inline to colour it.", "Thẻ <code>&lt;img&gt;</code> vẽ icon màu đen vì ảnh không nhận <code>currentColor</code>. Dán thẳng SVG để đổi màu.")} /> },
        ]} />
        <SvgSource id={`line:${l.id}`} src={src} text={out} onCopy={copyNow} onDownload={download} />
      </div>
      <Panel className="lgx-reveal" title={t("Export PNG", "Xuất PNG")} aside={tuned ? <span className="text-[12px] text-muted-foreground">{t("As set up here", "Theo chỉnh ở đây")}</span> : undefined}>
        <PngExport onSave={savePngAt} preview={glyph("size-full [&_svg]:!size-full")} />
        <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t pt-3.5">
          <span className="mr-1 font-mono text-[11px] text-muted-foreground">{t("Files", "File")}</span>
          <a href={`/${src}`} download={`${l.id}.svg`} onClick={download}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border bg-background px-2.5 text-[12.5px] transition-colors hover:bg-accent hover:text-foreground">
            <DownloadIcon className="size-3.5" aria-hidden="true" />SVG
          </a>
        </div>
      </Panel>
      <Near title={t(`More from ${prov}`, `Thêm icon ${prov}`)} more={l.region === "ca-nuoc" ? t("All icons", "Tất cả icon") : t(`All of ${prov}`, `Cả bộ ${prov}`)} to={provHref} list={related} />
      <AdSlot key={`${l.id}-bottom`} place="bottom" className="my-4" />
      <AboutPanel title={t(`About the ${l.name} icon`, `Về icon ${l.name}`)}
        use={t(`It draws in the text colour. Use it in React, Vue, Svelte, plain HTML or a native app through the npm package, the CLI or the CDN: npx vnlogos add ${l.id}${clash}.`, `Icon tự lấy màu chữ. Dùng trong React, Vue, Svelte, HTML thuần hay app native qua gói npm, CLI hoặc CDN: npx vnlogos add ${l.id}${clash}.`)}
        note={t("The line icons are original drawings made for vnlogos and are MIT licensed with the code.", "Các line icon là nét vẽ riêng cho vnlogos và theo giấy phép MIT cùng mã nguồn.")} />
    </DetailShell>
  )
}
